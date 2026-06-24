import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';

@Controller()
export class PublicPredictionsController {
  @Get('palpite-confirmado')
  confirmed(@Res() response: Response) {
    return response.render('prediction-confirmed', {
      title: 'Palpite Confirmado',
    });
  }
}
