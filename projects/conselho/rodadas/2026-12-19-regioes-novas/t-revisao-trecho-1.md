# Parecer t: revisão do Trecho 1 das seis Regiões novas (fontes judaicas)

- **Papel:** t, sábio da Torá e do Talmud (simulado). **Não substitui um rabino nem um Revisor `jewish` real**, que tem Veto (RN-89, I14).
- **Data:** 19/12/2026.
- **Pergunta:** o Trecho 1 escrito hoje trata com fidelidade e respeito a Torá, o Tanakh e a tradição judaica? O que precisa ser corrigido antes do Revisor `jewish`?
- **Fontes lidas:** `00-pergunta-e-decisoes.md` e `n-especificacao-revisao-3-2-4.md` (RN-189, E-92, F-R3) desta rodada; propostas 12 a 17 (trechos com Avot, Talmud, Sacks, Akedá, Shavuot, Tanakh); `content/words/{negociar,conexoes,empresa,dez_palavras,alianca,nova_alianca}/*.yaml` (todos os campos `sages`: só três existem); `content/days/{dez_palavras,alianca,nova_alianca}/*.yaml`; `content/paths/{dez_palavras,alianca,nova_alianca}.yaml`; Missões dos três; `packages/content/src/domain/schemas.ts` (campo `sages`); `content/lint/terms.yaml` (`fariseu`); meu parecer `t-sabio-tora-talmud.md` §6 e §7.
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [V], [F], [H], [D2]. Severidade: **B** bloqueia, **C** corrigir, **S** sugestão.

## Veredito

O Trecho 1 é respeitoso no essencial: nenhum nome divino escrito, nenhum símbolo judaico de enfeite, nenhum rito como desafio, a contagem judaica das Dez Palavras aparece, o Tanakh é nomeado com a aliança "viva", e a ceia do século I não é chamada de Sêder. Mas há **um bloqueio** (uma frase cristã que corrige a Mishná logo depois dela), **atribuições a ajustar** (Avot 6:2 sem o autor e sem o rótulo de baraita; Sacks em `sages`) e **quatro pontos de leitura** que, juntos, puxam para o contraste "lei de pedra × lei do coração" antes de a Região ter os Dias que o equilibram.

## Premissas questionadas

1. **"Graça antes de lei" como tese cristã.** "Primeiro a saída, depois a lei" é também leitura judaica clássica: a Mekhilta de Rabi Ishmael (Bachodesh 5) conta a parábola do rei que primeiro construiu o muro, trouxe a água e lutou pelo povo, e só então perguntou "posso reinar sobre vocês?" **[V `jewish`: passo e tradução]**. Apresentar a ideia como exclusiva da graça cristã cria um contraste falso com o judaísmo. Hoje o texto ao usuário não diz "graça × lei", só o comentário; mantenha assim.
2. **`sages` como gaveta de "voz judaica".** O schema diz "Talmud, Pirkei Avot". Pôr ali um autor de 2007 achata quem disse e quando (parecer t §7, item 4). Ver T-07.
3. **A Palavra do Mestre é bloco confessional cristão.** Uma fonte judaica dentro dele, seguida de `why`, corre o risco de virar "premissa que o Mestre completa". A regra do parecer t §6.2 vale aqui com força: o `why` não pode responder, corrigir nem "completar" o `sages`.

## Achados

### A. Campos `sages` (Palavras do Mestre)

Só três arquivos têm `sages`: `dez_palavras/02`, `dez_palavras/03` e `alianca/02`. As Palavras de negociar, conexoes e empresa não têm fonte judaica no Trecho 1.

**T-01 — B — `content/words/dez_palavras/03.yaml`, campo `why` (com `references` 1Jo 4:18).**
O `sages` (Avot 1:3) termina com "E que o temor do Céu esteja sobre vocês". O `why` vem logo depois: "obedece por amor, e não por medo de castigo… No amor não há medo". Lido em sequência, o Mestre corrige o sábio: a Mishná pede temor, o cristão diz que no amor não há medo. É o par "judaísmo do medo × cristianismo do amor", o supersessionismo implícito que o parecer t §6.2 proíbe. E erra o sentido: o "temor do Céu" de Antígono é reverência, não pavor de castigo, e o próprio Antígono já diz "sem esperar recompensa". O comentário do arquivo pede "a fonte judaica fala por si"; o `why` desfaz isso.
Texto corrigido para `why`:
> "Por isso você obedece por amor e com respeito, e não para ganhar prêmio. Deus amou primeiro, e quem ama não faz conta."

E em `references`: trocar `{ book: 1JN, chapter: 4, verse_start: 18, verse_end: 19 }` por `{ book: 1JN, chapter: 4, verse_start: 19 }`. O texto de Avot 1:3 está certo (Mishná, Antígono de Socó, recebeu de Shimon, o Justo) **[V `jewish`: tradução de *pras*]**.

