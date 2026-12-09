# Parecer (f): Arquiteto de sistemas. Síntese integrada da rodada "mundo de ideias e Aberturas"

> **Papel:** arquiteto de sistemas (f), responsável pela síntese integrada do conselho Evolum.
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`, etapa 2.
> **Pergunta respondida:** como o Evolum incorpora as vontades do fundador de 08/12/2026 (Aberturas de fonte religiosa antes da tarefa; o projeto como um "mundo de ideias" com casa, mundos e viajante; ajuda discreta; planeta interativo) e os pedidos feitos durante a rodada (céu 3D, avatar com roupa, sábio falando em balão de nuvem, pontos, objetivo, fases e "quanto falta") sem quebrar o que é inviolável. O que vira invariante, que conflitos decido, o que entra no teste familiar e na fase 0, o que fica para a fase 2 e o que só o fundador decide.
> **Relação com as versões anteriores:** esta síntese **não substitui** a v2 (`projects/conselho/f-arquiteto-sistemas.md`, 29/11) nem a v3 (`rodadas/2026-12-06-jogo-trilhas-criancas/f-arquiteto-sistemas.md`, 06/12). Elas valem onde esta não diz outra coisa. Esta trata só do que muda com as decisões de 08/12.
> **Fontes lidas:**
> - Desta rodada, na íntegra: `00-pergunta-e-decisoes.md` (incluindo "Pedidos novos do fundador durante a rodada", itens 5 a 8), `d1-cabalista.md`, `d2-cristao.md`, `t-sabio-tora-talmud.md`, `hb-aberturas.md`, `r-psicologo.md`, `c-ux-ui.md`, `a-produto.md`.
> - Rodada de 06/12: `f-arquiteto-sistemas.md` (§0, §3.8, §3.9, §4.3) e `m-guru-verificacao.md` (por busca).
> - `AGENTS.md` (invariantes Nível 0, §11 "O que não construir"); `docs/foundation/constitution.md`, `decisoes-do-fundador.md` (inteiros).
> - `n-especificacao-implementacao.md` (Revisão 3.1) por `grep -n` e trechos: glossário (Aquecimento, Árvore, Bloco opcional, Jardim, Mapa, Região, Parada, Trecho, Guia, Moldura, Protagonista), I41, RF-42 (com CA1 a CA9), RF-43, RN-11, RN-13, RN-139, RN-140, RN-142, RN-145, §9.1, FJ-06, FJ-08, FJ-20, FJ-24, FJ-28; `m-guru-verificacao.md` X3.
> - **Não disponíveis neste contêiner:** `projects/log/` (inclusive `TodaAConversa.txt`) e o protótipo do Claude Design (canvas não aberto; uso a descrição do briefing e o que c leu do código do protótipo). `docs/foundation/manifesto.md` e `declaracao-de-fe.md` existem, mas usei só o que os pareceres citam deles.
> - **Aviso sobre os itens 5 a 8:** chegaram depois que os sete pareceres da etapa 1 foram escritos. Nenhum conselheiro os tratou. Aplico as posições deles por analogia e marco **[H]** onde falta uma voz nova (§7).
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[D]** minha decisão; **[H]** hipótese a validar; **[V]** conferir na fonte, com jurídico ou com especialista; **[F]** só o fundador decide; **[D2]** nasce de recomendação do teólogo cristão (d2).

---

## 0. Resumo executivo

1. **O conselho converge quase todo.** Sete pareceres independentes chegam às mesmas regras: a Abertura é **porta, não isca** (não medida, pulável sem rastro, sem personagem do jogo na fé, nunca escrita por IA); a **Cabalá fica fora das Aberturas** (seis de seis que opinaram; d1 decide a tradição); menor sem as duas chaves recebe uma história **que não é texto religioso com a fonte apagada**; o céu de mundos só é "uma metáfora só" se a casa for a Árvore real e o mundo visto de longe não mostrar progresso; o botão de ajuda pode perder o vermelho e o topo, **nunca a palavra**. Isso vira **8 invariantes novos (I49 a I56), 4 reescritos (I5, I6, I10, I43) e 2 condicionais (I57 avatar, I58 destino e fases)** (§2).
2. **A Abertura cabe sem tela nova e sem novo Bloco.** Ela ocupa a **primeira tela que a Lição já tem** (a frase "para que serve isso", RF-10), com um botão só. Regra "**uma fonte de fé por Dia**" (hb): quando o Dia já tem História ou Prática de fé, a Abertura sai do mesmo texto. Assim X3 continua de pé e a fase 0 ganha Aberturas quase sem custo de revisão: Dia 1 (Rm 12:1-2, que já está no Dia), Dia 2 (gancho de José, que já é a História) e Dia 8 (história não religiosa, porque é Dia de Guardião).
3. **Fonte religiosa só onde há encaixe honesto, não "antes de toda tarefa" por decreto.** Todo Dia tem Abertura; nem toda Abertura é de fonte religiosa (d2, t, r, hb). Bíblia na fatia; Mishná e Talmud só depois do Revisor judeu nomeado e do §11 item 7 mudado **[F]**; Cabalá não, nem com mudança de I6, que eu reescrevo para **fechar a brecha** (exceção de pasta e termos cabalísticos sem nome de Sefirá).
4. **O mundo de ideias é uma pele nova do mesmo Mapa.** Céu = Mapa (RF-42); casa = Árvore e Jardim desenhados de `TreeState`; cada mundo = uma Região de `projectMap`; o pequeno planeta é a vista **de dentro** de um mundo, com as Paradas em volta. Nenhum dado novo, nenhum estado novo, mesmo teste de I38. O céu "3D" é possível em CSS (perspectiva), sem biblioteca e sem WebGL.
5. **Os pedidos de 20:48 se dividem em dois grupos.** Cabem nos invariantes com regras: céu 3D de CSS, avatar com roupa **toda grátis e disponível desde o início**, e Guia falando o **gancho não religioso** em balão (a fonte de fé fica em cartão sem personagem). **Revertem decisão anterior:** "quanto falta" e fases com número (I5, RF-42 CA3, RN-139 "Região sem concluída") e, na opção B, pontos (I48). Recomendo a **opção A** (destino, fases e "faltam N paradas" dentro do mundo, sem pontos) **[F]**.
6. **O arco na tela é "da pergunta à descoberta".** "Da escuridão à luz" fica como nome interno (FJ-06). A lamparina está acesa desde o primeiro uso e **não cresce**; o que cresce é o caminho iluminado, que é a própria projeção das Paradas feitas. Isso resolve ao mesmo tempo r, d2 e o pedido de "ver onde estou e quanto falta" sem medidor novo.
7. **Deriva de escopo é o risco número um** (a). Em 48 horas entraram doze ideias e nenhum adulto do público real usou o app. Proponho **congelamento com "uma entra, uma sai"** até a primeira Lição usada por adulto do público real **[F]**, e digo o que sai para caber o que o fundador pediu hoje (§6.4).

### 0.1 O que mudou em relação à v3 (06/12)

| Tema | v3 / Revisão 3.1 | Esta síntese |
|---|---|---|
| Começo do Dia | Lição abre com "para que serve" (RF-10) | Essa tela vira a **Abertura**: gancho + fonte nomeada quando houver + ponte; uma fonte de fé por Dia |
| Mapa | "A Árvore vista de longe e o terreno" | "A casa (Árvore e Jardim) vista de longe e os mundos em volta"; planeta só dentro de um mundo |
| Protagonista | Viajante com arco "da escuridão à luz" | Na tela, "da pergunta à descoberta"; lamparina acesa e fixa; o caminho se ilumina |
| Ajuda | Botão vermelho "Preciso de ajuda agora" | Pílula com a palavra "Ajuda"; I10 ganha rótulo, posição fixa e teste de cobertura |
| Cabala | I6 testado por nomes de Sefirot, exceção `content/jewish/**` | I6 cobre conceitos cabalísticos, Aberturas, céu de mundos e Perfil de menor; exceção só para `content/jewish/sefirot/**` |
| Números no Mapa | Nenhum (I5, RF-42 CA3) | **[F]** opção A: "faltam N paradas" dentro do mundo; nunca no céu nem na Árvore |
| XP | Congelado, sem leitor (I48) | Mantido na opção A; reaberto só na opção B, com ADR |
| Cosméticos | §11 item 2: nada desbloqueável | **[F]** aparência do viajante toda grátis e aberta (I57) |

---

## 1. Visão integrada: o mundo de ideias como um só sistema

### 1.1 Modelo

```
                   (céu de fundo, sem nome "céu")
        mundo ○                          ○ mundo
              \                        /
               \      ┌─────────┐     /          ← só ligações casa–mundo (estrela)
                ─────│  CASA   │────
                     │ Árvore  │                  ← desenhada de TreeState (projectTree)
                     │ Jardim  │                  ← TreeState.garden (adulto; menor só RN-130)
                ─────└─────────┘
               /           \
        mundo ○             ○ mundo               ← cada mundo = Região de projectMap
                                                     (só com pack publicado para a Faixa)
  Dentro de um mundo:
     pequeno planeta, Paradas em volta, viajante com lamparina,
     Trechos (fases) e Guardião no fim de cada Trecho
     "Voltar para casa" sempre visível
  Dentro de uma Parada = um Dia:
     [Abertura = 1ª tela da Lição] → Núcleo → Missão (fora da tela) → ≤1 Bloco opcional
```

**Viagem e volta.** O viajante sai da casa, visita um mundo, faz uma Parada e volta para casa. A volta não é tela de prestação de contas: é a Árvore, que mostra o que cresceu, e o convite à **Missão fora da tela** (adulto) ou a contar a alguém o que descobriu (menor) (d2-M2, constituição item 16). Nenhum mundo é lugar de ficar (d2: platonismo; o mundo de ideias é visita, a vida é morada).

### 1.2 Ligação com a projeção pura (I38)

Nada do mundo de ideias cria estado. Tudo é função pura dos mesmos fatos:

| Elemento na tela | De onde vem | Estado próprio? |
|---|---|---|
| Casa | `projectTree` (mesma leitura de `/tree`, IJ-10) | Não |
| Jardim na casa | `TreeState.garden` | Não; não acende com Paradas (RF-42 CA8) |
| Mundo no céu | Região de `projectMap` | Não; visto de longe só "normal" ou "Sugerido" (RN-26) |
| Parada acesa | `day_done` (RF-43) | Não |
| Caminho iluminado no planeta | Paradas feitas em `projectMap` | Não; é a mesma informação desenhada como luz |
| Lamparina do viajante | Constante | Não; acesa desde o primeiro uso, nunca muda (I56) |
| Aparência do viajante (se F-M9) | Preferência local do Perfil | Preferência, não progresso; nunca lida por `projectMap` |
| "Faltam N paradas" (se F-M11 = A) | Contagem derivada de `projectMap` | Não; nenhum campo novo |
| Pontos (se F-M11 = B) | Ledger existente, só `lesson_completed` | Reabre I48; exige ADR |
| Abertura | Pack do Dia, no player | Não; nada gravado (I49) |

**Regra de dependência que se mantém:** a tela do Mapa não importa `lib/local/**` (§8.5 regra 13) e não recebe fé. A Abertura mora no pack do Dia e é desenhada pelo player, nunca pelo Mapa (c item 13). Por isso a ideia de hb de pôr Avot 4:1 "abrindo o céu inteiro" não vai para o Mapa (§3.10).

---

## 2. Convergências que viram invariantes

Numeração provisória; n numera e escreve o texto final. Nível 0 bloqueia o build; Nível 1 é checklist de PR ou editorial.

### 2.1 Tabela de convergências

| Tema | Pareceres que convergem | Vira |
|---|---|---|
| Abertura não medida, pulável sem rastro, nada sai do aparelho | a, c, d1 (AB-06), d2 (A1, A3), t (§3.3), hb (§1.4), r | I49 |
| Uma fonte por Abertura, rótulo pela tradição gerado pelo sistema, sem IA, Texto recontado | d1 (AB-01, AB-09), d2 (A5, A6, A12), t (§2.2, §4.3), hb (§1.1) | I50 |
| Fonte judaica sem complemento cristão | d1 (AB-04), d2 (A8), t (§4.3), hb (§1.3) | I50 |
| Cabalá fora das Aberturas e de todo menor | d1, d2, t, hb, r, a | I6 reescrito, I51 |
| Sem Abertura de fé em Dia sensível, de Guardião, no check-in, na ajuda | r (§2.3), d2 (A10), hb (§2), c (item 15), a | I52 |
| Menor sem chaves: história real, nunca fonte apagada | d1 (§3.4), d2 (A11), t (§7), hb (§1.5), r (§2.4) | I53 |
| Nenhum personagem na Abertura de fé; nenhum sábio judeu como personagem | d1, d2 (A7), t (§4.4), hb (§1.3), a (J7) | I43 reescrito, I54 |
| Céu = Mapa, casa = Árvore real, mundo de longe sem progresso, estrela, ≠ 10, sem mundo vazio | c (§2), d1 (CM-01 a CM-07), a (Won't 4), d2 (M3) | I55, I5 reescrito |
| Lamparina acesa desde o início, não cresce, não é estado; sem "escuridão" na tela de menor | d2 (M1), r (§1.3), c (item 27) | I56 |
| Ajuda com palavra, mesmo lugar, nunca ícone só | c (item 23), r (§3.3), d2 (§3.5), a (§7) | I10 reescrito |
| Nada do final de *O Pequeno Príncipe*; escuridão sem rosto social | d2 (M5, M6), c (item 27), r | Nível 1 (guia de arte) |

### 2.2 Invariantes novos

| Código | Texto proposto | Nível | Teste |
|---|---|---|---|
| **I49 · Abertura é porta, não isca** | Cada Dia tem no máximo uma Abertura (`opening`), desenhada pelo player na primeira tela da Lição, sem tela própria a atravessar e com um único botão para a Lição. Abrir, ouvir, pular, ler o contexto ou sair não gera requisição, evento, registro local, Item, XP, fato da Árvore nem do Mapa. Nenhum Item, dica, Microlição, Tesouro ou Descoberta cita ou pergunta sobre a Abertura. A Abertura é igual com a Moldura ligada ou desligada (RF-56) e venha a pessoa de Hoje, do Mapa, da lista ou de um link; não reaparece na retomada nem em Praticar. Nenhum teste A/B, contador ou taxa de pulo de Abertura. Tamanho máximo no schema **[H: ≤ 90 palavras no total; números finais de linguagem simples]**. | 0 | J6/J11: schema; E2E de rede no molde de I11; teste de componente com `frame_off`; teste de que nenhum slot referencia `opening` |
| **I50 · Fonte nomeada, uma por Abertura, uma de fé por Dia** | Toda Abertura declara `tradition ∈ {biblia, judaica, evolum, ciencia, filosofia}` e, se `biblia` ou `judaica`, `reference` estruturada e `context_note` assinado. O cabeçalho de fonte é gerado pelo sistema a partir de `tradition` e `reference` (molde de I23), nunca digitado. Texto bíblico em Texto recontado (RN-53); fonte judaica em tradução própria assinada, com "(tradução livre)", nome do sábio e "(trecho)" quando cortada. Quando o Dia tem Bloco de fé, a Abertura de fé usa **a mesma fonte** do Bloco; nenhum Dia tem dois textos de fé diferentes. Abertura `judaica`: assinatura `jewish`; nenhum texto do Novo Testamento nem termo de RN-89 na Abertura nem no Bloco do mesmo Dia. Nenhum texto de Abertura redigido por IA (I15). | 0 no schema e no lint; 1 na fidelidade | J11: `content:check` (campos, assinatura, uma fonte por Dia, RN-89 com escopo estendido); checklist "o texto, no seu contexto, diz isso?" (d2 A4, hb R1/R2) |
| **I51 · Cabala nunca em Perfil de menor** | Com Perfil de menor ativo, com ou sem as duas chaves de RN-130, o Mapa das Sefirot, a página "De onde vem a imagem da árvore" e os Blocos da tradição judaica de Cabala não renderizam, e nenhuma Abertura cabalística existe em parte alguma (ver I6). | 0 | J8: E2E com menor e chaves verdadeiras |
| **I52 · Onde não há Abertura de fé** | `content:check` recusa Abertura `biblia` ou `judaica` em Dia com `topic` `perdao`, `emocao`, `relacao`, `luto`; com `sensitive_flags` ou `content_warning`; com `boss_frame`. Nesses Dias a Abertura, se houver, é `evolum`, `ciencia` ou `filosofia`. Ordem fixa: check-in e Portão de segurança antes de qualquer Abertura; no Dia com Aquecimento, a Abertura vem depois dos itens medidos e não antecipa resposta. Nenhuma Abertura na ajuda, no Cuidado, no check-in nem no Protocolo P. | 0 | J11: fixture por regra; teste de ordem no player |
| **I53 · Abertura para menor** | Sem as duas chaves de RN-130, a Abertura de Trilha com Faixa de menor só aceita `tradition ∈ {evolum, ciencia, filosofia}`, com assinatura `plain_language` e `child_specialist`. A "história para começar" nunca é um texto religioso com a fonte apagada (Nível 1: pergunta do revisor "um pai sem religião reconheceria aqui uma lição de catequese?"). Com as duas chaves, só textos do conjunto aprovado pelo educador cristão de crianças (FJ-08) e, se judaicos, por `jewish`. | 0 no schema; 1 na origem | J11: `content:check` com fixture; checklist editorial |
| **I54 · Nenhum sábio judeu nem figura bíblica como personagem** | Hillel, Ben Zomá, Rabi Akiva ou qualquer sábio judeu, e qualquer figura bíblica, nunca aparecem como Guia, avatar, mascote, balão de fala ou fala `imagined`. Amplia §11 item 26. | 0 no lint | J7: lint de `guide_lines` e `speech_kind` com lista de nomes |
| **I55 · Mapa = casa e mundos, uma metáfora só** | Há um só Mapa (RF-42). A casa é desenhada do mesmo `TreeState` de `/tree`; tocar nela abre Minha Árvore. Cada mundo é uma Região de `projectMap` e só aparece se há pack publicado para a Faixa do Perfil (nada de "em breve", silhueta ou mundo tracejado). Visto do céu, um mundo tem só dois estados visuais: normal e "Sugerido"; não brilha, cresce nem muda por Paradas feitas. Topologia em estrela: cada mundo se liga só à casa. Número de mundos visíveis ≠ 10 em qualquer Faixa; nada de três colunas, eixo com pares espelhados ou faixas verticais por tipo de mundo; nada acima da casa como "coroa" ou "fonte" (RN-140, CM-01 a CM-04). O Mapa das Sefirot nunca se abre a partir do céu. "Voltar para casa" e "Ver como lista" sempre visíveis. Nenhum mundo tem nome de tradição religiosa ("mundo da Torá") nem os nomes proibidos de CM-05 e RN-141; nenhum texto da interface usa "céu" (d2-M7, D2-J3). | 0 onde há teste; 1 na arte | J6: teste de componente casa × `TreeState`; propriedade de I38 estendida ao céu; teste de estrutura (só arestas casa–mundo; contagem ≠ 10); teste de navegação (céu não leva a `sefirot_map`); lint de nomes; checklist de arte **[V `jewish`]** |
| **I56 · Lamparina dada, caminho iluminado** | A lamparina do viajante está acesa desde o primeiro uso, em todo Perfil, e nunca apaga, cresce, pisca por erro nem muda por ausência. O que muda com o aprendizado é o caminho iluminado dentro do mundo, que é desenho das Paradas feitas (I38), nunca estado novo. Falas do Protagonista e textos de Trilha com Faixa de menor não usam "escuridão", "escuro", "trevas", "perdido(a)", "sozinho(a)". | 0 | J6: teste de componente (lamparina igual com zero e com N fatos); J7: lint de `guide-terms.yaml` ampliado |

### 2.3 Invariantes reescritos

| Código | Texto atual (resumo) | Texto proposto | Por quê |
|---|---|---|---|
| **I5** | Nenhum número na Árvore nem no Mapa, fora da lista acessível | "Nenhum número na Árvore. No Mapa, nenhum número no céu nem na casa; **se F-M11 for decidida**, dentro de um mundo só a contagem de Paradas que faltam no Trecho e na Trilha (I58), nunca porcentagem, nunca 'X de Y' de mundos, nunca tempo ou dias." Sem a decisão, fica o texto atual. | Item 8 do fundador |
| **I6** | Sefirot só no Mapa das Sefirot e nos Blocos da tradição judaica | Texto de d1 §4.2: "As Sefirot **e os conceitos próprios da Cabala** (lista fechada `kabbalah_terms`) aparecem só no Mapa das Sefirot e nos Blocos da tradição judaica assinados por `jewish`. Nunca no progresso, na Árvore, **no Mapa e nos seus mundos, nas Aberturas, em Perfil de menor**, no servidor, em métricas, XP ou notificações." O lint vale por livro (`books.yaml`, lista `kabbalah`) e por termo, **sem exceção de pasta**: a isenção de RN-94 passa de `content/jewish/**` para `content/jewish/sefirot/**` e Blocos tipados como tradição judaica. | Fecha a brecha que d1 achou (§4.3): Abertura judaica gravada em `content/jewish/aberturas/` passaria no lint atual |
| **I10** | Sempre visível, sem login, offline, nunca se mexe | Acrescentar: "com **rótulo de texto visível** (no mínimo 'Ajuda') e nome acessível 'Preciso de ajuda agora'; **no mesmo lugar em toda tela**, inclusive dentro de um mundo, na Abertura, no Guardião e nas telas cheias; um toque, nunca dentro de menu; nada o cobre; alvo ≥ 48 × 48 px; contraste de texto ≥ 4,5:1 sobre qualquer fundo; sem animação, fora do contêiner animado. Ícone sem palavra não cumpre I10." | r §3.3, c item 23 |
| **I43** | Guia fora de ajuda, crise, Camada de fé etc. | Acrescentar: "**e fora de qualquer tela que contenha uma Abertura `biblia` ou `judaica`**. O balão do Guia só leva fala `imagined` rotulada e não religiosa." | Item 7 do fundador (§3.6) |

### 2.4 Invariantes condicionais (só se o fundador decidir)

| Código | Condição | Texto proposto | Nível |
|---|---|---|---|
| **I57 · Aparência do viajante** | F-M9 = sim | Toda opção de aparência (roupa, cor, chapéu, tom de pele, cabelo) está disponível desde o primeiro uso, igual para todos os Perfis, escolhida livremente e trocável a qualquer hora. Nenhuma opção é ganha, comprada, sorteada, anunciada como prêmio, nem ligada a desempenho, tempo, ausência ou fé. Fica só no aparelho, no Perfil. Nenhuma opção de "corpo ideal" (magreza, músculo). Nenhuma opção liga cor de pele ou traço étnico a escuridão (d2-M5). O seletor de Perfil não mostra o avatar ao lado de progresso de outro Perfil (I41). Nada de cachecol, cabelo dourado, rosa, raposa, baobá (c item 27). | 0 no schema (sem `unlock`, `cost`, `requires`, `reward`); 1 na arte |
| **I58 · Destino, fases e "quanto falta"** | F-M11 = A ou B | Fase = Trecho (RN-115), com nome de lugar, nunca de posto ou nível (§11 item 2). O destino de uma Trilha é percorrê-la; ao ficar a última Parada feita, a tela de "formatura da Trilha" convida para fora (Missão, contar a alguém) e não exige Missão, fé, Guardião vencido nem acerto. "Faltam N paradas" aparece só dentro de um mundo (cartão do Trecho e cartão do mundo), derivado de `projectMap`; nunca no céu, na casa, na Árvore, na tela Hoje nem em notificação; nunca conta dias, tempo ou Missões; nunca diminui por ausência (não diminui nunca, porque Parada feita não volta). Para Perfil 6–9, a contagem é desenhada (pedrinhas no caminho), sem algarismo **[H]**. | 0 (propriedade: mesma sequência de fatos → mesma contagem; contagem nunca aumenta) |

---

## 3. Conflitos entre conselheiros e minhas decisões

### 3.1 Abertura como tela obrigatória (hb, d2, a) × convite ao lado (r) × fundida na primeira tela (c)

**Posições.** hb e a: uma tela própria, ~40 s, "Continuar" e "Pular" do mesmo tamanho. d2: uma tela só com o botão da Lição visível, sem "Continuar" obrigatório (D2-A2). r: gancho para todos e a fonte num cartão "De onde vem esta ideia" aberto por toque; se for tela, preferência "Começar direto pela lição". c: a Abertura **é** a primeira tela da Lição (RF-10 "para que serve"), um botão só.

**[D] Adoto c, com o conteúdo de r e de hb.** A Abertura é a primeira tela da Lição: em cima, o **gancho** (frase ou pergunta para todos, crentes ou não); logo abaixo, quando houver, a **fonte nomeada** com o recontado curto e "Ler o contexto"; embaixo, a **ponte** para o Dia (a antiga frase "para que serve"); [Ouvir]; um botão, "Começar a lição".

Por quê:
- Não acrescenta tela: a meta de 2 minutos até o primeiro Item (RF-02 CA3) perde 10 a 15 s, não uma tela **[H, c mede]**.
- Cumpre D2-A2 à letra (não há portão a atravessar) e F-05 (a fé está visível, não escondida atrás de toque), o que o cartão fechado de r não cumpre.
- Atende r no essencial: o gancho é de todos, e não há "Pular" com peso moral, porque não há o que pular.

**O que se perde:** para quem tem trauma religioso, a fonte está na primeira tela de vários Dias, e não atrás de um toque. Mitigação: (1) fonte religiosa só onde há encaixe honesto e com alternância de formatos (§3.2), o que deixa vários Dias sem texto sagrado; (2) nenhuma Abertura de fé em Dia sensível (I52); (3) alarme de hospitalidade da fase 0 (H-A2 de a: um relato de "parece culto" reabre a posição em P9). A preferência "Começar direto pela lição" de r **não entra no MVP**: d2 não confirmou que ela não é a "opção de ocultar" proibida (§11 item 18), e ela cria um dado de fé no aparelho. Fica como pergunta para depois da fase 0 **[D2] [F]**.

A pergunta da Abertura (hb `question`, "Para pensar" do protótipo): **[D]** fica fora da tela, para não somar uma terceira leitura (c item 14). Se o editor a quiser, ela vai no Fim natural, sem campo e sem gravação. No Perfil de menor, nenhuma pergunta sobre a vida ou a família (I43, r).

### 3.2 "Antes de toda tarefa" × encaixe honesto e alternância

O fundador pediu "antes de tudo". d2 (A4), t (§2.1, Avot 2:13 e Shabat 30b), r (§2.3 item 7) e hb (R1, R2) convergem: forçar verso diário é o caminho mais curto para o versículo de enfeite e para o papel de parede. **[D] Todo Dia tem Abertura; a fonte religiosa entra só quando passa no teste da troca (hb R2) e no `context_note` (d2 A4).** Sem encaixe, a Abertura é história, caso real ou pergunta (`evolum`). Recomendo ao fundador aceitar isto como cumprimento do pedido, não como corte **[F: F-M2]**.

### 3.3 Abertura como Bloco opcional × X3 (um Bloco por Dia)

a: ou conta como o Bloco opcional do Dia, ou X3 é reaberto. hb: "uma fonte por Dia": a Abertura é o gancho do mesmo texto do Bloco. d2 (A1): é Bloco `estudo_fe` fora do Núcleo.

**[D] A Abertura não é Bloco opcional e X3 não é reaberto; X3 ganha uma frase.** Ela não acrescenta tela (§3.1) nem tempo relevante, e pela regra de hb não acrescenta texto de fé: "no máximo um Bloco opcional por Dia **e no máximo uma fonte de fé por Dia; a Abertura de fé usa a mesma fonte do Bloco de fé, quando houver**" (I50). O regime da Abertura é o da sua fonte (`estudo_fe` para Bíblia e tradição judaica; `techne` ou nenhum para história), como d2 pediu: nunca condição da Lição concluída, nunca exigida na versão de 3 minutos. X3 é nível 3 da hierarquia (m); peço a m que confirme a frase.

### 3.4 O nome "Abertura" × "telas de abertura" do Guardião

a, d2 e d1 apontam a colisão no glossário (Aquecimento, RF-44, RN-145). **[D] "Abertura" (`opening`) fica para a peça nova**, porque é a palavra do fundador e da rodada. As telas de história do Guardião passam a "**telas da moldura**" (`boss_frame.screens`). n corrige glossário, RF-44, RN-145 e o verbete Aquecimento. A "abertura com Rm 12:1-2" de §9.1 item 6 deixa de existir como tal: Rm 12:1-2 passa a ser a Abertura do Dia 1 (§5.1).

### 3.5 Céu como Mapa × planeta dentro do mundo

c mostrou que os dois protótipos se contradizem (`Planeta`: tudo num planeta; `Ceu`: um planeta por Trilha). **[D] Céu = Mapa; planeta = vista de dentro de um mundo**, com as Paradas em volta. A casa não tem Regiões; tem a Árvore e o Jardim. Profundidade de navegação igual a RF-42: Mapa → mundo → Parada → Dia, com a entrada no mundo como zoom de câmera na mesma tela (250 a 400 ms; corte no Modo calmo). Se o fundador preferir não mexer no glossário agora, a alternativa barata é o planeta único até o teste da moldura **[F: F-M6]**; minha recomendação é o céu, porque escala além de 5 Trilhas.

Abas: **Hoje · Mapa · Minha Árvore · Eu**. "Casa" nomeia só o centro do Mapa ("Sua casa"), nunca uma aba (c item 4). A casa é a Árvore, sem desenho de família (r §1.3 item 4: para a criança cuja casa não é segura).

**Céu 3D (pedido 5).** **[D]** Cabe em CSS (`perspective`, `rotateX`, `translateZ`): mundos em órbita inclinada em volta da casa, girada pelo dedo, com estas condições: (1) a órbita não pode ser um anel regular: raios e inclinações diferentes, espaçamento desigual (I55, CM-03); (2) sem rotação automática contínua; o céu parado é o padrão; (3) Modo calmo e `prefers-reduced-motion`: céu plano, sem giro (I28); (4) "Ver como lista" sempre; (5) arrastar tem alternativa de um toque (tocar no nome do mundo) (WCAG 2.5.7); (6) um laço de `requestAnimationFrame` que escreve `transform` direto, nunca `setState` por quadro, pausado com a aba escondida (c item 19); (7) orçamento: dentro dos ≤ 15 KB de JS da Moldura e INP ≤ 200 ms em Android de entrada **[H: medir em J12]**. **WebGL e qualquer biblioteca 3D, não** (§11 item 23); só por ADR depois do teste da moldura, e eu não recomendo.

**Andar no planeta.** **[D]** No teste familiar: tocar no nome de uma Parada leva o viajante até ela; setas pulam para a próxima Parada (c item 17, a e b). Segurar e arrastar com giro contínuo do planeta é brinquedo, não caminho; entra **atrás da Moldura** (desligável por RF-56) só se J6 e J12 fecharem no orçamento, e senão vai para a fase 2. Nunca na fase 0.

### 3.6 Abertura sem personagem (hb, t, d2, d1) × "sábio falando em balão de nuvem" (pedido 7)

hb (§1.3), t (§4.4), d2 (A7) e d1 (§3.1) pedem: nenhum personagem lê, comenta ou aparece na Abertura de fé. O fundador pediu, depois desses pareceres, que "ao invés de um texto para ler" um sábio fale num balão já aberto, "algo que chame a atenção".

**[D] As duas coisas cabem, separadas por tela e por fonte.**
1. **Na chegada a um mundo** (cartão do mundo, Moldura), o Guia do mundo (Pitágoras em Raciocínio, Sócrates em Perguntar) fala em balão de nuvem já aberto um gancho curto, `imagined`, rotulado, com [Ouvir]. É isso que "chama a atenção quando ela entra". Como é Moldura, desliga com RF-56.
2. **Na primeira tela da Lição:** se a Abertura do Dia é `evolum`, `ciencia` ou `filosofia`, o Guia pode dizê-la no balão. Se é `biblia` ou `judaica`, a tela não tem personagem: a fonte fala com voz de narrador, num cartão próprio (I43 reescrito). Nunca Pitágoras ou Sócrates apresentam um versículo (hb: misturaria o culto pitagórico do número com a Escritura).
3. Nenhum sábio judeu nem figura bíblica vira o "sábio do balão" (I54).
4. Mundo sem Guia (Renovar a Mente, adulto, narrador "vizinho sábio"): o balão é do narrador, sem rosto, ou não há balão **[H]**.

Acessibilidade do balão: texto no DOM, ≥ 16 px, contraste AA, sem digitação letra a letra, sem animação no Modo calmo. A forma de nuvem não pode lembrar "céu" no sentido de destino (d2-M7) **[H, D2: d2 não opinou sobre o balão]**.

**O que se perde:** quando a Abertura é de fé, o fundador não terá o sábio falando nela. Esta é a fronteira que cinco conselheiros pedem e que I43 (Nível 0) já impõe. **[F: F-M10]**

### 3.7 Ajuda com a palavra "Ajuda" (c, r, d2) × pedido de tirar o botão vermelho

**[D]** Padrão: **pílula com ícone e a palavra "Ajuda"**, fundo branco sólido, texto e ícone `#b42318` (6,57:1), 48 px, canto superior direito em toda tela, fora do contêiner animado; nome acessível "Preciso de ajuda agora"; na tela de entrada, o texto inteiro, para a pessoa aprender o sinal (c). Isso é a opção A de r e satisfaz o fundador (sem bloco vermelho no topo). A opção B de r (barra de baixo) é melhor para o polegar, mas disputa a barra das quatro abas; entra como comparação no teste de achar **[H]**. Ícone sem palavra (opção D) fica proibido por I10 reescrito. Vermelho e laranja continuam reservados à ajuda (RN-139 item 7). **[F: F-M12]** entre A, B e C.

### 3.8 Cabalá: dentro ou fora das Aberturas

Unanimidade de quem opinou (d1, d2, t, hb, r; a por custo). **[D] Recomendo a Alternativa A de d1: fora.** Constituição item 6 mantém o texto e ganha o acréscimo de d1 §4.1; I6 é reescrito para fechar a brecha (§2.3); regras AB-01 a AB-09 e CM-01 a CM-07 de d1 vão para n como RN novas. A Alternativa B de d1 (uma Abertura "de raiz cabalística", só adulto, só em Dia com `sefirot_link`, ética e não cosmologia, sob flag `sefirot_map`) fica registrada como **candidata da fase 2**, com as pré-condições de d1 §5 (Revisor judeu nomeado e resposta escrita sobre Sanhedrin 59a e Chagigah 2:1; teste com evangélicos; Mapa das Sefirot um ciclo no ar sem incidente). A Alternativa C (Cabalá regular em toda Abertura) está rejeitada. **[F: F-M3]**

Onde a vontade do fundador continua honrada: a ética chassídica (Reb Zusha, Simcha Bunim), que nasceu da mística mas fala de forma simples, entra como tradição judaica sob Veto, quando a porta judaica abrir (§3.9).

### 3.9 Mishná e Talmud nas Aberturas × §11 item 7 e F-10

t mostrou o bloqueio: "Outras vozes" judaicas estão fora da fatia (§11 item 7), e F-10 está aberta. a sugeriu Avot só no artefato `family`, em `draft`. **[D] Nenhuma fonte judaica rabínica é mostrada a ninguém, nem à família, sem assinatura `jewish`.** d1 e t são claros: conteúdo judaico sem revisão judaica é a apropriação que o processo existe para impedir; Avot 4:1 sem o judeu real no processo contradiz o próprio Ben Zomá (t §6.2). Consequência: Perguntar e Conviver usam, por enquanto, Aberturas bíblicas (Pv 18:13, Pv 18:17, Pv 15:1, Ec 4:9-10, Tg 1:19; hb §5) ou histórias. Quando o fundador mudar §11 item 7 e nomear o Revisor judeu, entram primeiro Avot 4:1, 1:14, 2:5 e 4:14 (t §9 item 3). **[F: F-M4]**

### 3.10 Avot 4:1 "abrindo o céu inteiro" (hb) × Mapa sem fé (c, RF-42)

**[D]** Não no Mapa: o Mapa não recebe conteúdo de fé (§1.2). A regra fundamental tem lugar melhor em "Sobre o Evolum" (Eu) e na tela de entrada, onde F-01 já pede texto assinado pelos revisores evangélico e judeu (RF-01 CA5). Só depois de `jewish`. **[F: F-M15]**

### 3.11 Arco "da pergunta à descoberta" (r) × "da escuridão à luz" (FJ-06, d2)

d2 aceita "escuridão à luz" com a lamparina acesa antes; r pede que "escuridão" e "perdido" não vão para a tela, sobretudo para menores. Há também uma contradição interna: RN-142 item 2 diz "a luz cresce com o que aprende", e d2-M1 diz "a lamparina não fica maior; o caminho fica mais claro".

**[D]** Na tela, **"da pergunta à descoberta"**. "Da escuridão à luz" fica como nome interno do arco em RN-142, para o editor. RN-142 item 2 é reescrito pela fórmula de d2: a lamparina é fixa; o caminho iluminado cresce, e é projeção (I56). O Protagonista pode **errar o caminho, voltar e perguntar**, nunca ficar perdido sozinho (r §1.3). **[F: F-M5]**, porque o arco é do fundador.

### 3.12 Viajante = Protagonista × avatar com roupa (pedido 6)

O briefing faz do Protagonista o viajante. O pedido 6 quer que "as pessoas" vistam o viajante. Os dois não cabem juntos: o Protagonista é uma pessoa fictícia com nome, idade e problema próprios (E-27, AJ-17: "é ela quem pergunta e decide"); vestir a Protagonista com a roupa que eu escolho a transforma em boneca, e eu deixo de ser quem viaja.

**[D] Recomendo separar:** o **viajante é a pessoa** (um corpo simples, que ela veste); o **Protagonista é a companheira de história** que aparece nos mundos com o problema dela. Isso tem duas vantagens: o arco "da pergunta à descoberta" fica com o Protagonista (personagem), e a pessoa nunca é desenhada como "quem estava no escuro" (r, d2). Custo: arte de avatar (J12) e as regras de I57. A alternativa é viajante = Protagonista, sem roupa escolhível. **[F: F-M9]**

Leitura de §11 item 2 ("Avatar, roupas, temas ou cosméticos desbloqueáveis"): leio "desbloqueáveis" como qualificando todos os termos; aparência toda aberta desde o início não é desbloqueio nem moeda (I33 intacto) nem recompensa (I3 intacto). Se n ler "Avatar" como proibido em si, a mudança é de §11 e exige decisão escrita **[V n] [F]**. Nenhum conselheiro opinou sobre aparência: r deve ver imagem corporal em 13–17, d2 e h devem ver tons de pele e roupa (religiosa ou não) **[H]**.

### 3.13 Pontos, objetivo, fases e "quanto falta" (pedido 8): opção A × opção B

O fundador disse: "quantos pontos ganho, qual o objetivo, cadê as fases, onde quero chegar e quanto falta". É uma necessidade real de orientação, e a v3 a subestimou: o Mapa sem número nenhum responde "onde estou" mas não "quanto falta". Separo o pedido em quatro coisas:

| Pedido | Já existe? | Custo para os invariantes |
|---|---|---|
| Objetivo / destino | Parcial: a Trilha tem fim, mas a tela não diz | Baixo, se o destino for "percorrer a Trilha" e a formatura convidar para fora (constituição 16) |
| Fases | Sim: Trechos com Guardião no fim (RN-115) | Nenhum: só dar nome de lugar e mostrar |
| Quanto falta | Não: I5, RF-42 CA3 e I41 proíbem número no Mapa | Médio: reverte I5 em parte e a regra "Região sem concluída" (RN-139) |
| Pontos | XP existe e está congelado (I48) | Alto: reabre I48 |

**Opção A** (proposta do assistente): destino (formatura da Trilha), fases (Trechos), Guardião no fim de cada fase, "faltam N paradas", sem pontos.
**Opção B:** A + pontos por Lição concluída, iguais para todos, nunca por acerto, nunca por fé.
Em nenhuma das duas: streak, ranking, vidas, perda, sorteio.

**[D] Recomendo A.** Razões:
1. Pontos iguais por Lição concluída são só "Paradas feitas × 10": não dão informação que o caminho iluminado e "faltam N" já não deem. O que acrescentam é o verbo "ganhar", que é justamente a motivação extrínseca que a v2, a v3 e d3 quiseram tirar da tela (*lishmá*, t §3.2; Avot 1:3).
2. I48 foi congelado em 06/12 com teste e regra de lint; reabri-lo três dias depois, antes de qualquer pessoa real usar o app, é decidir sem dado.
3. A opção A dá ao teste da moldura (RF-56) uma pergunta limpa: "jornada sóbria" × "jogo com destino e fases". Se o público real pedir pontos, B entra depois de P9 com dado.

**Se o fundador escolher B**, condições mínimas: ADR de descongelamento de I48; só o grant existente de `lesson_completed` (e de Dia de pausa, para cumprir I4), valor fixo; nunca por Revisão avulsa, Abertura, Bloco de fé, Missão, Guardião ou acerto; total do Perfil só em Eu, nunca no Mapa, na Árvore ou na tela Hoje; nenhum Perfil 6–12 vê o número (v3 §3.8); nunca "pontos de hoje" (`daily_xp` continua sem leitor); nunca gastável (I33); nenhum nível, faixa ou título (RN-11).

**O que A reverte, e eu assumo o custo:** I5 e RF-42 CA3 ("nenhum número no Mapa") ficam com a exceção de I58; RN-139 "a Região não tem estado concluída" passa a admitir a formatura da Trilha, derivada da projeção. O risco é o que a, d3 e r apontaram em 06/12: "falta" puxa pela lacuna, e uma Trilha "quase completa" vira anzol de completar. Mitigação: a contagem só aparece dentro do mundo, nunca no céu (ninguém vê "três mundos pela metade"); conta Paradas, nunca dias; formatura sem selo, sem brilho de prêmio, e com convite para fora; para 6–9, pedrinhas em vez de algarismo. Medir no teste da moldura (§7) **[H]**. **[F: F-M11]**

### 3.14 Três tipos de mundo ("Quem eu sou", "Quem eu me torno", "Como eu penso")

a: só rótulo editorial (no teste, "Quem eu me torno" estaria quase vazio). d1: correspondem às tríades sefiróticas na leitura chassídica; não podem ser desenhados como faixas nem declarados como correspondência (CM-03, CM-06). d2: "Quem eu sou" lido na Árvore que cresce faz a identidade vir do desempenho; prefere rótulos de prática.

**[D]** Os tipos são **metadado editorial** (`world_kind` no catálogo, para o currículo), não navegação, não agrupamento visual e não texto de tela no MVP. A casa não leva o rótulo "Quem eu sou"; se um dia levar, o texto aponta para o que é dado (Água, lamparina, lugar que espera), não para as Folhas (d2-M8) **[F: F-M16]**. Nenhum texto liga "Renovar a Mente" a "raciocinar bem" (d2 §3.4).

### 3.15 Pv 14:15 e Pv 22:3: trocar (r) × reenquadrar (d2, hb)

**[D]** Fora da fase 0 e nunca em Perfil de menor. Para adulto, mais tarde, só com a ponte anti-vergonha obrigatória (Pv 1:4; "golpe pega gente esperta também"; hb R5), nunca os dois em Dias vizinhos (d2). Para golpe, prefiro as cenas que hb achou: Js 9:3-15 (gibeonitas) e Gn 27:21-23 (Isaque, a voz e as mãos) **[V EVG, JUD]**. Lv 19:35-36: a ponte diz que a medida justa protege os dois lados, sem fazer o comprador suspeitar de todo vendedor (d2, hb).

### 3.16 Símbolo da lamparina × Trilha Perguntar

a notou: `perguntar.yaml` tem `symbol: lamparina`. **[D]** A lamparina fica com o viajante (é o centro da imagem do fundador e de I56); Perguntar troca de símbolo (c escolhe).

---

## 4. Módulos, dados e conexões (o que muda)

Nada muda no servidor. Nada novo sai do aparelho.

| Peça | Mudança | Onde |
|---|---|---|
| Schema de conteúdo | Slot `opening` no Dia: `kind`, `tradition`, `reference`, `context_note`, `hook`, `retelling`, `bridge`, `audio`, `signatures`; lint de tamanho; `world_kind` no catálogo de Trilhas; `boss_frame.screens` (renomeado) | `packages/content`, J6/J11 |
| `content:check` | I50, I52, I53; RN-89 estendida; lint `kabbalah` por livro e termo sem exceção de pasta (I6); lint de nomes de mundo (CM-05, RN-141); lint de prosperidade de d2 A9 e de termos de d1 AB-05 ("segredo", "desbloquear", "energia"…) | J11 |
| Player | Primeira tela da Lição desenha a Abertura; Guia/balão só sem fonte de fé; nada gravado | `apps/web/lib/screens/day`, J6 |
| Mapa | Céu com casa (`TreeState`) e mundos (`MapState`); planeta por mundo; zoom; lista; CSS 3D com fallback plano | `apps/web/lib/screens/map`, J6/J12 |
| `projectMap` | Nenhuma mudança de dados. Se F-M11: derivada `remainingStops(segment)` e `remainingStops(path)`, pura | `@evolum/economy` (`map.ts`), J6 |
| Perfil local | Se F-M9: `appearance` no banco `evolum-profile-{id}`, fora de `projectMap` | J8/J12 |
| Ajuda | Pílula com rótulo; teste de `elementFromPoint` em todas as telas | J6/J10 |
| Lint de falas | `guide-terms.yaml` ampliado (I56); nomes de sábios judeus e figuras bíblicas (I54) | J7 |

Regras de dependência novas para §8.5: o player importa o desenho do cartão de fonte de um componente que **não** importa componentes de Guia (molde da regra 12); o Mapa continua sem importar `lib/local/**` e sem receber `opening`.

---

## 5. Escopo: teste familiar, fase 0 e fase 2

### 5.1 Fase 0 (5 a 8 adultos do público real; manifesto `fase0` só com Renovar a Mente; Dias 1, 2 e 8 sem os Revisores `mental_health` e `finance`)

| Entra | Detalhe |
|---|---|
| Abertura do **Dia 1** | Rm 12:1-2 lido com 12:1 **[D2]**, que já está no Contexto da História do Dia 1 (§9.1 item 6): o texto muda de lugar, não se soma. A História de Abraão continua como Bloco opcional |
| Abertura do **Dia 2** | Gancho da História de José (Gn 41:35-36), mesma fonte do Bloco ("uma fonte por Dia"); só o conselho de José, não o desfecho (hb) |
| Abertura do **Dia 8** | Não religiosa (Dia de Guardião, I52): história ou caso de preço por quilo, depois do Aquecimento. Amós 8:5 pode ir para a História do Dia 8 por decisão editorial (hb, E-01) |
| Mapa casa + um mundo | Renovar a Mente; Raciocínio só quando passar no Degrau A |
| Abertura igual nas duas versões | "Jornada sóbria" e "jogo": a Abertura é conteúdo; a Moldura é a variável |
| Pílula "Ajuda" | Com o teste de achar (A × B) |
| Opção A do item 8, se decidida | "Faltam N paradas" dentro do mundo, na versão "jogo"; ausente na "sóbria" |
| Parceiro não confessional | Ao lado da igreja, para testar H-A2 (a) **[F: F-M14]** |

Fora da fase 0: avatar, céu 3D girável, andar arrastando, balão de Guia (Renovar a Mente não tem Guia), qualquer fonte judaica, Pv 14:15 e 22:3.

Custo de revisão: **duas** Aberturas de fé, ambas com texto já na fila do Revisor evangélico. Nada novo bloqueia além de F-10, que já bloqueava.

### 5.2 Teste familiar (bancada, artefato `family`)

| Entra | Detalhe |
|---|---|
| Céu = Mapa com os mundos que o Perfil vê (§9.5) | Só mundo com Dia escrito (I55) |
| Planeta dentro do mundo | Tocar no nome e setas; arrastar e girar só se J12 couber no orçamento, atrás da Moldura |
| Céu em CSS 3D | Se couber em J12; fallback plano obrigatório |
| Adultos da família | As mesmas Aberturas da fase 0 |
| Crianças | Só "história para começar" (I53), numa Trilha (Raciocínio · Primeiros passos, ~6 textos), se pronta e conferida por dois adultos até o corte de J11; senão, sem Abertura. **Nunca se adia o teste para esperar Abertura** (a) |
| Balão do Guia | Pitágoras na chegada ao mundo e nas Aberturas não religiosas de Raciocínio |
| Avatar, se F-M9 | Versão mínima (3 roupas, 3 chapéus, tons de pele), toda aberta; só se houver troca de escopo (§6.4) |
| Item 8, se decidido | Mesma regra da fase 0; para 6–9, pedrinhas sem algarismo |

### 5.3 Fase 2 (depois de P9)

Fontes judaicas (Avot, Talmud, Mussar, chassidismo) com Revisor judeu e §11 item 7 mudado; Alternativa B de d1, se o fundador quiser e as pré-condições forem cumpridas; Abertura em todas as Trilhas e Dias; Abertura de fé para menor com FJ-08; andar contínuo no planeta, se não entrou; os três tipos de mundo como navegação, quando cada tipo tiver duas Trilhas publicadas; preferência "Começar direto pela lição", se d2 confirmar; opção B do item 8, se o público real pedir; WebGL, só por ADR e não recomendado.

### 5.4 Efeito no plano J0 a J14 (a §3, com as minhas decisões)

| Etapa | Muda | O quê |
|---|---|---|
| J0 | Sim | Revisão 3.2 da spec: glossário (Abertura, Mapa, casa, mundo, "telas da moldura"), I49 a I56, I5/I6/I10/I43 reescritos, X3 com uma frase, RN-139 item 1, RN-142 item 2, AB e CM de d1 como RN |
| J3 | Não | Não reabrir |
| J6 | Sim, se decidido antes de começar | Céu + casa + mundo-planeta; Abertura na primeira tela; pílula de ajuda; `remainingStops` se F-M11 |
| J7 | Pouco | Lints de I54 e I56 |
| J8 | Pouco | I51; `appearance` local se F-M9 |
| J11 | Sim | Textos das Aberturas (2 de fé + 1 história adultos; até 6 histórias para criança) |
| J12 | Sim | Arte do céu e do planeta (CSS 3D), avatar se F-M9, balão; checklist CM-01 a CM-05 **[V `jewish`]**; distância de *O Pequeno Príncipe* **[V jurídico]** |
| J14 | Sim | Pré-registro com H-A1, H-A2, H-M1, H-M2 e as hipóteses de §7.2 |

---

## 6. Riscos, métricas e guarda de escopo

### 6.1 Riscos

| Risco | Gravidade | Mitigação |
|---|---|---|
| Deriva de escopo empurra a fase 0 para depois de D-5 (06/03/2027) | Alta | §6.4; D-2 estendido a toda Moldura nova (a) |
| Abertura põe a fé "na porta" e afasta quem não crê ("sermão antes da sopa", d2) | Alta | I49, I52, alternância (§3.2); H-A2 com alarme em um relato |
| Fila de revisão sem Revisores | Alta | Fase 0 com 2 textos já na fila; F-10 continua no caminho crítico |
| Textos do protótipo (IA) viram conteúdo | Alta | I50 (sem IA); checklist "reescrita por pessoa a partir da fonte" **[D2]** |
| Cabalá entra por brecha (pasta, termo, Alternativa B) | Média | I6 reescrito, I51, ADR e Veto para qualquer exceção |
| "Quanto falta" vira anzol de completar | Média | I58; só dentro do mundo; teste da moldura |
| Avatar vira investimento de identidade, comparação ou imagem corporal | Média | I57; sem comparação; r revisa **[H]** |
| Céu 3D trava aparelho fraco ou enjoa | Média | Fallback plano, Modo calmo, orçamento medido em J12 |
| Balão de Guia encosta na fé | Média | I43 reescrito; teste de renderização |
| Viés do observador na família | Alta | Leitor de fora; H-A2 só se decide com a fase 0 |
| Escuridão desenhada com rosto social; final de *O Pequeno Príncipe* | Média | Guia de arte (d2-M5, M6) **[V c, h, jurídico]** |

### 6.2 Métricas (observação humana, fora do app, sem nome)

Adoto as hipóteses e limiares de a §7 (H-A1 a H-A3, H-M1 a H-M3) e de c §6, com os alarmes: qualquer relato de "parece culto" na fase 0 reabre a posição da Abertura em P9; qualquer pessoa que procure cadeado devolve o desenho do mundo a c; quem não acha a ajuda em 5 s derruba a opção de botão testada. **Nunca** se mede no app se a Abertura foi aberta, lida ou pulada (I49).

### 6.3 Hipóteses novas dos pedidos 5 a 8 (sem voz da etapa 1) [H]

| # | Hipótese | Confirma | Derruba |
|---|---|---|---|
| H-P1 | "Faltam N paradas" orienta sem puxar pela falta | A pessoa diz onde está e para onde vai; ninguém pede "só mais uma" para "fechar" | Alguém faz Paradas seguidas sem Missão "para terminar", ou fala em "zerar" |
| H-P2 | O balão do Guia é lido mais que um cartão de texto | Reconta o gancho | Fecha o balão sem ler; criança acha que o Guia "manda" |
| H-P3 | O avatar aproxima sem virar coleção | Escolhe uma vez e segue | Pede roupa nova "por ter feito a Parada" |
| H-P4 | Céu 3D é entendido e não enjoa | Acha um mundo em ≤ 10 s; ninguém relata tontura | Gira sem achar; tontura |

### 6.4 Guarda de escopo: "uma entra, uma sai"

Adoto a proposta de a: congelamento até a primeira Lição usada por adulto do público real **[F: F-M13]**. Aplicada a hoje:

| Entra (pedido de 08/12) | Sai ou adia, com custo parecido |
|---|---|
| Céu = Mapa com casa e mundos | Nada: substitui o desenho de J6, que ainda não começou |
| Abertura na primeira tela | Nada: ocupa a tela de RF-10 |
| Pílula de ajuda | Nada |
| "Faltam N paradas" (A) | Nada relevante: função pura |
| Céu em CSS 3D | O andar contínuo (segurar e arrastar) no planeta vai para a fase 2 |
| Avatar com roupa | A Trilha Perguntar fica sob a regra de corte de 3 semanas sem prorrogação; ou o avatar espera P9 **[F]** |
| Balão do Guia | Usa o mesmo componente de fala do Guia (J7); custo baixo |
| Pontos (B) | Não recomendado; se entrar, sai o avatar |

---

## 7. Os pedidos 5 a 8: o que cabe nos invariantes e o que reverte decisão anterior

| Pedido | Cabe nos invariantes? | Reverte o quê | Minha posição | Quem precisa opinar **[H]** |
|---|---|---|---|---|
| 5 · Céu 3D | Sim, em CSS, com I55, I28, RNF-01, RNF-18 | Nada (WebGL reverteria §11 item 23) | **Sim**, CSS 3D com fallback plano | c (giro, orçamento), d1 (órbita × geometria) |
| 6 · Avatar com roupa | Sim, com I57; I33 e I3 intactos | Leitura de §11 item 2 **[V n]**; RN-142 se viajante = Protagonista | **Sim**, se viajante = pessoa; versão mínima | r (imagem corporal), d2 e h (pele, roupa), c |
| 7 · Sábio em balão | Sim para gancho não religioso | "Abertura sem personagem" **não** é revertida: só se aplica à fé | **Sim**, separado da fonte de fé | d2, t, hb (balão e nuvem); r (criança e autoridade do Guia) |
| 8A · Destino, fases, faltam N | Sim, com I58 | I5, RF-42 CA3, RN-139 "Região sem concluída"; I41 por analogia | **Recomendado** | a, r, d3 (completismo), p (contagem para 6–9) |
| 8B · Pontos | Só reabrindo I48 com ADR | I48, RN-11 (leitor), v3 §3.8 (crianças) | **Não recomendado agora** | g e m devem julgar *lishmá* × pontos; d2 (fé nunca pontua) |
| "Nada tem número" | — | Exceção controlada em I5 | Mantido no céu, na casa e na Árvore | — |
| I33 (moeda) | — | Nenhuma das propostas o toca, desde que pontos nunca se gastem | Intacto | — |

---

## 8. Decisões que só o fundador pode tomar [F]

| # | Decisão | Opções | Recomendação | O que bloqueia |
|---|---|---|---|---|
| **F-M1** | Forma da Abertura | (a) fundida na primeira tela da Lição, um botão; (b) tela própria com "Continuar" e "Pular" do mesmo tamanho | **(a)** | J6 (player) |
| **F-M2** | Frequência da fonte religiosa | (a) todo Dia tem Abertura; fonte religiosa só com encaixe honesto, alternando com história e pergunta; (b) fonte religiosa em todo Dia | **(a)** | J11 |
| **F-M3** | Cabalá nas Aberturas | A (fora; I6 reescrito para fechar a brecha); B (restrita, fase 2, com pré-condições de d1); C (regular, rejeitada) | **A**; B só na fase 2 | J0 (texto de I6 e da constituição item 6) |
| **F-M4** | Fonte judaica rabínica (Avot, Talmud) | (a) mudar §11 item 7 e tornar o Revisor judeu bloqueio dessas Aberturas; nada judaico sem `jewish`, nem na família; (b) só depois do piloto | **(a)** em princípio, sem mostrar nada antes da assinatura | F-10 `jewish` |
| **F-M5** | Arco na tela | "da pergunta à descoberta" (escuridão só interno) × "da escuridão à luz" | **"da pergunta à descoberta"** | J7 (lint), RN-142 |
| **F-M6** | Modelo do Mapa | céu = Mapa com casa e mundos, planeta dentro do mundo × planeta único até o teste da moldura | **céu = Mapa** | J6 (decidir antes de começar) |
| **F-M7** | Céu 3D | CSS 3D com fallback plano × WebGL por ADR × plano | **CSS 3D** | J12 |
| **F-M8** | Andar no planeta | tocar e setas agora; arrastar contínuo na fase 2 × tudo agora | **tocar e setas agora** | J6/J12 |
| **F-M9** | Viajante e avatar | (a) viajante = a pessoa, com aparência toda aberta (I57), Protagonista = companheira de história; (b) viajante = Protagonista, sem roupa escolhível | **(a)**, versão mínima, se houver troca de escopo | J8/J12; leitura de §11 item 2 |
| **F-M10** | Sábio em balão | Guia fala o gancho não religioso; fonte de fé em cartão sem personagem × Guia fala tudo (fere I43) | **primeira** | J6/J7 |
| **F-M11** | Pontos, objetivo, fases, quanto falta | **A**: destino (formatura da Trilha), fases (Trechos), Guardião no fim de cada fase, "faltam N paradas" dentro do mundo, sem pontos. **B**: A + pontos fixos por Lição concluída, reabrindo I48 com ADR e as condições de §3.13 | **A** | J6 (I5, I58); B exige ADR |
| **F-M12** | Botão de ajuda | A pílula "Ajuda" no topo (padrão) × B "Preciso de ajuda" na barra de baixo × C vermelho atual; D (ícone só) excluído | **A**, comparar com B no teste de achar | J6/J10 |
| **F-M13** | Congelamento de escopo | "uma entra, uma sai" até a primeira Lição de adulto real × sem guarda | **sim** | Tudo que é novo |
| **F-M14** | Parceiro não confessional na fase 0 | sim × só igreja | **sim** | Recrutamento da fase 0 |
| **F-M15** | Avot 4:1 como regra fundamental na entrada / "Sobre o Evolum" | sim, depois de `jewish` × não | **sim, depois de `jewish`** | F-10 |
| **F-M16** | Três tipos de mundo | só metadado editorial × rótulos na tela | **metadado** no MVP | Nada |
| **F-M17** | Acréscimo à constituição item 6 (texto de d1 §4.1) | assinar × não | **assinar** | J0 |
| F-10 | Nomear Revisor evangélico e Revisor judeu | — | Antes de escrever a terceira Abertura de fé | Publicação; toda fonte judaica |

A decisão de 08/12 ("Torá, Bíblia, Talmud, Cabalá") ainda não está assinada. As recomendações acima contrariam parte dela (Cabalá, Talmud agora, "toda tarefa"), e digo isso abertamente: o pedido é cumprido quase todo com Torá escrita, Profetas, Escritos e Evangelhos agora, e com Mishná e Talmud quando houver quem os revise.

---

## 9. A voz do D2 nesta rodada

O D2 deu o critério que organiza a síntese: **a Abertura é a Água da Lição, não a isca** (dada antes, igual para todos, sem depender de nada). Entram na especificação como **[D2]**: D2-A1 (Abertura de fé fora do Núcleo e nunca condição), A2 (não fica no caminho), A3 (nada sai do aparelho), A4 (texto honesto ou história, com `context_note`), A6 (rótulo pela tradição; Avot é Mishná), A7 (sem personagem), A8 (fonte judaica sem complemento cristão), A9 (sem prosperidade e sem culpa no lint), A10 (nenhuma Abertura de fé em Dia de Guardião, que adotei), A11 (menor sem fé recebe história de verdade), A12 (nenhuma IA), A13 (equilíbrio de cânon como checklist editorial, não métrica); e M1 a M8 do mundo de ideias (lamparina acesa em casa; volta para a vida; Jardim não é destino; arco sem conversão; escuridão sem rosto social; nada do final de *O Pequeno Príncipe*; sem "céu" no nome; a casa é dom). A tensão que o D2 reconhece e não resolve (§5 item 6: Abertura religiosa diária ensina por repetição que a fé "abre" a vida prática, e isso tanto é verdade cristã quanto se parece com "ouvir o sermão para ganhar a sopa") fica como a pergunta principal de H-A2 na fase 0. O D2 **não opinou** sobre balão de nuvem, avatar e pontos; peço essa voz na próxima etapa **[H]**.

---

## 10. Entregáveis para os próximos agentes

**Para g (filósofo da aplicabilidade):** julgar se "faltam N paradas" (A) e pontos (B) servem ao fim ("precisar cada vez menos do app", constituição 16) ou o corroem; se o balão do sábio é andaime (Pesachim 50b) ou isca; se o mundo de ideias resiste à leitura platônica e gnóstica que d2 apontou.

**Para m (guru):** confirmar a frase nova de X3 (uma fonte de fé por Dia); verificar coerência de I49 a I58 com I5, I7, I38, I41, I43, I44, I48 e §11 itens 2, 7, 18, 23, 26; dizer se a leitura de §11 item 2 (avatar aberto não é "desbloqueável") se sustenta.

**Para n (especificação, Revisão 3.2):**
1. Glossário: Abertura (`opening`), casa, mundo (na interface; Região no documento), "telas da moldura", viajante; Mapa e Árvore item 3 com a frase "o Mapa é a casa (Árvore e Jardim) vista de longe, com um mundo por Trilha em volta".
2. I49 a I56 com testes; I5, I6, I10, I43 reescritos; I57 e I58 condicionados a F-M9 e F-M11.
3. RN novas a partir de AB-01 a AB-09 e CM-01 a CM-07 (d1), D2-A1 a A13 e D2-M1 a M8 (d2), R1 a R6 e checklist de hb, regras de r §2.3 item 4 e §3.3.
4. RF-10 (primeira tela = Abertura), RF-42 (céu, casa, planeta, "Voltar para casa", lista sempre visível, CSS 3D com fallback), RF-44 e RN-145 (renomear telas), RN-139 item 1, RN-142 item 2 e o rótulo de tela do arco, §9.1 item 6, §11 itens 2 e 7 conforme as decisões.
5. Schema do slot `opening` (§4) e lint de tamanho **[H: limites de linguagem simples]**.
6. Pré-registro de J14 com H-A1 a H-A3, H-M1 a H-M3 e H-P1 a H-P4.

**Para o (engenheiro de verificação):** conferir que nenhum caminho do player grava algo sobre `opening`; que o céu 3D cabe em RNF-01 e não usa View Transitions; que `remainingStops` é pura e não cria estado; que o teste de `elementFromPoint` da ajuda roda em todas as telas, inclusive com o planeta girando.

**Para o editorial (E-01, E-20) e os revisores:** reescrever do zero, olhando a fonte, os textos da Abertura dos Dias 1, 2 e 8 (os do protótipo são rascunho de IA); considerar Amós no Dia 8 e Gn 27:21-23 no Dia 4 (hb §5.1); trocar o símbolo de Perguntar; lista de falsos provérbios talmúdicos e a lista `kabbalah` com o Revisor judeu, quando nomeado.
