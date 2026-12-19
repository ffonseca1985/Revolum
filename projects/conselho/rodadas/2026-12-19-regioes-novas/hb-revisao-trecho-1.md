# hb · Revisão bíblica do Trecho 1 das seis Regiões novas

- **Papel:** hb, ancião e biblista (guru bíblico, Escola dos Heróis da Fé).
- **Data:** 19/12/2026.
- **Pergunta:** as pessoas da Bíblia e as histórias usadas no Trecho 1 das seis Regiões novas estão bem contadas? Ensinam o que o texto ensina, sem moralismo raso e sem "obedeça e prospere"?
- **Fontes lidas:** `content/words/{negociar,conexoes,empresa,dez_palavras,alianca,nova_alianca}/*.yaml` (todos os campos `person`, `desert`, `commands` e os comentários de cabeçalho); `content/days/{dez_palavras,alianca,nova_alianca}/*.yaml` (telas e itens); `content/days/{negociar,conexoes,empresa}` e as missões das seis Trilhas (nenhuma história bíblica dentro delas); `content/stories/*.yaml` (abraao, agar, amos, isaque, jose); `.claude/skills/evolum-herois-da-fe/references/curriculo.md` e `guardrails.md`; rodada `00-pergunta-e-decisoes.md` (DF-22) e `n-especificacao-revisao-3-2-4.md` (RN-187); proposta 17 §6 (coluna "Deserto" dos Dias futuros).
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. **B** bloqueia (não vai a teste assim), **C** corrigir antes do Revisor, **S** sugestão. Marcas [V], [F], [D2], [H].
- **Limite:** conteúdo de partida, sem Revisor humano. Todo texto que proponho abaixo é **redação própria "(adaptado)"** (RN-53), não tradução, e vai ao Revisor evangélico [V EVG]; onde há fonte judaica, também ao `jewish`. Não editei nenhum arquivo de conteúdo.

## 0. Juízo geral

O material é bom e, na maior parte, honesto. Vários textos já fazem o que a Escola pede: José na casa de Potifar "não ganhou prêmio naquela hora"; Daniel para no v. 16, antes da recompensa; a Lição de João 3 lê a conversa inteira; o versículo 17 entra junto com o 16; Nicodemos aparece como caminho, não como momento. Não achei teologia da prosperidade explícita.

Os problemas são de quatro tipos:

1. **Recortes que param antes da parte que complica a lição.** Jacó (Gn 30), Davi e Golias (1Sm 17:45-47), Davi e Mefibosete (2Sm 16 e 19), o bezerro de ouro (Êx 32:20-35), a serpente de bronze (Nm 21:5-6), Agar (Gn 16:9), Mara (Êx 15:26).
2. **Fatos que não estão no texto, ou estão fora da referência.** Paulo "antes de falar" (At 17:17 diz o contrário); Pedro "lendo" os profetas; "não desistiu do caminho" já no Dia 1 de Nicodemos; José "até não dar para medir" (Gn 41:49, fora do recorte); Rute e a palavra *berit*, que o livro de Rute não usa; a divisão das duas tábuas dada como única.
3. **Um herói que o texto não aprova naquilo:** Salomão e os doze governadores como modelo de "ordem que serve às pessoas". O próprio texto chama esse sistema de jugo pesado (1Rs 12:4). É o único **B**.
4. **Duplicação.** José aparece em quatro Palavras, e as duas cenas já são o Dia 3 do MVP. Moisés e Jetro aparecem duas vezes, com pessoa, versículo e deserto iguais. Lucas aparece duas vezes, com o mesmo mandamento. Dt 8:2 serve de deserto em quatro Dias.

---

## 1. Negociar e apresentar (`negociar`)

### N-01 · `words/negociar/01.yaml` · `person` (Jacó) · **C**

**Problema.** O recorte (Gn 30:27-30) é fiel no que conta, mas tira duas coisas que mudam a lição. (a) No v. 30, Jacó atribui o crescimento ao Senhor, e não só ao próprio trabalho. (b) Logo depois (30:31-43), Jacó monta o acordo das ovelhas malhadas e fica com o melhor do rebanho, e Labão muda o salário "dez vezes" (31:7, 41). O `why` diz que "o preço justo deixa o outro lado ganhando também". O resto da história mostra o contrário: os dois lados querendo levar vantagem. O comentário do arquivo admite isso; o texto em tela não admite. Jacó pode ficar, desde que não vire modelo de negociação.

**Texto corrigido:**

```yaml
person:
  name: "Jacó"
  reference: { book: GEN, chapter: 30, verse_start: 27, verse_end: 30 }
  text: "Jacó trabalhou anos nos rebanhos de Labão, o sogro. Quando Labão pediu que ele dissesse o salário, Jacó mostrou primeiro o resultado: o rebanho era pequeno quando ele chegou e tinha crescido muito. E disse que o Senhor tinha abençoado Labão por onde ele passava. A história segue com esperteza dos dois lados: Jacó não é modelo em tudo."
  verse:
    reference: { book: GEN, chapter: 30, verse_start: 29, verse_end: 30 }
    text: "Você sabe como eu trabalhei para você e como o seu rebanho cresceu comigo. O pouco que você tinha antes de eu chegar cresceu muito, e o Senhor abençoou você por onde eu passei."
    adapted: true
```

**Deserto (Êx 3:1):** está bom. Moisés também trabalhava para o sogro, como pastor. A ligação é real.

### N-02 · `words/negociar/02.yaml` · `person` (José) e `desert` · **C**

**Problema.** (a) A frase "E contou o que guardava, até que já não dava para medir" vem de Gn 41:49, fora da referência 41:34-36. E o v. 49 diz que José *parou de contar*: numa lição sobre conhecer os números, a imagem trabalha contra. (b) É o mesmo José, a mesma cena e o mesmo versículo-chave (Gn 41:34) de `empresa/03`, de `content/stories/jose.yaml` e do Dia 3 do MVP (currículo nº 9). (c) O deserto (Nm 1:1-2) é igual ao de `empresa/04`.

**Correção recomendada:** trocar a pessoa. Jesus usa a conta do construtor como coisa que todo mundo sabe fazer.

```yaml
person:
  name: "O construtor da torre, numa parábola de Jesus"
  reference: { book: LUK, chapter: 14, verse_start: 28, verse_end: 30 }
  text: "Jesus contou de um homem que queria construir uma torre. Antes de começar, ele se senta e faz a conta do custo, para ver se tem o bastante para terminar. Quem não faz a conta deixa o alicerce pela metade, e todo mundo ri. Jesus usou essa conta, que todos conheciam, para falar do custo de segui-lo."
  verse:
    reference: { book: LUK, chapter: 14, verse_start: 28 }
    text: "Quem de vocês, querendo construir uma torre, não se senta primeiro para calcular o custo e ver se tem o bastante para terminar?"
    adapted: true
```

