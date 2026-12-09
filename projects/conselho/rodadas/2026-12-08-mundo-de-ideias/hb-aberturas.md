# Parecer HB — A Abertura como porta da tarefa

> **Conselho Evolum · Rodada 2026-12-08 (mundo de ideias e Aberturas) · Etapa 1**
> **Papel:** conselheiro HB, ancião e biblista (guru bíblico). Ensinar o povo simples sem enganá-lo.
> **Data:** 08/12/2026.
> **Pergunta respondida:** qual é o formato exato da Abertura (1 tela, fonte nomeada, ponte para a vida, pergunta) que abre cada tarefa; que regras impedem que a Escritura vire enfeite da conta; quais Aberturas candidatas servem aos mundos Renovar a Mente, Raciocínio, Perguntar, Conviver e Antes de clicar; quando a Abertura deve ser uma história de "Gente que voltou" e quando um provérbio.
> **Fontes lidas:** `00-pergunta-e-decisoes.md` desta rodada (inteiro); skill `evolum-herois-da-fe` (SKILL.md) e as referências `guardrails.md` (§3, §5, §6, §8), `formato-licao.md` (§4 e "O que mudou depois do hb"), `curriculo.md` (§1, §2); `evolum-conselho/references/convencoes.md`; `projects/conselho/hb-escola-herois-da-fe.md` (§0, §1, §9; o resto pelas referências da skill); `n-especificacao-implementacao.md` por `grep -n`: glossário (Camada de fé, Texto recontado, Versículo-chave, Guia, Mapa, Jardim), I6, I7, I15, I24, I29, I32, I34, I42, I43, RN-53, RN-89, RN-121, RN-130, RN-142, §9.1 a §9.5, RF-17.
> **Não estavam no contêiner e não foram lidos:** `hb1-patriarcas.md`, `hb2-reis-sabedoria.md`, `hb3-profetas.md`, `hb4-novo-testamento.md`, `references/personagens.md` e `references/gerar-microlicao.md`. Onde eu me apoiaria neles, uso a síntese `hb-escola-herois-da-fe.md`. Também não vi o protótipo do Claude Design; trabalho com a descrição dele no briefing.
> **Convenções:** [H] hipótese a validar · [V] conferir na fonte ou com especialista antes de uso público · [F] decisão do fundador · [D2] nasce de recomendação do teólogo cristão. Numeração das Bíblias em português (Almeida/ARA); a hebraica aparece quando é diferente. **Nenhuma referência deste parecer é texto para a tela.** Toda frase que for ao app é Texto recontado escrito pelo editor e assinado pelo revisor (RN-53, I15). Onde ponho palavras entre aspas, é para o revisor reconhecer o versículo, não para copiar.

---

## 0. Veredito

1. **A vontade do fundador tem raiz boa e cabe no que já decidimos.** "Primeiro algo que transforma, depois o aprendizado" é a ordem **graça antes da prática** que o D2 pediu e que o formato da História já segue (hb §4, regra 1) **[D2]**. A Abertura não precisa de mudança de constituição para existir. Precisa de forma estreita.
2. **A Abertura é porta, não sala.** Uma tela, cerca de 40 segundos em voz alta, pulável com um toque, sem nota, sem registro no servidor, sem personagem do jogo nela. Se crescer, vira uma segunda História e quebra o "um Bloco opcional por Dia" (m X3).
3. **Uma fonte por Dia.** Quando o Dia já tem História ou Prática de fé, a Abertura sai **do mesmo texto**: é o gancho e a História é a casa. Quando o Dia não tem Bloco de fé, a Abertura é um provérbio ou um dito dos sábios. Assim, a pessoa nunca recebe dois textos sagrados disputando a mesma manhã, e a regra X3 continua de pé (§2).
4. **Cabala fora das Aberturas.** Sigo o d1 e o I6. Torá, Profetas, Escritos, Novo Testamento, Mishná e Talmud podem abrir uma tarefa. Os dois últimos só com o Revisor judeu e o seu Veto. A Cabala continua no Mapa das Sefirot. Mudar o I6 para caber o pedido é **[F]**, e eu recomendo não mudar (§4).
5. **O maior risco não é heresia, é enfeite.** O mau uso mais provável é escolher o versículo pela palavra ("contar", "pedra", "número") e não pelo assunto. Proponho seis regras e um teste de troca que o editor e o revisor aplicam em cada Abertura (§3).
6. **Dos cinco exemplos do protótipo, quatro servem com ajuste e um muda de lugar.** Pirkei Avot 4:1 (Ben Zoma) é a regra fundamental do projeto e fica melhor abrindo o céu de ideias inteiro do que só o mundo Perguntar (§6).

---

## 1. O formato exato da Abertura

### 1.1 Campos

