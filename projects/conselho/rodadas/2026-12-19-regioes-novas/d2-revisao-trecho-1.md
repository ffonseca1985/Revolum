# Parecer d2 (teólogo e pastor cristão): revisão do Trecho 1 das seis Regiões novas

> **Papel:** d2, teólogo e pastor cristão do conselho. Perspectiva cristã, não autoridade eclesiástica.
> **Data:** 19/12/2026. Rodada `2026-12-19-regioes-novas`.
> **Pergunta:** o Trecho 1 escrito hoje (seis Regiões) está fiel à Escritura e às regras de fé do Evolum? O que corrigir antes de ir aos Revisores?
> **Escopo:** a camada de fé e todo texto bíblico: as 30 Palavras do Mestre (`content/words/{negociar,conexoes,empresa,dez_palavras,alianca,nova_alianca}/*.yaml`), as Lições de estudo bíblico (`content/days/{dez_palavras,alianca,nova_alianca}/*.yaml`), os versículos dentro das Lições, as Missões das três Trilhas bíblicas e os quatro Tesouros.
> **Fontes lidas:** `00-pergunta-e-decisoes.md` (DF-20 a DF-22); `n-especificacao-revisao-3-2-4.md` (RN-187 a RN-189, E-88 a E-94); `docs/foundation/decisoes-do-fundador.md` (F-20, F-20a); AGENTS.md (I7, I11, I39, I43, I44; §11 itens 18, 19 e 26); propostas 15 a 17 (regras d2: §3 da 15, §5 da 16, §3 e §5 da 17); `packages/content/src/domain/schemas.ts` (`wordSchema`); `apps/web/lib/screens/lesson/word-talk.tsx` e `mestre-talk.tsx` (como a Palavra aparece na tela). Só li o código para entender o texto; não proponho mudança de código aqui, só aponto a quem cabe.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese, **[V]** conferir, **[F]** só o fundador. Severidade: **B** bloqueia (não vai ao Revisor assim), **C** corrigir, **S** sugestão.
> Nenhum arquivo de conteúdo ou de código foi editado.

## 1. Veredito

O Trecho 1 está **perto do certo e, no essencial, é fiel**. Ele põe a graça antes da lei com clareza: Êx 20:2 antes dos "não", Dt 7:7-8, o povo perdoado no Sinai, Jo 3:16 lido com o 17. Os textos recusam a prosperidade, a barganha e a substituição de Israel. Mesmo assim, **não vai aos Revisores como está**. Há quatro bloqueios:

1. O Mestre fala na primeira pessoa de Deus e de Jesus.
2. A ordem da Ceia é dada a qualquer leitor, com o botão "Vou obedecer".
3. Pv 11:25 aparece como "mandamento" numa Trilha de rede de contatos.
4. Gl 5:1 está ao lado de Avot 6:2.

Os ajustes "C" são de três tipos: versículos que não ordenam nada (F-20 pede que o texto "de fato ordene"), três leituras fora do contexto e alguns pontos em que o católico não se reconhece.

## 2. O que está bem e deve ficar

- **Graça antes da lei (I7).** `dez_palavras/01` (Lição s5–s6 e Item 2), `alianca/03` (s5–s6, Item 3: "quem fala, o que já fez, o que pede") e as Palavras `dez_palavras/01`, `alianca/03` (*"a aliança com Deus não é barganha: ele deu primeiro, de graça"*) e `nova_alianca/02`. É exatamente o eixo do meu parecer de origem.
- **Contra a prosperidade.** `dez_palavras/03` (*"Obedecer não lhe deu prêmio naquela hora"*), `empresa/06` (*"não garantia de lucro"*), `empresa/03` (*"prever o aperto … não falta de fé"*), `conexoes/03` (*"não porque rende"*).
- **Contra o antijudaísmo (Rm 11:29).**
  - `alianca/01` s5 diz que o Tanakh "não é antigo" para o judaísmo e que a aliança com Israel "continua viva".
  - `nova_alianca/03` s5 e Item 4: a nova aliança foi prometida *dentro* da antiga.
  - `nova_alianca/04` liga Pentecostes a Shavuot.
  - Em `nova_alianca/05` s2, Nicodemos usa "a própria Lei" para pedir justiça.
  - A Palavra `nova_alianca/04` omite "a quem vocês crucificaram" (At 2:36).
- **Os dois lados se reconhecem na Ceia.** `nova_alianca/03` s7 e o Item 5, de discernimento sem gabarito (missa, santa ceia, partir do pão).
- **A lei como arma, com saída.** `dez_palavras/03` s5–s7 e Item 3 nomeiam o abuso espiritual e apontam a ajuda (I10). O texto não fere quem foi ferido.
- **Jesus não é personagem.** Nenhuma Missão, Guardião, Descoberta ou Guia o representa. Ele aparece só no texto citado. (Mas veja o bloqueio T1.)
- **A fé fica fora do jogo (I44).** Os Itens não pontuam a fé. O Guardião `nova_alianca/06` é uma ata de bairro, sem fé. Os quatro Tesouros não têm versículo.

## 3. Achados transversais (valem para várias Trilhas)

### T1 · B · O Mestre fala como Deus e como Jesus (§11 item 26; I7)

**Onde.** `word-talk.tsx` põe `commands[].text` e `person.verse.text` no balão do Mestre, a personagem-guru, com fala letra a letra e leitura em voz. Quando o versículo está na primeira pessoa de Deus ou de Jesus e não diz quem fala, **o Mestre vira a voz de Deus ou de Jesus**. O item 26 do §11 proíbe exatamente isso: "Jesus, Deus ou anjos como personagem, avatar ou voz". Campos atingidos:

| Arquivo | Campo | Quem fala no texto |
|---|---|---|
| `content/words/dez_palavras/01.yaml` | `commands.0.text` (Êx 20:2-3) | Deus: "Eu sou o Senhor" |
| `content/words/dez_palavras/01.yaml` | `person.verse.text` (Êx 34:1) | Deus: "eu escreverei" |
| `content/words/alianca/03.yaml` | `person.verse.text` (Jr 34:18) | Deus: "a minha aliança" |
| `content/words/nova_alianca/01.yaml` | `commands.0.text` (Jo 3:7) | Jesus: "por eu dizer" |
| `content/words/nova_alianca/03.yaml` | `commands.0.text` (Lc 22:19-20) | Jesus: "memória de mim… meu sangue" (ver também B2) |

**Correção de conteúdo (pronta para colar).** Cada versículo passa a dizer quem fala, como já faz `content/words/empresa/03.yaml` `desert`:

- `dez_palavras/01` `commands.0.text`:
  > `"Deus disse ao povo: \"Eu sou o Senhor, o seu Deus, que tirou você do Egito, da casa da escravidão. Não tenha outros deuses além de mim.\""`
- `dez_palavras/01` `person.verse.text`:
  > `"Deus disse a Moisés: \"Corte duas tábuas de pedra como as primeiras, e eu escreverei nelas as palavras que estavam nas que você quebrou.\""`
- `alianca/03` `person.verse.text` (corrige também o fragmento sem verbo principal; ver A3):
  > `"Deus disse, pelo profeta Jeremias: \"Eles quebraram a minha aliança e não cumpriram as palavras que juraram diante de mim, quando cortaram o bezerro em dois e passaram entre as metades.\""`
