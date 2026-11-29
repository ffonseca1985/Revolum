# Parecer T: a voz de um sábio da Torá e do Talmud

> Conselho consultivo do Evolum. Papel: *talmid chacham*, estudioso da Torá escrita e oral (Mishná, Talmud Bavli e Yerushalmi, Midrash), de Pirkei Avot, de Maimônides e da tradição de Mussar.
> Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e trechos de `TodaAConversa.txt` (seções sobre Árvore da Vida, Cabala, fontes e rotina). Também li o parecer D1 (cabalista) para não repeti-lo: este parecer o complementa pelo lado da *halachá*, do estudo e da formação de caráter, não pelo lado místico.
> Convenção: **[Fonte]** para o que cito com segurança; **[Hipótese]** para inferência minha ou de design; **[Verificar]** para o que exige conferência com edição ou especialista. A numeração de Pirkei Avot varia entre edições nos capítulos 2 a 6. Uso a numeração da Sefaria e indico variantes quando as conheço.
> Limite do parecer: isto não é *psak* (decisão haláchica). Onde houver dúvida de lei judaica, a palavra é de um rabino competente, e o Evolum ainda não consultou nenhum.

---

## 1. Veredito em uma frase

A tradição judaica tem mais a ensinar ao Evolum sobre **como** aprender (estudo fixo, em dupla, pela pergunta, com o caráter trabalhado um traço por vez, e com retorno sem humilhação) do que sobre a Árvore da Vida. Mas ela discorda de um ponto central do produto: **o estudo, na tradição, é *lishmá*, feito por si mesmo**. A tradição aceita recompensa como andaime, desde que o andaime seja desmontado. O Evolum ainda não tem plano para desmontá-lo.

---

## 2. Premissas que eu questiono

### 2.1 A árvore do Evolum cresce pelo lado errado

O histórico define raízes como "Palavra de Deus e valores" e folhas como "aprendizados". A Mishná tem uma imagem exata sobre isso:

- **[Fonte: Avot 3:17, Rabi Elazar ben Azariá]** Quem tem sabedoria maior que as ações é como uma árvore de muitos galhos e poucas raízes: vem o vento, a arranca e a derruba. Quem tem ações maiores que a sabedoria é como uma árvore de poucos galhos e muitas raízes: todos os ventos do mundo não a movem.

Para a tradição, **as raízes são as ações**, não o conteúdo estudado. O modelo atual dá XP e Seeds sobretudo a lições, revisões e unidades (galhos e folhas). As missões práticas valem 30 XP, menos que uma unidade (100) ou uma trilha (500). **A árvore do Evolum, como está, recompensa exatamente a árvore que a Mishná diz que cai.**

**Recomendação:** inverter a visualização. Lições fazem crescer galhos; missões reais e cumpridas fazem crescer raízes; e a árvore deve mostrar o desequilíbrio ("muitos galhos, poucas raízes") como convite, não como nota. A mesma ideia aparece na Escritura cristã (Tiago 1:22, já na lista do projeto; Mateus 7:24-27, a casa na rocha), o que permite uma ponte honesta, sem fundir as tradições.

### 2.2 "Duolingo para a vida" é estudo solitário; a tradição é estudo em dupla

- **[Fonte: Berachot 63b]** a Torá só se adquire em grupo (*chaburá*).
- **[Fonte: Taanit 7a, Rabi Chanina]** "Muito aprendi com meus mestres, mais com meus colegas, e com meus alunos mais que com todos."
- **[Fonte: Avot 1:6, Yehoshua ben Perachiá]** "Faz para ti um mestre, adquire para ti um companheiro, e julga toda pessoa pelo lado favorável."

Um app de microlições individuais, corrigidas por servidor, é o oposto do *beit midrash*, que é barulhento, em pares e argumentativo. Não estou dizendo que o formato está errado; estou dizendo que **a parte da tradição mais útil ao Evolum é justamente a que o MVP deixou para depois** (comunidade, pares). Há como trazê-la sem rede social (ver seção 4.2).

### 2.3 Questões de múltipla escolha não servem para ética

O prompt mestre prevê múltipla escolha corrigida no servidor. Para cálculo e português, ótimo. Para caráter, perdão e discernimento, a tradição ensina outra coisa:

- **[Fonte: Eruvin 13b]** sobre as escolas de Hillel e Shammai: "estas e aquelas são palavras do Deus vivo"; a lei seguiu Hillel porque seus discípulos eram humildes e citavam a opinião de Shammai antes da própria.
- **[Fonte: Mishná Eduyot 1:5]** discute por que as opiniões minoritárias são registradas mesmo quando a lei não as segue.

