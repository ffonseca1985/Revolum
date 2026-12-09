# Parecer t (rodada 08/12/2026): Aberturas com Torá e Talmud, *lishmá* e o viajante que aprende com todos

> **Papel:** sábio da Torá e do Talmud (*talmid chacham*), conselheiro t. Simulação: não substitui um rabino ou educador judeu real, que tem Veto sobre conteúdo judaico (F-13, RN-54).
> **Data:** 08/12/2026. **Rodada:** `2026-12-08-mundo-de-ideias`, etapa 1.
> **Pergunta respondida:** as Aberturas (texto curto de fonte religiosa antes de cada Dia/Parada) podem usar Torá, Talmud, Pirkei Avot, aggadá e Mussar sem ferir *lishmá*, I7, I15, I29 e RN-53? Os exemplos Avot 4:1 e Avot 1:12 do briefing estão corretos e bem usados? Que outros textos servem para "se achar, se tornar melhor e saber raciocinar"? Como o viajante do mundo de ideias aprende com todos?
> **Fontes lidas:** briefing `00-pergunta-e-decisoes.md`; meu parecer `projects/conselho/t-sabio-tora-talmud.md` (§2 a §9); `docs/foundation/constitution.md` (itens 3, 4, 6, 11, 16), `manifesto.md`, `decisoes-do-fundador.md` (regra fundamental, F-02, F-03, F-05, F-09, F-10, F-13), `declaracao-de-fe.md` §3; `AGENTS.md` (invariantes e §11 "O que não construir", itens 2, 4, 7, 18); especificação `n-especificacao-implementacao.md` por `grep` (I6, I7, I15, I25, I29, I34, I43, RN-53, RN-54, RN-57, RN-120, RN-121, RN-130, RN-142, E-03, §11 item 7); `m-guru-verificacao.md` X2 e C-e.
> **Não disponível no contêiner:** `projects/log/` (inclusive `TodaAConversa.txt`); não consultei a conversa de origem. Não li `d1-cabalista.md` nem `hb1` a `hb4` nesta rodada; sobre a Cabalá, d1 responde.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese a validar; **[V]** conferir na fonte ou com o Revisor judeu antes de uso público; **[F]** decisão do fundador; **[D2]** ponto que nasce de recomendação do teólogo cristão d2. Sem marca: cito com segurança. Numeração de Avot pela Sefaria; capítulos 2 a 6 variam entre edições (m C-e, E-03).

---

## 1. Veredito em uma frase

A tradição judaica **aprova** que o estudo comece por algo que alegra e prende a atenção (Rabá abria a aula com uma graça, Shabat 30b) e aceita a motivação imperfeita como porta (Pesachim 50b), mas proíbe usar a Torá como "pá para cavar" (Avot 4:5): a Abertura pode ser porta, nunca isca medida por engajamento. Avot 4:1 e Avot 1:12 estão corretamente atribuídos e bem escolhidos, mas os dois têm uma segunda metade que o app não pode cortar em silêncio, e nenhum dos dois pode entrar na fatia sem mudar o §11 item 7 **[F]** e sem um Revisor judeu nomeado (F-10).

---

## 2. Premissas que eu questiono

### 2.1 "Primeiro chamar a atenção, depois o aprendizado" não é ideia nova nem estranha à tradição. O problema é outro

O fundador acerta a ordem. A tradição tem métodos próprios para abrir o estudo:

- **Shabat 30b:** Rabá, antes de começar a ensinar, dizia algo engraçado (*milta de-bdichuta*), e os alunos se alegravam; depois sentava com reverência e começava a lição. É o modelo exato de uma Abertura. Note: a abertura de Rabá **não era um texto sagrado**, era uma graça. O texto sagrado vinha depois, como lição.
- **Pesachim 115b e 109a [V a folha exata]:** na noite de Pessach, a mesa é tirada ou algo diferente é feito "para que as crianças perguntem", e distribuem-se grãos tostados e nozes às crianças para que não durmam e perguntem. A pedagogia é provocar a **pergunta** da criança, não entregar a resposta. (Isso é o princípio; o rito do Sêder não entra no app, ver §6.)
- **Shir HaShirim Rabá 1:1 (§8 em algumas edições) [V]:** a parábola (*mashal*) é comparada a uma vela de pouco valor com a qual se acha uma pérola perdida. A parábola não é a pérola; é a luz para achá-la.