Se o Revisor preferir manter José, a correção mínima é cortar a última frase do `text`.

**Deserto (S):** trocar Nm 1:1-2 (que fica em `empresa/04`) pela conta da Tenda, feita no deserto:

```yaml
desert:
  reference: { book: EXO, chapter: 38, verse_start: 21, verse_end: 25 }
  text: "Esta é a conta de tudo o que se usou na tenda do encontro, feita por ordem de Moisés: quanto ouro, quanta prata e quanto bronze."
  adapted: true
```
[V EVG: conferir que o recorte 38:21-25 cobre ouro e prata; o bronze está no v. 29.]

### N-03 · `words/negociar/03.yaml` · `desert` (Agar) · **C**

**Problema.** A pessoa (Abigail, 1Sm 25:18-35) está bem escolhida e bem contada. O texto aprova Abigail (25:32-33), e o recorte não esconde nada que desminta a lição. O deserto é que está errado. Agar está fugindo de maus-tratos (Gn 16:6), e o versículo seguinte ao recorte é "volte para a sua senhora e submeta-se a ela" (16:9). Num Dia sobre negociar com o outro lado, esse texto deixa um cuidado pastoral sem mediação. E Agar já tem microlição própria (`stories/agar.yaml`).

**Texto corrigido.** É uma negociação real no deserto, que nomeia o interesse do outro lado. O outro lado disse não, e isso também ensina.

```yaml
desert:
  reference: { book: NUM, chapter: 20, verse_start: 14, verse_end: 17 }
  text: "De Cades, no deserto, Moisés mandou dizer ao rei de Edom: você sabe de todo o sofrimento que passamos. Deixe-nos passar pela sua terra. Não vamos entrar nos campos nem nas plantações, nem beber da água dos seus poços. Vamos pela estrada do rei."
  adapted: true
```
Nota para o Revisor: Edom recusou (20:18-21), e Israel deu a volta. Não esconder isso se a passagem for lida em grupo.

### N-04 · `words/negociar/04.yaml` · `person` (Lucas), `commands` e `desert` · **C**

**Problema.** Lucas (Lc 1:1-4) e Hc 2:2 aparecem também em `nova_alianca/06`, com os mesmos versículos. Quem anda nas duas Regiões lê a mesma Palavra duas vezes. Fica Lucas aqui, porque escrever em ordem para o leitor ter certeza é exatamente uma proposta de uma página. A troca está em NA-06.

**Mandamento (S).** Para não repetir Hc 2:2:

```yaml
  - reference: { book: ECC, chapter: 12, verse_start: 10 }
    text: "O sábio procurou palavras agradáveis e escreveu com retidão palavras de verdade."
    adapted: true
```

**Deserto (S).** Dt 1:1 é só a moldura. Dt 1:5 diz que Moisés "começou a explicar" a lei, com o verbo *ba'er* ("tornar claro"), o mesmo de Hc 2:2 [V EVG, `jewish`: conferir a raiz].

```yaml
desert:
  reference: { book: DEU, chapter: 1, verse_start: 5 }
  text: "Do outro lado do Jordão, na terra de Moabe, Moisés começou a explicar com clareza esta lei."
  adapted: true
```

### N-05 · `words/negociar/05.yaml` · `person` (Davi) e `why` · **C**

**Problema.** O recorte (1Sm 17:38-40) para antes de Davi dizer o sentido da cena: "o Senhor não salva com espada nem com lança; a batalha é do Senhor" (17:45-47). Lido só até o v. 40, o texto vira uma lição de técnica ("vença com o que treinou"), que é o contrário do que Davi diz. Além disso, "o que já tinha praticado muitas vezes" com a funda é dedução: o v. 35 fala de leão e urso, não de funda.

Cuidado de enquadramento: num Dia de negociação, o outro lado não é Golias. O texto só serve pelo detalhe da armadura emprestada.

**Texto corrigido:**

```yaml
person:
  name: "Davi"
  reference: { book: 1SA, chapter: 17, verse_start: 38, verse_end: 47 }
  text: "Antes de enfrentar Golias, Davi vestiu a armadura do rei, tentou andar e tirou: não estava acostumado com ela. Foi com o que conhecia do trabalho com as ovelhas: o cajado, a funda e cinco pedras lisas do riacho. E disse em voz alta que a vitória não vinha da espada nem da lança, mas do Senhor."
  verse:
    reference: { book: 1SA, chapter: 17, verse_start: 39 }
    text: "Não consigo andar com isto, porque não estou acostumado."
    adapted: true
why: "Por isso você ensaia com o que já sabe usar e revisa depois: a pressa engana. Preparar-se bem é cuidar do trabalho que Deus te deu; o resultado não fica todo nas suas mãos."
```
Alternativa se o Revisor quiser fugir da imagem de combate: Ester, que se prepara três dias e não faz o pedido de uma vez (Et 4:15-5:8). Nunca Et 9 (lista vermelha).

**Deserto (Dt 8:2):** fica aqui. "Lembrar todo o caminho" é revisar. Ver §7 sobre a repetição.

### N-06 · `words/negociar/06.yaml` · `person` (Moisés e Jetro) e `desert` · **C**

**Problema.** Pessoa (Êx 18:13-24), versículo (18:24) e deserto (18:5) são iguais aos de `conexoes/05`. Lá, sobre mentor e conselheiro, Jetro é o encaixe exato; deve ficar lá. Detalhe: "escolheu homens capazes e repartiu o trabalho" está em 18:25-26, fora do recorte.

**Texto corrigido.** É um contraexemplo, e o texto o reprova. Serve exatamente para "a reunião de amanhã": Roboão teve três dias para se preparar para a reunião (1Rs 12:5, 12).

```yaml
person:
  name: "Roboão, antes da reunião com o povo"
  reference: { book: 1KI, chapter: 12, verse_start: 1, verse_end: 16 }
  text: "O povo pediu ao novo rei, Roboão, um jugo mais leve. Ele pediu três dias para responder e foi ouvir conselho. Os anciãos, que tinham servido o pai dele, disseram: sirva o povo e fale com bondade. Os amigos da mesma idade disseram: fale duro. Roboão largou o conselho dos mais velhos, falou duro na reunião, e o reino se dividiu."
  verse:
    reference: { book: 1KI, chapter: 12, verse_start: 8 }
    text: "Mas ele deixou de lado o conselho que os anciãos lhe deram e foi consultar os jovens que tinham crescido com ele."
    adapted: true
why: "Por isso, antes da reunião, você mostra o seu preparo a alguém de confiança e ouve de verdade, também quem pensa diferente. Pedir conselho só para ouvir o que já queria não é ouvir."
desert:
  reference: { book: EXO, chapter: 19, verse_start: 10, verse_end: 11 }
  text: "O Senhor disse a Moisés: vá ao povo e prepare-o hoje e amanhã. Que estejam prontos para o terceiro dia."
  adapted: true
```
[V EVG: 1Rs 12:15 diz que a reviravolta "vinha do Senhor". Não usar isso para tirar a responsabilidade de Roboão nem para dizer que o fracasso era vontade de Deus.]