Se o Evolum puser uma pergunta de valor com uma única resposta "certa" e der Seeds a quem acertar, ensina a adivinhar o que o app quer ouvir. **Recomendação:** dois tipos de atividade no modelo de dados, `conhecimento` (corrigível, pontuável) e `discernimento` (sem gabarito, sem pontuação por resposta, com feedback que apresenta posições diferentes e suas razões). Isto tem impacto direto no domínio Assessment.

### 2.4 Frases de sabedoria podem virar sermão contra o pobre

O público-alvo é gente sem recursos. Algumas frases célebres, mal usadas, viram ferramenta de resignação:

- **[Fonte: Avot 4:1, Ben Zomá]** "Quem é rico? Quem se alegra com sua porção." Dita a quem passa fome, é crueldade.
- **[Fonte: Yoma 35b]** Hillel, pobre, subiu ao telhado da casa de estudo para ouvir a aula na neve; o Talmud conclui que "Hillel obriga os pobres", isto é, a pobreza não isenta do estudo. Usada sem cuidado, vira "se você não aprende, é porque não quer".

A mesma Mishná tem o contrapeso:

- **[Fonte: Avot 3:17]** "Se não há farinha, não há Torá; se não há Torá, não há farinha."
- **[Fonte: Avot 2:2]** "Belo é o estudo da Torá com o trabalho (*derech eretz*)."

**Regra editorial que proponho:** nenhuma frase sobre contentamento, esforço ou disciplina é publicada sem que a mesma unidade trate de necessidades materiais e direitos (o histórico já cita Amartya Sen e a abordagem das capacidades). A tradição judaica é exigente com o indivíduo **e** com a comunidade que o sustenta; usar só a metade individual é deturpá-la.

### 2.5 "Bíblia, Torá, Cabala" como trilha de um app cristão: falta a pergunta prévia

O currículo lista "Torá" como trilha. Para um judeu, Torá não é só o Pentateuco; inclui a Torá oral (Mishná, Talmud, Midrash, comentaristas) e uma comunidade viva que a interpreta. Um app cristão que "ensina Torá" sem um judeu no processo vai ensinar o Antigo Testamento lido por cristãos e chamá-lo de Torá. Isso é legítimo como estudo cristão do AT, mas não deve usar o nome. Ver seção 6.

---

## 3. Lishmá e gamificação: onde a tradição discorda e onde concede

Este é o ponto de maior atrito entre a tradição e o produto. Precisa ser enfrentado com precisão, porque a tradição **não** é simplesmente contra recompensas.

### 3.1 O que ela diz contra

- **[Fonte: Avot 1:3, Antígono de Sochó]** "Não sejais como servos que servem o mestre para receber recompensa, mas como servos que servem sem visar recompensa."
- **[Fonte: Avot 2:12, Rabi Yossi]** "Que todas as tuas ações sejam em nome do Céu."
- **[Fonte: Maimônides, *Hilchot Teshuvá* 10:1-2]** o serviço por amor, sem visar recompensa, é o grau mais alto.
- **[Fonte: Avot 4:2, Ben Azai]** "A recompensa de uma mitzvá é uma mitzvá." A recompensa de fazer o bem é a capacidade de fazer mais bem.

### 3.2 O que ela concede

- **[Fonte: Pesachim 50b]** "Que a pessoa sempre se ocupe da Torá e das mitzvot, mesmo que não *lishmá*, pois do não-*lishmá* chega ao *lishmá*." A tradição aceita motivação imperfeita como porta de entrada.
- **[Fonte: Maimônides, introdução ao cap. *Chelek* (Comentário à Mishná, Sanhedrin cap. 10)]** a analogia do professor que dá nozes e doces à criança para que estude, depois roupas, depois dinheiro, depois honra, até que ela entenda que o estudo vale por si.
- **[Fonte: *Hilchot Teshuvá* 10:5]** ensina-se a quem ainda não compreende a servir pela recompensa, "até que seu conhecimento aumente" e sirva por amor.
- **[Fonte: Avot 5:23, Ben He He; 5:21 ou 5:22 em outras edições]** "Conforme o esforço, a recompensa." Recompensa-se o esforço, não o talento nem o resultado.

### 3.3 O que isso exige do Evolum

