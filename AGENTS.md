# AGENTS.md — Evolum

Instruções para quem constrói o Evolum (pessoa ou agente de IA). Leia antes de mudar qualquer arquivo.

## Missão (5 linhas)

1. O Evolum é uma escola da vida gratuita, de identidade judaico-cristã declarada e hospitalidade radical.
2. Atende adultos que a escola deixou para trás: contas do dia a dia, dinheiro, golpes, direitos, saúde, emoções e comunicação.
3. É um currículo de 21 dias, levado a pequenos grupos por facilitadores, com um app leve que também serve a quem estuda sozinho.
4. Oferece a Escritura e a comunidade sem medir a fé de ninguém; a fé nunca é condição de acesso.
5. Sucesso é a pessoa agir fora da tela e precisar cada vez menos do app.

**Regra fundamental: "O sábio é aquele que aprende com todos."** Ouça toda voz antes de decidir. Não descarte uma recomendação contrária sem lê-la. Limite: aprender com todos não é adorar com todos (I34, F-02).

## Fonte de verdade

- **Especificação (PRD):** [`projects/conselho/n-especificacao-implementacao.md`](projects/conselho/n-especificacao-implementacao.md), Revisão 2.1. Resumo e índice em [`docs/product/prd.md`](docs/product/prd.md).
- **Decisões do fundador:** [`docs/foundation/decisoes-do-fundador.md`](docs/foundation/decisoes-do-fundador.md). Prevalecem sobre a especificação.
- **Fundamentos:** [`docs/foundation/`](docs/foundation/) (manifesto, constituição, política de fontes, declaração de fé).
- **Não use como instrução de construção:** `projects/log/02-evolum-prompt-claude.md` e `projects/log/arquitetura.md`. Eles descrevem outro produto. Ver [`docs/history/README.md`](docs/history/README.md).
- Se a especificação e o código divergirem, vale a especificação. Se a especificação estiver ambígua, pergunte ou abra ADR. Não adivinhe.

## Como trabalhar

- Siga as etapas E0 a E19 da spec (§10), em ordem. Cada etapa termina com CI verde e PR revisado.
- Escreva em português do Brasil: frases curtas, voz ativa, sem jargão.
- Conteúdo sem assinatura de Revisor fica `status: draft`. O build de produção nunca o publica.
- Decisão durável de arquitetura vai para `docs/adr/` (a partir de E1).

## Invariantes Nível 0 (bloqueiam o build)

Copiados de §2.2 da spec. Cada um tem teste automatizado na etapa indicada. Os de Nível 1 (checklist de PR e editorial) estão na mesma tabela da spec.

