import { Controller, Get, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { AdminGuard } from './admin.guard';

@Controller('admin/palpites')
@UseGuards(AdminGuard)
export class AdminPredictionsController {
  @Get()
  index(@Res() response: Response) {
    return response.render('admin/predictions', {
      title: 'Palpites',
      predictions: [],
    });
  }
}
