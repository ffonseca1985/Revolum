# Para o designer: jornada da porta à volta para Casa

**De:** sessão de regras (spec e backend) · **Data:** 12/12/2026
**Fonte:** [Revisão 3.2.2](n-especificacao-revisao-3-2-2.md) (DF-9 a DF-18) e [Revisão 3.2.3](n-especificacao-revisao-3-2-3.md) (F-03a, Sefirot na Árvore).

Este documento diz **o que cada tela tem de fazer e o que não pode fazer**. Forma, cor, movimento e arte são seus. Onde houver texto entre aspas, ele é texto de regra: pode mudar só depois que o Revisor de `plain_language` assinar (ou o fundador decidir).

Nada de tela foi mexido pela sessão de regras. O que já mudou no backend está no fim (§7).

---

## 1. O que a pessoa precisa entender

A frase da jornada: **"Daqui você sai para um lugar, pratica e volta com o que aprendeu."**

1. **Casa** é o centro do Mapa. Lá ficam a Árvore e o Jardim.
2. **Região** é um lugar, por exemplo "Renovar a Mente". Por dentro, ela é uma rua com portas.
3. **Porta** é um Dia. Entrar na porta abre a Lição.
4. **Volta:** ao terminar, a pessoa ouve "Você voltou para Casa".

A filha do fundador andou pelo Mapa e não entendeu para quê. Cada tela abaixo existe para fechar esse ciclo.

---

## 2. Achados no código atual (corrigir antes do merge de J6)

| # | Onde | O que está errado | O que tem de ser |
|---|---|---|---|
| **C-1** | `world/world.tsx` (`JourneyCard`), usado no planeta | O cartão "Sua jornada" mostra pontos feito/total em Casa e no planeta. Quebra I5, I55 e I58 | **Tirar.** Contagem só dentro da Região, na linha "Faltam N paradas" (`data-remaining`). **Bloqueia o merge de J6** |
| **C-2** | `lesson/lesson-end.tsx` | O Fim natural mostra "Agora, fora da tela" e "Ver a missão" | O cartão da Missão sai do Fim natural e vai para a tela de volta (RF-60). O fundador ainda pode decidir o contrário (F-P6) |
| **C-3** | `planet/planet-layer.tsx` | A Região abre sozinha quando o viajante para perto do marco | Só abre com toque em **"Entrar"**. Abrir ao parar exige decisão |
| **C-4** | `day/day-world.tsx` | "Voltar ao mapa" no topo do Dia | **"Voltar para casa"** |
| **C-5** | `lib/copy/entry.ts` | Entrada com cinco blocos de texto | No máximo quatro: gratuidade e dados viram uma linha |
| **C-6** | `planet/planet-layer.tsx` | "Você está em casa" (minúscula), sem a frase do ciclo | "Você está em **C**asa" e a frase do ciclo (§3.6) |
| **C-8** | `region/region-view.tsx` | Sem `suggested`, a seta cai na "primeira não feita" e pode criar uma segunda sugestão | A seta só aparece com Parada `suggested`, e só na Região da Trilha ativa |
| **C-9** | `region/region-view.tsx` | A arte da rua vem de regex sobre o código da Trilha (`/renovar\|dinheiro\|feira/`) | Ler de `world.kind` ou do `place` do Trecho (§7) |

O C-7 (Trecho com `place`/`arc`) já está feito no backend.

---

## 3. Telas

### 3.1 Entrada (RF-01) · etapa J6d · merge só depois de DF-9 assinada

No máximo **quatro blocos de texto**, nesta ordem:
1. "Aprenda coisas que ajudam na vida."
2. "Contas, dinheiro, golpes, direitos e emoções, em minutos por dia. Você sai de Casa, pratica e volta com uma ferramenta."
3. Identidade (texto de d1, como já está).
4. "Grátis para sempre. Não vendemos seus dados."

Depois disso vêm:
- **um só botão principal**, "Experimentar uma situação";
- o link "Ver o Mapa primeiro";
- o link "Já tenho conta";
- "Preciso de ajuda agora", como hoje.

Regras da tela:
- "Ver o Mapa primeiro" e "Já tenho conta" têm estilo de link e alvo de pelo menos 48 px.
- Num celular de 360 × 640, com letra padrão, os quatro blocos cabem sem rolar. Com letra grande, pode rolar.
- Nenhuma requisição com dado pessoal sai antes do toque em "Experimentar uma situação" ou em "Ver o Mapa primeiro".

