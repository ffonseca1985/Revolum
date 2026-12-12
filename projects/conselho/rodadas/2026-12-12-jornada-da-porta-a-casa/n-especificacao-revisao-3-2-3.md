# Parecer (n): Especificação, Revisão 3.2.3. As Sefirot na Árvore (F-03a)

> **Papel:** linguista da língua portuguesa e analista de sistemas (n), autor da especificação.
> **Data:** 12/12/2026. Rodada `2026-12-12-jornada-da-porta-a-casa`, segunda etapa de n (depois da 3.2.2; antes da verificação de o).
> **Pergunta respondida:** como entra na especificação a decisão F-03a do fundador ("O app é judaico-cristão; as Sefirot têm de ficar explícitas na Árvore"), com invariante, RF, RN e testes, sem abrir o que continua proibido.
> **Estado do documento:** **Revisão 3.2.3, delta sobre a Revisão 3.2.2, para incorporar em J0** junto com a 3.2, a 3.2.1 e a 3.2.2. Substitui a 3.2.2 só onde diz que substitui. O que esta revisão não menciona fica como está na 3.2.2; daí para trás, a precedência da 3.2.2 §0 item 1.
> **Fontes lidas:**
> - Decisão: `docs/foundation/decisoes-do-fundador.md` ("Atualização de 12/12/2026", F-03a, texto literal); `docs/foundation/constitution.md` item 6 ("Emenda F-03a").
> - Desta rodada: `00-pergunta-e-decisoes.md`; `n-especificacao-revisao-3-2-2.md` (inteira).
> - Rodada anterior: `n-especificacao-revisao-3-2-1.md` (§9 PC-01; §8.5 regras 18 e 19; MM-6); `n-especificacao-revisao-3-2.md` (§2.4; I6, I51, I55, I56, I58 reescritos; RN-155); `d1-cabalista.md` da rodada (CM-01 a CM-07).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 3.1): glossário (Mapa, Mapa das Sefirot, Nó sefirótico, Jardim); I5, I6, I7, I38, I44; RF-16; RF-40 (§4.13); §6.10 (RN-80 a RN-95, tabela de nós); RN-54; RN-130; §8.5; §11.
> - Pareceres de origem: `projects/conselho/d1-cabalista.md` (§1 a §4, §6, §7) e `projects/conselho/d2-cristao.md` (§5).
> - Código em `master`, **com mudanças ainda sem commit** (só leitura): `apps/web/lib/screens/world/art/sefirot.tsx`, `world/art/tree-real.tsx`, `tree/sefirot-near.tsx`, `tree/tree-screen.tsx`, `tree/tree-world.css`, `world/art/art.css`, `planet/planet-layer.tsx`, `entry/entry-world.tsx`, `start/onboarding.tsx`, `world/sky-islands.tsx`, `content/lint/terms.yaml`, `content/review-config.yaml`; testes e regras: `apps/web/e2e/tree.spec.ts`, `map.spec.ts`, `.dependency-cruiser.cjs`, `packages/eslint-config/next.js` e `test/rules.test.js`, `tests/architecture/naming.ts`, `naming.test.ts`, `rn84-sefirot-server.test.ts`, `i43-guide-out-of-sensitive.test.ts`, `packages/content/fixtures/{valid,invalid}/rn94-*.yaml`, `packages/content/src/domain/import-plan.ts`. O que depende do código leva **[V código]**.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese; **[V]** conferir; **[F]** só o fundador; **[D2]** nasce do teólogo cristão (d2). "Deve" = obrigatório e testado; "pode" = permitido; "não deve" = proibido.

---

## 0. Como ler

1. **Hierarquia.** F-03a foi **registrada pelo próprio fundador** em `docs/foundation/` em 12/12/2026 (decisões e constituição, item 6). Esta revisão a trata como decisão em vigor e a numera **DF-19** na rodada. Não marco assinatura nenhuma: isso é do fundador. F-03a prevalece sobre a Revisão 3.1, a 3.2, a 3.2.1 e a 3.2.2 só no que ela diz. No resto, vale a precedência da 3.2.2 §0 item 1.
2. **O que F-03a emenda:** F-03 (constituição, acréscimo ao item 6), RN-85 e RN-94. Por consequência, I6 (texto da 3.2) e RF-16 CA6. **O que F-03a não move:** RN-80 a RN-84, RN-86 a RN-93 (o próprio texto da decisão mantém RN-88 a RN-90); o Veto do Revisor judeu (RN-54, F-13); F-10; I51 (Cabala nunca em Perfil de menor); I5; I38; I48; PC-01 (Cabalá nas Aberturas continua fechada); DF-17 (espaço de estudo da Cabalá continua fora).
3. **Numeração nova.** **RF-70**. **RN-183 a RN-186**. Pendências **E-81 a E-87**. Decisões abertas **F-S1 a F-S5** ("S" de Sefirot). Hipótese **H-S1**. Achados de código **C-10 a C-17**. Testes **T18 a T33**. A numeração anterior continua (I62, RF-69, RN-182, E-80, F-P6, T17, C-9). Nenhum invariante novo: I6 é reescrito.
4. **Colisão de nomes.** "Mapa", sozinho, é o Mapa do jogo (`projectMap`, `map`). "Mapa das Sefirot" (`sefirot_map`) é a página de estudo de RF-40. A coisa nova se chama **Estrutura das Sefirot** (`sefirot_tree`). As três nunca se abreviam uma pela outra. O texto de F-03a diz "só as esferas no Mapa": é o Mapa do jogo.
5. **Numeração de §8.5.** A regra do Mapa das Sefirot é a **regra 8** de §8.5 da spec; em `AGENTS.md` ela aparece como item 9 da lista de fronteiras. Aqui cito pelo número da spec.

---

## 1. O que muda (resumo)

