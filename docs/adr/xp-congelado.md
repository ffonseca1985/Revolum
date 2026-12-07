# XP congelado

## Contexto

O fundador decidiu em 06/12/2026 (FJ-19): o XP sai da tela para todos os Perfis e nenhum fluxo grava XP. O schema `economy`, as migrations e `rewards.ts` ficam no repositório, congelados, até o piloto mostrar se fazem falta. A etapa E9 fica suspensa, não apagada. A Árvore é a única progressão visível (I48, RN-135, AJ-06).

A Árvore nunca dependeu do XP: Água é dada (RN-13), Raiz vem de Missão (RN-12), Galho de Lição concluída (RN-14), Folha de Domínio (RN-15). Nenhuma regra da Árvore lê o ledger (parecer m §3.1). Código parado não é métrica; código lido por um painel é. Por isso o congelado não pode ter leitor.

## Decisão

O XP fica no repositório e fora do produto:

- **Congelado e mantido:** as cinco tabelas do schema `economy` (`reward_rule`, `reward_grant`, `ledger_entry`, `xp_balance`, `daily_xp`), os `CHECK`, os papéis de `packages/db/roles.sql`, as migrations aplicadas, `packages/economy/src/domain/rewards.ts` e os testes de E2 e de `rewards.ts`, que continuam verdes.
- **Removido do produto:** toda exibição de XP no aparelho (Fim da Lição, Revisão, "Eu") e todo cálculo local (`apps/web/lib/local/attempts.ts` não chama `applyReward`).
- **Fim natural (RF-54) no lugar do RF-14:** o fim da Lição mostra "Você praticou: {Competências}", sem número, e convida para a Missão, fora da tela.
- **O XP local já gravado** por builds anteriores fica no campo `xp` do `progress_cache`, sem leitura, sem escrita e sem migração. O banco do aparelho continua na versão 1.

## Regras e invariantes

1. `rewards.ts` não é exportado pelo índice `@evolum/economy/domain`. Só arquivos de `packages/economy/src/**` o importam, por caminho relativo. O índice fica livre para `tree.ts` e `map.ts`, que `apps/web` vai usar.
2. Nada fora de `packages/economy` chega a `rewards.ts` ou a `packages/economy/src/infra/schema.ts`, nem por reexportação. Regra `xp-frozen` do `.dependency-cruiser.cjs` (§9.1 regra 10), com fixture em `tests/architecture/i48-xp-frozen.test.ts`.
3. Nenhum arquivo de `apps`, `packages` ou `scripts` cita `reward_grant`, `ledger_entry`, `xp_balance` ou `daily_xp` (nem os nomes Drizzle) fora de `packages/economy/src/infra/`, `packages/db/migrations/` e `packages/db/roles.sql`. Nenhuma migration cria view sobre essas tabelas. Não existe rota de cron nem de reconciliação (RN-10 não é construída). Teste: `tests/architecture/i48-xp-frozen.test.ts`.
4. O texto "XP" não aparece em nenhuma tela, com ou sem Modo calmo. Teste: `apps/web/e2e/xp-frozen.spec.ts`.
5. O campo de XP do aparelho tem tipo local em `apps/web` (`xp?: unknown`), sem import de `@evolum/economy`. Teste: `apps/web/lib/local/xp-frozen.test.ts`.
6. Pendência conhecida: o seed de desenvolvimento (`packages/db/seed.sql`) ainda insere os 10 XP do Dia 1. Ele está fora do escopo de J2 e fica numa exceção nomeada do teste da regra 3, que deve sair na próxima mudança de `packages/db`.

## Como descongelar

Só por decisão escrita do fundador e com este ADR reescrito. O piloto precisa mostrar que a falta do XP prejudica a pessoa a agir fora da tela (F-15: Missões feitas ou tentadas), não que o app perdeu uso. "Métrica interna" nunca é motivo: XP lido por painel, relatório ou view é XP em uso (I30, I46, m §2.3 item 2). Descongelar por inércia, "por via das dúvidas" ou para medir engajamento é proibido.

## Justificativa

Congelar em vez de apagar mantém as migrations aplicadas imutáveis e custa pouco. A pergunta "o XP faz falta?" fica para os dados do piloto. As regras acima impedem que o código parado volte a ser lido sem que alguém decida isso por escrito.