---

## 2. Conexões (`conexoes`)

### C-01 · `words/conexoes/01.yaml` · `person` (Neemias) e `desert` · **C**

**Problema.** (a) "cada família ergueu um pedaço do muro" está em Ne 3, fora da referência (Ne 2:1-18). (b) Num Dia que diz "rede é capital", o texto omite o que o próprio Neemias diz: o rei deu tudo "porque a boa mão do meu Deus estava sobre mim" (2:8). Sem isso, a história vira "tenha contatos no palácio". (c) O deserto (Os 2:14) fala de Deus atraindo a esposa infiel ao deserto para falar ao coração. Não tem ligação com rede, e repete o de `alianca/02`, onde cabe bem.

**Texto corrigido:**

```yaml
person:
  name: "Neemias"
  reference: { book: NEH, chapter: 2, verse_start: 1, chapter_end: 3, verse_end: 32 }
  text: "Servia o rei da Pérsia, longe da sua terra. Quando soube que os muros de Jerusalém estavam no chão, orou e pediu licença e ajuda ao rei. O rei deu, e Neemias disse que foi porque a mão de Deus estava sobre ele. Chegando lá, não reconstruiu sozinho: chamou o povo, e cada família ergueu um pedaço do muro."
desert:
  reference: { book: NUM, chapter: 11, verse_start: 17 }
  text: "No deserto, o Senhor disse a Moisés: porei sobre setenta anciãos o Espírito que está sobre você. Eles vão carregar com você o peso do povo, e você não vai carregá-lo sozinho."
  adapted: true
```
Nota: Nm 11:29 está em `nova_alianca/04`; é a mesma cena, com outro versículo e outro ponto. Se o Revisor preferir evitar, use Êx 17:12 (Arão e Hur sustentam os braços de Moisés: três juntos, como o cordão de Ec 4:12).

### C-02 · `words/conexoes/02.yaml` · `person` (Rute) **S**; `desert` **C**

**Pessoa (S).** Está correta (Rt 2:1-7). "Sem ela saber" é leitura; o texto diz "por acaso" (2:3), com ironia sobre a providência. Vale acrescentar o que o texto mostra em seguida: Boaz já tinha ouvido o que Rute fez pela sogra (2:11). A reputação chegou antes dela. Sugestão de troca na terceira frase: "Foi recolher espigas num campo que, por acaso, diz o texto, era de Boaz, parente da família." Há sobreposição com o MVP (Dia 6, Rt 2:2-3) e com `alianca/01`; é aceitável, porque o ângulo é outro.

**Deserto (C).** Dt 8:2 aparece pela quarta vez e não fala de "quem você já conhece". Este texto fala de um parente que conhece o deserto:

```yaml
desert:
  reference: { book: NUM, chapter: 10, verse_start: 29, verse_end: 31 }
  text: "Moisés pediu a Hobabe, parente da sua mulher: não nos deixe. Você conhece os lugares onde podemos acampar no deserto e vai ser os nossos olhos."
  adapted: true
```

### C-03 · `words/conexoes/03.yaml` · Barnabé · **S**

Fiel ao texto (At 9:26-28), com bom *why* ("não porque rende"). O deserto (Êx 16:18) é excelente: Paulo cita esse versículo para falar de repartir (2Co 8:15). Vale dizer isso ao Revisor. **Sobreposição:** é a mesma cena do item 36 do currículo (At 9:26-27). Quando esse item for escrito, deve usar At 15:36-40 (apostar em João Marcos) para não repetir.

### C-04 · `words/conexoes/04.yaml` · `person` (Paulo em Atenas) e `why` · **C**

**Problema.** "Antes de falar, andou pelas ruas, olhou com atenção e conversou na praça" se contradiz e contradiz o texto. At 17:17 diz que Paulo discutia todos os dias, na sinagoga e na praça. O v. 16 diz que ele ficou indignado com os ídolos. Ele não foi "chamado": foi levado ao Areópago porque parecia anunciar deuses estrangeiros (17:18-20). O resultado foi modesto (17:32-34). O que o texto sustenta: ele observou e começou pelo que os atenienses conheciam (o altar, os poetas deles, 17:23, 28).

**Texto corrigido:**

```yaml
person:
  name: "Paulo em Atenas"
  reference: { book: ACT, chapter: 17, verse_start: 16, verse_end: 34 }
  text: "Chegou sozinho a uma cidade grande, onde não conhecia ninguém. Andou pelas ruas e reparou no que o povo honrava. Conversava todos os dias na praça com quem aparecesse. Quando o levaram para falar diante do conselho da cidade, começou pelo que os próprios atenienses conheciam: um altar deles e versos dos seus poetas. Alguns zombaram; outros quiseram ouvir mais."
why: "Por isso você chega num lugar novo olhando antes e começando pelo que o outro já conhece, sem disputar o primeiro lugar. Humildade não é se esconder: é deixar que o seu trabalho fale e que os outros chamem você para cima."
```

**Deserto (S).** Lc 3:2 fala do lugar onde João recebeu a palavra, não de chegar a um lugar novo. Uma opção é Êx 2:15-21: Moisés chega a Midiã, senta junto ao poço, ajuda as filhas de Jetro e acaba convidado a comer. É o "amigo, venha mais para cima" de Lc 14:10 [V EVG: o texto diz "terra de Midiã", não "deserto"; Êx 3:1 situa a região junto ao deserto].

### C-05 · `words/conexoes/05.yaml` · Moisés e Jetro · **sem correção**

Encaixe exato. Jetro é sacerdote estrangeiro: é a regra do fundador, "o sábio aprende com todos", dentro da Escritura. Fica aqui; a duplicata sai de `negociar/06` (N-06).

### C-06 · `words/conexoes/06.yaml` · José e o copeiro · **S**

O texto é correto (Gn 41:9-16), e o *why* separa bem presente de propina. Dois ajustes honestos. (a) Dizer o que o texto diz: o copeiro **esqueceu** José por dois anos (Gn 40:23). Numa lição sobre rede, isso é a verdade útil: ajudar não garante lembrança. Ajuste: "…e não recebeu nada em troca. O copeiro se esqueceu dele por dois anos. Quando Faraó precisou de alguém, o copeiro enfim lembrou de José." Referência: GEN 40:23-41:16. (b) É o quarto José das seis Regiões (§7). Se o Revisor quiser trocar: Eliseu recusa o presente de Naamã, e Geazi o aceita escondido (2Rs 5:15-16, 20-27). É presente de quem chega com dinheiro, de um lado; ganância, do outro.

O deserto (Is 43:19) está bom. Atenção: a proposta 17 usa Is 43:18-19 no Dia 13 da Nova Aliança (§7).

---

## 3. Empresa (`empresa`)

