import { Test } from '@nestjs/testing';
import { join } from 'node:path';
import cookieParser = require('cookie-parser');
import request = require('supertest');
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from '../../src/app.module';
import { PrismaService } from '../../src/prisma/prisma.service';

describe('Admin jogos', () => {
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
    await prisma.game.deleteMany();
    await prisma.team.deleteMany();
    await prisma.appSetting.deleteMany();
  });

  afterAll(async () => {
    await prisma.game.deleteMany();
    await prisma.team.deleteMany();
    await prisma.appSetting.deleteMany();
    await app.close();
  });

  it('preenche formulario novo com valor padrao', async () => {
    await prisma.appSetting.create({ data: { defaultPredictionPriceCents: 1500 } });

    await request(app.getHttpServer())
      .get('/admin/jogos/novo')
      .set('Cookie', ['admin=1'])
      .expect(200)
      .expect((response) => {
        expect(response.text).toContain('value="15,00"');
      });
  });

  it('cria jogo com times inline e lista com bandeiras', async () => {
    await request(app.getHttpServer())
      .post('/admin/jogos')
      .set('Cookie', ['admin=1'])
      .send({
        homeTeamMode: 'new',
        homeNewName: 'Brasil',
        homeNewFlagUrl: '/br.svg',
        awayTeamMode: 'new',
        awayNewName: 'Argentina',
        awayNewFlagUrl: '/ar.svg',
        startsAt: '2026-06-24T16:00',
        predictionPrice: '20,00',
      })
      .set('Content-Type', 'application/x-www-form-urlencoded')
      .expect(302)
      .expect('Location', '/admin/jogos');

    await request(app.getHttpServer())
      .get('/admin/jogos')
      .set('Cookie', ['admin=1'])
      .expect(200)
      .expect((response) => {
        expect(response.text).toContain('Brasil');
        expect(response.text).toContain('Argentina');
        expect(response.text).toContain('/br.svg');
        expect(response.text).toContain('R$ 20,00');
      });
  });

  it('edita time existente inline', async () => {
    const homeTeam = await prisma.team.create({ data: { name: 'Brasil', flagUrl: '/br.svg' } });
    const awayTeam = await prisma.team.create({ data: { name: 'Argentina', flagUrl: '/ar.svg' } });
    const game = await prisma.game.create({
      data: {
        homeTeamId: homeTeam.id,
        awayTeamId: awayTeam.id,
        startsAt: new Date('2026-06-24T16:00'),
        predictionPriceCents: 1000,
      },
    });

    await request(app.getHttpServer())
      .post(`/admin/jogos/${game.id}/editar`)
      .set('Cookie', ['admin=1'])
      .send({
        homeTeamMode: 'edit',
        homeEditTeamId: homeTeam.id,
        homeEditName: 'Brasil Editado',
        homeEditFlagUrl: '/br-new.svg',
        awayTeamMode: 'existing',
        awayExistingTeamId: awayTeam.id,
        startsAt: '2026-06-24T16:00',
        predictionPrice: '10,00',
      })
      .set('Content-Type', 'application/x-www-form-urlencoded')
      .expect(302)
      .expect('Location', '/admin/jogos');

    await expect(prisma.team.findUnique({ where: { id: homeTeam.id } })).resolves.toMatchObject({
      name: 'Brasil Editado',
      flagUrl: '/br-new.svg',
    });
  });
});
