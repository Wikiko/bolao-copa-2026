import { Body, Controller, Get, Param, Post, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { GamesService, GameInput } from '../games/games.service';
import { formatCentsToReais, parseReaisToCents } from '../shared/money';
import { SettingsService } from '../settings/settings.service';
import { TeamsService } from '../teams/teams.service';
import { AdminGuard } from './admin.guard';

type GameFormBody = {
  homeTeamMode?: string;
  homeExistingTeamId?: string;
  homeNewName?: string;
  homeNewFlagUrl?: string;
  homeEditTeamId?: string;
  homeEditName?: string;
  homeEditFlagUrl?: string;
  awayTeamMode?: string;
  awayExistingTeamId?: string;
  awayNewName?: string;
  awayNewFlagUrl?: string;
  awayEditTeamId?: string;
  awayEditName?: string;
  awayEditFlagUrl?: string;
  startsAt?: string;
  predictionPrice?: string;
};

@Controller('admin/jogos')
@UseGuards(AdminGuard)
export class AdminGamesController {
  constructor(
    private readonly gamesService: GamesService,
    private readonly settingsService: SettingsService,
    private readonly teamsService: TeamsService,
  ) {}

  @Get()
  async index(@Res() response: Response) {
    const games = await this.gamesService.listGames();

    return response.render('admin/games', {
      title: 'Jogos',
      games: games.map((game) => ({
        ...game,
        startsAtFormatted: new Intl.DateTimeFormat('pt-BR', {
          dateStyle: 'short',
          timeStyle: 'short',
        }).format(game.startsAt),
        priceFormatted: formatCentsToReais(game.predictionPriceCents),
        nextStatus: game.status === 'OPEN' ? 'CLOSED' : 'OPEN',
        statusLabel: game.status === 'OPEN' ? 'Aberto' : 'Fechado',
        statusActionLabel: game.status === 'OPEN' ? 'Fechar palpites' : 'Abrir palpites',
      })),
    });
  }

  @Get('novo')
  async create(@Res() response: Response) {
    const defaultPriceCents = await this.settingsService.getDefaultPredictionPriceCents();

    return this.renderForm(response, {
      title: 'Novo jogo',
      action: '/admin/jogos',
      game: null,
      values: {
        predictionPrice: formatCentsToReais(defaultPriceCents).replace('R$ ', ''),
      },
      error: null,
    });
  }

  @Post()
  async store(@Body() body: GameFormBody, @Res() response: Response) {
    try {
      await this.gamesService.createGame(this.parseGameInput(body));
      return response.redirect('/admin/jogos');
    } catch (error) {
      return this.renderForm(response.status(400), {
        title: 'Novo jogo',
        action: '/admin/jogos',
        game: null,
        values: body,
        error: error instanceof Error ? error.message : 'Nao foi possivel salvar o jogo.',
      });
    }
  }

  @Get(':id/editar')
  async edit(@Param('id') id: string, @Res() response: Response) {
    const game = await this.gamesService.getGame(id);

    if (!game) {
      return response.redirect('/admin/jogos');
    }

    return this.renderForm(response, {
      title: 'Editar jogo',
      action: `/admin/jogos/${id}/editar`,
      game,
      values: {
        homeTeamMode: 'existing',
        homeExistingTeamId: game.homeTeamId,
        awayTeamMode: 'existing',
        awayExistingTeamId: game.awayTeamId,
        startsAt: this.formatDateTimeInput(game.startsAt),
        predictionPrice: formatCentsToReais(game.predictionPriceCents).replace('R$ ', ''),
      },
      error: null,
    });
  }

  @Post(':id/editar')
  async update(
    @Param('id') id: string,
    @Body() body: GameFormBody,
    @Res() response: Response,
  ) {
    try {
      await this.gamesService.updateGame(id, this.parseGameInput(body));
      return response.redirect('/admin/jogos');
    } catch (error) {
      const game = await this.gamesService.getGame(id);

      return this.renderForm(response.status(400), {
        title: 'Editar jogo',
        action: `/admin/jogos/${id}/editar`,
        game,
        values: body,
        error: error instanceof Error ? error.message : 'Nao foi possivel salvar o jogo.',
      });
    }
  }

  @Post(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: 'OPEN' | 'CLOSED',
    @Res() response: Response,
  ) {
    await this.gamesService.updateGameStatus(id, status === 'CLOSED' ? 'CLOSED' : 'OPEN');
    return response.redirect('/admin/jogos');
  }

  private async renderForm(
    response: Response,
    options: {
      title: string;
      action: string;
      game: Awaited<ReturnType<GamesService['getGame']>>;
      values: Partial<GameFormBody>;
      error: string | null;
    },
  ) {
    const teams = await this.teamsService.listTeams();

    return response.render('admin/game-form', {
      ...options,
      teams,
    });
  }

  private parseGameInput(body: GameFormBody): GameInput {
    return {
      homeTeam: this.parseTeamSelection('home', body),
      awayTeam: this.parseTeamSelection('away', body),
      startsAt: body.startsAt ?? '',
      predictionPriceCents: parseReaisToCents(body.predictionPrice ?? ''),
    };
  }

  private parseTeamSelection(side: 'home' | 'away', body: GameFormBody): GameInput['homeTeam'] {
    const mode = body[`${side}TeamMode`];

    if (mode === 'new') {
      return {
        mode: 'new',
        team: {
          name: body[`${side}NewName`] ?? '',
          flagUrl: body[`${side}NewFlagUrl`] ?? '',
        },
      };
    }

    if (mode === 'edit') {
      return {
        mode: 'edit',
        teamId: body[`${side}EditTeamId`] ?? '',
        team: {
          name: body[`${side}EditName`] ?? '',
          flagUrl: body[`${side}EditFlagUrl`] ?? '',
        },
      };
    }

    return {
      mode: 'existing',
      teamId: body[`${side}ExistingTeamId`] ?? '',
    };
  }

  private formatDateTimeInput(value: Date): string {
    return value.toISOString().slice(0, 16);
  }
}