| Campo | O que é | Tamanho | Obrigatório |
|---|---|---|---|
| `kind` | `fonte` (texto bíblico ou rabínico, Camada de fé) ou `historia_para_comecar` (texto secular, sem fonte religiosa) | — | sim |
| `tradition` | `biblia_at`, `biblia_nt` ou `rabinica` (Mishná, Talmud). **Não existe** `cabala` | — | se `fonte` |
| `reference` | Referência estruturada e visível ("Provérbios 22:3"; "Pirkei Avot 1:12"). Duas numerações quando diferem (ex.: Sl 42:5, heb. 42:6) | 1 linha | se `fonte` |
| `context_line` | Quem fala, a quem, em que situação. É o "contexto antes de aplicação" (guardrails §5.1) em uma frase | até 20 palavras | sim |
| `retelling` | Texto recontado do trecho, em linguagem simples (RN-53). Se houver frase destacada, ela leva "(adaptado)" | até 35 palavras | sim |
| `bridge` | Ponte para a vida: uma frase concreta que liga o texto ao assunto da tarefa, sem promessa | até 25 palavras | sim |
| `question` | Uma pergunta aberta, sem resposta certa | até 15 palavras | sim |
| `audio` | Leitura em voz humana, gravada; nunca voz sintética improvisada no aparelho | até 45 s | sim |
| `signatures` | EVG para bíblica; JUD com Veto para rabínica; LS sempre; educador cristão de crianças para Perfil de menor (FJ-08) | — | sim |
| `world` / `day` | Onde a Abertura entra | — | sim |

Total na tela: **até 90 palavras**, sem rolagem na letra padrão (com letra grande pode rolar). Dois botões de mesmo peso: **"Continuar"** e **"Pular"**. Abaixo da referência, o botão "Ler na sua Bíblia" de RN-53 (só mostra a referência em letra grande), quando a fonte for bíblica.

### 1.2 Ordem na tela

```
[Provérbios 22:3]                                 ← referência, sempre no topo
Um sábio de Israel escreveu para ensinar          ← context_line
os jovens a viver com juízo.
O prudente vê o perigo e se protege.              ← retelling (adaptado)
Quem não presta atenção segue em frente e paga o preço.
Golpe não pega só gente distraída: pega quem      ← bridge
está com pressa. Parar um minuto já é proteção.
O que costuma te deixar com pressa no celular?    ← question
[ Continuar ]   [ Pular ]                         ← mesmo tamanho
```
(O texto acima é ilustração de forma. Não é redação aprovada; o recontado é do editor e do EVG.)

### 1.3 Tom

- **Voz do "vizinho sábio"**, a mesma do narrador de Renovar a Mente: sóbria, calma, sem ponto de exclamação, sem "você precisa", sem "Deus quer que você".
- **Conta, não prega.** A Abertura mostra o texto e faz uma pergunta. A conclusão é da pessoa.
- **Sem personagem.** Nenhum Guia (Pitágoras, Sócrates) nem o Protagonista aparece na tela da Abertura de fonte (I43: Guia fora da Camada de fé; RN-142 item 4: a luz encontra a Escritura "sem o personagem em cena"). Pitágoras apresentando um versículo seria, além disso, misturar o culto pitagórico do número com a Escritura.
- **Fonte judaica fala por si.** Uma Abertura rabínica não recebe comentário cristão na mesma tela nem no mesmo Dia (I29, RN-89).

### 1.4 O que a Abertura nunca é

- Não é Item, não entra em Revisão espaçada, não tem pergunta de compreensão, não conta para nada (I7).
- Não é Descoberta, Tesouro nem coleção. **Nada de "versículos colecionados" no mundo de ideias.** Juntar provérbios como figurinhas é medir a fé por outro nome.
- A resposta à pergunta não é salva. Não existe nem caixa de texto. A pergunta é para pensar, não para responder ao app (LGPD, e o regime local da fé, I11).
- Não há "pulou a Abertura" em lugar nenhum: nem no aparelho, nem no servidor, nem no painel do Facilitador.
- Não aparece na tela de ajuda, de crise, no check-in nem no Protocolo P.
- **Não é escrita por IA**, nem rascunhada por IA para ir à tela (I15). O mapa da §5 é lista de referências para o editor.

### 1.5 Para Perfil de menor

- **Sem as duas chaves de RN-130**, a Abertura do menor é sempre `historia_para_comecar`: um fato, uma cena ou uma pergunta sobre o mundo, sem fonte religiosa.
- **Regra que proponho como Nível 0:** a `historia_para_comecar` **não pode ser o mesmo texto bíblico com a referência apagada**. Tirar o nome da fonte e deixar o conteúdo seria levar fé ao menor pela porta dos fundos, contra a escolha do Responsável. Se a história secular nascer de um texto bíblico, ela não é secular. Teste simples: o revisor lê a `historia_para_comecar` e pergunta "um pai sem religião reconheceria aqui uma lição de catequese?" Se sim, ela volta.
- **Com as duas chaves**, a Abertura de fonte para menor só existe depois de conteúdo assinado por educador cristão de crianças (FJ-08) e, se for rabínica, pelo Revisor judeu. Até lá, `child_faith_enabled` é falso e não há Abertura de fonte para menor **[D2]**.