| Código | Princípio (resumo) | Teste ou verificação |
|---|---|---|
| I1 | Nenhum conteúdo bloqueado por dinheiro, moeda ou desempenho. Todos os Dias abertos. | E8: teste de rota; E4: schema não aceita campo de bloqueio |
| I3 | Sem recompensa variável ou aleatória. | E9: teste de que toda `reward_rule` tem valor fixo |
| I4 | Retorno sem perda e sem culpa. Descanso escolhido conta como dia praticado. | E13: teste E2E dos 30 dias [D2] |
| I5 | A Árvore nunca regride, murcha, seca nem mostra desequilíbrio. | E10: teste de propriedade sobre a projeção |
| I6 | Sefirot só no Mapa das Sefirot e nos Blocos da tradição judaica assinados por `jewish`. Nunca no progresso, Árvore, servidor, métricas, XP ou notificações. | RN-80 a RN-95, com os testes de E1, E4, E10, E11 e E17; o resto (qualidade do texto, dois polos na mesma unidade, desenho) é checklist editorial sob Veto `jewish` |
| I7 | Nenhuma recompensa, métrica individual, cobrança ou KPI ligado à fé. Camada de fé sempre visível, nunca condição de acesso, nunca gera XP. | E9: gates; E15: teste de que nenhum evento de `estudo_fe`/`pratica_fe` chega ao servidor [D2] |
| I10 | "Preciso de ajuda agora" sempre visível, sem login e offline. "Sair agora" nas telas de crise, violência e da Lição de perdão. | E5: teste E2E offline sem conta; E11: P6 (RN-103) |
| I11 | Fé, emoção, saúde, perdão e reflexão ficam só no aparelho. Pack idêntico para todos. Nenhuma URL, query, cabeçalho ou evento revela bloco sensível aberto. | E11: teste E2E que inspeciona corpo, URL, query e cabeçalhos de toda requisição, com e sem sessão (lista de ids sensíveis em §8.6, "Testes"); E5: `matcher` do middleware e teste de que o check-in não gera evento no Sentry; E4: hash do pack não varia por preferência; E4: RN-101 regra 14 (Dia 16 sem áudio humano) |
| I12 | Nenhuma pergunta aberta que provoque revelação de risco; nenhuma escala clínica. | E4: lint que rejeita campo de texto livre fora da lista permitida (RN-63) |
| I14 | Conteúdo sensível só com assinatura do Revisor do domínio; conteúdo judaico só com `jewish`, sob Veto. Nível 1, vira Nível 0 no CI de conteúdo. | E4: CI recusa publicação sem assinatura; check `review-approvals` por domínio (RN-59) |
| I15 | IA não gera versículo nem citação, não publica, não diagnostica. Correção de matemática é código determinístico. | E1: lint de dependências proíbe SDKs de LLM; E3: testes do motor |
| I16 | O cliente nunca envia valor de XP. Ledger append-only imposto pelo banco. Idempotência por constraint. | E2 e E9: testes contra Postgres real |
| I17 | Público 18+. Declaração na entrada, antes da primeira Lição, e ao criar Conta. | E6: teste E2E da declaração na entrada; E7: teste de bloqueio no registro |
| I21 | Toda Missão tem Variante sem custo, sem sair de casa e sem contato obrigatório. "Não deu" sem perda. | E4: schema exige `variants.no_cost` com flags |
| I22 | Perdão ≠ reconciliação ≠ obrigação. `topic: perdao` só com Protocolo P completo. Nada sobre perdão sai do aparelho além do que sai de qualquer Lição. | E4: lint do Protocolo P, 14 regras com fixture (RN-101); E5 e E11: testes P1 a P14 (RN-103) |
| I23 | Blocos de proteção gerados pelo sistema a partir de `sensitive_flags`, nunca digitados pelo autor. | E11: teste de renderização; P5 (RN-103); RN-92 |
| I27 | Cronômetro desligado por padrão. | E6: teste de componente |
| I28 | Modo calmo disponível. | E13: teste E2E |
| I33 | Não existe moeda no MVP. Sem carteira, loja, produto ou pedido no código. | E1: teste de arquitetura sobre nomes exatos (ver "Regra de nomes") |

Texto integral de cada invariante: §2.2 da spec. Na dúvida, vale o texto da spec.

## Regra de nomes (I33)

- **Coluna de ordem chama `position`.** Nunca `sort_order` nem `display_order`.
- Nomes proibidos como nome exato de tabela, coluna de tipo, segmento de rota ou rota de API (comparação por fronteira de palavra, `snake_case` e `kebab-case` separados em palavras): `wallet`, `shop`, `store`, `product`, `order`, `purchase`, `coin`, `seed_balance`.
- Por isso a tabela de eventos chama `app_event` e o tipo de Item "ordenar" chama `sequence`.
- No servidor, nada de `sefir`, `sefirot` ou nome de nó sefirótico (RN-84).

## Comandos

