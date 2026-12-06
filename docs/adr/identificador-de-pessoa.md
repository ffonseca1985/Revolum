# Identificador de pessoa

## Contexto

§7.1 manda que `identity.user.id` use o tipo e o gerador do Better Auth (esperado: `text`, **[V na versão de E2]**) e que toda coluna `user_id` tenha o mesmo tipo, definido uma vez. As tabelas do Better Auth ficam em `identity` se a configuração permitir; senão, em `public`, com ADR. O Better Auth entra em E7; em E2 só o schema existe.

## Decisão

- `identity.user.id` é **`text`**. O Better Auth gera o id como texto aleatório; não o trocamos por UUID (`advanced.database.generateId`), para seguir o padrão da biblioteca.
- O tipo é definido uma vez, no construtor `userId()` de `packages/db/src/columns.ts`. Toda coluna que guarda uma pessoa usa `userId()`: `user.id`, `user_id` de todos os schemas e `cohort.facilitator_user_id`.
- As tabelas do Better Auth (`user`, `session`, `account`, `verification`) ficam no schema **`identity`**. O adaptador Drizzle do Better Auth aceita `schemaName`; em E7 a configuração usa `drizzleAdapter(db, { provider: "pg", schemaName: "identity" })` e recebe as tabelas declaradas em `packages/identity/src/infra/schema.ts`. Chaves do objeto seguem os nomes de campo do Better Auth (`emailVerified`, `userId`); colunas, `snake_case` (`email_verified`, `user_id`).
- Diferença deliberada em relação ao gerador do Better Auth: `user.email` aceita nulo (§7.1), mantendo `UNIQUE`. Com Google e código por e-mail, o Better Auth sempre grava o e-mail; a coluna anulável não o impede.
- As demais chaves próprias (tentativa, grant, Turma etc.) são `uuid`, em UUIDv7 ([Driver e transações](driver-e-transacoes.md)).

## Regras e invariantes

- Nenhuma coluna de pessoa é declarada com `text(...)` ou `uuid(...)` direto: sempre `userId()`.
- Toda coluna `user_id` fora de `identity` tem chave estrangeira para `identity.user(id)` com `ON DELETE CASCADE` (migration de constraints entre schemas). Apagar o `user`, o que só `evolum_privacy` pode fazer, apaga as linhas da pessoa em todos os schemas (RN-74).
- Em E7, se a versão instalada do Better Auth exigir outra forma (outro tipo de id, `email` obrigatório, colunas a mais), a mudança é uma migration nova e a atualização deste arquivo; o `userId()` continua o único lugar do tipo.

## Justificativa

Seguir o gerador do Better Auth evita mapear ids na autenticação. Um construtor único impede que uma tabela nova use outro tipo e quebre as chaves estrangeiras. Manter as tabelas em `identity` deixa todo dado de conta num schema só, com os mesmos papéis e a mesma exclusão.
