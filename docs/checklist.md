# Checklist

## Como Usar

- [ ] Trabalhar uma branch por etapa.
- [ ] Concluir e mergear a etapa base antes de abrir as branches paralelas.
- [ ] Cada branch deve ter um entregavel visivel, executavel ou verificavel por teste.
- [ ] Antes de implementar uma regra, escrever ou ajustar o teste que define o comportamento esperado.
- [ ] Ao final de cada branch, rodar os comandos de verificacao definidos para ela.
- [ ] So marcar uma branch como concluida quando o entregavel estiver funcionando e os testes da branch passarem.
- [ ] Seguir o plano de paralelizacao em `docs/paralelizacao.md`.

## Criterios Transversais

- [ ] Implementacoes devem seguir TDD sempre que possivel.
- [ ] Toda regra de negocio nova deve possuir teste automatizado.
- [ ] Services e funcoes puras devem ter testes unitarios.
- [ ] Fluxos com banco, Prisma e combinacao de services devem ter testes de integracao.
- [ ] Rotas e fluxos principais devem ter testes e2e.
- [ ] Fluxos visuais do frontend devem ser validados com Playwright pelo OpenCode.
- [ ] A interface deve funcionar em desktop e celular.
- [ ] O codigo deve priorizar simplicidade e clareza.
- [ ] Abstracoes devem ser criadas apenas quando houver necessidade real.

## Mapa De Branches

| Onda | Branch | Depende De | Paralelizavel Com | Entregavel Principal |
| --- | --- | --- | --- | --- |
| 0 | `feature/00-base-tecnica` | `main` | Nao | Projeto, Prisma, testes, Playwright, layout e admin basico |
| 1 | `feature/01-configuracoes-valor-padrao` | `feature/00-base-tecnica` mergeada | `feature/01-jogos-times-inline`, `feature/01-palpites-dominio` | Tela admin de valor padrao |
| 1 | `feature/01-jogos-times-inline` | `feature/00-base-tecnica` mergeada | `feature/01-configuracoes-valor-padrao`, `feature/01-palpites-dominio` | Admin cadastra jogos e times inline |
| 1 | `feature/01-palpites-dominio` | `feature/00-base-tecnica` mergeada | `feature/01-configuracoes-valor-padrao`, `feature/01-jogos-times-inline` | Regras de participante e palpite testadas |
| 2 | `feature/02-publico-jogos-palpites` | Onda 1 mergeada | `feature/02-admin-palpites-pagamentos` | Fluxo publico completo de palpite |
| 2 | `feature/02-admin-palpites-pagamentos` | Onda 1 mergeada | `feature/02-publico-jogos-palpites` | Admin lista palpites e controla pagamentos |
| 3 | `feature/03-ux-responsividade` | Onda 2 mergeada | Nao recomendado | Ajuste visual desktop/mobile |
| 4 | `feature/04-validacao-final-mvp` | Onda 3 mergeada | Nao | Validacao final completa |

## Branch Base - `feature/00-base-tecnica`

Depende de:

- `main`.

Pode rodar em paralelo com:

- Nenhuma branch. Esta etapa deve ser concluida primeiro.

Entregavel visivel:

- App NestJS inicial rodando.
- Pagina inicial simples renderizada pelo servidor.
- CSS estatico carregando corretamente.
- Admin basico com login por PIN funcionando.
- Banco SQLite criado com models principais.
- Scripts de testes unitarios, integracao, e2e e Playwright configurados.

Como verificar:

- Rodar `npm run start:dev`.
- Abrir `http://localhost:3000`.
- Ver a pagina inicial do bolao carregando com estilo basico.
- Abrir `http://localhost:3000/admin` sem login e ser redirecionado para login.
- Entrar com o PIN configurado em `.env`.
- Rodar `npm test`.
- Rodar `npm run test:integration`.
- Rodar `npm run test:e2e`.
- Rodar `npm run test:playwright`.

Checklist da branch:

- [x] Criar projeto NestJS.
- [x] Configurar TypeScript, lint e formatter conforme padrao do NestJS.
- [x] Instalar Prisma.
- [x] Configurar SQLite.
- [x] Configurar arquivo `.env.example`.
- [x] Configurar template engine para frontend renderizado no servidor.
- [x] Configurar arquivos estaticos em `public/`.
- [x] Criar layout base.
- [x] Criar pagina inicial provisoria.
- [x] Criar tela de login admin.
- [x] Configurar PIN de admin por variavel de ambiente.
- [x] Criar guard ou middleware simples para proteger rotas admin.
- [x] Criar dashboard admin basico.
- [x] Criar `schema.prisma`.
- [x] Criar model `AppSetting`.
- [x] Criar model `Team`.
- [x] Criar model `Game`.
- [x] Criar model `Participant`.
- [x] Criar model `Prediction`.
- [x] Representar status do jogo como `String` por compatibilidade com SQLite no Prisma.
- [x] Criar migration inicial.
- [x] Criar `PrismaService`.
- [x] Criar `PrismaModule`.
- [x] Criar esqueletos de modules/controllers/services para settings, teams, games, predictions, admin e public.
- [x] Criar helpers compartilhados de dinheiro em centavos.
- [x] Configurar testes unitarios.
- [x] Configurar testes de integracao.
- [x] Configurar testes e2e.
- [x] Configurar Playwright.
- [x] Garantir que `npm test` execute testes unitarios.
- [x] Garantir que exista comando para testes de integracao.
- [x] Garantir que exista comando para testes e2e.
- [x] Garantir que exista comando para validacao Playwright.
- [x] Criar testes e2e para acesso admin bloqueado sem login.
- [x] Criar testes e2e para login admin com PIN valido.
- [x] Criar testes e2e para erro com PIN invalido.

## Branch Paralela - `feature/01-configuracoes-valor-padrao`

Depende de:

- `feature/00-base-tecnica` mergeada.

Pode rodar em paralelo com:

- `feature/01-jogos-times-inline`.
- `feature/01-palpites-dominio`.

Entregavel visivel:

- Tela admin para visualizar e alterar o valor padrao do palpite.
- Valor exibido em reais na tela.
- Valor salvo em centavos no banco.

Como verificar:

- Acessar `http://localhost:3000/admin/configuracoes`.
- Alterar o valor padrao, por exemplo `10,00` para `15,00`.
- Recarregar a tela e confirmar que o valor permaneceu salvo.
- Rodar `npm test`.
- Rodar `npm run test:integration`.
- Rodar `npm run test:e2e -- --testNamePattern=configuracoes`, se o runner permitir filtro.
- Rodar `npm run test:playwright -- --grep configuracoes`, se o runner permitir filtro.

Checklist da branch:

- [ ] Criar ou completar service de configuracoes.
- [ ] Garantir criacao automatica de configuracao inicial quando nao existir registro.
- [ ] Implementar leitura do valor padrao.
- [ ] Implementar atualizacao do valor padrao.
- [ ] Criar tela admin de configuracoes.
- [ ] Criar testes unitarios para conversao de reais para centavos.
- [ ] Criar testes unitarios para conversao de centavos para reais.
- [ ] Criar testes de integracao para leitura do valor padrao.
- [ ] Criar testes de integracao para atualizacao do valor padrao.
- [ ] Criar teste e2e da tela de configuracoes.
- [ ] Criar validacao Playwright da tela de configuracoes.

## Branch Paralela - `feature/01-jogos-times-inline`

Depende de:

- `feature/00-base-tecnica` mergeada.

Pode rodar em paralelo com:

- `feature/01-configuracoes-valor-padrao`.
- `feature/01-palpites-dominio`.

Entregavel visivel:

- Tela admin para listar jogos.
- Formulario admin para cadastrar jogo.
- Possibilidade de selecionar time existente ou cadastrar novo time inline.
- Possibilidade de editar time inline com aviso de que a mudanca afeta todos os jogos que usam aquele time.
- Bandeiras dos times aparecem na listagem de jogos.
- Valor padrao aparece automaticamente no formulario de novo jogo.

Como verificar:

- Acessar `http://localhost:3000/admin/jogos`.
- Criar um jogo cadastrando os dois times inline.
- Ver o jogo salvo na listagem com nomes, bandeiras, horario e valor.
- Criar outro jogo reutilizando um time existente.
- Editar um time existente inline e confirmar que a alteracao aparece onde o time e usado.
- Rodar `npm test`.
- Rodar `npm run test:integration`.
- Rodar `npm run test:e2e -- --testNamePattern=jogos`, se o runner permitir filtro.
- Rodar `npm run test:playwright -- --grep jogos`, se o runner permitir filtro.

Checklist da branch:

- [ ] Criar ou completar service de times.
- [ ] Criar ou completar service de jogos.
- [ ] Permitir listar times existentes para selecao no formulario de jogo.
- [ ] Permitir cadastrar time mandante inline com nome e bandeira.
- [ ] Permitir cadastrar time visitante inline com nome e bandeira.
- [ ] Permitir editar time inline.
- [ ] Mostrar aviso ao editar time existente informando impacto global.
- [ ] Nao permitir deletar time inline no MVP.
- [ ] Criar tela admin para listar jogos.
- [ ] Criar formulario admin para cadastrar jogo.
- [ ] Carregar valor padrao automaticamente ao abrir formulario de novo jogo.
- [ ] Permitir valor especifico por jogo.
- [ ] Validar nome do time obrigatorio ao criar time inline.
- [ ] Validar URL ou caminho da bandeira obrigatorio ao criar time inline.
- [ ] Validar time mandante obrigatorio.
- [ ] Validar time visitante obrigatorio.
- [ ] Validar que os dois times sejam diferentes.
- [ ] Validar horario obrigatorio.
- [ ] Validar valor do palpite maior ou igual a zero.
- [ ] Implementar edicao de jogo.
- [ ] Implementar abertura e fechamento de palpites.
- [ ] Criar testes unitarios e/ou integracao do cadastro inline de time.
- [ ] Testar criacao de jogo com valor padrao.
- [ ] Testar criacao de jogo com valor especifico.
- [ ] Testar criacao de jogo criando times inline.
- [ ] Testar edicao inline de time existente.
- [ ] Criar teste e2e para fluxo admin de cadastrar jogo criando times inline.
- [ ] Criar validacao Playwright do cadastro de jogo com times inline.

## Branch Paralela - `feature/01-palpites-dominio`

Depende de:

- `feature/00-base-tecnica` mergeada.

Pode rodar em paralelo com:

- `feature/01-configuracoes-valor-padrao`.
- `feature/01-jogos-times-inline`.

Entregavel visivel:

- Regras de participante e palpite funcionando por testes automatizados.
- Service de palpites pronto para ser usado pela area publica e pelo admin.
- Ainda nao precisa ter tela publica nesta branch.

Como verificar:

- Rodar `npm test`.
- Rodar `npm run test:integration`.
- Confirmar testes de normalizacao de nome.
- Confirmar teste de bloqueio de palpite duplicado por pessoa e jogo.
- Confirmar teste de bloqueio de palpite em jogo fechado.

Checklist da branch:

- [ ] Criar ou completar service de palpites.
- [ ] Criar normalizacao de nome do participante.
- [ ] Criar ou reutilizar participante pelo nome normalizado.
- [ ] Validar nome obrigatorio.
- [ ] Validar placares como numeros inteiros maiores ou iguais a zero.
- [ ] Bloquear palpite em jogo fechado.
- [ ] Bloquear segundo palpite da mesma pessoa no mesmo jogo.
- [ ] Implementar leitura de palpites por jogo para uso do admin.
- [ ] Implementar marcar palpite como pago.
- [ ] Implementar marcar palpite como nao pago.
- [ ] Criar testes unitarios para normalizacao de nome.
- [ ] Criar testes unitarios para bloqueio de palpite duplicado por pessoa e jogo.
- [ ] Criar testes unitarios para bloqueio de palpites em jogos fechados.
- [ ] Criar testes de integracao para criacao de participante.
- [ ] Criar testes de integracao para registro de palpite.
- [ ] Criar testes de integracao para controle de pagamento.

## Branch Paralela - `feature/02-publico-jogos-palpites`

Depende de:

- Onda 1 mergeada.

Pode rodar em paralelo com:

- `feature/02-admin-palpites-pagamentos`.

Entregavel visivel:

- Pagina publica lista jogos abertos.
- Pagina publica de detalhe mostra times, bandeiras, horario e valor do palpite.
- Formulario publico de palpite funcionando.
- Tela de confirmacao aparece apos palpite valido.
- Erro amigavel aparece quando o mesmo participante tenta palpitar duas vezes no mesmo jogo.

Como verificar:

- Acessar `http://localhost:3000`.
- Ver jogos abertos cadastrados no admin.
- Abrir o detalhe de um jogo.
- Registrar palpite com nome e placar.
- Ver tela de confirmacao.
- Tentar registrar outro palpite no mesmo jogo com o mesmo nome normalizado.
- Ver mensagem amigavel de palpite duplicado.
- Fechar o jogo no admin e confirmar que novo palpite nao e aceito.
- Rodar `npm test`.
- Rodar `npm run test:e2e`.
- Rodar `npm run test:playwright -- --grep publico`, se o runner permitir filtro.

Checklist da branch:

- [ ] Criar tela publica com lista de jogos abertos.
- [ ] Criar tela publica de detalhe do jogo.
- [ ] Criar formulario publico de palpite.
- [ ] Exibir bandeira dos dois times na listagem e detalhe do jogo.
- [ ] Exibir horario do jogo de forma clara.
- [ ] Exibir valor do palpite em reais.
- [ ] Exibir estado vazio quando nao houver jogo aberto.
- [ ] Exibir mensagem amigavel quando o palpite for duplicado.
- [ ] Criar tela de confirmacao de palpite registrado.
- [ ] Criar testes e2e para listagem publica.
- [ ] Criar testes e2e para detalhe publico do jogo.
- [ ] Criar teste e2e para fluxo publico de registrar palpite.
- [ ] Criar validacao Playwright do fluxo publico completo.

## Branch Paralela - `feature/02-admin-palpites-pagamentos`

Depende de:

- Onda 1 mergeada.

Pode rodar em paralelo com:

- `feature/02-publico-jogos-palpites`.

Entregavel visivel:

- Admin consegue ver os palpites de cada jogo.
- Admin consegue marcar palpite como pago ou nao pago.
- Listagem mostra nome, placar, horario de criacao, valor do jogo e status de pagamento.

Como verificar:

- Registrar palpites pela area publica ou por fixtures de teste.
- Acessar a listagem de palpites do jogo no admin.
- Marcar um palpite como pago.
- Reverter para nao pago.
- Recarregar a pagina e confirmar persistencia.
- Rodar `npm test`.
- Rodar `npm run test:integration`.
- Rodar `npm run test:e2e -- --testNamePattern=pagamento`, se o runner permitir filtro.
- Rodar `npm run test:playwright -- --grep admin-palpites`, se o runner permitir filtro.

Checklist da branch:

- [ ] Criar tela de listagem de palpites por jogo.
- [ ] Exibir nome do participante.
- [ ] Exibir placar palpitado.
- [ ] Exibir status de pagamento.
- [ ] Exibir valor do palpite do jogo.
- [ ] Implementar marcar palpite como pago.
- [ ] Implementar marcar palpite como nao pago.
- [ ] Criar teste e2e para fluxo admin de listar palpites.
- [ ] Criar teste e2e para alterar pagamento.
- [ ] Criar validacao Playwright do fluxo administrativo de palpites.

## Branch Final De UX - `feature/03-ux-responsividade`

Depende de:

- Onda 2 mergeada.

Pode rodar em paralelo com:

- Nao recomendado, pois esta branch pode tocar varias views e CSS.

Entregavel visivel:

- Interface simples, clara e utilizavel em desktop e celular.
- Formularios exibem erros proximos dos campos.
- Paginas possuem estados vazios compreensiveis.
- Fluxos principais podem ser usados sem acessar telas desnecessarias.

Como verificar:

- Abrir o sistema em viewport desktop no Playwright.
- Abrir o sistema em viewport mobile no Playwright.
- Testar formularios com dados invalidos.
- Verificar mensagens de erro e estados vazios.
- Rodar `npm run test:playwright`.

Checklist da branch:

- [ ] Garantir layout utilizavel em desktop.
- [ ] Garantir layout utilizavel em celular.
- [ ] Exibir mensagens de erro proximas dos formularios.
- [ ] Exibir estados vazios, como nenhum jogo aberto.
- [ ] Evitar obrigar o admin a navegar para CRUD separado para criar times.
- [ ] Evitar interface excessivamente complexa.
- [ ] Criar validacao Playwright para viewport desktop.
- [ ] Criar validacao Playwright para viewport mobile.

## Branch Final - `feature/04-validacao-final-mvp`

Depende de:

- Onda 3 mergeada.

Pode rodar em paralelo com:

- Nenhuma branch. Esta etapa valida o MVP integrado.

Entregavel visivel:

- MVP completo funcionando localmente.
- Fluxo publico completo validado.
- Fluxo admin completo validado.
- Todos os testes configurados passando.

Como verificar:

- Rodar `npm test`.
- Rodar `npm run test:integration`.
- Rodar `npm run test:e2e`.
- Rodar `npm run test:playwright`.
- Fazer teste manual rapido do fluxo admin.
- Fazer teste manual rapido do fluxo publico.

Checklist da branch:

- [ ] Rodar testes unitarios.
- [ ] Rodar testes de integracao.
- [ ] Rodar testes e2e.
- [ ] Rodar validacao Playwright.
- [ ] Fazer teste manual rapido do fluxo publico.
- [ ] Fazer teste manual rapido do fluxo admin.
- [ ] Revisar documentacao.
- [ ] Confirmar que o sistema atende ao MVP definido.