| Comando | O que faz | Disponível |
|---|---|---|
| `pnpm i` | Instala dependências | a partir de E1 |
| `pnpm dev` | Sobe o app local | a partir de E1 |
| `pnpm build` | Compila todos os pacotes | a partir de E1 |
| `pnpm test` | Roda Vitest (e Playwright onde houver) | a partir de E1 |
| `pnpm lint` | ESLint + `dependency-cruiser` | a partir de E1 |
| `pnpm typecheck` | TypeScript strict | a partir de E1 |
| `pnpm db:up` | Sobe o Postgres local (Docker) | a partir de E2 |
| `pnpm db:migrate` | Aplica migrations do Drizzle e `roles.sql` | a partir de E2 |
| `pnpm db:seed` | Grava a semente determinística de dev | a partir de E2 |
| `pnpm db:test` | Testes de integração com Postgres real | a partir de E2 |
| `pnpm content:check` | Valida `content/` contra schemas e regras | a partir de E4 |
| `pnpm budget` | Orçamento de bundle de RNF-01 depois do build: JS inicial em brotli, código próprio em gzip (a arte é medida em `pnpm content:build`) | a partir de J4 |

## O que não construir (§11 da spec)

Não construa nada desta lista, mesmo que pareça fácil. Se precisar, abra ADR e pergunte.

1. Moeda (Seeds ou qualquer nome), carteira, loja, produtos, pedidos, "oportunidades" compráveis, certificados de ato moral.
2. Níveis nomeados, conquistas por tempo de uso, ranking, ligas, streak.
3. `apps/admin`, RBAC editorial, edição de conteúdo pela web. **Um app só:** `apps/web`.
4. Qualquer IA generativa: mentor, geração de Itens ou versículos, resumo, tradução.
5. Unidade completa de perdão. No MVP entra só a Lição do Dia 16, com Protocolo P.
6. Trilha bíblica com XP.
7. "Outras vozes" judaicas na fatia; trilha judaica; `concept` e `concept_relation`. Cabala fora, exceto o Mapa das Sefirot e os Blocos da tradição judaica de §6.10.
8. Escalas clínicas, check-in com escala numérica, detecção de risco em texto livre.
9. Diário ou qualquer texto livre no servidor.
10. Notificações push, SMS, WhatsApp API, login por telefone.
11. Comunidade digital, chat, fórum, comentários, Floresta, benefícios reais.
12. Menores de 18 anos.
13. `next-intl`, app nativo, TWA, contador de passos, câmera, geolocalização.
14. Trilhas completas de corpo e comida.
15. Elo por competência; teste adaptativo além do pré-teste do Dia 1.
16. Plano de 90 dias; Soroban e Trachtenberg como conteúdo.
17. Analytics de terceiros, pixels, SDKs de publicidade.
18. Opção de ocultar a Camada de fé.
19. Botão de compartilhar conteúdo.