### 3.2 Os dois caminhos de entrada (RF-02, RF-04)

| Toque | Leva a |
|---|---|
| "Experimentar uma situação" | Declaração de idade → tela 1 do onboarding → Dia 1. Se a declaração já foi feita: Hoje |
| "Ver o Mapa primeiro" | Mapa, com o viajante em Casa. **Sem** declaração e **sem** onboarding nessa hora |

- Nesse segundo caminho, a declaração e a tela 1 aparecem **antes da primeira Lição que a pessoa abrir**, por qualquer caminho: porta, "Continuar", Hoje ou URL.
- O Mapa aberto assim não cria Perfil e não grava nada até a declaração. Ele mostra o estado de zero fatos, com a frase do ciclo.
- "Tenho menos de 18" nunca chega a uma Lição (I17).

### 3.3 Região por dentro: a rua (RF-61) · J6 base

**Como se entra.** Há três caminhos:
- tocar na Região no Mapa plano;
- tocar no item da lista;
- tocar em "Entrar" no cartão "Você chegou" do planeta.

Os três abrem a **vista da Região**, nunca um Dia. A URL continua `/learn`, e entrar não troca a Trilha ativa.

**Topo.** O topo tem:
- "‹ Casa";
- símbolo, nome e cor da Região;
- o **destino da Região** como manchete;
- abaixo, "Faltam N paradas para o fim deste caminho." Este é o único lugar com número; ele vai em `data-remaining`.

Se não falta nada, mas há Dia ainda sem pack, a linha diz: "Você fez todas as paradas abertas deste caminho. As outras estão sendo preparadas." Essa versão não tem algarismo.

**Rua**, nesta ordem:
1. **Praça**, com "Você está aqui". O viajante começa ali.
2. **Fases**, uma por Trecho. O cabeçalho é "{Ordinal por extenso} fase · {lugar, ou arco se não há lugar}", por exemplo "Primeira fase · A feira". Embaixo vai o destino do Trecho, se houver.
3. **Portas**, uma por Dia da fase.
   - O Dia sem pack mostra "Em breve" e não tem "Entrar".
   - Uma fase sem nenhum Dia no manifesto mostra só o cabeçalho e "Esta fase ainda está sendo preparada.", sem portas.
4. **Porta do Guardião**, a última da fase. Ela mostra "Guardião · {título}" e "Ao concluir, você guarda: {Tesouro}".
5. **Seta "Caminho sugerido"**, da praça até a porta `suggested`. Ela só aparece na Região da Trilha ativa e só quando existe `suggested`. **No Mapa inteiro há no máximo uma seta.**

**Placa da porta.** A placa mostra:
- o título do Dia;
- o estado em texto **e** forma: feita ✓, em andamento ◐, nova ○. "Em breve" não tem forma. O estado nunca fica só na cor.

A placa nunca mostra o número do Dia (I5) nem a fonte religiosa (I62, §4).

**Toque.**
- Tocar numa porta leva o viajante até ela e mostra "Entrar". "Entrar" torna esta Trilha a ativa e abre o Dia.
- As setas levam à porta anterior ou à seguinte, sem abrir nada.
- "Continuar: {título}" fica embaixo da rua. "Voltar para casa" fica sempre visível.
- A posição do viajante vive só na memória da tela. Nada é gravado.

**Não pode:**
- porta sem Dia, ou porta "de exemplo";
- uma segunda seta;
- dígito fora de `data-remaining`;
- ler `lib/local/**`. A rua recebe `MapState` por props.

**Modo calmo e `prefers-reduced-motion`:** a mesma rua, com a seta parada e zero `requestAnimationFrame`.

**Moldura desligada (`frame_off`):** uma lista por fase, na ordem dos Dias. A primeira linha é "Caminho sugerido: {título}" em texto. Não há praça desenhada. O destino do Trecho vai sob o cabeçalho da fase.

### 3.4 Fim natural (RF-54) · J6 base

