import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TeamInput, TeamsService } from '../teams/teams.service';

type TeamSelection =
  | { mode: 'existing'; teamId: string }
  | { mode: 'new'; team: TeamInput }
  | { mode: 'edit'; teamId: string; team: TeamInput };

export type GameInput = {
  homeTeam: TeamSelection;
  awayTeam: TeamSelection;
  startsAt: string | Date;
  predictionPriceCents: number;
};

@Injectable()
export class GamesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly teamsService: TeamsService,
  ) {}

  async listGames() {
    return this.prisma.game.findMany({
      include: { homeTeam: true, awayTeam: true },
      orderBy: { startsAt: 'asc' },
    });
  }

  async getGame(id: string) {
    return this.prisma.game.findUnique({
      where: { id },
      include: { homeTeam: true, awayTeam: true },
    });
  }

  async createGame(input: GameInput) {
    const data = await this.buildGameData(input);

    return this.prisma.game.create({
      data,
      include: { homeTeam: true, awayTeam: true },
    });
  }

  async updateGame(id: string, input: GameInput) {
    const data = await this.buildGameData(input);

    return this.prisma.game.update({
      where: { id },
      data,
      include: { homeTeam: true, awayTeam: true },
    });
  }

  async updateGameStatus(id: string, status: 'OPEN' | 'CLOSED') {
    return this.prisma.game.update({
      where: { id },
      data: { status },
    });
  }

  private async buildGameData(input: GameInput) {
    const startsAt = this.parseStartsAt(input.startsAt);

    if (!Number.isInteger(input.predictionPriceCents) || input.predictionPriceCents < 0) {
      throw new Error('Valor do palpite invalido.');
    }

    const homeTeamId = await this.resolveTeam(input.homeTeam);
    const awayTeamId = await this.resolveTeam(input.awayTeam);

    if (homeTeamId === awayTeamId) {
      throw new Error('Mandante e visitante devem ser diferentes.');
    }

    return {
      homeTeamId,
      awayTeamId,
      startsAt,
      predictionPriceCents: input.predictionPriceCents,
    };
  }

  private parseStartsAt(value: string | Date) {
    if (!value) {
      throw new Error('Horario do jogo e obrigatorio.');
    }

    const startsAt = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(startsAt.getTime())) {
      throw new Error('Horario do jogo invalido.');
    }

    return startsAt;
  }

  private async resolveTeam(selection: TeamSelection) {
    if (selection.mode === 'existing') {
      if (!selection.teamId) {
        throw new Error('Time existente e obrigatorio.');
      }

      return selection.teamId;
    }

    if (selection.mode === 'edit') {
      if (!selection.teamId) {
        throw new Error('Time existente e obrigatorio.');
      }

      const team = await this.teamsService.updateTeam(selection.teamId, selection.team);
      return team.id;
    }

    const team = await this.teamsService.createTeam(selection.team);
    return team.id;
  }
}