O problema da proposta não é a ordem. São três:

1. **Frequência.** "Antes de cada tarefa", todo dia, um texto sagrado como entrada vira papel de parede. A Mishná alerta sobre isso para a oração: "não faças da tua oração algo fixo (*keva*)", isto é, mecânico (Avot 2:13, Rabi Shimon; 2:18 em outras edições). O estudo deve ter hora fixa; a palavra que toca o coração não pode virar rotina de tela. **[H]** Aberturas com fonte religiosa em parte dos Dias, alternando com pergunta, história da Protagonista ou caso real, tocam mais do que uma por Dia.
2. **Função.** Se a Abertura existe para "captar", alguém vai querer medir se captou (taxa de pulo, retenção depois da Abertura). Aí ela vira "pá para cavar" (§3.2) e fere I7.
3. **Mistura de fontes num mesmo gesto.** "Torá, Bíblia, Talmud, Cabalá" como uma única caixa de "ensinamentos transformadores" é exatamente a equivalência que a constituição item 6 proíbe ("nenhuma relação entre tradições é apresentada como equivalência"). Cada Abertura diz de que tradição vem, e as tradições não se revezam como sabores.

### 2.2 Os rótulos precisam ser exatos

No briefing, "Torá" e "Talmud" aparecem como categorias. Na prática:

| O que o texto é | Rótulo correto na tela | Quem assina |
|---|---|---|
| Lv 19:35-36 | "Levítico 19:35-36" (está na Torá, no sentido estrito; num bloco bíblico do app, o nome do livro basta) | `biblical_evangelical` |
| Pv 14:15, Pv 22:3 | "Provérbios ..." **Não é Torá** (é dos Escritos, *Ketuvim*). Não rotular como "ensinamento da Torá" | `biblical_evangelical` |
| Avot 4:1, Avot 1:12 | "Mishná, Pirkei Avot (Ética dos Pais) 4:1". **Não é Talmud**; é Mishná (c. 200 d.C.) | `jewish` (Veto) |
| Shabat 30b, Taanit 7a | "Talmud Babilônico, Shabat 30b" | `jewish` |
| Histórias hassídicas (Zussia, Simcha Bunim) | "Da tradição hassídica (séc. XVIII-XIX), recolhida por ..." **Não é Talmud** | `jewish` |
| Mussar (Salanter, Luzzatto, Lefin) | "Do movimento Mussar, séc. XVIII-XIX" | `jewish` |

Rotular errado é a forma mais comum de "frase motivacional sem dono" e é o primeiro sinal, para um leitor judeu, de que o texto foi apropriado.

### 2.3 O §11 item 7 e o F-10 bloqueiam hoje toda Abertura judaica

`AGENTS.md` §11 item 7 e a especificação (RN-54, m X2) dizem: "Outras vozes" judaicas e trilha judaica **fora da fatia**; o educador judeu entra quando elas entrarem. E F-10 está aberta: não há Revisor judeu nomeado. Portanto:

- Uma Abertura com Avot é bloco `tradition: judaica`, regime `estudo_fe`, exige `jewish` (RN-54). Sem Revisor judeu, fica `draft` e não sai no build (I14).
- Pôr Avot nas Aberturas da fatia **é mudar o §11 item 7**. Só o fundador pode **[F]**. Se mudar, a consequência é nomear o Revisor judeu antes do piloto (F-10 deixa de ser "aberta sem bloqueio").
- Sem essa decisão, as Aberturas da fatia só podem ser bíblicas (Texto recontado + Versículo-chave "(adaptado)", RN-53) ou não religiosas.

O protótipo já mostra Avot 4:1 e 1:12 como exemplo; está certo marcá-los como rascunho, mas o rascunho não pode virar o padrão sem essa decisão.

---

## 3. *Lishmá* × "chamar a atenção": o que a tradição diz

### 3.1 O que concede

