# Paralelizacao

## Objetivo

Organizar a implementacao para que varias sessoes do OpenCode possam trabalhar em branches diferentes com o minimo de conflito.

O principio e criar uma base tecnica forte primeiro. Depois disso, as branches paralelas devem trabalhar em modulos, controllers, views e testes diferentes.

## Observacao Sobre Git

O diretorio pode ainda nao estar inicializado como repositorio Git. Quando o projeto for inicializado, a recomendacao e manter `main` como branch principal e criar as branches abaixo a partir dela.

## Regra Principal

- A branch `feature/00-base-tecnica` deve ser feita e mergeada primeiro.
- Nenhuma branch paralela deve alterar `package.json`, `schema.prisma`, migrations, configuracoes globais ou `app.module.ts` sem alinhamento previo.
- A base deve criar os esqueletos de modulos e controllers para evitar que branches paralelas disputem os mesmos arquivos globais.
- Cada branch paralela deve ter dono claro de arquivos.
- Cada branch deve entregar testes junto com a implementacao.
- Se uma branch descobrir que precisa mudar contrato compartilhado, ela deve parar e registrar a necessidade antes de seguir.

## Onda 0 - Base Obrigatoria

Branch:

- `feature/00-base-tecnica`.

Depende de:

- `main`.

Pode rodar em paralelo:

- Nao.

Responsabilidade:

- Criar projeto NestJS.
- Configurar Prisma, SQLite e migration inicial.
- Configurar EJS ou template engine escolhida.
- Configurar arquivos estaticos.
- Configurar Jest, testes de integracao, e2e e Playwright.
- Criar layout base.
- Criar admin login basico com PIN.
- Criar guard ou middleware admin.
- Criar models principais.
- Criar modules/controllers/services vazios ou minimos para as areas futuras.
- Criar helpers compartilhados de dinheiro em centavos.

Entregavel:

- App roda localmente.
- Pagina inicial simples abre.
- Admin login funciona.
- Prisma Studio mostra tabelas.
- Comandos de teste existem e passam com testes smoke.

## Onda 1 - Paralela Depois Da Base

Estas branches podem ser abertas ao mesmo tempo apos a base estar mergeada.

| Branch | Responsabilidade | Arquivos Principais | Entregavel |
| --- | --- | --- | --- |
| `feature/01-configuracoes-valor-padrao` | Valor padrao do palpite | `src/settings/**`, controller admin de configuracoes, `views/admin/settings.*`, testes de settings | Admin altera valor padrao |
| `feature/01-jogos-times-inline` | Jogos e times inline | `src/games/**`, `src/teams/**`, controller admin de jogos, `views/admin/games*`, testes de jogos/times | Admin cadastra jogo com times inline |
| `feature/01-palpites-dominio` | Regras de participante, palpite e pagamento | `src/predictions/**`, testes de predictions | Regras de palpite funcionando por testes |

## Onda 2 - Paralela Depois Da Onda 1

Estas branches devem comecar depois que configuracoes, jogos/times e dominio de palpites estiverem mergeados.

| Branch | Responsabilidade | Arquivos Principais | Entregavel |
| --- | --- | --- | --- |
| `feature/02-publico-jogos-palpites` | Area publica | `src/public/**`, `views/index.*`, `views/game-detail.*`, `views/prediction-confirmed.*`, testes publicos | Pessoa registra palpite pela interface publica |
| `feature/02-admin-palpites-pagamentos` | Area admin de palpites | controller admin de palpites, `views/admin/predictions.*`, testes admin de palpites | Admin lista palpites e controla pagamento |

## Onda 3 - UX Integrada

Branch:

- `feature/03-ux-responsividade`.

Depende de:

- Onda 2 mergeada.

Pode rodar em paralelo:

- Nao recomendado.

Responsabilidade:

- Ajustar CSS e views apos todos os fluxos existirem.
- Garantir responsividade desktop e mobile.
- Melhorar mensagens de erro e estados vazios.
- Rodar validacoes Playwright em desktop e mobile.

Entregavel:

- Interface final simples e utilizavel em desktop e celular.

## Onda 4 - Validacao Final

Branch:

- `feature/04-validacao-final-mvp`.

Depende de:

- Onda 3 mergeada.

Pode rodar em paralelo:

- Nao.

Responsabilidade:

- Rodar todos os testes.
- Corrigir problemas de integracao.
- Validar fluxo publico completo.
- Validar fluxo admin completo.
- Atualizar documentacao final.

Entregavel:

- MVP completo validado.

## Contratos Da Base Para Evitar Conflitos

A base deve criar arquivos separados para que branches futuras nao editem o mesmo controller gigante.

Controllers sugeridos:

- `src/admin/admin-dashboard.controller.ts`.
- `src/admin/admin-auth.controller.ts`.
- `src/admin/admin-settings.controller.ts`.
- `src/admin/admin-games.controller.ts`.
- `src/admin/admin-predictions.controller.ts`.
- `src/public/public-games.controller.ts`.
- `src/public/public-predictions.controller.ts`.

Modules sugeridos:

- `src/settings/settings.module.ts`.
- `src/teams/teams.module.ts`.
- `src/games/games.module.ts`.
- `src/predictions/predictions.module.ts`.
- `src/admin/admin.module.ts`.
- `src/public/public.module.ts`.

Views sugeridas:

- `views/layout.ejs`.
- `views/index.ejs`.
- `views/game-detail.ejs`.
- `views/prediction-confirmed.ejs`.
- `views/admin/login.ejs`.
- `views/admin/dashboard.ejs`.
- `views/admin/settings.ejs`.
- `views/admin/games.ejs`.
- `views/admin/game-form.ejs`.
- `views/admin/predictions.ejs`.

## Regras Para Multiplas Sessoes OpenCode

- Cada sessao deve receber uma branch especifica.
- Cada sessao deve ler `docs/planejamento.md`, `docs/decisoes.md`, `docs/checklist.md` e este arquivo antes de alterar codigo.
- Cada sessao deve atualizar apenas os arquivos esperados para sua branch.
- Cada sessao deve evitar alterar configuracoes globais apos a base.
- Cada sessao deve rodar os testes da sua branch antes de finalizar.
- Cada sessao deve informar quais testes foram executados.
- Se houver conflito de escopo, a sessao deve parar e pedir decisao antes de seguir.

## Ordem De Merge Recomendada

- Primeiro mergear `feature/00-base-tecnica`.
- Depois mergear as branches da Onda 1 em qualquer ordem, resolvendo conflitos pequenos caso ocorram.
- Depois abrir e mergear as branches da Onda 2.
- Depois mergear `feature/03-ux-responsividade`.
- Por ultimo mergear `feature/04-validacao-final-mvp`.

## Branches Que Nao Devem Ser Paralelizadas

- `feature/00-base-tecnica`, porque define contratos compartilhados.
- `feature/03-ux-responsividade`, porque pode tocar varias views e CSS.
- `feature/04-validacao-final-mvp`, porque valida o sistema integrado.

## Pontos De Atencao

- Mudancas em `schema.prisma` apos a base impactam todas as branches.
- Mudancas em `package.json` apos a base podem gerar conflitos de lockfile.
- Mudancas em `app.module.ts` apos a base devem ser evitadas; a base deve registrar os modules principais.
- Mudancas em `views/layout.ejs` e `public/styles.css` devem ficar preferencialmente para a branch de UX.
- Branches paralelas devem evitar criar rotas com nomes conflitantes.
