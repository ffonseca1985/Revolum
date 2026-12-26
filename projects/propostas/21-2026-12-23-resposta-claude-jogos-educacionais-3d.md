# Resposta do Claude à proposta 20 — jogos educacionais em 3D

**Proposta 21 · 23/12/2026** · Base: [pedido do fundador](20-2026-12-23-plataforma-de-jogos-3d-para-claude.md), AGENTS.md, especificação Revisão 3.1 (§2.2, §5, §8, §10.1, §11), ADRs de `docs/adr/`, skills do conselho.

Marcas: **[H]** hipótese · **[V]** exige verificação (Revisor, conselheiro ou medida) · **[F]** pede decisão do fundador.

Estado: **nenhum arquivo de código nem de conteúdo foi alterado.** Este documento cumpre a seção 12 do pedido: analisa o repositório, aponta conflitos, propõe estrutura, contratos e um plano por etapas. Pelas regras do projeto, um pedido não muda a especificação nem os ADRs. Só o fundador decide, por escrito, e o ADR do assunto é reescrito no mesmo PR.

---

## 0. Parecer curto

1. **A direção é boa e o Evolum já tem metade do caminho.** O planeta redondo com as Regiões é o hub do pedido. O Guardião do Dia 8, "A promoção que engana", já é um jogo de mercado: preço por quilo, desconto, "leve 3, pague 2". Os Templates de Itens já corrigem essas contas de forma determinística. **O Mercado Inteligente deve nascer como a moldura do Guardião do Dia 8**, não como jogo solto.
2. **O pedido bate de frente com regras Nível 0 e com o ADR da stack.** `three`, Zustand e "motor de jogo" estão na lista de dependências proibidas (§8.1, §8.5 regra 14, §11 item 23), barrada por lint e teste. "Pontuação" e "recompensas" esbarram em I3, I40 e I48. Jogo fora dos Dias esbarra em §11 item 21. Nada disso se resolve no código: cada ponto pede decisão escrita do fundador ou uma releitura do pedido (seção 3).
3. **Recomendação de stack: separar o jogo em duas camadas e adiar a escolha do renderizador sem travar o trabalho.** O SDK de domínio é um pacote puro, `@evolum/games`, sem React, sem DOM e sem `three`. O POC roda primeiro em dois renderizadores que a regra atual já permite: **lista acessível** (obrigatória) e **isométrico 2,5D em Canvas 2D com sprites pré-renderizados de modelos low-poly**. Em paralelo, um **teste de WebGL com `three` puro** (sem React Three Fiber, Drei, Rapier ou Zustand), só na bancada, mede peso e quadros por segundo em três Androids de entrada. O ADR decide com números, não com gosto.
4. **React Three Fiber não é recomendado agora**, mesmo que o ADR libere WebGL. Ele depende de Zustand (excluído), prende o React a `<19.4`, e o Drei traz 21 dependências diretas. `three` puro não tem dependência nenhuma e segue o padrão que o planeta já usa: um laço só, escrevendo fora do estado do React.
5. **O risco maior é de foco, não de técnica.** O gatilho D-5 (06/03/2027) pausa todo desenvolvimento novo se nenhum adulto do público real tiver usado uma Lição. O plano abaixo põe o jogo atrás de J6 e da fase 0, e não na frente.

## 1. O que o repositório já tem e como se liga ao pedido

| Pedido (seção) | O que já existe | Onde | Falta |
|---|---|---|---|
| Mundo central explorável (7) | Planeta redondo em projeção 3D própria: esfera unitária, matrizes 3×3, viajante parado e o mundo girando sob os pés, um passo por toque ou tecla, toque num marco anda até ele, minimapa | `apps/web/lib/screens/planet/planet-math.ts`, `planet-layer.tsx`, `planet-art.tsx` | Prédios com interior (entrar no mercado) |
| Regiões por área de conhecimento (7) | Trilhas viram Regiões do Mapa, com símbolo, nome e cor; o Mapa é projeção pura da Árvore (`projectMap`) | `packages/content/src/domain/path-look.ts`, `@evolum/economy/domain` (`map.ts`), `content/paths/*.yaml` | Nada estrutural; ver mapeamento na seção 7 |
| Personagens carismáticos e animados (2) | Guias Pitágoras e Sócrates em SVG com poses; pessoas da cidade em SVG com proporção adulta, luz do alto à direita | `content/guides/`, `content/art/guides/`, `apps/web/lib/screens/world/art/people-real.tsx` | Animação de andar em 8 direções para cena isométrica |
| Jogo com objetivo, dica, conclusão (4, 10) | Guardião: moldura de história, Tesouro anunciado, pista em três degraus, "Não sei", "Pular o Guardião" | `apps/web/lib/screens/boss/boss-player.tsx` (carregado por `import()`, orçamento de 15 KB gzip), `boss-flow.ts` | Moldura espacial (cena) em vez de só telas |
| Mercado, preços, orçamento (10) | Dia 8 de Renovar a Mente, Guardião do Trecho "A feira", Tesouro `como-ler-uma-promocao` | `content/days/renovar-a-mente/08.yaml`, `content/paths/renovar-a-mente.yaml`, `content/treasures/como-ler-uma-promocao.yaml` | A cena; o texto real do Dia 8 ainda é pendência editorial E-25 (MAT, FIN, LS) |
| Regras de pontuação, avaliação (5, 11) | Motor de Itens puro, determinístico, com erro nomeado por distrator e explicação por erro: `preco_por_unidade`, `porcentagem_ancora`, `troco_completar`, `adicao_compensacao`, `mult_decomposicao` | `packages/items/src/templates/*.ts`, `template.ts` | Nada: o jogo deve gerar Itens desses Templates |
| Métricas de aprendizado (4) | Tentativa, Domínio e Revisão espaçada em funções puras | `@evolum/learning/domain` | Nada novo; o jogo só emite tentativas |
| Persistência e retomada (4) | IndexedDB do Perfil, retomada de Lição | `apps/web/lib/local/profile-db.ts`, `attempts.ts` | Um store local de sessão de jogo |
| Estado reativo sem biblioteca (3) | `useSyncExternalStore` do React | `apps/web/lib/screens/settings/settings-store.ts` | Nada: substitui o Zustand do pedido |
| Tela vista à parte para teste | Rotas de bancada | `app/(learn)/bancada/travessia`, `bancada/escuta` | `bancada/mercado` |
| Recurso atrás de flag de desenvolvimento | `NEXT_PUBLIC_WORLDS=on` | `docs/adr/muitos-mundos.md` | `NEXT_PUBLIC_GAMES=on` |
| Modo calmo e movimento reduzido | `html[data-calm="true"]`, checagem antes de laço; o planeta não é desenhado com Modo calmo | `planet-layer.tsx`, RNF-18 | Mesma regra na cena |
| Orçamento medido no CI | `pnpm budget` com lista `lazy` (Moldura) e `pnpm content:build` para arte | `apps/web/scripts/bundle-budget.ts`, `checkArtBudget` | Linha nova para o jogo |
| Offline | Serwist; packs e arte num cache próprio por hash | `docs/adr/renderizacao-do-aprendiz.md`, `docs/adr/stack.md` | Arte da cena no mesmo cache, baixada sob pedido |

