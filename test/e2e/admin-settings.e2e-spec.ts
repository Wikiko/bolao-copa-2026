import { Test } from '@nestjs/testing';
import { join } from 'node:path';
import cookieParser = require('cookie-parser');
import request = require('supertest');
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from '../../src/app.module';
import { PrismaService } from '../../src/prisma/prisma.service';

describe('Admin configuracoes', () => {
  let app: NestExpressApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    process.env.ADMIN_PIN = '1234';

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    prisma = moduleRef.get(PrismaService);
    app = moduleRef.createNestApplication<NestExpressApplication>();
    app.use(cookieParser());
    app.setBaseViewsDir(join(process.cwd(), 'views'));
    app.setViewEngine('ejs');
    app.useStaticAssets(join(process.cwd(), 'public'));
    await app.init();
  });

  beforeEach(async () => {
    await prisma.appSetting.deleteMany();
  });

  afterAll(async () => {
    await prisma.appSetting.deleteMany();
    await app.close();
  });

  it('exibe e atualiza o valor padrao do palpite', async () => {
    await request(app.getHttpServer())
      .get('/admin/configuracoes')
      .set('Cookie', ['admin=1'])
      .expect(200)
      .expect((response) => {
        expect(response.text).toContain('R$ 10,00');
      });

    await request(app.getHttpServer())
      .post('/admin/configuracoes')
      .set('Cookie', ['admin=1'])
      .send('defaultPrice=15,00')
      .set('Content-Type', 'application/x-www-form-urlencoded')
      .expect(302)
      .expect('Location', '/admin/configuracoes?saved=1');

    await request(app.getHttpServer())
      .get('/admin/configuracoes')
      .set('Cookie', ['admin=1'])
      .expect(200)
      .expect((response) => {
        expect(response.text).toContain('R$ 15,00');
      });
  });
});