- `nova_alianca/01` `commands.0.text`:
  > `"Jesus disse a Nicodemos: \"Não se espante por eu dizer: vocês precisam nascer de novo, do alto.\""`
- `nova_alianca/03`: ver B2 (a ordem sai).

**Regra para n, o e c [V].** A solução melhor é estrutural: todo `MestreLine` com `cite` aparece como **citação** (pergaminho, aspas e quem fala), nunca como fala própria do Mestre. Na leitura em voz, vem antes "Está escrito em…". Assim o texto bíblico continua o mesmo e o Mestre não empresta a voz a Deus. Enquanto isso não existir, vale a correção de conteúdo acima. Proponho ao n uma regra nova no `content:check`: o texto de `commands` e de `person.verse` com primeira pessoa divina ("Eu sou o Senhor", "meu sangue") exige moldura "Deus disse", "Jesus disse" ou equivalente.

**Mesmo problema, com menos peso (C).** No campo `desert`, que a tela "Deserto" mostra e lê em voz, sem o balão do Mestre, há primeira pessoa divina sem moldura nestes arquivos:

- `alianca/01` (Jr 2:2);
- `alianca/02` e `conexoes/01` (Os 2:14);
- `alianca/03` (Êx 19:4-5);
- `nova_alianca/02` (Os 11:1-4);
- `conexoes/06` (Is 43:19).

Correção: pôr a moldura no começo. Exemplos: `"Deus diz, pelo profeta Oseias: \"…\""` e `"Deus disse a Moisés, no Sinai: \"…\""`.

### T2 · C · Versículos que não ordenam (F-20)

F-20 diz que o Mestre cita "o texto que **de fato ordena**", "sem atribuir à Bíblia o que ela não diz". Em seis Palavras, nenhum `command` é uma ordem dada a quem lê: é provérbio de observação ou ordem dada a um profeta. A tela abre com "Agora veja o que a Bíblia **manda**", e o botão diz "Vou obedecer".

| Arquivo | Campo hoje | Problema | Troca proposta (`commands`, pronta) |
|---|---|---|---|
| `negociar/05` | só Pv 21:5 | observação ("os planos… levam à fartura"), com tom de prosperidade | `commands.0` = `{ book: 2TI, chapter: 2, verse_start: 15 }`, `"Esforce-se para se apresentar a Deus aprovado, como trabalhador que não tem do que se envergonhar."`; Pv 21:5 passa a `commands.1` com o texto do banco (T3) |
| `negociar/06` | só Pv 15:22 | observação | `commands.0` = `{ book: PRO, chapter: 19, verse_start: 20 }`, `"Ouça o conselho e aceite a correção, para que você seja sábio daqui para a frente."`; Pv 15:22 fica como `commands.1` |
| `conexoes/01` | Ec 4:9-10 e 4:12 | observação; nenhum mandamento | `commands.0` = `{ book: GAL, chapter: 6, verse_start: 2 }`, `"Levem os fardos uns dos outros."`; `commands.1` = Ec 4:9-10 (o texto atual) |
| `empresa/06` | só Pv 21:5 | observação | `commands.0` = `{ book: JAS, chapter: 4, verse_start: 15 }`, `"Em vez disso, digam: \"Se o Senhor quiser, vamos viver e fazer isto ou aquilo.\""`; isso casa com o "não garantia de lucro" do `why`; Pv 21:5 fica como `commands.1` |
| `negociar/04` | só Hab 2:2 | ordem dada ao profeta para escrever *a visão*, não regra geral de escrita | `commands.0` = `{ book: COL, chapter: 4, verse_start: 6 }`, `"Que a conversa de vocês seja sempre agradável e temperada com sal, para que saibam como responder a cada um."`; Hab 2:2 pode ficar como `commands.1` |
| `nova_alianca/06` | só Hab 2:2 | igual; e o `why` diz "a Bíblia manda escrever para que se leia sem esforço", o que **atribui à Bíblia o que ela não diz** | `commands.0` = `{ book: EPH, chapter: 4, verse_start: 25 }`, `"Deixem a mentira, e cada um fale a verdade ao seu próximo, porque somos membros uns dos outros."`; `why` em N6 |

As referências novas entram em `references`. Todas passam pelo Revisor `biblical_evangelical` (redação "(adaptado)").

### T3 · C · O mesmo versículo com textos diferentes

O mesmo versículo aparece com redações diferentes em arquivos diferentes. Num caso, a diferença muda o sentido:

- Cl 3:23: "e não para as pessoas" (`negociar/01`) × "e não **só** para as pessoas" (`empresa/01`). O grego é *kai ouk anthrōpois*, "e não para os homens". O "só" acrescenta o que o texto não diz.
- Pv 15:22: "eles se firmam" × "dão certo".
- Pv 21:5: "levam à fartura" × "dão fruto".
- Pv 27:23, Hab 2:2, Lc 1:3, Os 2:14, Dt 8:2: duas ou três redações cada.

**Correção.** Uma redação canônica por versículo, assinada uma vez pelo Revisor e reusada em todo lugar. Proponho ao n um "banco de versículos" (`content/verses.yaml`, por referência) e uma checagem no `content:check`: a mesma referência com textos diferentes falha. Texto para Cl 3:23, pronto para os dois arquivos:
> `"Tudo o que vocês fizerem, façam de todo o coração, como para o Senhor, e não para as pessoas."`

Para Pv 21:5, a redação que não promete:
> `"Os planos de quem trabalha com cuidado tendem ao proveito; a pressa leva à falta."`

### T4 · C · Numeração dos versículos (o leitor católico e o judeu não acham o versículo)

Algumas referências seguem a numeração das Bíblias evangélicas. Nas Bíblias católicas que seguem o hebraico (Jerusalém, CNBB, Pastoral) e no Tanakh, o mesmo versículo tem outro número:

| Referência no conteúdo | No hebraico e em várias Bíblias católicas |
|---|---|
| Os 2:14 | Os 2:16 |
| Nm 30:2 | Nm 30:3 |
| Ne 4:16-17 | Ne 4:10-11 |
| Jl 2:28 | Jl 3:1 |

Arquivos: `alianca/02` e `conexoes/01` (Os 2:14), `alianca/03` (Nm 30:2), `empresa/01` (Ne 4:16-17), Lição `nova_alianca/04` s4 e Item 3 (Jl 2:28).

**Correção [V n, `biblical_evangelical`, `jewish`].** Declarar no schema qual numeração vale (proponho a das Bíblias evangélicas brasileiras) e mostrar a outra quando for diferente, por exemplo "Joel 2:28 (em algumas Bíblias, 3:1)". O botão "Ler na sua Bíblia" depende disso.

### T5 · C · O botão "Entendi. Vou obedecer" [F]

O botão é código (`word-talk.tsx`), não conteúdo, mas pesa na teologia de cada Palavra:

- Sob Jo 3:16 (`nova_alianca/02`) e "nascer do alto" (`nova_alianca/01`), "Vou obedecer" transforma o dom em desempenho: é exatamente a tensão graça × desempenho do meu parecer.
- Sob a ordem da Ceia (B2), pede a quem talvez não seja batizado que prometa um sacramento.

F-20 escolheu a obediência, e não reabro a decisão. Peço ao fundador e a c uma das duas saídas:

- (a) o botão diz só "Entendi" (o "Pular a leitura" continua);
- (b) "Vou obedecer" só aparece quando o `command` é uma ação ética de qualquer leitor, e as Palavras de Jesus e da salvação mostram "Entendi".

**[F]** Recomendo (a).

### T6 · C · Revisor católico desligado (E-94, F-13)

As Lições `nova_alianca/03` (Ceia), `dez_palavras/01` (contagem e divisão das Dez) e a Palavra `nova_alianca/03` tocam pontos em que católicos e evangélicos divergem. Com `biblical_catholic` desligado, o leitor católico depende só de mim e do Revisor evangélico. **[F]** Peço que essas três peças não saiam de `draft` sem um leitor católico, mesmo informal, enquanto F-13 não religa o domínio.

## 4. Achados por Trilha

### As Dez Palavras (`dez_palavras`)

**D1 · B · Gl 5:1 ao lado de Avot 6:2 dá a leitura "Torá = escravidão".**
- **Onde:** `content/words/dez_palavras/02.yaml`, `commands.0` (Gl 5:1) junto com `sages` (Avot 6:2).
- **O problema:** em Gálatas, o "jugo de escravidão" é a exigência da Lei (circuncisão) para os gentios (Gl 5:2-4). Numa Trilha sobre as Dez Palavras, o Mestre diz "não se deixem prender de novo a um jugo de escravidão" e, logo depois, o sábio diz "ninguém é livre senão quem se ocupa da Torá". O leitor ouve a lei como escravidão contra a lei como liberdade, com o cristão ganhando. É o padrão antijudaico que a proposta 17 §5 item 1 proíbe ("a lei morreu"), e o Revisor `jewish` vetaria com razão.
- **Correção:** a primeira ordem vira Sl 119:45, que já está em `references` e não é usada. A segunda fica Gl 5:13, ampliada até o v. 14, que mostra a lei cumprida no amor, e não abolida.
  > `commands.0`: `{ book: PSA, chapter: 119, verse_start: 45 }`, `"Andarei em liberdade, porque busquei os teus preceitos."`
  > `commands.1`: `{ book: GAL, chapter: 5, verse_start: 13, verse_end: 14 }`, `"Vocês foram chamados para a liberdade. Mas não usem a liberdade como desculpa para viver só para si; sirvam uns aos outros com amor. Pois toda a lei se resume num só mandamento: ame o seu próximo como a si mesmo."`
  >
  > Tirar `GAL 5:1` de `references`. Em Gl 5:13, "egoísmo" fica como "viver só para si", mais perto de *sarx* sem moralizar.

**D2 · C · "Não por medo" parece corrigir o sábio.**
- **Onde:** `content/words/dez_palavras/03.yaml`, `why`.
- **O problema:** o `sages` termina com "que o temor do Céu esteja sobre vocês" (Avot 1:3). O `why` diz "não por medo… No amor não há medo". Sem distinguir **temor** (reverência, Pv 1:7) de **medo de castigo** (1Jo 4:18), parece que o amor cristão supera um judaísmo do medo. A Escritura cristã também manda temer a Deus (Fp 2:12; 1Pe 1:17).
- **Correção:**
  > `"Por isso você obedece por amor e com reverência, e não por medo de castigo nem para ganhar prêmio. Deus amou primeiro, e quem ama não faz conta."`

**D3 · C · José e a mulher de Potifar: o tema é sensível e não há Revisor de saúde mental.**
- **Onde:** `content/words/dez_palavras/03.yaml`, `person`.
- **O problema:** a cena é assédio sexual de um homem escravizado pela patroa, seguido de falsa acusação. Contada em três linhas, pode ferir quem sofreu assédio. A frase "foi acusado sem culpa" também é usada no Brasil para desacreditar vítimas. `sensitive_flags: []` e `review_domains` não têm `mental_health`.
- **Correção:** escolher uma das saídas.
  - (a) **Preferida:** trocar a pessoa por Dn 3:16-18, que é o ponto do Dia, obedecer sem fazer conta de prêmio:
    > `person.name`: `"Os três amigos de Daniel"`
    > `person.reference`: `{ book: DAN, chapter: 3, verse_start: 13, verse_end: 18 }`
    > `person.text`: `"Na Babilônia, o rei mandou todos se curvarem diante de uma estátua de ouro. Três jovens judeus recusaram. Disseram ao rei que Deus podia livrá-los do castigo, mas que, mesmo que não livrasse, não iam se curvar. Não obedeciam para ganhar nada."`
    > `person.verse`: `{ book: DAN, chapter: 3, verse_start: 17, verse_end: 18 }`, `"Eles disseram ao rei: \"O nosso Deus pode nos livrar. Mas, mesmo que não livre, saiba, ó rei, que não vamos servir os seus deuses.\""`
  - (b) Manter José, acrescentar `mental_health` a `review_domains` e cortar "foi acusado sem culpa e preso" para "acabou preso".

**D4 · C · A divisão e a contagem das Dez são só a evangélica reformada.**
- **Onde:** `content/days/dez_palavras/01.yaml`, `screens` s8 e s9.
- **O problema:**
  - s8 põe "a imagem" como Palavra própria da primeira tábua (4 + 6). Na contagem católica e luterana, a imagem vai junto com "não tenha outros deuses", a primeira tábua tem 3 e a cobiça se divide em duas (3 + 7). O católico não se reconhece, e o tema das imagens é sensível para ele.
  - s9, "Oito das Dez dizem não", vale para as contagens cristãs, mas não para a judaica, em que a primeira Palavra não é um "não" (s7 acabou de dizer isso).
- **Correção:**
  > s8: `"As Dez se dividem em duas partes, que a tradição chama de duas tábuas. A primeira fala da relação com Deus: só ele no centro, sem ídolos, o respeito ao seu nome e o descanso. A segunda fala da vida com os outros: pais, vida, casamento, bens, verdade e cobiça. Judeus, católicos e evangélicos dividem e contam as Dez de jeitos um pouco diferentes; o texto é o mesmo."`
  >
  > s9: `"Duas palavras para guardar. Mandamento negativo é o que diz \"não faça\". Mandamento positivo é o que diz \"faça\", como \"lembre o dia de descanso\" e \"honre pai e mãe\". Quase todas as Dez dizem \"não\". Mas todo \"não\" protege um \"sim\": \"não mate\" protege a vida."`

**D5 · S · A queda do bezerro pede a misericórdia do texto.**
- **Onde:** `content/words/dez_palavras/01.yaml`, `person.text`.
- **Sugestão:** o resumo pula a intercessão de Moisés (Êx 32:11-14) e o nome de Deus revelado logo depois (Êx 34:6). Para que o pecado do bezerro não soe como "o povo infiel" (tropo antigo contra os judeus), terminar com a misericórdia:
  > `"O povo prometeu fazer tudo o que Deus tinha dito. Pouco depois, fez um bezerro de ouro e se curvou diante dele. Moisés quebrou as tábuas e pediu perdão pelo povo. Deus mandou cortar tábuas novas, escreveu de novo as mesmas Palavras e disse quem é: compassivo e cheio de misericórdia."`
  >
  > Acrescentar `{ book: EXO, chapter: 34, verse_start: 6 }` a `references`.

