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
- Há **uma** cadeia de migrations, em `packages/db/migrations`, gerada a partir dos schemas de todos os domínios (`drizzle-kit` com `schemaFilter` restrito aos cinco schemas). Migration aplicada é imutável, inclusive comentários; mudança é sempre uma nova migration para frente.
- Migrations, locks de sessão e LISTEN/NOTIFY usam a conexão direta, nunca um pooler em modo transação.
- Escrita com campo anulável preserva o sentido: `undefined` não altera a coluna (ou usa o default no insert); `null` limpa a coluna.
- Papéis do banco (`roles.sql`) concedem privilégios por schema. `evolum_app` não tem UPDATE nem DELETE em `economy.ledger_entry` nem em `identity.consent`; `evolum_privacy` tem DELETE só para exclusão de conta.
- Nada de Redis, pgvector ou banco de grafo no MVP (§8.1 da especificação).

## Justificativa

Um banco só preserva a transação atômica entre learning e economy, que o ledger exige, sem coordenação distribuída. O schema por domínio espelha o pacote: quem lê o banco sabe qual pacote é dono de cada tabela, e os papéis podem ser concedidos por schema. Repositórios que recebem o handle tornam a segurança da conexão padrão e permitem compor a mesma transação entre domínios.

## Futuro (não implementado)

Se outro sistema precisar saber quando um registro muda, o padrão será uma outbox escrita por trigger na mesma transação, com ponteiros `{ source, type, id, version }` e versão que só sobe. Não faz parte do MVP.