O Fim natural mostra, nesta ordem:
1. Título **"Você voltou para Casa"**. Ao jogar de novo (`replay`), o título é "Você jogou de novo".
2. "Você praticou: {Competências}", as Folhas novas, a Descoberta e, no Dia do Guardião, o Tesouro.
3. Um botão, **"Voltar para casa"**, que abre a tela de volta (RF-60).
4. Embaixo, em texto e não em botão: "Por hoje está bom? Até a próxima."

**Não pode ter:**
- o cartão "Agora, fora da tela" (C-2);
- Bloco de fé, versículo ou dito.

**Em todo o app:** nenhuma tela diz "Voltar ao Mapa" ou "Voltar ao mapa". O link do topo do Dia diz "Voltar para casa" e abre o Mapa em Casa.

Observação: "Você voltou para Casa" e "Voltar para casa" juntos vão ao teste de papel (E-49). Se metade das pessoas ou mais ler os dois como contradição, o texto muda.

### 3.5 Formatura da Trilha (RF-62) · J6 base

A Formatura aparece **só** quando todos os Dias de 1 a `day_count` estão no manifesto e feitos. Se algum Dia ainda não tem pack, não há Formatura: a Região mostra a linha de "paradas abertas".

O texto é:
- "Você terminou {Região}. Estas ferramentas ficam com você:";
- a lista dos Tesouros;
- a linha dos arcos: "Olhar com atenção → Escolher como agir → Cuidar na prática".

Vêm depois **três botões de mesmo peso**, nesta ordem: "Seguir sem o app", "Escolher outro caminho", "Abrir o Caderno".

**Não pode ter:** selo, porcentagem, "100%", brilho de prêmio, número nem fonte. Nenhuma escolha é gravada sem Conta.

### 3.6 Cartão de lugar no Mapa (RF-69) · J6 base

| Onde está o viajante | Cartão |
|---|---|
| Em Casa | "Você está em Casa" e "Sua Árvore" (ou "Sua Árvore e o Jardim") |
| Em Casa, **com zero fatos** (nenhum `day_started` ou `day_done`) ou sem Perfil | O mesmo, mais a frase do ciclo: "Daqui você sai para um lugar, pratica e volta com o que aprendeu." |
| Perto de uma Região (planeta) | "Você chegou", o nome, o destino da Região e "Entrar" |
| Andando (planeta) | "Caminhando" e "Toque num lugar para ir até ele" |
| Lista (`frame_off`) | A frase do ciclo vai na linha de Casa, nas mesmas condições |

O cartão segue estas regras:
- A frase vem **dos fatos**. Nada é gravado para mostrá-la ou escondê-la (nem "já viu"): o IndexedDB fica igual antes e depois.
- Não mostra número, contagem, "X de Y", pontos nem marcas de progresso. O "Sua jornada" sai (C-1).
- A frase não aparece em Hoje, na Árvore nem na Região.
- Não cobre a pílula de ajuda e tem `aria-live="polite"`.

### 3.7 Planeta: minimapa (RF-65 CA9) · J12a · padrão até F-P2

O minimapa é um disco pequeno no canto. Ele mostra a casa, um ponto por Região e, se houver Encontros, um ponto por figura. Tocar num ponto leva o viajante até lá.

- **Não mostra:** estado de Parada, "Sugerida", número nem nome de figura de fé em texto visível.
- **Nome acessível:** "Atalhos do planeta: toque num lugar para ir até ele".
- **Onde aparece:** só na camada do planeta; na base plana e na lista, não.
- **Outras regras:** não cobre a pílula e não grava nada. O DOM é igual com 0 fatos e com N fatos.

### 3.8 Encontros no `fase0` (RF-67 CA5) · J13 · padrão até F-P1

No artefato `fase0`, os Encontros ficam desligados nos dois braços. Isso mantém a jornada sem ruído no teste.

---

## 4. Placa sem fonte (I62, novo, Nível 0)

Nenhum destes elementos mostra fonte religiosa (livro, capítulo, versículo, tratado, nome de tradição), nome de figura de fé ou de sábio judeu, retrato ou dito:
- placa de porta e cabeçalho de fase;
- cartão de Região, cartão de lugar e cartão de Hoje;
- botão "Continuar";
- linha da lista do Mapa;
- tela de Formatura.

**A fonte só aparece dentro do Dia:** na Abertura (RF-59) ou no Bloco opcional.