- **Pesachim 50b:** "Que a pessoa sempre se ocupe da Torá e dos mandamentos, mesmo que não *lishmá*, pois do não-*lishmá* chega ao *lishmá*." Começar pelo interesse, pela curiosidade ou pela graça é legítimo.
- **Maimônides, introdução ao cap. *Chelek* (Comentário à Mishná, Sanhedrin 10), e *Hilchot Teshuvá* 10:5:** a escada das motivações que sobe até o estudo por amor. O andaime é aceito; precisa ser desmontado.
- **Shabat 30b:** a graça antes da aula (§2.1).
- **Avot 3:9 (3:11 em outras edições), Rabi Chanina ben Dossa:** "Aquele cujo temor do pecado precede a sua sabedoria, a sua sabedoria perdura." Há fundamento para pôr algo que forma o coração **antes** da técnica. A ordem do fundador tem respaldo.

### 3.2 O que proíbe

- **Avot 4:5 (4:7 em outras edições), Rabi Tsadoc:** "Não faças delas [as palavras da Torá] uma coroa para te engrandecer, nem uma pá para cavar com ela." E **Avot 1:13, Hillel:** "quem se serve da coroa passa." Usar o texto sagrado como ferramenta para outro fim (lucro, prestígio, métrica) é o que a tradição condena.
- **Avot 1:3, Antígono de Socó:** não servir visando recompensa.

### 3.3 A linha entre porta e isca, em regras de produto

A Abertura é **porta** quando:
1. pode ser pulada sem custo e sem rastro (F-05, I7);
2. não é medida: sem evento de "Abertura vista", sem taxa de pulo, sem teste A/B de qual texto "prende mais" (I7, RN-91 por analogia: abrir não registra);
3. o texto é escolhido pelo que ele ensina sobre o tema do Dia, não pelo efeito;
4. o texto é inteiro o bastante para falar por si (§4.3), e não é recortado até virar slogan;
5. termina apontando para a ação (raiz, Missão), não para a emoção: "Não é o estudo o principal, mas a ação" (Avot 1:17).

Vira **isca** (e, na linguagem da Mishná, "pá para cavar") quando:
- é otimizada por engajamento ou retenção;
- é cortada para caber na conclusão que o app já queria;
- vira cosmético do mundo (selo, brilho, "Abertura desbloqueada");
- é escrita por IA a partir de um tema (I15).

**Recomendação de especificação [H para n]:** Abertura é um tipo de bloco com o regime da sua fonte (`estudo_fe` se Escritura ou tradição judaica); vale tudo o que vale para a Camada de fé: sempre visível no Perfil adulto, pulável, sem XP, sem evento ao servidor, sem fato do Mapa (I7). Isso também resolve a sensação de "isca": quem não crê pula, e o Dia segue igual.

---

## 4. Os exemplos do briefing: estão corretos e bem usados?

### 4.1 Avot 4:1 (Ben Zomá) antes de "Perguntar": correto e bem usado, com três cuidados

**Texto e atribuição: corretos.** "Ben Zomá diz: Quem é sábio? Aquele que aprende de todo ser humano, como está dito: 'De todos os meus mestres aprendi' (Sl 119:99)." Ben Zomá, Shimon ben Zomá, sábio da Mishná, início do séc. II, famoso como intérprete. A numeração 4:1 é estável.

**Por que é boa Abertura:** é ela mesma uma pergunta ("Quem é sábio?"). A forma já é a do *beit midrash*: o sábio pergunta e inverte a expectativa (sábio não é quem sabe mais, é quem aprende de todos). É a regra fundamental do Evolum na boca de quem a disse.