**D6 · S · O sábado.**
- **Onde:** `content/words/dez_palavras/01.yaml`, `commands.1`.
- **Sugestão:** Dt 5:15 diz "o dia de sábado". Para o leitor judeu e o adventista, escrever: `"…Por isso ele mandou você guardar o sábado, o dia de descanso."`

**D7 · S · Referências sem uso.**
- **Onde:** `content/words/dez_palavras/02.yaml`, `references` (PSA 119:45, sem uso até D1); `content/words/dez_palavras/03.yaml`, `references` (1JN 4:18-19 citado só no `why`). Ficam se o n aceitar referência de apoio; senão, saem.

### A Aliança (`alianca`)

**A1 · C · *Berit* definida como "cria família".**
- **Onde:** `content/days/alianca/01.yaml`, `screens` s3 e `short_screens` c1; Item 1, `options.0`, `explanation` e `option_feedback.0`.
- **O problema:** na Bíblia, *berit* também é tratado entre iguais e entre povos (Gn 21:27; 31:44; 1Rs 5:12). "Compromisso que cria família" é a imagem central da Trilha, mas, como resposta certa de um Item de conhecimento, ensina uma definição estreita demais.
- **Correção:**
  > s3: `"Para isso a Bíblia tem uma palavra: aliança. Em hebraico, berit. Aliança é um compromisso solene que cria um laço entre pessoas, às vezes um laço de família onde não havia sangue. Rute e Noemi não eram do mesmo sangue. A palavra dada fez delas família."`
  >
  > Item 1, `options.0`: `"Aliança: um compromisso solene que cria um laço"`. Em `option_feedback.0` e `explanation`, trocar "cria família" por "cria um laço".
  >
  > c1: `"Aliança, em hebraico berit, é um compromisso solene que cria um laço, às vezes de família onde não havia sangue. Rute fez isso com a sogra."`

**A2 · S · O cuidado com o "Antigo" fica mais forte com Paulo.**
- **Onde:** `content/days/alianca/01.yaml`, s5.
- **Sugestão:** a tela atribui só ao judaísmo a afirmação de que a aliança continua. Um apóstolo cristão diz o mesmo, e isso protege contra a substituição dentro da própria leitura cristã:
  > `"Um cuidado com o nome. Para o judaísmo, esses livros não são \"antigos\": são a Bíblia inteira, chamada Tanakh, e a aliança com Israel continua viva. O apóstolo Paulo, judeu, escreveu que os dons e o chamado de Deus não voltam atrás (Romanos 11:29, adaptado). Vamos ver isso com calma mais adiante."`
  >
  > Acrescentar `{ book: ROM, chapter: 11, verse_start: 29 }` a `references`.

**A3 · C · O versículo de Jr 34:18 está sem verbo principal e é lido como ameaça.**
- **Onde:** `content/words/alianca/03.yaml`, `person.verse.text` e `person.text`.
- **O problema:**
  - O texto atual é uma oração solta ("Quem quebrou a minha aliança… quando cortou…"). A correção está em T1.
  - A frase "Pouco tempo depois, a cidade caiu" liga a queda à palavra quebrada. O próprio Jeremias faz essa ligação (Jr 34:21-22), mas, na tela, pode virar "se você quebrar a palavra, vem a desgraça" (lei como ameaça). O centro da perícope é outro: a palavra quebrada foi contra os mais fracos, os escravos libertados.
- **Correção:**
  > `person.text`: `"Com a cidade cercada, o povo fez uma aliança diante de Deus para libertar os escravos hebreus e passou entre as metades de um bezerro. Libertaram. Quando o perigo pareceu passar, voltaram atrás e escravizaram de novo quem tinham libertado. Jeremias disse que eles tinham quebrado a palavra dada a Deus e aos mais fracos."`

**A4 · S · Jonathan Sacks em `sages` (E-92).**
- **Onde:** `content/words/alianca/02.yaml`, `sages`.
- **Sugestão:** a ideia é boa e cabe no Dia. Pelo schema, porém, `sages` é Talmud e Avot. Fica com o Revisor `jewish` e com o n decidir entre um campo novo e a paráfrase sem nome **[V n, `jewish`]**. Conferir também que a frase é paráfrase, não citação.

**A5 · S · Os 2:14 como passagem do deserto.**
- **Onde:** `content/words/alianca/02.yaml`, `desert`.
- **Sugestão:** está certo no contexto (Deus atrai de volta a esposa infiel). Precisa da moldura de T1 e da nota de numeração de T4.

### A Nova Aliança (`nova_alianca`)

**B2 · B · A ordem da Ceia é dada a qualquer leitor, com "Vou obedecer".**
- **Onde:** `content/words/nova_alianca/03.yaml`, `commands.0` (Lc 22:19-20), `commands.1` (1Co 11:28) e `why`.
- **O problema:**
  - "Façam isto em memória de mim" foi dito aos discípulos à mesa e se cumpre no sacramento. Na Igreja Católica, só comunga quem está em comunhão. Em muitas igrejas evangélicas, só participa da ceia quem é batizado. O Evolum recebe quem não crê (hospitalidade radical). Pôr essa ordem como "o que a Bíblia manda você fazer", seguida de "Vou obedecer", pede um ato de culto a quem não pode ou não quer fazê-lo. Isso fere I7 (a fé nunca é condição nem cobrança) e o §11 item 18.
  - 1Co 11:28, tirado do contexto (11:20-22, 29-30), é o versículo que mais alimenta escrúpulo: "não sou digno, não vou". No contexto, "examinar-se" é reconhecer o corpo, a comunidade em que os pobres eram humilhados à mesa.
  - O `why` diz "como a sua igreja ensina" e supõe que todo leitor tem igreja.
- **Correção:** as ordens passam a ser as que todo leitor pode cumprir e que vêm da mesma mesa (Páscoa e Corinto). Lc 22:19-20 continua inteiro na Lição (s3).
  > `commands.0`: `{ book: EXO, chapter: 13, verse_start: 8 }`, `"Naquele dia, conte ao seu filho: \"Faço isto por causa do que o Senhor fez por mim quando saí do Egito.\""`
  > `commands.1`: `{ book: 1CO, chapter: 11, verse_start: 33 }`, `"Por isso, meus irmãos, quando vocês se reunirem para comer, esperem uns pelos outros."`
  > `why`: `"Por isso você guarda a memória à mesa e não deixa ninguém de fora dela: a Bíblia manda contar aos filhos o que Deus fez e esperar uns pelos outros. Se você participa da ceia na sua igreja, ela vem dessa mesa: da Páscoa e do Sinai."`
  >
  > `references`: tirar `1CO 11:28`; pôr `EXO 13:8` e `1CO 11:33`; manter `LUK 22:19-20` como referência de apoio.

