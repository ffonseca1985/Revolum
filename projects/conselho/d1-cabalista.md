# Parecer D1: a voz de um estudioso judeu da Cabala

> Conselho Evolum, papel "d1 — judeu cabalista". Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e os trechos de `TodaAConversa.txt` sobre Cabala, Sefirot, Nefesh/Ruach/Neshamah, Luria, Maimônides e o exemplo de metadados com "Gevurah" (linhas ~700, ~1860-1900, ~4428-4620, ~4880-4930, ~5180).
> Convenção: **[Fonte]** indica referência tradicional que conheço com segurança razoável (a numeração de capítulos e versículos pode variar entre edições). **[Interpretação]** indica uma leitura de escola específica, em geral chassídica. **[Hipótese]** indica opinião minha, que precisa ser validada.

---

## 1. Veredito em uma frase

O Evolum pode e deve se inspirar na sabedoria prática judaica (teshuvá, middot/mussar, estudo fixo, chavruta, tzedaká, descanso), e isso combina muito bem com a constituição do projeto. Já o uso das **Sefirot como esqueleto do produto e do progresso do usuário** é a parte mais frágil e mais arriscada da proposta. Recomendo retirá-las do núcleo e mantê-las no máximo como trilha de estudo opcional, escrita e revisada por educadores judeus.

---

## 2. Premissas que eu questiono

1. **"A Árvore da Vida é da Cabala."** Só em parte. A árvore da vida é antes um símbolo bíblico compartilhado: Gênesis 2:9, Provérbios 3:18 ("é árvore de vida para os que dela lançam mão", dito da sabedoria e, na liturgia judaica, aplicado à Torá) e Apocalipse 22:2 (exclusivo do cânon cristão). O diagrama das dez Sefirot é outra coisa: um mapa místico de atributos divinos. **O Evolum não precisa da Cabala para ter a Árvore da Vida.** A metáfora que vocês já desenharam (raízes, solo, tronco, galhos, folhas, frutos, sementes, floresta) se sustenta inteira na Escritura comum a judeus e cristãos e na pedagogia. As Sefirot não acrescentam nada a ela, e ainda importam um passivo.
2. **"As Sefirot são dimensões do desenvolvimento humano."** Na tradição, são em primeiro lugar modos de manifestação divina. Existe sim uma leitura legítima que as projeta na alma humana: na Chassidut, sobretudo em Chabad e no *Tanya*, as faculdades da alma (*kochot hanefesh*: intelecto ChaBaD e as *middot* emocionais) espelham as Sefirot **[Interpretação]**. Essa leitura, porém, parte de um quadro teológico (o ser humano à imagem de Deus, a alma divina) e não de uma taxonomia de competências. Tirar o quadro e manter os rótulos é exatamente o gesto que a tradição chama de superficial.
3. **"Uma correspondência pedagógica própria resolve o problema."** O aviso "não é interpretação oficial" está correto, mas não basta. Na interface, o rótulo pesa mais que a nota de rodapé. Se a tela disser "Gevurah: nível 3", o usuário vai entender que existe um nível de Gevurah, e nenhuma ressalva desfaz isso.
4. **Para que serve a Cabala no produto?** É a pergunta que falta responder. Pela conversa, ela nasce do interesse pessoal do fundador (linha ~706: "seu interesse pela Cabala"). Isso é legítimo na jornada pessoal de 90 dias. Num produto de massa para brasileiros de baixa renda, de maioria cristã e com grande presença evangélica, ela resolve um problema estético (ter um "mapa") e cria dois problemas de reputação (ver a seção 4).

---

## 3. A tabela Sefirot → competências: comentário e correções

Para cada linha: o que diz a tradição, como avalio o mapeamento atual e o que eu proporia **se** a tabela for mantida como heurística interna de design.