**O que falta de verdade:** um modelo de sessão de jogo reutilizável, uma cena espacial com navegação, interação e câmera, e um pipeline de arte de cena. O resto existe.

## 2. Padrões do repositório que o jogo precisa seguir

1. **Um pacote por domínio, camadas hexagonais** (`docs/adr/fronteiras-de-dominio.md`). Regra pura em `src/domain`, sem `next`, `drizzle-orm` nem outro pacote de domínio. O SDK de jogo é domínio puro e não tem schema: nada dele vai ao servidor.
2. **Regra de negócio fora de `apps/web`** (AGENTS.md, fronteira 7). Domínio, Revisão e projeções não são reimplementados no app. O jogo não calcula Domínio: emite tentativas, e `@evolum/learning` decide.
3. **O cliente envia fatos, nunca estado** (I16). A sessão de jogo é uma lista de fatos; o estado é a redução deles.
4. **Correção de matemática é código determinístico** (I15). Toda decisão avaliada no jogo é um Item de Template, com Semente, recorrigível no servidor (`docs/adr/gabarito-no-pack.md`).
5. **Telas do jogo são estados de tela, sem URL própria** (`docs/adr/renderizacao-do-aprendiz.md`, item 3). A única rota nova é a de bancada, só em desenvolvimento.
6. **Um laço de `requestAnimationFrame` por tela, escrevendo direto no elemento, sem estado do React por quadro** (RNF-18 item 3; padrão de `planet-layer.tsx`).
7. **Nomes em inglês, texto em português** (`docs/adr/idioma-do-codigo.md`), com a Regra de nomes de I33.

## 3. Conflitos com invariantes e ADRs, e a resolução recomendada