**Dependências proibidas (§8.1, "Excluídos", e Revisão 3, §9.1 regra 14):** Zustand, TanStack Query, Vercel AI SDK, next-intl, Motion, qualquer SDK de LLM, `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `pixi.js`, `three`, `phaser`, `gsap`. O lint de E1 e J4 as bloqueia.

## Pacotes por domínio (decisão do fundador; ADRs em `docs/adr/`)

**Cada domínio (bounded context) é um pacote do workspace, e cada domínio é um schema próprio no mesmo banco PostgreSQL.** Prevalece sobre §8.1/§8.2 da spec (que previa um `packages/core` único). Detalhes: `docs/adr/fronteiras-de-dominio.md`, `docs/adr/persistencia.md`, `docs/adr/idioma-do-codigo.md`.

| Pacote | Schema PG | Papel |
|---|---|---|
| `@evolum/identity` | `identity` | Conta, perfil, consentimento, idade, exclusão, rate limit |
| `@evolum/content` | `content` | Schemas de conteúdo, regras de publicação, compilador de packs |
| `@evolum/learning` | `learning` | Tentativa, resposta, Domínio, Revisão espaçada |
| `@evolum/economy` | `economy` | Regras de XP, gates, ledger, projeção da Árvore |
| `@evolum/insights` | `insights` | Eventos e consultas agregadas |
| `@evolum/items` | — | Motor de Itens puro (PRNG, templates, correção) |
| `@evolum/db` | — | Só infraestrutura: conexão, runner de migrations, `roles.sql`, docker-compose. Sem tabelas |
| `@evolum/ui`, `@evolum/eslint-config`, `@evolum/typescript-config` | — | UI e configs compartilhadas |

Dentro de cada pacote de domínio (hexagonal): `src/domain` (puro), `src/ports` (interfaces), `src/application` (casos de uso; só domain e ports), `src/infra` (Drizzle, `pgSchema('<domain>')`, repositórios), `src/composition.ts`. Exports: `.`, `./domain`, `./ports`, `./composition`.

Regras rápidas:
- Repositórios recebem o handle do banco; nunca leem env nem criam conexão.
- Escrita atômica entre domínios: `createTransactionRunner` de `@evolum/db`, reconstruindo os repositórios sobre o mesmo handle.
- Uma cadeia de migrations em `packages/db/migrations`; migration aplicada é imutável.
- `undefined` não altera coluna; `null` limpa.
- **Idioma:** tudo que um dev nomeia em inglês (pastas, arquivos, rotas, identificadores, testes); texto do usuário em português.

## Fronteiras (§8.5 adaptada, impostas por `dependency-cruiser`)

1. `packages/*/src/domain/**` e `ports/**` não importam `next`, `drizzle-orm`, nem outro pacote de domínio; `application` não importa `infra`.
2. Entre domínios, só `/ports` ou `/composition`; apps usam raiz, `/domain`, `/ports`, `/composition`. Import de caminho interno (`@evolum/x/src/...`) é proibido.
3. Nenhum pacote importa schema/infra de outro domínio: nada de join entre schemas por import de tabela alheia. Integração entre domínios passa por API pública ou evento.
4. `@evolum/economy` não depende de `@evolum/content`. Recebe `regime`, `activity_kind` e `confessional` carimbados no `learning_event`.
5. `apps/web/lib/local/personal*` não pode ser importado por arquivo que faça `fetch`.
6. Arquivos de servidor têm `import "server-only"`.
7. Regras de XP, teto, Domínio, agenda de Revisão e projeção da Árvore ficam em funções puras de `@evolum/learning/domain` e `@evolum/economy/domain` (exports sem infra), usadas pelo aparelho e pelo servidor. Proibido reimplementá-las em `apps/web`.
8. Páginas de `apps/web/app/(learn)/**` não importam sessão do servidor nem `cookies()`/`headers()`.
9. `apps/web/lib/screens/sefirot-map/**` não importa `@evolum/learning`, `@evolum/economy`, `lib/local/**` nem sessão (RN-90).
10. Toda API autenticada passa por `apps/web/lib/api/authed.ts`. `fetch` com cookie fora dele é proibido.

## Repositório público

O repositório é **público** por decisão do fundador (29/11/2026). Portanto:

- Nunca grave segredo, chave, `.env`, credencial ou dado pessoal no repositório.
- Nunca grave texto bíblico licenciado no repositório (RN-53). No piloto, só Texto recontado + Versículo-chave "(adaptado)".
- Dados de teste são sintéticos.

## Conselho consultivo (skills)

As skills do conselho estão em [`.claude/skills/`](.claude/skills/). Para dúvida de domínio, use a orquestradora **`evolum-conselho`**: ela escolhe o conselheiro e a ordem (conselho → integração → filosofia → guru → especificação → verificação). Atalhos úteis:

- `evolum-linguista-especificacao` (n): atualizar a spec, dizer o comportamento padrão.
- `evolum-engenheiro-verificacao` (o): conferir se um PR ou plano respeita a spec e os invariantes.
- `evolum-arquitetura` (b): stack, banco, ledger, offline, LGPD, ADR.

Os pareceres ficam em `projects/conselho/`; o histórico de concepção, em `projects/log/`. Não mova esses arquivos: as skills apontam para eles.