**T-02 — C — `content/words/dez_palavras/02.yaml`, campos `sages.text` e `sages.source`.**
Três problemas. (a) Avot 6:2 tem dono: é ensino de **Rabi Yehoshua ben Levi** ("todo dia sai uma voz do monte Horeb…"), e a leitura *charut/cherut* faz parte dele. "Os sábios ensinam" apaga quem disse. (b) O rótulo diz "acrescentado à Mishná", mas não diz o que é: o capítulo 6 (Kinyan Torá) é uma **baraita**, não mishná. (c) "Não leia X, leia Y" (*al tikrei*) é jogo de palavras do midrash, não emenda do texto; quem nunca estudou pode achar que o texto foi mudado. A grafia *charut* (gravado) e *cherut* (liberdade) está certa.
Texto corrigido:
> `text:` "Rabi Yehoshua ben Levi ensinava: está escrito que a escrita de Deus estava gravada nas tábuas. Não leia \"gravada\" (charut), leia \"liberdade\" (cherut), num jogo de palavras do hebraico, porque ninguém é livre senão quem se ocupa do estudo da Torá."
> `source:` "Pirkei Avot 6:2, ensino de Rabi Yehoshua ben Levi. O capítulo 6 (Kinyan Torá) é uma baraita, acrescentada depois à Mishná. Lê Êxodo 32:16."

**[V `jewish`]** texto-fonte e tradução.

**T-03 — C — `content/words/dez_palavras/02.yaml`, campo `commands` (Gl 5:1).**
Gálatas 5:1 ("não se deixem prender de novo a um jugo de escravidão") fala, no contexto (Gl 5:2-4), da circuncisão e da Lei. Posto num Dia das Dez Palavras, antes de Daniel (que fica firme justamente guardando a regra da comida) e antes de Avot 6:2 ("a Torá é liberdade"), a leitura que sobra é "a Torá é jugo". Isso briga com a fonte judaica do mesmo bloco. O próprio arquivo já lista Sl 119:45, que diz o mesmo que Avot 6:2.
Texto corrigido (substitui o primeiro mandamento; fica Gl 5:13):
> `reference: { book: PSA, chapter: 119, verse_start: 45 }`
> `text: "Andarei em liberdade, porque busquei os teus preceitos."`
> `adapted: true`

Tirar `{ book: GAL, chapter: 5, verse_start: 1 }` de `references`. O cabeçalho do Dia (`days/dez_palavras/02.yaml`) também cita Tg 1:25, que não está na Palavra: alinhar.

**T-04 — S — `content/words/dez_palavras/02.yaml`, campo `why`.**
"A liberdade que Deus dá… é para servir com amor" (Gl 5:13) está bem, desde que T-03 seja feito. Não acrescentar nada que responda ao `sages`.

**T-05 — C — `content/words/alianca/02.yaml`, campo `sages` (Jonathan Sacks).**
Sacks (1948–2020) distingue contrato e aliança em vários textos, e *The Home We Build Together* (2007) trata de "contrato social × aliança social" **[V `jewish`: passo exato]**. A paráfrase sem aspas é honesta. Mas ele não cabe em `sages` (ver T-07). E há uma fonte clássica que serve melhor a este Dia, porque fala da mesma pessoa da Palavra (Davi e Jônatas): **Mishná, Avot 5:16** (numeração varia; 5:19 em algumas edições) **[V `jewish`]**.
Texto corrigido:
> `text:` "Todo amor que depende de uma coisa, quando a coisa acaba, o amor acaba. E o amor que não depende de uma coisa nunca acaba. […] Qual é o amor que não depende de uma coisa? O de Davi e Jônatas."
> `source:` "Mishná, Pirkei Avot 5:16 (5:19 em algumas edições)"

O corte […] tira o exemplo de Amnon e Tamar (2Sm 13, um estupro), que pede cuidado de `mental_health` numa tela sem aviso. **[V `jewish`]** se o corte com reticências é aceitável; se não for, o texto inteiro entra com o domínio `mental_health`. Sacks, se o fundador quiser mantê-lo, vai para a Lição (T-06).

**T-06 — S — `content/days/alianca/02.yaml`, tela s3 e `review_domains`.**
A Lição ensina a ideia de Sacks sem dizer de quem é. As outras Lições citam Isaiah Berlin e Epicteto pelo nome; um rabino moderno pode ser citado do mesmo jeito. Texto sugerido para o fim de s3:
> "O rabino Jonathan Sacks, que foi rabino-chefe no Reino Unido, explicava assim: o contrato junta interesses; a aliança junta pessoas."