O componente da porta renderiza **só** quatro coisas: `title`, estado, rótulo de Guardião e nome do Tesouro. Nunca `Opening`, `reference`, `figure`, `retelling` nem `context_line`. O conteúdo já é barrado no `content:check` (§7). A tela tem de garantir o resto.

Por isso os três Dias novos (Escuta, Cuidado, Quem Vem Depois) aparecem na rua com o título-capacidade. Por exemplo, a placa diz "Perguntar antes de concluir", e não "Casa da Escuta" nem "Ben Zoma". Eles estão em `draft` e na fatia aparecem como "Em breve".

---

## 5. Testes que a tela precisa passar

| # | O quê | Arquivo | Etapa |
|---|---|---|---|
| T1 | Botão "Experimentar uma situação" no lugar de "Começar agora" | `e2e/smoke`, `lesson`, `tree`, `xp-frozen` | J6d |
| T2 | Entrada → "Ver o Mapa primeiro" → `/learn` em Casa, sem declaração, com a frase do ciclo; abrir um Dia mostra a declaração; menor nunca chega à Lição | novo `e2e/entry.spec.ts` | J6d |
| T3 | Quatro blocos na ordem; um só botão principal | `smoke.spec.ts` | J6d |
| T4 | "Você voltou para Casa"; "Você jogou de novo" em `replay` | `helpers`, `boss`, `lesson-fixtures`, `xp-frozen` | J6 base |
| T5 | "Voltar para casa"; varredura: nenhuma tela com "Voltar ao Mapa/mapa" | `boss`, `map`, `smoke` | J6 base |
| T6 | Fim natural sem "Agora, fora da tela"; a tela de volta tem o cartão | `lesson`, `boss` | J6 base (hoje falha: C-2) |
| T7 | Tocar na Região (plano) ou em "Entrar" (planeta) mostra a rua; URL `/learn`; nenhuma ida a `/day/*` | `map.spec.ts`, novo `planet.spec.ts` | J6 base; J12a |
| T8 | Com Abertura `biblia` e `judaica` no fixture, o DOM da rua, do Mapa, de Hoje e da Formatura não tem `reference`, livro, `figure` nem `retelling` | testes de `region/` | J6 base |
| T9 | Portas = Dias das fases; no máximo uma seta; nenhum dígito fora de `data-remaining` (propriedade) | teste de `region-view` | J6 base |
| T10 | Frase do ciclo com zero fatos; some com um `day_started`; IndexedDB igual; sem "Sua jornada" | `map.spec.ts`, componente | J6 base |
| T11 | Manifesto parcial: sem Formatura; completo: Formatura com três botões de mesmo peso | componente | J6 base |
| T16 | Minimapa: DOM igual com 0 e N fatos; ausente no plano e na lista | `planet.spec.ts` | J12a |
| — | Modo calmo e `reducedMotion`: rua com seta parada, zero `requestAnimationFrame` | teste de `region-view` | J6 base |

Os testes T12 a T15 e T17 são de conteúdo e build. Ficam com a sessão de regras.

---

## 6. Árvore com as Sefirot (F-03a, Revisão 3.2.3)

A decisão do fundador: as dez Sefirot, sem Da'at, em três pilares e com os 22 caminhos.
- **Na Minha Árvore** elas aparecem de forma explícita.
- **No Mapa** aparecem só as esferas.
- A **Estrutura é fixa**: inteira desde o primeiro uso e igual para todo Perfil adulto. **Nunca acende, apaga ou brilha mais com o progresso.** Não se ganha, não se completa e não é "sua".

### 6.1 Achados no código (bloqueiam o merge de J6 com a Estrutura)