### E-01 · `words/empresa/01.yaml` · Neemias e `desert` · pessoa **S**, deserto **C**

**Pessoa (S).** Fiel ao texto (Ne 4:16-17). Duas notas. (a) A numeração muda: no hebraico e em algumas traduções, esses versos são 4:10-11 [V EVG]. (b) O texto põe juntos oração e guarda: "oramos ao nosso Deus e pusemos guarda" (4:9). Cabe no *why* ("construir e proteger"), para a obra não virar pura técnica.

**Deserto (C).** Dt 8:2 repetido (§7). Este texto é literalmente "o dia seguinte":

```yaml
desert:
  reference: { book: JOS, chapter: 5, verse_start: 12 }
  text: "No dia seguinte, o maná parou. O povo não teve mais maná e, naquele ano, comeu do que a terra de Canaã produziu."
  adapted: true
```

### E-02 · `words/empresa/02.yaml` · Abraão e `desert` · **S**

**Pessoa.** Correta (Gn 23:16-18), mas tira o contexto: era o túmulo de Sara. E esconde o detalhe que mais ensina: o dono quis dar o campo de presente, e Abraão fez questão de pagar, diante da porta da cidade (23:10-13). Começar certo é não deixar dúvida para depois.

```yaml
person:
  name: "Abraão, na compra do campo"
  reference: { book: GEN, chapter: 23, verse_start: 10, verse_end: 18 }
  text: "Precisava de um campo para enterrar Sara, sua mulher. O dono quis dar de presente; Abraão fez questão de pagar. Fez tudo às claras: diante de testemunhas, na porta da cidade, pesou a prata pelo valor dito, e o campo ficou dele, com os limites ditos em público."
```

**Deserto.** Mc 1:35 e Lc 5:16 (`empresa/06`) são a mesma cena (Jesus ora num lugar deserto) e têm ligação fraca com abrir empresa e com fluxo de caixa. Para "começar do jeito certo", sugiro Êx 25:9:

```yaml
desert:
  reference: { book: EXO, chapter: 25, verse_start: 9 }
  text: "Façam tudo exatamente conforme o modelo que eu vou mostrar a você."
  adapted: true
```

### E-03 · `words/empresa/03.yaml` · José e `desert` · pessoa **S**, deserto **C**

**Pessoa (S).** Está correta, e é o melhor lugar para José guardando nos anos bons. É também a cena do Dia 3 do MVP; fica, mas esta Palavra deve ser a única cópia nas Regiões novas (§7). Nota para o Revisor: Gn 47:13-26 (José usa a reserva para ficar com as terras e as pessoas do Egito) fica fora no nível de iniciante, como já decidido em `stories/jose.yaml`.

**Deserto (C).** Êx 16:4 é o maná de cada dia. Quem guardava maná via o pão estragar (16:19-20). Num Dia que manda guardar reserva, o leitor encontra "não guarde". Há um texto do mesmo capítulo que ensina a reserva planejada:

```yaml
desert:
  reference: { book: EXO, chapter: 16, verse_start: 22, verse_end: 24 }
  text: "No sexto dia, o povo recolheu o dobro do pão. Moisés disse: o que sobrar, guardem para amanhã. Guardaram, e não estragou."
  adapted: true
```

### E-04 · `words/empresa/04.yaml` · Esdras · **sem correção**

Fiel (Ed 8:24-34) e bem escolhido. O deserto (Nm 1:1-2) fica aqui; a duplicata sai de `negociar/02`.

### E-05 · `words/empresa/05.yaml` · `person` (Salomão e os doze governadores) · **B**

**Problema.** O *why* diz que "a ordem serve às pessoas" e é "cuidado com quem trabalha". O sistema de 1Rs 4:7 sustentava a mesa do rei (4:22-23, 27). O próprio texto chama esse serviço de jugo pesado, e foi por isso que o reino se partiu: "seu pai tornou pesado o nosso jugo" (1Rs 12:4; ver 5:13-14, o trabalho forçado, e o aviso de 1Sm 8:11-17). É fazer de modelo, exatamente naquilo, alguém que o texto reprova naquilo. Salomão também está na lista de "o texto não narra a volta".

**Texto corrigido.** Um processo escrito para uma tarefa que se repete, criado porque alguém estava sendo esquecido:

```yaml
person:
  name: "Os apóstolos e os sete, na distribuição de cada dia"
  reference: { book: ACT, chapter: 6, verse_start: 1, verse_end: 6 }
  text: "Na igreja de Jerusalém, a comida era repartida todo dia entre as viúvas. Algumas estavam sendo esquecidas. Os apóstolos não fingiram que estava tudo bem: reuniram todos, pediram que escolhessem sete homens de confiança e entregaram a eles essa tarefa. Cada um sabia a sua parte, e ninguém mais ficou de fora."
  verse:
    reference: { book: ACT, chapter: 6, verse_start: 3 }
    text: "Escolham entre vocês sete homens de boa fama, cheios do Espírito e de sabedoria, e nós os encarregaremos dessa tarefa."
    adapted: true
```
O *why* atual pode ficar. O deserto (Nm 2:1-2, cada família junto à sua bandeira) está bom.

### E-06 · `words/empresa/06.yaml` · Davi e `desert` · **S**

**Pessoa.** "Com cuidado" não está em 1Cr 22:5. O texto diz que Davi preparou "em grande quantidade, antes de morrer". Texto corrigido: "Sabia que a obra seria grande e que o filho ainda era jovem e sem experiência. Então, antes de morrer, deixou pronto em grande quantidade o material que seria preciso."

**Deserto.** Lc 5:16 repete Mc 1:35 (E-02). Para o primeiro mês e o caixa, há o povo que trouxe mais do que o necessário e o líder que mandou parar de receber. É mordomia, não acúmulo:

```yaml
desert:
  reference: { book: EXO, chapter: 36, verse_start: 5, verse_end: 7 }
  text: "Disseram a Moisés: o povo está trazendo muito mais do que é preciso para a obra. Moisés mandou avisar no acampamento: ninguém traga mais nada. O que já tinham era suficiente."
  adapted: true
```

---

## 4. As Dez Palavras (`dez_palavras`)

### D-01 · `words/dez_palavras/01.yaml` · `person` (o povo no Sinai) · **C**

**Problema.** (a) "O povo prometeu fazer tudo o que Deus tinha dito" está em Êx 19:8 e 24:3, 7, fora da referência (32:1-19). (b) O texto pula de 32:19 para 34:1. Esconde que o erro teve consequências duras (32:20-35) e que Moisés intercedeu pelo povo (32:11-14, 30-32). A graça das tábuas novas, contada sem o preço, vira "Deus deixa para lá". O próprio texto, ao renovar a aliança, junta as duas coisas: compassivo, e "não deixa sem castigo" (34:6-7). Para iniciante, não detalhar 32:27-28 (as mortes); basta dizer que houve consequência.

