import { Test } from '@nestjs/testing';
import { PrismaService } from '../../src/prisma/prisma.service';
import { SettingsService } from '../../src/settings/settings.service';

describe('SettingsService', () => {
  let prisma: PrismaService;
  let service: SettingsService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [PrismaService, SettingsService],
    }).compile();

    prisma = moduleRef.get(PrismaService);
    service = moduleRef.get(SettingsService);
    await prisma.$connect();
  });

  beforeEach(async () => {
    await prisma.appSetting.deleteMany();
  });

  afterAll(async () => {
    await prisma.appSetting.deleteMany();
    await prisma.$disconnect();
  });

  it('cria configuracao inicial ao ler valor padrao', async () => {
    const priceCents = await service.getDefaultPredictionPriceCents();

    expect(priceCents).toBe(1000);
    await expect(prisma.appSetting.count()).resolves.toBe(1);
  });

  it('atualiza valor padrao do palpite', async () => {
    await service.updateDefaultPredictionPriceCents(1500);

    await expect(service.getDefaultPredictionPriceCents()).resolves.toBe(1500);
    await expect(prisma.appSetting.count()).resolves.toBe(1);
  });
});