| # | Onde | O que está errado | O que tem de ser |
|---|---|---|---|
| **C-11** | `world/art/sefirot.tsx` (`game`, `teaching`), `tree/sefirot-near.tsx` | O cartão tem duas partes indevidas. "No jogo" liga cada Sefirá a uma área do jogo. "Ensinamento" traz um dito de Pirkei Avot, com nome de sábio e referência com algarismo | **Tirar os dois.** O cartão mostra só o nome, a transliteração e o sentido |
| **C-12** | `world/art/tree-real.tsx` (`LIMB_TARGETS`) e o texto do cartão | Cada Eixo mira uma Sefirá lateral e cresce até ela. O texto diz "os seus galhos crescem em direção a elas" | Galhos **em volta**, sem mirar nenhuma esfera; nenhuma ponta de Galho sobre uma esfera, com 0 a 6 Eixos. O texto diz "crescem em volta" |
| **C-13** | `tree/tree-screen.tsx` | O cartão da Sefirá é um `<li>` dentro de "O que tem na sua árvore". A lista fica com seis itens e o E2E quebra | Uma **seção própria depois** da lista; a lista volta a ter cinco itens |
| **C-14** | `entry/entry-world.tsx`, `start/onboarding.tsx`, `world/sky-islands.tsx` | `TreeReal` desenha as Sefirot por padrão: aparecem na entrada, no onboarding e no céu | O padrão de `TreeReal` passa a ser **sem** Estrutura. Só `/tree` e a casa do Mapa pedem a Estrutura |
| **C-15** | `world/art/sefirot.tsx` (`SefirotLayer`), `planet/planet-layer.tsx` | O Mapa desenha os 22 caminhos | No Mapa, **só as dez esferas** |
| C-10 | `world/art/sefirot.tsx` | Nomes, sentidos e caminhos estão escritos no código | Passam a vir do pack (`content/jewish/sefirot/estrutura.yaml`). Bloqueia publicar, não o preview |
| C-17 | `world/art/sefirot.tsx` | Os caminhos seguem a disposição de Kircher, a do diagrama "hermético" | A disposição será decidida pelo Revisor judeu (E-82). Não finalize a arte antes disso |

### 6.2 Na tela Minha Árvore (RF-70)

1. **Desenho.** As dez esferas e os 22 caminhos ficam sobre a Árvore. Ao lado de cada esfera vão o nome em português e a transliteração: "Bondade · Chesed". **Proibido:** escrita hebraica, Nome divino, letra hebraica nos caminhos e número.
2. **Chegar perto.** Apontar, focar ou tocar realça a esfera e abre o cartão. O cartão tem só o nome, a transliteração e o sentido, em uma ou duas frases. A esfera escolhida vive só na memória da tela. Tocar não faz requisição, não gera evento e não grava no IndexedDB.
3. **Seção acessível**, depois de "O que tem na sua árvore". Ela tem:
   - o título "Na tradição judaica: as dez Sefirot";
   - o cabeçalho de fonte judaica, gerado pelo sistema;
   - a lista das dez, sem ordinal nem algarismo: Keter, Chochmah, Binah, Chesed, Gevurah, Tiferet, Netzach, Hod, Yesod, Malchut.
4. **Sem botão de esconder.** Com `frame_off`, a Estrutura continua, porque é conteúdo.
5. A lista "O que tem na sua árvore" continua com cinco itens: Água, Raízes, Galhos, Folhas, Jardim.

### 6.3 No Mapa (RF-70 item 5)

Na casa, na base plana e na camada do planeta, aparecem **só as dez esferas**, na mesma disposição. Elas ficam sem caminhos, sem texto e sem toque próprio, com `aria-hidden`. A lista do Mapa não mostra nada da Estrutura. As esferas não podem virar uma "coroa" acima da casa (E-86).

### 6.4 Em nenhum outro lugar

A Estrutura não aparece em:
- entrada, onboarding e céu de ilhas;
- Hoje, Região, Dia e Formatura;
- Caderno, Eu e tela de volta;
- visão do Responsável;
- Perfil de menor (nunca, com ou sem chaves).

### 6.5 Contrato do componente

- **Pasta:** `apps/web/lib/screens/sefirot-tree/**`. É a única pasta de tela isenta do lint de nomes de Sefirá (RN-94).
- **Props:** só a Estrutura vinda do pack, o modo (`"tree"` ou `"spheres"`) e um prefixo de id. **Nenhuma** prop vem de `TreeState`, `MapState` nem `lib/local/**`.
- **Imports proibidos:** `@evolum/learning`, `@evolum/economy`, `lib/local/**`, sessão e Guia. `tree-real.tsx` não importa `sefirot-tree/**`.
- **Quem importa:** só `tree/**`, `map/**` e `planet/**`.
- **Flag `sefirot_tree`:** com a flag desligada, não há Estrutura, seção, cartão nem esferas. Ela fica desligada até a assinatura `jewish` (F-S1).
- **Modo calmo:** realce sem transição e zero `requestAnimationFrame`. A pílula de ajuda fica sempre por cima, com e sem cartão aberto.