| # | O pedido diz | Regra vigente | Conflito | Resolução recomendada | Quem decide |
|---|---|---|---|---|---|
| C1 | Three.js, React Three Fiber, Drei, WebGL | §8.1 "Excluídos", §8.5 regra 14, §11 item 23, RNF-18 (1), RN-139 (4); `ANIMATION_ENGINE_PACKAGES` em `packages/eslint-config/restrictions.js`; teste `tests/architecture/forbidden-dependencies.test.ts` | Direto. `three` está barrado por lint, dependency-cruiser e teste | Etapas G1 a G3 sem WebGL. WebGL só depois do teste de G4 e de uma emenda escrita: `three` (e só ele) permitido em `apps/web/lib/games/render-webgl/**`, carregado por `import()`, nunca no JS inicial, com o renderizador 2D sempre disponível. R3F, Drei, Rapier e Zustand continuam proibidos | **[F]** e emenda de `stack.md` e `arte-e-movimento.md` |
| C2 | Zustand | §8.1 "Excluídos", `stack.md` | Direto. E o R3F depende de `zustand ^5` | Estado na redução pura da sessão + `useSyncExternalStore`, como `settings-store.ts`. Nenhuma decisão do fundador é necessária | — |
| C3 | Rapier para física | Não listado, mas pesa | Biblioteca WASM grande **[V tamanho]** para um problema que o jogo não tem | Colisão e caminho em grade de ladrilhos (A* em 12 × 9 casas). Sem física no POC | — |
| C4 | GLTF/GLB | `content/art/` aceita só `.svg`, `.webp`, `.png`, `.avif`; arte ≤ 150 KB por Trilha (`stack.md`, `checkArtBudget`) | Formato e orçamento | G3: o GLB é fonte de ateliê; o app recebe atlas WebP. G4: `.glb` entra no layout só com a emenda de C1 e com linha própria de orçamento | **[F]** junto com C1 |
| C5 | Cena 3D dentro do Guardião | RNF-01: JS da Moldura ≤ 15 KB gzip | Uma cena não cabe em 15 KB | O `boss-player` continua nos 15 KB; a cena é um segundo `import()` com linha própria no `pnpm budget` (seção 9) | **[F]** aprovar os números |
| C6 | "Transições fluidas", personagens animados | I28, RNF-18 (9): com Modo calmo ou `prefers-reduced-motion`, nenhuma animação e zero `requestAnimationFrame` | A cena anima | Com Modo calmo: o boneco muda de lugar sem animar, a cena desenha um quadro por ação, sem laço; ou abre direto a lista acessível. Mesmo padrão do pedido 19 para os bonecos de Muitos Mundos | — |
| C7 | Renderização pesada | I10, RNF-18 (7), IJ-11: "Preciso de ajuda agora" nunca espera transição | Compilar shader e decodificar arte trava a linha principal em aparelho fraco; o botão fica fora do canvas, mas não responde se a página travar | Botão no DOM, fora do contêiner da cena; arte decodificada com `createImageBitmap`; no WebGL, compilação assíncrona e, se possível, render em `OffscreenCanvas` num worker **[V suporte]**; teste E2E que clica na ajuda durante o carregamento da cena | Teste (G3, G4) |
| C8 | "Pontuação" | I3, I40, I48, §11 itens 2 e 20 | Pontos, nota ou placar seriam uma segunda progressão e um anzol | **Não há pontos.** A avaliação é evidência por resultado de aprendizagem ("aplicou", "praticou", "ainda não"), calculada dos Itens, sem número na tela. Preço, orçamento e troco aparecem porque são o conteúdo, não placar | **[F]** confirmar a releitura |
| C9 | "Recompensas" | I3, I40, RN-139 (5), RN-133 | Recompensa variável, baú, som de caixa registradora | A única recompensa é o Tesouro do Trecho: id fixo, anunciado antes, entregue pela conclusão, também só com "Não sei". **Nenhum bipe de caixa nem som de moeda**, mesmo num mercado (RN-133 proíbe "caixa registradora") | — |
| C10 | "Desbloquear novas regiões" | I1, I38, RN-139 (6) | Tranca | Tudo aberto. "Descobrir" no lugar de "desbloquear"; nada de névoa ou cadeado | — |
| C11 | Hub 3D novo | RN-139 (1): uma metáfora só, nenhum segundo mapa de progresso; I5, I38 | Um hub paralelo vira segundo mapa | O hub é o planeta que já existe. O mercado é um prédio do Trecho "A feira"; entrar nele abre o Guardião do Dia 8 | **[F]** |
| C12 | Jogos como experiências próprias | §11 item 21: nada de Brincar, Explorar e enigmas livres fora dos Dias, até o teste da moldura | Jogo solto | O POC é a moldura do Dia 8. Fora disso, só na bancada, em desenvolvimento. Jogos soltos só depois de P9 | **[F]** |
| C13 | Orçamento + lista como tarefa única | §11 item 22: Template composto para o Guardião, só com ADR depois do teste familiar | O "fechar a compra" é composto | Cada decisão avaliada é um Item de um Template só. O orçamento e a lista são a história da moldura, não um Template novo | — |
| C14 | Personagens que conversam | §11 item 28 (só Pitágoras, Sócrates e o Protagonista), I42, I43, I39 | Vendedor ou caixa como vilão; fala sem `speech_kind` | Pitágoras apresenta, fora da moldura (como já faz em `08.yaml`). Pessoas no mercado são decoração, sem fala, ou com fala `imagined` rotulada. A armadilha é o folheto, nunca uma pessoa (I39, FJ-22) | — |
| C15 | `Mission` | Glossário: Missão é ação fora da tela, com Variante sem custo (I21) | Mesmo nome, sentido oposto | O contrato `Mission` vira referência à Missão do Dia (comparar o preço por quilo de dois itens no mercado de verdade). O objetivo dentro do jogo chama `GameObjective` | — |
| C16 | Persistência do progresso | I16, I11, RNF-06: o servidor não recebe nada novo do Mapa nem do jogo | Progresso de jogo no servidor | Sessão e progresso só no aparelho. Só as tentativas de Itens `knowledge` seguem pelo fluxo que já existe, quando houver Conta | — |
| C17 | Métricas de aprendizado | I46, §11 item 17, RNF-06 | Tempo de sessão, telemetria | Sem relógio no domínio, sem duração, sem analytics. A medida é a tentativa do Item e a Missão relatada | — |
| C18 | Jogos atraem crianças | I17, I35, FJ-01 | Código de Perfil de menor | Nenhum. O POC é da Trilha adulta. Faixas de menor só depois de J8 e de FJ-01 assinada | — |
| C19 | "Produtos", "comprar" | I33, Regra de nomes: `product`, `store`, `purchase`, `order`, `shop`, `coin`, `wallet` | Nomes proibidos | No código: `market`, `goods`, `basket`, `checkout`, `price_cents`. "Produto" e "comprar" só no texto da tela | — |
| C20 | Peso da mercadoria | I40: `content:check` recusa campo `weight` (junto com `chance`, `random`, `rarity`) | O nome óbvio está proibido | `net_grams` | — |
| C21 | Skills `react-three-fiber-game`, `react-three-fiber`, `build-isometric-arpg` | — | Não estão instaladas neste ambiente | As práticas úteis delas (laço único, instâncias, descarte, câmera ortográfica) estão incorporadas nas seções 8 e 9 | — |

## 4. Decisão de stack recomendada

Versões conferidas no registro do npm em 23/12/2026. O Context7 não respondeu (limite de uso); as afirmações sobre API ficam **[V]** até a etapa G4.

| Critério | A. Motor 2D atual estendido | B. `three` puro, isolado | C. R3F + Drei (+ Rapier) |
|---|---|---|---|
| O que é | Canvas 2D isométrico com sprites pré-renderizados de modelos low-poly (8 direções), mais SVG para interface | WebGL com `three` 0.187.0, cena imperativa montada num componente | Cena declarativa em JSX |
| Dependências novas | Nenhuma | Uma, sem dependências próprias | R3F 9.8.2 depende de `zustand`, `its-fine`, `suspend-react` e outras; Drei 10.7.9 tem 21 dependências diretas (`hls.js`, `@mediapipe/tasks-vision`, `troika-three-text`, `camera-controls`...) |
| Regra vigente | Já permitido (RNF-18: Canvas 2D) | Proibido; exige emenda (C1) | Proibido duas vezes (`three` e `zustand`) |
| React 19.3.1 / Next 16.4.6 | Indiferente | Indiferente | `peerDependencies` do R3F: `react >=19 <19.4`; cada subida do React espera o R3F |
| JS a mais **[H, medir]** | 15 a 25 KB gzip | `three` com renderizador e carregador GLTF: 120 a 170 KB gzip **[V]**, mais o jogo | B + 40 a 80 KB do R3F e do Drei usado **[V]** |
| Aparência | Isométrico com volume, luz e sombra "assadas" na arte; câmera fixa | 3D de verdade, câmera ortográfica, luz em tempo real | Igual a B |
| Aparelho de entrada | Leve; sem GPU obrigatória | Depende de WebGL 2 (o `three` atual não tem WebGL 1 **[V]**) e da GPU | Igual a B, com mais JS |
| Acessibilidade e Modo calmo | Quadro único, sem laço | Render sob demanda, sem laço | Igual a B |
| Padrão do repositório | Igual ao planeta | Igual ao planeta: um laço, fora do estado do React | Estado e laço dentro do React |
| Cadeia de suprimentos | — | `three` 0.188.0 saiu em 21/12/2026: `minimumReleaseAge` (7 dias) barra; usar 0.187.0 | Muitas dependências transitivas sob `strictDepBuilds` e `strictPeerDependencies` |

