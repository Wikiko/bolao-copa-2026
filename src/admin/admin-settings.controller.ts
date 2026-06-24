import { Body, Controller, Get, Post, Query, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { formatCentsToReais, parseReaisToCents } from '../shared/money';
import { SettingsService } from '../settings/settings.service';
import { AdminGuard } from './admin.guard';

@Controller('admin/configuracoes')
@UseGuards(AdminGuard)
export class AdminSettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  async index(@Query('saved') saved: string | undefined, @Res() response: Response) {
    return this.renderSettings(response, {
      saved: saved === '1',
      error: null,
    });
  }

  @Post()
  async update(
    @Body('defaultPrice') defaultPrice: string,
    @Res() response: Response,
  ) {
    try {
      const priceCents = parseReaisToCents(defaultPrice);
      await this.settingsService.updateDefaultPredictionPriceCents(priceCents);
      return response.redirect('/admin/configuracoes?saved=1');
    } catch {
      return this.renderSettings(response.status(400), {
        saved: false,
        error: 'Informe um valor valido em reais.',
      });
    }
  }

  private async renderSettings(
    response: Response,
    options: { saved: boolean; error: string | null },
  ) {
    const priceCents = await this.settingsService.getDefaultPredictionPriceCents();
    const formattedPrice = formatCentsToReais(priceCents);

    return response.render('admin/settings', {
      title: 'Configuracoes',
      defaultPrice: formattedPrice,
      defaultPriceInput: formattedPrice.replace('R$ ', ''),
      saved: options.saved,
      error: options.error,
    });
  }
}
