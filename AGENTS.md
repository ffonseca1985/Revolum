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

- **Especificação (PRD):** [`projects/conselho/n-especificacao-implementacao.md`](projects/conselho/n-especificacao-implementacao.md), Revisão 3.1 (06/12/2026; incorpora as Revisões 3 e 3.1 e a errata da segunda verificação). Resumo e índice em [`docs/product/prd.md`](docs/product/prd.md).
- **Decisões do fundador:** [`docs/foundation/decisoes-do-fundador.md`](docs/foundation/decisoes-do-fundador.md). Prevalecem sobre a especificação. As decisões de 06/12/2026 (FJ) estão na §12.4 da spec; **FJ-01 ainda não está assinada**. Só o fundador assina; agente nenhum edita esse arquivo para marcar assinatura.
- **Fundamentos:** [`docs/foundation/`](docs/foundation/) (manifesto, constituição, política de fontes, declaração de fé).
- **Não use como instrução de construção:** `projects/log/02-evolum-prompt-claude.md` e `projects/log/arquitetura.md`. Eles descrevem outro produto. Ver [`docs/history/README.md`](docs/history/README.md).
- Se a especificação e o código divergirem, vale a especificação. Se a especificação estiver ambígua, pergunte ou abra ADR. Não adivinhe.

## Como trabalhar

- E0 a E6 estão feitas. Agora siga as etapas J0 a J14 da spec (§10.1), na ordem e com as condições de lá; a faixa adulta (E11, E12, E13, E17, E18) corre em paralelo. E7, E8 e E9 estão pausadas até P9. Cada etapa termina com CI verde e PR revisado.
- **Nenhum código de Perfil de menor (J8 em diante) antes de FJ-01 assinada.**
- Escreva em português do Brasil: frases curtas, voz ativa, sem jargão.
- Conteúdo sem assinatura de Revisor fica `status: draft`. O build de produção nunca o publica.
- Decisão durável de arquitetura vai para `docs/adr/` (a partir de E1).

## Invariantes Nível 0 (bloqueiam o build)

Copiados de §2.2 da spec. Cada um tem teste automatizado na etapa indicada. Os de Nível 1 (checklist de PR e editorial) estão na mesma tabela da spec.

