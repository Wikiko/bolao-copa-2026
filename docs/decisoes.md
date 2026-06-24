# Decisoes

## Produto

- O sistema sera usado por familiares.
- O sistema sera simples e nao tera login tradicional para participantes.
- Participantes registram palpites informando o nome.
- Cada pessoa pode registrar 1 palpite por jogo.
- O MVP nao tera ranking.
- O MVP nao tera pagamento automatizado.
- O controle de pagamento sera manual pelo admin.

## Administracao

- A area administrativa sera protegida por PIN simples.
- O PIN deve ser configurado por variavel de ambiente.
- O admin podera cadastrar times diretamente no formulario de jogo.
- O admin podera cadastrar jogos.
- O admin podera configurar o valor padrao do palpite.
- O admin podera alterar o valor de um jogo especifico.
- O admin podera abrir e fechar palpites de um jogo.
- O admin podera visualizar palpites por jogo.
- O admin podera marcar palpites como pagos ou nao pagos.
- Uma tela separada de CRUD de times nao e obrigatoria para o MVP.

## Valor Do Palpite

- O valor padrao deve ficar em uma area de configuracao.
- O valor padrao sera usado como sugestao ao cadastrar um jogo.
- O valor do palpite deve ser salvo no jogo.
- Alterar o valor padrao nao deve alterar jogos ja cadastrados.
- Valores monetarios devem ser armazenados em centavos.

## Frontend

- O frontend nao precisa ser SPA.
- As telas devem ser renderizadas pelo NestJS.
- O sistema deve usar formularios HTML tradicionais.
- O formulario de jogo deve permitir selecionar time existente ou cadastrar novo time inline.
- O admin nao deve precisar sair do cadastro de jogo para criar um time ausente.
- A validacao visual e de fluxo deve ser feita com Playwright.
- A interface deve funcionar bem em desktop e celular.

## Backend

- O backend sera desenvolvido com Node.js e NestJS.
- O banco sera SQLite.
- O acesso ao banco sera feito com Prisma.
- Como SQLite no Prisma nao suporta enum nativo, o status do jogo sera armazenado como `String` com valores esperados `OPEN` e `CLOSED`.
- O codigo deve ser simples e direto.
- Abstracoes devem ser criadas apenas quando houver necessidade real.

## Testes E Qualidade

- As implementacoes devem seguir TDD sempre que possivel.
- Cada implementacao de regra de negocio deve possuir teste automatizado.
- Devem existir testes unitarios.
- Devem existir testes de integracao.
- Devem existir testes e2e.
- O frontend deve ser validado com Playwright pelo OpenCode.
- Nenhuma funcionalidade principal deve ser considerada concluida sem verificacao automatizada adequada.

## Identificacao Do Participante

- A identificacao inicial sera feita pelo nome normalizado.
- O nome normalizado deve reduzir diferencas de espaco e caixa.
- O telefone podera existir como campo opcional para evolucao futura.
- Caso a familia tenha nomes repetidos, a estrategia pode evoluir para `nome + telefone`.

## Regras De Palpite

- Jogo aberto aceita novos palpites.
- Jogo fechado nao aceita novos palpites.
- Placar deve aceitar apenas numeros inteiros maiores ou iguais a zero.
- O mesmo participante nao pode palpitar duas vezes no mesmo jogo.
- A mensagem de erro para palpite duplicado deve ser clara e amigavel.