**N1 · C · Nicodemos não era "mestre da lei".**
- **Onde:** `content/days/nova_alianca/01.yaml`, `screens` s2 e s4 e `short_screens` c1; `content/words/nova_alianca/01.yaml`, `person.text`.
- **O problema:** nas Bíblias em português, "mestre da lei" traduz *grammateus*, o escriba. Jo 3:1 chama Nicodemos de fariseu e "líder dos judeus", e Jo 3:10 de "**mestre de Israel**" (*ho didaskalos tou Israēl*). O texto troca um grupo por outro. A forma de Jo 3:10 resolve isso e também evita a palavra "fariseu" (F-R3) sem inventar.
- **Correção:**
  > s2: `"Em Jerusalém, Nicodemos, um mestre em Israel e um dos líderes do povo judeu, vai procurar Jesus. Ele vai de noite. O texto não diz por quê. Ele chega com respeito: \"Mestre, sabemos que você veio da parte de Deus\" (Jo 3:2, adaptado)."`
  >
  > s4: trocar "Um mestre da lei conhecia essa imagem" por `"Um mestre em Israel conhecia essa imagem"`.
  >
  > c1: trocar "um mestre da lei" por `"um mestre em Israel"`.
  >
  > Palavra, `person.text`: `"Era mestre em Israel e um dos líderes do povo judeu. Não fingiu que sabia tudo: foi de noite perguntar a Jesus. Ouviu uma resposta difícil e não desistiu: o Evangelho de João mostra Nicodemos de novo, mais tarde."`

**N2 · C · "Nascer do alto" sem "de novo": o evangélico não reconhece a sua expressão.**
- **Onde:** `content/words/nova_alianca/01.yaml`, `commands.0` e `why`.
- **O problema:** "nascer de novo" é a frase que define a identidade evangélica no Brasil. A Lição explica bem os dois sentidos (s3), mas a Palavra mostra só "do alto". Com "Vou obedecer" embaixo (T5), o novo nascimento parece tarefa do leitor.
- **Correção:** o texto de `commands.0` está em T1. O `why`:
  > `"Por isso você não fica só na frase solta: lê a conversa inteira e leva a sua pergunta a Jesus, como Nicodemos. Nascer de novo é obra de Deus, não esforço seu: ele faz nascer o que você não consegue mudar sozinho."`

**N3 · C · A pessoa do ladrão na cruz tem o versículo de outra passagem, e o pronome é ambíguo.**
- **Onde:** `content/words/nova_alianca/02.yaml`, `person.text` e `person.verse`.
- **O problema:**
  - `person.verse` é Jo 3:16-17, que não é da história da pessoa (Lc 23). Em todas as outras Palavras, o versículo vem da cena da pessoa.
  - Em "Jesus respondeu que naquele mesmo dia ele estaria com ele", não se sabe quem é quem.
- **Correção:**
  > `person.text`: `"Ele não tinha nada de bom para mostrar e não tinha mais tempo. Só pediu para ser lembrado."`
  > `person.verse`: `{ book: LUK, chapter: 23, verse_start: 42, verse_end: 43 }`, `"Ele disse: \"Jesus, lembra-te de mim quando entrares no teu Reino.\" Jesus respondeu: \"Hoje mesmo você estará comigo no paraíso.\""`
  >
  > Jo 3:16-17 continua em `references` e na Lição do Dia 2.

**N4 · C · O `why` de Jo 3:16 vira um apelo de decisão de fé, e F-20 deixou o convite em aberto.**
- **Onde:** `content/words/nova_alianca/02.yaml`, `why`.
- **O problema:** "Por isso você recebe esse amor…", seguido de "Vou obedecer", funciona como o convite "Quero ver / Agora não" que F-20 e a proposta 17 (decisão 7) deixaram para o fundador. A Palavra não deve decidir isso sozinha. O mandamento do Dia é 1Jo 4:11 (amar), e Jo 3:16 é o motivo.
- **Correção:**
  > `"Por isso você ama os outros sem esperar que mereçam primeiro: Deus amou primeiro, de graça, e a Bíblia manda amar porque fomos amados."`

**N5 · C · A Lição do Dia 2 cala os versículos 18 a 21, que ela diz ler.**
- **Onde:** `content/days/nova_alianca/02.yaml`, `purpose`, `references` e `screens`.
- **O problema:** a Lição cita Jo 3:14-21 e afirma "João 3:16 não é ameaça". Isso é certo, mas o texto que segue fala de julgamento (Jo 3:18-19). Esconder o julgamento é infidelidade do outro lado. O leitor que abrir a Bíblia, como a Missão pede, vai achá-lo e pode desconfiar do estudo. A proposta 17 §2 pede "o contexto dos versículos 17 a 21".
- **Correção:** acrescentar uma tela s9:
  > `"Os versículos 18 a 21 falam de julgamento, de um jeito próprio: a luz veio ao mundo, e o julgamento é o que cada um faz diante dela (Jo 3:19, adaptado). O texto não esconde o julgamento; ele o põe depois do amor, e não no lugar dele."`

**N6 · C · A passagem de Amaleque abre o Dia do Guardião, e o `why` atribui à Bíblia uma ordem que ela não dá.**
- **Onde:** `content/words/nova_alianca/06.yaml`, `desert` (Êx 17:14) e `why`.
- **O problema:**
  - Em Êx 17:14, "escreva isto num livro" vem junto com "apagarei a memória de Amaleque", que é guerra contra um povo. Nesse Dia, o `boss-player` mostra o deserto logo antes da moldura do Guardião. A ordem convida a ler o Guardião como um povo inimigo, e I39 proíbe Guardião que seja povo.
  - O `why` diz "a Bíblia manda escrever para que se leia sem esforço" (ver T2).
- **Correção:** trocar o `desert` por Nm 33:2, que fala de escrever no deserto, sem inimigo:
  > `desert`: `{ reference: { book: NUM, chapter: 33, verse_start: 2 }, text: "Por ordem do Senhor, Moisés escreveu os lugares de partida de cada etapa da viagem pelo deserto.", adapted: true }`
  > `why`: `"Por isso você escreve com clareza o que foi combinado e lê para todos conferirem: a Bíblia manda falar a verdade ao próximo, e a verdade escrita protege a comunidade. Lucas fez assim com a história de Jesus."`
  >
  > `commands.0` fica como em T2 (Ef 4:25). Tirar `EXO 17:14` e pôr `NUM 33:2` em `references`.

**N7 · C · Na Ceia, o pão aparece sem as palavras sobre o pão.**
- **Onde:** `content/days/nova_alianca/03.yaml`, `screens` s3.
- **O problema:** "Jesus pega o pão e o cálice… e diz: 'Este cálice…'". As palavras sobre o pão ("Isto é o meu corpo") ficam de fora, e são o centro da fé eucarística católica. "Em memória" vira a única chave, o que puxa para uma leitura só memorial. O católico não se reconhece. O evangélico também lê essas palavras em toda santa ceia.
- **Correção:**
  > s3: `"Na ceia, Jesus pega o pão, dá graças, parte e diz: \"Isto é o meu corpo, entregue por vocês. Façam isto em memória de mim\" (Lc 22:19, adaptado). Depois, com o cálice: \"Este cálice é a nova aliança no meu sangue\" (Lc 22:20, adaptado)."`

**N8 · S · A data da Ceia no Evangelho de João.**
- **Onde:** `content/days/nova_alianca/03.yaml`, s1.
- **Sugestão:** "acontece numa festa judaica: a Páscoa" segue Mateus, Marcos e Lucas. João põe a ceia antes da Páscoa (Jo 13:1; 18:28). O Item 1 já diz "Segundo Lucas". Na s1: `"Segundo Mateus, Marcos e Lucas, a última refeição de Jesus com os amigos acontece numa festa judaica: a Páscoa."`