---

## 2. Onde a Abertura entra no Dia (e como não quebrar m X3)

O Dia hoje é Núcleo + Missão + **no máximo um Bloco opcional** (m X3, n §9.1 regra 1). Se a Abertura de fonte for um segundo Bloco, o Dia com História passa a ter dois textos sagrados. Isso pesa para quem lê com dificuldade e divide a atenção.

**Proposta: uma fonte por Dia.**

| O Dia tem… | A Abertura é… | Exemplo |
|---|---|---|
| História ("Gente que voltou") | O **gancho** da mesma História: um momento dela, sem a queda, terminando numa pergunta. A História, depois da Lição, completa | Dia 3: Agar no deserto, antes de "Para que servem as emoções" |
| Prática de fé | Uma linha do mesmo texto da Prática | Dia 6: Sl 46:10, antes de "Pensamento não é fato" |
| Nenhum Bloco de fé | Um provérbio ou um dito dos sábios | Mundos Perguntar, Conviver, Antes de clicar |

Assim a Abertura e o Bloco são **uma unidade de fé** com duas telas em lugares diferentes do Dia. Se f, m e n preferirem contar a Abertura como Bloco à parte, o "um por Dia" precisa ser reescrito por eles. Eu não reescrevo uma decisão de nível 3 a partir de um parecer de nível 5 (convenções §3).

**Regras de posição:**
- A Abertura vem **antes** do Núcleo e **depois** do check-in, nos Dias de `ethos` que o têm. O check-in é cuidado; a Abertura não passa na frente do cuidado.
- **Dia com bandeira sensível (`sensitive_flags`):** a Abertura não toca a parte sensível. Agar tem `abuso_poder`. A Abertura dela fala só do encontro no deserto (Gn 16:7-8) e deixa a opressão de Sara e o aviso para a História, onde o sistema gera o bloco de proteção (I23). Se não houver momento do texto longe da parte sensível, a Abertura daquele Dia é `historia_para_comecar`.
- **Dia de Guardião:** a Abertura nunca usa linguagem de batalha ("seu gigante vai cair", "tome posse"). É vocabulário de prosperidade (guardrails §5.3), e no jogo soaria como "Deus te ajuda a vencer a prova".
- **Dia de pausa (Dia 7):** a Abertura existe, porque o descanso é exatamente o tipo de coisa que o texto transforma (Dt 5:15). Mas é a mais curta de todas.

---

## 3. Regras para a Escritura não virar enfeite da conta

O enfeite acontece quando o texto está ali para dar ar de importância a uma coisa que ele não toca. O povo simples percebe isso rápido, e quem percebe passa a desconfiar do resto. Seis regras:

**R1. Assunto, não palavra.** O texto é escolhido porque fala da **mesma coisa humana** que a tarefa trata (medida honesta, pressa, escuta, conflito), nunca porque tem a mesma palavra ("contar", "número", "pedra", "dobro").
- Proibido: Sl 90:12 ("ensina-nos a contar os nossos dias") antes de cálculo. O salmo fala da brevidade da vida, não de aritmética. Pode abrir uma tarefa sobre tempo e descanso.
- Proibido: 1 Sm 17:40 (as cinco pedras lisas de Davi) antes da Trilha "Pedrinhas". Liga a conta à luta contra um gigante e puxa linguagem de conquista.

**R2. O teste da troca.** O revisor tapa a referência e pergunta: "se eu pusesse outro versículo bonito aqui, a Abertura perderia alguma coisa?" Se não perderia, é enfeite. A Abertura volta para o editor.

**R3. A Escritura não prova a conta, e a conta não prova a Escritura.** Nenhuma Abertura diz que "a Bíblia já ensinava matemática", que "Deus é o grande matemático" ou que o raciocínio confirma a fé. A ponte vai do texto para a **atitude** (cuidado, honestidade, paciência, coragem de perguntar), e a Lição ensina a técnica. Ciência e tradição ficam separadas (convenções §1).

**R4. Contexto em uma linha, sempre.** A `context_line` é obrigatória e precisa ser verdadeira. Lc 14:28 (calcular o custo da torre) é Jesus falando do custo de segui-lo. Pode abrir a tarefa de orçamento, mas a linha de contexto diz isso, e a ponte trata o texto como **imagem** que Jesus usou, não como regra de finanças.

**R5. Sem promessa, sem culpa.** Vale a lista de guardrails §5.1. Em Abertura, a lista cresce: nenhum texto que no Brasil é lido como promessa de ganho (Pv 21:5, "os planos do diligente tendem à abundância", fica fora; Ml 3:10 fica fora). Nenhuma Abertura antes de golpe pode fazer a vítima se sentir boba. "O simples" de Provérbios é o inexperiente, não o burro, e a ponte tem de dizer que golpe pega gente esperta também.