**Texto corrigido:**

```yaml
person:
  name: "O povo no Sinai"
  reference: { book: EXO, chapter: 32, verse_start: 1, chapter_end: 34, verse_end: 7 }
  text: "Ao pé do monte, o povo prometeu fazer tudo o que Deus tinha dito. Pouco depois, fez um bezerro de ouro e se curvou diante dele. Moisés quebrou as tábuas, e o erro trouxe consequências duras. Moisés pediu perdão pelo povo. E Deus mandou cortar tábuas novas e escreveu de novo as mesmas Palavras."
```
O deserto (Êx 19:1-2) está bom.

### D-01b · `days/dez_palavras/01.yaml` · tela `dez-palavras-d01-s8` · **C**

**Problema.** A tela dá a divisão 4 e 6 ("a primeira fala… o descanso; a segunda… pais") como se fosse *a* divisão. O texto diz que eram duas tábuas (Êx 34:1; Dt 4:13), mas não diz o que ia em cada uma. A tradição judaica divide 5 e 5, com "honre pai e mãe" na primeira. Agostinho e os católicos dividem 3 e 7. Como a Lição tem Revisor `jewish`, isso é fácil de cair.

**Texto corrigido:**

```yaml
    - id: dez-palavras-d01-s8
      text: "As Dez estavam em duas tábuas. O texto não diz o que ia em cada uma, e as tradições dividem de jeitos diferentes. Uma leitura comum: uma parte fala da relação com Deus (o centro, a imagem, o nome, o descanso) e a outra, da vida com os outros (pais, vida, casamento, bens, verdade e cobiça). Na tradição judaica, honrar pai e mãe fica do lado de Deus: cinco e cinco."
```
Os itens 4 e 5 não mudam.

### D-02 · `words/dez_palavras/02.yaml` · Daniel · **S**

Fiel (Dn 1:1-16). O recorte para no v. 16, antes de "dez vezes mais sábios" (1:20), e assim evita o "obedeça e prospere". Bom. O pedido de um teste de dez dias (1:12) é pré-compromisso com respeito, o tema do Dia. O texto não diz *por que* a comida contaminava; não inventar. O deserto (Dt 8:3) tem ligação real: Jesus responde à tentação com esse versículo (Mt 4:4), que é uma palavra decidida antes da hora quente. Sobreposição com o item 12 do currículo (Dn 1:8-14): quando esse item for escrito, deve ir para Dn 3:17-18 ("e, se não…").

### D-03 · `words/dez_palavras/03.yaml` · `person` (José e a mulher de Potifar) e `desert` · **C**

**Pessoa.** O recorte é honesto (para no v. 20, antes de "o Senhor estava com ele" na prisão) e o comentário contra a prosperidade é bom. Dois problemas.

(a) É uma cena de **assédio de quem tem poder contra um escravo**. Do jeito que está ("obedeceu porque era fiel"), o peso moral cai sobre a vítima: a lição vira "ela insistiu, e o fiel resiste". Quem já sofreu assédio no trabalho e não conseguiu fugir lê isso como culpa. É preciso dizer de quem foi o erro. Também é a mesma cena do Dia 3 do MVP.

(b) "Num dia em que não havia ninguém em casa" está certo (39:11), mas ela insistia "dia após dia" (39:10).

**Texto corrigido:**

```yaml
person:
  name: "José"
  reference: { book: GEN, chapter: 39, verse_start: 1, verse_end: 20 }
  text: "José era escravo na casa de um oficial do Egito. A mulher do patrão insistiu com ele dia após dia. Ele era escravo; ela tinha o poder, e o erro era dela. Num dia em que não havia ninguém em casa, ela o agarrou pela roupa. José fugiu. Foi acusado sem culpa e preso. Recusar não lhe deu prêmio naquela hora: ele recusou por fidelidade ao patrão que confiava nele e a Deus."
```
[V EVG, `mental_health`: avaliar se cabe `sensitive_flags` de assédio ou violência no trabalho, se a lista tiver esse valor.]

**Deserto (C).** Êx 15:25 para logo antes de 15:26: "se você ouvir… nenhuma dessas doenças trarei sobre você". O comentário diz que o corte foi de propósito, para não virar texto-promessa. Mas, num Dia que ensina a obedecer "não por medo nem por prêmio", o recorte esconde exatamente o versículo que põe a obediência sob promessa. Quem abre a Bíblia acha o v. 26 na linha seguinte. Melhor um texto do deserto que fale de amor, sem condição:

```yaml
desert:
  reference: { book: DEU, chapter: 1, verse_start: 31 }
  text: "No deserto, você viu como o Senhor, o seu Deus, carregou você por todo o caminho, como um pai carrega o filho."
  adapted: true
```

---

## 5. A Aliança (`alianca`)

### A-01 · `days/alianca/01.yaml` · telas `s2` e `s3` · **C**

**Problema.** A Lição diz "Para isso a Bíblia tem uma palavra: aliança. Em hebraico, berit", logo depois do voto de Rute. Mas o livro de Rute não usa *berit*. Usa *hesed* (bondade leal: Rt 1:8; 2:20; 3:10). A frase "A palavra dada fez delas família" também exagera: Rute e Noemi já eram família pelo casamento. O voto manteve a família quando o laço podia acabar.

**Texto corrigido:**

```yaml
    - id: alianca-d01-s3
      text: "Para isso a Bíblia tem uma palavra: aliança. Em hebraico, berit. O livro de Rute não usa essa palavra; usa outra, hesed, o amor leal. Mas o gesto de Rute mostra o que uma aliança faz. O marido tinha morrido, e o laço podia acabar ali. A palavra dada manteve as duas como família."
```
O `alt_text` pode ficar. **S:** a definição "cria família onde não havia laço de sangue" é uma leitura (aliança como parentesco por escolha) [V EVG, `jewish`]. Na Bíblia, *berit* também nomeia acordos entre reis (Gn 21:27; 1Rs 5:12), e o Dia 3 trabalha com esses tratados. Uma frase no Dia 1 evita a contradição: "Na Bíblia, berit também nomeia acordos entre reis e povos; vamos começar pelo sentido de família."

A Palavra de `words/alianca/01.yaml` (Rute 1:16 a 4:17) está correta. O deserto (Jr 2:2) está bom; a proposta 17 também o prevê no Dia 16 da Nova Aliança (§7).

### A-02 · `words/alianca/02.yaml` · `person` (Davi e Mefibosete) · **C**

**Problema.** A história de 2Sm 9 é contada com fidelidade, mas o recorte para antes da parte que a complica. Anos depois, Davi acredita numa calúnia de Ziba e dá a ele todas as terras de Mefibosete sem ouvi-lo (2Sm 16:1-4). Na volta, divide as terras ao meio sem apurar (19:24-30). O *why* ("cuidar das pessoas na aliança, mesmo quando elas já não têm o que dar") fica mais verdadeiro, não menos, se o texto disser que até Davi falhou. E isso liga com o "caminho de volta" da Lição do Dia 2.