**N9 · C · O texto diz o que "os primeiros cristãos viram" e deixa a lei de pedra parecer coisa velha.**
- **Onde:** `content/days/nova_alianca/04.yaml`, `screens` s6.
- **O problema:**
  - A ligação Shavuot–Sinai é tradição judaica (posterior, nos rabinos). Atos 2 não a faz explicitamente. Afirmar que "os primeiros cristãos viram" passa do que se sabe **[V `jewish`, `history`]**.
  - O par "lei em pedra" × "lei por dentro", sem cuidado, vira "a lei de Moisés acabou". Jr 31:33 fala da **mesma** lei, posta no coração.
- **Correção:**
  > s6: `"Repare na ligação que muitos leitores cristãos veem: no Sinai, a lei em tábuas de pedra; em Pentecostes, na mesma festa, o Espírito que escreve a lei por dentro. Para Jeremias, é a mesma lei, agora no coração (Jr 31:33). O novo nasce dentro do calendário antigo, sem jogar fora o antigo."`

**N10 · C · Atos 2:36 está bem cortado, mas o versículo de Joel serve melhor.**
- **Onde:** `content/words/nova_alianca/04.yaml`, `person.verse` e `person.text`.
- **O problema:** a redação omite com razão "a quem vocês crucificaram" (proposta 17 §5: "os judeus mataram Jesus" não entra). Mas o versículo continua dirigido "a todo o povo de Israel" num tom de acusação que o leitor da Bíblia completa de memória. At 2:17 (Joel) é o centro do discurso, casa com o deserto (Nm 11:29: "quem dera todo o povo fosse profeta") e não tem esse risco.
- **Correção:**
  > `person.verse`: `{ book: ACT, chapter: 2, verse_start: 17 }`, `"Pedro leu o profeta Joel: \"Nos últimos dias, diz Deus, derramarei o meu Espírito sobre todas as pessoas. Os seus filhos e as suas filhas vão profetizar.\""`
  > `person.text`: `"Semanas antes, com medo, ele tinha negado que conhecia Jesus. Na festa judaica de Pentecostes, ficou de pé diante da multidão e falou com coragem, lendo os profetas."`

**N11 · C · Fruto do Espírito não é meta a buscar (graça × desempenho).**
- **Onde:** `content/words/nova_alianca/04.yaml`, `why`.
- **O problema:** "são o fruto que a Bíblia manda buscar" transforma o fruto do Espírito (Gl 5:22) em tarefa de esforço. Paulo põe a obra no Espírito e opõe o fruto às "obras" (Gl 5:19). A ordem do Dia é andar pelo Espírito (5:25), e o fruto vem disso.
- **Correção:**
  > `"Por isso você deixa o Espírito guiar o jeito de viver, no dia a dia. Amor, paciência, bondade e domínio de si são fruto do Espírito (Gl 5:22-23): crescem em quem anda com ele, não por esforço para merecer."`

**N12 · C · "Quem pede recebe" sozinho soa como promessa de resultado.**
- **Onde:** `content/words/nova_alianca/05.yaml`, `commands.0` (Mt 7:7-8) e `why`.
- **O problema:** o v. 8, isolado, é o texto-prova clássico da teologia da prosperidade ("peça e receba"). No contexto (7:11), o Pai dá "coisas boas", e Lc 11:13 diz "o Espírito Santo". O Dia é sobre levar uma pergunta de fé, não um pedido material.
- **Correção:**
  > `commands.0`: `{ book: MAT, chapter: 7, verse_start: 7 }`, `"Peçam, e lhes será dado; busquem, e vocês acharão; batam, e a porta será aberta."`
  > `why`: `"Por isso você leva a sua pergunta a Deus e a quem pode ajudar, sem fingir certeza. Jesus manda pedir, buscar e bater; o que o Pai dá é bom (Mt 7:11), mesmo quando não é o que se pediu."`
  >
  > `references`: `MAT 7:7-11`.

**N13 · C · Missão de fé que pode gerar progresso (I7).**
- **Onde:** `content/missions/d05.nova_alianca_pergunta_de_fe.yaml`, `main.text` e as variantes.
- **O problema:** a Missão principal e as duas variantes giram em torno de "uma pergunta sobre fé". Se concluir uma Missão gera fato do Mapa (raiz ou Parada feita), um ato de fé passa a gerar progresso, e I7 proíbe isso. `religious_component: optional` exige que a parte de fé seja opcional, e aqui ela é toda a Missão **[V o, n]**.
- **Correção:**
  > `main.text`: `"Escolha uma pergunta que você sempre quis fazer, sobre um texto que estudou, sobre a Bíblia ou sobre fé, e leve ao Círculo ou a alguém de confiança."`
  > Variantes: `"Escreva num papel uma pergunta que você sempre quis fazer, sobre qualquer coisa que estudou, e guarde num lugar seu. Ela pode esperar a hora que você quiser."`
  >
  > As Missões d01 e d02 (ler o capítulo, ler Jo 3:16-17) são leitura de estudo e têm variante sem Bíblia: ficam como estão.

**N14 · S · Discernimento que supõe uma pergunta de fé.**
- **Onde:** `content/days/nova_alianca/05.yaml`, Item 5, `prompt`.
- **Sugestão:** `"Se você tivesse uma pergunta sobre fé que nunca fez a ninguém, o que faria com ela?"`. Não supõe nada da pessoa (I12, no espírito).

**N15 · S · "Unigênito".**
- **Onde:** `content/days/nova_alianca/02.yaml`, s5.
- **Sugestão:** "Unigênito quer dizer 'único'" está certo quanto ao grego (*monogenēs*). Católicos e evangélicos confessam "Filho unigênito" no Credo. Para que ninguém leia redução: `"Unigênito quer dizer \"único\": o Filho único."`

**N16 · S · O Guardião e o "salão da igreja".**
- **Onde:** `content/days/nova_alianca/06.yaml`, comentário de cabeçalho (anotação de Ana).
- **Sugestão:** g1 diz "salão da esquina", e o comentário diz "salão da igreja". Alinhar para "salão da associação", para que a arte e os textos futuros não ponham a igreja dentro da moldura do Guardião (I39, I44).

**N17 · S · O serpente de bronze, na leitura católica.**
- **Onde:** `content/days/nova_alianca/01.yaml`, s5.
- **Sugestão:** "Quem olha para ela vive" está fiel. Se um dia entrar uma tela sobre o sentido, Sb 16:6-7, um livro deuterocanônico, diz que quem salvava não era o objeto, mas Deus. Sinalizar como deuterocanônico. Não é para agora.

### Negócios (`negociar`)

**G1 · C · Davi contra Golias vira só técnica.**
- **Onde:** `content/words/negociar/05.yaml`, `person.text` e `why`.
- **O problema:** o texto reduz 1Sm 17 a "use o que você treinou". A perícope diz o contrário do que sobra: Davi vai "em nome do Senhor", e não confiando em armas (17:37, 45-47). Moralizar a história e tirar Deus dela é exatamente "autoajuda com versículos". O `why` também mistura "você" e "te".
- **Correção:**
  > `person.text`: `"Antes de enfrentar Golias, Davi vestiu a armadura do rei, tentou andar e tirou. Não tinha treinado com ela. Foi com o que já tinha praticado cuidando das ovelhas, a funda e cinco pedras, e disse que ia em nome do Senhor, não confiando na armadura."`
  > `why`: `"Por isso você ensaia antes e revisa depois. Davi se preparou com o que já sabia fazer e confiou em Deus, não na armadura emprestada. A pressa engana; o preparo é cuidar do trabalho que Deus lhe deu."`
  >
  > Os `commands` estão em T2. Acrescentar `{ book: 1SA, chapter: 17, verse_start: 45 }` a `references`.