**R6. Não espiritualizar a técnica.** 2 Co 10:5 ("levando cativo todo pensamento") **não** abre "Pensamento não é fato". O contexto é a autoridade apostólica de Paulo, e a ligação insinua que a técnica da terapia cognitiva é guerra espiritual, ou que ansiedade é falta de fé (I24). 1 Jo 4:1 ("provai os espíritos") também não abre "Antes de clicar": fala de falsos profetas, e a ponte faria do golpista um demônio.

**Checklist do revisor (EVG ou JUD), sim/não:**
1. O texto trata, no contexto dele, do mesmo assunto da tarefa? (R1)
2. Passa no teste da troca? (R2)
3. A ponte fala de atitude, não da técnica? (R3)
4. A linha de contexto é verdadeira e cabe numa frase? (R4)
5. Nenhuma promessa, nenhuma culpa, nenhuma vergonha? (R5)
6. Nenhum Guia, Protagonista, contagem ou prêmio na tela? (§1.3, §1.4)
7. Fonte rabínica: nada cristão na mesma tela nem no mesmo Dia? (I29)
8. Perfil de menor: as duas chaves estão ligadas? A versão secular não é o mesmo texto sem nome? (§1.5)

---

## 4. Sobre "Torá, Bíblia, Talmud, Cabalá"

O fundador pediu as quatro. Minha posição, por fonte:

| Fonte | Pode abrir uma tarefa? | Condição |
|---|---|---|
| Torá, Profetas, Escritos (Tanakh / AT) | Sim | Texto recontado + referência (RN-53); EVG assina. A leitura judaica do texto vem antes de qualquer leitura cristã, e esta fica fora da Abertura (hb §4, "Para onde isso aponta") |
| Novo Testamento | Sim | EVG assina; nunca no mesmo Dia de uma Abertura rabínica |
| Mishná (Pirkei Avot) e Talmud | Sim, com cuidado | Revisor judeu com Veto (F-13). Citação **inteira no sentido**: não se corta a parte religiosa para deixar só a moral. Ex.: Avot 1:12 termina em "aproximando-as da Torá"; cortar isso é falar pela tradição judaica em vez de deixá-la falar (I29). Sem Revisor judeu nomeado, não há Abertura rabínica no app |
| Cabala (Zohar e literatura cabalística) | **Não** | I6 diz que as Sefirot só aparecem no Mapa das Sefirot e nos Blocos da tradição judaica sob Veto. Uma Abertura cabalística em cada tarefa poria a Cabala no caminho de todo mundo, o que d1 recusou. Além disso, frases atribuídas ao Zohar circulam muito na internet sem fonte, e o risco de citação falsa é alto. Abrir essa porta exige mudar I6 e F-03: **[F]**. Recomendo não abrir |

Nota do biblista: o fundador disse "a ideia é judaico-cristã". A forma mais fiel de honrar isso nas Aberturas é deixar a Torá e os sábios falarem com a própria voz, ao lado dos textos cristãos, em Dias diferentes. Fundir tudo num só "ensinamento ancestral" seria o contrário do que a constituição chama de judaico-cristão (n §1: "não quer dizer fusão").

---

## 5. Mapa de Aberturas candidatas por mundo

**Como ler.** Todas as referências abaixo são de conhecimento seguro meu quanto ao conteúdo. As marcadas **[V]** têm numeração que varia entre edições, redação que precisa ser conferida na tradução, ou um ponto de sensibilidade. **Todas** passam pelo revisor antes do uso público. A coluna "Tipo" diz se é **H** (história de herói), **P** (provérbio ou dito curto) ou **S** (dito dos sábios, rabínico).

### 5.1 Renovar a Mente (adulto · "Como eu penso")

A Trilha já tem um Bloco de fé por Dia (n §9.2). Pela regra "uma fonte por Dia", a Abertura sai do mesmo texto. Onde o texto do Bloco serve mal à tarefa, aponto a alternativa e quem decide.

