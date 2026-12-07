# Parecer (m): revisão do conteúdo contra o que o fundador pediu

- **Papel:** guru de coerência (m), com apoio do teólogo cristão (d2) nos pontos de fé.
- **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`. Branch `implementacao/integracao` (último commit lido: `9cab3f6`).
- **Pergunta do fundador:** "reveja os conteúdos para analisar se está indo de acordo com o que conversamos".
- **Fontes lidas:**
  - rodada: `00-pergunta-e-decisoes.md` (inteiro), `x-entretenimento.md`, `p-matematico-adendo.md` §5, `p-matematico-adendo-2.md` §0–§1, `m-guru-verificacao.md` §2, `d3-grego.md` (trechos sobre Platão e Aristóteles);
  - spec `n-especificacao-implementacao.md`: §0, §4.15 (RF-42 a RF-58), §6.12 (RN-110 a RN-147), §9.1, §9.2, §9.5, §10.1, §12.4, §17.5;
  - conteúdo: `content/paths/renovar-a-mente.yaml`, `content/days/renovar-a-mente/01.yaml` e `08.yaml`, `content/missions/*`, `content/treasures/como-ler-uma-promocao.yaml`, `content/stories/abraao.yaml`, `content/competencies.yaml`, `content/topics.yaml`, `content/templates/meta.yaml`, `content/lint/terms.yaml`;
  - código: textos visíveis de `apps/web/lib/screens/**`; `lessonSteps` em `apps/web/lib/screens/lesson/playable.ts`; RN-141 em `packages/content/src/domain/game.ts`; textos dos Templates novos em `packages/items/src/templates/`;
  - `pnpm content:check`: 0 erros, 0 avisos.
- **Convenções:** [H] hipótese; [V] conferir; [F] só o fundador decide; [D2] recomendação do teólogo cristão.
- **Não alterei conteúdo nem código.**

---

## Veredito em uma página

**As regras estão de acordo. O conteúdo ainda não está.** A spec (Revisão 3.1) traduz com fidelidade quase tudo o que o fundador pediu em 06/12: crianças num piloto familiar, a Mochila para conhecer a pessoa, a matriz de Trilhas com símbolo e cor, o Mapa com Guardião, Tesouro e Descoberta, Pitágoras e Sócrates, o XP congelado, o chefe que é o golpe e não o golpista, e a fé no centro do Mapa sem virar mecânica.

O repositório, porém, tem **uma Trilha adulta com 2 Dias em rascunho**. Não há Trilha para criança, nem Guia, nem Protagonista, nem Mochila, nem "filosofia". O app que se abre hoje ainda tem cara de formulário: cartões, botões e um Mapa de círculos brancos. **Quem abrir o app hoje não vê o que o fundador descreveu.** Em parte isso é esperado, porque J7, J9, J11 e J12 ainda não começaram e FJ-01 não está assinada. Mas há quatro desvios que não são só atraso:

1. **O Guardião não existe no player.** O Dia 8 roda como Lição comum: a Microlição vem antes do pré-teste, e não há moldura, pista nem "Pular o Guardião". Mesmo assim, o texto promete "pode pedir pista… pode pular o Guardião" (`08.yaml:37`). O critério "Pronto quando" de J6 não foi cumprido.
2. **O Guardião adulto não desmonta a armadilha que anuncia.** A moldura fala de "Leve 3, pague 2" e "40%", mas os Itens só comparam preço por quilo e calculam 10%.
3. **Três pedidos do fundador ficaram menores sem ratificação dele:** Platão e Aristóteles sumiram da spec sem registro; a Região adulta não tem Guia; e o adulto faz a Mochila *depois* da primeira Lição, quando o fundador pediu "antes de tudo".
4. **O entretenimento está nas regras, não no conteúdo.** As regras proíbem o que vicia, mas nenhum texto do repositório encanta ainda. O Dia 1 abre com quatro telas de explicação e cinco perguntas. As Descobertas são resumos da lição.

A fé está presente e no lugar certo: Abraão no Dia 1, Jardim no centro do Mapa e nenhuma mecânica de fé. A História de Abraão, porém, tem dois erros de fidelidade que d2 corrige (§3.4). Nenhum termo proibido aparece no conteúdo. O lint de termos, porém, vai **impedir conteúdo legítimo**, como as aulas de golpe ("sua conta foi bloqueada") e as Histórias bíblicas ("ouro", "sorte"), se ninguém ajustar o escopo antes do Dia 4.

---

## 1. O que está de acordo

| Pedido do fundador (06/12) | Onde está | Situação |
|---|---|---|
| Crianças e jovens já, num piloto familiar (8, 10 e 13 anos) | RN-126 (piso de 8 anos, botão "De 8 a 9 anos"), RN-128 (faixas de golpe de r), RF-49 a RF-53, J8, J14 | Fiel na spec. No código, espera FJ-01 (correto) |
| Conhecer a pessoa: idade, o que sabe, interesses, objetivos | RF-47 (Mochila: "Quem vai jogar?", "Do que você gosta?", "O que quer conseguir?"), RF-48 (Prova de porta), RN-123 a RN-125 | Fiel no conteúdo das perguntas; a ordem para adulto diverge (§2.3) |
| Trilhas como matriz idade × assunto × dificuldade, com símbolo e cor | `audience`, `subject`, `difficulty`, `symbol`, `color` no schema; `renovar-a-mente.yaml:7-11`; RN-110, RN-124, RN-136, RN-138 | Fiel. O catálogo começa com 3 a 4 células, como o próprio orquestrador recomendou e o fundador aceitou em FJ-03 |
| Cara de jogo: mapa, chefe, tesouro, descoberta | RF-42 a RF-45, RF-55 (rejogar pelo prazer), RN-114 a RN-118; tela do Mapa em `/learn`; `boss_frame`, `discovery` e `treasures/` no modelo; `content:check` verde | Fiel no mecanismo e no modelo de dados. Na tela, ainda não (§2.5) |
| Castle of Illusion como inspiração, não cópia | RN-139 item 9; skill `evolum-arte-e-movimento`, inegociável 9 | Fiel |
| Futurista animado, sem pixel | Skill de arte, "Direção escolhida": A2 "Futuro de papel e luz, animada"; pixel, 8/16-bit e voxel fora | Fiel na skill; a spec ainda diz "em aberto" (§2.6) |
| Personagens históricos | RN-120 a RN-122, RF-46 ("Quem é este guia?"), Pitágoras em Raciocínio e Sócrates em Perguntar | Fiel para Pitágoras e Sócrates; incompleto para o resto (§2.1, §2.2) |
| XP congelado, não removido | I48, RN-135; nenhum "XP" nas telas; lint `xp-fora-da-tela` (`terms.yaml:148-153`) | Fiel |
| FJ-22: o chefe é o golpe, não o golpista | `08.yaml:2-5, 84-93`: "A promoção que engana", sem rosto, sem nome e sem grupo; "Quem já caiu numa assim não é bobo" (`08.yaml:90`); `topics: [dinheiro]`, não `golpe` | Fiel no tom. Sem medo e sem humilhação. O problema é de coerência (§3.2) |
| FJ-21, "cristão-judaico, sem concessões" | RF-42: Árvore no centro e Jardim junto dela; o Mapa diz "Sua Árvore e, junto dela, o Jardim." (`map-screen.tsx:54`); I44: fé fora do jogo; História de Abraão no Dia 1 | Fiel à leitura de d2: sem concessão também à cultura do desempenho |
| FJ-06, "da escuridão à luz" | RN-142, com os cinco cuidados | Fiel na regra; ainda não há texto (J7) |
| Golpe tratado sem medo | Dia 8 e Tesouro: método ("faça as contas com calma, uma de cada vez"), sem ameaça | Fiel |
| Texto não infantilizado | Dia 1 e Dia 8: exemplos concretos de adulto ("conte para cima, como os caixas antigos faziam") | Fiel. O risco é o oposto: soa a escola (§3.1) |

---

## 2. O que se desviou ou sumiu

### 2.1 Platão e Aristóteles sumiram sem registro

O fundador disse: "Sócrates, Platão e Aristóteles na filosofia" (`00-pergunta-e-decisoes.md:13`). c (tabela de Trilhas) e d3 (tabela por pensador) trabalharam os três, e a-produto pôs Platão e Aristóteles como "mais personagens-guia" para depois.

A spec principal não menciona Platão nem Aristóteles em nenhuma linha. Nem como fase 2, nem como adiados. FJ-06 diz "Pitágoras, Sócrates e o Protagonista", e o fundador respondeu "aceito, com acréscimo". Por isso a redução tem a palavra dele, mas a lista do que fica para depois não tem. Um pedido explícito dele pode desaparecer por omissão.

**Correção:** n acrescenta a §9.5 e a §11 uma linha "Platão e Aristóteles: fase 2, Trilha Perguntar, com as regras de d3 §(tabela) e RN-120". Se o fundador os quiser já no teste familiar, isso é **[F]**.

### 2.2 "Filosofia" pode cair pelo relógio

A Trilha de filosofia virou **Perguntar**, com código neutro, Sócrates e a **regra de corte**: entra só se estiver escrita e revisada em 3 semanas a partir da verificação da Revisão 3, ou seja, por volta de 27/12/2026 [V: conferir a data exata da verificação]. O fundador aceitou a regra em FJ-03.

Hoje não existe nenhuma linha de conteúdo de Perguntar: nem o arquivo da Trilha, nem Dia, nem fala de Sócrates. FJ-18 diz que quem escreve é o fundador, com alguém da família ou um editor. Se ninguém começar, um dos dois exemplos que o fundador deu ("uma pessoa foca em filosofia") sai do teste sem decisão nova.

**Correção:** o fundador decide agora se quer escrever Perguntar a tempo ou se aceita que ela saia. Isso não é decisão nova, mas ele deve saber que o relógio está correndo **[F]**.

### 2.3 "Conhecer a pessoa antes de tudo" virou "depois da primeira Lição" para o adulto

O fundador disse: "Conhecer a pessoa antes de tudo: idade, o que já sabe, interesses e objetivos, para escolher a Trilha." RF-47 diz: "o adulto faz a Mochila **depois** da primeira Lição (RF-03)". Para o menor, a ordem é fiel: ele faz a Mochila na criação do Perfil.

A razão do adulto é boa. É RF-03 de antes (a lição primeiro), x item 7 ("o primeiro minuto não é prova"), e o "o que já sabe" do adulto sai do pré-teste do Dia 1. No meu parecer desta rodada (`m-guru-verificacao.md` §2.2), marquei como fiel. **Corrijo:** é uma reordenação razoável, mas inverte uma frase literal do fundador e precisa de "ok" dele **[F]**.

Há também um resíduo de E6. A tela "O que você quer melhorar primeiro?" (`onboarding.tsx:71`) oferece "Lidar com emoções" e "Conhecer a Bíblia". A Mochila (RN-123, I45) proíbe opção que revele fé ou saúde e só aceita "Conhecer a Bíblia" quando houver Trilha de fé publicada. Quando J9 chegar, as duas listas precisam virar uma só.

### 2.4 A Região adulta não tem Guia

Para Renovar a Mente, §9.5 (linha 1498) diz: "Guia: Nenhum (narrador 'vizinho sábio')". O fundador disse "Pitágoras na matemática … e assim por diante para outras Trilhas". O Dia 1 adulto é matemática pura ("Contas de cabeça"), e o adulto não encontra Pitágoras em lugar nenhum, a não ser em `raciocinio-caminhos`, que ainda não existe. O "vizinho sábio" também não aparece em nenhum texto.

**Correção [F]:** o fundador decide se Pitágoras aparece nos Dias de matemática da Região adulta. Se aparecer, só com falas `source` e `biographical`, porque `imagined_allowed` vale só no teste familiar (RN-120). Também pode haver outro Guia para a vida prática. Sem decisão, vale o Padrão da spec: nenhum Guia.

### 2.5 O entretenimento está nas regras, não no conteúdo

A decisão 6 ("o app também é entretenimento, não só lição de casa") gerou boas regras: I46, rejogar, Guardião sem perda, Tesouro fixo, sem som de cassino. No conteúdo, porém:

- **Não há gancho.** O Dia 1 segue "para que serve" → 4 telas de explicação → "Agora vêm algumas perguntas… Não é prova" → 5 perguntas → discernimento (`01.yaml:22-95`; ordem de `lessonSteps`, `playable.ts:123-139`). Isso é exatamente o "primeiro minuto é prova" que x item 7 mandou evitar. m apontou que x item 7 não tinha tratamento (`m-guru-verificacao.md:108, 340`), e a 3.1 também não o tratou.
- **Não há narrativa.** Não há Guia, Protagonista, fala nem cena. A única história do Dia 1 é o Bloco de fé, que é opcional e, com razão, fica fora do jogo.
- **As Descobertas são resumos da lição, não descobertas.** "A conta de cabeça começa pelo lugar de cada algarismo" (`01.yaml:102`) e "quem faz a conta enxerga o que a oferta esconde" (`08.yaml:112`). x item 5 pedia conteúdo escondido, como uma história, uma ilustração ou uma biografia. Exemplo do tipo certo: por que os caixas antigos contavam o troco para cima.
- **A tela é de formulário.** Cartões "Centro do Mapa" e "Lista do Mapa", Paradas como círculos brancos (`map-region.tsx:60-71`). É o Padrão de FJ-20 ("formas simples") até J12. Está correto como etapa, mas o fundador precisa saber que a cara de jogo ainda não chegou à tela.

**Correção:** c, p e n decidem o primeiro minuto (§3.3) e o editor reescreve as Descobertas. A arte A2 entra em J12, depois da assinatura de FJ-20.

### 2.6 A spec não registrou a escolha do estilo, e um documento contradiz o fundador

- O fundador disse "ok" à A2 "Futuro de papel e luz, animada" (`00-pergunta-e-decisoes.md`, último bloco; skill de arte, "Direção escolhida"). A spec ainda diz "Estilo visual em aberto" (§0 item 9, linha 28; FJ-20 "Aberta", linha 1967; cabeçalho de RN-139, linha 1010).
- A spec, §0 item 7 (linha 26), lista "estética 'papel e luz'" entre as divergências de f e g com o fundador. Agora o fundador escolheu justamente "papel e luz", na versão futurista.
- `x-entretenimento.md:23` diz "Visual orgânico, quente e feito à mão, **não futurista** … *Fundador: aceito.*" O próprio `00` registrou depois que o estilo ficou em aberto, e o fundador escolheu o futurista. Um agente que ler só x vai construir o contrário do que o fundador quer.

**Correção:** n atualiza §0 itens 7 e 9, FJ-20 e RN-139, com a A2 "a assinar". O orquestrador põe uma nota no topo de x: "item 3, estilo: superado pela escolha da A2 em 06/12".

### 2.7 Nada para criança no repositório

O pedido central do fundador é testar com as filhas e as sobrinhas, e ele não roda hoje:

- FJ-01 não está assinada, e `decisoes-do-fundador.md` não tem nenhuma FJ;
- `age-declaration.tsx:19` diz "O Evolum ainda não atende menores de 18 anos", o que é correto em produção;
- não há `content/paths/raciocinio-*.yaml`, `content/guides/`, `content/subjects.yaml`, `content/goals.yaml`, `help-child.yaml` nem `help-teen.yaml`;
- os 6 Templates novos de J11 estão prontos, em `draft`.

Isso é consequência de decisões e da ordem do plano, não erro de conteúdo. Mas a resposta honesta à pergunta "está indo de acordo?" é: **para as crianças, ainda não começou o conteúdo, e o primeiro passo é uma assinatura do fundador** **[F]**.

---

## 3. Problemas de conteúdo concretos

### 3.1 Tom: escola, não jogo

| Arquivo:linha | Texto | Problema | Sugestão |
|---|---|---|---|
| `01.yaml:35` | "Agora vêm algumas perguntas. Elas mostram de onde você parte. Não é prova e ninguém dá nota." | Dizer "não é prova" põe a prova na cabeça da pessoa (x item 7) | Ex.: "Cinco contas rápidas, para ver de onde você parte. Vale tocar em 'Não sei'." O texto final depende de §3.3 |
| `08.yaml:15` | Título "Porcentagem e desconto; preço por quilo" | É o nome que aparece na Parada do Guardião no Mapa (`map-list.tsx:66`). Soa a índice de apostila | Ex.: "Preço por quilo e desconto". Ou o Mapa mostra o título da moldura na Parada do Guardião. Decidem n e c |
| `01.yaml:102`, `08.yaml:112` | Descobertas que resumem a lição | Ver §2.5 | Editor reescreve (E-25) |
| `01.yaml:22`, `08.yaml:28` | `purpose` em registro de apostila | Aceitável para adulto. Não reescrever antes de LS | Fica com LS |

Não encontrei texto infantilizado. Os Templates novos (`figurate-numbers`, `equal-sharing`, `working-backwards`, `estimation-integers`) têm tom neutro e correto, sem "número perfeito" nem "sagrado".

### 3.2 O Guardião adulto não desmonta o que anuncia (P1)

- A moldura promete: "Leve 3, pague 2!" e "40% de desconto!" (`08.yaml:88`). §9.5 descreve "um desconto calculado sobre o preço inflado".
- Os Itens entregam: `preco_por_unidade` (pacote grande × pacote de 1 kg), `porcentagem_ancora` (10%) e `troco_completar` (`08.yaml:59-80`). Nenhum Item calcula "leve 3, pague 2". Nenhum Item usa 40%. Nenhum Item mostra o desconto sobre preço inflado.
- O Tesouro afirma: "Desconto se mede sobre o preço de antes, não sobre um preço que subiu na véspera." (`como-ler-uma-promocao.yaml:18`). Isso não foi ensinado nem praticado no Dia.

O jogador "vence" o Guardião sem desmontar a armadilha que o Guardião mostrou. Isso fere a coerência da história e faz o Tesouro prometer um método que o Dia não deu.

**Correção:** o editor, com p e FIN (E-25), escolhe uma das duas saídas:

- **(a)** a moldura só anuncia o que os Itens fazem: pacote grande × pequeno e 10% de desconto. Sai "Leve 3, pague 2" e sai "40%", e a frase 3 do Tesouro sai ou vai para a Microlição;
- **(b)** um Item ataca a armadilha anunciada. Ver §4.1: trocar o slot 5 (troco) por `mult_decomposicao@2`, para calcular "3 × preço" e comparar.

### 3.3 O pré-teste está contaminado no Dia 1 e no Dia 8 (P1, decide p)

- **Dia 8.** RN-145 exige o Aquecimento antes da Microlição e da moldura. O `content:check` só confere a posição dos slots. Em tempo de execução, `lessonSteps` (`playable.ts:123-139`) põe Microlição → Itens. As telas `d08-s1` e `d08-s2` ensinam preço por quilo e 10% **antes** dos slots `pre` de q6 e q7. É a contaminação que p apontou (`p-matematico-adendo.md` §5).
- **Dia 1.** p escreveu "O Dia 1 mede a frio". As telas `d01-s1` a `d01-s4` (`01.yaml:25-33`) ensinam valor posicional, troco, compensação e decomposição, que são exatamente q1 a q4, antes dos 5 slots `pre`. RF-34 chama as 5 questões de "aquecimento e pré-teste", e RF-10 põe a Microlição antes da Prática. A spec e p divergem, e o código seguiu RF-10.

**Correção:** p decide se o pré do Dia 1 é "a frio" (os Itens antes da Microlição) ou "depois da explicação" (como está). Depois, n alinha RF-10 e RF-34, e o engenheiro implementa a ordem no player. A mesma decisão resolve x item 7 (o primeiro minuto), por isso c entra junto.

### 3.4 Fé: dois erros de fidelidade na História de Abraão (d2) [D2]

| Arquivo:linha | Texto | Problema | Correção proposta |
|---|---|---|---|
| `abraao.yaml:28` | "…por meio dele, **muitas** famílias da terra seriam abençoadas." | Gn 12:3 diz "**todas** as famílias da terra". "Muitas" enfraquece a promessa universal, que é central para a leitura cristã (Gl 3:8) e para a judaica | "…por meio dele, todas as famílias da terra seriam abençoadas." [V EVG] |
| `abraao.yaml:24` | "Paulo escreveu aos cristãos de Roma: não deixem que o mundo dê a forma de vocês; deixem Deus renovar a maneira de pensar." | Cita Rm 12:2 sem 12:1, embora `references` inclua os dois versículos. Regra do d2: Rm 12:2 sempre com 12:1. A renovação nasce "pelas misericórdias de Deus", não do esforço. Sem isso, a frase que dá nome à Trilha vira autoajuda | "Paulo escreveu aos cristãos de Roma: por causa da misericórdia de Deus, não deixem que o mundo dê a forma de vocês; deixem Deus renovar a maneira de pensar." [V EVG] |

O resto da História está correto e bom: 75 anos (Gn 12:4), a mentira no Egito (Gn 12:10-20) contada sem esconder a queda, `promise_disclaimer: true`, "(adaptado)" e nenhum texto de tradução licenciada (RN-53). "Deus continua com ele" está fiel ao arco de Gn 12 a 13.

**"Sem concessões" (FJ-21), na leitura de d2.** A fé não está ausente nem imposta: está oferecida no Dia 1, no centro do Mapa, e é sempre pulável. A única fragilidade é de volume. Dos dois Dias escritos, só um tem Bloco de fé, porque a História de Isaque do Dia 8 ainda não foi escrita (`08.yaml:9`). Não é desvio, mas a fatia precisa dos sete Blocos (E18) para a fé ser de fato visível "a partir de toda Região".

### 3.5 Termos proibidos: o conteúdo está limpo, mas o lint vai barrar conteúdo legítimo (P1)

O `content:check` está verde e nenhum termo proibido aparece. O problema está no escopo das listas novas da Revisão 3 em `terms.yaml`, que valem para `scope: both`, isto é, para **todo** texto de conteúdo, inclusive Microlições de golpe e Histórias bíblicas:

| Regra (`terms.yaml`) | Termo | Conteúdo legítimo que seria recusado |
|---|---|---|
| `perda-e-tranca` (linhas 155-160) | "bloqueado", "bloqueada" | O roteiro mais comum de golpe: "Sua conta foi bloqueada", "seu cartão foi bloqueado". Os Dias 4 e 6 (golpes, "ler uma mensagem com 3 perguntas") vão precisar dele |
| `vinculo-e-misterio` (linhas 199-208) | "seu número", "segredo" | "O golpista pede seu número do cartão"; "pedido de sigilo" (§9.2, Dia 4). "Segredo" já tem exceção para o Dia 4; "seu número" não tem |
| `moeda-e-premio` (linhas 162-167) | "moeda", "ouro", "sorte", "raro" | Finanças ("o real é a moeda do Brasil"); Histórias bíblicas: o bezerro de ouro (Êx 32), "lançaram sortes" (Jn 1:7; At 1:26) |

**Correção:** essas três listas valem para a **interface** e para os **campos de jogo** (título de Região, Trecho, Dia e Guardião; `boss_frame`; `discovery`; Tesouro; falas de Guia), e não para a Microlição, os Itens e a História. Na Microlição e nos Itens, quem decide são a exceção por arquivo e a revisão. O editor edita `terms.yaml`, b implementa o escopo por campo e o d2 confere as Histórias.

### 3.6 Pequenas incoerências da spec (P2, n)

- §9.1 item 2 (linha 1435) diz que `short_slots` tem 2 Itens `knowledge`. O Dia 8 tem `short_slots: [1, 2, 3, 4]` (`08.yaml:82`), como manda §9.5. n registra a exceção do Guardião em §9.1.
- §9.2 (Dia 8) e §9.5 (linha 1522) somam 2 `pre` + 2 da moldura + "os 2 de revisão" = 6 Itens `knowledge`, acima do máximo de RN-25. Ver §4.1.
- Constância semanal ("Você praticou em {n} dias nesta semana", RF-25; placeholder em `today-screen.tsx:66`): a spec não diz se aparece no Perfil de menor. Para criança, um contador semanal com meta fica perto de uma sequência [H]. c e r decidem em J8.
- `topics.yaml` ainda não tem `luto` e `corpo` (RN-128). É esperado em J11.

---

## 4. Decisões pendentes da sessão de conteúdo

### 4.1 Dia 8 com 5 Itens em vez de 6

**Recomendação: ficar com 5. Isso não é decisão do fundador.** n e p decidem.

- A conta da spec (2 + 2 + 2 = 6) fere RN-25: no máximo 5 `knowledge`. O "+ até 1 de Revisão espaçada" de §9.1 é a Revisão da fila, que o player já acrescenta quando há Competência devida. Não é um slot autoral. O arquivo está certo, e a spec é que precisa de correção.
- **Qual revisão fica: decomposição, não troco.** Recomendo a p trocar o slot 5 de `troco_completar` para `mult_decomposicao@2` (N2, dentro da Dificuldade 2). "Leve 3, pague 2" é multiplicar preço por quantidade, e é isso que a decomposição treina (`01.yaml:33`, "seis pacotes de R$ 4,90"). Troco não tem relação com promoção. A troca fecha parte do buraco de §3.2. As pistas do slot 5 (`08.yaml:105-109`) precisam ser reescritas.
- Se a decomposição entrar, o troco volta pela Revisão espaçada quando estiver devido.
- n corrige §9.2 (linha do Dia 8: "1 gerado de revisão") e §9.5.

### 4.2 RN-141: recusar também "Terra Prometida", "Canaã" e "Sião" [D2]

**d2 decide: sim, recusar os três**, e o código já os tem (`game.ts:210`, comentário "[D2]"). Motivos:

1. **Graça × desempenho.** Na leitura cristã, Canaã, Sião e a Terra Prometida são figuras de destino final: o descanso de Hb 4, "chegastes ao monte Sião… à Jerusalém celestial" em Hb 12:22, e "Canaã celestial" nos hinos. Um Trecho com esse nome, "alcançado" por Lições concluídas, ensina que a promessa se ganha por desempenho (Ef 2:8-9). É o mesmo motivo de "céu" e "paraíso".
2. **Prosperidade.** No Brasil, "tomar posse da sua Terra Prometida" é slogan da teologia da prosperidade. Num app de dinheiro, esse nome de Região reforça a leitura que d2 combate desde o primeiro parecer.
3. **Tradição judaica.** Sião e a Terra de Israel têm sentido vivo, religioso e político para judeus. Usá-los como nome de fase de jogo é apropriação [V d1].

**Escopo:** só títulos de Região, Trecho, Guardião e Dia, como hoje. Os nomes continuam livres no texto das Histórias. A História de Abraão vai precisar de "Canaã" (Gn 12:5).

**Acréscimos sugeridos à lista:** "Reino de Deus", "Reino dos Céus" (já coberto por "céus"), "Jerusalém celestial" e "Terra Santa". Este último é menos grave, mas tem o mesmo risco de ser "conquistado". b registra em `game.ts`, e n acrescenta a RN-141 com a marca [D2].

### 4.3 "Segredo" com exceção no Dia 4

**Recomendação: manter "segredo", com uma exceção mais estreita.** O editor e b fazem; r assina o caso infantil.

- **Por que manter a palavra.** "O golpista pede segredo" é um dos três sinais de golpe do Dia 4 (§9.2: "urgência, pedido de sigilo, número novo"). "Sigilo" é mais difícil para quem lê pouco. Linguagem simples pede "segredo".
- **Por que estreitar a exceção.** Hoje ela vale para o arquivo inteiro (`terms.yaml:205-207`). Ela deve valer:
  - (a) só nos campos de Microlição e de Itens, nunca em título, `discovery`, `boss_frame` nem fala de Guia (as falas já têm o lint de RN-121, que não tem exceção);
  - (b) só enquanto a Trilha do arquivo for `audience: [adult]`. O `content:check` falha se a exceção apontar para um arquivo de Trilha com Faixa de menor.
- **Para criança, o problema é o inverso [H, r].** Ensinar "adulto que pede segredo é sinal de alerta" (segredo ruim × surpresa boa) é proteção infantil clássica. A proibição total de "segredo" em conteúdo vai barrar essa lição quando ela existir. Hoje ela está fora, por RN-128, para 6–9 e 10–12. Quando r a pedir, a exceção exige assinatura `mental_health` com `child_specialist`.
- O mesmo mecanismo resolve "bloqueado" e "seu número" (§3.5), se o editor preferir exceção por arquivo a escopo por campo. Recomendo escopo por campo: é uma regra só e não cresce a cada Dia.

---

## 5. Lista priorizada de correções

**P0: impede que o fundador veja o que pediu ou quebra uma regra em tempo de execução**

| # | Correção | Quem faz |
|---|---|---|
| P0-1 | O player renderiza o `boss_frame`: Aquecimento antes de tudo (RN-145), título, telas, Tesouro anunciado, pista em três degraus (RN-144), "Pular o Guardião" e a frase de saída (RF-44). Até lá, `d08-s3` não promete o que não existe. J6 não está "pronto" | Engenheiro (J6); o confere |
| P0-2 | Assinar FJ-01 e as FJ de 06/12 em `decisoes-do-fundador.md`. Sem isso, nenhuma linha de conteúdo ou de código para as filhas e as sobrinhas pode entrar | **Fundador [F]** |
| P0-3 | Começar o conteúdo infantil (E-26): `raciocinio-pedrinhas` e `raciocinio-caminhos` em `draft`, com Pitágoras e o Protagonista (J7). Os Templates já existem | Editor e fundador (FJ-18); p; falas conferidas à mão (Degrau A) |

**P1: desvio do pedido ou erro de conteúdo que vai ao usuário**

| # | Correção | Quem faz |
|---|---|---|
| P1-1 | O Guardião desmonta o que anuncia (§3.2), com a troca do slot 5 para decomposição (§4.1) | Editor, p, FIN (E-25) |
| P1-2 | Decidir a ordem pré-teste × Microlição no Dia 1 e no Dia 8, e o "primeiro minuto" de x item 7 (§3.3) | p decide; c opina; n alinha RF-10 e RF-34; engenheiro implementa |
| P1-3 | Abraão: "todas as famílias" (Gn 12:3) e Rm 12:1 no Contexto (§3.4) | Editor; EVG assina [D2] |
| P1-4 | Escopo de `perda-e-tranca`, `moeda-e-premio` e `vinculo-e-misterio`: interface e campos de jogo, não Microlição, Itens nem História (§3.5) | Editor (`terms.yaml`); b (escopo por campo) |
| P1-5 | Registrar Platão e Aristóteles como fase 2 (§2.1) | n; [F] se o fundador os quiser já |
| P1-6 | Avisar o fundador do relógio de Perguntar (≈ 27/12) e pedir a decisão (§2.2) | Orquestrador → **fundador [F]** |
| P1-7 | Ratificar a Mochila do adulto depois da primeira Lição (§2.3); em J9, unir a lista de RF-03 com a Mochila (I45, RN-123) | **Fundador [F]**; engenheiro em J9 |
| P1-8 | Guia na Região adulta: Pitágoras nos Dias de matemática, só com fala `source` ou `biographical`, ou nenhum (§2.4) | **Fundador [F]**; d3 e p opinam |
| P1-9 | Atualizar a spec com a A2 (§0 itens 7 e 9, FJ-20, RN-139) e pôr a nota de "superado" em `x-entretenimento.md` item 3 (§2.6) | n; orquestrador |
| P1-10 | Reescrever as Descobertas como descoberta, não resumo (§2.5) | Editor; c confere |

**P2: polimento e coerência interna**

| # | Correção | Quem faz |
|---|---|---|
| P2-1 | Exceção de "segredo": só em Microlição e Itens, e só em Trilha `[adult]` (§4.3) | Editor; b |
| P2-2 | RN-141: confirmar os três nomes e acrescentar "Reino de Deus", "Jerusalém celestial" e "Terra Santa" (§4.2) | d2 confirma; b; n |
| P2-3 | §9.1 item 2 com a exceção de `short_slots` do Guardião; §9.2 e §9.5 com 5 Itens no Dia 8 (§3.6, §4.1) | n |
| P2-4 | Título do Dia 8 no Mapa (§3.1) | Editor; c |
| P2-5 | Constância semanal no Perfil de menor (§3.6) | c e r, em J8 |
| P2-6 | d2 confirma a lista de §17.5: IJ-9, IJ-10, IJ-14, MJ-13, a leitura de FJ-21 e RN-142 (E-39). Esta revisão não encontrou nada que mude essas confirmações | d2 |

---

## Síntese

A spec ouviu o fundador. O repositório ainda não o mostra. A distância é maior em três pontos: crianças (zero conteúdo, à espera de FJ-01), entretenimento (regras sem encanto no texto) e Guias (só Pitágoras e Sócrates, e nenhum na Região adulta). Três reduções precisam da palavra dele, porque hoje só existem por inferência do conselho: Platão e Aristóteles, a Mochila do adulto depois da Lição e "filosofia" sob o relógio. Os dois erros que vão primeiro à tela são o Guardião que o player não mostra e o Guardião que não desmonta o que anuncia. Na fé, d2 pede duas correções pequenas em Abraão e confirma RN-141 com os três nomes.