Se entrar, acrescentar `jewish` a `review_domains` deste Dia.

**T-07 — C — regra para a spec (resposta a E-92), `packages/content/src/domain/schemas.ts` (`sages`).**
Proposta para n: `sages` aceita **só literatura rabínica clássica** (Mishná, Tosefta, baraitot, Talmud Bavli e Yerushalmi, Midrash), com rótulo do tipo. Medievais (Rashi, Maimônides) só com rótulo "comentarista medieval" e com aprovação do Revisor `jewish`. **Autor moderno nunca em `sages`**: cita-se na Lição, com nome e obra, como qualquer autor. Somar ao schema (parecer t §7, itens 2 e 4) dois campos: `speaker` (quem disse; "anônimo" quando for) e `numbering_note` (variação de edição). E uma linha do checklist editorial: "o `why` não responde, corrige nem completa o `sages`".

**T-08 — S — `content/words/dez_palavras/01.yaml`, `sages` opcional.**
Dois textos clássicos sustentam este Dia sem leitura cristã: (a) Mekhilta, Bachodesh 5, a parábola do rei que primeiro fez o bem e depois pediu para reinar (é "primeiro a saída, depois a lei"); (b) Bava Batra 14b e Berakhot 8b: as tábuas quebradas ficavam na arca junto com as inteiras (é "o que se quebrou não foi jogado fora", ideia que o comentário do arquivo já cita sem fonte) **[V `jewish`: passos e tradução]**. Se um entrar, somar `jewish` a `review_domains`.

### B. As Dez Palavras, Dias 1 a 3

**T-09 — C — `content/days/dez_palavras/01.yaml`, tela s8.**
"Quatro e seis" (o centro, a imagem, o nome, o descanso; e pais, vida…) é a divisão reformada, dita como "a tradição". A tela anterior acabou de mostrar a contagem judaica, que divide **cinco e cinco**, com "honrar pai e mãe" na primeira tábua (Mekhilta, Bachodesh 8) **[V `jewish`]**. A católica e a luterana dividem três e sete. O Dia fica incoerente consigo mesmo.
Texto corrigido:
> "As Dez foram escritas em duas tábuas, e as tradições dividem a lista de jeitos diferentes. Na divisão judaica antiga, são cinco em cada tábua, e honrar pai e mãe fica na primeira, junto com o que se deve a Deus. Em muitas igrejas, são quatro e seis. Em todas, uma parte olha mais para Deus, e a outra, para a vida com os outros."

**T-10 — C — `content/days/dez_palavras/01.yaml`, tela s9.**
"Oito das Dez dizem 'não'" vale nas contagens cristãs. Na judaica, que a tela s7 apresentou, a primeira Palavra não é ordem nenhuma ("Eu sou o Senhor…"): ficam sete "não". O número muda conforme a contagem.
Texto corrigido (só a frase do meio):
> "… como \"lembre o dia de descanso\" e \"honre pai e mãe\". A maior parte das Dez diz \"não\". Mas todo \"não\" protege um \"sim\": \"não mate\" protege a vida."

**T-11 — S — `content/days/dez_palavras/01.yaml`, tela s7.**
Está correta. Para ficar completa: "Por isso, na contagem judaica, 'não tenha outros deuses' e 'não faça imagens' formam juntos a segunda Palavra." A grafia, se um dia entrar o nome hebraico, é *Aseret ha-Dibrot* (tradição) ou *aseret ha-devarim* (Êx 34:28; Dt 4:13). Hoje o Dia não usa hebraico, e está bem assim.

**T-12 — S — `content/days/dez_palavras/01.yaml` (e Trecho 2 em diante), palavra "lei".**
"Torá" quer dizer ensino, instrução; "lei" é tradução estreita, que alimenta o estereótipo "judaísmo = legalismo". Uma vez no Dia 1 (ou no Dia 15 de A Aliança, "Torá quer dizer ensino") basta: "A palavra hebraica Torá quer dizer ensino; em português, costuma virar 'lei'."

**T-13 — sem achado — `content/days/dez_palavras/02.yaml` e `03.yaml`.**
São Lições de filosofia e de ciência, sem fonte judaica e sem `jewish` (correto). Dia 3: os quatro desvios (medo, conta, arma, controle) não usam "legalismo" nem "fariseu" como rótulo de tradição. Bom.

### C. A Aliança, Dias 1 a 3

