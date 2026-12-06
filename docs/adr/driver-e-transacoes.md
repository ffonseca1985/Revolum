# Driver e transações

## Contexto

A especificação (§8.1) deixou em aberto o driver do Drizzle: `neon-serverless` (Pool/WebSocket) ou `node-postgres` nas rotas transacionais, e `neon-http` só em leitura **[V]**. A sincronização (§8.4) grava tentativa, respostas, `learning_event`, `reward_grant`, teto diário e `ledger_entry` numa transação interativa por item, com `INSERT … ON CONFLICT … RETURNING` e UPDATE condicional (RN-04). Local e no CI, o banco é o Postgres do Docker; em nuvem, o Neon previsto, com a Vercel (funções Node em `gru1`).

## Decisão

Um driver só, **`node-postgres` (`pg`)**, em todo lugar: desenvolvimento, CI, migrations e produção. `createDatabase` de `@evolum/db` abre um `pg.Pool` e devolve o handle Drizzle (`drizzle-orm/node-postgres`).

- Em produção, a aplicação usa a string de conexão **com pooler** do Neon (PgBouncer em modo transação). Migrations, `roles.sql` e seed usam a string **direta**, sem pooler.
- Não usamos `@neondatabase/serverless` nem `neon-http`. Se a medição de E17 mostrar latência de conexão inaceitável nas funções, a troca é local a `createDatabase`; repositórios e casos de uso não mudam, porque recebem o handle.
- Toda escrita entre domínios usa `createTransactionRunner`, que abre a transação com isolamento **READ COMMITTED** e reconstrói os repositórios sobre o handle da transação.

## Regras e invariantes

- Só `packages/db/src/database.ts` cria conexão. Repositórios recebem o handle e nunca leem variáveis de ambiente.
- Um caso de uso que escreve em mais de um domínio roda dentro de um único `createTransactionRunner`. Dentro dele, nenhum repositório usa o pool original.
- READ COMMITTED é o nível fixo. A correção sob concorrência vem de constraints e de UPDATE condicional, não de isolamento mais alto: `UNIQUE` de `reward_grant` (RN-08), `ON CONFLICT DO NOTHING` em `attempt` e o `UPDATE … WHERE amount + :xp <= 50 RETURNING` de `daily_xp` (RN-04), reforçado pelo `CHECK (amount BETWEEN 0 AND 50)`.
- Nada de estado de sessão entre transações (`SET` sem `LOCAL`, prepared statements nomeados, `LISTEN`, advisory lock de sessão) no caminho da aplicação, porque o pooler em modo transação não o preserva. Dentro de uma transação, `SET LOCAL` é permitido.
- Migrations, `roles.sql` e seed rodam pela conexão direta (`pnpm db:migrate`, `pnpm db:seed`).
- Chaves UUIDv7 são geradas pela aplicação (`uuidv7()` de `@evolum/db`), não por `uuidv7()` do Postgres 18, para o schema rodar em Postgres 16 ou mais novo.

## Justificativa

`pg` faz transação interativa com o mesmo código no Docker, no CI e no Neon; testar contra Postgres real exercita o driver de produção. Um driver só reduz a superfície e a matriz de testes. O pooler do Neon atende o volume do piloto com conexões curtas das funções; o caminho de troca para `neon-serverless` fica isolado em um arquivo, se a medição pedir.