1. **A gamificação precisa de um plano de saída**, não só de limites. Maimônides descreve uma *escada* de motivações que sobe. O Evolum descreve um sistema de recompensas estável. **[Hipótese de design]** Com o avanço, Seeds e XP deveriam perder destaque visual, e o app passa a mostrar o que a pessoa fez fora da tela, o que ensinou a outro e o que mudou. A medida de sucesso seria **a pessoa precisar cada vez menos do incentivo**. Isso é coerente com o manifesto ("não formar dependentes da plataforma").
2. **Recompensar esforço, não acerto.** Pela regra "conforme o esforço, a recompensa", o "domínio demonstrado" (50 XP) não deveria valer mais que a revisão persistente de quem tem dificuldade. Hoje o modelo premia quem já sabe.
3. **"A recompensa de uma mitzvá é uma mitzvá" dá o critério da loja.** Seeds deveriam comprar sobretudo **mais oportunidades de aprender e servir** (desafios extras, um material para dar a outro, um certificado para quem ensinou alguém), e não cosméticos. Temas e avatares podem existir, mas não deveriam ser o centro da economia.
4. **Atenção à analogia das nozes.** Maimônides fala de crianças e, em *Teshuvá* 10:5, também de "mulheres e iletrados", um enquadramento de sua época que não deve ser transposto para adultos pobres. **O Evolum não deve tratar seu público como criança que precisa de doce.** A escada vale para qualquer aprendiz; o paternalismo, não.

---

## 4. O que a tradição ensina, por tema, e como aplicar

### 4.1 Estudo contínuo: *talmud torá*, *keva*, Daf Yomi

- **[Fonte: *Hilchot Talmud Torá* 1:8]** a obrigação de estudar vale para pobre e rico, saudável e doente, jovem e muito velho. É o fundamento mais antigo que conheço para "educação para todos".
- **[Fonte: Avot 1:15, Shammai]** "Faz do teu estudo algo fixo; fala pouco e faz muito; recebe toda pessoa com semblante alegre." *Keva* é **hora marcada**, não contador de dias seguidos.
- **[Fonte: Avot 2:16, Rabi Tarfon]** "Não cabe a ti terminar a obra, mas também não és livre para desistir dela."
- **Daf Yomi:** proposto por Rabi Meir Shapiro em 1923; uma folha do Talmud por dia, a mesma no mundo inteiro, em um ciclo de cerca de sete anos e meio. O que torna o Daf Yomi poderoso não é a sequência pessoal, é a **sincronização**: dois desconhecidos em continentes diferentes estão na mesma página no mesmo dia e podem conversar sobre ela. A conclusão do ciclo é celebrada em festa coletiva (*siyum*), não com ranking.
- **Rabi Akiva começou aos 40 anos** **[Fonte: Avot de-Rabi Natan, versão A, cap. 6; Verificar a edição]**, ao ver a pedra furada pela água que pinga: "se a água mole fura a pedra dura, as palavras da Torá, que são duras como ferro, entrarão no meu coração de carne". É a melhor história que a tradição tem para o adulto que acha que "já passou da idade".

**Aplicação ao Evolum:**
- Substituir o *streak* por **hora fixa escolhida pelo usuário** ("meu momento de estudo é às 6h40, no ônibus"). Mede-se a fidelidade à hora ao longo do mês, sem contador que zera.
- Criar uma **"Lição do Dia" comum**: todos os usuários de uma trilha veem a mesma microlição no mesmo dia. Isso cria conversa fora do app (família, igreja, trabalho) sem exigir rede social. Quem perder, segue na própria porção; a do dia é convite, não obrigação.
- Celebrar conclusões de trilha como **festa coletiva** (*siyum*): "1.240 pessoas terminaram hoje a trilha de orçamento". Sem nomes, sem ranking.

### 4.2 Aprender em dupla (*chavruta*) e pela pergunta

- **[Fonte: Avot 2:5, Hillel]** "O envergonhado não aprende, e o impaciente não ensina." A vergonha de perguntar é o maior inimigo do aluno pobre que foi humilhado na escola.
- **[Fonte: Eruvin 54b]** Rabi Pereida repetia a lição 400 vezes para um aluno que não entendia. Isso é paciência como método, não como virtude abstrata.
- **[Fonte: Avot 6:6; 6:5 em algumas edições]** entre as 48 maneiras de adquirir a Torá: "pergunta e responde, ouve e acrescenta", "aprende para ensinar", "carrega o fardo com o companheiro".
- **Hagadá de Pessach, os quatro filhos:** ao filho que não sabe perguntar, "abre tu para ele". É instrução diferenciada com dois mil anos de idade.
- **[Fonte: Kiddushin 40b]** "O que é maior, o estudo ou a ação? O estudo, porque leva à ação." E **[Fonte: Avot 1:17]** "Não é o estudo o principal, mas a ação." A tensão entre as duas é intencional e é um ótimo tema de *chavruta*.

**Aplicação ao Evolum (sem comunidade no MVP):**
- **Missão "com alguém"**: ao fim de certas lições, uma pergunta aberta para discutir com uma pessoa real. O app não verifica a conversa; pergunta apenas, depois, "o que a outra pessoa disse que você não tinha pensado?". O registro é do usuário, não do app.
- **Formato *chavruta* em duas vozes**: a lição apresenta duas posições defensáveis (A e B), e a pessoa tem de argumentar pela que **não** escolheu antes de ver o comentário. Sem gabarito.
- **"Pergunta da semana"** como entrega do usuário: em vez de só responder, a pessoa formula uma pergunta sobre a lição. Pergunta boa é sinal de compreensão.
- **Linguagem do feedback**: nunca "errado!". Usar o modelo de Hillel e Rabi Pereida, algo como "vamos ver de outro jeito", com uma explicação nova e não a mesma repetida.