1. **A Árvore mostra as dez Sefirot (F-03a).** Na tela Minha Árvore, as dez Sefirot (Keter a Malchut, sem Da'at), nos três pilares, com os 22 caminhos, nome e sentido em português. No Mapa, na casa, só as dez esferas: sem texto, sem caminhos.
2. **É um desenho fixo, não um estado.** A Estrutura é inteira desde o primeiro uso, igual para todo Perfil adulto e desenhada só do pack. Nenhum fato a muda. Não acende, não apaga, não se ganha, não se perde, não se atribui a ninguém. Os galhos da pessoa crescem em volta, sem mirar uma Sefirá (RN-185).
3. **Componente próprio, isolado.** A Estrutura não é o Mapa das Sefirot. É um desenho estático em `apps/web/lib/screens/sefirot-tree/**`, com a mesma fronteira da regra 8 de §8.5 (não importa `@evolum/learning`, `@evolum/economy`, `lib/local/**` nem sessão).
4. **Conteúdo sob Veto.** Nomes, sentidos e os 22 caminhos ficam em `content/jewish/sefirot/estrutura.yaml`, `status: draft`, com `jewish` (Veto), `biblical_evangelical`, `plain_language` e `mental_health`. Flag nova `sefirot_tree`. Sem as assinaturas, produção e artefatos não mostram nada da Estrutura (padrão; F-S1).
5. **Servidor: nada muda.** RN-84 continua; o teste de arquitetura ganha os nomes das dez Sefirot.
6. **Menor: nada.** I51 cobre a Estrutura e as esferas (padrão; F-S2).
7. **Fora de F-03a:** o "No jogo" (Sefirá ↔ Região ou fase) e o "Ensinamento" (dito de Pirkei Avot) que o código atual põe no cartão (F-S3); a Estrutura na tela de entrada, no onboarding e no céu (C-14).

---

## 2. Decisão incorporada

| DF | Decisão (texto de `docs/foundation`) | O que entra | O que sai |
|---|---|---|---|
| **DF-19** (F-03a) | "O app é judaico-cristão; as Sefirot têm de ficar explícitas na Árvore." As dez Sefirot (sem Da'at) nos três pilares, com os 22 caminhos, nome e sentido em português na tela Minha Árvore e só as esferas no Mapa; inteiras desde o primeiro dia, iguais para todos, nunca acesas por progresso nem perdidas. RN-88 a RN-90 continuam. Textos aguardam o Revisor judeu (F-10). Emenda F-03, RN-85 e RN-94. Supera d1 e d2 (aviso registrado) | I6 reescrito (§4.1); RN-85 e RN-94 reescritas (§6.1); RF-16 CA4 e CA6; RF-40 itens 2 e 5; RF-70; RN-183 a RN-186; ajustes em RN-84, RN-90, RN-91, RN-95, I51, I55, RN-155; §14 (avisos) | RF-16 CA6 ("nenhum nome de Sefirá na Árvore"); "Nunca na Árvore" de I6; "O Mapa não é parte da Árvore nem é desenhado sobre ela" de RN-85 |

---

## 3. Glossário (deltas)

### 3.1 Verbete novo

| Termo | Definição |
|---|---|
| **Estrutura das Sefirot** (`sefirot_tree`) | Desenho fixo das dez Sefirot da tradição judaica (Keter, Chochmah, Binah, Chesed, Gevurah, Tiferet, Netzach, Hod, Yesod, Malchut; sem Da'at), nos três pilares, com os 22 caminhos. Aparece na tela Minha Árvore com nome e sentido em português (RF-70); no Mapa, só as dez esferas, sem texto e sem caminhos. É igual para todo Perfil adulto, inteira desde o primeiro uso, e nenhum fato a muda (I6). **Não** é o Mapa das Sefirot, **não** é Nó sefirótico, **não** é `sefirot_link`, **não** é Competência, Eixo, Galho, Folha, Região, Parada nem progresso. Na interface, o título da seção é "Na tradição judaica: as dez Sefirot" **[V `jewish`, `plain_language`]**; a palavra "esfera" nunca aparece em texto de interface (CM-05). |

### 3.2 Verbetes alterados

| Termo | Texto novo (só o que muda) |
|---|---|
| **Mapa das Sefirot** | Acrescentar: "Não é a Estrutura das Sefirot. Os dois usam a mesma fonte de nomes e sentidos (`content/jewish/sefirot/`), mas são componentes, telas e flags diferentes (`sefirot_map` × `sefirot_tree`)." |
| **Árvore** | Acrescentar: "Sobre o desenho da Árvore fica a Estrutura das Sefirot (F-03a). A Estrutura não é parte de `TreeState`: é desenhada do pack, igual para todos; só os Galhos, Folhas, Raízes e o Jardim vêm dos fatos." |
| **Mapa** | Acrescentar: "Na casa, a Árvore leva as dez esferas da Estrutura das Sefirot, sem texto e sem caminhos (F-03a). Elas são desenho fixo, não Região, não Parada, não têm toque próprio." |
| **Jardim** | Acrescentar a "Não lê o Mapa das Sefirot nem os Blocos da tradição judaica": "nem a Estrutura das Sefirot". |

### 3.3 Termos proibidos (acréscimos)

| Escopo | Termos |
|---|---|
| Texto de interface | "esfera", "esferas" (CM-05); "sua Sefirá", "suas Sefirot" (RN-88); nome de Sefirá na mesma frase que "galho", "crescer", "chegar", "alcançar", "conquistar", "acender", "brilhar", "completar" (RN-186) |
| Cartão da Estrutura | Nome de Região, de Trilha, de fase (`segment.arc`, `place`), de Eixo ou de Competência (RN-183 item 6; CM-06) |

---

## 4. Invariantes

### 4.1 I6 reescrito · Nível 0

**Texto antigo (3.1, com a reescrita da 3.2):**
"As Sefirot **e os conceitos próprios da Cabala** (lista fechada `content/lint/kabbalah-terms.yaml`) aparecem só no Mapa das Sefirot e nos Blocos da tradição judaica assinados por `jewish`. Nunca no progresso, na Árvore, **no Mapa e nas suas Regiões, nas Aberturas, em Perfil de menor**, no servidor, em métricas, XP ou notificações." O lint vale por livro (`content/books.yaml`, lista `kabbalah`) e por termo, sem exceção de pasta: a isenção de RN-94 passa de `content/jewish/**` para `content/jewish/sefirot/**` e para Blocos tipados `jewish_block`. Resto da 3.1: "Nenhum conteúdo se liga a uma Sefirá lateral sozinha nem a Keter. Nomes divinos, escrita hebraica decorativa, ritos e práticas sobre as Sefirot ficam fora. Nenhuma leitura cristológica das Sefirot **[F-03, d1]**."

**Texto novo (F-03a):**
"As Sefirot e os conceitos próprios da Cabala (lista fechada `content/lint/kabbalah-terms.yaml`) aparecem só em três lugares: (a) no Mapa das Sefirot; (b) nos Blocos da tradição judaica assinados por `jewish`; (c) na **Estrutura das Sefirot** (RF-70): na tela Minha Árvore, as dez Sefirot sem Da'at, nos três pilares, com os 22 caminhos, nome e sentido em português; no Mapa, só as dez esferas, sem texto e sem caminhos.
A Estrutura é **fixa**: inteira desde o primeiro uso, igual para todo Perfil adulto, desenhada só do pack. Nenhum fato, nenhum valor de `projectTree`, `projectMap`, `recommendPaths` ou `suggestNextDay`, nenhuma preferência, Trilha, Eixo, data ou tempo de uso muda o seu desenho. Ela não acende, não apaga, não brilha mais, não se ganha, não se perde, não se completa e não se atribui a uma pessoa, Eixo, Competência, Galho, Região, Trecho ou Dia.
As Sefirot nunca entram no progresso, nos tipos ou nas saídas de `projectTree`, `projectMap`, `recommendPaths` e `suggestNextDay`, nas Regiões e nos seus nomes, nas Aberturas, em Perfil de menor, no servidor, em métricas, XP ou notificações. Nenhum conteúdo se liga a uma Sefirá lateral sozinha nem a Keter (`sefirot_link`, RN-80); a Estrutura não é vínculo de conteúdo. Nomes divinos, escrita hebraica, ritos e práticas sobre as Sefirot ficam fora. Nenhuma leitura cristológica das Sefirot **[F-03, F-03a, d1]**."
O lint por livro e por termo continua como na 3.2; a isenção de pasta passa a `content/jewish/sefirot/**`, Blocos `jewish_block` e `apps/web/lib/screens/sefirot-tree/**` (RN-94).

**Nível e testes:** 0. T18 (propriedade: mesma Estrutura para 1.000 sequências de fatos, na Árvore e no Mapa); T19 (Mapa: só esferas); T20 (sem dígito, sem escrita hebraica, sem Nome divino); T21 (schema); T23 (menor); T26 e T27 (lint); T31 (servidor); T25 (fronteiras). O resto (qualidade do texto, desenho, disposição dos caminhos) é checklist editorial sob Veto `jewish`.

### 4.2 Colisões com outros invariantes: estado de cada um

| Código | Colide? | Resolução |
|---|---|---|
| **I5** (Árvore nunca regride; nenhum número na Árvore nem no Mapa) | Não, com cuidado | A Estrutura não tem número. Os nomes não têm dígito; "22" e "10" nunca aparecem como algarismo em tela nenhuma. "As dez Sefirot", por extenso, é nome da tradição, não contagem de progresso; pode aparecer no título da seção e no cartão. A Estrutura nunca "regride" porque nunca muda (T18). Teste: o `data-testid="tree-drawing"` e a seção da Estrutura sem `/\d/` (T20) |
| **I7, I44** (fé fora do jogo) | Não | A Estrutura não é Região nem Trecho; não tem Guardião, Tesouro, Descoberta, som, contagem, selo nem progresso. Tocar numa Sefirá não gera fato do Mapa nem da Árvore (RN-91 ampliada) |
| **I10** (ajuda sempre visível) | Risco de desenho | Os alvos de toque das Sefirot ficam sobre o desenho (código: `z-index: 2`). Nada da Estrutura cobre a pílula de ajuda. T30 |
| **I11** (pack idêntico) | Não | A Estrutura vai no pack, igual para todos; abrir o cartão não pede nada à rede (RN-91) |
| **I28** (Modo calmo) | Não, com regra | Com Modo calmo ou `prefers-reduced-motion`, o realce ao chegar perto de uma Sefirá é troca de estilo sem transição; zero `requestAnimationFrame` na Estrutura. T29 |
| **I38** (Mapa projeção pura, sem tranca, sem regressão) | Não | As esferas não são Parada nem Região e não têm estado. `NodeState` e `MapState` não ganham campo (T31) |
| **I43** (Guia fora do sensível) | Ampliação | `sefirot-tree/**` entra na regra 12 de §8.5: o cartão da Estrutura não tem Guia nem balão |
| **I48** (XP congelado) | Não | Nada da Estrutura lê ou grava XP |
| **I51** (Cabala nunca em Perfil de menor) | Ampliação | O texto passa a: "Com Perfil de menor ativo, com ou sem as duas chaves de RN-130, o Mapa das Sefirot, a página 'De onde vem a imagem da árvore', os Blocos da tradição judaica **e a Estrutura das Sefirot (na Árvore e no Mapa)** não renderizam, e nenhuma Abertura cabalística existe em parte alguma (I6)." Padrão; F-S2. T23 |
| **I55** (Mapa = casa e Regiões; Mapa das Sefirot nunca se abre a partir do Mapa) | Não, com regra | As esferas ficam dentro do desenho da casa, iguais com 0 e N fatos. Não têm toque próprio: tocar na casa continua abrindo Minha Árvore. Nenhum caminho do Mapa leva a `sefirot_map` (CM-07 continua). "Nenhum número, barra ou brilho de progresso na casa" continua; o brilho fixo das esferas não é progresso porque não muda (T19) |
| **I56** (lamparina; nada que se ganhe se chama "luz") | Atenção | O código chama as Sefirot de "luzes" no cartão ("Toque numa das luzes"). Elas não se ganham, então I56 não proíbe; mas "luzes" é termo da própria Cabala e pede leitura **[V `jewish`, `plain_language`]** (E-84) |
| **I58** ("faltam N" só na Região) | Não | A Estrutura não conta nada |
| **I62** (placa sem fonte) | Não | Nenhuma placa, cartão de lugar, cartão de Região ou linha da lista do Mapa nomeia Sefirá. As esferas do Mapa não têm texto. O cartão de lugar em Casa continua "Sua Árvore" |

---

## 5. Requisitos funcionais

### 5.1 RF-16 · Minha Árvore (alterado)

- **CA4 (alterado):** "A lista acessível 'O que tem na sua árvore' é lida por TalkBack na ordem: Água, Raízes, Galhos, Folhas, Jardim. **A Estrutura das Sefirot não entra nessa lista** (ela não é algo que a pessoa tem); vem depois, numa seção própria (RF-70)."
- **CA6 (reescrito):** "Nenhum nome de Sefirá nem Nó sefirótico aparece na Árvore **fora da Estrutura das Sefirot** (RF-70) e do link de RF-40. Nenhuma parte da Árvore que vem de `TreeState` (Água, Raízes, Galhos, Folhas, Jardim, lista acessível) nomeia Sefirá."
- CA1, CA2, CA3, CA5, CA7, CA8: como estão.

### 5.2 RF-40 · "De onde vem a imagem da árvore" e Mapa das Sefirot (alterado)

- **Item 2:** fica como está (três colunas, **sem** os 22 caminhos, Da'at tracejado com a nota das duas contagens, Keter sem caixa de dimensão). A Estrutura das Sefirot é outro desenho, com os 22 caminhos e sem Da'at. Os nomes e sentidos dos dois vêm do mesmo arquivo de conteúdo (RN-183), para uma Sefirá nunca ter dois nomes no app. Os dois desenhos convivendo é leitura do Revisor judeu (E-82) **[V `jewish`]**.
- **Item 5 (reescrito):** "Em nenhum outro lugar, **salvo a Estrutura das Sefirot (RF-70)** (RN-94)."
- **Frase de abertura:** "A Árvore da pessoa continua bíblica. O Mapa das Sefirot é um mapa de estudo à parte" passa a: "A Árvore da pessoa continua bíblica no que cresce. Sobre ela fica a Estrutura das Sefirot, fixa e igual para todos (F-03a). O Mapa das Sefirot é um mapa de estudo à parte."
- O link "De onde vem a imagem da árvore" continua no pé da Árvore, com as condições de RF-40 CA5.

### 5.3 RF-70 · Estrutura das Sefirot na Árvore e no Mapa (novo, F-03a) · F (código); conteúdo só com assinatura `jewish`

**Na tela Minha Árvore** (Perfil adulto, flag `sefirot_tree` ligada, RN-184):
1. **Desenho.** Sobre o desenho da Árvore: as dez Sefirot, sem Da'at, nos três pilares, com os 22 caminhos, na disposição aprovada pelo Revisor judeu (E-82). Ao lado de cada esfera, o nome em português e a transliteração em letra latina, na forma de RF-40 item 2 ("Bondade · Chesed"). Sem escrita hebraica, sem Nome divino, sem letra hebraica nos caminhos, sem número.
2. **Chegar perto.** Apontar, focar ou tocar numa Sefirá realça a esfera e abre o cartão dela: nome, transliteração e sentido em português (uma ou duas frases, RN-183). Nada mais (F-S3). O realce e a Sefirá escolhida vivem só em memória da tela.
3. **Seção acessível.** Depois da lista "O que tem na sua árvore", uma seção com o título "Na tradição judaica: as dez Sefirot", o cabeçalho de fonte judaica gerado pelo sistema (RN-92) e a lista das dez, de cima para baixo e da direita para a esquerda em cada altura (Keter, Chochmah, Binah, Chesed, Gevurah, Tiferet, Netzach, Hod, Yesod, Malchut), cada item com nome, transliteração e sentido, sem ordinal nem algarismo (RN-95 ampliada). Áudio: o mesmo de RN-95.
4. **Sem botão de esconder** (F-05, §11 item 18). Com `frame_off`, a Estrutura continua: ela é conteúdo, não Moldura.

**No Mapa** (casa, na base plana e na camada do planeta; Perfil adulto; flag ligada):
5. Só as dez esferas, na mesma disposição, sobre a Árvore da casa: sem caminhos, sem texto, sem toque próprio, `aria-hidden`. Na lista acessível do Mapa, nada (a casa continua "Sua Árvore").

**Em nenhum outro lugar:** tela de entrada, onboarding, céu de ilhas, Hoje, Região, Dia, Formatura, Caderno, Eu, tela de volta, visão do Responsável (C-14).

Critérios:
- **CA1 (I6, I5):** para 1.000 sequências aleatórias de fatos (as mesmas de J5 e J6), o DOM serializado da Estrutura (`[data-layer="sefirot-tree"]`) é idêntico na Árvore, e o das esferas é idêntico no Mapa, inclusive com zero fatos. T18.
- **CA2:** o componente da Estrutura recebe por props só a Estrutura do pack, o modo (`"tree"` ou `"spheres"`) e um prefixo de id. Nenhuma prop vem de `TreeState`, `MapState` ou `lib/local/**` (teste de tipo e T25).
- **CA3:** com o modo `"spheres"`, o subtree não tem `<text>`, `<line>` nem `<path>` de caminho; tem exatamente dez esferas. T19.
- **CA4:** nenhum dígito, nenhum caractere de U+0590 a U+05FF e nenhum termo de RN-86 na tela Minha Árvore nem no Mapa. T20.
- **CA5:** tocar nas dez Sefirot, uma por uma: nenhuma requisição, nenhum evento de observabilidade, IndexedDB idêntico antes e depois (RN-91). T24.
- **CA6:** flag `sefirot_tree` desligada: a Árvore não tem Estrutura, nem seção, nem cartão; o Mapa não tem esferas. T22.
- **CA7:** Perfil de menor ativo, com as duas chaves de RN-130 verdadeiras: nada da Estrutura na Árvore nem no Mapa (I51). T23.
- **CA8:** a lista "O que tem na sua árvore" continua com cinco itens, na ordem de RF-16 CA4. T28.
- **CA9:** Modo calmo e `reducedMotion: "reduce"`: realce sem transição; zero `requestAnimationFrame`. T29.
- **CA10:** `elementFromPoint` no centro da pílula de ajuda devolve a pílula em `/tree`, com e sem cartão aberto. T30.
- **CA11:** os textos da Estrutura passam pelos lints de RN-86 a RN-89 e RN-186. T27.

---

## 6. Regras de negócio

### 6.1 Reescritas

**RN-85 · Árvore independente (reescrita, F-03a)**

*Texto antigo:* "A projeção `tree_state` não lê `sefirot_link`. O Mapa não é parte da Árvore nem é desenhado sobre ela. Teste E10: alterar ou remover `sefirot_link` de todos os packs não muda `tree_state` para nenhuma sequência de eventos (propriedade)."

*Texto novo:* "`projectTree` e `projectMap` não leem `sefirot_link` nem a Estrutura das Sefirot, e seus tipos de saída (`TreeState`, `MapState`) não têm campo com Sefirá, Nó sefirótico ou posição de Sefirá. O Mapa das Sefirot não é parte da Árvore nem é desenhado sobre ela. A Estrutura das Sefirot é desenhada sobre a Árvore (RF-70) como camada fixa, a partir do pack, nunca a partir de `TreeState`; a geometria dos Galhos não depende da Estrutura (RN-185). Testes: (1) alterar ou remover `sefirot_link` e a Estrutura de todos os packs não muda `projectTree` nem `projectMap` para nenhuma sequência de fatos (propriedade, J5 e J6); (2) T18; (3) T31."

**RN-94 · Em nenhum outro lugar (reescrita, F-03a)**

*Texto antigo (primeira frase):* "Fora do componente `sefirot-map` e dos Blocos da tradição judaica, nenhum nome de nó ou de Sefirá aparece: navegação, abas, notificações, tela de XP, Formatura, Constância, Árvore, Turma, painel do Facilitador, compartilhamento, ícones, temas e roteiro do Círculo (salvo roteiro assinado por `jewish`)." Escopo do lint (R2-I7): exceção de interface em `apps/web/lib/screens/sefirot-map/**` e `apps/web/lib/screens/tree-origin/**`; de conteúdo em `content/jewish/**` (3.2: `content/jewish/sefirot/**` e `jewish_block`).

*Texto novo:* "Fora do componente `sefirot-map`, da página `tree-origin`, da **Estrutura das Sefirot** (`sefirot-tree`) e dos Blocos da tradição judaica, nenhum nome de nó ou de Sefirá aparece: navegação, abas, notificações, tela de XP, Formatura, Constância, **as partes da Árvore que vêm de `TreeState`**, Mapa (fora das esferas sem texto), Regiões, Trechos, Dias, Hoje, Turma, painel do Facilitador, compartilhamento, ícones, temas e roteiro do Círculo (salvo roteiro assinado por `jewish`)."
**Escopo exato do lint (substitui R2-I7 e a isenção da 3.2):** (a) conteúdo: os campos de texto de `content/**`, exceto `content/jewish/sefirot/**`, Blocos `jewish_block` e `content/lint/terms.yaml`; (b) interface: o texto de interface de `apps/web/**` e `packages/ui/**`, exceto `apps/web/lib/screens/sefirot-map/**`, `apps/web/lib/screens/tree-origin/**` e `apps/web/lib/screens/sefirot-tree/**`. A exceção é por pasta, nunca por arquivo avulso. O resto de R2-I7 continua (chaves, enums, documentos, schemas, fixtures fora). Fixtures: T26.

### 6.2 Ajustes de texto em regras que ficam

| Regra | Ajuste |
|---|---|
| **RN-84** (nada no servidor) | Acrescentar: "`content:import` também não importa `content/jewish/sefirot/**`. A lista de termos do teste passa a ter os nomes das dez Sefirot, além de `sefir` e dos Nós (`keter`, `chochmah`, `binah`, `chesed`, `gevurah`, `tiferet`, `netzach`, `hod`, `yesod`, `malchut`)." A Estrutura é só conteúdo do cliente: não há tabela, coluna, rota, `app_event` nem campo de payload com ela. **A regra de `AGENTS.md` ("No servidor, nada de `sefir`, `sefirot` ou nome de nó sefirótico") continua inteira.** T31 |
| **RN-90** (Mapa sem dado da pessoa) | Acrescentar: "O mesmo vale para a Estrutura das Sefirot: o componente recebe só dados do pack." |
| **RN-91** (abrir não registra) | Acrescentar "a Estrutura das Sefirot e o cartão de cada Sefirá" à lista. O E2E de rede do I11 inclui `/tree` com as dez Sefirot tocadas |
| **RN-92** (cabeçalho de fonte judaica) | Acrescentar: "Aparece também no alto da seção 'Na tradição judaica: as dez Sefirot' (RF-70 item 3). Gerado, nunca digitado." |
| **RN-93** (flag `sefirot_map`) | Sem mudança. A Estrutura tem flag própria (RN-184); ligar uma não liga a outra |
| **RN-95** (acessibilidade do Mapa) | Acrescentar: "A Estrutura das Sefirot tem a lista de RF-70 item 3 e o mesmo áudio." |
| **RN-155** (geometria do Mapa) | Esclarecer: "As regras valem para as **Regiões**. As dez esferas da Estrutura ficam dentro do desenho da casa e não contam como Região. Número de Regiões ≠ 10, estrela, nenhuma linha Região a Região, nenhuma Região ligada a uma esfera e nada acima da casa como 'coroa' continuam. Nenhum texto diz que um tipo de mundo, Região ou Trecho corresponde a uma Sefirá (CM-06)." |
| **§8.5 regra 8** | Passa a: "`apps/web/lib/screens/sefirot-map/**` **e `apps/web/lib/screens/sefirot-tree/**`** não importam `@evolum/learning`, `@evolum/economy`, `lib/local/**` nem módulos de sessão (RN-90)." |
| **§8.5 regra 12** | Acrescentar `sefirot-tree/**` às pastas sem Guia (I43) |

### 6.3 Regras conferidas que não mudam

| Regra | Leitura |
|---|---|
| RN-80 (lista fechada de nós) | Não muda. A Estrutura não usa `sefirot_link.node`; usa as chaves das dez Sefirot (RN-183). Keter e as Sefirot laterais aparecem na Estrutura, mas nenhum conteúdo se liga a elas |
| RN-81 (onde `sefirot_link` é aceito) | Não muda |
| RN-82 (Bloco da tradição judaica obrigatório) | Não muda. O critério de `mental_health` para "limite" vale também para o sentido de Gevurah na Estrutura (RN-183 item 4) |
| RN-83 (só analogia; sem `equivale_a`) | Não muda, e pesa no cartão: nenhuma frase diz que uma Sefirá "é" uma Região, fase, Eixo ou Competência (F-S3) |
| RN-86 (Nomes divinos), RN-87 (escrita hebraica), RN-88 (combinações proibidas), RN-89 (a fonte judaica fala por si) | Não mudam. F-03a as mantém pelo próprio texto. Valem para os textos da Estrutura (T20, T27) |
| RF-40 CA1 a CA5 | Não mudam |
| I51 | Ampliado em §4.2 |

### 6.4 Novas

**RN-183 · Conteúdo da Estrutura das Sefirot (nova, F-03a)**

```yaml
# content/jewish/sefirot/estrutura.yaml
id: sefirot-estrutura
status: draft                         # até as assinaturas
regime: estudo_fe
tradition: judaica
layer: tradicao_judaica
review_domains: [jewish, biblical_evangelical, plain_language, mental_health]
references: []                        # fontes do sentido, se o Revisor pedir
sefirot:                              # exatamente dez, nesta ordem
  - key: keter
    name: "Coroa"                     # português (título)
    transliteration: "Keter"          # letra latina (subtítulo)
    pillar: center                    # right | left | center
    sense: "…"                        # uma ou duas frases, escritas por pessoa
  # chochmah, binah, chesed, gevurah, tiferet, netzach, hod, yesod, malchut
paths:                                # exatamente 22 pares
  - [keter, chochmah]
  # …
```

1. **Schema (Zod, estrito).** Exatamente dez itens em `sefirot`, com as dez chaves, cada uma uma vez; `daat` é recusada. Exatamente 22 pares em `paths`, entre chaves da lista, sem par repetido nem invertido, sem laço; o grafo é conexo. Campos extras são recusados, inclusive `score`, `level`, `points`, `progress`, `lit`, `unlocked`, `weight`, `threshold`, `requires`, `axis`, `competency`, `region`, `path_code`, `segment`, `game`, `teaching` (I6, I40, F-S3).
2. **Posições** (x, y) são arte: ficam no código de `sefirot-tree/**`, por `key`, não no conteúdo.
3. **Nomes.** Padrão: os da tabela de §6.10 (Sabedoria, Entendimento, Bondade, "Força e limite", Beleza, Perseverança, Reconhecimento, Fundamento, Reino) e "Coroa" para Keter, para uma Sefirá ter um nome só no app. O Revisor judeu decide (E-82) **[V `jewish`]**.
4. **Sentidos.** Escritos por pessoa (I15), a partir de d1 §3 e da tabela de §6.10, com a ressalva de §6.10: a leitura de caráter é de uma escola; o sentido primário são atributos divinos. Sem promessa, sem "energia", sem "ativar". O de Gevurah passa por `mental_health` (RN-82).
5. **Caminhos.** A disposição dos 22 é do Revisor judeu (E-82). Nenhum caminho tem rótulo, letra, número, carta, planeta ou signo (d1 §3: evitar o diagrama hermético) **[V `jewish`]**.
6. **Sem ponte para o jogo.** Nenhum campo e nenhuma frase liga uma Sefirá a Região, Trilha, fase, Eixo, Competência, Galho, Dia ou Missão (CM-06, RN-83, RN-155).
7. **Pack.** Vai em `pack.sefirot_tree` só com as assinaturas, ou no preview (com a faixa de rascunho). Igual para todos (I11). `content:import` não a importa (RN-84). `PACK_FORMAT` sobe para 3 se o campo for obrigatório no leitor; padrão: opcional, `PACK_FORMAT` continua 2 **[V código]**.
- Testes em J11 (T21).

**RN-184 · Flag `sefirot_tree` e o que se vê antes da assinatura (nova)**
1. A flag fica em `content/review-config.yaml`, como `sefirot_map`. O build só a liga em produção se `content/jewish/sefirot/estrutura.yaml` tiver assinatura válida de todos os `review_domains`, com a `jewish` sob Veto (RN-54). Uma assinatura retirada desliga a flag no build seguinte.
2. **Padrão antes da assinatura:** produção e os artefatos `family` e `fase0` **não mostram nada da Estrutura**: nem desenho, nem esferas, nem seção. A Árvore fica como antes de F-03a. Motivo: o desenho também é aprovado pelo Revisor judeu (RF-40 item 2; RN-155, "assinatura `jewish` antes de arte pública"), e a frase do cabeçalho (RN-92) diz "foi revisado por um educador judeu". **[F] F-S1** (alternativa: desenho sem texto antes da assinatura).
3. **Preview** (`EVOLUM_INCLUDE_DRAFT=1`): mostra tudo, com a faixa de rascunho de RN-59.
4. As flags `sefirot_map` e `sefirot_tree` são independentes. Sem Revisor judeu nomeado (F-10), as duas ficam desligadas: o código entra, o conteúdo não.
- Testes em J11 (CI) e J6 base (componente): T22.

**RN-185 · Os galhos crescem em volta, não em direção (nova, F-03a)**
1. A geometria dos Galhos, Folhas e Raízes é função de `TreeState` e da semente do desenho. Ela não importa a Estrutura nem as posições das Sefirot.
2. Nenhum Galho mira, alcança, toca ou termina numa esfera; nenhum Eixo fica associado a uma Sefirá pela ordem em que apareceu. Motivo: com galhos mirando esferas, cada pessoa teria um Eixo "ligado" a uma Sefirá, e o crescimento viraria "chegar a Chesed" (atribuição por pessoa e progresso rumo a uma Sefirá, proibidos por I6 e RN-88).
3. Nível 0 na parte de import (T25). Nível 1 na distância visual (checklist de arte: ponta de Galho a pelo menos um raio de esfera do centro dela) **[H]**.
4. O texto do cartão não diz que os galhos crescem "em direção" às Sefirot (o código atual diz; C-12). Texto de partida: "Elas estão inteiras desde o primeiro dia e são iguais para todo mundo. Os seus galhos crescem em volta." **[V `jewish`, `plain_language`]**
- Se o fundador quiser os galhos mirando as Sefirot, é **[F] F-S4**, com o aviso do item 2.

**RN-186 · Lint de coocorrência da Estrutura (nova)**
Em qualquer escopo, nome de Sefirá (português da RN-183, transliteração ou "Sefirot", "Sefirá") na mesma frase que "galho", "crescer", "chegar", "alcançar", "conquistar", "acender", "brilhar", "completar", "sua", "seu" é recusado, com exceção por bloco assinada por `jewish` só para "sua" e "seu" quando não se referem à pessoa. Amplia RN-88. Fixtures em J11 (T27).

---

## 7. Conteúdo

- Arquivo novo: `content/jewish/sefirot/estrutura.yaml` (RN-183), `status: draft`.
- Os textos que estão hoje no código (`world/art/sefirot.tsx`: `name`, `meaning`, `about`) migram para esse arquivo como rascunho. Os campos `game` ("No jogo") e `teaching` ("Ensinamento") **não** migram (F-S3; C-11).
- Os nomes do código divergem dos de §6.10 (Gevurah "Rigor" × "Força e limite"; Netzach "Constância" × "Perseverança"; Hod "Esplendor" × "Reconhecimento"; e o código usa a transliteração como título e o português como subtítulo, o inverso de RF-40 item 2). O padrão é §6.10 até o Revisor judeu decidir (E-82).
- **Fila dos Revisores** (acrescenta a §7.2 da 3.2.2): a Estrutura entra **depois** de E-23 (o que se pode ensinar a não judeus) e junto com os blocos do Mapa das Sefirot, porque usa os mesmos nomes. Não entra na fatia da fase 0 sem as assinaturas (RN-184).

---

## 8. Dados e arquitetura

- **Servidor:** nada muda. Nenhuma migration. RN-84 intacta (§6.2).
- **Aparelho:** nenhuma store nova, nenhuma preferência nova. A Sefirá escolhida vive em memória da tela.
- **Pack:** `sefirot_tree?` (RN-183 item 7).
- **Flag:** `sefirot_tree` em `content/review-config.yaml` (RN-184).
- **Pasta:** `apps/web/lib/screens/sefirot-tree/**` (desenho, cartão, seção acessível). Ela exporta um componente com modo `"tree"` e `"spheres"`. Podem importá-la só `apps/web/lib/screens/tree/**`, `apps/web/lib/screens/map/**` e `apps/web/lib/screens/planet/**` (T25, T32).
- **Fronteiras:** §8.5 regra 8 ampliada (`sefirot-tree/**` isolada); regra 12 ampliada (sem Guia); nova regra 20: "o módulo de geometria da Árvore (`world/art/tree-real.tsx` ou o que o substituir) não importa `sefirot-tree/**`; a camada é composta por quem desenha a tela" (RN-185).
- **Resposta à pergunta "mesmo componente ou outro?":** **outro.** O Mapa das Sefirot é uma página de estudo, com textos longos, lista fixa de Lições, pergunta de reflexão, flag `sefirot_map` e entrada só por RF-40. A Estrutura é um desenho estático, curto, sobre a Árvore e o Mapa. Os dois compartilham só o arquivo de nomes e sentidos (`content/jewish/sefirot/`), nunca o componente. Assim, ligar um não liga o outro, e a regra 8 vale para os dois por pasta.

---

## 9. Testes e etapas

### 9.1 Testes novos

| # | Mudança | Teste | Arquivo | Etapa |
|---|---|---|---|---|
| T18 | Estrutura fixa (I6, I5, RN-85) | Propriedade: 1.000 sequências de fatos (o gerador de J5 e J6); o `outerHTML` de `[data-layer="sefirot-tree"]` na Árvore e das esferas no Mapa é idêntico ao de zero fatos. O mesmo com datas espaçadas (I46) | novo `apps/web/lib/screens/sefirot-tree/sefirot-tree.test.tsx`; teste de propriedade de I5 em `tree/tree.test.tsx` e `map/map.test.tsx` | **J6 base** |
| T19 | Mapa só com esferas | Modo `"spheres"`: dez esferas, zero `<text>`, zero caminhos; nenhum nome de Sefirá no DOM do Mapa; esferas sem `role` nem `tabindex`; nenhuma navegação para `sefirot_map` (I55) | `map/map.test.tsx`; `e2e/map.spec.ts`; `e2e/planet.spec.ts` (camada) | **J6 base**; **J12a** (planeta) |
| T20 | Sem dígito, sem hebraico, sem Nome divino | `/tree` e `/learn`: `tree-drawing` e a seção da Estrutura sem `/\d/`; DOM sem U+0590–U+05FF; sem os termos de RN-86 | `e2e/tree.spec.ts`, `e2e/map.spec.ts` | **J6 base** |
| T21 | Schema da Estrutura | Fixtures: nove ou onze Sefirot; `daat`; 21 ou 23 caminhos; par repetido; par invertido; chave fora da lista; campo `score`, `lit`, `game`, `teaching`; texto com "energia" (RN-88); escrita hebraica (RN-87); referência do NT (RN-89); `draft` fora do pack de produção | `packages/content/fixtures/{valid,invalid}/rn183-*.yaml`; `check.test.ts`; `build.test.ts` | **J11** |
| T22 | Flag `sefirot_tree` | Sem assinaturas: flag desligada no build; `/tree` sem Estrutura, sem seção, sem cartão; Mapa sem esferas. Preview: tudo, com a faixa. Assinatura retirada: desliga | `check.test.ts`; teste de componente da tela da Árvore | **J11** (CI); **J6 base** (componente) |
| T23 | Menor (I51) | Perfil de menor, duas chaves verdadeiras: nada da Estrutura em `/tree` nem no Mapa | novo caso no E2E de J8 | **J8** (depois de FJ-01) |
| T24 | Tocar não registra (RN-91) | Tocar nas dez Sefirot: nenhuma requisição, nenhum evento, IndexedDB idêntico | `e2e/tree.spec.ts`; E2E de rede do I11 | **J6 base** |
| T25 | Fronteiras | `sefirot-tree/**` não importa `@evolum/learning`, `@evolum/economy`, `lib/local/**`, sessão, Guia; `tree-real.tsx` não importa `sefirot-tree/**` (RN-185) | `.dependency-cruiser.cjs`; `packages/eslint-config/next.js` e `test/rules.test.js`; `tests/architecture/i43-guide-out-of-sensitive.test.ts` | **J6 base** |
| T26 | Lint RN-94 por pasta | Inválida: nome de Sefirá em `lib/screens/tree/view.tsx`, em `lib/screens/map/**` e em `lib/screens/world/**`. Válida: em `lib/screens/sefirot-tree/**` | `packages/content/fixtures/{valid,invalid}/rn94-*.yaml` | **J11** |
| T27 | Lint RN-186 | "seus galhos chegam a Chesed" e "a sua Sefirá" recusados; "Bondade · Chesed" aceito | `packages/content/fixtures/invalid/rn186-*.yaml` | **J11** |
| T28 | Lista da Árvore | "O que tem na sua árvore" com cinco itens, na ordem de RF-16 CA4; a seção da Estrutura vem depois, com o cabeçalho de RN-92 e dez itens na ordem de RF-70 item 3 | `e2e/tree.spec.ts` | **J6 base** |
| T29 | Modo calmo | Realce sem transição; zero `requestAnimationFrame` na Estrutura | `e2e/tree.spec.ts` (caso A2) | **J6 base** |
| T30 | Ajuda visível | `elementFromPoint` da pílula em `/tree`, com e sem cartão | `e2e/accessibility.spec.ts` | **J6 base** |
| T31 | Servidor (RN-84) | O teste de nomes ganha as dez chaves; `TreeState` e `MapState` sem campo de Sefirá; `content:import` ignora `content/jewish/sefirot/**` | `tests/architecture/naming.ts`, `naming.test.ts`, `rn84-sefirot-server.test.ts`; teste de `import-plan.ts` | **J11** |
| T32 | Só na Árvore e no Mapa | Nenhum arquivo fora de `tree/**`, `map/**` e `planet/**` importa `sefirot-tree/**`; tela de entrada, onboarding e céu sem esferas | regra de `dependency-cruiser`; `e2e/smoke.spec.ts` | **J6 base** |
| T33 | Galhos em volta (RN-185, Nível 1) | Checklist de arte: nenhuma ponta de Galho sobre uma esfera, com 0 a 6 Eixos | revisão de PR | **J6 base** |

### 9.2 Testes e regras existentes que mudam

| Arquivo | Hoje | Muda para |
|---|---|---|
| `packages/content/fixtures/invalid/rn94-sefirot-em-jsx-da-arvore.yaml` | Recusa "As Sefirot da sua árvore" em `lib/screens/tree/view.tsx` ("sem Sefirot na Árvore") | **Continua inválida**, com outra razão: nome fora de `sefirot-tree/**` e frase com "sua" (RN-186). Mudar `description` para "Sefirot em `tree/` fora da pasta `sefirot-tree`". Não pode virar válida |
| `packages/content/fixtures/valid/rn94-sefirot-onde-pode.yaml` | Aceita `sefirot-map/**`, `tree-origin/**` e a chave `sefirot_map` | Acrescentar um arquivo em `lib/screens/sefirot-tree/**` e a chave `sefirot_tree` |
| `content/lint/terms.yaml`, regra `sefirot-fora-do-lugar` | Já alterada sem commit: isenta três arquivos avulsos (`world/art/sefirot.tsx`, `tree/tree-screen.tsx`, `tree/sefirot-near.tsx`) | Trocar os três arquivos pela pasta `apps/web/lib/screens/sefirot-tree/**`. `tree-screen.tsx` **não** fica isento: ele lê `TreeState` (C-13). Acrescentar RN-186 |
| `.dependency-cruiser.cjs`, regra `sefirot-map-isolated` | Só `sefirot-map/` | Incluir `sefirot-tree/`; regra nova para `tree-real.tsx` (RN-185); `sefirot-tree/` em `GUIDE_FREE_SCREENS` |
| `packages/eslint-config/next.js` (`SEFIROT_MAP_FILES`) e `test/rules.test.js` | Só `lib/screens/sefirot-map/**` | Incluir `lib/screens/sefirot-tree/**`; caso de teste novo igual ao de "the Sefirot map never imports progress" |
| `tests/architecture/i43-guide-out-of-sensitive.test.ts` | Lista `sefirot-map/` | Incluir um arquivo de `sefirot-tree/` |
| `tests/architecture/naming.ts` (`SEFIROT_NODES`) e `naming.test.ts` | Só `sefir` e os sete Nós | Acrescentar as dez chaves (`keter` … `malchut`); casos novos no teste |
| `apps/web/e2e/tree.spec.ts` | CA4: lista com cinco itens; CA7: `tree-drawing` sem dígito | A asserção de CA4 **não muda**; hoje o código a quebra (C-13). Acrescentar T20, T24, T28, T29 |
| `apps/web/e2e/map.spec.ts` | `map-drawing` sem dígito | Acrescentar T19 e T20 |
| `packages/content/src/domain/import-plan.ts` (comentário e plano) | Exclui `sefirot_link` e Blocos judaicos | Excluir também `content/jewish/sefirot/**` (T31) |

Nenhum teste em `master` afirma hoje, em asserção, "nenhuma Sefirá no desenho da Árvore"; o único que trata disso é a fixture de RN-94 acima. RF-16 CA6 não tinha E2E próprio. Não editei teste nem código.

### 9.3 Plano J (linhas que mudam)

| Etapa | O que entra com a 3.2.3 | Condição |
|---|---|---|
| **J0** | 3.2.3 incorporada junto com as outras três; `AGENTS.md`: tabela de I6 com o texto novo, RN-94 por pasta, §8.5 regras 8, 12 e 20 | Já |
| **J6 base** | RF-70 (código), RF-16 CA4 e CA6, RN-185, fronteiras; T18 a T20, T22 (componente), T24, T25, T28 a T30, T32, T33 | Depois de J3. Nada da Estrutura em artefato sem RN-184 |
| **J8** | I51 ampliado; T23 | Depois de FJ-01 |
| **J11** | RN-183, RN-184, RN-186, RN-94 por pasta, RN-84 ampliada; T21, T22 (CI), T26, T27, T31 | Já; publicar só com as assinaturas |
| **J12a** | T19 na camada do planeta | P1 |
| **J14** | H-S1 no pré-registro | Já (documentos) |

### 9.4 Hipótese para a fase 0 **[H]**

- **H-S1 · Leitura da Estrutura.** Mostrada a Árvore com a Estrutura, a pessoa diz que as Sefirot são da tradição judaica e que não medem nada dela. *Derruba:* metade ou mais lê as esferas como algo a conquistar ("ainda não cheguei nessa"), ou um evangélico do grupo relata desconforto por "Cabala" (d1 §6.7, d2 §5). Só depois das assinaturas (RN-184); observação em papel, sem tempo de tela.

---

## 10. Fora de escopo (§11, linhas que mudam)

- **Item 7** (3.2.1): acrescentar ao fim: "**e a Estrutura das Sefirot na Árvore e no Mapa (F-03a, RF-70)**".
- **Item 46** (3.2.2): continua. A Estrutura não é espaço de estudo da Cabalá; o cartão tem só nome e sentido.
- **Novos:**
  52. Estrutura das Sefirot com estado, brilho por progresso, ordem de "conquista", Sefirá "da pessoa", relação Sefirá ↔ Região, fase, Eixo ou Competência (I6, RN-83, CM-06).
  53. Letras hebraicas, cartas, planetas ou números nos 22 caminhos (RN-183 item 5).
  54. Estrutura das Sefirot fora de Minha Árvore e da casa do Mapa (tela de entrada, onboarding, céu, Região, Dia, Hoje, Formatura).
  55. Botão de esconder a Estrutura (F-05, §11 item 18), salvo nova decisão do fundador.

---

## 11. Achados no código (sem commit; para o e para o PR) **[V código]**

| # | Onde | O que diverge | O que fazer |
|---|---|---|---|
| **C-10** | `world/art/sefirot.tsx` | Nomes, sentidos e caminhos estão no código, sem `status`, sem assinatura, fora do pack | Mover para `content/jewish/sefirot/estrutura.yaml` (RN-183); o código lê do pack. **Bloqueia publicar**, não o preview |
| **C-11** | `world/art/sefirot.tsx` (`game`, `teaching`) e `tree/sefirot-near.tsx` | O cartão mostra "No jogo" (liga cada Sefirá a uma área do jogo: "Dinheiro e proteção", "Emoções e comunicação", "Mente e números", "a fase Escolher como agir") e "Ensinamento" (dito de Pirkei Avot com nome de sábio e referência com algarismo). O primeiro fere CM-06, RN-83 e RN-155; o segundo põe fonte judaica fora das Aberturas e Encontros (§11 item 7 da 3.2.1) e algarismo na Árvore (I5) | Tirar os dois. Só nome, transliteração e sentido (F-03a). Voltar só por F-S3 |
| **C-12** | `world/art/tree-real.tsx` (`LIMB_TARGETS`) e o texto do cartão | O k-ésimo Eixo mira a k-ésima Sefirá lateral (Chesed, Gevurah, Netzach, Hod, Chochmah, Binah) e cresce em direção a ela com a prática. O cartão diz "os seus galhos crescem em direção a elas" | RN-185: geometria sem a Estrutura; texto "crescem em volta" |
| **C-13** | `tree/tree-screen.tsx` | O cartão da Sefirá é um `<li>` dentro da lista "O que tem na sua árvore": seis itens; quebra RF-16 CA4 e o E2E `tree.spec.ts`; e a lista passa a dizer que as Sefirot são "o que a pessoa tem" | Seção própria depois da lista (RF-70 item 3). A tela da Árvore lê `TreeState`; por isso não pode ser pasta isenta de RN-94 |
| **C-14** | `entry/entry-world.tsx`, `start/onboarding.tsx`, `world/sky-islands.tsx` | Usam `TreeReal`, que desenha a camada das Sefirot por padrão (`sefirot = "marks"`): esferas e caminhos na tela de entrada, no onboarding e no céu | Padrão de `TreeReal` sem Estrutura; só `/tree` e a casa do Mapa a pedem (T32) |
| **C-15** | `world/art/sefirot.tsx` (`SefirotLayer`) e `planet/planet-layer.tsx` | No modo sem nomes, desenha os 22 caminhos. F-03a: no Mapa, "só as esferas" | Modo `"spheres"` sem caminhos (RF-70 item 5) |
| **C-16** | `content/review-config.yaml` | Não há flag `sefirot_tree`; a camada aparece sempre | RN-184 |
| **C-17** | `world/art/sefirot.tsx` | Os 22 caminhos seguem a disposição de Kircher, a do diagrama ocidental mais difundido **[H n]**; d1 §3 pede para evitar o diagrama "hermético". Nomes divergem de §6.10 (§7) | Decisão do Revisor judeu (E-82) |

**Seguem a revisão:** dez Sefirot sem Da'at; três pilares; esferas iguais para todos; nada aceso por progresso; a Sefirá escolhida só em memória; transliteração sem escrita hebraica; nenhuma Sefirá no servidor; o comentário de cabeçalho cita F-03a, RN-88 e RN-90.

---

## 12. Pendências (não são do fundador)

| # | Pendência | Responsável | Bloqueia |
|---|---|---|---|
| **E-81** | o verifica esta revisão (I6, RN-85, RN-94, RN-183 a RN-186; colisões de §4.2) | o | Merge de J6 base com RF-70 |
| **E-82** | Revisor judeu: disposição dos 22 caminhos; nomes em português; sentidos; dois desenhos (Estrutura e Mapa das Sefirot) convivendo; Da'at fora de um e tracejado no outro | `jewish` (F-10), d1, t | RN-184 (flag) |
| **E-83** | `biblical_evangelical` e d2: leitura da Estrutura na Árvore e do cabeçalho de RN-92 nessa tela | EVG, d2 | RN-184 |
| **E-84** | Textos de interface: título da seção, texto do cartão sem Sefirá escolhida, "luzes" ou não, "crescem em volta" | `plain_language`, `jewish`, c | RF-70 em artefato |
| **E-85** | Sentido de Gevurah ("limite" sem justificar severidade) | `mental_health` (r) | RN-183 item 4 |
| **E-86** | Arte: esferas na casa do Mapa sem virar "coroa" acima da casa (CM-04); checklist de RN-185 | c, `jewish` | J12 (arte pública) |
| **E-87** | Mover o código para `sefirot-tree/**`, ler do pack, e os ajustes de §9.2 | quem implementa J6 base | T25, T26 |

Continuam: E-23 (o que se pode ensinar a não judeus) passa a valer também para a Estrutura; E-40 a E-80.

---

## 13. Decisões [F] abertas

1. **F-S1 · O que a Árvore mostra antes da assinatura `jewish`.** Padrão: nada da Estrutura em produção e nos artefatos `family` e `fase0` (RN-184). Alternativa: o desenho sem nomes e sem sentidos. A alternativa ainda exige a aprovação do desenho pelo Revisor judeu (RF-40 item 2, RN-155); sem F-10, as duas dão no mesmo.
2. **F-S2 · Estrutura em Perfil de menor.** Padrão: não, com ou sem as duas chaves (I51 ampliado). Mudar exige reescrever I51, que é decisão da 3.2.
3. **F-S3 · Conteúdo além de nome e sentido no cartão** ("No jogo" e "Ensinamento", hoje no código). Padrão: fora. "No jogo" fere CM-06 e RN-83 e pede o Revisor judeu e d1; "Ensinamento" põe fonte judaica fora das Aberturas e Encontros e exige mudar §11 item 7 da 3.2.1.
4. **F-S4 · Galhos em direção às Sefirot.** Padrão: em volta, sem mirar (RN-185). A alternativa cria uma relação Eixo ↔ Sefirá diferente para cada pessoa, que o I6 novo proíbe; aceitá-la exige mudar I6 de novo.
5. **F-S5 · Botão de esconder a Estrutura** (mitigação do risco que d1 e d2 apontam para o público evangélico). Padrão: não existe (F-05, §11 item 18). Só se H-S1 derrubar.
6. **Continuam:** E-68 e E-72 (assinaturas de DF-1 a DF-18); F-P1 a F-P6; F-10; FJ-01; PC-01 (fechada; F-03a não a abre).

Não são [F]: o nome "Estrutura das Sefirot"; o componente separado do Mapa das Sefirot; a flag própria; a seção fora da lista "O que tem na sua árvore"; os nomes de §6.10 como padrão; a exceção de lint por pasta. Se o fundador discordar, ele decide e eu reescrevo.

---

## 14. Avisos do conselho

O fundador registrou F-03a sabendo que d1 e d2 recomendavam o contrário. O aviso fica escrito, com os riscos que eles nomearam e as salvaguardas que continuam.

| Conselheiro | O que recomendou | Riscos nomeados | Salvaguarda que fica |
|---|---|---|---|
| **d1** (cabalista) | "Retirar as Sefirot da UI, da navegação, do modelo de progresso e da loja" (§6 item 1). Manter, no máximo, uma trilha opcional de estudo feita por judeus | (1) "Árvore sefirótica como medidor de progresso" é apropriação (§4, linha divisória); (2) rótulos hebraicos como "skins" de competências seculares; (3) a sombra da "Cabala cristã" e do supersessionismo (§4 item 1); (4) a *Qabalah* hermética, com caminhos ligados a tarô e astrologia (§3, §4 item 2); (5) o público evangélico lê "Cabala" como ocultismo (§4 item 3, hipótese); (6) a restrição tradicional ao estudo (§4 item 4) | Estrutura fixa, sem progresso (I6, T18); nenhuma ponte Sefirá ↔ jogo (RN-183 item 6; F-S3); caminhos sem letra, carta ou número, disposição do Revisor (RN-183 item 5); RN-86 a RN-89 intactas; Veto `jewish` e flag (RN-184); E-23 antes de qualquer texto; cabeçalho gerado (RN-92); nunca para menor (I51) |
| **d2** (cristão) | "Ancorar a Árvore da Vida na Bíblia … e retirar as Sefirot da estrutura do produto" (§5; recomendação 3). "Não usar nomes de Sefirot na interface" | (1) igrejas e pastores, canais de distribuição, podem rejeitar o app (risco de produto); (2) para judeus, apropriação do Etz Chaim; (3) instrumentalização ("Gevurah = disciplina") | A Árvore continua bíblica no que cresce, e o link "Na Bíblia" (RF-40) fica no pé da tela; RN-89 (sem leitura cristológica); RN-83 (só analogia); cabeçalho de RN-92 diz "O Evolum é um projeto cristão" e "não uma medida da sua fé"; E-83 (leitura de EVG e d2); H-S1 mede a reação na fase 0; F-S5 fica como saída |

**O que n acrescenta:** a decisão é do fundador e está escrita. A especificação não a enfraquece; ela fecha as brechas que transformariam a Estrutura no que d1 e d2 temiam: progresso, atribuição por pessoa e equivalência com o jogo. As três estão hoje no código sem commit (C-11, C-12, C-13).

---

## 15. A voz do D2

- **Entram como [D2]:** o link "Na Bíblia" continua visível na Árvore (RF-40 CA5); E-83; H-S1 (reação do público evangélico).
- **O que só d2 pode confirmar:** se o cabeçalho de RN-92, na tela da Árvore, basta para dizer "projeto cristão" sem soar como reserva contra a tradição judaica.
- **Tensão registrada:** F-03a contraria a recomendação 3 de d2. O conflito fica escrito (§14); a decisão é do fundador.

---

## 16. Registro da Revisão 3.2.3 (§18 do documento principal, junto com a 3.2, a 3.2.1 e a 3.2.2)

| Item | Onde foi tratado |
|---|---|
| DF-19 (F-03a) | §2; I6 (§4.1); RN-85 e RN-94 (§6.1); RF-16, RF-40, RF-70 (§5); RN-183 a RN-186 (§6.4); §8; T18 a T33 |
| Colisões (I5, I7, I10, I11, I28, I38, I43, I44, I48, I51, I55, I56, I58, I62; RN-80 a RN-95; RF-40; RN-155; §8.5 regras 8 e 12) | §4.2, §5.2, §6.2, §6.3, §8 |
| Mesmo componente ou outro | §8 (outro; pasta `sefirot-tree/**`, regra 8 ampliada) |
| Servidor (RN-84; `AGENTS.md`) | §6.2 (continua; teste ganha as dez chaves) |
| Menor | I51 ampliado; F-S2 |
| O que se vê antes da assinatura | RN-184; F-S1 |
| Avisos de d1 e d2 | §14 |
| Achados novos de n | Cartão dentro da lista da Árvore (C-13); galhos mirando Sefirot (C-12); ponte Sefirá ↔ jogo e Avot fora das Aberturas (C-11); esferas e caminhos na entrada, no onboarding e no céu (C-14); caminhos no Mapa (C-15); nomes divergentes de §6.10 (§7); "esfera" na interface (CM-05) |

**O que não mudou:** a missão; o servidor e o contrato de sincronização; XP congelado (I48); `projectTree` e `projectMap`; o Mapa das Sefirot (RF-40 item 2, RN-93); o Veto do Revisor judeu; F-10; I51 para tudo o que já cobria; PC-01; DF-17.

---

## 17. Síntese

O fundador decidiu que as Sefirot ficam explícitas na Árvore. Esta revisão diz como, sem abrir o que continua proibido. Na tela Minha Árvore, as dez Sefirot aparecem nos três pilares, com os 22 caminhos, nome e sentido em português; no Mapa, só as esferas. É um desenho fixo, igual para todos, que nenhum fato muda: um teste de propriedade prova isso com mil sequências. Ele mora numa pasta própria, isolada do progresso, e não é o Mapa das Sefirot. Os textos ficam em rascunho, sob o Veto do Revisor judeu, com flag própria; até lá, produção não mostra nada. Menor não vê. O servidor não sabe que as Sefirot existem. O código em andamento já segue o principal, mas três coisas precisam sair antes do merge: o cartão que liga cada Sefirá a uma parte do jogo, os galhos que miram as Sefirot e o cartão dentro da lista do que a pessoa tem. d1 e d2 recomendaram o contrário; o aviso e as salvaguardas ficam escritos.