| Dia · tarefa | Abertura (mesma fonte do Bloco) | Tipo | Alternativa, se o editorial trocar | Observação |
|---|---|---|---|---|
| **Primeira entrada no mundo** | **Rm 12:2 lida com 12:1** (renovação da mente como resposta à misericórdia) | P | — | É o nome da Trilha. Já está no Contexto do Dia 1 (n §9.1 regra 6); vira a Abertura do mundo, uma vez só. Nunca 12:2 sem 12:1 **[D2]** |
| 1 · Contas de cabeça | Abraão, Gn 12:1-4: sair sem ver o caminho inteiro | H | Pv 11:1 ou Lv 19:35-36 (medida justa) | Ponte: "a conta que você evita também é um caminho que não se vê inteiro". Se a Abertura do mundo (Rm 12) já ocupou a primeira tela, a de Abraão fica para a História |
| 2 · Para onde vai meu dinheiro | José, Gn 41:35-36: guardar nos anos bons | H | Pv 27:23 ("conhece o estado das tuas ovelhas") **[V redação]** | Com `promise_disclaimer` na História. Na Abertura, só o conselho de José, não o desfecho. Lc 14:28 é possível só com R4 |
| 3 · Para que servem as emoções | Agar, Gn 16:7-8: "de onde vens e para onde vais?" | H | — | Só o encontro no deserto. A parte de `abuso_poder` fica na História (§2). Pergunta: "se alguém te perguntasse isso hoje, o que você diria?" |
| 4 · Golpes de Pix e do falso parente | Amós, Am 8:4-6 (balança enganosa) | H/P | **Gn 27:21-23**: Isaque, cego, apalpa e diz que a voz é de Jacó e as mãos são de Esaú, e mesmo assim não confere **[V]** | Ver nota abaixo. Pv 22:3 também serve |
| 6 · Pensamento não é fato | Sl 46:10 ("aquietai-vos"), da Prática do Dia | P | Sl 42:5 (heb. 42:6): o salmista pergunta à própria alma por que está abatida **[V numeração]** | Sl 46:10, no contexto, é Deus fazendo cessar a guerra; a ponte é "parar antes de reagir", não técnica. Sl 42:5 é melhor para a tarefa: alguém que questiona o próprio pensamento sem negar a dor. Escolha do EVG (E-20) |
| 7 · Descanso possível | Dt 5:15: "lembra que foste escravo no Egito" | P | Mc 2:27 | O sábado de Deuteronômio é lembrança de liberdade: quem foi escravo não escraviza (nem a si). Abertura mais curta de todas |
| 8 · Porcentagem; preço por quilo (Guardião) | Isaque, Gn 26:22 (Reobote, "agora há lugar") | H | **Pv 20:10** (dois pesos e duas medidas) ou **Am 8:5** (efa diminuído, siclo aumentado) | Ver nota abaixo |

**Nota sobre os Dias 4 e 8 (para E-01, decisão do editorial, não do fundador).** Amós 8:5 é, literalmente, o comerciante que diminui a medida e aumenta o preço: é a tarefa do **Dia 8** (preço por quilo), não a do Dia 4 (golpe de Pix). E o Dia 4 tem na própria Escritura uma cena de golpe de "falso parente": Gn 27, em que a voz não bate com as mãos e o pai não confere. Proposta: **Amós vai para o Dia 8; o Dia 4 abre com Gn 27:21-23**, e a História do Dia 4 vira a de Jacó lida pelo lado de Isaque, ou fica sem História e a Abertura é Pv 22:3. O próprio n §9.4 já nota que Amós "cabe mal na coleção Gente que voltou". Cuidado em Gn 27: o enganador é Jacó, o herói da volta (Dia 4 do hb). A Abertura não pode transformar Jacó em vilão definitivo, porque a História dele é de volta (Gn 32–33). Isaque vira o centro: o cego que tinha o sinal e não conferiu. **[V]** com EVG e JUD.

### 5.2 Raciocínio (crianças e jovens, com Pitágoras · "Como eu penso")

Perfil de menor: **sem as duas chaves, nenhuma destas entra**, e a Abertura é `historia_para_comecar` (§1.5). Com as chaves, só depois do educador cristão de crianças. O Guia não apresenta a Abertura (§1.3). A Trilha `raciocinio-caminhos` também é vista por adulto: para ele, a Abertura de fonte vale como em qualquer Trilha.

| Tarefa | Abertura candidata | Tipo | Observação |
|---|---|---|---|
| Contar, números figurados ("Pedrinhas que contam") | **Gn 15:5**: Deus leva Abrão para fora e diz "conta as estrelas, se é que podes" | H | Ponte: "há coisas que não dá para contar; hoje vamos contar as que dá". Contexto: promessa de descendência a Abrão. Não aplicar a promessa à criança (guardrails §5.1) |
| Padrões e regras ("A regra que cresce") | **Sl 147:4** (Deus conta as estrelas e as chama pelo nome) ou **Is 40:26** **[V redação]** | P | Ponte: o mundo tem ordem que dá para observar. Sem "Deus é matemático" (R3) |
| Dobro, metade, guardar | **Pv 6:6-8** (a formiga junta no verão) | P | Funciona bem com criança e não promete nada. Fica melhor no Dia de dobrar e de reserva |
| Repartir igual ("Partes iguais") | **Êx 16:16-18** (o maná: quem colheu muito não teve sobra, quem colheu pouco não teve falta) **[V]** | H | Bonito e exato no assunto. Cuidado: é milagre de provisão; a ponte é repartir, não "Deus vai prover" (`promise_disclaimer` se o editor quiser mais do que uma linha) |
| Voltar pelo caminho (raciocínio inverso) | **Js 4:6-7** (as doze pedras: "quando vossos filhos perguntarem, que significam estas pedras?") | H | Pedras que servem para **lembrar o caminho** de volta. Aqui "pedra" é o assunto (memória), não enfeite. Serve também em Perguntar |
| Guardião-enigma | Nenhuma Abertura de fonte | — | No dia do enigma a criança chega querendo jogar. Uma `historia_para_comecar` curta basta. Evita ligar fé a "passar no teste" |
| **Nunca** | 1 Sm 17:40 (pedras de Davi); Sl 90:12 ("contar os dias") | — | R1 |