### 4.3 *Machloket leshem shamayim*: discordar em nome do Céu

- **[Fonte: Avot 5:17]** discordância em nome do Céu (Hillel e Shammai) perdura; a que não é (Korach e seu grupo) não perdura.
- **[Fonte: Bava Metzia 58b]** envergonhar alguém em público é comparado a derramar sangue.

**Aplicação:** trilha de pensamento crítico e de relações com uma unidade sobre **como discordar**: reformular a posição do outro antes de responder (o gesto da escola de Hillel em Eruvin 13b), separar a pessoa do argumento e mudar de ideia sem perder a dignidade. É também a base das regras de convivência quando houver comunidade: nenhuma correção pública humilhante, incluindo as do próprio app.

### 4.4 Formação de caráter: *middot* e Mussar

O parecer D1 já propôs o *Cheshbon HaNefesh* (Lefin) e a escada de *Mesilat Yesharim*. Acrescento:

- **[Fonte: Maimônides, *Hilchot De'ot* 1:4]** o caminho do meio (*derech habeinonit*) como medida da maioria dos traços. E **[*Hilchot De'ot* 2:2; Verificar o parágrafo]** para corrigir um extremo, a pessoa vai por um tempo ao extremo oposto até voltar ao meio. É uma pedagogia de correção de hábito, não de culpa.
- **Rabi Israel Salanter (séc. XIX)** insistia em trabalho pequeno, repetido e com emoção (*hitpaalut*): repetir em voz alta, com sentimento, uma frase curta sobre o traço que se trabalha. **[Hipótese de design]** Combina com áudio curto e funciona para quem lê com dificuldade.
- **[Fonte: *Mesilat Yesharim*, introdução]** o fundamento é a pessoa esclarecer qual é sua obrigação no mundo. É uma pergunta de propósito, não de produtividade.

**Aplicação:** a dimensão "caráter" do Evolum deve trabalhar **um traço por vez, por uma ou duas semanas**, com: (1) uma frase curta para repetir, (2) uma situação concreta do dia em que o traço aparece, (3) um balanço noturno de 2 minutos. **Nunca pontuar o traço em si** ("paciência: 72/100"). Pontua-se, se for o caso, a prática de registrar, nunca a virtude. Isso já está na constituição ("não atribuir nota ao valor humano") e a tradição confirma: *middot* não se medem de fora.

### 4.5 *Teshuvá* como processo

O D1 já cobriu o critério de Maimônides (*Teshuvá* 2:1-2: estar na mesma situação e agir diferente). Acrescento duas peças:

- **[Fonte: *Hilchot Teshuvá* 3:4]** a pessoa deve se ver o ano inteiro como metade mérito, metade falta, de modo que **a próxima ação decide a balança**. É a melhor formulação que conheço para o "recomeço" do app: o passado não está zerado nem é sentença; a próxima ação importa.
- **[Fonte: Berachot 34b]** "No lugar onde estão os que retornaram, nem os justos completos podem estar." E Maimônides (*Teshuvá* 7:8, **[Verificar o parágrafo]**) proíbe lembrar a quem retornou suas faltas antigas.

**Aplicação:** o histórico de ausências **não deve ser exibido** ao usuário que volta. Nada de "você ficou 23 dias sem estudar". Mostrar o que ele já tinha construído e o próximo passo. Ausência não é dado de produto para mostrar à pessoa.

### 4.6 *Tzedaká* e *chessed*

- **[Fonte: Avot 1:2, Shimon HaTzadik]** o mundo se sustenta sobre três coisas: a Torá, o serviço e os atos de bondade (*gemilut chassadim*).
- **[Fonte: Sukká 49b]** os atos de bondade são maiores que a *tzedaká* em três aspectos: a *tzedaká* se faz com dinheiro, a bondade com o corpo e com o dinheiro; a *tzedaká* é para os pobres, a bondade para pobres e ricos; a *tzedaká* é para os vivos, a bondade para vivos e mortos.
- **Escada de Maimônides** (*Matanot Aniyim* 10:7-14), já no D1: o grau mais alto é tornar a pessoa autossuficiente.

**Aplicação, com um ponto novo:** o público do Evolum é tratado no histórico como **beneficiário**. A distinção de Sukká 49b dá a ele o papel de **agente**: quem não tem dinheiro pode praticar *chessed* (visitar um doente, ensinar o filho do vizinho a ler, acompanhar um idoso ao posto). O estágio "multiplicar" não deve ser reservado a quem chegou ao topo; o mais pobre dos usuários pode fazer *chessed* no primeiro dia. Isso devolve dignidade, que é a preocupação central da escada de Maimônides.