**Texto corrigido:**

```yaml
person:
  name: "Davi, por causa de Jônatas"
  reference: { book: 2SA, chapter: 9, verse_start: 1, verse_end: 7 }
  text: "Jônatas, filho do rei Saul, tinha feito aliança com Davi. Anos depois, Jônatas já tinha morrido, e Davi era rei. Davi procurou alguém da família do amigo. Achou Mefibosete, filho de Jônatas, que não podia andar e não tinha nada para dar. Davi devolveu a ele as terras da família e o sentou à sua mesa. Mais tarde, Davi acreditou numa acusação contra ele sem ouvi-lo (2Sm 16 e 19). Até quem guarda a aliança pode falhar nela."
```
**S:** `sages` (Sacks) é paráfrase de autor moderno. O cabeçalho já diz isso com honestidade; mantenho o [V `jewish`] do arquivo. O deserto (Os 2:14) fica aqui, onde é o encaixe certo. Nota de numeração: no hebraico é 2:16 [V].

### A-03 · `words/alianca/03.yaml` e `days/alianca/03.yaml` · Zedequias · **S**

A pessoa está correta e é corajosa (Jr 34:8-22). Diz o que o texto diz, inclusive a queda da cidade, que o próprio texto liga à quebra (34:17-22). Três sugestões:

- **Palavra.** Jr 34:13 cita, dentro desta mesma história, o prólogo do Sinai ("no dia em que os tirei do Egito, da casa da escravidão"). A lei quebrada era a da libertação no sétimo ano. Vale uma frase no `text`: "A aliança que quebraram era a de libertar, feita por quem um dia tinha sido tirado da escravidão." Isso costura o Dia 3 com o Dia 1 de As Dez Palavras.
- **Lição, tela `alianca-d03-s2`.** Em Gn 15, quem passa entre as metades é só Deus, enquanto Abraão dorme (15:12, 17). É a melhor prova do que a tela s6 quer dizer ("começa com um presente"). Acrescentar: "Ali, quem passa entre as metades é só Deus, enquanto Abraão dorme (Gênesis 15:12, 17)."
- **Lição, telas `s3` e `s6`** [V `history`]. O molde de seis partes, com prólogo histórico, é o dos tratados hititas. Os tratados assírios, em geral, não têm prólogo. E o Deuteronômio também tem exigências e maldições (Dt 28). Suavizar a s6: "Também havia exigências e maldições (Deuteronômio 28). Mas o motivo dado é outro: o povo foi amado."

---

## 6. A Nova Aliança (`nova_alianca`)

### NA-01 · `words/nova_alianca/01.yaml` · `person` (Nicodemos) · **C**

**Problema.** "Não fingiu que sabia tudo" bate de frente com Jo 3:2 ("sabemos que…") e com 3:10 ("você é mestre de Israel e não sabe isto?"). "Não desistiu do caminho" não está em Jo 3:1-15; vem de Jo 7 e 19. E contradiz a Lição do Dia 5, que diz, certo: "O texto não diz o que ele decidiu naquela noite."

**Texto corrigido:**

```yaml
  text: "Era mestre da lei e líder do povo. Foi de noite procurar Jesus, com respeito e com perguntas. Ouviu uma resposta difícil. O texto não diz o que ele decidiu naquela noite; ele volta a aparecer mais adiante."
```

### NA-01b · `days/nova_alianca/01.yaml` · tela `nova_alianca-d01-s5` · **C**

**Problema.** "O povo está doente, picado por serpentes" esconde a causa que o texto dá: o povo falou contra Deus e contra Moisés, e o Senhor mandou as serpentes (Nm 21:5-6). Numa Lição cujo método é "leia a conversa inteira", suavizar o contexto é contraditório.

**Texto corrigido:**

```yaml
    - id: nova_alianca-d01-s5
      text: "Para explicar quem ele é, Jesus lembra uma história do deserto. No livro de Números, o povo fala contra Deus e contra Moisés e é picado por serpentes venenosas. Muitos morrem. Moisés faz uma serpente de bronze e a ergue num poste. Quem olha para ela vive (Nm 21:5-9)."
```
**S:** 2Rs 18:4 conta que, séculos depois, o rei Ezequias destruiu essa serpente, porque o povo queimava incenso diante dela. É uma ótima nota para a Lição: o sinal aponta para Deus; não é o objeto que salva.

### NA-02 · `words/nova_alianca/02.yaml` · `person.verse` · **C**

**Problema.** A pessoa é o homem crucificado ao lado de Jesus (Lc 23:39-43), mas o `verse` é Jo 3:16-17. O versículo da pessoa deve ser da história da pessoa. Jo 3:16-17 já é o centro da Lição.

```yaml
  verse:
    reference: { book: LUK, chapter: 23, verse_start: 42, verse_end: 43 }
    text: "Jesus, lembra-te de mim quando vieres no teu reino. Jesus respondeu: eu garanto a você: hoje você estará comigo no paraíso."
    adapted: true
```
**S:** o texto da pessoa pode dizer que o homem reconheceu o próprio erro (23:40-41). Isso não é mérito: é o que o texto conta. O deserto (Os 11:1-4) fala do Êxodo, mais que do deserto; serve.

### NA-02b · `days/nova_alianca/02.yaml` · tela `nova_alianca-d02-s5` e `references` · **C**

**Problema.** "Leitores cristãos ouvem aqui a história de Abraão: teu filho, teu único (Gn 22:2)". A Akedá (Gn 22) está na lista vermelha: fora de microlição para iniciante. Mesmo numa linha, abre a pergunta "Deus pede o sacrifício de um filho?" sem mediação. A ressalva sobre a leitura judaica é honesta, mas não basta.

**Texto corrigido** (e tirar `GEN 22:2` das `references`):

```yaml
    - id: nova_alianca-d02-s5
      text: "\"Deu o seu Filho unigênito.\" Unigênito quer dizer \"único\". Dar o que é único custa. A primeira carta de João diz o mesmo: Deus enviou o seu Filho único ao mundo, para que tivéssemos vida por meio dele (1Jo 4:9, adaptado)."
```
A ligação com Gn 22 pode voltar depois, em "Outras vozes", com mediação e com o Revisor `jewish`.

### NA-03 · `words/nova_alianca/03.yaml` e `days/nova_alianca/03.yaml` · Emaús e a ceia · **S**

- **Palavra.** "Voltaram correndo" enfeita: o texto diz "na mesma hora" (Lc 24:33). E "caminharam sem reconhecê-lo" está em 24:15-16, fora do recorte. Use a referência LUK 24:13-35 e troque "correndo" por "na mesma hora". Se Emaús é ou não uma "ceia do Senhor" muda conforme a igreja; o *why* ("como a sua igreja ensina") já cuida disso.
- **Lição, tela `s1`** [V EVG]. Lucas põe a ceia na Páscoa, e João conta a data de outro jeito (Jo 18:28; 19:14). A tela s6 já pede cautela; uma frase basta: "Assim conta Lucas; o Evangelho de João dá a data de outro jeito."