**Recomendação:**

1. **POC em A, com o SDK sem saber qual é o renderizador.** A entrega o que o pedido chama de "low-poly com acabamento refinado, isométrico, luz suave e sombras" a um custo que o público aguenta, e não pede mudança de regra. A arte nasce em modelos 3D (fonte de ateliê) e chega ao app como imagem.
2. **Teste de B em paralelo, só na bancada (G4).** Mede peso, quadros, memória e travamentos em três Androids de entrada (RNF-02). Se passar no orçamento da seção 9, a emenda de C1 libera `three` só em `render-webgl/**`. Se não passar, A fica, e nada do domínio muda.
3. **C fica fora.** O ganho do JSX não paga Zustand, a trava de versão do React e o tamanho do Drei. Se um dia valer, abre-se outro ADR.

**Por que não ir direto para B:** o portão real do RNF-01 é LCP ≤ 2,5 s e INP ≤ 200 ms em Android de entrada com 3G (E17). Ninguém mediu ainda uma cena WebGL nesses aparelhos com esse público. Começar por A deixa o jogo pronto para o teste da moldura mesmo se B falhar.

## 5. Estrutura de diretórios proposta

```text
packages/games/                         # @evolum/games: SDK de domínio, puro. Sem schema e sem infra: nada vai ao servidor
  package.json                          # exports ".", "./domain"
  src/domain/
    contracts.ts                        # tipos da seção 6
    session.ts                          # start, pause, resume, restart, skip, finish; estado = redução dos fatos
    result.ts                           # evidência por resultado, devolutiva, Tesouro pela conclusão
    progress.ts                         # projectGameProgress: nunca regride, sem número
    cycle.ts                            # os 7 passos da seção 7
    market/                             # O Mercado Inteligente: regras puras
      scenario.ts                       # lista, orçamento e prateleiras a partir da Semente
      rules.ts                          # decide e evolve
      market.test.ts
    index.ts
  src/index.ts

content/games/market.yaml               # mercadorias, embalagens (net_grams), faixas de preço; Revisores MAT, FIN, LS
content/art/games/market/               # G3: atlas WebP. G4, só com a emenda: .glb
                                        # Fontes de ateliê (.blend) fora do repositório público até a política de FJ-16

apps/web/lib/games/
  host/game-host.tsx                    # import() da cena, escolha do renderizador, pausa, erro → lista; ajuda fora do contêiner
  host/use-game-session.ts              # useSyncExternalStore sobre a sessão (sem Zustand)
  kit/                                  # "motor" do lado da tela, sem regra de negócio
    loop.ts                             # um laço só; pausa com visibilitychange e IntersectionObserver; nenhum com Modo calmo
    input.ts                            # teclado, toque e ponteiro → intenções ("andar para", "olhar", "pegar")
    grid-nav.ts                         # grade de ladrilhos, colisão e A*; tocar no chão anda até lá
    camera-iso.ts                       # projeção isométrica e enquadramento por tamanho de tela
    assets.ts                           # busca sem credenciais, cache de packs por hash, createImageBitmap
    quality.ts                          # nível de qualidade por medida de quadro, com teto de DPR
    dispose.ts                          # libera imagens, canvas e, no WebGL, geometrias, materiais e texturas
  render-list/                          # OBRIGATÓRIO: lista acessível; serve ao Modo calmo, ao frame_off e à falta de WebGL
  render-iso/                           # Canvas 2D isométrico com sprites
  render-webgl/                         # só com a emenda de C1; único lugar que importa `three`
  market/                               # cena do Mercado para cada renderizador
apps/web/lib/local/games.ts             # store local `game_session` no IndexedDB do Perfil
app/(learn)/bancada/mercado/page.tsx    # bancada, só em desenvolvimento com NEXT_PUBLIC_GAMES=on
```

**Regras novas no `dependency-cruiser`** (com fixture, como as de `tests/architecture/`):

1. `packages/games/src/domain/**` não importa `react`, `next`, `three`, nem nada com DOM.
2. `@evolum/games` pode importar `@evolum/items` (biblioteca pura, sem schema) e nenhum pacote de domínio. **[V]** com b: confirmar que `items` conta como biblioteca, como já acontece com `learning`.
3. `three` só a partir de `apps/web/lib/games/render-webgl/**`, se a emenda existir.
4. `apps/web/lib/games/**` não importa `apps/web/lib/local/**`; o host recebe a sessão por props, no molde da regra 13 do Mapa.
5. O JS de `apps/web/lib/games/**` nunca entra no JS inicial de `/day/[n]` (conferido pelo `pnpm budget`).

**Por que não um pacote de renderização compartilhado agora:** o pedido manda evitar abstração prematura. O `kit` fica dentro de `apps/web` até um segundo jogo usá-lo. Só então o que se repetir sobe para `packages/ui` ou para um pacote próprio.

## 6. Contratos (TypeScript, domínio puro)

Sem tipo de renderização, sem relógio, sem aleatório solto. Ids de competência vêm de `content/competencies.yaml`; Templates, de `@evolum/items`; Tesouros, de `content/treasures/`.