Cuidado com a Floresta de Seeds: dar Seeds virtuais "a uma causa" não é *tzedaká*, e não deve ser chamado assim. Se houver doação real, ela vem do patrocinador, e o app deve dizer isso com clareza.

### 4.7 Shabat como descanso

- **[Fonte: Êxodo 31:16-17]** o Shabat é chamado de sinal (*ot*) entre Deus e os filhos de Israel. Por isso ele é, para o judaísmo, uma marca de aliança, não só uma boa prática de saúde.
- **[Fonte: Sanhedrin 58b]** a lei talmúdica desaconselha que um não judeu observe o Shabat como judeu. Há discussão posterior sobre o alcance disso; **[Verificar com rabino]**.
- Abraham Joshua Heschel, *The Sabbath* (1951): o Shabat como "santuário no tempo". É uma leitura moderna e bonita, citável como tal.

**Aplicação:** concordo com o D1: um **dia de descanso configurável**, que conta como cumprido, sem notificações. Acrescento: **o app inteiro deve ter um ritmo semanal, não diário**. O sétimo dia não é um dia "perdido" na sequência; é parte da estrutura. E **não chamar de "Shabat"**, nem usar velas, chalá ou bênçãos hebraicas na interface. Para o público cristão, o domingo (Dia do Senhor) tem seu próprio fundamento, que o parecer cristão pode desenvolver.

### 4.8 *Tikun olam* e responsabilidade comunitária

Precisão histórica, porque o termo é usado sem cuidado:

- Na Mishná, *mipnei tikun ha-olam* ("para o bom ordenamento do mundo") é **fundamento jurídico para reformas legais**, sobretudo no tratado Guitin, cap. 4 **[Fonte]**. É um conceito social e legal, não místico.
- Na oração *Aleinu*: "aperfeiçoar o mundo sob o reino do Todo-Poderoso".
- Na Cabala luriana, *tikun* ganha sentido cósmico (reparar as centelhas dispersas).
- O uso moderno como "justiça social" vem sobretudo do judaísmo americano do século XX.

**Aplicação:** se o Evolum usar *tikun olam*, deve usar o sentido mishnaico, mais modesto e mais útil: **instituições e regras justas**, não só boas intenções individuais. A trilha de cidadania (direitos, golpes, desinformação) é o lugar natural. Complementa:

- **[Fonte: Avot 2:4, Hillel]** "Não te separes da comunidade."
- **[Fonte: Avot 2:5, Hillel]** "Onde não há gente, esforça-te para ser gente."
- **[Fonte: Mishná Sanhedrin 4:5]** "Quem salva uma vida, é como se salvasse um mundo inteiro." **Atenção:** há manuscritos e edições com "uma vida de Israel" e outros com "uma vida". Citar indicando a variante. Usar só a versão universal sem nota é uma edição silenciosa do texto.

### 4.9 Gratuidade do ensino

- **[Fonte: Nedarim 37a]** "Assim como eu [ensinei] de graça, vós [ensinai] de graça." É a base da proibição de lucrar com o ensino da Torá, discutida por Maimônides em *Hilchot Talmud Torá* (cap. 3) **[Verificar o parágrafo]**.
- O paralelo com Mateus 10:8 ("de graça recebestes, de graça dai"), que já está na lista do projeto, é real. Apresentar como **convergência** entre as duas tradições, não como a mesma frase.

Isso fortalece a cláusula constitucional "conhecimento essencial gratuito" e dá um critério para a loja: **nenhum conteúdo de fonte sagrada, de nenhuma tradição, pode ficar atrás de Seeds**.

---

## 5. Microlições aplicáveis: trilha "Ética dos Pais" (Pirkei Avot)

**Por que Avot:** é o tratado da Mishná sem lei ritual, só ética. É o texto judaico mais lido por não judeus, tem tradição de leitura semanal (um capítulo por Shabat, do Pessach a Shavuot, em muitas comunidades até o outono) e frases curtas que cabem numa tela. É a porta de entrada mais respeitosa e mais rica que a tradição oferece ao Evolum.

**Formato de cada microlição (5 a 8 minutos):**
1. **Texto** (uma mishná, tradução revisada, referência exata, nota de numeração se variar).
2. **Quem disse** (uma ou duas linhas: nome, época, contexto). Isso combate a leitura de "frase motivacional sem dono".
3. **Pergunta de reflexão** (aberta, sem gabarito).
4. **Missão do dia** (uma ação pequena e concreta).
5. **Balanço noturno** (uma pergunta de 30 segundos, opcional).
6. Opcional: **pergunta para a dupla** (missão "com alguém").