### 5.3 Perguntar (10 a 17 anos, com Sócrates · "Quem eu me torno")

| Tarefa | Abertura candidata | Tipo | Observação |
|---|---|---|---|
| Por que perguntar | **Pirkei Avot 2:5** (2:6 em algumas edições): "o envergonhado não aprende" **[V numeração, JUD]** | S | O melhor texto que conheço para a tarefa. Hillel. Dito inteiro no sentido |
| A criança que pergunta | **Dt 6:20** ("quando teu filho te perguntar…") ou **Êx 12:26** | P | A Torá conta com a pergunta da criança e manda responder. Ótimo para 10-12 |
| Perguntar a quem sabe mais | **1 Rs 10:1**: a rainha de Sabá vem provar Salomão com perguntas difíceis | H | Mulher protagonista, viaja para perguntar. Bom contrapeso ao Guia masculino |
| Ouvir antes de responder | **Pv 18:13** (responder antes de ouvir é tolice) | P | Curto e exato |
| Os dois lados | **Pv 18:17** (o primeiro a falar parece ter razão até o outro chegar e examinar) | P | Serve também em Antes de clicar |
| Jesus pergunta no Templo | **Lc 2:46-47** (aos 12 anos, ouvindo e perguntando aos mestres) | H | Bom para jovem de 13. Nunca no mesmo Dia de uma Abertura de Avot (I29). Sem leitura de "os mestres não sabiam": eles se admiram, e o texto não os põe como vilões (guardrails §5.5) |
| Aprender de todos | **Taanit 7a** (aprendi muito com meus mestres, mais com meus colegas e mais que todos com meus alunos) **[V, JUD]** | S | Bom para o fim da Trilha |
| Guardião-afirmação ("Coragem é nunca ter medo") | **Js 1:9** ("sê forte e corajoso; não temas") lido no contexto | H | Mostra que coragem no texto **inclui** medo: Deus manda não temer justamente porque Josué tem medo. Mas Js 1:9 está na lista do que nunca vira promessa pessoal (guardrails §5.1); se o EVG achar o risco alto, usar Gideão (Jz 6:11, 27: obedece "de noite, porque temia") |

**Sobre Avot 4:1 (Ben Zoma: "quem é sábio? quem aprende de todo homem").** É a regra fundamental do fundador. Sugiro que ela seja a **Abertura do céu de ideias inteiro**, a primeira vez que a pessoa vê o Mapa, e não a de um mundo só. Com Revisor judeu. Se o fundador quiser, a mesma tela pode mostrar, em outro dia, Pv 1:5, sem fundir os dois (I29).

### 5.4 Conviver (· "Quem eu me torno")

| Tarefa | Abertura candidata | Tipo | Observação |
|---|---|---|---|
| Buscar a paz | **Pirkei Avot 1:12** (Hillel: ser dos discípulos de Aarão, amar a paz e buscá-la, amar as pessoas e aproximá-las da Torá) **[JUD]** | S | Inteiro no sentido, incluindo a Torá (§4) |
| A regra de ouro | **Shabat 31a** (Hillel ao estrangeiro: o que é odioso para ti não faças ao teu próximo; o resto é comentário, vai e estuda) **[JUD]** | S/H | É uma história curta, com personagem e pergunta: ótima Abertura. A localização está entre as que conferi no hb §8 |
| Amar o próximo | **Lv 19:18** | P | A Torá antes do Evangelho. Se o Dia usar Mt 22:39, que seja outro Dia |
| Brigar menos | **Gn 13:8-9**: Abraão propõe a Ló que se separem sem briga ("se fores para a esquerda, irei para a direita") | H | Herói em atitude de paz. Mostra que separar-se pode ser a forma de manter a paz |
| Cavar outro poço | **Gn 26:17-22** (Isaque) | H | Já é a História do Dia 8 de Renovar a Mente. Num mundo de Conviver, serve à tarefa "quando não brigar" |
| Resposta branda | **Pv 15:1** | P | Curto e exato. Bom para criança |
| Dois são melhores | **Ec 4:9-10** (se um cair, o outro o levanta) | P | Bom para criança |
| Ouvir mais, falar menos | **Tg 1:19** | P | Novo Testamento, prático |
| Discordar com respeito | **Pirkei Avot 5:17** (a controvérsia "em nome do Céu", Hillel e Shammai) **[V numeração: 5:17 ou 5:20; JUD]** | S | Para jovem e adulto |
| Não julgar | **Pirkei Avot 2:4** ("não julgues o teu próximo até chegares ao lugar dele") **[V numeração: 2:4 ou 2:5; JUD]** | S | |
| **Cuidado** | **Rm 12:18** ("se possível, quanto depender de vós, tende paz com todos") | P | Útil, mas só com o "se possível" na tela e a cláusula de segurança: paz não obriga a ficar perto de quem fere (guardrails §5.4). Jacó e Esaú (Gn 33) e José e os irmãos ficam **fora** das Aberturas de Conviver: são perdão, e perdão está fora do MVP (n §9.1 regra 10) |

