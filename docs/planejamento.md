# Planejamento

## Objetivo

Criar um sistema simples de bolao de palpites para a Copa de 2026, usado por familiares, com foco em facilidade de uso, administracao simples e validacao automatizada por testes.

O sistema nao precisa de login tradicional para participantes. A pessoa informa o nome, escolhe um jogo aberto e registra um palpite de placar.

## Escopo Inicial

O MVP deve conter:

- Area publica para listar jogos abertos.
- Pagina publica de detalhes do jogo.
- Formulario publico para registrar palpite.
- Bloqueio de 1 palpite por pessoa por jogo.
- Area administrativa protegida por PIN simples.
- Cadastro ou reutilizacao de times com nome e bandeira durante o cadastro de jogos.
- Cadastro de jogos com times, bandeiras, horario e valor do palpite.
- Configuracao de valor padrao do palpite.
- Possibilidade de alterar o valor do palpite em um jogo especifico.
- Listagem de palpites por jogo.
- Controle manual de pagamento do palpite.

Fora do escopo inicial:

- Ranking.
- Login completo com usuario e senha para participantes.
- Recuperacao de senha.
- Pagamento PIX automatizado.
- Aplicativo mobile.
- SPA obrigatoria.

## Stack

- Node.js.
- NestJS.
- Prisma.
- SQLite.
- Frontend renderizado pelo NestJS, sem necessidade de SPA.
- Templates HTML com EJS ou Handlebars.
- CSS servido por arquivos estaticos.
- Playwright para validacao e2e do frontend.

## Frontend

O frontend deve ser implementado com paginas renderizadas no servidor.

Paginas publicas:

- `GET /`: lista jogos abertos para palpite.
- `GET /jogos/:id`: mostra detalhes do jogo e formulario de palpite.
- `POST /jogos/:id/palpites`: registra o palpite.
- `GET /palpite-confirmado`: mostra confirmacao do palpite.

Paginas administrativas:

- `GET /admin/login`: tela de login do admin.
- `POST /admin/login`: autentica usando PIN.
- `GET /admin`: dashboard administrativo.
- `GET /admin/configuracoes`: tela de configuracoes.
- `POST /admin/configuracoes`: atualiza valor padrao do palpite.
- `GET /admin/jogos`: lista jogos.
- `GET /admin/jogos/novo`: formulario de novo jogo.
- `POST /admin/jogos`: salva novo jogo.
- `GET /admin/jogos/:id/editar`: formulario de edicao do jogo.
- `POST /admin/jogos/:id/editar`: atualiza jogo.
- `POST /admin/jogos/:id/status`: abre ou fecha palpites.
- `GET /admin/jogos/:id/palpites`: lista palpites do jogo.
- `POST /admin/palpites/:id/pagamento`: alterna status de pagamento.

## Regras De Produto

- Cada pessoa pode registrar apenas 1 palpite por jogo.
- O sistema nao tera ranking no MVP.
- O admin define um valor padrao de palpite.
- Ao criar um jogo, o sistema deve sugerir o valor padrao.
- Ao criar ou editar um jogo, o admin deve conseguir selecionar um time existente ou cadastrar um novo time no proprio formulario.
- O cadastro inline de time deve solicitar nome e bandeira.
- O admin nao deve ser obrigado a acessar uma tela separada de CRUD de times para concluir o cadastro de um jogo.
- O admin pode alterar o valor de um jogo especifico.
- O valor salvo no jogo deve ser fixo.
- Alterar o valor padrao nao deve alterar jogos ja cadastrados.
- O admin deve conseguir marcar palpites como pagos ou nao pagos.
- Jogos fechados nao devem aceitar novos palpites.
- A listagem publica deve mostrar apenas jogos abertos ou deixar claro quais estao fechados, conforme decisao de UX durante a implementacao.

## Identificacao Do Participante

Para o MVP, a identificacao principal sera pelo nome informado.

O sistema deve normalizar o nome para reduzir duplicidade acidental. Exemplos que devem representar a mesma pessoa:

- `Joao Silva`.
- ` joao   silva `.
- `JOAO SILVA`.

O campo de telefone pode existir como opcional para evolucao futura, mas nao deve ser obrigatorio inicialmente.

## Modelo De Dados Inicial

```prisma
model AppSetting {
  id                          String   @id @default(uuid())
  defaultPredictionPriceCents Int      @default(1000)
  createdAt                   DateTime @default(now())
  updatedAt                   DateTime @updatedAt
}

model Team {
  id      String @id @default(uuid())
  name    String
  flagUrl String

  homeGames Game[] @relation("HomeTeam")
  awayGames Game[] @relation("AwayTeam")

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Game {
  id                   String     @id @default(uuid())
  homeTeamId           String
  awayTeamId           String
  startsAt             DateTime
  predictionPriceCents Int
  status               String     @default("OPEN")

  homeTeam Team @relation("HomeTeam", fields: [homeTeamId], references: [id])
  awayTeam Team @relation("AwayTeam", fields: [awayTeamId], references: [id])

  predictions Prediction[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Participant {
  id             String @id @default(uuid())
  name           String
  normalizedName String @unique
  phone          String?

  predictions Prediction[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Prediction {
  id            String @id @default(uuid())
  participantId String
  gameId        String

  homeScore Int
  awayScore Int

  paid Boolean @default(false)

  participant Participant @relation(fields: [participantId], references: [id])
  game        Game        @relation(fields: [gameId], references: [id])

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([participantId, gameId])
}

```

## Estrutura Inicial Esperada

```txt
src/
  app.module.ts
  main.ts
  prisma/
    prisma.module.ts
    prisma.service.ts
  public/
    public.controller.ts
  admin/
    admin.controller.ts
    admin.guard.ts
  teams/
    teams.service.ts
  games/
    games.service.ts
  predictions/
    predictions.service.ts
  settings/
    settings.service.ts

views/
  layout.ejs
  index.ejs
  game-detail.ejs
  prediction-confirmed.ejs
  admin/
    login.ejs
    dashboard.ejs
    settings.ejs
    games.ejs
    game-form.ejs
    predictions.ejs

public/
  styles.css

prisma/
  schema.prisma

test/
  unit/
  integration/
  e2e/
```

## Criterios De Qualidade

- Implementacoes devem seguir TDD sempre que possivel.
- Toda regra de negocio nova deve nascer acompanhada de teste automatizado.
- Devem existir testes unitarios para services e funcoes puras.
- Devem existir testes de integracao para persistencia, Prisma e fluxos entre services.
- Devem existir testes e2e para rotas publicas e administrativas principais.
- Fluxos de frontend devem ser validados com Playwright.
- O fluxo de cadastro de jogo com criacao inline de times deve ser validado com Playwright.
- A implementacao deve ser incremental, com pequenas entregas verificaveis.
- O codigo deve priorizar simplicidade e clareza sobre abstracoes antecipadas.

## Estrategia De Implementacao

- A implementacao deve ser organizada por branches com entregaveis verificaveis.
- A branch base deve preparar projeto, banco, testes, Playwright, layout, admin basico e contratos compartilhados.
- Depois da base, as branches devem ser paralelizaveis por area sempre que possivel.
- O plano detalhado de branches e paralelizacao esta em `docs/paralelizacao.md`.