**Quinze exemplos**, em ordem sugerida:

| # | Fonte | Texto (síntese) | Pergunta de reflexão | Missão do dia |
|---|---|---|---|---|
| 1 | Avot 1:14 (Hillel) | Se não eu, quem? Se só para mim, o que sou? Se não agora, quando? | Qual das três perguntas te incomoda mais hoje? | Faça hoje uma coisa que você vem adiando há mais de uma semana. |
| 2 | Avot 1:15 (Shammai) | Faz do estudo algo fixo; fala pouco, faz muito; recebe todos com semblante alegre. | Em que hora do seu dia o estudo cabe sem brigar com o resto? | Escolha e anote sua hora fixa de estudo. |
| 3 | Avot 1:6 (Yehoshua ben Perachiá) | Faz para ti um mestre, adquire um companheiro, julga todos pelo lado favorável. | Quem poderia ser seu companheiro de estudo? | Quando alguém te irritar hoje, pense numa explicação favorável antes de reagir. |
| 4 | Avot 2:5 (Hillel) | O envergonhado não aprende; o impaciente não ensina. | O que você deixou de perguntar por vergonha? | Faça hoje uma pergunta que você tinha medo de fazer. |
| 5 | Avot 2:16 (Rabi Tarfon) | Não cabe a ti terminar a obra, nem és livre para desistir dela. | Que tarefa grande demais está te paralisando? | Faça a menor parte possível dessa tarefa. |
| 6 | Avot 3:17 (R. Elazar ben Azariá) | Sabedoria maior que as ações: muitos galhos, poucas raízes. | O que você já sabe e ainda não pratica? | Transforme um aprendizado da semana em uma ação. |
| 7 | Avot 3:17 (idem) | Se não há farinha, não há Torá; se não há Torá, não há farinha. | O que precisa estar resolvido na sua vida para você conseguir aprender? | Anote uma necessidade concreta e um passo (ou um serviço público) para tratá-la. |
| 8 | Avot 4:1 (Ben Zomá) | Quem é sábio? Quem aprende com todo ser humano. | Com quem você acha que não tem nada a aprender? | Pergunte algo a essa pessoa e escute a resposta até o fim. |
| 9 | Avot 4:1 (idem; cita Provérbios 16:32) | Quem é forte? Quem domina seu impulso. | Em que situação seu impulso costuma decidir por você? | Quando o impulso vier, conte até dez e escolha. |
| 10 | Avot 4:2 (Ben Azai) | Uma boa ação puxa outra; a recompensa de uma boa ação é uma boa ação. | Uma coisa boa que você fez já te levou a outra? | Faça um pequeno ato de bondade e repare no que vem depois. |
| 11 | Avot 4:3 (Ben Azai) | Não desprezes nenhuma pessoa, pois não há pessoa que não tenha sua hora. | Quem você costuma não enxergar no seu dia? | Cumprimente pelo nome alguém que normalmente passa despercebido. |
| 12 | Avot 4:20 (Rabi Meir) | Não olhes o recipiente, mas o que há dentro. | Que julgamento você fez pela aparência esta semana? | Converse com alguém que você julgou mal pela aparência. |
| 13 | Avot 5:17 | Discordância em nome do Céu perdura. | Qual foi sua última discussão: você queria a verdade ou queria vencer? | Antes de discordar hoje, repita com suas palavras o que o outro disse. |
| 14 | Avot 5:23 (Ben He He) | Conforme o esforço, a recompensa. | Em que você se esforça sem ver resultado ainda? | Registre o esforço de hoje, não o resultado. |
| 15 | Avot 1:17 (Shimon ben Gamliel) | Não é o estudo o principal, mas a ação. | Depois de 15 lições, o que mudou fora da tela? | Escolha um aprendizado para manter como prática na próxima semana. |

Observações editoriais:
- As frases acima são **sínteses minhas** para o quadro. A versão publicada precisa de tradução revisada, de preferência a partir do hebraico e com conferência por especialista. **[Verificar]** a licença de qualquer tradução portuguesa existente antes de reproduzi-la.
- A lição 7 é obrigatória no conjunto: ela impede que a trilha vire sermão de esforço individual (ver 2.4).
- A lição 9 é uma boa ponte entre tradições, porque Ben Zomá cita um versículo que já está na lista bíblica do Evolum (Provérbios 16:32). Mostrar isso ensina que as duas tradições leem o mesmo texto de modos diferentes.