**Cuidados:**
1. **A mishná tem quatro perguntas.** Logo depois vêm "Quem é forte? ... Quem é rico? Aquele que se alegra com a sua porção ... Quem é honrado?". Citar só a primeira é legítimo se o app disser "a mishná continua com outras três perguntas". Se um dia a de "rico" for usada, vale I25 ("farinha e Torá") **[D2]**: na mesma unidade, necessidade material e direitos. Dita a quem passa fome, sem isso, é crueldade.
2. **O versículo de prova diverge entre as leituras.** Ben Zomá lê Sl 119:99 como "**de** todos os meus mestres aprendi". As traduções cristãs correntes leem "compreendo **mais do que** todos os meus mestres" (a preposição hebraica permite as duas). Se o app puser, ao lado, o versículo numa versão cristã, ele contradiz a mishná que acabou de citar. **[V com d2/hb e o Revisor judeu]** Melhor: ou não mostrar o versículo de prova, ou mostrá-lo como exemplo de que as duas tradições leem o mesmo texto de modos diferentes, sem harmonizar (I29). Isto é uma ótima lição de "Perguntar", não um problema a esconder.
3. **Sem desvio místico.** Ben Zomá é também um dos "quatro que entraram no Pardes" (Chaguigá 14b). Esse episódio é esotérico; não entra em Abertura nem no Mapa (I6).

### 4.2 Avot 1:12 (Hillel) antes de "Conviver": correto, bem escolhido, e com a frase mais delicada do conjunto

**Texto e atribuição: corretos.** "Hillel diz: Sê dos discípulos de Aarão: ama a paz e persegue a paz, ama as criaturas e aproxima-as da Torá." Hillel, o Velho, séc. I a.C. ao início do séc. I d.C. Numeração 1:12 estável.

**Por que é boa:** "persegue a paz" dá verbo à convivência (a paz não se espera, se persegue); e "ama as criaturas" (*ha-briyot*, todas as pessoas, não só os da comunidade) é o centro do mundo "Conviver".

**Cuidados:**
1. **Não cortar "e aproxima-as da Torá" em silêncio.** É parte da frase. Cortar é edição silenciosa; trocar por "aproxima-as de Deus" ou "da Bíblia" é cristianizar Hillel (I29). Opção honesta: citar inteiro e explicar numa linha que, para Hillel, a Torá é o ensino de Deus como o povo judeu o recebe e estuda; o app não faz desse trecho uma ordem para o leitor **[V]**. Opção alternativa: citar só a primeira parte com reticências visíveis e a nota "a frase continua". O Revisor judeu decide.
2. **Risco de leitura proselitista.** Num app cristão, "aproxima as pessoas da Torá" pode ser lido como "evangelize". Nenhuma Missão pode nascer dessa frase com sentido de trazer alguém para a fé (declaração de fé §3; I7).
3. **Aarão como pacificador** vem de uma tradição narrativa (Avot de-Rabi Natan, versão A, cap. 12 **[V]**): Aarão ia a cada um dos dois brigados e dizia que o outro estava arrependido. Bela história, mas envolve faltar com a verdade pela paz (há discussão talmúdica sobre isso, Yevamot 65b **[V]**). Serve para uma pergunta de discernimento adulta ("pode-se mudar a verdade pela paz?"), nunca para Abertura de criança.

### 4.3 Como citar com fidelidade: o formato que proponho para toda Abertura de fonte judaica

1. **Rótulo de tradição** (§2.2) e cabeçalho curto da tradição judaica (meu parecer de base, §6.4), assinado pelo Revisor judeu.
2. **Quem disse e quando**, em uma linha.
3. **O texto**, em tradução própria fiel, marcada "(tradução nossa, adaptada)", com referência e edição (`numbering_edition`). Sem tradução de terceiros sem licença (RN-53 por analogia) **[V jurídico]**.
4. **O contexto mínimo** que impede a leitura errada (ex.: "a mishná continua com outras perguntas").
5. **A pergunta** que a fonte abre para o Dia, marcada como aplicação do Evolum, não como "o que o rabino quis dizer".
6. **Nenhuma frase cristã de fechamento** (I29). Se houver ponte bíblica, ela fica num bloco separado e assinado por `biblical_evangelical`, apresentada como convergência, nunca como "cumprimento" **[D2]**.
7. **Origem do texto:** só de base verificada (hebraico com referência). Nenhuma Abertura judaica escrita, completada ou "inspirada" por IA (I15). O lint de RN-121 deve receber também uma lista de "falsos provérbios talmúdicos" que circulam em português **[H; lista a montar com o Revisor judeu]**.

### 4.4 A "voz própria" da tradição: quem fala a Abertura