```ts
// packages/games/src/domain/contracts.ts

/** Template de Itens do motor (I15): a correção é sempre do motor, nunca do jogo. */
export interface TemplateRef {
  readonly code: string;    // "preco_por_unidade"
  readonly version: number; // 1
}

/** Um Item gerado pelo jogo: reproduzível por (Template, Semente) (RNF-16) e recorrigível no servidor. */
export interface ItemRef {
  readonly template: TemplateRef;
  readonly seed: string;
}

export type GameCategory = "simulation" | "adventure" | "strategy" | "story" | "cognitive";

/** Nível da progressão matemática (RN-136), o mesmo `Level` de @evolum/items. Nunca nível nomeado (§11 item 2). */
export interface DifficultyLevel {
  readonly level: "Nm" | "N0" | "N1" | "N2" | "N3" | "N4" | "N5" | "N6";
  /** Herdada da Trilha (1 a 3, RN-136); o jogo não escolhe sozinho. */
  readonly pathDifficulty: 1 | 2 | 3;
}

/** O que a pessoa sabe fazer depois. Cada jogo declara os seus (pedido, seção 5). */
export interface LearningOutcome {
  readonly id: string;                         // "market.compare_unit_price"
  readonly competency: string;                 // "preco.por_unidade"
  readonly statement: string;                  // "Compara o preço por quilo antes de escolher."
  readonly evidence: readonly TemplateRef[];   // Itens que servem de evidência
}

export interface GameObjective {
  readonly id: string;                         // "market.list_complete"
  readonly text: string;                       // "Pegar tudo o que está na lista."
  readonly required: boolean;                  // os opcionais nunca impedem a conclusão
  readonly outcomes: readonly string[];        // ids de LearningOutcome
}

/** A Missão do Evolum é ação fora da tela (glossário). O jogo só aponta para a Missão do Dia; não a cria nem a cobra. */
export interface Mission {
  readonly missionId: string;
}

/** A única recompensa: o Tesouro do Trecho. Id fixo, anunciado antes, entregue pela conclusão, nunca pelo acerto (I40). */
export interface Reward {
  readonly kind: "treasure";
  readonly treasureId: string;                 // "como-ler-uma-promocao"
}

export type CycleStep = "situation" | "explore" | "decide" | "consequence" | "feedback" | "transfer" | "record";

/** Uma tentativa de Item, no formato que @evolum/learning já recebe. */
export interface ItemAttempt {
  readonly item: ItemRef;
  readonly answer: string;                     // canônico, como no motor
  readonly correct: boolean;                   // calculado pelo motor de Itens
  readonly errorCode: string | null;           // regra de erro nomeada (RN-32)
  readonly hintsSeen: 0 | 1 | 2 | 3;
  readonly dontKnow: boolean;
}

/** Fatos comuns a todo jogo. Sem horário: a ordem é `seq` (I46: nada depende de tempo de uso). */
export type CoreEvent =
  | { readonly type: "started"; readonly seed: string }
  | { readonly type: "paused" }
  | { readonly type: "resumed" }
  | { readonly type: "restarted"; readonly seed: string }
  | { readonly type: "item_opened"; readonly item: ItemRef }
  | { readonly type: "item_answered"; readonly attempt: ItemAttempt }
  | { readonly type: "skipped" }               // "Pular o Guardião" (RF-44)
  | { readonly type: "finished" };

export type GameEvent<G = never> = (CoreEvent | G) & { readonly seq: number };

export interface GameDefinition<State, Action, Own = never> {
  readonly id: string;                         // "market"
  readonly version: number;
  readonly category: GameCategory;
  readonly title: string;                      // "O Mercado Inteligente"
  readonly outcomes: readonly LearningOutcome[];
  readonly objectives: readonly GameObjective[];
  readonly difficulty: DifficultyLevel;
  readonly cycle: readonly CycleStep[];
  readonly reward: Reward | null;
  readonly mission: Mission | null;
  readonly reviewDomains: readonly string[];   // I14: quem assina antes de publicar
  /** Estado inicial a partir da Semente: mesma Semente, mesmo mercado. */
  init(seed: string, difficulty: DifficultyLevel): State;
  /** Regra pura: estado + ação da pessoa → fatos novos. Recusa ação inválida devolvendo []. */
  decide(state: State, action: Action): readonly (CoreEvent | Own)[];
  evolve(state: State, event: GameEvent<Own>): State;
  objectivesMet(state: State): readonly string[];
  /** Devolutiva contextual a partir dos erros nomeados e das consequências vistas. */
  feedback(state: State): readonly FeedbackLine[];
}

export interface GameSession<State, Own = never> {
  readonly id: string;                         // UUIDv7, criado fora do domínio
  readonly gameId: string;
  readonly gameVersion: number;
  readonly seed: string;
  readonly status: "running" | "paused" | "finished";
  readonly events: readonly GameEvent<Own>[];  // fonte da verdade, só no aparelho
  readonly state: State;                       // sempre igual a events.reduce(evolve, init(seed))
}

export interface FeedbackLine {
  readonly outcomeId: string;
  readonly text: string;                       // vem da explicação do Template ou da consequência
  readonly source: "template_explanation" | "consequence";
}

/** "Aplicou" exige Item certo sem pista no contexto do jogo. Nunca porcentagem, nota ou estrela. */
export interface OutcomeEvidence {
  readonly outcomeId: string;
  readonly seen: "applied" | "practiced" | "not_yet";
}

export interface GameResult {
  readonly sessionId: string;
  /** Chegou ao fim, inclusive só com "Não sei" ou depois de "Pular". Não depende de acerto. */
  readonly completed: boolean;
  readonly objectivesMet: readonly string[];
  readonly evidence: readonly OutcomeEvidence[];
  readonly feedback: readonly FeedbackLine[];
  /** O único pedaço que pode sair do aparelho, pelo fluxo de learning que já existe e só com Conta. */
  readonly attempts: readonly ItemAttempt[];
  readonly reward: Reward | null;              // = definition.reward quando completed
}

/** Projeção pura dos resultados, só no aparelho. Nunca regride (como I5) e não tem número para a tela. */
export interface GameProgress {
  readonly gameId: string;
  readonly finishedOnce: boolean;
  readonly objectivesEverMet: readonly string[];
  readonly outcomesEverApplied: readonly string[];
}
```

**Regras dos contratos (cada uma com teste em G1):**

1. Mesma Semente e mesma sequência de ações dão o mesmo estado e o mesmo resultado (propriedade, 1.000 sequências, no molde de I5).
2. `completed` não depende de `correct`: só com "Não sei" em todos os Itens, a conclusão e o Tesouro acontecem (molde do teste de I40 do Guardião).
3. Nenhum tipo tem `score`, `points`, `xp`, `stars`, `lives`, `timer`, `streak`, `chance`, `random`, `weight` (teste de arquitetura por nome, como `naming.test.ts`).
4. `GameProgress` é igual para qualquer intervalo de datas entre as sessões (I46).
5. O domínio não calcula Domínio nem Revisão: isso fica em `@evolum/learning/domain` (fronteira 7).

## 7. Ciclo de aprendizagem e mundo

### 7.1 Os 7 passos no Mercado

