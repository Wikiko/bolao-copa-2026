import { Controller, Get, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { AdminGuard } from './admin.guard';

@Controller('admin/jogos')
@UseGuards(AdminGuard)
export class AdminGamesController {
  @Get()
  index(@Res() response: Response) {
    return response.render('admin/games', {
      title: 'Jogos',
      games: [],
    });
  }
}