| Sefirá | Sentido tradicional (resumo) | Mapeamento atual | Avaliação | Proposta corrigida |
|---|---|---|---|---|
| **Keter** (Coroa) | O que está acima do intelecto consciente. Na Chassidut, a vontade profunda (*ratzon*) e o deleite (*taanug*) **[Interpretação]**. Muitas listas não a contam entre as dez, colocando Da'at no lugar. | Propósito e vontade | Aceitável, mas "propósito" como meta definida pelo usuário rebaixa o conceito. Keter é justamente o que **não** se mede. | "Vontade profunda / o que me move". **Nunca** gamificar nem pontuar. |
| **Chochmah** (Sabedoria) | O lampejo inicial, a ideia em semente; jogo de palavras clássico *koach mah*, "potência do quê" **[Interpretação]**. | Sabedoria e criatividade | Razoável. | "Insight, intuição inicial, abertura ao novo". |
| **Binah** (Entendimento) | Desenvolver, analisar e dar forma ao lampejo; é associada ao "feminino" que gesta. | Compreensão e raciocínio | Bom. | Manter: "compreensão, análise, discernimento". |
| **Da'at** (Conhecimento) | **Ausente da tabela.** É integração, conhecimento interiorizado, vínculo. Em Chabad, completa a tríade ChaBaD **[Interpretação]**. | — | Lacuna relevante: Da'at é exatamente o "conhecimento que vira vida" que o Evolum busca. | Acrescentar "interiorização: do saber ao ser", ao menos como conceito de estudo. |
| **Chesed** (Bondade) | Bondade expansiva, doação sem medida. | Bondade e compaixão | Bom, com uma ressalva: compaixão (*rachamim*) é tradicionalmente nome de Tiferet, não de Chesed. | "Generosidade, bondade, doação". |
| **Gevurah / Din** (Força / Rigor) | Contenção, limite, julgamento. Sem equilíbrio, vira severidade, e a tradição a associa à origem do mal quando isolada **[Interpretação, de raiz luriânica]**. | Disciplina e limites | Aceitável, mas perigoso se ensinado isoladamente. Gevurah sem Chesed é dureza consigo e com os outros, o oposto de "sem culpa e sem medo". | "Limites saudáveis, autocontenção", sempre apresentada **em par com Chesed**. |
| **Tiferet** (Beleza) | Síntese entre Chesed e Gevurah; também chamada *Rachamim* (compaixão) e associada a *Emet* (verdade). | Harmonia e equilíbrio | Bom, mas incompleto. | "Equilíbrio, verdade, compaixão". |
| **Netzach** (Vitória / Eternidade) | Persistência, impulso de avançar. | Perseverança | Bom. | Manter. |
| **Hod** (Esplendor / Glória) | Reconhecimento, admissão, gratidão. Ligação com *hoda'ah*, que significa ao mesmo tempo "agradecer" e "admitir" **[Interpretação chassídica]**. | Humildade e comunicação | "Comunicação" é forçado e não tem base que eu conheça. "Humildade" é defensável por *hoda'ah*. | "Gratidão, reconhecimento, saber ceder". |
| **Yesod** (Fundamento) | Canal, vínculo, conexão que transmite. "O justo é fundamento do mundo" (Pv 10:25, *tzadik yesod olam*). Tem conotações de aliança e sexualidade na literatura. | Fundamentos e hábitos | "Hábitos" é uma leitura moderna e livre. "Fundamentos" é jogo de palavras com o nome, não com o conceito. | "Integridade, vínculo, confiabilidade". Não explorar as conotações sexuais. |
| **Malchut** (Reino) | Receptividade; "não tem luz própria", recebe e manifesta. É associada à fala e à Shechiná. | Ação e concretização | Razoável como "manifestação", mas apaga a dimensão de receptividade e humildade. | "Concretização, palavra que vira ato, servir". |

Observações estruturais que a tabela perde:

- **Os três pilares (direita, esquerda e centro).** A lição pedagógica central da Árvore é **equilíbrio entre forças opostas**, e não "maximizar cada atributo". Uma árvore de progresso em que cada nó sobe de nível de forma independente contradiz a estrutura que ela diz imitar. Se for usar, ensine **pares e tensões**: Chesed/Gevurah, Netzach/Hod, Chochmah/Binah.
- **Existem vários diagramas**, com disposições diferentes entre escolas. Evitar o diagrama "hermético" ocidental, com caminhos ligados ao tarô e à astrologia: ele é da *Qabalah* ocultista, não da Cabala judaica.
- **O exemplo de GraphRAG** (Gevurah ↔ Estoicismo ↔ Psicologia → Disciplina, linhas ~4880-4930) é o lugar onde a apropriação aconteceria tecnicamente. Gevurah **não** é "SelfControl" com outro nome. As arestas precisam ter tipo explícito (`inspira`, `contrasta_com`, `analogia_parcial`) e nunca `equivale_a`. Recomendo isso como **invariante do Knowledge Engine**.

### Nefesh, Ruach, Neshamah

- A tradição costuma falar de **cinco** níveis: Nefesh, Ruach, Neshamah, Chayah e Yechidah **[Fonte: literatura cabalística e midráshica; a lista de cinco é comum]**. Apresentar só três não é errado, mas é parcial.
- **Nefesh não é "corpo".** É a alma vital. Não mapear para "corpo, mente, alma e espírito" do Evolum.
- Não fundir com a tricotomia cristã "espírito, alma e corpo" (1 Ts 5:23). São antropologias diferentes, e a constituição do próprio Evolum exige separar tradições.