### 6.6 Testes de tela da F-03a

| # | O quê | Etapa |
|---|---|---|
| T18 | Com 1.000 sequências de fatos, o `outerHTML` de `[data-layer="sefirot-tree"]` na Árvore e o das esferas no Mapa é idêntico ao de zero fatos | J6 base |
| T19 | Modo `"spheres"`: dez esferas, zero `<text>`, zero caminhos; nenhum nome de Sefirá no DOM do Mapa; sem `role` nem `tabindex` | J6 base; J12a |
| T20 | `/tree` e `/learn` sem dígito, sem U+0590–U+05FF e sem Nome divino | J6 base |
| T22 | Flag desligada: nada da Estrutura (componente) | J6 base |
| T24 | Tocar nas dez esferas não faz requisição, não gera evento e deixa o IndexedDB igual | J6 base |
| T25, T32 | Fronteiras e "só na Árvore e no Mapa"; entrada, onboarding e céu sem esferas | J6 base |
| T28 | Lista com cinco itens; a seção vem depois, com dez itens | J6 base |
| T29, T30 | Modo calmo; pílula de ajuda visível | J6 base |
| T33 | Checklist de arte: galhos em volta | J6 base (PR) |

O que ainda é do fundador na F-03a, com o padrão de cada item:

| Item | Padrão |
|---|---|
| F-S1 | Nada aparece antes da assinatura `jewish` |
| F-S2 | Menor não vê |
| F-S3 | Cartão só com nome e sentido |
| F-S4 | Galhos em volta |
| F-S5 | Sem botão de esconder |

---

## 7. O que já mudou no backend (para a tela consumir)

**Manifesto.** `paths[code].segments[]` ganhou três campos:
- `place` (lugar, opcional);
- `arc` (arco);
- `destination` (destino do Trecho, opcional).

`title` continua, igual a `place ?? arc`, para não quebrar nada. O cabeçalho da fase deve passar a usar `place` e `arc`. O `PACK_FORMAT` continua 2.

**Renovar a Mente.**

| Trecho | Lugar | Arco | Destino |
|---|---|---|---|
| 1 | "A feira" | "Olhar com atenção" | "Conferir se uma oferta vale a pena" |
| 2 | — | "Escolher como agir" | — |
| 3 | — | "Cuidar na prática" | — |

O destino da Região é "Cuidar do dinheiro e da cabeça com calma". Todos esses textos estão em rascunho até a assinatura de `plain_language`.

**Outras Trilhas.** Elas ganharam lugar e arco: A praça das perguntas, A feira, As pedrinhas, A rua da vila. "Antes de clicar" ficou só com o arco "Conferir as mensagens".

**`content:check`** agora recusa três coisas:
- **RN-177:** Trecho sem arco, lugar com mais de 4 palavras ou arco com mais de 5;
- **RN-161:** destino com mais de 10 palavras, ou com "ser", "vencer" ou "dominar";
- **RN-178:** em título de Região, Trecho, Dia, destino ou Tesouro, qualquer um destes:
  - nome ou abreviação de livro com capítulo;
  - referência `n:n`;
  - termo de tradição (Torá, Talmud, Avot…);
  - nome de figura de fé;
  - texto começando com "Casa da/de/do".

**Pendências da sessão de regras, sem tela:**
- **Lints de Choni e de Lv 19:35-36 (RN-180, RN-181):** dependem do schema da Abertura (RF-59).
- **`content/ui/entrada.yaml`:** depende de J6d e de DF-9.
- **Flag de Encontros no `fase0`:** é J13.

---

## 8. O que ainda é do fundador

| Decisão | O quê | Padrão enquanto não decide |
|---|---|---|
| DF-9 | Entrada nova | J6d não entra em `master` |
| F-P1 | Encontros no `fase0` | Desligados |
| F-P2 | Minimapa | Só atalho, sem estado |
| F-P3 | "Bairro que se acende" | Nada muda no Mapa |
| F-P4 | Lugar dos Trechos 2 e 3 | Só o arco |
| F-P6 | Cartão da Missão no Fim natural | Só na tela de volta |
| C-3 | Região abre ao parar no marco | Só com toque em "Entrar" |
