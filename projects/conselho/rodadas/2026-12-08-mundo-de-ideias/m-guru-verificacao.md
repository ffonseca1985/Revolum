# Parecer (m): Guru de verificação. Coerência da rodada "mundo de ideias e Aberturas"

> **Papel:** guru de verificação de coerência (m) do conselho Evolum.
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`, etapa 4 (depois de f e g, antes de n e o).
> **Pergunta respondida:** o que sai desta rodada está coerente com a intenção do fundador (judaico-cristão; ajudar a pessoa a se achar, se tornar melhor e saber raciocinar; um mundo de ideias com a sensação de *O Pequeno Príncipe*; tarefas que começam pelo que transforma) e com visão, manifesto, constituição, especificação e pareceres? O que manter, cortar e corrigir; onde f e g divergem e quem fica; onde entra o **pedido 9** (personagem bíblico dizendo no balão o texto recontado, camada `source`; sábios judeus fora), que chegou depois de f e g; acordos finais; lista curta e ordenada de decisões [F].
> **Fontes lidas:**
> - Desta rodada, na íntegra: `00-pergunta-e-decisoes.md` (inclusive os pedidos 5 a 9), `f-arquiteto-sistemas.md`, `g-filosofo-aplicabilidade.md`, `d2-cristao.md`. Por seções: `hb-aberturas.md` §0, §1, §5.1 (nota dos Dias 4 e 8); `t-sabio-tora-talmud.md` §1, §2, §4.3, §4.4; `d1-cabalista.md` §0, §1, §6 (CM-01 a CM-07); `r-psicologo.md` §0, §1; `c-ux-ui.md` §0, §1; `a-produto.md` §1, §2, §4 (Won't), §6, §10.
> - Rodada de 06/12: `m-guru-verificacao.md` (§0, §2.4, §7 a §11) e `d2-cristao.md` (§1, §4, tabela D2-B, por busca).
> - `AGENTS.md` (inteiro); `docs/foundation/constitution.md`, `manifesto.md` (por busca), `decisoes-do-fundador.md`.
> - `n-especificacao-implementacao.md` (Revisão 3.1, 383 KB) só por `grep -n` e trechos: glossário (Formatura, Moldura, Guardião), I15, I39, I42, I43, RN-53, RN-120, RN-122, RN-139, RN-142, §9.1, §11 (itens 1 a 29), F-15.
> - Protótipo `outputs/artifacts/781fa934-.../project/Jornada.dc.html` (marcação e script lidos inteiros) e `canvas.json`.
> - **Não disponível neste contêiner:** `projects/log/` (inclusive `TodaAConversa.txt`). As palavras do fundador citadas aqui vêm só de `00-pergunta-e-decisoes.md`; não pude conferir se ele disse antes algo diferente sobre Cabalá, personagens ou pontos. `docs/product/prd.md` também não está no contêiner.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese a validar; **[V]** conferir na fonte ou com especialista; **[F]** só o fundador decide; **[D2]** nasce de recomendação do teólogo cristão (d2).
> **Hierarquia aplicada:** (1) palavras do fundador desta rodada, ditas e ainda não assinadas, valem acima de f e g onde forem claras, mas não acima da especificação nem das decisões assinadas sem ratificação escrita; (2) a especificação 3.1 vale acima de f e g; (3) f e g têm o mesmo nível; onde divergem, digo quem fica e por quê; (4) pedido 9 é posterior a todos os pareceres e é tratado por analogia, marcado **[H]**.

---

## 0. Veredito em uma página

1. **A rodada é coerente no essencial e fiel ao fundador em mais pontos do que parece.** Sete pareceres, f e g convergem: a Abertura é porta e não isca; a lamparina é dada; a casa é a Árvore real; o mundo é visita e a vida é morada; a ajuda perde o vermelho, nunca a palavra; a Cabalá fica onde está. Nenhuma dessas regras contraria a constituição; várias a cumprem melhor (itens 3, 4, 5, 6, 16).
2. **f e g divergem em três pontos; resolvo assim.** (a) **Avatar:** fico com g (fora do build até P9), por um fato que nem f nem g usaram: a especificação, §11 item 2, diz "**Avatar personalizável**, roupas, temas ou cosméticos desbloqueáveis". A leitura de f ("desbloqueáveis" qualifica tudo) vale para o resumo do `AGENTS.md`, não para o texto da especificação, que está acima. Avatar com roupa exige mudar §11 por escrito **[F]**. (b) **Quantas decisões [F] agora:** fico com g na forma (poucas) e com f no registro (todas escritas): nove decisões agora, o resto ratificado em bloco pelo padrão do conselho (§9). (c) **Invariantes:** Nível 0 para o que protege pessoa, fé ou tradição de terceiro e custa pouco; checklist para a geometria do céu até P9 (§3.6).
3. **Pedido 9 (personagem bíblico no balão) cabe numa forma estreita, e só nela.** Por analogia com d2 (D2-B1 de 06/12: figuras bíblicas "só na Camada de fé, com falas apenas do texto"), hb e t, proponho a **Voz da fonte**: o retrato do **autor humano** da passagem diz, num balão sóbrio (não de nuvem), **só** o Texto recontado assinado, com referência e rótulo, na primeira tela da Lição, sem Guia na mesma tela. Ficam fora: textos em que Deus fala em primeira pessoa (o próprio Lv 19:36b do protótipo), Jesus, anjos, profetas no "assim diz o SENHOR", figuras da Bíblia hebraica até o Revisor judeu assinar (D2-B3), sábios judeus sempre, Perfil de menor sem as duas chaves, e "um personagem por mundo" (vira mascote). Isso pede reescrever o I54 de f, que proíbe o pedido 9 por inteiro **[F] [H] [D2 por analogia]** (§4).
4. **Achados que nenhum parecer viu:** (a) o protótipo põe **"pontos de luz"** na opção B: liga pontos à lamparina, contra I56 e D2-M1 (a luz é dada, nunca ganha); o nome cai em qualquer opção. (b) O protótipo dá a **Salomão coroado** o mundo do dinheiro (Renovar a Mente): é exatamente o "Salomão guia de finanças" que d2 chamou de pregação de prosperidade em forma de mascote (06/12). (c) **Moisés dizendo Lv 19** obriga a cortar 19:36b ("Eu sou o SENHOR..."), que d2 apontou como o centro teológico do texto, ou a pôr a fala de Deus na boca de um homem. (d) O plano de f para o **Dia 1** (Abertura Rm 12:1-2 + História de Abraão) fere o próprio I50 de f ("uma fonte de fé por Dia") como está escrito. (e) O lint de f que proíbe a palavra "céu" na interface decide um nome que o próprio fundador usa e que d2 marcou **[F]**. (f) O vermelho de ajuda (`#b42318`) aparece no protótipo na bandeira da jornada e no boné do avatar, contra RN-139 item 7.
5. **A opção A do item 8 fica, com a condição de g.** "Quanto falta" é orientação, e orientação é respeito; o destino precisa ser **uma capacidade na vida**, escrita pelo editor, e não "a formatura da Trilha". Pontos (B) só se o público real pedir e A não bastar (V-g4).
6. **A volta para casa é a tela que falta.** Concordo com g: o protótipo tem céu, órbita, pouso, balão e jornada, e não tem "Voltar para casa", nem a Árvore, nem a tela da volta com o convite à Missão. É a imagem do fim do Evolum (constituição item 16) e precisa ser desenhada primeiro.
7. **Veredito:** n pode escrever a Revisão 3.2 **depois** de o fundador decidir as nove [F] de §9.1 e de n aplicar as correções de §5.3. Nada desta rodada encurta o caminho crítico, que continua sendo Revisores (F-10), parceiro da fase 0 e um adulto do público real usando uma Lição antes de 06/03/2027 (D-5).