### Tikkun Olam

O termo tem pelo menos três camadas, e o Evolum deve dizer qual está usando:
1. **Legal-rabínica:** na Mishná, "por causa do conserto do mundo" justifica regulamentações sociais **[Fonte: Mishná Guitin, cap. 4]**.
2. **Litúrgica:** a oração *Aleinu*, "consertar o mundo sob o reinado de Deus" **[Fonte]**.
3. **Luriânica:** a quebra dos vasos (*shevirat hakelim*) e a elevação das centelhas por meio de atos e mandamentos **[Fonte: escola de Isaac Luria]**.

O uso moderno como sinônimo de "justiça social" é legítimo, mas é a camada mais fraca e mais contestada. Se o Evolum usar "Tikkun", deve escolher a camada e explicar. Usar como slogan sem contexto seria superficial.

---

## 4. Sensibilidades: onde mora a apropriação indevida

1. **O legado da "Cabala cristã".** Desde o Renascimento (Pico della Mirandola, Reuchlin), autores cristãos leram a Cabala como prova oculta do cristianismo, em parte com objetivo de conversão de judeus. Um projeto cristão que adota as Sefirot herda essa sombra, querendo ou não. **Regra:** nunca apresentar conceitos judaicos como prefigurações de Cristo nem como "verdade completa no Evangelho". Isso é supersessionismo e seria percebido como ofensa.
2. **O risco esotérico e ocultista.** A Cabala circula no Ocidente via *Qabalah* hermética, numerologia, tarô, "energias", fios vermelhos e movimentos de "Cabala pop" comercializados, criticados por rabinos e acadêmicos. O Evolum já rejeita "frequências de cura"; a mesma régua vale aqui. **Proibir no conteúdo:** gematria como adivinhação, amuletos, "ativar a Sefirá", promessas de prosperidade.
3. **O risco junto ao seu próprio público.** **[Hipótese, a validar com pesquisa de usuário]** Uma parte relevante do público cristão brasileiro, especialmente evangélico, associa "Cabala" a esoterismo ou ocultismo. Um app "inspirado na Palavra de Deus" que exibe nomes hebraicos de Sefirot na tela principal pode perder confiança justamente na base que quer alcançar. O risco vem dos dois lados: judeus podem ver apropriação, e cristãos, sincretismo.
4. **A restrição tradicional ao estudo.** Há uma tradição de reservar o estudo cabalístico a quem tem base sólida em Torá e Talmud (há discussão clássica sobre idade e preparo, aplicada de forma variada) **[Fonte: tradição rabínica; Maimônides faz advertência análoga sobre os "segredos" no início do *Mishnê Torá*]**. Mesmo que se discorde dela, um app que "ensina Cabala" em microlições de 5 minutos para iniciantes vai contra essa sensibilidade. Prefira "**conhecer a tradição judaica**" a "**aprender Cabala**".
5. **Nomes divinos.** Na literatura, as Sefirot se associam a Nomes de Deus. **Não exibir o Tetragrama nem Nomes divinos em hebraico** em UI, avatares, temas, conquistas ou itens da loja. Isso é ofensivo para muitos judeus observantes e banaliza o sagrado.
6. **Gamificar o sagrado.** "XP em Chesed", "Gevurah nível 3" ou "comprar tema Keter com Seeds" violam a própria constituição do Evolum ("não atribuir nota à espiritualidade"; "fé não comercializada"). Hoje o modelo de dados permite isso, e a regra deveria impedir.
7. **Autoria e voz.** Uma trilha de "Torá" ou "Cabala" escrita a partir de uma lente cristã, ou gerada por IA, vai errar. Ela precisa ser **escrita ou revisada por educadores judeus** e identificada como tal. Hoje o plano prevê "revisão teológica", mas sem dizer de qual tradição.

### Linha divisória prática

| Legítimo (inspiração com atribuição) | Apropriação ou distorção |
|---|---|
| Árvore da vida como símbolo bíblico compartilhado | Árvore sefirótica como medidor de progresso |
| Práticas de caráter (middot, teshuvá, estudo fixo), citadas com a origem | Rótulos hebraicos como "skins" de competências seculares |
| Trilha opcional "Conhecer a tradição judaica", feita por judeus | Microlições de "Cabala" escritas por não especialistas ou por IA |
| Analogias marcadas como "analogia parcial" | Arestas `equivale_a` no grafo (Gevurah = autocontrole) |
| Citar Pirkei Avot, Maimônides e Luria com referência | Usar Nomes divinos, diagramas ocultistas, numerologia |
| Diálogo respeitoso entre tradições | Ler o judaísmo como prefiguração do cristianismo |