| Passo do pedido | No Mercado Inteligente | Peça do Evolum que já existe |
|---|---|---|
| 1. Situação concreta | Pitágoras, fora da moldura: "Você tem R$ 50 para a compra da semana. A lista está na sua mão." **[H FIN valores]** | Falas `source`/`biographical` do Guia em `08.yaml`; Aquecimento do Dia 8 (RN-145) |
| 2. Exploração | Andar pelo mercado, olhar etiquetas (preço e peso), ver o folheto da entrada | Cena (G3) ou lista (G2) |
| 3. Decisão | "Comparar" duas embalagens abre o Item `preco_por_unidade`; o folheto abre `porcentagem_ancora` ou `mult_decomposicao`; pôr na cesta | Itens, com o mesmo DOM de `item-view.tsx` (RF-56 CA1) |
| 4. Consequência | A cesta mostra o total contra o orçamento; no caixa, o troco (`troco_completar`); o "leve 3, pague 2" mostra o que sobraria na despensa | Templates existentes |
| 5. Devolutiva contextual | Frases das explicações por erro nomeado ("comparou_preco_total", "achou_que_maior_sai_mais_barato") | `explanations.byError` dos Templates |
| 6. Novo desafio | Segunda lista curta, com outra Semente, ou a Revisão espaçada depois | Revisão espaçada de `@evolum/learning` |
| 7. Registro da evolução | Galho pela Lição concluída, Folha pelo Domínio, página do Tesouro no Caderno de descobertas, Missão do Dia 8 fora da tela | `projectTree`, `projectMap`, Caderno, Missão |

### 7.2 Regiões do pedido e Trilhas do Evolum

O hub é o planeta (C11). Cada lugar do pedido corresponde a uma Trilha que já existe, ou a nenhuma:

| Lugar do pedido | Trilha que já existe (`content/paths/`) | Observação |
|---|---|---|
| Mercado (matemática e economia) | Renovar a Mente, Trecho "A feira" (Dia 8) | **POC** |
| Banco (educação financeira) | Renovar a Mente, Negócios, Empresa | Possível segundo jogo depois de P9 |
| Biblioteca (literatura e filosofia) | Perguntar (`subject: filosofia`) | Encontros com Sócrates já existem |
| Praça (ética e relações) | As Dez Palavras, Conexões, Conviver | Conviver é de faixa infantil: depois de J8 |
| Escola (conhecimento geral) | Raciocínio (Caminhos e Pedrinhas) | |
| Laboratório (ciências) | Nenhuma | Não há conteúdo nem Revisor de ciências: fica fora **[F]** |

## 8. O Mercado Inteligente (POC)

**Lugar:** moldura do Guardião do Dia 8 de Renovar a Mente. Antes de J6 terminar, só na bancada (`/bancada/mercado`, `NEXT_PUBLIC_GAMES=on`, desenvolvimento).

**Escopo:**

- Um salão só, em grade de 12 × 9 casas **[H]**: entrada com o folheto, 4 prateleiras (grãos, óleo, limpeza, açúcar e farinha), um caixa, a cesta.
- Uma lista de 4 itens, cada um com duas embalagens (grande e de 1 kg, ou unidade e "leve 3, pague 2").
- Orçamento fixo pela Semente, em faixa revisada por FIN **[V]**.
- Uma câmera isométrica fixa. Nenhuma rotação de câmera, nenhum tremor.
- Um boneco (o Protagonista, desenhado como `TRAVELER` de `people-real.tsx`), andando em 8 direções.

**Cenas (estados de tela, sem URL):**

1. **Porta.** Situação, lista e orçamento. "Entrar" ou "Ver como lista".
2. **Salão.** Andar, olhar, comparar, pôr e tirar da cesta. Interface mínima: a lista com marcação e "Na cesta: R$ 23,40 de R$ 50,00". Ajustes (som, qualidade, lista) num painel à parte, não na tela de jogo (pedido do fundador sobre tamanho das informações).
3. **Caixa.** Total, troco, o que ficou fora. Passar do orçamento **não é derrota**: a tela pergunta "O que você tiraria?" e deixa ajustar.
4. **Fechamento.** "Você praticou: {Competências}" (RF-54), a devolutiva, o Tesouro anunciado e a Missão do Dia.

**Objetos:** prateleira (colisão), etiqueta (olhar), embalagem (olhar, comparar, pegar), folheto (olhar, abrir Item), cesta (ver, tirar), caixa (fechar), pessoas da cidade sem fala (decoração).

**Regras:**

1. Toda decisão avaliada é um Item de Template com Semente derivada da sessão (C13). O jogo nunca corrige conta por conta própria.
2. "Não sei" e "Me dá uma pista" (três degraus) estão em todo Item. "Pular o Guardião" está sempre à mão.
3. Sem cronômetro (I27), sem vidas, sem derrota (I39), sem som por padrão (RN-133); sem bipe de caixa nem som de moeda.
4. Objetivos obrigatórios: chegar ao caixa. Opcionais: lista completa, dentro do orçamento, comparou antes de escolher. Os opcionais nunca impedem o Tesouro.
5. A armadilha é o folheto, nunca uma pessoa. Quem cai na promoção nunca é tratado como tolo (I24, I34).
6. Nada do Mapa nem do jogo é gravado no servidor.

**Controles:** setas ou WASD andam uma casa; Enter interage; Esc pausa. No toque: tocar no chão anda até lá (A*), tocar no objeto interage, botões de seta de 48 px como no planeta. Arrastar nunca é o único jeito, e não existe "segurar para andar" (RNF-04, padrão de `planet-layer.tsx`).

**O que o POC valida:**

| Hipótese | Como se mede | Quando |
|---|---|---|
| H1. O domínio é independente da tela | A lista (G2) e o isométrico (G3) rodam a mesma sessão sem mudar `@evolum/games` | G3 |
| H2. A cena cabe no aparelho de entrada | Orçamento da seção 9 verde no CI e no aparelho | G3, G4 |
| H3. Adultos do público entendem a tarefa com pouco texto **[H]** | Fase 0, com observador, sem métrica de tempo | G6 |
| H4. O conteúdo é o mesmo com e sem moldura | Teste de DOM do Item (RF-56 CA1) | G5 |
| H5. Nada novo sai do aparelho | E2E de rede no molde de I11 | G2 em diante |