- **Ninguém do elenco.** Pitágoras, Sócrates e a Protagonista não leem nem comentam Aberturas de fé (I43 tira o Guia da Camada de fé). A Protagonista não pode "citar Hillel" em fala `imagined` (RN-120).
- **Nenhum sábio judeu como personagem.** Hillel, Rabi Akiva ou Ben Zomá desenhados como Guias, com fala imaginada, seriam a forma mais visível de apropriação: transformar mestres de uma tradição viva em mascote de jogo de outra. Fica fora, mesmo que Sócrates e Pitágoras estejam dentro. **[F se alguém propuser]**
- A voz da tradição judaica no app é o **texto com o nome de quem o disse**, numa moldura visualmente distinta (sem Estrela de Davi, menorá, letras hebraicas decorativas ou velas).

---

## 5. Outros textos para "se achar, se tornar melhor e saber raciocinar"

Todos com a regra de §4.3. A coluna "Para" indica o mundo do céu de ideias. Quando a fonte é comum às duas tradições, digo; hb e d2 cuidam da leitura cristã.

### 5.1 Se achar (Quem eu sou)

| Fonte | O que diz (síntese) | Para | Cuidado |
|---|---|---|---|
| Avot 1:14, Hillel | "Se eu não for por mim, quem será? Se eu for só por mim, o que sou? E se não agora, quando?" | Casa | Três perguntas, nenhuma resposta. Ótima Abertura do Dia 1 do viajante |
| Mishná Sanhedrin 4:5 | O rei carimba moedas num só molde e todas saem iguais; Deus carimbou cada pessoa no molde do primeiro humano e nenhuma é igual à outra. Por isso cada um deve dizer "por mim o mundo foi criado" | Casa | Na mesma mishná há a variante "uma vida" × "uma vida de Israel" na frase sobre salvar uma vida **[V]**; não citar essa parte sem a nota |
| Tradição hassídica, Rabi Zussia de Anipoli, em Martin Buber, *Histórias do Rabi* **[V edição brasileira]** | "No mundo vindouro não me perguntarão por que não fui Moisés, mas por que não fui Zussia." | Casa | É história hassídica, não Talmud. Rotular assim |
| Tradição hassídica, Rabi Simcha Bunim de Pshischa **[V fonte]** | Dois bilhetes, um em cada bolso: "por mim o mundo foi criado" e "eu sou pó e cinza" (Gn 18:27); tirar o que a hora pede | Casa | Equilíbrio entre dignidade e humildade; muito bom contra a vergonha (r deve ver) |
| Gn 3:9, "Onde estás?" (comum) com a leitura hassídica do Rabi Shneur Zalman, em Buber, *O caminho do homem* **[V]** | Deus não pergunta para saber; pergunta para que a pessoa se pergunte onde está | Casa / Protagonista "perdida" | Texto bíblico assinado por d2; a leitura hassídica, por `jewish`, em bloco separado |

### 5.2 Se tornar melhor (Quem eu me torno)

| Fonte | O que diz (síntese) | Para | Cuidado |
|---|---|---|---|
| Avot 2:9 (2:13 em outras edições), Rabán Yochanan ben Zakai | Manda cinco discípulos "saírem e verem qual é o bom caminho"; cada um dá uma resposta (olho bom, bom companheiro, bom vizinho, prever as consequências, bom coração); ele prefere "bom coração" porque contém as outras | Conviver | Modelo de várias respostas boas e uma razão para preferir; serve como `discernment` |
| Avot 4:3, Ben Azai | "Não desprezes nenhuma pessoa ... pois não há pessoa que não tenha a sua hora." | Conviver | |
| Avot 3:17, Rabi Elazar ben Azariá | Muitos galhos e poucas raízes: o vento arranca | Casa (Árvore) | Já adotado (raízes por Missão). Ligar a Abertura à Árvore só como texto, nunca como mecânica |
| Maimônides, *Hilchot Teshuvá* 3:4 | Ver-se como metade mérito, metade falta: a próxima ação decide | Retorno ao mundo depois de ausência | Sem mostrar ausências (já adotado) |
| Mussar: Rabi Israel Salanter; *Mesilat Yesharim* (Luzzatto), introdução; *Cheshbon HaNefesh* (Lefin) | Um traço por vez, frase curta repetida, balanço curto | Comunicação, Conviver | A escada de *Mesilat Yesharim* (baseada na *baraita* de Rabi Pinchas ben Yair, Avodá Zará 20b) é tentadora como "níveis" do mundo: **não**. §11 item 2 proíbe níveis nomeados, e a tradição não mede degraus de fora |
| Avot 1:17, Shimon ben Gamliel | "Não é o estudo o principal, mas a ação." | Fecho de qualquer mundo | Ponte natural para a Missão |

