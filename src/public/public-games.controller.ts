import { Controller, Get, Param, Res } from '@nestjs/common';
import { Response } from 'express';

@Controller()
export class PublicGamesController {
  @Get()
  index(@Res() response: Response) {
    return response.render('index', {
      title: 'Bolao Copa 2026',
      games: [],
    });
  }

  @Get('jogos/:id')
  detail(@Param('id') id: string, @Res() response: Response) {
    return response.render('game-detail', {
      title: 'Detalhe do Jogo',
      gameId: id,
    });
  }
}
