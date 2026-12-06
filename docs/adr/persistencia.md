# Persistência

## Contexto

O ledger de XP exige que aprendizagem e recompensa sejam gravadas na mesma transação (I16, §8.4 da especificação). Ao mesmo tempo, cada domínio deve ser dono dos seus dados ([Fronteiras de domínio](fronteiras-de-dominio.md)).

## Decisão

Um único banco PostgreSQL, com **um schema por domínio**: `identity`, `content`, `learning`, `economy`, `insights`. Localmente e no CI, o Postgres roda em Docker (`docker-compose.yml`); em nuvem, o provedor será escolhido quando o fundador criar as contas (Neon previsto na especificação).

`@evolum/db` é o shared kernel de persistência: cria a conexão, oferece o executor de transação entre domínios e mantém a cadeia única de migrations. Não declara tabelas.

## Regras e invariantes

- Cada domínio é dono do seu schema e das suas tabelas, declaradas só em `packages/<domain>/src/infra/schema.ts`. Estar no mesmo banco não autoriza um domínio a ler ou escrever tabela de outro.
- Chave estrangeira entre schemas é permitida quando os dois ciclos de vida são controlados por este sistema. Se um escritor externo puder recarregar a tabela de destino, a integridade é guardada no caminho de escrita da aplicação, não por FK.
- Repositórios recebem o handle do banco. Nunca leem variáveis de ambiente nem criam conexões.
- Escrita atômica entre domínios usa `createTransactionRunner` de `@evolum/db`: o caso de uso reconstrói os repositórios de cada domínio participante sobre o mesmo handle de transação. Dentro da transação, nenhum repositório escreve pelo pool original.
- Há **uma** cadeia de migrations, em `packages/db/migrations`, gerada a partir dos schemas de todos os domínios (`drizzle-kit` com `schemaFilter` restrito aos cinco schemas). Migration aplicada é imutável, inclusive comentários; mudança é sempre uma nova migration para frente. O CI gera de novo e falha se sobrar diferença entre os `schema.ts` e a cadeia.
- Chave estrangeira entre schemas não é declarada no `schema.ts` (seria importar a tabela de outro domínio). Ela vai numa migration escrita à mão (`drizzle-kit generate --custom`), como `0001_cross_schema_constraints.sql`: `user_id` → `identity.user` com `ON DELETE CASCADE`; fatos de `learning` → tabelas de `content`; `insights.cohort_weekly_snapshot` → `learning.cohort` com `ON DELETE CASCADE` (RN-78). `economy` não tem chave para `learning` nem para `content`.
- Restrições de domínio que o banco consegue conferir ficam em `CHECK` com nome: enums como `text` com `IN (...)`, gates de regime de `reward_rule` (RN-05), coerência de `lesson_version` (RN-27), teto de `daily_xp` (RN-04), `xp_balance >= 0`, `seed` entre 0 e 4294967295 (RN-24), slot 99 só para Revisão (RN-03), código de Turma no alfabeto de RF-31.
- Valores de regra que o sistema precisa para funcionar (as `reward_rule` iniciais, RN-02 e RN-03) entram por migration, não pelo seed.
- Migrations, locks de sessão e LISTEN/NOTIFY usam a conexão direta, nunca um pooler em modo transação ([Driver e transações](driver-e-transacoes.md)).
- Escrita com campo anulável preserva o sentido: `undefined` não altera a coluna (ou usa o default no insert); `null` limpa a coluna.

### Papéis (`packages/db/roles.sql`)

`roles.sql` é idempotente e roda depois de toda migration (`pnpm db:migrate`), para que tabela nova receba os privilégios. Os papéis são grupos `NOLOGIN`; cada ambiente cria seus usuários de login fora do repositório e os põe no grupo (`GRANT evolum_app TO <login>`). Os testes usam `SET LOCAL ROLE`.

| Papel | Privilégios |
|---|---|
| `evolum_app` (a aplicação) | `SELECT, INSERT, UPDATE, DELETE` em `identity`, `learning`, `economy`, `insights`; só `SELECT, INSERT` em `content` (imutável depois da importação). Exceções: em `economy.ledger_entry` e `identity.consent`, só `SELECT, INSERT`; sem `DELETE` em `identity.user` e em `economy.reward_grant` |
| `evolum_privacy` (só o caso de uso de exclusão, RN-74 e RN-78) | `SELECT, DELETE` em `identity`, `learning`, `economy`, `insights`; `UPDATE (revoked_at)` em `identity.consent` |

- `evolum_app` não apaga `identity.user`: a cascata de chave estrangeira roda com os direitos do dono da tabela e apagaria o ledger por tabela. Apagar uma pessoa é exclusivo de `evolum_privacy`.
- A semente de dev (`packages/db/seed.sql`, `pnpm db:seed`) é determinística, sintética e idempotente, e é o único conteúdo do branch `preview-base` (RF-37). Nunca roda com `NODE_ENV=production`.

### Pendente

- Revogar o consentimento `participacao_turma` quando o membro sai da Turma (RF-31 CA1, RN-78) precisa gravar `revoked_at`, e `evolum_app` não tem UPDATE em `identity.consent`. Em E14, escolher entre `GRANT UPDATE (revoked_at)` a `evolum_app` (com guarda de que `revoked_at` só passa de nulo a preenchido) e registrar a revogação por outro caminho. Até lá vale a regra estrita.
- As views de `insights` de §7.1 (`weekly_practitioners`, `lessons_by_day`, `mission_rates` e as do piloto) entram com as métricas, em E15.
- Nada de Redis, pgvector ou banco de grafo no MVP (§8.1 da especificação).

## Justificativa

Um banco só preserva a transação atômica entre learning e economy, que o ledger exige, sem coordenação distribuída. O schema por domínio espelha o pacote: quem lê o banco sabe qual pacote é dono de cada tabela, e os papéis podem ser concedidos por schema. Repositórios que recebem o handle tornam a segurança da conexão padrão e permitem compor a mesma transação entre domínios.

## Futuro (não implementado)

Se outro sistema precisar saber quando um registro muda, o padrão será uma outbox escrita por trigger na mesma transação, com ponteiros `{ source, type, id, version }` e versão que só sobe. Não faz parte do MVP.