**G2 · S · Jacó não é o melhor exemplo de preço justo.**
- **Onde:** `content/words/negociar/01.yaml`, `person`.
- **Sugestão:** Gn 30:29-30 está bem lido. Mas a continuação (30:37-43) é a manobra de Jacó com o rebanho, e Labão mudou o salário dele dez vezes (31:7). O leitor que for ao texto acha dois espertos. Há duas saídas:
  - acrescentar `"Labão já tinha mudado o salário dele muitas vezes (Gn 31:7)."` e manter;
  - ou trocar a pessoa por Boaz, que paga e protege a trabalhadora (Rt 2:8-16), ou por Dt 24:14-15 com uma pessoa.

  Lc 10:7 está no contexto da hospitalidade aos enviados. A aplicação a "cobrar pelo valor" é extensão razoável, mas conferir **[V `biblical_evangelical`]**.

**G3 · S · Agar como passagem do deserto.**
- **Onde:** `content/words/negociar/03.yaml`, `desert` (Gn 16:7-8).
- **Sugestão:** a pergunta do Anjo ("de onde vem e para onde vai?") cabe bem numa preparação de negociação. Mas, no Evolum, Agar é história com `sensitive_flags` (abuso de poder), e o v. 9 manda voltar à senhora que a maltratava. Recortada nos vv. 7-8, pode ficar. Marcar para `mental_health` dar uma olhada **[V r]**.

**G4 · S · Abigail sem versículo.**
- **Onde:** `content/words/negociar/03.yaml`, `person`.
- **Sugestão:** não há `person.verse`. O schema permite, mas as outras Palavras têm. Proposta: `{ book: 1SA, chapter: 25, verse_start: 32, verse_end: 33 }`, `"Davi disse a Abigail: \"Bendito seja o Senhor, que hoje mandou você ao meu encontro. Bendito seja o seu bom senso.\""`

### Conexões (`conexoes`)

**C1 · B · Pv 11:25 como "mandamento" numa Trilha de rede de contatos.**
- **Onde:** `content/words/conexoes/03.yaml`, `commands.0`.
- **O problema:** Pv 11:25 é, no Brasil, o texto-prova da "alma generosa prosperará": a base do "plante uma semente e colha", que meu parecer §4 manda blindar. Numa Trilha sobre rede de contatos, o Mestre diz, em tom de lei, "quem dá alívio aos outros também será aliviado". Isso é dar para receber, e o `why` ("não para receber de volta") contradiz o próprio versículo que acabou de citar. O leitor fica com o versículo, não com o `why`. Além disso, não é ordem (T2).
- **Correção:**
  > `commands.0`: `{ book: PRO, chapter: 3, verse_start: 27 }`, `"Não negue o bem a quem precisa, quando estiver ao seu alcance fazê-lo."`
  >
  > `commands.1` (At 20:35) fica. Tirar `PRO 11:25` de `references`.

**C2 · C · Pv 18:16 ("o presente abre caminho") fica a um passo do suborno e do "seu dom abrirá portas".**
- **Onde:** `content/words/conexoes/06.yaml`, `commands.0`.
- **O problema:** *mattan* é presente, e o provérbio descreve o que acontece, sem aprovar. Proverbios usa a mesma ideia para o suborno (17:8, 23). No púlpito brasileiro, o versículo virou "o seu dom (talento) vai abrir portas", que é uma leitura errada e de prosperidade. O `why` corrige, mas o "mandamento" continua ambíguo, e não é ordem (T2). Pv 22:29 diz o que o Dia quer: competência que leva à presença dos grandes, e casa com José diante do faraó.
- **Correção:**
  > `commands.0`: Êx 23:8 (o texto atual de `commands.1`)
  > `commands.1`: `{ book: PRO, chapter: 22, verse_start: 29 }`, `"Você já viu alguém caprichoso no seu trabalho? Ele vai servir diante de reis, e não diante de gente sem nome."`
  >
  > Tirar `PRO 18:16` de `references`; `PRO 17:23` fica se o n aceitar referência de apoio.

**C3 · C · A humildade vira tática para subir.**
- **Onde:** `content/words/conexoes/04.yaml`, `why`.
- **O problema:** "Humildade… é deixar que os outros chamem você para cima" lê Lc 14:10 como estratégia de carreira. A parábola usa o costume da mesa para ensinar a reversão de Deus (14:11). Logo depois (14:12-14), Jesus manda convidar quem não pode retribuir.
- **Correção:**
  > `"Por isso você chega num lugar novo ouvindo mais do que falando e sem disputar o primeiro lugar. Não é tática para subir: Jesus fala de quem não precisa se exaltar, porque quem dá o lugar é quem convida."`

**C4 · S · Neemias pediu depois de orar.**
- **Onde:** `content/words/conexoes/01.yaml`, `person.text`.
- **Sugestão:** Ne 2:4 diz que ele orou antes de pedir ao rei. Sem isso, a fé sai da cena. `"…Quando soube que os muros de Jerusalém estavam no chão, orou e pediu licença e ajuda ao rei, que confiava nele…"`. Acrescentar `{ book: NEH, chapter: 2, verse_start: 18 }` a `references`, porque é o `person.verse`.

**C5 · S · Conexões 05 repete Negócios 06.**
- **Onde:** `content/words/conexoes/05.yaml` (Jetro, Êx 18:5, Pv 15:22, a mesma pessoa e o mesmo deserto de `negociar/06`).
- **Sugestão:** quem faz as duas Trilhas lê a mesma Palavra duas vezes. Para mentores, Hb 13:7 é ordem:
  > `commands.0`: `{ book: HEB, chapter: 13, verse_start: 7 }`, `"Lembrem-se dos seus líderes, que lhes ensinaram a palavra de Deus; observem como viveram e imitem a sua fé."`
  >
  > Como pessoa: Eliseu, que deixa o arado e aprende com Elias (1Rs 19:19-21; 2Rs 2:2).

**C6 · S · José não ficou calado.**
- **Onde:** `content/words/conexoes/06.yaml`, `person.text`.
- **Sugestão:** "não recebeu nada em troca" é verdade no resultado, mas José pediu para ser lembrado (Gn 40:14). `"Na prisão, ajudou o copeiro do rei a entender um sonho e pediu só que se lembrassem dele. O copeiro esqueceu. Dois anos depois…"`

**C7 · S · "Gente da igreja".**
- **Onde:** `content/days/conexoes/02.yaml` (s, Item 5, Missão) e `content/treasures/mapa-da-minha-rede.yaml`.
- **Sugestão:** a igreja como laço social está certa e não é fé no jogo. Pela hospitalidade, `"da igreja ou de outro grupo"` inclui quem frequenta outra comunidade.

### Empresa (`empresa`)