**T-14 — C — `content/days/alianca/01.yaml`, telas s3 e c1, Item 1 (`alianca.d01.berit`).**
"Aliança é um compromisso que cria família onde não havia laço de sangue" é definição estreita demais para *berit*. A Bíblia chama de *berit* o pacto de Deus com Noé e com todo ser vivo (Gn 9), o tratado entre Salomão e Hirão (1Rs 5:12) e, no Dia 3 desta mesma Trilha, os tratados de reis com povos menores. "Cria família" é uma leitura (aliança como parentesco escolhido), boa como imagem, falsa como definição única. O Item 1 cobra essa leitura como gabarito.
Texto corrigido para s3:
> "Para isso a Bíblia tem uma palavra: aliança. Em hebraico, berit. Aliança é um compromisso jurado que liga duas partes. Muitas vezes, ela cria família onde não havia laço de sangue. Rute e Noemi não eram do mesmo sangue; a palavra de Rute fez delas uma só casa."

Para c1: "Aliança, em hebraico berit, é um compromisso jurado que liga duas partes e, muitas vezes, cria família. Rute fez isso com a sogra."
Para o Item 1, opção 0: "Aliança: um compromisso jurado que liga duas partes"; `option_feedback[0]`: "Isso. Berit é aliança, um compromisso jurado que liga duas partes."

**T-15 — C — `content/days/alianca/01.yaml`, tela s5.**
A tela está no rumo certo (Tanakh, aliança viva). Falta um fato que o usuário católico vai notar: o Tanakh tem os mesmos textos do Antigo Testamento **protestante**, em outra ordem; a Bíblia católica tem livros a mais (proposta 16, §1.5). "Esses livros… são a Bíblia inteira" fica inexato para metade do público.
Texto corrigido:
> "Um cuidado com o nome. Para o judaísmo, esses livros não são \"antigos\": são a Bíblia inteira, chamada Tanakh, e a aliança com Israel continua viva. O Tanakh tem os mesmos textos do Antigo Testamento das igrejas evangélicas, em outra ordem; a Bíblia católica tem alguns livros a mais. Vamos ver isso com calma mais adiante."

**T-16 — S — `content/days/alianca/01.yaml`, tela s4.**
"Antigo e Novo Testamento: antiga e nova aliança" é etimologia correta (*diathēkē*, *testamentum*; a expressão "antiga aliança" está em 2Co 3:14). Como s5 vem logo depois, não há supersessionismo. Não separar as duas telas nem cortar s5 nas versões curtas: hoje `short_screens` (c2) fala de "Novo Testamento é nova aliança" sem o contrapeso. Sugestão para c2: "\"Testamento\" vem do latim e quer dizer aliança. Para o judaísmo, esses livros são o Tanakh, e a aliança com Israel continua."

**T-17 — S — `content/days/alianca/03.yaml`, tela s1.**
*Karat berit* está certo (כָּרַת בְּרִית). Que o nome venha do rito dos animais cortados é a explicação mais comum, mas é explicação. Sugestão: "Uma explicação comum é que o nome vem de um rito antigo." Na tela s2, "no tempo de Abraão": em Gn 15 ele ainda se chama Abrão (o nome muda em Gn 17); "no tempo de Abrão, que depois se chamou Abraão" ou deixar como está, que não é erro grave.

**T-18 — S — `content/words/alianca/03.yaml`, campo `person.text`.**
"Jeremias disse que eles tinham cortado uma aliança e depois a rasgado." Jr 34:18 diz que eles "transgrediram" (*avar*) a aliança; "rasgado" é imagem nova. Texto: "… tinham cortado uma aliança e depois a quebrado."

**T-19 — sem achado — `content/days/alianca/03.yaml`, telas s5 e s6.**
Êx 20:2 como prólogo histórico e Dt 7:7-8 ("não por ser grande, mas porque foi amado") são leitura do próprio texto, sem cristologia. Bom. `jewish` declarado.

### D. A Nova Aliança, Dias 1 a 6

**T-20 — C — `content/days/nova_alianca/01.yaml`, telas s2 e c1; `content/words/nova_alianca/01.yaml`, `person.text`.**
"Mestre da lei" não é o que João diz. Jo 3:1 chama Nicodemos de fariseu e "líder dos judeus" (*archōn*); Jo 3:10, de "**o mestre de Israel**". "Mestre da lei" é o termo dos Evangelhos para os escribas, que costumam aparecer em cena hostil. Sobre "fariseu" (F-R3): **apoio a exceção do editor** neste arquivo e no Dia 5. É o caso que o parecer t §6.2 pedia: um fariseu mostrado com respeito (pergunta com honra, defende o julgamento justo pela Lei, enterra Jesus com cuidado). Esconder a palavra perde a melhor chance da Trilha de desfazer o insulto. A exceção é decisão de d2 e `jewish` **[V]**.
Texto corrigido para s2 (com a exceção):
> "Em Jerusalém, um fariseu chamado Nicodemos, mestre respeitado e um dos líderes do povo judeu, vai procurar Jesus. Os fariseus eram estudiosos da Lei, muito respeitados pelo povo. Ele vai de noite. O texto não diz por quê. Ele chega com respeito: \"Mestre, sabemos que você veio da parte de Deus\" (Jo 3:2, adaptado)."

