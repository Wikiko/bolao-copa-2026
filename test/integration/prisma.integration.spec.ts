import { PrismaClient } from '@prisma/client';

describe('Prisma schema', () => {
  const prisma = new PrismaClient();

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('conecta no banco e consulta configuracoes', async () => {
    await expect(prisma.appSetting.findMany()).resolves.toEqual([]);
  });
});