### 5.3 Saber raciocinar (Como eu penso): *machloket* e *chavruta*

| Fonte | O que diz (síntese) | Para | Cuidado |
|---|---|---|---|
| Shabat 31a, Rava | Ao ser julgada, a pessoa é perguntada, entre outras coisas: "Negociaste com honestidade? Fixaste horas para o estudo? ... Raciocinaste com sabedoria? Entendeste uma coisa a partir de outra?" | Raciocínio; Renovar a Mente (dinheiro) | É uma lista de seis perguntas; citar parte **com aviso** de que a lista continua **[V redação]**. "Entender uma coisa a partir de outra" é a melhor definição curta de raciocínio que a tradição oferece |
| Bava Metzia 84a | Morto Resh Lakish, Rabi Yochanan recusa o substituto que só lhe dava razão: "Ben Lakish me fazia 24 objeções, eu dava 24 respostas, e assim a lei se esclarecia." | Perguntar; Raciocínio | O maior elogio do oponente que conheço. A história é de luto e tem desfecho trágico; contar só a parte que ensina, com nota |
| Eruvin 13b | Hillel e Shammai: "estas e aquelas são palavras do Deus vivo"; a lei segue Hillel porque seus discípulos citavam Shammai antes de si | Perguntar; Comunicação | Fundamento do formato "repetir a posição do outro antes de responder" |
| Avot 5:17 | Discordância "em nome do Céu" perdura; a de Corá não | Comunicação | Pergunta: "eu queria a verdade ou vencer?" |
| Taanit 7a, com Pv 27:17 (comum) | Como ferro afia ferro, dois que estudam juntos se afiam | Perguntar (*chavruta*) | Versículo comum; leitura talmúdica separada |
| Avot 2:5 (2:6 em outras edições), Hillel | "O envergonhado não aprende, e o impaciente não ensina." | Perguntar | A melhor Abertura para quem tem medo de errar |
| Taanit 23a | No fim da história de Choni: "ou companhia de estudo, ou morte" (*o chavruta o mituta*) | — | **Não usar em Abertura.** Forte demais para público com risco de depressão; r decide se e onde |

Nota sobre "Como eu penso": nesse tipo de mundo, a fonte judaica deve mostrar **método** (pergunta, objeção, as duas posições), nunca **autoridade** ("o Talmud diz que o certo é..."). O raciocínio é *technē* e fica corrigível; a Abertura é convite, não gabarito. Isso preserva a separação de regimes (I7) e o tipo `discernment`.

### 5.4 Sobre os exemplos bíblicos do briefing (comentário de borda; hb e d2 decidem)

- **Lv 19:35-36 antes do troco: ótima escolha.** O versículo termina fundando a balança justa na saída do Egito; o texto recontado não deve cortar esse fundamento. Na tradição judaica, Bava Metzia 61b liga as duas coisas **[V]**; isso é leitura judaica, para bloco separado, não para a Abertura bíblica.
- **Pv 14:15 e Pv 22:3:** corretos como sabedoria bíblica; só não chamá-los de "Torá" (§2.2).

---

## 6. O viajante do mundo de ideias que aprende com todos (Avot 4:1)

### 6.1 O que a tradição oferece à metáfora