---

## 1. Mapa de coerência

### 1.1 Alinhado em todas as camadas

| Tema | Fundador | Constituição / manifesto | Especificação 3.1 | Pareceres, f, g |
|---|---|---|---|---|
| Começar pelo que transforma, depois a tarefa | "antes de tudo falar sobre algo transformador" | Item 3 (Palavra oferecida, nunca condição) | RF-10 (primeira tela "para que serve") | d2 (Êx 20:2 antes de 20:3; Rm 12:1 antes de 12:2), t (Shabat 30b), hb, f §3.1 |
| Abertura não medida | (não disse) | Item 4 (fé sem ponto nem métrica) | I7, I11 | Todos; f I49; g P-g3 |
| Cabalá fora das Aberturas | Pediu Cabalá | Item 6 (Cabala só no Mapa das Sefirot e Blocos judaicos) | I6, RN-94, §11 item 7 | d1, d2, t, hb, r, a, f, g (unanimidade) |
| Mundo como visita, casa como base | "descobrindo as coisas a partir de um mundo de ideias" | Item 16; manifesto "precisar cada vez menos" | RF-42, I38 | d2-M2, r §1.1 (base segura), g §2.3 |
| Lamparina dada | (imagem do protótipo) | Item 9 (nenhuma nota ao valor) | RN-13 (Água), RN-142 item 2 | d2-M1, r, f I56, g |
| Ajuda visível e com palavra | Tirar o botão vermelho | Item 5 | I10 | c, r, d2, f, g |
| Nenhuma IA redige texto de fé | — | Item 10 | I15 | d2-A12, hb, t, a, f |
| Sábios judeus não viram personagem | Aceitou no pedido 9 | Item 6 (tradição com voz própria) | §11 item 26 (figuras bíblicas); não cobre sábios | t §4.4, d1, d2, f I54 |

### 1.2 Desalinhado (precisa de decisão ou correção)

| # | O quê | Entre | Resolução (seção) |
|---|---|---|---|
| D1 | Avatar personalizável | Pedido 6 × spec §11 item 2 ("Avatar personalizável") × f (leitura permissiva) × g (fora até P9) | §3.1; [F] F-M9 |
| D2 | Personagem bíblico no balão | Pedido 9 × f I54 × d2-A7 × hb §1.3 × RN-122 × §11 item 26 | §4; [F] F-M18 |
| D3 | Pontos | Pedido 8B × I48 (congelado em 06/12 pelo próprio fundador) | §3.3; [F] F-M11 |
| D4 | "Faltam N" e fases | Pedido 8A × I5, RF-42 CA3, RN-139 ("Região sem concluída") | §3.3; [F] F-M11 |
| D5 | Guia e fonte de fé na mesma tela | Proposta do assistente no item 7 e protótipo × f §3.6 e I43 reescrito | f fica (§4.4) |
| D6 | Cartão da fonte fechado (abrir com toque) | r §0.3 e protótipo × f §3.1 (fonte visível) | Fica a fonte visível; a Voz da fonte resolve a forma (§4.4) |
| D7 | Palavra "céu" na interface | Fundador ("O céu pode ser algo 3D?") × d2-M7 [F] × f I55 (lint Nível 0) | [F] F-M20; tira-se o lint até a decisão (§5.3) |
| D8 | Talmud e Avot agora | Fundador ("Talmud") × §11 item 7 × F-10 sem Revisor judeu | f §3.9 fica; nada judaico na tela sem `jewish`, nem na família |
| D9 | "Antes de toda tarefa" × encaixe honesto | Fundador × d2-A4, t (*keva*), hb R2 | Todo Dia tem Abertura; nem toda é religiosa [F] F-M2 |
| D10 | Viajante = Protagonista | Briefing de 08/12 × f §3.12 × g §3.4 | f e g concordam: o viajante é a pessoa; o Protagonista é companheira de história. RN-142 e E-27 mudam |

### 1.3 Inconsistências internas de f (para n corrigir)

1. **I50 × §5.1, Dia 1.** f põe Rm 12:1-2 como Abertura do Dia 1 e mantém a História de Abraão como Bloco. Pelo texto de I50 ("a Abertura de fé usa a mesma fonte do Bloco; nenhum Dia tem dois textos de fé diferentes"), isso são duas fontes. Hoje, pela §9.1 item 6, Rm 12:1-2 está **dentro** do Contexto da História do Dia 1. Correção: I50 passa a dizer "a Abertura de fé usa uma fonte que o Bloco de fé do mesmo Dia também declara em `references`"; no Dia 1, Rm 12:1-2 é a Abertura e o Contexto da História de Abraão **remete** a ela, em vez de repeti-la. Assim o Dia 1 tem uma unidade de fé, a regra de hb fica de pé e o texto que dá nome à Trilha abre a Trilha. É, aliás, a palavra do fundador: "algo **transformador**" ecoa "transformai-vos pela renovação da mente" (Rm 12:2), lido com 12:1 **[D2]**.
2. **I49 × Guia que diz a Abertura não religiosa.** I49 diz que a Abertura é "igual com a Moldura ligada ou desligada"; §3.6 item 2 deixa o Guia (que é Moldura, RF-56) dizer a Abertura `evolum` no balão. Correção: "igual" quer dizer **mesmo texto e mesmo áudio**; com a Moldura desligada, o mesmo texto aparece sem Guia, com voz de narrador.
3. **I55, lint da palavra "céu".** d2 marcou o nome da tela como [F] (d2 §5 item 5); f fez dele invariante Nível 0. Volta a ser [F] (F-M20).
4. **I54 proíbe o pedido 9 inteiro** ("qualquer figura bíblica nunca aparece como ... balão de fala"). Foi escrito antes do pedido. Reescrita em §4.3.
5. **§3.12 e §11 item 2.** A leitura "avatar aberto não é desbloqueável" não se sustenta contra a especificação (§3.1).
6. **§3.1, "o cartão fechado de r não cumpre F-05".** Forte demais. F-05 diz "visível sempre, sem opção de ocultar"; um cartão com a referência à vista e o texto a um toque é tão visível quanto um Bloco opcional de fé, que também se abre por escolha. A razão boa para a fonte à vista é outra: é o que o fundador pediu ("antes de tudo"). Fica a decisão de f, com a razão corrigida.
7. **"Formatura da Trilha" como destino (I58).** O glossário já define Formatura como a tela que "oferece a próxima trilha **ou** seguir sem o app; as duas escolhas contam como sucesso". I58 deve citar isso e acrescentar o destino escrito como capacidade (g §3.2), com "seguir sem o app" primeiro.

---

## 2. Alinhamento com o fundador

### 2.1 As palavras dele nesta rodada (de `00`, ditas e não assinadas)