**Fora do escopo do POC:** mundo aberto, física, segundo salão, outros jogos, visita de Muitos Mundos ao mercado, diálogo ramificado, texto livre, música, personalização de boneco, Perfil de menor, sincronização de sessão, IA.

## 9. Orçamento de desempenho

Todos os números são **[H]**: calibrar em G3 e G4 nos três aparelhos de E17, e registrar em `stack.md` no mesmo PR que os põe no `pnpm budget`.

| O que | Limite | Medida | Onde |
|---|---|---|---|
| JS inicial de `/day/[n]` | Não muda (150 KB brotli; código próprio 40 KB gzip) | Como hoje | `pnpm budget` |
| Moldura (`boss-player.tsx`) | Continua 15 KB | gzip | `pnpm budget` |
| `@evolum/games` + `kit` + renderizador lista | 12 KB | gzip | `pnpm budget`, linha nova `lazy` |
| Cena do Mercado em Canvas 2D (G3) | 25 KB | gzip | idem |
| Arte da cena (G3): atlas WebP do cenário + boneco em 8 direções | 250 KB por cena (versão de 800 px até cerca de 100 KB), como F-21 | bytes | `pnpm content:build` |
| Só com a emenda (G4): `three` + cena WebGL | 180 KB **[V]** | gzip | `pnpm budget` |
| Só com a emenda: modelos da cena (GLB comprimido, cor por vértice ou uma textura de paleta) | 300 KB por cena | bytes | `pnpm content:build` |
| Triângulos visíveis (G4) | 30 mil no nível baixo; 60 mil no alto | contagem | `renderer.info` na bancada |
| Chamadas de desenho (G4) | 50 no nível baixo; 100 no alto; embalagens repetidas por instâncias | contagem | idem |
| Quadros por segundo | 30 estáveis no Android de referência; 60 no médio | medida em aparelho | E17 |
| Memória da cena | ≤ 100 MB; volta ao valor de antes ao sair | medida | bancada + `dispose.ts` |
| Resposta ao toque | INP ≤ 200 ms durante o jogo | medida | E17 |
| Ajuda durante o carregamento | Abre na hora | E2E | G3, G4 |

**Regras de carregamento e qualidade:**

1. A cena só baixa quando a pessoa entra no mercado. Com "economia de dados" ligada, pergunta antes: "O mercado tem {tamanho}. Baixar agora?" e oferece a lista na hora.
2. Arte guardada no cache de packs por hash, como as poses dos Guias; funciona offline depois da primeira vez (RNF-03).
3. Qualidade adaptativa: começa no nível baixo, com DPR máximo de 1,5; sobe só se 2 s seguidos ficarem abaixo de 20 ms por quadro; desce sozinha. No WebGL, sombra "assada" na cor por vértice e uma luz direcional; sem sombra em tempo real no nível baixo.
4. Ao sair da cena: para o laço, libera imagens e, no WebGL, `dispose()` de geometrias, materiais e texturas, e solta o contexto.
5. Falha gráfica (`webglcontextlost`, contexto que não cria, exceção no renderizador): a sessão continua na lista, no mesmo ponto. Nunca perde o que a pessoa fez.

## 10. Testes

| Pedido (seção 11) | Teste | Etapa |
|---|---|---|
| Movimentação e controles | Unidade de `grid-nav` (colisão, A*); Playwright: teclado, toque no chão, botões de seta; nenhum gesto obrigatório | G3 |
| Interação com objetos | Playwright: olhar, comparar, pegar, tirar, caixa, na lista e no isométrico | G2, G3 |
| Regras de "pontuação" | Propriedade das regras de C8 e dos contratos (seção 6); teste de nomes proibidos | G1 |
| Conclusão de objetivos | Só "Não sei" conclui e entrega o Tesouro; opcionais não bloqueiam | G1, G5 |
| Persistência | Fechar no meio e voltar retoma igual; `replay` dá o mesmo estado | G2 |
| Reinício de sessão | `restarted` com Semente nova gera outro mercado e não apaga resultados anteriores | G1 |
| Desempenho em celular | `pnpm budget`; relatório em 3 Androids de entrada (E17) com quadros, memória, INP | G3, G4 |
| Integração com o que existe | Tentativas no formato de `@evolum/learning`; Árvore e Mapa iguais com e sem o jogo; I11 e RNF-06 (inspeção de rede) | G5 |
| Correção dos conceitos | Revisores MAT, FIN e LS assinam `content/games/market.yaml` e o texto do Dia 8 (E-25, I14); preços com data **[V]** | G5 |
| Modo calmo e movimento reduzido | `document.getAnimations().length === 0` e zero `requestAnimationFrame` na cena (I28) | G3 |
| Ajuda sempre à mão | Clique em "Preciso de ajuda agora" no meio do carregamento e de uma transição abre a ajuda (IJ-11) | G3 |
| Sem WebGL | Chromium com WebGL desligado: abre a lista, sem erro | G4 |
| Acessibilidade | axe sem violação na lista e no isométrico; TalkBack manual; zoom de 200% | G2, G3 |
| Arquitetura | Fixtures do `dependency-cruiser` da seção 5 | G1 |

## 11. Plano por etapas

Cada etapa termina com CI verde e PR revisado. Nenhuma passa na frente de J3, J6 e da fase 0.