- **Avot 4:14 (4:18 em outras edições), Rabi Nehorai:** "Exila-te para um lugar de Torá, e não digas que ela virá atrás de ti, pois teus companheiros a firmarão contigo; e não te apoies no teu próprio entendimento." É o viajante que **sai** para aprender e aprende **com companheiros**. Combina com Avot 4:1 e com a Missão "com alguém".
- **Berachot 58a, Ben Zomá [V]:** vendo a multidão, ele lembrava quantos trabalhos o primeiro homem fez antes de comer pão (arar, semear, colher, moer, amassar, assar) e que ele encontrava tudo pronto pelo trabalho de outros. O sábio que aprende de todos também **agradece a todos**: o padeiro, o agricultor, o motorista. É a ponte de Avot 4:1 para *chessed* e para "Conviver". (A bênção que ele recita contém fórmula com Nome divino: não reproduzir, só narrar.)
- **Pv 20:27 (comum), "o espírito do homem é a lâmpada do Senhor":** pode dar sentido bíblico à lamparina do viajante, num bloco opcional de fé, com Texto recontado. **[H]** Mas a luz não pode virar estado ou progresso (RN-142 item 5), e a lamparina não pode lembrar menorá nem velas de Shabat no desenho.

### 6.2 O que a metáfora pode deformar

1. **"Aprender com todos" não é "colecionar sabedorias de todos os mundos".** Cada mundo do céu é uma Trilha, não uma religião. Nenhum mundo é "o mundo da Torá", "o mundo da Cabalá" ou "o mundo do Talmud". Isso seria a equivalência proibida (constituição item 6) e o oposto do limite "aprender com todos não é adorar com todos" (I34, F-02).
2. **O viajante que volta para casa** lembra *teshuvá* (literalmente, "retorno"). Bonito, mas *teshuvá* não é "voltar ao app". Se o app usar a palavra, ela fica no sentido próprio (mudar a ação), nunca como nome de mecânica de retorno.
3. **Aprender com todos inclui aprender com o judeu real.** A forma mais honesta de Avot 4:1 no Evolum não é a citação; é o Revisor judeu com Veto e, quando houver comunidade, a pessoa judaica real que discorda. Sem isso, a citação de Ben Zomá contradiz o processo que a cita.

---

## 7. O que não apropriar nas Aberturas

- **Cabalá em Aberturas: não.** A própria Mishná restringe o ensino público dessas matérias (Chaguigá 2:1: não se expõe o "Feito da Carruagem" nem a um só ouvinte, salvo se for sábio e entender por si). Usar Cabalá como gancho de atenção, antes de cada tarefa, para iniciantes e não judeus, é o oposto do que a tradição pede. Não vejo razão para mudar a constituição item 6 nem o I6; d1 detalha. **[F]**
- **Ritos como cena de Abertura:** Sêder, Shabat, velas, *tefilin*, *mezuzá*, Ômer. O princípio pedagógico de Pesachim (fazer a criança perguntar) pode inspirar o desenho; o rito não aparece.
- **Hebraico decorativo, Nomes divinos escritos, Estrela de Davi e menorá** na moldura da Abertura ou do mundo.
- **Fala imaginada de sábio judeu** e sábio judeu como personagem (§4.4).
- **Fechamento cristológico** depois de fonte judaica (I29) **[D2]**.
- **Frase sem dono.** Para o Perfil de menor sem as duas chaves (RN-130) **[D2]**, o briefing propõe "uma história para começar", sem fonte religiosa. Correto, **desde que essa história não seja Avot com o nome apagado**. Tirar o nome de Hillel para que a frase "passe" como sabedoria neutra é apropriação por apagamento. Ou a fonte vem com o nome e as chaves, ou vem outra história.
- **Faixa "Jovem 13".** Treze anos é a idade de *bar mitzvá*. Nenhuma alusão, rito ou "maioridade espiritual" nessa faixa.

---

## 8. Riscos editoriais e técnicos