### NA-04 · `words/nova_alianca/04.yaml` e `days/nova_alianca/04.yaml` · Pedro · **C**

**Problema.** (a) "Lendo os profetas" e, na Lição (tela s4), "Pedro se levanta e lê um profeta": em At 2 Pedro **cita** Joel de memória, não lê um rolo. (b) O `verse` (At 2:36) foi cortado no meio. O versículo termina com "este Jesus, *a quem vocês crucificaram*". Cortar sem marcar não é "fiel ao sentido" (RN-53). E pôr a frase inteira, sem mediação, num Dia que fala a judeus em festa reabre a leitura antijudaica de "deicídio", que a proposta 17 trata com cuidado no Dia 16. A saída é trocar o versículo.

**Texto corrigido:**

```yaml
person:
  name: "Pedro"
  reference: { book: ACT, chapter: 2, verse_start: 14, verse_end: 41 }
  text: "Semanas antes, com medo, ele tinha negado que conhecia Jesus. No dia de Pentecostes, ficou de pé diante da multidão e falou com coragem, citando os profetas."
  verse:
    reference: { book: ACT, chapter: 2, verse_start: 14 }
    text: "Então Pedro se levantou com os onze, ergueu a voz e falou à multidão."
    adapted: true
```
Na Lição, tela `nova_alianca-d04-s4`: trocar "Pedro se levanta e lê um profeta, Joel" por "Pedro se levanta e cita um profeta, Joel". O deserto (Nm 11:29) está excelente: é o mesmo desejo que Joel promete e Atos cumpre.

### NA-05 · `words/nova_alianca/05.yaml` · o pai do menino e `commands` · **S**

- **Pessoa.** Correta (Mc 9:14-27), e com o cuidado certo: fala em "menino doente", sem associar convulsão a espírito, e `promise_disclaimer: true`. Mas a mesma história está na Lição do mesmo Dia (tela s5): a pessoa lê Mc 9:24 duas vezes no mesmo dia. Sugestão: Tomé (Jo 20:24-29). Ele diz a dúvida em voz alta, e Jesus vem ao encontro dele sem o mandar embora.
- **Mandamento.** Mt 7:7-8 sozinho ("quem pede recebe") é o tipo de versículo que vira "Deus promete isso a você". Ou se acrescenta 7:11 (o Pai dá *coisas boas*; em Lc 11:13, o Espírito), ou se troca por Dt 4:29: "Dali vocês buscarão o Senhor, o seu Deus, e o acharão, se o buscarem de todo o coração." Este último combina com o deserto do Dia (Dt 8:2).
- O deserto (Dt 8:2, "saber o que havia no seu coração") fica aqui.

### NA-06 · `words/nova_alianca/06.yaml` · `person` (Lucas) e `desert` · **C**

**Problema.** (a) Lucas e Hc 2:2 duplicam `negociar/04` (N-04). (b) O deserto, Êx 17:14 ("escreva isto num livro, para que seja lembrado"), para no meio do versículo. A frase continua: "…porque eu apagarei por completo a memória de Amaleque". É um texto de guerra de extermínio, vizinho da lista vermelha. O recorte esconde justamente o que se mandou lembrar.

**Texto corrigido.** Um registro escrito, lido para o povo e reescrito quando o poder o queimou. É uma ata que resiste:

```yaml
person:
  name: "Baruque, o escrivão de Jeremias"
  reference: { book: JER, chapter: 36, verse_start: 1, verse_end: 32 }
  text: "Jeremias ditou, e Baruque escreveu tudo num rolo. Depois leu o rolo em voz alta para o povo, no Templo. O rei mandou queimar o rolo, pedaço por pedaço. Jeremias ditou de novo, e Baruque escreveu tudo outra vez."
  verse:
    reference: { book: JER, chapter: 36, verse_start: 32 }
    text: "Jeremias pegou outro rolo e o deu a Baruque, que escreveu nele, enquanto Jeremias ditava, todas as palavras do livro que o rei tinha queimado."
    adapted: true
desert:
  reference: { book: NUM, chapter: 33, verse_start: 2 }
  text: "Por ordem do Senhor, Moisés escreveu os lugares de onde o povo partiu, etapa por etapa da viagem."
  adapted: true
```
Alternativa [F]: manter Lucas aqui (a memória das testemunhas, Lc 1:2, combina com a Nova Aliança) e trocar a pessoa de `negociar/04` por Neemias diante do rei (Ne 2:4-8: um pedido curto, preciso, com nomes e prazos). Isso só vale se `conexoes/01` deixar de usar Ne 2. Não use At 15 (a carta do Concílio): a proposta 17 já o reserva para o Dia 14.

---

## 7. Duplicação (entre Regiões, com o MVP e com os Dias futuros)

| O que se repete | Onde | Recomendação |
|---|---|---|
| **José**, Gn 41:33-36 e Gn 39 | `negociar/02`, `empresa/03`, `conexoes/06`, `dez_palavras/03`; as duas cenas já são o Dia 3 do MVP e `stories/jose.yaml` | Ficam `empresa/03` (reserva) e `dez_palavras/03` (fidelidade sem prêmio). Sai `negociar/02` (N-02). `conexoes/06` pode ficar com o ajuste de Gn 40:23 (C-06). |
| **Moisés e Jetro**, Êx 18:13-24, verso 18:24, deserto 18:5 | `negociar/06` e `conexoes/05`, idênticos | Fica em `conexoes/05`; `negociar/06` passa a Roboão (N-06). |
| **Lucas**, Lc 1:1-4, com Hc 2:2 | `negociar/04` e `nova_alianca/06`, idênticos | Fica em `negociar/04`; `nova_alianca/06` passa a Baruque (NA-06). |
| **Dt 8:2** como deserto | `negociar/05`, `conexoes/02`, `empresa/01`, `nova_alianca/05` | Fica em `negociar/05` e `nova_alianca/05`; trocar os outros dois (C-02, E-01). |
| **Nm 1:1-2** como deserto | `negociar/02`, `empresa/04` | Fica em `empresa/04` (N-02). |
| **Os 2:14** como deserto | `conexoes/01`, `alianca/02` | Fica em `alianca/02` (C-01). |
| **Jesus ora no lugar deserto** (Mc 1:35; Lc 5:16) | `empresa/02`, `empresa/06` | Trocar os dois (E-02, E-06). |
| **Neemias** | `conexoes/01` (Ne 2), `empresa/01` (Ne 4) | Episódios diferentes: aceitável. Não usar uma terceira vez. |
| **Rute** | `conexoes/02` (Rt 2), `alianca/01` (Rt 1-4); MVP Dia 6 (Rt 2:2-3) | Aceitável, com ângulos diferentes. Avisar o editor do MVP. |
| **Barnabé**, At 9:26-27 | `conexoes/03`; currículo nº 36 | Quando o nº 36 for escrito, usar At 15:36-40. |
| **Daniel**, Dn 1 | `dez_palavras/02`; currículo nº 12 | Quando o nº 12 for escrito, usar Dn 3:17-18. |
| **Mc 9:24** | Palavra e Lição de `nova_alianca/05` | Trocar a pessoa por Tomé (NA-05). |
| **Jr 2:2** e **Is 43:19** como deserto | `alianca/01` e `conexoes/06`, e Dias 16 e 13 da proposta 17 | Resolver quando o Trecho 3 da Nova Aliança for escrito. |
| Mandamentos repetidos (Cl 3:23; Pv 15:22; Pv 21:5; Pv 27:23; Hc 2:2) | entre Negociar, Empresa e Conexões | Fora do meu foco; o editor decide se a repetição entre Regiões vizinhas é desejada [F]. |

