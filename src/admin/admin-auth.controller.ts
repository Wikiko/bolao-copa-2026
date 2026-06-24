import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';

@Controller('admin')
export class AdminAuthController {
  constructor(private readonly configService: ConfigService) {}

  @Get('login')
  login(@Res() response: Response) {
    return response.render('admin/login', {
      title: 'Entrar no Admin',
      error: null,
    });
  }

  @Post('login')
  authenticate(@Body('pin') pin: string, @Res() response: Response) {
    const expectedPin = this.configService.get<string>('ADMIN_PIN') ?? '1234';

    if (pin !== expectedPin) {
      return response.status(401).render('admin/login', {
        title: 'Entrar no Admin',
        error: 'PIN invalido.',
      });
    }

    response.cookie('admin', '1', { httpOnly: true, sameSite: 'lax' });
    return response.redirect('/admin');
  }
}