**Outras microlições do Talmud (para uma segunda trilha, com contexto):**
- Hillel e o homem que queria aprender "num pé só" **[Fonte: Shabat 31a]**: "O que te é odioso, não faças ao próximo; o resto é comentário: vai e estuda." A frase final, "vai e estuda", é a que normalmente se omite, e é a mais importante para um app de aprendizagem.
- Choni e a alfarrobeira **[Fonte: Taanit 23a]**: um homem planta uma árvore que só dará frutos em setenta anos: "assim como meus pais plantaram para mim, eu planto para meus filhos". É a imagem mais honesta para as Seeds e para a Floresta. Pode ser fundamento do símbolo, com citação, sem usar Sefirot.
- Rabi Akiva e a pedra **[Fonte: ARN A 6]**: começar adulto.
- Rabi Pereida e as 400 repetições **[Fonte: Eruvin 54b]**: paciência de quem ensina.

---

## 6. Respeito: o que não apropriar e como apresentar

### 6.1 O que é próprio do povo judeu e não deve ser usado como material do app

- **Ritos e objetos:** Shabat como rito, *tefilin*, *talit*, *mezuzá*, *shofar*, Sêder de Pessach ("Páscoa cristã com Sêder"), velas de Chanucá, a contagem do Ômer (inclusive a versão cabalística de 49 dias de *middot*, que é tentadora como "desafio de 49 dias" e não deve ser copiada). Nada disso entra como cosmético na loja, ícone ou "desafio".
- **Nomes divinos em hebraico:** o Tetragrama não deve aparecer escrito, nem transliterado como "Javé" ou "Jeová" em conteúdo associado à tradição judaica, nem em certificados impressos que podem ir para o lixo. **[Verificar com rabino]** a regra para telas; para papel, a cautela é clara.
- **Símbolos:** Estrela de Davi e menorá como decoração. **[Hipótese, observação de contexto]** no Brasil há um uso crescente de símbolos judaicos em ambientes evangélicos, que muitos judeus percebem como apropriação. O Evolum não deve entrar nessa estética.
- **Hebraico como enfeite:** palavras hebraicas usadas para dar ar de mistério ou autenticidade. Se um termo hebraico aparecer, que seja traduzido, explicado e atribuído.

### 6.2 O que cristianiza ou deforma

- **Supersessionismo implícito:** apresentar a tradição judaica como etapa preparatória "cumprida" pelo cristianismo. Num app de inspiração cristã, a tentação é quase automática. Regra: **a fonte judaica fala por si**, sem frase final do tipo "e Jesus completou isso".
- **"Antigo Testamento" como sinônimo de Torá**: são conjuntos diferentes, em ordens diferentes, lidos por comunidades diferentes. Dizer "Bíblia Hebraica" ou "Tanach" quando o contexto é judaico.
- **Fariseu como insulto:** no vocabulário evangélico brasileiro, "fariseu" virou sinônimo de hipócrita legalista. Mas Hillel, Rabi Akiva e Gamaliel eram da tradição farisaica, e Paulo, autor de Romanos 12:2, se apresenta como fariseu e discípulo de Gamaliel (Atos 22:3; Filipenses 3:5). **Recomendação:** o conteúdo cristão do Evolum não deve usar "fariseu" pejorativamente, e a trilha bíblica pode tratar disso com honestidade. É um caso em que respeitar a tradição judaica também melhora a leitura cristã.
- **"Legalismo"** como resumo do judaísmo: a *halachá* é um caminho ("halachá" vem de "andar"), não uma contabilidade de méritos. A seção 3 deste parecer mostra que a tradição tem a crítica ao serviço por recompensa dentro de si.
- **Confusão com judaísmo messiânico:** apresentar fontes judaicas em app cristão pode ser lido como proselitismo dirigido a judeus. **Regra:** nenhuma trilha, missão ou notificação pode ter judeus como alvo de conversão.

### 6.3 Ensinar Torá a não judeus: há uma questão haláchica real

**[Fonte: Sanhedrin 59a]** há uma discussão talmúdica sobre não judeus que estudam Torá. A conclusão citada costuma restringir esse estudo às leis que dizem respeito aos próprios não judeus (as sete leis dos filhos de Noé), com Maimônides tratando do tema em *Hilchot Melachim* 10:9 **[Verificar]**. Muitas autoridades contemporâneas permitem ensinar ética e textos como Avot a não judeus. Mas o ponto existe, e um projeto respeitoso pergunta antes. **Recomendação:** antes de publicar a trilha, ouvir um rabino sobre o escopo (Avot e narrativas éticas, sim; *halachá* ritual e Cabala, provavelmente não).

### 6.4 Como apresentar

Um cabeçalho fixo para toda unidade de fonte judaica, mais ou menos assim:

> "Este texto vem da tradição judaica, que o estuda e vive há mais de dois mil anos. Nós o apresentamos com gratidão e respeito, tal como é lido nessa tradição. O Evolum é um projeto de inspiração cristã: onde as leituras cristã e judaica divergem, dizemos isso com clareza."

