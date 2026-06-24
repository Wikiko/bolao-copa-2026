import { Controller, Get, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { AdminGuard } from './admin.guard';

@Controller('admin')
@UseGuards(AdminGuard)
export class AdminDashboardController {
  @Get()
  dashboard(@Res() response: Response) {
    return response.render('admin/dashboard', {
      title: 'Admin do Bolao',
    });
  }
}