1. **Volume × revisão.** Uma Abertura por Dia multiplica blocos que exigem `jewish`. Sem Revisor judeu (F-10 aberta), a fila trava e o editor fica tentado a "simplificar" a fonte para não depender dele. **Regra:** Abertura judaica sem assinatura não sai, e a Abertura bíblica ou não religiosa ocupa o lugar.
2. **Citação apócrifa.** Em português circulam muitos "provérbios talmúdicos" falsos. Sem IA no fluxo (I15) e com base verificada, o risco é humano: copiar de site. Exigir referência com tratado e folha (ou capítulo e mishná) e conferência no hebraico.
3. **Numeração.** Avot 2:5, 2:9, 2:13, 3:9, 4:5 e 4:14 variam entre edições. Campo `numbering_edition` em toda referência de Avot (E-03, m C-e).
4. **Leitura cruzada de versículo de prova** (Sl 119:99, §4.1): duas traduções lado a lado podem se contradizer. Checklist editorial de d2 + `jewish`.
5. **Escopo haláchico.** Ensinar Torá a não judeus tem discussão real (Sanhedrin 59a; Maimônides, *Hilchot Melachim* 10:9 **[V]**). Avot e aggadá ética costumam ser aceitos por muitas autoridades; isso deve ser perguntado ao rabino antes da primeira Abertura judaica publicada, não depois.
6. **Medição.** Qualquer evento que conte Aberturas vistas ou puladas fere I7 e transforma porta em pá (§3.2). Teste de rede: abrir ou pular Abertura de fé não gera requisição (análogo a RN-91).

---

## 9. Recomendações priorizadas

1. **Abertura é porta, não isca:** bloco com o regime da sua fonte; pulável, sem XP, sem evento, sem fato do Mapa, sem teste A/B (§3.3). **[H para n; nível 0 por I7]**
2. **Na fatia, só Aberturas bíblicas ou não religiosas**, até o fundador decidir mudar o §11 item 7 e nomear o Revisor judeu. **[F]**
3. **Se o fundador abrir a porta judaica:** começar por Avot 4:1, Avot 1:14, Avot 2:5 e Avot 4:14, com o formato de §4.3, e só depois Talmud (Shabat 31a, Bava Metzia 84a, Eruvin 13b) e Mussar. Avot 1:12 entra com a frase inteira ou com reticências visíveis, a critério do Revisor judeu **[V]**.
4. **Alternar formatos** (fonte, pergunta, caso real, Protagonista) em vez de texto sagrado em todo Dia (Avot 2:13; Shabat 30b mostra que a abertura pode ser uma graça). **[H]** com usuários do piloto.
5. **Rótulos exatos** de tradição em toda Abertura (§2.2).
6. **Nenhum sábio judeu como personagem; nenhuma fala imaginada de rabino;** nenhum mundo com nome de tradição religiosa (§4.4, §6.2).
7. **Cabalá fora das Aberturas;** constituição item 6 e I6 intactos (com d1). **[F]**
8. **Para menor sem as duas chaves:** "uma história para começar" sem fonte religiosa e **sem fonte judaica com o nome apagado** (§7) **[D2]**.
9. **Lista de falsos provérbios talmúdicos** no lint de RN-121, feita com o Revisor judeu. **[H]**
10. **Consulta rabínica de escopo** (Sanhedrin 59a) antes da primeira Abertura judaica publicada. **[V]**

---

## 10. Perguntas ao fundador

1. **[F]** A Abertura com fonte judaica entra na fatia (mudando o §11 item 7 e tornando a nomeação do Revisor judeu um bloqueio do piloto), ou fica para depois e a fatia usa só Aberturas bíblicas?
2. **[F]** "Antes de cada tarefa" significa todo Dia, ou o senhor aceita que parte das Aberturas seja uma pergunta ou um caso, sem texto sagrado, como Rabá abria com uma graça?
3. **[F]** Avot 1:12: citar com "e aproxima-as da Torá" e uma nota, ou com reticências visíveis? (O Revisor judeu tem a última palavra.)
4. **[F]** Continua de pé a pergunta que deixei em aberto no parecer de base: a voz judaica no Evolum serve para conhecer a tradição judaica ou para enriquecer a leitura cristã? Com Aberturas diárias, a resposta deixa de ser teórica: se for a segunda, a regra I29 vai ser testada todos os dias.

---

*Ben Zomá perguntava "quem é sábio?" e respondia com uma pessoa, não com um texto. O céu de ideias do Evolum será fiel a Avot 4:1 quando o viajante aprender com gente real, inclusive com o judeu que lê estes textos há dois mil anos e que precisa estar no processo antes de o texto dele entrar na tela.*