E, no Knowledge Engine (o D1 já propôs os tipos de relação), cada fonte deve ter `tradição`, `obra`, `localização` (tratado e folha, capítulo e mishná), `edição/numeração`, `tradutor`, `licença` e `revisor da tradição`. **Nenhuma fonte judaica é publicada sem revisor judeu.**

---

## 7. Riscos editoriais e técnicos específicos

1. **Citações inventadas por IA.** Modelos de linguagem atribuem frases falsas ao Talmud com frequência, e o "provérbio talmúdico" apócrifo circula muito na internet em português. **Regra técnica:** conteúdo de fonte judaica só entra a partir de um texto-fonte verificado (hebraico/aramaico com referência), nunca a partir de geração livre. O Mentor IA futuro não deve citar Talmud sem recuperar o texto de uma base revisada.
2. **Numeração de Avot.** As edições divergem nos capítulos 2 a 6. Guardar no banco a referência com o campo `numeração_edição` e mostrar a variante.
3. **Licenças de tradução.** A Sefaria disponibiliza muitos textos com licenças variadas (domínio público, CC-BY, CC-BY-NC e outras); a licença é por texto e por tradução. **[Verificar]** caso a caso. Traduções portuguesas livres são escassas; traduzir internamente exige revisão.
4. **Contexto suprimido.** Frases de Avot sem o nome de quem disse viram autoajuda. Exigir o campo "quem disse e quando".
5. **Gabarito em pergunta ética.** Ver 2.3: o esquema de Assessment precisa de um tipo de atividade sem resposta correta.

---

## 8. Recomendações priorizadas

**Para o MVP (baixo custo, alto ganho):**
1. **Hora fixa no lugar do *streak*** e retorno sem exibir as ausências (*keva* + *Teshuvá* 3:4 e 7). Ritmo semanal com dia de descanso que conta como cumprido.
2. **Dois tipos de atividade:** `conhecimento` (corrigível, pontuável) e `discernimento` (sem gabarito, sem pontos por resposta).
3. **Missões fazem crescer raízes** (Avot 3:17): rever o peso de XP e Seeds a favor da ação real e do esforço (Avot 5:23), não do acerto.
4. **Missão "com alguém"** em parte das lições (*chavruta* fora da tela).
5. **Regra editorial "farinha e Torá":** nenhuma lição de esforço ou contentamento sem tratar também de necessidade material e direito.

**Para a primeira trilha espiritual opcional:**
6. **Trilha "Ética dos Pais"** com as 15 microlições da seção 5, tradução revisada, revisor judeu e consulta prévia sobre o escopo (6.3).
7. **Choni e a alfarrobeira** (Taanit 23a) como narrativa fundadora do símbolo das Seeds, no lugar das Sefirot.

**Para a economia e a fase "multiplicar":**
8. **Plano de saída da gamificação** (escada de Maimônides): a recompensa extrínseca perde destaque conforme a pessoa avança; mede-se a independência do incentivo.
9. **Seeds compram oportunidades de aprender e servir** (Avot 4:2), não só cosméticos. Nenhum conteúdo de fonte sagrada atrás de Seeds (Nedarim 37a; Mt 10:8).
10. ***Chessed* desde o primeiro dia** (Sukká 49b): o usuário pobre é agente de bondade, não só beneficiário.

**Governança:**
11. **Um rabino ou educador judeu no conselho**, com poder de veto sobre conteúdo judaico. Este parecer é uma simulação e não substitui essa pessoa.
12. **Lista de proibições** (seção 6.1 e 6.2) incorporada ao guia editorial e às regras do admin: ritos, nomes divinos, símbolos, supersessionismo, "fariseu" pejorativo, alvo de conversão.

---

## 9. Perguntas que o fundador precisa responder

1. **O que o Evolum mede como sucesso:** XP acumulado ou independência do incentivo? As duas metas puxam o produto para lados opostos.
2. **A trilha judaica é para conhecer a tradição judaica ou para enriquecer a leitura cristã?** São projetos legítimos e diferentes, com regras diferentes. Misturar os dois é o caminho mais curto para a apropriação.
3. **Quem é o *chavruta* do usuário na Fase 1?** Se a resposta for "a IA", a tradição tem uma objeção: a dupla existe para que uma pessoa real nos desafie e nos veja. A IA pode ajudar a preparar a conversa, mas não deve substituí-la.
4. **O símbolo da árvore pode ter raízes feitas de ações?** Se sim, a economia de XP e Seeds precisa mudar. Se não, Avot 3:17 não deve ser citado no app, porque o contradiria.

---

*Fecho com Rabi Tarfon (Avot 2:16): não cabe ao Evolum terminar a obra de transformar a humanidade, mas também não é livre para desistir dela. O primeiro passo é pequeno: estudar com hora marcada, com alguém, perguntando, e agir antes de acumular galhos.*
