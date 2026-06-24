import { Test } from '@nestjs/testing';
import { join } from 'node:path';
import cookieParser = require('cookie-parser');
import request = require('supertest');
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from '../../src/app.module';

describe('Admin auth', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    process.env.ADMIN_PIN = '1234';

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication<NestExpressApplication>();
    app.use(cookieParser());
    app.setBaseViewsDir(join(process.cwd(), 'views'));
    app.setViewEngine('ejs');
    app.useStaticAssets(join(process.cwd(), 'public'));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('redireciona admin sem login para a tela de login', async () => {
    await request(app.getHttpServer())
      .get('/admin')
      .expect(302)
      .expect('Location', '/admin/login');
  });

  it('autentica admin com PIN valido', async () => {
    await request(app.getHttpServer())
      .post('/admin/login')
      .send('pin=1234')
      .set('Content-Type', 'application/x-www-form-urlencoded')
      .expect(302)
      .expect('Location', '/admin');
  });

  it('recusa PIN invalido', async () => {
    await request(app.getHttpServer())
      .post('/admin/login')
      .send('pin=0000')
      .set('Content-Type', 'application/x-www-form-urlencoded')
      .expect(401)
      .expect((response) => {
        expect(response.text).toContain('PIN invalido.');
      });
  });
});