| Código | Princípio (resumo) | Teste ou verificação |
|---|---|---|
| I1 | Nenhum conteúdo bloqueado por dinheiro, moeda ou desempenho. Todos os Dias abertos. Filtrar Trilhas pela Faixa etária é proteção, não bloqueio; entre as Trilhas visíveis, todo Dia publicado abre, sem depender de Dia anterior, Guardião ou Prova de porta. | E4: schema não aceita campo de bloqueio; J3: teste de rota de `/day/[n]`; J6: nenhuma Parada bloqueada; J8: filtro só por `audience`; E8 (na retomada): rota no servidor |
| I3 | Sem recompensa variável ou aleatória. | J6: `content:check` recusa campo de acaso (I40); J5 e J6: `projectTree` e `projectMap` dão o mesmo resultado para a mesma sequência de fatos; teste de valores fixos de `rewards.ts` continua verde, congelado (I48) |
| I4 | Retorno sem perda e sem culpa. Descanso escolhido conta como dia praticado. | E13: teste E2E dos 30 dias [D2] |
| I5 | A Árvore nunca regride, murcha, seca nem mostra desequilíbrio. Nenhum número na Árvore nem no Mapa, fora da lista acessível. | J5 (feito) e J6: um só teste de propriedade para Árvore e Mapa (com I38), 1.000 sequências; zero fatos → Água; SVG sem dígito |
| I6 | Sefirot só no Mapa das Sefirot e nos Blocos da tradição judaica assinados por `jewish`. Nunca no progresso, Árvore, servidor, métricas, XP ou notificações. | RN-80 a RN-95, com os testes de E1, E4, E10, E11 e E17; o resto (qualidade do texto, dois polos na mesma unidade, desenho) é checklist editorial sob Veto `jewish` |
| I7 | Nenhuma recompensa, métrica individual, cobrança ou KPI ligado à fé. Camada de fé sempre visível, nunca condição de acesso, nunca gera XP. Fato de fé nunca faz nascer Galho, Folha, Parada feita, Descoberta nem Tesouro; abrir Bloco de fé nunca gera fato do Mapa. "Sempre visível" vale para Perfil adulto; no Perfil de menor, a Camada de fé segue RN-130 (duas chaves; a escolha é do Responsável, nunca do menor) (IJ-14) [D2]. | J5 e J6: propriedade com fatos de fé; J8: duas chaves; E15 (na retomada): nenhum evento de `estudo_fe`/`pratica_fe` chega ao servidor [D2] |
| I10 | "Preciso de ajuda agora" sempre visível, sem login e offline. "Sair agora" nas telas de crise, violência e da Lição de perdão. O botão nunca se mexe e nunca espera transição (RNF-18). | E5: teste E2E offline sem conta; E11: P6 (RN-103); J6: clique no botão no meio de uma transição abre a ajuda (IJ-11) |
| I11 | Fé, emoção, saúde, perdão e reflexão ficam só no aparelho. Pack idêntico para todos. Nenhuma URL, query, cabeçalho ou evento revela bloco sensível aberto. | E11: teste E2E que inspeciona corpo, URL, query e cabeçalhos de toda requisição, com e sem sessão (lista de ids sensíveis em §8.6, "Testes"); E5: `matcher` do middleware e teste de que o check-in não gera evento no Sentry; E4: hash do pack não varia por preferência; E4: RN-101 regra 14 (Dia 16 sem áudio humano) |
| I12 | Nenhuma pergunta aberta que provoque revelação de risco; nenhuma escala clínica. | E4: lint que rejeita campo de texto livre fora da lista permitida (RN-63) |
| I14 | Conteúdo sensível só com assinatura do Revisor do domínio; conteúdo judaico só com `jewish`, sob Veto. Nível 1, vira Nível 0 no CI de conteúdo. | E4: CI recusa publicação sem assinatura; check `review-approvals` por domínio (RN-59) |
| I15 | IA não gera versículo nem citação, não publica, não diagnostica. Correção de matemática é código determinístico. | E1: lint de dependências proíbe SDKs de LLM; E3: testes do motor |
| I16 | O cliente nunca envia valor de XP nem estado de progresso (Árvore, Domínio, Folha, Parada, Tesouro); envia fatos. Ledger append-only imposto pelo banco, congelado (I48). Idempotência por constraint. | E2: testes contra Postgres real; E8 (na retomada): payload de sync sem campo de estado |
| I17 | Conta e produto público só para 18+. Declaração na entrada, antes da primeira Lição, e ao criar Conta. Perfil de menor só no aparelho, criado de dentro de um Perfil adulto com PIN (I47), só com Modo família (`NEXT_PUBLIC_FAMILY_MODE`), só no teste familiar; produção com o Modo família desligado. "Tenho menos de 18" nunca leva a uma Lição. **Nenhum código de Perfil de menor antes de FJ-01 assinada.** | E6: E2E da declaração na entrada (ajustado em J8); J8: sem a flag, nenhum caminho cria Perfil de menor; build de produção falha com a flag verdadeira; tipo `linked_user_id: null` no menor; E7 (na retomada): bloqueio no registro |
| I21 | Toda Missão tem Variante sem custo, sem sair de casa e sem contato obrigatório. "Não deu" sem perda. | E4: schema exige `variants.no_cost` com flags |
| I22 | Perdão ≠ reconciliação ≠ obrigação. `topic: perdao` só com Protocolo P completo. Nada sobre perdão sai do aparelho além do que sai de qualquer Lição. | E4: lint do Protocolo P, 14 regras com fixture (RN-101); E5 e E11: testes P1 a P14 (RN-103) |
| I23 | Blocos de proteção gerados pelo sistema a partir de `sensitive_flags`, nunca digitados pelo autor. | E11: teste de renderização; P5 (RN-103); RN-92 |
| I27 | Cronômetro desligado por padrão. | E6: teste de componente |
| I28 | Modo calmo disponível; desliga também as animações do Mapa e do Guardião. `html[data-calm="true"]` é recalculado ao trocar de Perfil. | E13: teste E2E; J6: com Modo calmo e com `reducedMotion: "reduce"`, nenhuma animação e zero `requestAnimationFrame` no Mapa e no Guardião; J8: troca de Perfil |
| I33 | Não existe moeda no MVP. Sem carteira, loja, produto ou pedido no código. | E1: teste de arquitetura sobre nomes exatos (ver "Regra de nomes") |
| I35 | Perfil de menor não gera nenhuma requisição com dado do Perfil: sem Conta, `sync_queue`, `learning_event`, `app_event`, Sentry nem contador de ajuda. `lib/api/authed.ts` recusa toda chamada com menor ativo, também com outro Perfil com Conta no aparelho. | J8: E2E no molde de I11 com Perfil de menor em todas as telas; `sync_queue` sem escrita; E7 (na retomada): com Perfil adulto com Conta no mesmo aparelho |
| I36 | Ajuda por faixa: "Preciso de ajuda agora" sempre visível, offline e sem login para todas as idades; versão escolhida no aparelho pela Faixa, na mesma URL; versão de menor numa tela só, sem personagem; nada registrado; nenhuma trava de Perfil no botão. | J10: E2E offline com um Perfil de cada faixa; sem Guia; abrir não grava nem faz requisição; a trava de RF-50 não intercepta |
| I37 | Conteúdo por faixa: Trilha com Faixa de menor não tem `perdao`, `emocao`, `relacao`, `luto`, `corpo`; `golpe` só em 10–12 com `scam_scope: password_or_photo` (nunca em 8–9); nenhuma `sensitive_flag`, `content_warning`, Protocolo P, `safety_gate`, texto livre, check-in; Bloco de fé só com `child_faith_enabled` (RN-128). | J11: `content:check` com fixture por regra; o player não abre Dia de outra faixa por URL com menor ativo |
| I38 | Mapa é projeção pura (`projectMap`), sem tranca, sem estado próprio e sem regressão: `NodeState` sem `locked`; Parada feita nunca volta a nova; Tesouro guardado nunca some; sem névoa, selo ou contador de Região. | J6: mesmo teste de propriedade de I5; nenhuma Parada com cadeado; tipo sem `locked` (J6a feito) |
| I39 | Guardião sem vidas, energia, cronômetro, derrota, *game over* nem bônus; pode ser pulado, repetido e retomado; nunca pessoa, povo, pecado, emoção, demônio ou figura bíblica; nunca em Dia de fé, emoção, cuidado ou com `sensitive_flags`. (Nível 0: schema e componente.) | J6: schema sem campos de vida, tempo ou pontuação; componente sem contador; `content:check` recusa `boss_day` indevido |
| I40 | Tesouro e Descoberta são ids fixos, iguais para todos, anunciados antes e entregues por conclusão, nunca por acerto. Nenhum campo `chance`, `probability`, `random`, `weight`, `rarity`. O Tesouro não é moeda. | J6: `content:check` recusa campos de acaso; Guardião só com "Não sei" guarda o Tesouro |
| I42 | Toda fala de personagem declara `speech_kind` (`source` com `reference`, `biographical` com `fact_ref`, `imagined` com rótulo); aspas de pessoa real só com `reference`; lint de termos (RN-121). (Nível 0: schema e lint.) | J7: schema; lint com fixture por termo |
| I43 | Guia fora das telas de ajuda, crise, violência, perdão, check-in, Camada de fé, Mapa das Sefirot e Protocolo P. (Nível 0: renderização.) | J7: teste de renderização; regra 12 de §8.5 da spec |
| I44 | Fé fora do jogo: a Camada de fé não é Região nem Trecho e não tem Guardião, Tesouro, Descoberta, som, contagem, selo nem progresso. O Jardim fica junto da Árvore, no coração do Mapa, sem objetivo, sem número e sem acender com as Paradas. A visão do Responsável não mostra fé, emoção, Espaço pessoal, Caderno de descobertas nem ajuda. (Nível 0: schema e visão do Responsável.) | J6: schema recusa `boss_day`, `treasure`, `discovery` em conteúdo `confessional`; J8: visão do Responsável |
| I45 | Mochila: só interesses e objetivos de listas fechadas e Prova de porta opcional sem nota; Faixa escolhida pelo adulto, nunca data de nascimento; nada de humor, família, escola, diagnóstico, fé, renda ou saúde; tudo no aparelho. | J9: lint das listas; teste de rede durante a Mochila |
| I46 | Nenhuma recompensa, texto ou estado depende de dias seguidos, ausência, tempo de uso ou de abrir o app; nada por tempo limitado; tempo de sessão e retenção nunca são meta. (Nível 0: partes.) | J5 e J6: mesma sequência de fatos com qualquer intervalo de datas dá o mesmo estado; E15 (na retomada): nenhuma view com duração de sessão |
| I47 | Com Modo família, todo Perfil adulto do aparelho tem PIN; o PIN protege criar, sair, ver e apagar Perfil de menor. "Esqueci o PIN" nunca aparece com Perfil de menor ativo (RN-147). | J8: menor não abre Perfil adulto sem PIN; criar menor exige PIN; "Esqueci o PIN" ausente com menor ativo |
| I48 | XP congelado, sem leitor: nenhuma tela mostra XP; nenhum fluxo grava em `reward_grant`, `ledger_entry`, `xp_balance` ou `daily_xp`; nenhuma view lê essas tabelas; o schema e `rewards.ts` ficam, sem uso fora de `packages/economy/src/**`. Descongelar só por decisão escrita do fundador e ADR. | J2 (feito): E2E sem "XP" em todas as telas, com e sem Modo calmo; regra `xp-frozen`; teste `tests/architecture/i48-xp-frozen.test.ts`; não existe `api/cron/reconcile` |