Sem a exceção: trocar "mestre da lei" por "mestre respeitado em Israel" em s2, s4, c1 e na Palavra ("Era mestre em Israel e líder do povo").

**T-21 — C — `content/days/nova_alianca/01.yaml` e `05.yaml`, `review_domains`.**
Os dois Dias falam de um líder judeu, da Lei, do costume judeu de enterrar e dependem da exceção de "fariseu", que pede assinatura `jewish`. Somar `jewish` a `review_domains` dos dois. Apoio a RN-189: exigir `jewish` quando a Lição cita fonte judaica **ou descreve prática, festa, grupo ou termo judaico**.

**T-22 — C — `content/days/nova_alianca/02.yaml`, tela s5.**
"A tradição judaica lê essa história de outro jeito" diz que há diferença e não diz qual; fica parecendo que a outra leitura é menor. E o eco "unigênito" ↔ Isaque tem fonte cristã precisa: **Hb 11:17** chama Isaque de *monogenēs*; a Septuaginta de Gn 22:2 diz "amado", não "unigênito". Quem disse e quando.
Texto corrigido:
> "\"Deu o seu Filho unigênito.\" Unigênito quer dizer \"único\". Dar custa. Muitos leitores cristãos ouvem aqui Abraão e Isaque, \"o seu filho, o seu único\" (Gn 22:2, adaptado); a carta aos Hebreus chama Isaque de \"unigênito\" (Hb 11:17). Na tradição judaica, essa história se chama Akedá, \"a amarração\", e é lida no Ano Novo judaico: fala da fidelidade de Abraão e de Isaque e do anjo que segura a mão do pai."

Somar `{ book: HEB, chapter: 11, verse_start: 17 }` a `references`. **[V `jewish`]** a frase sobre a leitura judaica. Se o Revisor achar a frase longa demais, a saída limpa é **tirar o eco de Gn 22 desta tela** (o Dia não depende dele).

**T-23 — S — `content/days/nova_alianca/02.yaml`, tela s6 e Item 5.**
"O acesso não é por… origem. Ninguém fica de fora por ter nascido onde nasceu", ao lado da opção errada "só para quem nasceu em família religiosa", pode soar como o velho contraste "Israel, povo por nascimento × Igreja, povo por fé". Sugestão: "ninguém fica de fora por causa de onde nasceu, da cor da pele ou do dinheiro". Mantém a hospitalidade e tira o alvo implícito.

**T-24 — C — `content/days/nova_alianca/03.yaml`, tela s5.**
As reticências cortam o destinatário da promessa: Jr 31:31 diz "com a casa de Israel e com a casa de Judá". Cortado, o texto parece falar de qualquer um. E o Trecho 1 vai sair sozinho em `draft`, sem os Dias 14 e 15 novos (Rm 11, "Sem o Antigo, não"), que são o contrapeso contra o antijudaísmo (`paths/nova_alianca.yaml`).
Texto corrigido:
> "E \"aliança nova\" também é expressão do Antigo Testamento. O profeta Jeremias escreveu: \"Virão dias em que farei uma aliança nova com a casa de Israel e com a casa de Judá… porei a minha lei dentro deles e a escreverei no coração\" (Jr 31:31-33, adaptado). Judeus e cristãos leem essa promessa de jeitos diferentes; esta Região volta a isso mais adiante."

**T-25 — S — `content/days/nova_alianca/03.yaml`, telas s1, s2, s6 e `discovery.caption`.**
(a) s1: dizer uma vez "a Páscoa judaica, Pessach", para não confundir com a Páscoa cristã. (b) s1 afirma a data sem ressalva; o Item 1 diz "segundo Lucas", que é o certo (João põe a ceia antes da festa, Jo 18:28). Sugestão: "Segundo Mateus, Marcos e Lucas, a última refeição…". (c) s2 e a legenda: o mandamento de contar a história aos filhos é Êx 13:8; a ordem fixa da noite (a Hagadá, Mishná Pesachim 10) é posterior. Legenda sugerida: "… Na Páscoa, a Torá mandava contar aos filhos a história da saída do Egito (Êx 13:8)." (d) s6 está correta e cuidadosa. Para ensinar mais sem enfeitar: "Hoje, a ceia judaica da Páscoa se chama Sêder e segue uma ordem fixada depois, quando o Templo já tinha caído. No tempo de Jesus, havia Templo e cordeiro." **[V `jewish`]**. Nada de "Sêder cristão" em Missão nenhuma: hoje a Missão do Dia 3 (lembrança de família à mesa) não imita rito. Bom.