Repetir entre Regiões não é erro em si: o povo aprende por repetição. Mas a **mesma pessoa, com o mesmo versículo, para tirar a mesma lição** cansa e passa a ideia de que a Bíblia tem poucas histórias. A regra que proponho para o editor [F]: no máximo uma vez por pessoa e cena nas seis Regiões, salvo decisão explícita.

## 8. O que não se pode dizer a partir destes textos

- Que Jacó, Davi ou Salomão são modelos em tudo. Nenhum deles é, e o texto diz isso.
- Que preparar bem (Davi, José, Neemias) garante o resultado. Os próprios textos atribuem o desfecho a Deus (1Sm 17:47; Gn 41:16; Ne 2:8). E às vezes o preparo bem feito recebe um não (Nm 20:18-21).
- Que José "foi fiel e por isso virou governador" (lista de frases proibidas da Escola).
- Que quem dá, recebe (Pv 11:25; At 20:35). O *why* de `conexoes/03` já corta isso; manter.
- Que aliança obriga a ficar onde se é ferido. A Lição de `alianca/02` ("nem aguentar tudo calado") já protege. Manter.

## 9. Tabela resumo

| Id | Arquivo · campo | Sev. | Problema em uma linha |
|---|---|---|---|
| N-01 | words/negociar/01 · person | C | Jacó sem o v. 30 e sem a esperteza que vem depois; vira modelo de negociação |
| N-02 | words/negociar/02 · person, desert | C | Gn 41:49 fora do recorte ("parou de contar"); José repetido; Nm 1 repetido |
| N-03 | words/negociar/03 · desert | C | Agar fugindo de maus-tratos, cortada antes de "volte e submeta-se" (16:9) |
| N-04 | words/negociar/04 · commands, desert | C / S | Lucas e Hc 2:2 duplicados; Dt 1:1 fraco |
| N-05 | words/negociar/05 · person, why | C | Para antes de "a batalha é do Senhor" (1Sm 17:45-47); vira técnica |
| N-06 | words/negociar/06 · person, desert | C | Duplica `conexoes/05` (pessoa, verso e deserto) |
| C-01 | words/conexoes/01 · person, desert | C | Ne 3 fora da referência; sem 2:8; Os 2:14 sem ligação e repetido |
| C-02 | words/conexoes/02 · desert (person S) | C | Dt 8:2 repetido e sem ligação |
| C-03 | words/conexoes/03 · person | S | Mesma cena do currículo nº 36 |
| C-04 | words/conexoes/04 · person, why | C | "Antes de falar" contradiz At 17:17; omite indignação e resultado |
| C-06 | words/conexoes/06 · person | S | Omite que o copeiro esqueceu (Gn 40:23); quarto José |
| E-01 | words/empresa/01 · desert (person S) | C | Dt 8:2 repetido; falta Ne 4:9 (orar e vigiar) |
| E-02 | words/empresa/02 · person, desert | S | Omite o túmulo de Sara e a recusa do presente; deserto fraco |
| E-03 | words/empresa/03 · desert | C | Maná de cada dia (não guardar) num Dia de reserva |
| E-05 | words/empresa/05 · person | **B** | Salomão como modelo do sistema que o texto chama de jugo pesado (1Rs 12:4) |
| E-06 | words/empresa/06 · person, desert | S | "Com cuidado" não está no texto; deserto repetido |
| D-01 | words/dez_palavras/01 · person | C | Promessa fora da referência; pula as consequências e a intercessão |
| D-01b | days/dez_palavras/01 · s8 | C | Divisão das duas tábuas dada como única (a judaica é 5 e 5) |
| D-02 | words/dez_palavras/02 · person | S | Correto; coordenar com o currículo nº 12 |
| D-03 | words/dez_palavras/03 · person, desert | C | Assédio contado com peso na vítima; Êx 15:25 corta a promessa do v. 26 |
| A-01 | days/alianca/01 · s3 | C | Rute não usa *berit* (usa *hesed*); "a palavra fez delas família" exagera |
| A-02 | words/alianca/02 · person | C | Para antes de Davi falhar com Mefibosete (2Sm 16; 19) |
| A-03 | words + days/alianca/03 | S | Ligar Jr 34:13 ao prólogo; Gn 15: só Deus passa; molde hitita × assírio [V] |
| NA-01 | words/nova_alianca/01 · person | C | "Não fingiu saber" contradiz Jo 3:2, 10; "não desistiu" está fora do texto |
| NA-01b | days/nova_alianca/01 · s5 | C | Esconde a causa das serpentes (Nm 21:5-6) |
| NA-02 | words/nova_alianca/02 · person.verse | C | Versículo da pessoa é Jo 3:16, não Lc 23:42-43 |
| NA-02b | days/nova_alianca/02 · s5 | C | Alusão à Akedá (lista vermelha) |
| NA-03 | words + days/nova_alianca/03 | S | "Correndo" enfeita; referência curta; data da ceia em João |
| NA-04 | words + days/nova_alianca/04 | C | Pedro "lê" (cita); At 2:36 cortado sem marca |
| NA-05 | words/nova_alianca/05 · person, commands | S | Mc 9:24 duas vezes no mesmo Dia; Mt 7:7-8 sem contexto |
| NA-06 | words/nova_alianca/06 · person, desert | C | Lucas duplicado; Êx 17:14 cortado antes de "apagarei Amaleque" |

**Contagem:** 1 B, 22 C, 8 S (a seção 7 só agrupa as duplicações já contadas acima).

**Para o fundador [F]:** (1) aprovar a regra "uma vez por pessoa e cena nas seis Regiões"; (2) escolher entre Baruque em `nova_alianca/06` (recomendado) e Neemias em `negociar/04`; (3) dizer se aceita contraexemplos como Roboão no campo `person`. Recomendo que sim: o texto os reprova, e a Escola nasceu de gente que caiu.