Texto integral de cada invariante: §2.2 da spec. Na dúvida, vale o texto da spec.

## Regra de nomes (I33)

- **Coluna de ordem chama `position`.** Nunca `sort_order` nem `display_order`.
- Nomes proibidos como nome exato de tabela, coluna de tipo, segmento de rota ou rota de API (comparação por fronteira de palavra, `snake_case` e `kebab-case` separados em palavras): `wallet`, `shop`, `store`, `product`, `order`, `purchase`, `coin`, `seed_balance`.
- Por isso a tabela de eventos chama `app_event` e o tipo de Item "ordenar" chama `sequence`.
- No servidor, nada de `sefir`, `sefirot` ou nome de nó sefirótico (RN-84).
- **Colisões de nome (Revisão 3):** o chefe do Trecho é `boss` (`boss_day`, `boss_frame`); o Responsável é `guardian` (`guardian_profile_id`). "Mapa" sozinho é o Mapa do jogo (`projectMap`, `map`); o Mapa das Sefirot é `sefirot_map`. O caderno de jogo é sempre "Caderno de descobertas". "Guia" é só o personagem; o documento para os pais é "Orientação ao Responsável". "Jardim" é só o lugar da fé: nunca em nome de Região, Trecho, Guardião ou Dia (RN-141).
- Código de Trilha sem número de idade nem "criança", "infantil", "jovem", "teen", "kid", "child", "adulto", "adult" (RN-111). Trilha e Faixa etária nunca em URL.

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
2. Níveis nomeados, conquistas por tempo de uso, ranking, ligas, streak. Avatar, roupas, temas ou cosméticos desbloqueáveis.
3. `apps/admin`, RBAC editorial, edição de conteúdo pela web. **Um app só:** `apps/web`.
4. Qualquer IA generativa: mentor, geração de Itens ou versículos, resumo, tradução.
5. Unidade completa de perdão. No MVP entra só a Lição do Dia 16, com Protocolo P.
6. Trilha bíblica com XP.
7. "Outras vozes" judaicas na fatia; trilha judaica; `concept` e `concept_relation`. Cabala fora, exceto o Mapa das Sefirot e os Blocos da tradição judaica de §6.10.
8. Escalas clínicas, check-in com escala numérica, detecção de risco em texto livre.
9. Diário ou qualquer texto livre no servidor.
10. Notificações push, SMS, WhatsApp API, login por telefone.
11. Comunidade digital, chat, fórum, comentários, Floresta, benefícios reais. Exceção do fundador (23/12/2026), também ao item 19: só o que está em `docs/adr/muitos-mundos.md`.
12. Menores de 18 anos no produto público e em Conta. Menores só no teste familiar, pelo Modo família, só no aparelho, e **só depois de FJ-01 assinada**.
13. `next-intl`, app nativo, TWA, contador de passos, câmera, geolocalização.
14. Trilhas completas de corpo e comida.
15. Elo por competência; teste adaptativo além do pré-teste do Dia 1. (A Prova de porta não é teste adaptativo.)
16. Plano de 90 dias; Soroban e Trachtenberg como conteúdo.
17. Analytics de terceiros, pixels, SDKs de publicidade.
18. Opção de ocultar a Camada de fé. Vale para Perfil adulto; no Perfil de menor, a Camada de fé segue RN-130 (duas chaves; a escolha é do Responsável, com PIN, nunca do menor) [D2].
19. Botão de compartilhar conteúdo.
20. Qualquer tela de XP, fluxo que grave XP ou relatório, painel ou view que o leia (I48).
21. Brincar, Explorar e enigmas livres fora dos Dias, até o teste da moldura.
22. Template composto para o Guardião.
23. Motores de jogo e bibliotecas de animação; e a **View Transitions API** (congela a página, inclusive o botão de ajuda; RNF-18). Movimento só com CSS, SVG, Canvas 2D e Web Animations API.
24. Painel remoto do Responsável, sincronização entre aparelhos da família, backup em arquivo de Perfil de menor.
25. Música.
26. Figuras bíblicas como Guias ou mascotes; Jesus, Deus ou anjos como personagem, avatar ou voz [D2].
27. Guardião que seja pessoa, povo, pecado, emoção, demônio ou figura bíblica; Guardião em Dia de fé, emoção ou cuidado.
28. Guias além de Pitágoras, Sócrates e o Protagonista.
29. Camada de fé em Trilha de menor enquanto `child_faith_enabled` for falso [D2].
30. Para Perfil de menor: emoção, crise, violência, proteção do corpo, perdão, luto, corpo e comida; golpes para 8–9; para 10–12, golpe além de "desconfie de quem pede senha ou foto".
31. O Círculo como jogo de mesa.
32. Diretor de jogo com palavra final.
33. Morte de Sócrates para menores.
34. Prêmio por abrir o app, evento por tempo limitado, conteúdo que some, contagem de dias seguidos (I46).