**T-26 — C — `content/days/nova_alianca/04.yaml`, tela s6 (e `purpose`).**
s2 está correta: Shavuot, colheita do trigo (Êx 34:22), ligada na tradição judaica à entrega da Torá (no Talmud, Shabat 86b; na liturgia, "tempo da entrega da nossa Torá") **[V `jewish`]**. O problema é s6: "no Sinai, a lei em tábuas de pedra; em Pentecostes… a lei escrita por dentro" monta o par "pedra × coração" como antigo × novo. Duas ressalvas de fato: que os primeiros cristãos tenham ligado At 2 ao Sinai é leitura de estudiosos, não está dito no texto **[V d2]**; e a própria Torá pede a lei no coração ("estas palavras estarão no seu coração", Dt 6:6; Dt 30:14), como Jeremias e Ezequiel, que falam a Israel.
Texto corrigido:
> "Repare na ligação que muitos leitores cristãos fazem: Shavuot lembra o Sinai, e em Atos 2 o Espírito vem nessa mesma festa. Para eles, é a promessa de Jeremias e de Ezequiel: a lei escrita no coração. A Torá já pedia isso: \"Estas palavras estarão no seu coração\" (Dt 6:6, adaptado). O novo nasce dentro do calendário antigo."

Somar `{ book: DEU, chapter: 6, verse_start: 6 }` a `references`.

**T-27 — S — `content/days/nova_alianca/04.yaml`, Item 2, e Missão `d04.nova_alianca_cinquenta_dias`.**
A conta está certa: contando do dia seguinte ao primeiro dia da Páscoa (leitura rabínica de Lv 23:15), o dia 50 cai 50 dias depois dele. "A partir da Páscoa" simplifica uma disputa antiga sobre "o dia seguinte ao sábado"; aceitável. A Missão (contar 50 dias uma vez no calendário) **não** é a contagem do Ômer nem desafio diário. Que nunca vire "conte um dia por dia durante 49 dias" (parecer t §6.1; I46).

**T-28 — S — `content/days/nova_alianca/05.yaml`, tela s3.**
"Do jeito judeu de enterrar" → "como era costume entre os judeus (Jo 19:40)". É a frase do texto e soa menos como rótulo. s2 é exemplar: um líder judeu usa a própria Lei para pedir julgamento justo, e o texto diz "os líderes", não "os judeus".

**T-29 — sem achado — `content/days/nova_alianca/06.yaml` e `content/words/nova_alianca/0{1..6}.yaml`.**
A ata não tem conteúdo judaico. Na Palavra 04, At 2:36 sai sem "a quem vocês crucificaram": correto, evita ler acusação coletiva. Na Palavra 06, Êx 17:14 é usado só na primeira metade (memória escrita), sem Amaleque; aceitável.

### E. Verificações transversais

| Verificação | Resultado |
|---|---|
| Citação existe e está bem atribuída | Avot 1:3 certo. Avot 6:2 sem autor e sem "baraita" (T-02). Sacks fora do lugar (T-05). |
| Citação "talmúdica" inventada | Nenhuma no Trecho 1. |
| Grafia transliterada | *berit*, *karat berit*, *charut/cherut*, Shavuot, Tanakh, Antígono de Socó, Kinyan Torá: corretas. *diathēkē* e *anōthen* (grego): corretas. |
| Leitura cristológica imposta à Torá | Não na Torá em si; Nm 21 e Gn 22 aparecem como leitura de Jesus e de leitores cristãos. Ajustes em T-22 e T-26. |
| Supersessionismo como fato | Não dito como fato. Implícito em T-01, T-03 e T-26; risco de leitura em T-24 enquanto o Trecho 3 não existir. |
| Apropriação ou símbolo de enfeite | Nenhum. Tábuas lisas, sem letra hebraica; nenhum rito como Missão; nenhum Sêder cristão. |
| Nome divino fora da regra | Nenhum. Só "o Senhor" e "Deus". Nada de Javé, Jeová ou Tetragrama. |
| Dia com fonte judaica declara `jewish` | Sim em dez_palavras 01 (Lição), Palavras dez_palavras 02 e 03, alianca 01 e 03 (Lição), Palavra alianca 02, nova_alianca 02 a 04. Faltam nova_alianca 01 e 05 (T-21) e alianca 02 se T-06 entrar. |
| Sacks em `sages` | Não cabe (T-05, T-07). |

### F. Fontes das propostas para Trechos futuros (para não errar depois)

Conferi de memória as referências judaicas das propostas 12, 14 e 15, que ainda não viraram texto. Tudo **[V `jewish`]**.

