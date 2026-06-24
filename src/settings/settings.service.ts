import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  private readonly initialDefaultPredictionPriceCents = 1000;

  constructor(private readonly prisma: PrismaService) {}

  async getDefaultPredictionPriceCents(): Promise<number> {
    const settings = await this.getOrCreateSettings();
    return settings.defaultPredictionPriceCents;
  }

  async updateDefaultPredictionPriceCents(priceCents: number): Promise<number> {
    if (!Number.isInteger(priceCents) || priceCents < 0) {
      throw new Error('Valor padrao do palpite invalido.');
    }

    const settings = await this.getOrCreateSettings();
    const updated = await this.prisma.appSetting.update({
      where: { id: settings.id },
      data: { defaultPredictionPriceCents: priceCents },
    });

    return updated.defaultPredictionPriceCents;
  }

  private async getOrCreateSettings() {
    const settings = await this.prisma.appSetting.findFirst({
      orderBy: { createdAt: 'asc' },
    });

    if (settings) {
      return settings;
    }

    return this.prisma.appSetting.create({
      data: {
        defaultPredictionPriceCents: this.initialDefaultPredictionPriceCents,
      },
    });
  }
}