| Etapa | Entrega | Pronto quando | Depende de |
|---|---|---|---|
| **G0 · Decisões** (documento) | Respostas da seção 13; rodada curta do conselho; ADR novo `jogos.md` em rascunho | O fundador respondeu C1, C8, C11, C12 e o orçamento; b, c, a, h, p e o-verificação deram parecer | — |
| **G1 · Domínio** | `@evolum/games` com contratos, sessão, resultado, progresso e as regras do Mercado; regras do `dependency-cruiser` | Testes de propriedade da seção 6 verdes; `knip` limpo; nenhum import de React, DOM ou `three` | G0 |
| **G2 · Mercado em lista** | Renderizador lista em `/bancada/mercado`, atrás da flag; Itens com o DOM de `item-view.tsx`; store local de sessão | Um adulto faz o ciclo todo só com teclado e com TalkBack; axe verde; retomada funciona; inspeção de rede sem nada novo | G1 |
| **G3 · Mercado isométrico 2D** | `kit` (laço, entrada, grade, câmera, arte, qualidade, descarte), renderizador Canvas 2D, arte de bancada | Linha nova do `pnpm budget` verde; 30 quadros no Android de referência; Modo calmo sem laço; ajuda abre durante o carregamento | G2; arte provisória com formas simples até FJ-20 |
| **G4 · Teste de WebGL** (só se o fundador quiser medir) | `render-webgl` com `three` 0.187.0, só na bancada, com exceção temporária e datada no `pnpm-workspace.yaml` e no lint | Relatório com JS, quadros, memória, travamentos e aparelhos sem WebGL 2, contra a seção 9. O fundador decide a emenda de C1 com esse relatório | G3; **[F]** autorização do teste |
| **G5 · Moldura do Dia 8** | Campo de conteúdo que liga o `boss_frame` do Dia 8 à cena (RN nova pela especificação, n); `frame_off` abre a lista | Critério de J6 ("um adulto percorre o Trecho 1, enfrenta o Guardião só com 'Não sei', guarda o Tesouro") passa com o mercado; I11 verde | J6 feito; texto do Dia 8 assinado (E-25) |
| **G6 · Teste da moldura** | Mercado no braço "jogo" da fase 0 (jornada sóbria × jogo) | P9 leu os resultados e decidiu se há segundo jogo, qual, e o ADR `mapa-de-jogo.md` | Fase 0 |

**Segundo jogo só depois de P9.** O que o segundo jogo repetir do primeiro é o que sobe do `kit` para pacote. Antes disso, nada de framework de jogos.

**Estimativa grosseira [H]:** G1, 3 a 4 dias; G2, 3 a 5 dias; G3, 1,5 a 2,5 semanas de código, mais a arte; G4, 1 semana; G5, 3 a 5 dias depois de J6.

## 12. Riscos

1. **Foco.** O jogo compete com J3, J6 e a fase 0, e o D-5 (06/03/2027) pausa tudo se nenhum adulto do público usar uma Lição. Mitigação: G1 a G3 só com folga real; G5 só depois de J6.
2. **Aparelho.** GPU fraca, memória cheia, WebGL 2 ausente em parte do público **[V]**. Mitigação: começar em Canvas 2D; WebGL só com medida.
3. **Travamento da página e a ajuda** (I10). Mitigação: seção 9, regra 5, e o teste de clique durante o carregamento.
4. **Custo e licença da arte.** Modelos e sprites originais (RN-139 item 9), repositório público, política de ferramentas de IA no ateliê ainda aberta (FJ-16). Mitigação: formas simples até FJ-20; fontes de ateliê fora do repositório até a política.
5. **Volta da gamificação por dentro.** "Só um placar no fim" reabre I3 e I48. Mitigação: teste de nomes proibidos e checklist de PR de arte.
6. **Vergonha e representação.** A persona primária, Jéssica, é operadora de caixa (§3 da especificação). O mercado é o mundo dela: nada de caricatura de quem trabalha ou compra ali, nenhum julgamento de quem passa do orçamento. **[V]** com h e r.
7. **Enjoo de movimento.** Câmera fixa, sem tremor nem zoom automático.
8. **Cadeia de suprimentos.** Se WebGL entrar, uma dependência só, versão com 7 dias ou mais.

## 13. Decisões do fundador

1. **[F] Renderizador.** (a) Recomendado: POC em lista + isométrico 2D, com teste de WebGL em paralelo na bancada; (b) direto para WebGL com `three`; (c) só 2D, sem teste de WebGL.
2. **[F] Exceção de WebGL.** Se escolher (a) com teste ou (b): autorizar por escrito a emenda de C1 (`three` e só ele, em `render-webgl/**`, carregado sob pedido, com o 2D sempre disponível). React Three Fiber, Drei, Rapier e Zustand ficam proibidos.
3. **[F] Lugar do POC.** Recomendado: moldura do Guardião do Dia 8, e só na bancada até J6. A alternativa, jogo solto, exige mudar §11 item 21 antes do teste da moldura.
4. **[F] "Pontuação" e "Recompensas".** Aceitar a releitura de C8 e C9: sem pontos; evidência e devolutiva; o Tesouro como única recompensa.
5. **[F] Hub.** Recomendado: o planeta atual é o hub e o mercado é um prédio do Trecho "A feira". Um hub 3D novo cria um segundo mapa (RN-139 item 1).
6. **[F] Feira ou supermercado.** O Trecho se chama "A feira", mas os Itens do Dia 8 (pacote de 5 kg, folheto "leve 3, pague 2") são de supermercado. Recomendado: um mercadinho de bairro dentro da feira, com o nome "O Mercado Inteligente" só na tela.
7. **[F] Laboratório.** Fica fora enquanto não houver Trilha nem Revisor de ciências?
8. **[F] Orçamento da seção 9.** Aprovar os números como ponto de partida, para calibrar em G3 e G4.
9. **[F] Prioridade.** Confirmar que G1 a G3 só andam sem atrasar J3, J6, a fase 0 e a faixa adulta.
10. **[F] Arte.** Quem modela e desenha, com que licença, e se as fontes de ateliê entram no repositório público (depende de FJ-16 e FJ-20).

## 14. Próximos passos

1. O fundador responde à seção 13.
2. Conselho (`evolum-conselho`), numa rodada curta: b (stack, emenda, orçamento), c (cena, controles, interface mínima, lista), `evolum-arte-e-movimento` (sprites, luz, Modo calmo), a (o jogo testa qual hipótese do piloto?), h (o mercado como mundo de Jéssica), p (Itens e Sementes da cena), r (vergonha ao passar do orçamento), o (verificação contra a errata e os invariantes).
3. Especificação (n): RN nova ligando `boss_frame` a uma cena; linha de RNF-01; texto de C8 e C9; emenda de RNF-18 e §8.1 se o fundador aprovar C1.
4. ADRs: `jogos.md` (novo), `stack.md` e `arte-e-movimento.md` (emendas), no mesmo PR que as regras do `dependency-cruiser`.
5. Código, na ordem de G1 a G6.