- **Prop. 12, Dia 17, Shabat 31a:** a frase é de **Rava** ("negociaste com fidelidade?", *nasata ve-natata be-emunah*). Dizer o nome. O Talmud também diz que a primeira pergunta é sobre o estudo (Sanhedrin 7a); não chamar de "a primeira" sem essa ressalva.
- **Prop. 14, Dia 8, Bava Metzia 83a:** os carregadores quebraram um barril, e Rabá bar bar Chana tomou as capas deles. Rav mandou **primeiro devolver as capas** ("para que andes no caminho dos bons", Pv 2:20) e **depois pagar o salário** ("e guardes as veredas dos justos"), porque eram pobres e tinham trabalhado o dia todo. E é decisão "além da letra da lei" (*lifnim mi-shurat ha-din*), não regra de direito. Contar os dois passos e essa ressalva.
- **Prop. 14, Avot 2:5 e 2:16:** a numeração varia (2:5 ou 2:6; 2:16 ou 2:21). "Onde não há ninguém, esforce-se para ser alguém" é paráfrase solta de *ish*; melhor: "Onde não há gente de valor, esforce-se para ser gente de valor". Tarfon (2:16) está certo.
- **Prop. 12, Avot 1:15 (Shamai):** certo; o dito completo tem três partes (estudo fixo, falar pouco e fazer muito, receber todos com rosto alegre).
- **Prop. 15, §6:** Berakhot 8b e Bava Batra 14b (tábuas quebradas na arca), Makkot 23b (613), Sanhedrin 56a (sete leis de Noé), Sanhedrin 86a ("não furtarás" como sequestro), Bava Kamma 83b-84a ("olho por olho" como indenização), Yoma 85b (vida acima do Shabat), Eruvin 13b (Hilel e Shamai), Shabat 31a (Hilel), Bamidbar Rabá 13:15 ("setenta faces"): atribuições corretas, a conferir no texto.

## O que não apropriar (lembrete para os próximos Trechos)

- Nenhuma contagem diária de 49 ou 50 dias (Ômer), nenhum Sêder ou Shabat como Missão.
- Nenhuma letra hebraica nas tábuas, no símbolo da Região nem na arte; hebraico só traduzido, explicado e atribuído.
- Nenhuma frase cristã logo depois de uma fonte judaica que a "complete" ou corrija (T-01 é o modelo do erro).
- "Fariseu" só com a exceção do editor e sempre com respeito (T-20).

## Onde a decisão depende de um rabino real

1. **Escopo (Sanhedrin 59a; parecer t §6.3):** ensinar Avot e, mais ainda, o Trecho 4 de As Dez Palavras (Talmud e interpretação) num app cristão. Isso decide se os `sages` do Trecho 1 podem sair de `draft`, e não só o Trecho 4.
2. **Fonte judaica dentro de bloco confessional cristão:** se Avot pode aparecer na Palavra do Mestre, ao lado de versículos do Novo Testamento, ou se deve ficar em bloco próprio com o cabeçalho do parecer t §6.4.
3. **Traduções:** Avot 1:3 (*pras*), 6:2 e 5:16 (e se o corte com reticências de T-05 é aceitável).
4. **A frase sobre a Akedá (T-22)** e a frase sobre o Sêder (T-25).
5. **Regra de nomes divinos em tela** (proposta 15, §6.3, regra 4), antes do Trecho 4.

## Recomendações priorizadas

1. **T-01** (B): reescrever o `why` de `words/dez_palavras/03`.
2. **T-02, T-03, T-05**: atribuição de Avot 6:2; Sl 119:45 no lugar de Gl 5:1; Avot 5:16 no lugar de Sacks.
3. **T-09, T-10, T-14, T-15**: contagem e divisão das tábuas; definição de *berit*; Tanakh × Antigo Testamento católico.
4. **T-20, T-21, T-22, T-24, T-26**: Nicodemos "mestre de Israel" (e "fariseu" com exceção); `jewish` nos Dias 1 e 5; Akedá com fonte; Jr 31 com o destinatário; Shavuot sem "pedra × coração".
5. **T-07**: regra de `sages` na spec (resposta a E-92) e campos `speaker` e `numbering_note`.

## Perguntas ao fundador

1. **[F]** Aceita a regra de T-07 (só literatura rabínica clássica em `sages`; autor moderno vai para a Lição)?
2. **[F]** Aceita a exceção de "fariseu" nos Dias 1 e 5 de A Nova Aliança (decisão compartilhada com d2 e `jewish`)?
3. **[F]** O Trecho 1 de A Nova Aliança pode ir a leitores (mesmo em teste) antes de existirem os Dias de Rm 11 e "Sem o Antigo, não"? Minha recomendação: não sem T-24.