1. "Quero que seja um mundo esse projeto, a ideia, tipo o pequeno príncipe. [...] ele vai descobrindo as coisas, a partir de um mundo de ideias."
2. "A ideia é judaico-cristã, ou seja, o sistema é ajudar as pessoas a se acharem, se tornarem melhores, e também saberem raciocinar."
3. "As tarefas devem antes de tudo falar sobre algo transformador e depois ir para o aprendizado, primeiro chamar a atenção, captar através de ensinamentos da Torá, Bíblia, Talmud, Cabalá."
4. Tirar o botão vermelho do topo; andar num pequeno planeta (Messenger, da Abeto).
5. (20:48) "O céu pode ser algo 3D? As pessoas podem ter perfil de roupa e etc.? [...] ao invés de aparecer um texto para eu ler, não pode ser um sábio falando através de um tooltip no formato de nuvem já aberto? [...] Quantos pontos ganho, qual o objetivo, cadê as fases, onde quero chegar e quanto falta para eu estar lá... preciso de algo assim."
6. (20:57) "O ideal é aparecer um sábio falando, pode ser um personagem da Bíblia, Torá etc."

### 2.2 O que o conselho fez com cada intenção

| Intenção | O que fica | Agora, depois ou não | Comentário |
|---|---|---|---|
| Mundo de ideias, casa, viajante | Céu = Mapa; casa = Árvore real; um mundo por Trilha; planeta dentro do mundo | **Agora** (J6) | Fiel. A sensação de *O Pequeno Príncipe* sem nome, frase, desenho nem final da obra (d2-M5, M6; c item 27) |
| Se achar, se tornar melhor, raciocinar | Três tipos de mundo como metadado; casa aponta para o que é dado | Agora, como metadado | g §2.2: só "raciocinar" é entregável; "se achar" é dom, "se tornar melhor" é ocasião. Isso protege a frase dele, não a corta |
| Começar pelo que transforma | Abertura na primeira tela da Lição | **Agora** (3 na fase 0) | Fiel na ordem. "Captar" vira "abrir": a fonte é escolhida porque diz, não porque prende (d2 §1.1) |
| Torá, Bíblia | Sim | **Agora** (Bíblia, incluindo a Torá escrita com rótulo do livro) | "Torá" como rótulo exige `jewish` (d2-A6) |
| Talmud (e Mishná) | Sim | **Depois** do Revisor judeu e de mudar §11 item 7 | t: sem judeu real no processo, Avot 4:1 contradiz o próprio Ben Zomá |
| Cabalá | Não nas Aberturas | **Não** (fase 2 só na Alternativa B de d1, se ele quiser) | É a tradição judaica pedindo para não ser usada assim (t, Chaguigá 2:1), não o conselho cristão vetando a raiz (g, contradição 9) |
| Botão sem vermelho | Pílula "Ajuda" | **Agora** | Fiel no que ele pediu; o ícone sem palavra fica proibido |
| Andar no planeta | Tocar e setas agora; arrastar depois | Parcial | O brinquedo vem atrás da utilidade |
| Céu 3D | CSS 3D, sem biblioteca | **Agora**, se J6 couber | Fiel; WebGL não |
| Roupa | Viajante simples | **Depois de P9** (recomendação) | Exige mudar §11 item 2 [F] |
| Sábio falando em nuvem | Guia (Pitágoras, Sócrates) na chegada ao mundo | **Agora** (família) | Fiel. Fala que pergunta, não sentencia (g) |
| Personagem bíblico falando | Voz da fonte, forma estreita | **Princípio agora; uso depois** de d2 e EVG por escrito | §4 |
| Objetivo, fases, quanto falta | Destino escrito, Trechos com nome de lugar, "faltam N paradas" dentro do mundo | **Agora** (braço "jogo") | Aqui g dá razão ao fundador contra o conselho de 06/12 |
| Pontos | Não | **Depois**, só com dado (V-g4) | XP foi congelado por ele mesmo em 06/12 |

**Leitura honesta do placar.** Das catorze intenções da tabela, dez entram agora ou em parte (uma delas, o personagem bíblico, em princípio), duas esperam dado (roupa, pontos), um espera Revisor (Talmud) e um não entra (Cabalá nas Aberturas). Digo isso porque o risco de esta rodada parecer ao fundador uma sequência de "não" é real (g, contradição 9). Não é: o que ele mais pediu (o mundo, a porta que transforma, o sábio que fala, saber onde está e quanto falta) entra.

### 2.3 O que precisa de ratificação escrita

Tudo o que está em §2.1 está "a assinar". Nenhuma regra desta rodada que **contraria** o pedido (Cabalá fora, Talmud depois, pontos depois, roupa depois, sábio bíblico só na forma estreita) vale sem assinatura. Também continua sem assinatura **FJ-01** (06/12), que segura todo código de menor.

---

## 3. Verificação por eixo

### 3.1 Avatar com roupa (pedido 6): f × g

**Fato novo para os dois.** A especificação (nível 2 da hierarquia), §11 item 2: "Níveis nomeados, conquistas por tempo de uso, ranking, ligas, streak. **Avatar personalizável**, roupas, temas ou cosméticos desbloqueáveis." O `AGENTS.md` resume como "Avatar, roupas, temas ou cosméticos desbloqueáveis", que é ambíguo e permitiu a leitura de f. O texto de cima não é ambíguo: avatar personalizável está na lista do que não construir. Há também uma **deriva entre `AGENTS.md` e a especificação** que n deve corrigir em qualquer caso.

**Quem fica:** g. Razões, em ordem:
1. Exige mudar §11 por escrito; o conselho não pode fazê-lo por leitura.
2. g mostra o mecanismo que I57 não alcança: investimento de identidade ("pôr um pouco de eu dentro do app"), contra d2 §3.2 item 6 (o app não deve cativar) e contra a imagem do mundo como visita.
3. Não há hipótese de **benefício**; H-P3 de f é hipótese de dano.
4. Custo de arte, revisão de pele e roupa (h, d2) e de imagem corporal (r) cai em J12, que já carrega o céu.

**O que fica de f:** a separação **viajante = a pessoa; Protagonista = companheira de história**. f e g concordam aqui, e é boa: a pessoa nunca é desenhada como "quem estava no escuro" (r, d2). Proponho um detalhe que resolve o que o avatar resolveria sem escolha: o viajante é uma **silhueta com capa e lamparina**, numa cor do tema, sem tom de pele, sem gênero marcado e sem rosto detalhado. Ninguém precisa "se escolher" para se reconhecer, e ninguém fica de fora por cor de pele **[H; c e h]**.

**Se o fundador quiser o avatar agora [F]:** muda §11 item 2 por escrito ("Avatar com aparência toda aberta desde o primeiro uso; continua proibido o desbloqueável"); I57 de f inteiro; sai do protótipo o vermelho de ajuda do boné; e "uma entra, uma sai" (f §6.4: Perguntar fica sob o corte de 3 semanas sem prorrogação).

### 3.2 Céu 3D, planeta e casa

Coerente com §11 item 23 em CSS. Concordo com f (condições de §3.5) e com g (o céu 3D é o primeiro a sair se J6 atrasar). Três correções que vêm do protótipo, todas já previstas por f ou c e não cumpridas nele:
- A órbita do protótipo é um anel regular (5 mundos a 72° numa elipse única): fere CM-03 e a condição (1) de f. Raios, inclinações e espaçamento desiguais.
- O cartão do céu mostra "Faltam N Paradas" e uma barra de porcentagem: fere I55 (mundo de longe sem progresso) e o próprio I58 (nunca no céu, nunca porcentagem).
- Faltam "Voltar para casa", "Ver como lista" e a Árvore; as abas são "Céu · Jornada · Eu", não "Hoje · Mapa · Minha Árvore · Eu" (c item 4, decidido para J6). "Jornada" não é aba: é o cartão de dentro do mundo.