---

## 5. O que a tradição judaica oferece de sabedoria prática ao app

Esta é a parte valiosa, e ela é mais útil ao Evolum que as Sefirot. Cada item traz a fonte e a aplicação concreta.

### 5.1 Teshuvá: o modelo de retorno, sem culpa

- **[Fonte: Maimônides, *Hilchot Teshuvá*, cap. 1-2]**: reconhecer, lamentar, verbalizar e decidir. O critério de completude é estar de novo na mesma situação e agir diferente.
- **Aplicação:** o mecanismo de "voltar depois de uma ausência". Em vez de streak quebrado, o usuário vê um **"retorno"**: uma pequena reflexão (o que aconteceu? o que faço diferente?) e o recomeço sem perda. Isso dá fundamento à regra "sem punição por ausência". A métrica de transformação também pode seguir o critério de Maimônides: mudança de comportamento numa situação real, não acertos em quiz.
- Ressalva: teshuvá é conceito religioso. Pode ser citada como inspiração, mas a mecânica deve funcionar para quem não tem fé.

### 5.2 Middot e Mussar: o trabalho de caráter um traço por vez

- **[Fonte: *Cheshbon HaNefesh*, de Menachem Mendel Lefin (séc. XIX)]**: lista de 13 traços, um por semana, com registro diário. Lefin se inspirou abertamente no método de virtudes de Benjamin Franklin. É um belo exemplo de diálogo entre tradição e método secular.
- **[Fonte: *Mesilat Yesharim*, Ramchal]**: uma "escada" de traços (vigilância, prontidão, limpeza, separação, pureza, piedade, humildade, temor, santidade), baseada numa baraita atribuída a Rabi Pinchas ben Yair. É um modelo tradicional de **progressão por estágios**, mais honesto para o Evolum que a árvore sefirótica.
- **Movimento Mussar** (Rabi Israel Salanter, séc. XIX): estudo diário curto de ética, reflexão e prática.
- **Aplicação:** uma "trilha de caráter" com um traço por semana, uma ação prática por dia e um diário de 2 minutos (*cheshbon hanefesh*, o "balanço da alma") à noite. Encaixa direto no formato de microlição + missão + diário que o Evolum já tem.

### 5.3 Estudo fixo e diário (*keva*)

- **[Fonte: Pirkei Avot 1:15, Shammai: "faça do teu estudo algo fixo"]**.
- **[Fonte: Avot 2:16, Rabi Tarfon, numeração varia: "não cabe a ti terminar a obra, mas também não és livre para desistir dela"]**. É o antídoto exato contra perfeccionismo e culpa, e merece estar no onboarding.
- Precedentes de estudo diário em porções: Daf Yomi (desde 1923), entre outros. É a mesma intuição do Duolingo, com um século de antecedência.
- **Tensão clássica *keva* × *kavaná*** (rotina × intenção): uma rotina sem intenção esvazia. **[Hipótese de design]** o app deveria medir de vez em quando se a prática ainda tem sentido para o usuário, e não só se ela foi cumprida.

### 5.4 Chavruta: aprender em par

- Estudo em dupla, em que cada um desafia o outro a argumentar. A frase talmúdica "ou chavruta, ou morte" aparece na história de Choni **[Fonte: Talmud Bavli, Taanit 23a]**.
- **Aplicação:** substituir o ranking por **pares de estudo** (com segurança, moderação e opt-in), com perguntas para discutir a dois. Isso responde ao manifesto ("cooperação, não competição humilhante") e dá base à fase "multiplicar". Na Fase 1, sem comunidade, pode ser "estude com alguém da sua casa": a missão pede discutir a lição com uma pessoa real, fora da tela.
- **Machloket leshem shamayim**, a discordância "em nome do Céu" **[Fonte: Avot 5:17]**: ensinar a discordar com respeito (Hillel e Shammai). É material excelente para a trilha de pensamento crítico.

### 5.5 Tzedaká: a escada de Maimônides e o desenho das Seeds