## Tabela resumo

| Código | Sev. | Arquivo e campo | Problema | Correção |
|---|---|---|---|---|
| T-01 | B | `words/dez_palavras/03.yaml`, `why`, `references` | "Não por medo… no amor não há medo" corrige o "temor do Céu" de Avot 1:3 | Novo `why`; tirar 1Jo 4:18 |
| T-02 | C | `words/dez_palavras/02.yaml`, `sages` | Avot 6:2 sem Rabi Yehoshua ben Levi; sem "baraita"; *al tikrei* sem explicação | Novo `text` e `source` |
| T-03 | C | `words/dez_palavras/02.yaml`, `commands` | Gl 5:1 ("jugo") ao lado da Torá como liberdade | Sl 119:45 no lugar |
| T-04 | S | `words/dez_palavras/02.yaml`, `why` | Ok depois de T-03 | Nada a responder ao `sages` |
| T-05 | C | `words/alianca/02.yaml`, `sages` | Autor moderno em `sages` | Avot 5:16 (Davi e Jônatas) |
| T-06 | S | `days/alianca/02.yaml`, s3, `review_domains` | Ideia de Sacks sem autor | Citar Sacks na Lição; somar `jewish` |
| T-07 | C | spec (E-92) e `schemas.ts`, `sages` | Regra do campo vaga | Só literatura rabínica clássica; `speaker`, `numbering_note` |
| T-08 | S | `words/dez_palavras/01.yaml` | Oportunidade | Mekhilta Bachodesh 5 ou BB 14b como `sages` |
| T-09 | C | `days/dez_palavras/01.yaml`, s8 | Divisão 4 e 6 dita como "a tradição" | Cinco e cinco (judaica) e quatro e seis |
| T-10 | C | `days/dez_palavras/01.yaml`, s9 | "Oito dizem não" falha na contagem judaica | "A maior parte" |
| T-11 | S | `days/dez_palavras/01.yaml`, s7 | Incompleta | Dizer que a 2ª Palavra junta deuses e imagens |
| T-12 | S | `days/dez_palavras/01.yaml` | "Lei" por Torá | Explicar "Torá = ensino" uma vez |
| T-14 | C | `days/alianca/01.yaml`, s3, c1, Item 1 | *Berit* definida só como "cria família" | "Compromisso jurado que liga duas partes" |
| T-15 | C | `days/alianca/01.yaml`, s5 | Tanakh = AT vale só para o protestante | Citar o cânon católico |
| T-16 | S | `days/alianca/01.yaml`, c2 | Versão curta sem contrapeso | Novo c2 |
| T-17 | S | `days/alianca/03.yaml`, s1, s2 | Etimologia dita como certa; Abrão/Abraão | "Uma explicação comum" |
| T-18 | S | `words/alianca/03.yaml`, `person.text` | "Rasgado" não está em Jr 34:18 | "Quebrado" |
| T-20 | C | `days/nova_alianca/01.yaml` s2, c1; `words/nova_alianca/01.yaml` | "Mestre da lei" ≠ Jo 3:10 | "Mestre de Israel"; exceção de "fariseu" |
| T-21 | C | `days/nova_alianca/01.yaml` e `05.yaml`, `review_domains` | Falta `jewish` | Somar `jewish`; apoiar RN-189 |
| T-22 | C | `days/nova_alianca/02.yaml`, s5, `references` | Akedá só como "outro jeito"; eco sem fonte | Hb 11:17 e frase sobre a Akedá (ou tirar o eco) |
| T-23 | S | `days/nova_alianca/02.yaml`, s6, Item 5 | "Por origem" ecoa Israel × Igreja | "Onde nasceu, cor, dinheiro" |
| T-24 | C | `days/nova_alianca/03.yaml`, s5 | Jr 31:31 sem "casa de Israel e de Judá" | Texto com destinatário e as duas leituras |
| T-25 | S | `days/nova_alianca/03.yaml`, s1, s2, s6, legenda | Pessach; datação; Êx 13:8; Sêder | Ajustes de precisão |
| T-26 | C | `days/nova_alianca/04.yaml`, s6 | "Pedra × coração" como antigo × novo | Rótulo "leitores cristãos" e Dt 6:6 |
| T-27 | S | `days/nova_alianca/04.yaml` Item 2; Missão d04 | Ok; risco futuro de Ômer | Nunca contagem diária |
| T-28 | S | `days/nova_alianca/05.yaml`, s3 | "Jeito judeu" | "Como era costume entre os judeus" |

Sem achado: T-13 (dez_palavras 02 e 03), T-19 (alianca 03, s5 e s6), T-29 (nova_alianca 06 e Palavras).