**Ponto de risco que ninguém ligou a esta rodada:** RN-139 item 3 diz que "tema escuro com traço fino de luz é a hipótese de maior risco" de legibilidade ao sol. O céu noturno (`#101a33`) é exatamente isso. Pode valer para o Mapa (é Moldura); nunca para a Lição nem para a Abertura **[H; teste de RN-139 item 11]**.

### 3.3 Pontos, objetivo, fases e "quanto falta" (pedido 8)

f e g concordam em **A sem pontos**. g acrescenta a condição que eu adoto: **o destino é uma capacidade na vida**, escrito pelo editor ("Fazer as contas da feira sem medo"), nunca identidade nem virtude; "faltam N paradas para o fim deste caminho" fica ao lado; a Formatura (glossário) oferece **"seguir sem o app" primeiro** e a próxima Trilha depois, sem selo.

Do protótipo, para n e c:
- A tela "Jornada" põe "Formatura de {Trilha}" como manchete e a capacidade embaixo. Inverter: a capacidade é a manchete.
- Número de 40 px e "3 de 6" por fase: I5 reescrito admite só "faltam N", nunca "X de Y". "Concluída" na fase é o estado que RN-139 nega à Região; para Trecho, n decide, mas a recomendação é "feito" na Parada e nada no Trecho.
- Bandeira de chegada em `#b42318`: vermelho é só da ajuda (RN-139 item 7).
- **"Pontos de luz"** (opção B) tem de sair em qualquer cenário: a luz do Evolum é dada (I56, D2-M1, Sl 119:105 lido por d2); chamar pontos de "luz" ensina que a luz se ganha. Se B um dia entrar, o nome é neutro e nunca tirado das imagens da casa (Água, lamparina, Jardim).

Destino escrito é **conteúdo**, não Moldura: fica nas duas versões do teste da moldura. "Faltam N" e o desenho das fases são Moldura: só no braço "jogo" (f e g).

### 3.4 Abertura: forma, frequência, lugar

Coerente: f §3.1 a §3.3 com a correção de §1.3 itens 1, 2 e 6. Confirmo a frase nova de X3 pedida por f, com a redação de §1.3 item 1: "no máximo um Bloco opcional por Dia e **uma unidade de fé por Dia**: a Abertura de fé usa uma fonte que o Bloco de fé do mesmo Dia declara". X3 não é reaberto.

Da tela do protótipo ("Antes da lição"): dois botões ("Começar a lição" e "Pular") contra a decisão de um botão só (f, c, d2-A2); texto letra a letra (`typed`, 28 ms por caractere) contra f §3.6 e contra quem lê devagar; Lexend do Google Fonts (c item 24); rótulo "**Na Torá** · Levítico" sem assinatura `jewish` (d2-A6); Pirkei Avot 4:1 na tela, que f §3.9 proíbe até a família ver sem `jewish`.

### 3.5 Quem fala: Guia, narrador, Voz da fonte

Tratado em §4, porque inclui o pedido 9.

### 3.6 Proporcionalidade da governança: f (8 + 4 + 2 invariantes) × g (metade como checklist)

Regra que uso: **Nível 0 quando protege pessoa, fé ou tradição de terceiro e é barato testar; checklist quando é preferência de desenho que o teste da moldura pode derrubar.**

| Invariante | f | g | Fica |
|---|---|---|---|
| I49 Abertura sem rastro | 0 | 0 | **0** |
| I50 fonte nomeada, sem IA, unidade de fé | 0 / 1 | 0 / 1 | **0** no schema e lint (com a redação de §1.3), **1** na fidelidade |
| I51 Cabala nunca em menor | 0 | 0 | **0** |
| I52 onde não há Abertura de fé | 0 | 0 | **0** |
| I53 Abertura para menor | 0 / 1 | 1 | **0** no schema (`tradition` restrita), **1** na origem |
| I54 sábios e figuras bíblicas | 0 | 0 | **0**, com o texto novo de §4.3 |
| I55 céu = Mapa | 0 | checklist | **Partido:** Nível 0 para "casa desenhada do `TreeState`", "mundo só com pack publicado", "mundo de longe sem progresso" e "o céu nunca abre o Mapa das Sefirot" (protegem I38, I6 e a promessa de não ter silhueta de coleção). **Checklist** até P9 para estrela, contagem ≠ 10, assimetria e "nada acima da casa", com assinatura `jewish` antes de arte pública (como já disse m em 06/12 sobre d1). Lint de "céu": fora até F-M20 |
| I56 lamparina dada | 0 | 0 | **0** |
| I10, I6, I43 reescritos | 0 | 0 | **0** |
| I57 avatar | condicional | não escrever | Não escrever até F-M9 = sim |
| I58 destino e "faltam N" | condicional | — | Escrever se F-M11 = A, com a condição de g |
| I59 Voz da fonte (novo, §4.3) | — | — | Condicional a F-M18 |

### 3.7 Pontos cegos desta rodada

1. **A fala de Deus na boca de um homem.** Lv 19:35-36 termina em "Eu sou o SENHOR, vosso Deus, que vos tirei da terra do Egito" (19:36b), que d2 leu como o centro do texto (o indicativo antes do imperativo). Com Moisés no balão, ou se corta 19:36b (e se perde o que fazia o texto ser bom), ou o "Eu sou o SENHOR" sai da boca de Moisés. As duas saídas são ruins (§4).
2. **Mascote de mundo.** O protótipo dá **um** personagem bíblico fixo a cada mundo (Salomão em Renovar a Mente, Moisés em Raciocínio, Tiago em Conviver, Paulo em Antes de clicar). Um rosto que volta sempre no mesmo lugar é mascote, que §11 item 26 proíbe, mesmo dizendo só texto.
3. **Prosperidade pelo figurino.** Salomão com diadema dourado no mundo do dinheiro (d2, 06/12: "Salomão guia de finanças, o rei mais rico" é pregação de prosperidade em forma de mascote).
4. **Infantilizar o adulto.** Retrato de figura bíblica em desenho simples pode soar, a um adulto de 50 anos, como material de escola dominical (RN-139 item 10; H-M2 de a) **[H]**.
5. **Representação étnica.** Moisés, Salomão, Paulo e Tiago são judeus do antigo Oriente. Retratos europeizados ferem d2-M5 (cor e rosto) e, para Paulo e Tiago, apagam que eram judeus, o que é uma forma visual de supersessionismo (I29) **[H; h e `jewish`]**.
6. **Arte por IA.** I15 e §11 item 4 falam de texto. Rostos de figuras bíblicas gerados por IA não estão cobertos; FJ-16 (política de IA no ateliê) existe e deve valer aqui antes de qualquer retrato **[V]**.
7. **Ninguém do público real**, terceira rodada seguida (g, contradição 6). Continua sendo a ausência mais grave.
8. **Conversa de origem indisponível.** Não consegui conferir, em `TodaAConversa.txt`, o que o fundador disse antes sobre Cabalá, personagens e pontos. Se lá houver algo que contrarie os pedidos de hoje, a assinatura deve resolver.

---

## 4. O pedido 9: personagem bíblico dizendo a passagem

### 4.1 O que se pede e o que o assistente prototipou

