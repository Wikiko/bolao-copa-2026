import { Controller, Get, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { AdminGuard } from './admin.guard';

@Controller('admin/configuracoes')
@UseGuards(AdminGuard)
export class AdminSettingsController {
  @Get()
  index(@Res() response: Response) {
    return response.render('admin/settings', {
      title: 'Configuracoes',
      defaultPrice: '10,00',
    });
  }
}