### 5.5 Antes de clicar (· "Como eu penso")

| Tarefa | Abertura candidata | Tipo | Observação |
|---|---|---|---|
| Parar antes de agir | **Pv 22:3** (= Pv 27:12): o prudente vê o mal e se esconde | P | Exemplo do protótipo. Serve bem |
| Não acreditar em tudo | **Pv 14:15**: o simples crê em toda palavra; o prudente olha os próprios passos | P | Exemplo do protótipo. Serve **com** a ponte anti-vergonha (R5) |
| O golpe dos pães mofados | **Js 9:3-15**: os gibeonitas fingem vir de longe, com roupa gasta e pão seco; Josué e os líderes "provaram das provisões" e não consultaram o Senhor (9:14) | H | A história de golpe mais completa da Escritura. Herói enganado, sem culpa exagerada, e que depois cumpre a palavra dada (9:19-20). Ponte: o golpe usa **prova falsa**; conferir por outro caminho |
| A voz não bate com a mão | **Gn 27:21-23** (Isaque) **[V]** | H | Ver nota de 5.1. Para o falso parente: o sinal estava ali |
| Ouvir o outro lado | **Pv 18:17** | P | Para notícia falsa |
| Conferir a fonte | **At 17:11**: os de Bereia examinavam todo dia se as coisas eram assim | H/P | Mostra que conferir não é falta de fé; é virtude elogiada |
| Pressa | **Pv 19:2** ("não é bom proceder sem refletir; quem se apressa erra") **[V redação]** | P | |
| Prudência e simplicidade | **Mt 10:16** (prudentes como serpentes, simples como pombas) | P | Contexto: envio dos discípulos em meio a perseguição. A ponte fala de não ser ingênuo nem malicioso; não diz que "o mundo é dos lobos" |
| **Nunca** | 1 Jo 4:1; Pv 21:5; qualquer "Deus te livra de golpe" | — | R5, R6 |

---

## 6. Revisão dos cinco exemplos do protótipo

| Exemplo | Veredito | Ajuste |
|---|---|---|
| Lv 19:35-36 antes do troco | **Serve** | A lei fala a quem mede e vende. A ponte não pode fazer o comprador desconfiar de todo vendedor: "a conta certa protege os dois lados". O versículo 36 termina com "eu sou o Senhor, que vos tirei do Egito": a medida justa vem da libertação. Vale manter isso no recontado. Pela regra "uma fonte por Dia", cabe no Dia 1 só se a História de Abraão sair; senão, vai para o Dia 8 ou para o mundo de Raciocínio adulto |
| Pv 14:15 antes de golpes | **Serve com ajuste** | Ponte anti-vergonha obrigatória (R5). Gn 27 ou Js 9 contam melhor (§5.5) |
| Pirkei Avot 4:1 antes de Perguntar | **Muda de lugar** | Abertura do céu de ideias inteiro (§5.3). Para Perguntar, Avot 2:5 é mais exato |
| Pirkei Avot 1:12 antes de Conviver | **Serve** | Recontar sem cortar "aproximando-as da Torá" (§4). JUD com Veto |
| Pv 22:3 antes de Antes de clicar | **Serve** | — |
| Menor sem fé: "uma história para começar" | **Serve** | Com a regra Nível 0 de §1.5: não pode ser o mesmo texto sem o nome da fonte |

Além disso: o briefing diz que o protótipo marca o recontado como rascunho. Correto. Nenhuma dessas cinco telas pode ir a uma pessoa real antes da assinatura do EVG (bíblicas) ou do JUD (Avot) e de LS.

---

## 7. Quando a Abertura é uma história de herói e quando é um provérbio

| Use **história de herói** ("Gente que voltou" ou outra personagem) quando… | Use **provérbio ou dito curto** quando… |
|---|---|
| A tarefa pergunta **quem eu sou** ou **quem eu me torno**: medo, escolha, erro, volta, convivência | A tarefa ensina **como eu penso**: medir, conferir, esperar, perguntar, calcular |
| O Dia já tem a História: a Abertura é o gancho dela (§2) | O Dia não tem Bloco de fé |
| Existe um momento do texto que é uma **cena** (lugar, pessoa, gesto) e que se conta em 35 palavras | O texto já é uma frase pronta: Provérbios, Eclesiastes, Pirkei Avot |
| O público é adulto ou jovem | O público é criança de 6 a 9 (frase curta lê melhor que cena), sempre com as duas chaves |
| | É dia de Guardião, de pausa ou com bandeira sensível: quanto mais forte o dia, mais leve a porta |