**Dependências proibidas (§8.1, "Excluídos", e §8.5 regra 14 da spec):** Zustand, TanStack Query, Vercel AI SDK, next-intl, qualquer SDK de LLM, `motion`, `framer-motion`, `gsap`, `pixi.js`, `three`, `phaser`, `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `animejs`. O lint de E1 e J4 as bloqueia. A View Transitions API não é dependência, mas também está proibida (RNF-18).

## Pacotes por domínio (decisão do fundador; ADRs em `docs/adr/`)

**Cada domínio (bounded context) é um pacote do workspace, e cada domínio é um schema próprio no mesmo banco PostgreSQL.** Prevalece sobre §8.1/§8.2 da spec (que previa um `packages/core` único). Detalhes: `docs/adr/fronteiras-de-dominio.md`, `docs/adr/persistencia.md`, `docs/adr/idioma-do-codigo.md`.

| Pacote | Schema PG | Papel |
|---|---|---|
| `@evolum/identity` | `identity` | Conta, perfil, consentimento, idade, exclusão, rate limit |
| `@evolum/content` | `content` | Schemas de conteúdo, regras de publicação, compilador de packs |
| `@evolum/learning` | `learning` | Tentativa, resposta, Domínio, Revisão espaçada |
| `@evolum/economy` | `economy` | Projeções puras da Árvore (`tree.ts`) e do Mapa (`map.ts`); regras de XP, gates e ledger **congelados** (I48) |
| `@evolum/insights` | `insights` | Eventos e consultas agregadas |
| `@evolum/worlds` | `worlds` (ainda sem tabelas) | Muitos Mundos: ética, visita, presente e afinidade. Só regras puras; nenhum app usa (`docs/adr/muitos-mundos.md`) |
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
10. Toda API autenticada passa por `apps/web/lib/api/authed.ts`. `fetch` com cookie fora dele é proibido. Com Perfil de menor ativo, `authed.ts` recusa toda chamada (I35).
11. **XP congelado** (spec §8.5 regra 10): só `packages/economy/src/**` alcança `domain/rewards.ts` e `infra/schema.ts`, por qualquer caminho (regra `xp-frozen`, `reachable`). O índice `@evolum/economy/domain` exporta só `tree` e `map`. Pendente (MJ-16): incluir `scripts` no `lint:deps`.
12. **Projeções** (regra 11): `projectTree` e `projectMap` em `@evolum/economy/domain`; `recommendPaths` em `@evolum/learning/domain`. Proibido reimplementá-los em `apps/web`. `@evolum/economy` recebe o catálogo pelo tipo estrutural `MapCatalog`, sem importar `@evolum/content`.
13. **Guia fora do sensível** (regra 12): `apps/web/lib/screens/{help,check-in,practice}/**`, `apps/web/lib/screens/day/story-view.tsx` e, quando existirem, `forgiveness/**`, `sefirot-map/**`, `tree-origin/**` não importam componentes de Guia (I43).
14. **Mapa sem dado local** (regra 13): `apps/web/lib/screens/map/**` não importa nada de `apps/web/lib/local/**`; recebe `MapState` e `TreeState` por props, da mesma leitura que serve a `/tree`.
15. **Dependências proibidas** (regra 14): a lista acima.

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