- **[Fonte: Maimônides, *Matanot Aniyim* 10:7-14]**: oito níveis de doação. O mais alto é ajudar a pessoa a se tornar autossuficiente (emprego, sociedade, empréstimo). Os níveis intermediários valorizam o **anonimato** de quem dá e de quem recebe.
- **Aplicação:** (a) é a melhor fundamentação para a missão "autonomia, não dependência", e as trilhas de trabalho e finanças são o "nível mais alto". (b) Para a futura "Floresta" das Seeds: **não exibir rankings públicos de quem mais doou**, e proteger a dignidade de quem recebe benefícios (nada de "você foi beneficiado" visível a terceiros).

### 5.6 Shabbat: o descanso como parte do crescimento

- **Aplicação:** um **dia de descanso configurável** sem notificações, que conta como cumprido (não como ausência). É forte contra a dependência digital, que a constituição proíbe. Não ritualizar e não chamar de "Shabbat" na interface (judeus observam o sábado, a maioria dos cristãos o domingo): basta oferecer o descanso e citar a origem num texto de "por quê".

### 5.7 Outras peças úteis e de baixo risco

- **Ética da fala (*shmirat halashon* / *lashon hará*)**: fundamento para as regras de comunidade e para a trilha de comunicação, já que a fala pode ferir mesmo quando é verdadeira.
- **"Quem é sábio? Quem aprende com todo ser humano"** **[Fonte: Avot 4:1, Ben Zomá]**: princípio para o mentor e para a fase "multiplicar".
- **"Se não eu, quem? Se só para mim, o que sou? Se não agora, quando?"** **[Fonte: Avot 1:14, Hillel]**: síntese de autonomia, serviço e ação.
- **Tzimtzum**, a "contração" divina que abre espaço para o mundo **[Fonte: escola de Luria]**. **[Interpretação pedagógica, minha]**: o bom mestre se retrai para o aluno crescer. Isso é a filosofia de produto de "formar pessoas livres, não dependentes da plataforma": um app que planeja a própria dispensabilidade. Usar como princípio interno de design, não como conteúdo místico.

---

## 6. Recomendações objetivas

1. **Fundamentar o símbolo na Escritura comum** (Gn 2:9; Pv 3:18; Ap 22:2, este identificado como cristão) e na metáfora botânica já criada. **Retirar as Sefirot da UI, da navegação, do modelo de progresso e da loja.**
2. Se o fundador quiser manter a tabela, que seja como **heurística interna de design**, em `docs/foundation/`, com a versão corrigida da seção 3 e a nota "inspiração, não equivalência". Na tela, usar apenas os termos próprios do Evolum.
3. Criar a **trilha opcional "Conhecer a tradição judaica"** (Torá, Avot, middot, teshuvá; Cabala apenas introdutória e histórica), **escrita ou revisada por educadores judeus** e identificada por tradição. Sem IA generativa nesse conteúdo sem revisão humana.
4. **Invariantes técnicos** (para o arquiteto e o engenheiro): no Knowledge Engine, a relação entre conceitos de tradições diferentes exige tipo (`inspira`, `analogia_parcial`, `contrasta_com`), e `equivale_a` fica proibido entre tradições. Nenhuma entidade espiritual pode ser `Competency` pontuável. Lista de bloqueio editorial para Nomes divinos.
5. **Mecânicas inspiradas na tradição**, que entram já no MVP: retorno estilo teshuvá no lugar de streak punitivo; trilha de caráter de um traço por semana (Lefin); diário de balanço noturno; dia de descanso configurável; missões de "estude com alguém"; nenhum ranking de doação.
6. **Conselho consultivo:** ao menos um educador ou rabino judeu e um acadêmico de estudos judaicos ou da Cabala, além de um teólogo cristão. Eles devem revisar o par "inspiração cristã + Cabala" antes de qualquer lançamento público.
7. **Pesquisa de usuário** (hipótese da seção 4.3): testar com o público-alvo cristão a reação a termos hebraicos e a "Cabala" antes de decidir a marca e a identidade visual.

---

## 7. Contradições que o conselho deve resolver

- **"Palavra de Deus como raiz" × "Cabala como estrutura".** Se a raiz é cristã e o tronco é cabalístico, a identidade fica ambígua para os dois públicos. Escolher: a raiz é a Escritura e a Cabala é uma janela de estudo, não a estrutura.
- **"Não pontuar espiritualidade" × "árvore sefirótica de progresso".** Não dá para manter as duas coisas. A constituição deve prevalecer.
- **"Fé não comercializada" × "Seeds compram temas e avatares".** Garantir que nenhum item da loja use símbolos sagrados de nenhuma tradição.
- **"Respeito ao contexto judaico" × ausência de qualquer voz judaica no processo até agora.** Toda a concepção foi feita sem um interlocutor judeu. Este parecer é um primeiro passo, mas não substitui um.
