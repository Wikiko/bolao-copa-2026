import { Test } from '@nestjs/testing';
import { GamesService } from '../../src/games/games.service';
import { PrismaService } from '../../src/prisma/prisma.service';
import { TeamsService } from '../../src/teams/teams.service';

describe('GamesService', () => {
  let prisma: PrismaService;
  let gamesService: GamesService;
  let teamsService: TeamsService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [PrismaService, TeamsService, GamesService],
    }).compile();

    prisma = moduleRef.get(PrismaService);
    gamesService = moduleRef.get(GamesService);
    teamsService = moduleRef.get(TeamsService);
    await prisma.$connect();
  });

  beforeEach(async () => {
    await prisma.game.deleteMany();
    await prisma.team.deleteMany();
  });

  afterAll(async () => {
    await prisma.game.deleteMany();
    await prisma.team.deleteMany();
    await prisma.$disconnect();
  });

  it('cria jogo com times inline', async () => {
    const game = await gamesService.createGame({
      homeTeam: { mode: 'new', team: { name: 'Brasil', flagUrl: '/br.svg' } },
      awayTeam: { mode: 'new', team: { name: 'Argentina', flagUrl: '/ar.svg' } },
      startsAt: '2026-06-24T16:00',
      predictionPriceCents: 1500,
    });

    expect(game.homeTeam.name).toBe('Brasil');
    expect(game.awayTeam.name).toBe('Argentina');
    expect(game.predictionPriceCents).toBe(1500);
    await expect(prisma.team.count()).resolves.toBe(2);
  });

  it('cria jogo reutilizando times existentes', async () => {
    const homeTeam = await teamsService.createTeam({ name: 'Franca', flagUrl: '/fr.svg' });
    const awayTeam = await teamsService.createTeam({ name: 'Alemanha', flagUrl: '/de.svg' });

    const game = await gamesService.createGame({
      homeTeam: { mode: 'existing', teamId: homeTeam.id },
      awayTeam: { mode: 'existing', teamId: awayTeam.id },
      startsAt: '2026-06-25T12:00',
      predictionPriceCents: 1000,
    });

    expect(game.homeTeamId).toBe(homeTeam.id);
    expect(game.awayTeamId).toBe(awayTeam.id);
    await expect(prisma.team.count()).resolves.toBe(2);
  });

  it('edita time existente inline e reflete nos jogos que usam o time', async () => {
    const homeTeam = await teamsService.createTeam({ name: 'Espanha', flagUrl: '/es.svg' });
    const awayTeam = await teamsService.createTeam({ name: 'Portugal', flagUrl: '/pt.svg' });
    const game = await gamesService.createGame({
      homeTeam: { mode: 'existing', teamId: homeTeam.id },
      awayTeam: { mode: 'existing', teamId: awayTeam.id },
      startsAt: '2026-06-25T12:00',
      predictionPriceCents: 1000,
    });

    await gamesService.updateGame(game.id, {
      homeTeam: {
        mode: 'edit',
        teamId: homeTeam.id,
        team: { name: 'Espanha Atualizada', flagUrl: '/es-new.svg' },
      },
      awayTeam: { mode: 'existing', teamId: awayTeam.id },
      startsAt: '2026-06-25T12:00',
      predictionPriceCents: 1000,
    });

    const updatedGame = await gamesService.getGame(game.id);
    expect(updatedGame?.homeTeam.name).toBe('Espanha Atualizada');
    expect(updatedGame?.homeTeam.flagUrl).toBe('/es-new.svg');
  });

  it('bloqueia jogo com times iguais', async () => {
    const team = await teamsService.createTeam({ name: 'Italia', flagUrl: '/it.svg' });

    await expect(
      gamesService.createGame({
        homeTeam: { mode: 'existing', teamId: team.id },
        awayTeam: { mode: 'existing', teamId: team.id },
        startsAt: '2026-06-26T12:00',
        predictionPriceCents: 1000,
      }),
    ).rejects.toThrow('Mandante e visitante devem ser diferentes.');
  });

  it('abre e fecha palpites do jogo', async () => {
    const game = await gamesService.createGame({
      homeTeam: { mode: 'new', team: { name: 'Mexico', flagUrl: '/mx.svg' } },
      awayTeam: { mode: 'new', team: { name: 'Canada', flagUrl: '/ca.svg' } },
      startsAt: '2026-06-27T12:00',
      predictionPriceCents: 1000,
    });

    await gamesService.updateGameStatus(game.id, 'CLOSED');
    await expect(prisma.game.findUnique({ where: { id: game.id } })).resolves.toMatchObject({
      status: 'CLOSED',
    });
  });
});