"O ideal é aparecer um sábio falando, pode ser um personagem da Bíblia, Torá etc." No protótipo: depois do gancho do Guia, um toque no cartão da fonte troca o Guia por um retrato original de figura bíblica, que diz no **mesmo** balão de nuvem só o texto recontado, com a referência e a marca "texto recontado" (camada `source` de RN-120, nunca `imagined`). Sábios judeus não viram personagem; no cartão fica o nome de quem disse.

### 4.2 Posições por analogia (nenhuma das três vozes leu o pedido) [H]

| Voz | O que já disse | Leitura por analogia |
|---|---|---|
| **d2** | 08/12, D2-A7: "voz de narrador, sem personagem: nem Guia nem Protagonista leem, comentam ou aparecem na Abertura de fé". 06/12, D2-B1: figuras bíblicas "não são guias de Trilha nem mascotes; aparecem só na Camada de fé, por narrador, **com falas apenas do texto**, '(adaptado)'". Razões contra rosto bíblico: (1) inventar fala é acrescentar à Escritura; (2) guia bíblico puxa para prosperidade; (3) mascote desgasta o sagrado; (4) figuras da Bíblia hebraica exigem `jewish` (D2-B3). Alternativa dele: uma **contadora de histórias** não bíblica (06/12 §4.3) | A forma estreita respeita (1), porque só há texto do cânon, recontado e assinado. (2) e (3) dependem de desenho: proibir figurino de riqueza e proibir personagem fixo por mundo. (4) fecha as figuras do Antigo Testamento até `jewish`. O ponto que só d2 pode confirmar: se "por narrador" em D2-B1 exclui o retrato que fala. A contadora de histórias continua sendo a alternativa que d2 prefere |
| **hb** | "Sem personagem do jogo" na Abertura; Pitágoras apresentando versículo mistura culto pitagórico e Escritura; `context_line` diz "quem fala, a quem, em que situação" | O autor da passagem **não é** personagem do jogo; o retrato é a `context_line` desenhada. hb provavelmente aceita se não houver Guia na tela e se a figura não for "herói" de coleção (§1.4: nada de colecionar). Para Provérbios, só Salomão onde o texto o põe como autor (Pv 1:1; 10:1; 25:1); Pv 22:17–24:34 são "palavras dos sábios", Pv 30 é de Agur, Pv 31 de Lemuel **[V hb]**. Eclesiastes fala como Coélet; ligar o retrato de Salomão a ele é tradição, não texto |
| **t** | Nenhum sábio judeu como personagem; a voz da tradição é "o texto com o nome de quem o disse" | O pedido 9 já cumpre para os sábios. Moisés é *Moshe Rabbenu*: um retrato dele dizendo a Torá num app cristão é, para um leitor judeu, o caso mais sensível de todos. Até `jewish` assinar, fora |

**Conclusão por analogia:** as três vozes aceitariam, no máximo, a forma estreita abaixo; nenhuma aceitaria o protótipo como está. Isto é **[H]** até d2 e o Revisor evangélico confirmarem por escrito.

### 4.3 A forma estreita: "Voz da fonte"

**I59 · Voz da fonte (condicional a F-M18) — Nível 0 no schema e no lint; Nível 1 na arte.** Proposta de texto para n:

1. **Quem.** Só o **autor humano** a quem o próprio texto atribui as palavras (Paulo nas cartas que levam o nome dele; Tiago em Tiago; Salomão nos trechos de Provérbios que o texto lhe atribui). Nunca Jesus, Deus, anjos (§11 item 26); nunca um texto em que Deus fala em primeira pessoa (Lv 19:36b, Êx 20:2, "assim diz o SENHOR" dos profetas); nunca o narrador bíblico atribuído a um personagem.
2. **O quê.** Só o Texto recontado assinado (RN-53), com `speech_kind: source`, `reference` visível e a marca "texto recontado"; no máximo o Versículo-chave "(adaptado)". Nenhuma fala `imagined`, nenhuma reação, nenhuma frase de ligação ("Oi, eu sou Paulo"). "Ler na sua Bíblia" na mesma tela.
3. **Onde.** Só na primeira tela da Lição com Abertura de fé (e, se o fundador quiser depois, na História). Nunca no Mapa, no céu, no cartão do mundo, em Hoje, no Caderno, no Guardião, em notificação, na ajuda, em Eu.
4. **Sem mascote.** O retrato acompanha **o texto**, não o mundo: nenhum mundo tem "seu" personagem bíblico; a mesma figura não aparece em Dias seguidos da mesma Trilha **[H no número]**; sem nome de Guia, sem "Quem é este guia?", sem pose, sem expressão que reage à pessoa, sem animação de fala, sem digitação letra a letra.
5. **Sem Guia na mesma tela** (I43). O balão da Voz da fonte não é de nuvem: é um quadro sóbrio, diferente do balão do Guia. Uma figura bíblica falando de dentro de uma nuvem lembra "falar do céu", o que d2-M7 quer evitar e que, para parte do público evangélico, pode soar como fala de mortos (Dt 18:11) **[H, D2 por analogia]**.
6. **Arte.** Retrato estático, desenhado por pessoa com licença escrita (RN-139 item 9, FJ-16), sem IA; traços do antigo Oriente, nunca europeizados; sem coroa, ouro ou sinal de riqueza; sóbrio o bastante para adulto (RN-139 item 10). Revisão: `biblical_evangelical`, c, h; com figura da Bíblia hebraica, também `jewish` sob Veto.
7. **Voz.** Áudio humano gravado, leitura sóbria (voz do "vizinho sábio" de hb), não interpretação teatral de personagem; texto sempre no DOM.
8. **Quem não vê.** Perfil de menor sem as duas chaves de RN-130 (sem Camada de fé, não há Voz da fonte). Com as chaves, só o conjunto do educador cristão de crianças (FJ-08).
9. **Figuras do Antigo Testamento** (Moisés, Salomão, Davi, José): só depois de F-10 `jewish` nomeado e de assinatura dele (D2-B3). Até lá, só Novo Testamento.
10. **Sábios judeus, nunca** (t). A frase fica no cartão com o nome de quem disse.

**I54 reescrito:** "Nenhum sábio judeu é personagem, em forma nenhuma. Nenhuma figura bíblica é Guia, avatar, mascote, personagem de mundo ou fala `imagined`; Jesus, Deus e anjos nunca têm rosto, voz nem balão. A única aparição permitida de figura bíblica fora da História narrada é a Voz da fonte (I59), se decidida." RN-122 e §11 item 26 ganham a mesma remissão.

### 4.4 A tela que concilia f, r, o fundador e o pedido 9

1. **Chegada ao mundo** (cartão do mundo, Moldura): o Guia diz o gancho em balão de nuvem **já aberto**, `imagined`, rotulado, terminando em pergunta (g). É o "quando ela entra, um sábio falando" do pedido 7. Botão "Continuar: {Parada}" (c: dois toques da casa ao Dia).
2. **Primeira tela da Lição** (Abertura): se a fonte é de fé e cabe na Voz da fonte, o retrato do autor diz o recontado no quadro sóbrio, **já aberto**, com áudio; embaixo, a ponte e um botão "Começar a lição". Se não cabe (Antigo Testamento sem `jewish`, fala de Deus, Avot), voz de narrador, texto à vista, mesma ponte, mesmo botão. Sem Guia nesta tela.
3. Se a Abertura não é de fé, o Guia pode dizê-la no balão (f §3.6 item 2), com a correção de §1.3 item 2.