Regras para a Abertura de herói:
1. **Nunca contar só a queda.** Uma tela não cabe queda e volta. Abrir o Dia com "Pedro negou três vezes" e deixar a volta para depois da conta é deixar a pessoa com culpa durante a Lição. A Abertura conta o **encontro** ou a **virada** (Agar ouvida, Isaque cavando outro poço, Josué percebendo o golpe), e a queda fica para a História, onde há espaço para a volta.
2. **"Gente que voltou" só quando o texto narra a volta.** Abraão, Amós, Isaque e a rainha de Sabá abrem bem, mas não são histórias de volta. A Abertura não usa o rótulo da coleção para eles. Quando o texto não narra a volta (Salomão, Gideão, Jonas), a Abertura não insinua que houve (curriculo §1.2).
3. **Sem mudar a história para caber na tarefa.** Se o editor precisar torcer o texto para ligar à conta, troca de texto (R2).

---

## 8. Riscos e contradições que vejo

1. **A Abertura pode virar sermão de 2 minutos.** O limite de 90 palavras e 45 segundos precisa estar no schema, não só no guia de estilo. Proponho lint: `retelling` ≤ 35 palavras, `bridge` ≤ 25, `question` ≤ 15, total ≤ 90 **[H: os números são meus; LS decide]**.
2. **"Antes de tudo" pode virar "condição de tudo".** Se a Abertura não tiver "Pular" do mesmo tamanho de "Continuar", a pessoa sem fé sente que a escola é para outros, e isso fere I32 e o propósito de hospitalidade. A visibilidade é F-05; o peso é escolha da pessoa.
3. **Volume de revisão.** Uma Abertura por tarefa, em cinco mundos, quase dobra o trabalho do EVG e cria trabalho novo para o JUD, que ainda não tem nome (F-10). Sem JUD nomeado, as Aberturas rabínicas ficam todas desligadas, e Perguntar e Conviver perdem as melhores. O caminho crítico de pessoas fica maior **[H]**.
4. **Licença.** Tudo é Texto recontado (F-09). Provérbio recontado perde a forma do provérbio. O LS e o EVG precisam de um padrão de redação para ditos curtos, para não virarem paráfrase frouxa **[V]**.
5. **Eficácia.** Não há evidência de que uma Abertura religiosa de 40 segundos aumente a atenção ou a aprendizagem da tarefa. É hipótese do fundador e deve ser medida no piloto só por coisas que não tocam a fé: conclusão do Núcleo, desistência na primeira tela, comentário espontâneo no Círculo. Nunca por "quantos leram a Abertura" (I7) **[H]**.
6. **Mundos novos sem especificação.** "Conviver" e "Antes de clicar" não existem em n §9.5. O mapa de §5.4 e §5.5 é antecipação, para quando os mundos tiverem `audience` decidido. Se "Antes de clicar" for para jovens, as Aberturas de golpe precisam de outra ponte (golpe em jogo online, não Pix de parente).

---

## 9. O que peço

**Ao fundador [F]:**
1. Aprovar a Abertura como porta estreita (§1) e "uma fonte por Dia" (§2).
2. Decidir a Cabala nas Aberturas. Minha recomendação: não, manter o I6 como está (§4).
3. Aprovar Avot 4:1 como Abertura do céu de ideias inteiro, com Revisor judeu (§5.3).

**A f, m e n (integração, verificação, especificação):**
4. Dizer se a Abertura conta como parte do Bloco opcional do Dia (minha proposta) ou se m X3 muda.
5. Levar a regra Nível 0 de §1.5 (versão secular nunca é o texto bíblico sem nome) e o lint de tamanho de §8.1.
6. I43 já cobre "nenhum Guia na Camada de fé"; confirmar que a tela da Abertura de fonte é Camada de fé, e não parte da Região.

**Ao editorial (E-01, E-20):**
7. Considerar Amós no Dia 8 e Gn 27:21-23 (ou Pv 22:3) no Dia 4 (§5.1).
8. Escolher, com o EVG, entre Sl 46:10 e Sl 42:5 para o Dia 6.

**Ao D2 [D2]:** confirmar que a ordem Abertura → Lição não faz da fé uma "condição de entrada" e que "uma fonte por Dia" basta para o regime local da fé.

**Ao Revisor judeu, quando nomeado:** conferir a numeração de Avot 2:4, 2:5, 5:17 e Taanit 7a, e dizer se Avot e Shabat 31a podem ser recontados em tela de 90 palavras sem trair o sentido.