**E1 · C · Lc 16:2 sai da parábola do administrador desonesto.**
- **Onde:** `content/words/empresa/04.yaml`, `commands.0`.
- **O problema:** "Preste contas da sua administração" é a fala do patrão ao administrador **injusto**, que em seguida frauda as contas (Lc 16:1-8). Não é ordem ao leitor, e quem abre a Bíblia encontra o contrário do que o Dia ensina.
- **Correção:** Pv 27:23, que já é `commands.1`, passa a `commands.0`. O novo `commands.1`:
  > `{ book: 1CO, chapter: 4, verse_start: 2 }`, `"O que se pede de quem administra é que seja fiel."`
  >
  > Tirar `LUK 16:2` de `references`.

**E2 · C · O maná ensina o contrário da reserva.**
- **Onde:** `content/words/empresa/03.yaml`, `desert`.
- **O problema:** Êx 16:4 ("recolher cada dia a porção daquele dia") é o texto contra acumular: o maná guardado apodrecia (16:20). No Dia que ensina a guardar reserva, o deserto parece dizer que guardar é falta de fé. No mesmo capítulo, Deus manda guardar no sexto dia para o sábado (16:22-23): previdência mandada no deserto.
- **Correção:**
  > `desert`: `{ reference: { book: EXO, chapter: 16, verse_start: 22, verse_end: 23 }, text: "No sexto dia, no deserto, o povo recolheu o dobro de pão. Moisés disse: amanhã é dia de descanso; guardem para amanhã o que sobrar.", adapted: true }`
  >
  > Atualizar `references`.

**E3 · C · Cl 3:23 com "não só".**
- **Onde:** `content/words/empresa/01.yaml`, `commands.0`. Ver T3: o texto canônico sem "só".

**E4 · S · Salomão como modelo de administração.**
- **Onde:** `content/words/empresa/05.yaml`, `person`.
- **Sugestão:** 1Rs 4:7 está bem lido. Mas o mesmo sistema de Salomão virou o "jugo pesado" que dividiu o reino (1Rs 12:4). Se ficar, acrescentar ao `why`: `"…ordem que serve às pessoas, e não pesa sobre elas."`. Alternativa sem esse peso: os levitas e suas tarefas no deserto (Nm 4).

**E5 · S · Abraão comprou o campo para enterrar Sara.**
- **Onde:** `content/words/empresa/02.yaml`, `person.text`.
- **Sugestão:** a compra de Gn 23 foi no luto, para sepultar Sara. Dizer isso dá verdade à cena: `"Quis comprar um campo para enterrar Sara e, mesmo de luto, fez tudo às claras…"`

**E6 · S · Num 1, Pv 27:23 e Gn 41 repetidos.**
- Num 1:1-2 está em `negociar/02` e `empresa/04`; Pv 27:23 em `negociar/02` e `empresa/04`; José em Gn 41 em `negociar/02`, `empresa/03` e `conexoes/06`. Quem faz as três Trilhas vê o mesmo herói três vezes. Variar quando escrever os Trechos seguintes.

## 5. Tensões para o fundador [F]

1. **O botão "Vou obedecer" (T5).** Recomendo "Entendi" em todas as Palavras. Se ficar, que não apareça sob as ordens de Jesus sobre salvação e sacramento.
2. **O leitor católico (T6).** Até F-13 religar `biblical_catholic`, as peças `dez_palavras/01`, `nova_alianca/03` (Lição e Palavra) e as numerações de T4 precisam de uma leitura católica antes de sair de `draft`.
3. **"Fariseu" (F-R3).** Com N1 ("mestre em Israel", Jo 3:10), a exceção do lint deixa de ser urgente no Trecho 1. Continua necessária no Trecho 3 da Nova Aliança, se ele contar a história dos fariseus sem insulto. Assino a exceção junto com `jewish` quando o texto existir.
4. **Moldura de quem fala (T1).** É decisão de produto e design: citação visível (pergaminho, com "Deus disse") ou moldura no texto. Qualquer das duas resolve. Sem uma delas, o item 26 do §11 é violado em todo Dia que cita Deus ou Jesus na primeira pessoa, inclusive em `renovar-a-mente`, fora deste escopo.

## 6. Recomendações priorizadas (impacto × custo)

1. **B, custo baixo:**
   - T1: moldura "Deus disse" e "Jesus disse" nos cinco campos;
   - B2: novas ordens da Ceia;
   - C1: trocar Pv 11:25;
   - D1: trocar Gl 5:1 por Sl 119:45 e ampliar Gl 5:13-14.
2. **C de fidelidade:**
   - N1, N9, N10, E1 e E2 (leituras fora do contexto);
   - N11, N12 e C3 (graça × desempenho, prosperidade);
   - D2 (temor × medo).
3. **C de F-20:** T2, as seis Palavras sem ordem.
4. **C de reconhecimento ecumênico:** D4, N7, N2 e T4.
5. **C estrutural com n e o:** T3 (banco de versículos) e N13 (Missão de fé e progresso).
6. **S:** quando o Revisor pedir ou na escrita dos Trechos 2 em diante.

## 7. Resumo por Trilha

| Trilha | Arquivos de fé lidos | B | C | S | Pontos principais |
|---|---|---|---|---|---|
| `dez_palavras` | 3 Palavras, 3 Lições (Dia 1 bíblico; 2 e 3 sem versículo), 3 Missões | 2 (T1 em 01; D1) | 3 (D2, D3, D4) | 3 (D5, D6, D7) | Graça antes da lei exemplar; Gl 5:1 × Avot; contagem só evangélica |
| `alianca` | 3 Palavras, 3 Lições, 3 Missões | 1 (T1 em 03) | 2 (A1, A3) + deserto sem moldura em 01, 02, 03 | 3 (A2, A4, A5) | Fiel e sem barganha; *berit* estreita demais; Jr 34 sem verbo e com tom de ameaça |
| `nova_alianca` | 6 Palavras, 6 Lições, 6 Missões, Tesouro `ata-em-cinco-linhas` | 2 (T1 em 01 e 03; B2) | 11 (N1–N7, N9–N13) | 5 (N8, N14–N17) | Antissupersessionista e ecumênica na Lição; Palavra com Ceia sem cuidado, convite implícito, fruto como esforço, Amaleque antes do Guardião |
| `negociar` | 6 Palavras, Tesouro `ficha-de-preparo-de-reuniao` | 0 | 3 (G1; T2 em 04, 05, 06) | 3 (G2, G3, G4) | Davi sem Deus; provérbios no lugar de ordens |
| `conexoes` | 6 Palavras, Tesouro `mapa-da-minha-rede` | 1 (C1) | 3 (C2, C3; T2 em 01) + deserto sem moldura em 01 e 06 | 4 (C4–C7) | Pv 11:25 é prosperidade; humildade como tática; Pv 18:16 ambíguo |
| `empresa` | 6 Palavras, Tesouro `painel-do-dono` | 0 | 4 (E1, E2, E3; T2 em 06) | 3 (E4, E5, E6) | Lc 16:2 da parábola errada; o maná contra a reserva; bom tom contra a prosperidade |
| **Transversais** | — | T1 | T2–T6 | — | Mestre como voz de Deus; banco de versículos; numeração; botão; Revisor católico |

Nota sobre os quatro Tesouros: nenhum tem versículo nem fé, como I44 pede. Nada a corrigir na minha área.