Isso resolve a "perda" que f declarou em §3.6 (o fundador não teria o sábio falando na Abertura de fé): passa a ter, na forma que a Escritura tolera. E dispensa o cartão fechado de r: o texto fica visível, como o fundador pediu, e o cuidado com quem tem trauma religioso continua por I52, pela alternância e por P-g1.

### 4.5 Onde entra no plano

- **Fase 0:** sem retrato. Dia 1 (Rm 12:1-2, Paulo) seria candidato, mas o retrato exige ilustrador, Revisor evangélico e confirmação de d2, e a fase 0 já depende de F-10. Narrador com áudio humano tocado ao abrir (g §3.3). Se tudo estiver assinado até o corte de J11, o fundador pode incluir o Dia 1 **[F]**; não recomendo pôr no caminho crítico.
- **Teste familiar:** com os adultos, textos do Novo Testamento; nunca com crianças sem as chaves.
- **Hipótese nova (pré-registro de J14) [H]:** H-P5 "a Voz da fonte ajuda quem lê pouco a guardar a passagem sem virar autoridade do app". Confirma: a pessoa reconta a passagem e diz de onde vem ("é de Paulo, na carta"). Derruba: diz "o Paulo do app falou..." sobre algo que não está no texto; reconhece a figura como "a do mundo X"; um adulto diz "é coisa de criança"; um relato de "parece culto" (P-g1 já cobre).
- **Nota sobre I49:** como a Voz da fonte apresenta conteúdo de fé, ela não é Moldura e não muda com RF-56; aparece igual nos dois braços. Por isso o teste da moldura não a testa; só H-P5 e o relato livre.

---

## 5. Manter, cortar, corrigir

### 5.1 Manter

- Síntese f nas convergências (§2.1 a §2.3) e nas decisões §3.1 a §3.11, §3.14 a §3.16, com as correções abaixo.
- g: régua das três perguntas (§3.1); destino como capacidade (§3.2); "o sábio do balão pergunta, não sentencia" (Nível 1, só para o Guia; a Voz da fonte diz o texto); P-g1 a P-g6, V-g1 a V-g5, D-g1 a D-g3; teste de papel da volta para casa nesta semana (§7.4).
- d1: Alternativa A; AB-01 a AB-09 e CM-01 a CM-07 como RN (CM com o corte de nível de §3.6).
- d2: D2-A1 a A13, D2-M1 a M8; D2-B1 e B3 de 06/12 como base do I59.
- r: "da pergunta à descoberta"; nada de "perdido", "escuridão", "sozinho" na tela de menor; ajuda com palavra.
- c: Abertura fundida; quatro abas; lista sempre; andar por toque.
- a: congelamento "uma entra, uma sai"; três Aberturas na fase 0; D-2 estendido à Moldura.

### 5.2 Cortar ou adiar

| O quê | Por quê | Até |
|---|---|---|
| Avatar personalizável | §11 item 2; g §3.4 | P9 e V-g5, ou decisão escrita |
| Pontos (opção B) | I48; g §3.5 | V-g4 |
| "Pontos de luz" (nome) | I56, D2-M1 | Para sempre |
| Figuras do Antigo Testamento na Voz da fonte | D2-B3; t | `jewish` nomeado e assinando |
| Moisés com Lv 19 | Fala de Deus na boca de homem; corte de 19:36b | Para sempre nessa forma |
| Personagem bíblico por mundo | Mascote (§11 item 26) | Para sempre |
| Avot e qualquer fonte rabínica na tela, inclusive no protótipo da família | f §3.9; t | `jewish` e §11 item 7 mudado |
| Andar arrastando, giro contínuo | f §3.5; a | Fase 2 ou J12 com folga |
| Cabalá nas Aberturas | Unanimidade | Alternativa B na fase 2, se ele quiser |
| Pergunta "Para pensar" na Abertura | c item 14 | Fim natural, sem campo |
| Texto letra a letra | f §3.6; leitura lenta | Para sempre |

### 5.3 Corrigir antes de especificar (para n)

1. I50 com a redação de §1.3 item 1; Dia 1 com Rm 12:1-2 como Abertura e o Contexto da História remetendo a ela.
2. I49: "igual" = mesmo texto e mesmo áudio (§1.3 item 2).
3. I54 reescrito (§4.3); I59 condicional; RN-122 e §11 item 26 com remissão.
4. I55 partido em Nível 0 e checklist (§3.6); lint de "céu" retirado até F-M20.
5. §11 item 2: alinhar `AGENTS.md` ao texto da especificação ("Avatar personalizável"); se F-M9 = sim, reescrever os dois.
6. I58 com destino como capacidade, "seguir sem o app" primeiro, citando o glossário de Formatura; só "faltam N", nunca "X de Y", porcentagem ou "Concluída" no Trecho.
7. RN-142: o viajante é a pessoa; o Protagonista é companheira de história; arco na tela "da pergunta à descoberta"; item 2 reescrito pela fórmula de d2 (lamparina fixa, caminho iluminado). E-27 e FJ-06 ajustados. §11 item 28 ("Guias além de...") diz que a Voz da fonte não é Guia.
8. RN-139 item 7 citado no checklist do protótipo: nenhum `#b42318` fora da ajuda (bandeira, boné).
9. Glossário: Abertura (`opening`), casa, mundo, viajante, Voz da fonte, "telas da moldura" (f §3.4).
10. Lista de correções do protótipo para c (não é especificação, mas o protótipo é o que o fundador vê e aprova): órbita irregular; nada de "faltam" ou barra no céu; abas da especificação; "Voltar para casa" e "Ver como lista"; tela de volta; um botão na Abertura; sem letra a letra; Renovar a Mente sem Guia (narrador); rótulo "Levítico", não "Torá"; Avot fora; Voz da fonte só nos textos de §4.3; "Pontos de luz" fora; fonte do sistema no lugar de Lexend; letra mínima de 14 e 16 px.

---

## 6. O que g acrescentou a f, e como integrar

| g acrescenta | Integra-se como |
|---|---|
| Destino como capacidade na vida | I58, condição de F-M11 |
| Avatar e pontos fora até P9 | F-M9 e F-M11, recomendação do conselho |
| "O sábio do balão pergunta" | Checklist de falas (Nível 1) para Guias |
| Áudio por padrão na primeira tela | RF-10 CA2: [Ouvir] toca ao abrir, desligável **[H]**; testa a hipótese "ler é difícil" |
| Desenhar a volta antes da ida | Pendência 3 (§8), antes de J6 |
| Pedidos 5 a 8 como hipóteses do braço "jogo" | Pré-registro de J14 |
| Frase de ordem ("o mundo é bonito para que a saída seja desejável, não para que a permanência seja agradável") | F-M19 e acréscimo à constituição (§7.1) |
| D-g1: Revisão 3.2 até 22/12, senão J6 parte da 3.1 com três mudanças | Acordo AM-27 |
| Só 7 [F] agora | Adotado em forma: §9.1 tem nove, porque o fundador fez dois pedidos (roupa e personagem bíblico) que precisam de resposta dele |

Onde g e f não divergem de fato: g aceita o céu 3D com a condição a mais de J6 no prazo; f já o tinha como primeiro corte. Onde g erra pouco: a "formatura" já oferece "seguir sem o app" no glossário; o que falta é a ordem e o destino escrito, não a ideia.

---

## 7. A voz do D2

O D2 dá o critério da rodada: **a Abertura é a Água da Lição, não a isca**. g estende: **o mundo de ideias é a Água do Mapa**. Confirmo os dois. O que entra como [D2]:

- D2-A1 a A13; D2-M1 a M8 (com M7 voltando a ser [F]).
- **D2-B1 e B3 (06/12) como base da Voz da fonte**: só Camada de fé, só texto, "(adaptado)"; Bíblia hebraica com `jewish`.
- O caso Lv 19:36b como argumento do próprio d2 contra o retrato que fala texto em que Deus fala.

**Leituras por analogia que g pediu que eu confirmasse com d2 [H]:** pontos por Lição são mérito na tela, mesmo fora da fé (concordo; nada a confirmar, porque B não entra); avatar todo aberto é "dado, não ganho" e d2 talvez o aceitasse (provável, mas o argumento de "não cativar", do próprio d2, pesa mais); balão do Guia fora da fé não é tema de d2 (concordo). **A pergunta nova que só d2 responde:** D2-B1 diz "por narrador"; a Voz da fonte é um retrato, não um narrador. d2 aceita? Se não, a alternativa dele (a contadora de histórias não bíblica) entra no lugar, com as mesmas regras de voz.

**A tensão que d2 não resolve** (Abertura de fé diária × "sermão antes da sopa") continua sem solução e vira P-g1. A Voz da fonte pode aumentá-la: um rosto bíblico falando antes da conta é mais "culto" que um texto. H-P5 e P-g1 vigiam.

---

## 8. Pendências (ordenadas pelo que bloqueia primeiro)

1. **Decisões de §9.1 pelo fundador, por escrito.** Bloqueiam J0 (Revisão 3.2) e J6.
2. **FJ-01** (06/12) continua sem assinatura: bloqueia todo código de menor, e com ele a "história para começar".
3. **Teste de papel da volta para casa** com um adulto do público real (g §7.4), esta semana, antes da Revisão 3.2. Não bloqueia nada; informa tudo.
4. **F-10:** Revisor evangélico (bloqueia as Aberturas dos Dias 1 e 2 e qualquer Voz da fonte); Revisor judeu (bloqueia Avot, Talmud, figuras do Antigo Testamento, rótulo "Torá", arte pública do céu).
5. **Revisão 3.2 (n)** com §5.3, até 22/12 (D-g1).
6. **d2 e Revisor evangélico confirmam ou recusam a Voz da fonte** por escrito, antes de qualquer retrato (§4.2).
7. **Textos das três Aberturas da fase 0** reescritos do zero por pessoa, olhando a fonte (os do protótipo são rascunho de IA, I15).
8. **Destino de Renovar a Mente** em uma frase de capacidade (editor).
9. **Parceiro não confessional** para a fase 0 (F-M14).
10. **Pré-registro de J14** com H-A1 a H-A3, H-M1 a H-M3, H-P1 a H-P5, P-g1 a P-g6, V-g1 a V-g5, leitor de fora.
11. **Ilustrador e política de IA no ateliê** (FJ-16), antes de qualquer retrato bíblico ou arte de céu.
12. **Jurídico:** distância de *O Pequeno Príncipe* (obra em domínio público no Brasil é hipótese a conferir; traduções, ilustrações e marca têm titulares próprios) **[V jurídico]**.
13. **Atualizar `decisoes-do-fundador.md`** depois da assinatura (só o fundador assina).

---

## 9. Decisões [F]

### 9.1 Decidir agora (ordem: o que bloqueia primeiro)

| Ordem | # | Decisão | Recomendação do conselho | Bloqueia |
|---|---|---|---|---|
| 1 | **F-M13 + F-M19** | Guarda de escopo e frase de ordem | **Sim:** "uma entra, uma sai" até a primeira Lição usada por adulto do público real; D-5 (06/03/2027) sem prorrogação; assinar a frase "o mundo é bonito para que a saída seja desejável, não para que a permanência seja agradável" como critério de todo pedido de Moldura | Tudo o que é novo |
| 2 | **F-M11** | Pontos, objetivo, fases, quanto falta | **Opção A** com destino escrito como capacidade na vida; Trechos com nome de lugar; "faltam N paradas" só dentro do mundo; Formatura com "seguir sem o app" primeiro; **sem pontos** (B só por V-g4, depois de P9, e nunca com o nome "pontos de luz") | J6, I5, I58 |
| 3 | **F-M6** (+ F-M7, F-M8) | Modelo do Mapa | **Céu = Mapa** com a casa (Árvore real) e um mundo por Trilha; planeta dentro do mundo; CSS 3D só se J6 couber no prazo, com fallback plano; andar por toque e setas agora, arrastar depois | J6 |
| 4 | **F-M1 + F-M2** | Forma e frequência da Abertura | Abertura na primeira tela da Lição, um botão; todo Dia tem Abertura, fonte religiosa só com encaixe honesto; fase 0 com Dias 1 (Rm 12:1-2), 2 (José) e 8 (história, Dia de Guardião) | J6 (player), J11 |
| 5 | **F-M10 + F-M18** (nova) | Quem fala | Guia fala o gancho na **chegada ao mundo**, em balão de nuvem já aberto, terminando em pergunta. Na Abertura de fé: **aceitar em princípio a Voz da fonte na forma estreita de §4.3** (autor humano, só texto recontado, sem Guia na tela, sem personagem por mundo, Antigo Testamento só com `jewish`, nunca fala de Deus, nunca menor sem chaves), **condicionada à confirmação escrita de d2 e do Revisor evangélico**; fora da fase 0; sem ela, narrador com áudio | J6, J7, J12 |
| 6 | **F-M3 + F-M17** (+ F-M4) | Cabalá e fontes judaicas | Cabalá **fora** das Aberturas (Alternativa A); assinar o acréscimo de d1 ao item 6 da constituição; nada judaico rabínico na tela, nem na família, sem `jewish`; mudar §11 item 7 quando o Revisor judeu for nomeado | J0 (I6, constituição) |
| 7 | **F-M12** | Botão de ajuda | **Pílula "Ajuda"** branca com texto vermelho no topo, mesma posição em toda tela; comparar com a barra de baixo no teste de achar; ícone sem palavra, nunca | J6, J10 |
| 8 | **F-M9** | Roupa do viajante | **Fora até P9** (g); viajante = a pessoa, silhueta com capa e lamparina, sem tom de pele; Protagonista = companheira de história. Se quiser agora: mudar §11 item 2 por escrito, I57 inteiro e tirar algo do mesmo custo | J8, J12, §11 |
| 9 | **F-M14** | Parceiro não confessional na fase 0 | **Sim, como condição** para as Aberturas de fé irem ao público (sem ele, H-A2 não é testada) | Recrutamento da fase 0 |
| — | **F-10** (aberta desde 29/11) | Nomear Revisores evangélico e judeu | Antes de escrever a terceira Abertura de fé | Fase 0, toda fonte judaica, Voz da fonte |

### 9.2 Ratificar em bloco pelo padrão do conselho (podem esperar a fase 0)

| # | Padrão |
|---|---|
| F-M5 | Na tela, "da pergunta à descoberta"; "da escuridão à luz" só como nome interno |
| F-M15 | Avot 4:1 em "Sobre o Evolum" e na entrada, só depois de `jewish` |
| F-M16 | Três tipos de mundo só como metadado editorial |
| **F-M20** (nova) | Nome da tela: a aba continua "Mapa"; o título não é "Céu de ideias" (d2-M7); sugestão "Mundos de ideias". Sem lint de "céu" até ele decidir |
| F-M7, F-M8 | Como em F-M6 |
| Pergunta de r | "Começar direto pela lição" como preferência: fora do MVP, até d2 confirmar que não é "ocultar a fé" |

---

## 10. Acordos finais desta rodada

Numerados **AM** (acordos do mundo). [F] marca o que precisa de ratificação escrita.

1. **AM-01** O Mapa é o céu: a casa (Árvore real, de `TreeState`) no centro e um mundo por Trilha em volta; o planeta é a vista de dentro de um mundo. Nenhum dado novo; I38 vale. [F]
2. **AM-02** Visto de longe, um mundo só tem dois estados: normal e "Sugerido". Nenhum número, barra ou brilho de progresso no céu, na casa ou na Árvore.
3. **AM-03** Mundo só aparece com pack publicado para a Faixa; nada de "em breve".
4. **AM-04** "Voltar para casa" e "Ver como lista" sempre visíveis; abas Hoje · Mapa · Minha Árvore · Eu.
5. **AM-05** A volta para casa é desenhada antes da ida e termina no convite à Missão (adulto) ou a contar a alguém (menor).
6. **AM-06** Céu 3D só em CSS, com órbita irregular, sem giro automático, plano no Modo calmo, alternativa de toque; WebGL e bibliotecas 3D, não. Sai primeiro se J6 atrasar.
7. **AM-07** A lamparina está acesa desde o primeiro uso, não cresce, não apaga; o caminho iluminado é a projeção das Paradas feitas. Nada que se ganhe leva o nome de "luz".
8. **AM-08** O viajante é a pessoa; o Protagonista é companheira de história; na tela, o arco é "da pergunta à descoberta". [F]
9. **AM-09** A Abertura ocupa a primeira tela da Lição, com um botão; nada sobre ela é gravado, medido ou perguntado, nem "só para o teste".
10. **AM-10** Todo Dia tem Abertura; fonte religiosa só com encaixe honesto e `context_note` assinado; uma unidade de fé por Dia (X3 com a frase nova). [F]
11. **AM-11** Nenhuma Abertura de fé em Dia sensível, de Guardião, no check-in, na ajuda, no Cuidado, no Protocolo P; check-in e Portão vêm antes; no Dia com Aquecimento, a Abertura vem depois dos itens medidos.
12. **AM-12** Menor sem as duas chaves recebe "uma história para começar" que nunca é texto religioso com a fonte apagada.
13. **AM-13** Nenhum texto de Abertura redigido por IA; os do protótipo são rascunho e não vão para `content/`.
14. **AM-14** Cabalá fora das Aberturas e de todo Perfil de menor; I6 reescrito sem exceção de pasta. [F]
15. **AM-15** Nenhuma fonte judaica rabínica na tela, nem na família, sem assinatura `jewish`; rótulo pela tradição ("Levítico"; "Mishná, Pirkei Avot"); nenhum complemento cristão depois de fonte judaica.
16. **AM-16** Nenhum sábio judeu vira personagem, em forma nenhuma.
17. **AM-17** Figuras bíblicas nunca são Guia, avatar, mascote, personagem de mundo nem fala `imagined`; Jesus, Deus e anjos nunca têm rosto, voz ou balão.
18. **AM-18** A Voz da fonte, se decidida, segue I59 inteiro e só entra depois de d2 e do Revisor evangélico confirmarem por escrito. [F] [H] [D2 por analogia]
19. **AM-19** O Guia fala na chegada ao mundo, em balão de nuvem já aberto, `imagined` rotulado, terminando em pergunta; nunca na mesma tela de uma fonte de fé.
20. **AM-20** Áudio humano em toda Abertura; [Ouvir] toca ao abrir, desligável [H]; nada de texto letra a letra.
21. **AM-21** Destino de cada Trilha escrito como capacidade na vida; "faltam N paradas" só dentro do mundo, nunca porcentagem, "X de Y", dias ou tempo; Formatura com "seguir sem o app" primeiro. [F]
22. **AM-22** Sem pontos até V-g4; XP continua congelado e sem leitor (I48). [F]
23. **AM-23** Sem avatar personalizável até P9 ou mudança escrita de §11 item 2. [F]
24. **AM-24** Ajuda: pílula com a palavra "Ajuda", mesma posição em toda tela, fora do contêiner animado, contraste AA; vermelho só nela. [F na posição]
25. **AM-25** Os pedidos 5 a 8 entram como braço "jogo" do teste da moldura (destino escrito nos dois braços; "faltam N", fases e balão só no "jogo"); a Voz da fonte, por ser conteúdo de fé, é igual nos dois.
26. **AM-26** Congelamento "uma entra, uma sai" até a primeira Lição de adulto do público real; D-5 sem prorrogação; nenhuma rodada nova do conselho sobre Moldura antes disso (D-g3). [F]
27. **AM-27** Se a Revisão 3.2 não fechar até 22/12, J6 começa pela 3.1 com três mudanças: Abertura na primeira tela, casa = Árvore, pílula "Ajuda" (D-g1).
28. **AM-28** Parceiro não confessional é condição para as Aberturas de fé irem ao público. [F]

### 10.1 Acréscimos propostos à constituição

- **Item 6, acréscimo de d1 §4.1** (Cabala fora das Aberturas, do Mapa de mundos e de todo menor). [F]
- **Item 16, segunda frase:** "O mundo do Evolum é bonito para que a saída seja desejável, não para que a permanência seja agradável." (g) [F]
- **Item novo (ou item 3, segunda frase):** "A Escritura abre a tarefa com a sua própria voz; nenhum personagem do jogo fala por ela, e ninguém põe palavras novas na boca de quem está no texto." [F] [D2]

---

## 11. Vozes que faltaram

| Voz | Por que faria falta | Bloqueia? |
|---|---|---|
| **d2, hb, t sobre o pedido 9** | Tratados por analogia (§4.2) | **Bloqueia a Voz da fonte**, não a fase 0 |
| **d2 sobre o balão de nuvem e o avatar** | f e g pediram | Não bloqueia (avatar fora; balão fora da fé) |
| **h** (analista social) | Tons de pele, roupa, rostos de figuras bíblicas, periferia como "escuro" | Bloqueia arte pública e o avatar, se vier |
| **r sobre imagem corporal e sobre retrato bíblico para quem tem trauma religioso** | Avatar (13–17); rosto da Escritura | Não bloqueia agora |
| **Revisor judeu real** (F-10) | Moisés, Torá, Avot, arte do céu | Bloqueia tudo o que é judaico e a arte pública |
| **O público real** | Terceira rodada sem ele | **Bloqueia P9.** Continua a ausência mais grave |

---

## 12. Síntese

O fundador pediu um mundo, e o conselho lhe deu um bom: uma casa que espera, mundos que se visitam, uma lamparina acesa desde o começo, uma porta de fé que não cobra pedágio e um caminho que diz quanto falta. Depois pediu que um sábio falasse, e que fosse alguém da Bíblia. Isso também cabe, se o sábio disser só o que o texto diz, com o próprio nome e a referência à vista, sem virar mascote de mundo, sem ganhar coroa de rei rico e sem pôr na boca de um homem a voz de Deus. A roupa e os pontos esperam o público real, porque prendem e ninguém de fora os pediu, e porque a especificação os proíbe até que ele assine o contrário. Falta o mais importante e o mais barato: desenhar a volta para casa, mostrar a Abertura do Dia 1 em papel a um adulto de verdade nesta semana e nomear quem revisa. O resto é calendário, e o calendário tem data: 06/03/2027.
