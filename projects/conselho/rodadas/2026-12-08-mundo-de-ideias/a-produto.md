# Parecer (a): Estrategista de produto. Rodada "mundo de ideias e Aberturas"

- **Papel:** estrategista de produto (a). Voz cética com escopo; toda feature responde "isso valida o quê?".
- **Data:** 08/12/2026.
- **Pergunta respondida:** o "mundo de ideias" e as Aberturas mudam o plano J0 a J14? Qual o escopo mínimo para o teste familiar e para os 5 a 8 adultos do público real (fase 0)? O que fica para a fase 2? Quanto custa o conteúdo, se cada Abertura precisa de revisor? Qual o risco de deriva de escopo? Como medir se a Abertura "chama a atenção" sem analytics de fé?
- **Fontes lidas:** `00-pergunta-e-decisoes.md` desta rodada; `n-especificacao-implementacao.md` (Revisão 3.1) por `grep -n`: §10.1 (J0 a J14, faixa adulta, pausas, P9, cortes, D-1 a D-5, degraus), §8.11 (artefatos `family` e `fase0`), §9.1 (regras do Dia), §9.5 (Regiões do teste familiar), glossário (Mapa, Jardim, Moldura, Protagonista, Aquecimento, Texto recontado, Adulto do público real, Usou uma Lição), I7, I14, I29, I44, RF-56, RN-53, RN-89, RN-130, RN-139, RN-140, RN-142, RN-145, F-10, F-13; `docs/foundation/constitution.md` (item 6); meu parecer `a-produto.md` (§5.1); meu parecer da rodada de 06/12 (`rodadas/2026-12-06-jogo-trilhas-criancas/a-produto.md`); `00-pergunta-e-decisoes.md` da rodada de 06/12; `m-guru-verificacao.md` (X3); `AGENTS.md`; cabeçalhos de `content/paths/*.yaml`.
- **Não disponíveis neste contêiner:** `projects/log/` (histórico e `TodaAConversa.txt`), `h-analista-social.md`, `docs/product/prd.md` e o protótipo do Claude Design (o link do canvas não foi aberto; usei a descrição do briefing). Os pareceres desta rodada (d1, d2, t, hb, r, c) correm em paralelo e não foram lidos.
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: [H] hipótese, [V] conferir, [F] decisão do fundador, [D2] recomendação do teólogo cristão.

---

## 1. Resumo executivo

1. **O plano J0 a J14 não muda de forma; muda de conteúdo em quatro etapas.** O "mundo de ideias" é uma nova pele do Mapa de J6, não um segundo sistema: `projectMap`, `MapState` e I38 ficam como estão, e cada Trilha continua sendo uma Região, agora desenhada como um pequeno mundo. A Abertura é um slot novo de conteúdo, regime `estudo_fe`, que entra no schema e no player em J6/J11 e nos textos de J11. Nenhuma etapa nova bloqueia [P] ou [C]. O que **não** cabe agora é a caminhada interativa no planeta (inspiração Messenger): é outro produto de interação e vai para depois do teste da moldura (P9).
2. **A Abertura é uma ideia que já foi minha e foi cortada por boa razão.** Propus em `a-produto.md` §5.1 uma "Abertura de 1 minuto, opcional, rotulada, pulável". O guru cortou com X3 (um Bloco opcional por Dia) porque o Dia passava de 5 para 17 minutos. Ela pode voltar, mas com a mesma disciplina: **uma tela, até 40 segundos com áudio, pulável, fora do Núcleo, e contando como o único Bloco opcional do Dia** ou com X3 reaberto por escrito. Senão o Dia engorda de novo.
3. **O custo real não é escrever; é revisar.** Seis Trilhas já existem em rascunho (cerca de 36 Dias com Lição). Abertura em todos, com versão de fé e versão "história para começar" para menor, dá perto de **66 textos**, cada um com Revisor evangélico, e os de Talmud ou Pirkei Avot também com o Revisor judeu sob Veto. Hoje há **zero** Revisores nomeados (F-10). Escopo mínimo: **3 Aberturas** para a fase 0 (Dias 1, 2 e 8 de Renovar a Mente, os únicos que a fase 0 roda sem os Revisores `mental_health` e `finance`) e, no teste familiar, só onde houver texto pronto até a data de corte.
4. **Cabalá nas Aberturas: Won't no MVP.** Não testa nenhuma hipótese que Torá, Profetas, Provérbios e Evangelhos não testem; exige mudar a constituição (item 6) e I6; depende de Revisor judeu que não existe; e é o ponto de maior risco de sincretismo. Talmud e Pirkei Avot: só no artefato `family`, em `draft`, e fora do `fase0` até haver assinatura `jewish` (I14) [V]. A decisão de fundo é de d1, t e d2; daqui eu só digo que o custo não se paga no piloto.
5. **Deriva de escopo é hoje o risco número um.** Em dois dias entraram: crianças, jogo, personagens, entretenimento, Conviver, Heróis da fé, golpes para jovens, mundo de ideias, Aberturas, planeta interativo e botão de ajuda. Nenhuma etapa [P] está pronta (J3 em curso, J6 não começou) e nenhum adulto do público real usou o app. D-5 é em **06/03/2027**, daqui a 88 dias. Proponho um **congelamento de escopo** até a primeira Lição usada por adulto do público real: toda ideia nova entra numa lista "depois de P9" ou só entra trocando por algo de custo igual (§6).

---

## 2. Hipóteses e testes

| # | Hipótese [H] | Quem | Confirma | Derruba |
|---|---|---|---|---|
| H-A1 | Uma Abertura curta, de fonte bíblica nomeada, **prende a atenção** para a Lição que vem depois | Adultos da fase 0 e adultos da família | A pessoa reconta a Abertura com as próprias palavras e liga a fonte ao tema do Dia ("começou com a balança justa porque hoje era preço") | Pula sempre a partir do Dia 2; ou não lembra; ou lembra e não liga ao tema |
| H-A2 | A Abertura **não afasta** quem não é cristão nem religioso (hospitalidade radical, constituição item 3 e 11) | Adultos da fase 0 sem igreja ou de outra fé | Nenhum relato de "isso não é para mim", "parece culto", "estão querendo me converter" | Qualquer relato assim na fase 0 é alarme, não ruído |
| H-A3 | Para a criança sem a fé ligada, "uma história para começar" funciona como porta de entrada | Crianças da família | A criança ouve a história até o fim e pergunta algo sobre ela | Pula ou pede para "ir logo para o jogo" |
| H-M1 | O céu de pequenos mundos é **entendido** como "lugares que eu posso visitar" e não como "fases que preciso desbloquear" | Todos | Na primeira sessão, a pessoa toca um mundo e diz em voz alta o que espera achar lá | Pergunta "como eu libero esse?" ou procura cadeado |
| H-M2 | A metáfora do mundo **não infantiliza** o adulto (RN-139 item 10) | Adultos da família e da fase 0 | O adulto descreve o Mapa sem "coisa de criança" | Algum adulto da fase 0 diz que é para criança (I34) |
| H-M3 | O mundo de ideias faz a pessoa querer voltar **sem** recompensa nova | Crianças da família | Mesmo critério de H-J1 da rodada de 06/12 | Mesmo critério; ou quer "andar no planeta" e não fazer a Parada |

H-A2 é a que mais importa para a missão: a fé é oferta, nunca condição (I7, constituição item 3). Uma Abertura de fé **antes** da Lição põe a fé na porta, não ao lado. Isso pode ser bom, mas é exatamente o que o público real precisa julgar, não a família do fundador.

Aviso de recrutamento ligado a H-A2: se o parceiro da fase 0 for só uma igreja de periferia, H-A2 não é testada. Peço que ao menos um parceiro não seja confessional (EJA ou CRAS) [H].

---

## 3. O que muda no plano J0 a J14

| Etapa | Muda? | O quê | Custo extra [H] |
|---|---|---|---|
| **J0** | Sim | Revisão 3.2 da spec (n): glossário "Abertura" e "mundo"; RN nova da Abertura; §9.1 item 1 (X3) reescrito; glossário "Mapa" e RN-139 item 1 ("o Mapa desenha a casa, Árvore e Jardim, e os mundos em volta"); RN-140 conferida com o céu de mundos [V `jewish`] | Documento |
| **J3** | Não | PR em curso; não reabrir | 0 |
| **J6** | Sim, se decidido **antes** de J6 começar | O desenho do Mapa passa de "terreno em volta" a "casa no centro e mundos em volta". Mesma projeção, mesma lista acessível, mesmo teste de I38. Rótulo `fase0-instavel`. Formas simples até J12 | Perto de zero se decidido agora; 2 a 3 dias se J6 já estiver feito |
| **J6 ou J11** | Sim | Slot `opening` no schema do Dia e uma tela no player: fonte nomeada, Texto recontado, áudio, botão "Pular", nenhum fato gravado | 2 a 3 dias de código |
| **J7** | Sim, pouco | Lint de RN-121 e RN-142 cobre também a Abertura quando o Protagonista aparecer nela (ou proibir Guia e Protagonista na Abertura de fé, por I43; é o mais simples) | Horas |
| **J8** | Sim, pouco | Versão da Abertura escolhida no aparelho pelas duas chaves de RN-130: fé ou "história para começar". Pack igual para todos (I11, RN-113) | Incluído no teste de duas chaves |
| **J11** | Sim | Textos das Aberturas do escopo mínimo (§4), em `draft` | Ver §5 |
| **J12** | Sim | Direção de arte do céu de mundos depois de FJ-20 reconfirmada; nada de planeta caminhável | Depende de FJ-20 |
| **J14** | Sim | O pré-registro inclui H-A1, H-A2, H-M1 e H-M2 com os limiares de §7, escritos antes | Documento |
| **J1, J2, J4, J5, J9, J10, J13** | Não | — | 0 |

**Testes que a Abertura precisa ter (para n e o detalharem):**
1. Abrir, ouvir ou pular a Abertura nunca grava fato da Árvore nem do Mapa (I7, I44, RN-114).
2. Nenhum slot `opening` dentro de `boss_frame`; no Dia com Guardião, a Abertura fica antes do Aquecimento e fora da moldura (I39, I44, RN-145).
3. `opening` com fonte judaica passa pelo lint de RN-89 (nenhum termo do Novo Testamento depois da fonte; I29).
4. `opening` exige `reference` estruturada e Texto recontado (RN-53); nunca texto literal sem licença.
5. A Abertura aparece igual com `frame_off` (RF-56 CA1): ela é conteúdo, não Moldura. Isso mantém limpa a comparação "jornada sóbria × jogo" da fase 0.

**Colisões de nome a resolver em J0:**
- "Telas de abertura" já é o nome das telas de história do Guardião (RF-44, glossário "Aquecimento"). Proponho chamá-las "telas da moldura" e reservar "Abertura" (`opening`) para a peça nova.
- O protótipo dá ao Protagonista uma **lamparina**, que já é o símbolo da Trilha Perguntar (`perguntar.yaml`, `symbol: lamparina`). Um dos dois troca (c decide). Senão a criança lê o Protagonista como "o da Trilha Perguntar".

---

## 4. Escopo (MoSCoW)

### Must: fase 0 (5 a 8 adultos do público real)

O manifesto de `fase0` tem só `renovar-a-mente` (§8.11). Sem Revisores `mental_health` e `finance`, ele roda sem os Dias 3, 4 e 6.

1. **Abertura nos Dias 1, 2 e 8** de Renovar a Mente. Três textos. Fontes da Bíblia (Antigo ou Novo Testamento), recontadas, com Revisor evangélico (EVG). Sem Talmud nem Cabalá no `fase0`.
   - Dia 1: reaproveitar Rm 12:1-2, que já está no Contexto da História do Dia 1 (§9.1 item 6) e dá nome à Trilha. Custo quase zero.
   - Dia 8: a Abertura fica antes do Aquecimento, fora da moldura do Guardião. Se d2 ou f acharem que fé ao lado do Guardião fere I44, o Dia 8 fica **sem** Abertura no primeiro teste [D2].
   - Dias 3, 4 e 6: Abertura escrita junto com o Dia, e só entra quando o Dia entrar.
2. **Mapa com a casa no centro e Renovar a Mente como um mundo.** Na fase 0 o céu tem um mundo só, até `raciocinio-caminhos` passar pelo checklist do Degrau A. Isso já basta para H-M1 e H-M2.
3. **Abertura nas duas versões da fase 0** ("jornada sóbria" e "jogo"), igual nas duas. Ela é variável de conteúdo; a Moldura é a variável do teste.

### Must: teste familiar

1. **Mapa casa + mundos** com as Trilhas que o Perfil vê (§9.5): para a filha de 8, Raciocínio · Primeiros passos; para as sobrinhas, Raciocínio e (se passar o corte) Perguntar; para os adultos, Renovar a Mente e Raciocínio · Caminhando. Só aparece mundo com Dia escrito; nenhum mundo vazio, "em breve" ou em silhueta (RN-139 item 6).
2. **Abertura para os adultos da família:** as mesmas 3 da fase 0.
3. **Abertura para criança:** só como "história para começar", sem fonte religiosa, e só em **uma** Trilha (Raciocínio · Primeiros passos, 6 textos), se estiver escrita até a data de corte de J11. Senão o teste com criança começa sem Abertura. A versão de fé para menor depende das duas chaves de RN-130 e do educador cristão de crianças (FJ-08); fica em Should.

### Should

1. Abertura de fé para a filha do fundador, se FJ-08 tiver Revisor e o Responsável ligar a fé (RN-130) [D2].
2. Abertura nas outras Trilhas do teste familiar (Caminhando, Perguntar), na versão adulta e na de menor.
3. Talmud ou Pirkei Avot em **uma** Abertura, só no artefato `family`, em `draft`, para testar se a voz judaica soa diferente. Fora do `fase0` sem assinatura `jewish` (I14) [V].
4. Os três tipos de mundo ("Quem eu sou", "Quem eu me torno", "Como eu penso") como **rótulo editorial**, não como navegação. No teste, "Quem eu me torno" estaria quase vazio (Perguntar sob corte; Conviver bloqueada por I37 e FJ-24; Comunicação nem existe). Agrupar mundos que não existem é prometer.

### Could (fase 2, depois de P9)

1. Caminhar no planeta (inspiração Messenger). Precisa de ADR `mapa-de-jogo.md`, teste da moldura, alvo sem arrastar obrigatório (RNF-04), Modo calmo (I28) e orçamento (RNF-01). Está perto de §11 item 21 ("Explorar fora dos Dias").
2. Abertura em todas as Trilhas e em todos os Dias.
3. Aberturas da tradição judaica com Revisor judeu nomeado e Veto.
4. Os três tipos de mundo como navegação, quando cada tipo tiver ao menos duas Trilhas publicadas.

### Won't (agora)

1. Cabalá em Abertura (constituição item 6; I6) [F, com d1 e t].
2. Qualquer texto de Abertura escrito por IA e levado para `content/`. **Os exemplos do protótipo foram redigidos pelo assistente**: são marcação de lugar. I15 proíbe IA gerando versículo ou citação; o Texto recontado é "escrito pelo editor e assinado" (glossário). O editor reescreve do zero, olhando a fonte, não o rascunho [D2].
3. Abertura que vira mecânica: contagem de Aberturas ouvidas, selo, mundo que acende por ouvir, Guia comentando a Abertura (I7, I43, I44).
4. Mundo sem conteúdo desenhado no céu.

---

## 5. Custo de conteúdo

### A conta

| Cenário | Textos | Revisão |
|---|---|---|
| Abertura em todo Dia com Lição das 6 Trilhas em rascunho (cerca de 36 Dias), versão de fé + versão de menor onde há Faixa de menor | perto de **66** | EVG em todos os de fé; `jewish` com Veto nos de fonte judaica; linguagem simples nos de menor; `child_specialist` nos de menor [V com r] |
| Escopo de §4, Must | **3** (fase 0 e adultos da família) **+ 6** (história para criança, se couber) | EVG em 3; linguagem simples em 6 |

Estimativa [H]: uma Abertura de uma tela leva de 1 a 2 horas para escrever bem (fonte conferida, Texto recontado fiel, uma frase que liga ao tema do Dia, áudio). As 9 do Must cabem em uma semana de uma pessoa. As 66 levam um trimestre, **fora** a revisão.

### O gargalo é a revisão, não a escrita

F-10 está aberta: nenhum Revisor nomeado, nem EVG, nem `jewish`. O Must roda em `draft` no `family` e no `fase0` (regra de §8.11, porque a Abertura bíblica não tem `topic` sensível) [V com n: confirmar que Bloco de fé em `draft` entra no `fase0` como entra a História do Dia 1]. Mas nada disso vai a público sem assinatura. Cada Abertura nova aumenta a fila de um revisor que ainda não existe.

### Regra de corte da Abertura

Igual à de Perguntar: se as Aberturas da criança não estiverem escritas e conferidas por dois adultos (Degrau A) na data de corte de J11, o teste com criança começa sem elas. **Nunca se adia o teste para esperar Abertura.**

---

## 6. Deriva de escopo

### O que já aconteceu

| Data | O que entrou | Efeito no caminho até o primeiro adulto real |
|---|---|---|
| 06/12 | Crianças, matriz, jogo, Guias, entretenimento | Plano J0 a J14 inteiro |
| 06/12 | Conviver, Heróis da fé no Jardim, Antes de clicar, Dias 2 a 7 | +3 Trilhas em rascunho; Conviver já fere I37 |
| 08/12 | Mundo de ideias, Aberturas, planeta caminhável, botão de ajuda | Este parecer |

Cada ideia é boa isolada. Somadas, empurram a fase 0 para depois de D-5. O caminho crítico continua não sendo código: é Revisor, psicólogo com CRP de infância e parceiro da fase 0 (§10.1). **Nenhuma das ideias de 08/12 encurta esse caminho; todas o alongam.**

### Proposta de guarda (para f, m e o fundador)

1. **Congelamento de escopo até a primeira Lição usada por adulto do público real** (definição do glossário). Até lá, o que entra é só o Must de §4.
2. **Uma entra, uma sai.** Ideia nova antes de P9 vai para a lista `depois-de-p9` (fora do repositório de código; pode ser um arquivo em `projects/`), ou entra no lugar de algo de custo igual, decidido por escrito.
3. **Estender D-2** para a Moldura: "fim do teste familiar sem a fatia adulta pronta congela qualquer feature nova de Moldura (mundo, planeta, caminhar, efeito), não só a infantil". O planeta não é feature infantil, e D-2 hoje não o pega.
4. **Nenhum mundo novo no céu sem Dia escrito.** Mundo desenhado vira promessa e vira fila de conteúdo.

---

## 7. Como medir a Abertura sem analytics de fé

### O que não pode

O app não grava nem envia se a pessoa abriu, ouviu, pulou ou demorou na Abertura (I7, I11, RN-114, constituição item 4 e 13). Nenhum contador local, nem "só para o teste". E nenhuma pergunta sobre crença, conversão ou prática religiosa da pessoa: medir a fé de alguém é exatamente o que I7 proíbe [D2].

### O que pode

Medir o **desenho** do conteúdo, não a fé da pessoa, por observação humana, em papel, sem nome, agregada.

1. **Observação na sessão** (observador do parceiro na fase 0; segundo observador na família). Por Dia, anotar só: pulou ou não pulou a Abertura; reação visível (interesse, neutro, incômodo).
2. **Pergunta de lembrança** logo depois da Lição: "Como começou a lição de hoje?" e "Por que você acha que começou assim?". Anotar se reconta e se liga ao tema.
3. **Conversa de saída**, com pergunta fixa escrita antes: "Teve alguma parte que pareceu não ser para você?". Não perguntar "você gostou da parte bíblica?" (pergunta que puxa a resposta).
4. **Leitor de fora** lê as anotações antes do fundador (J14 item 3).

### Limiares (escritos no pré-registro antes de começar; [F] ajusta os números antes, nunca depois)

| Hipótese | Indicador | Sucesso | Alarme |
|---|---|---|---|
| H-A1 | Pessoas que recontam a Abertura e a ligam ao tema em pelo menos 2 Dias | ≥ metade | ≤ 1 pessoa |
| H-A1 | Pessoas que pulam a Abertura em todos os Dias a partir do Dia 2 | ≤ 1 de cada 4 | Maioria |
| H-A2 | Relatos de "não é para mim", "parece culto", "querem me converter" | 0 | **Qualquer um na fase 0** reabre a posição da Abertura (antes ou depois da Lição) em P9 |
| H-A3 | Crianças que ouvem a história até o fim e comentam algo dela | ≥ 2 de 3 | Nenhuma |
| H-M1 | Pessoas que procuram cadeado ou perguntam "como libero" | 0 | Qualquer uma: o desenho do mundo volta para c antes de seguir |
| H-M2 | Adultos que dizem que o Mapa é "coisa de criança" | 0 na fase 0 | Qualquer um na fase 0 |

Com 5 a 8 adultos e 3 crianças, isso é sinal de usabilidade e de hospitalidade, não estatística. Nenhum número vira argumento de captação nem de impacto (D-4).

Nota sobre o botão de ajuda, que o fundador pediu para tirar do topo: é decisão de c e do fundador [F], e I10 é Nível 0. O que o produto pede é que o ícone discreto passe num teste simples, nas duas populações: "Se você precisasse de ajuda agora, onde tocaria?". Sucesso: todos acham sem ajuda. Alarme: uma pessoa que não acha faz voltar o rótulo visível.

---

## 8. Riscos e mitigação

| Risco | Gravidade | Mitigação |
|---|---|---|
| Deriva de escopo empurra a fase 0 para depois de D-5 (06/03/2027) | Alta | §6: congelamento até a primeira Lição de adulto real; uma entra, uma sai; D-2 estendido |
| Abertura põe a fé "na porta" e afasta quem não crê | Alta | H-A2 com alarme em um relato; pulável sem custo; igual nas duas versões da fase 0; parceiro não confessional |
| Fila de revisão de 66 textos sem Revisor | Alta | Must de 3 + 6; regra de corte; F-10 continua no caminho crítico |
| Textos do protótipo (IA) viram conteúdo | Alta | Won't 2; checklist de PR: "Abertura reescrita por pessoa a partir da fonte" [D2] |
| Dia engorda de novo (X3) | Média | Uma tela, até 40 s; conta como o Bloco opcional do Dia ou X3 reaberto por escrito |
| Fé encosta no jogo (Abertura dentro da moldura, Guia comentando, mundo que acende) | Média | Testes 1, 2 e 5 de §3; I43 e I44 |
| Céu de mundos vira coleção a completar | Média | Só mundo com Dia escrito; sem silhueta nem contador (RN-139 item 6, I38) |
| Planeta caminhável vira "Explorar" sem conteúdo e come o orçamento de J6 e J12 | Média | Could; só depois do teste da moldura e de ADR |
| Fonte judaica em voz cristã (supersessionismo) | Média | Lint de RN-89 na Abertura; Veto `jewish`; fora do `fase0` sem assinatura (I29) |
| Viés do observador: o fundador lê como os filhos e sobrinhas reagem à fé dele | Alta | Leitor de fora antes; segundo observador; H-A2 só se decide com a fase 0 |

---

## 9. Vozes contrárias que li e respondo

- **O guru (m), X3**, cortou a Abertura que eu mesmo propus porque o Dia ficava longo. Ele estava certo sobre o tamanho. Minha resposta é aceitar a Abertura só se ela couber no limite de X3 ou se X3 for reaberto por escrito, com o tempo do Dia medido de novo.
- **A spec (RN-139 item 1, "uma metáfora só")** pode parecer quebrada pelo céu de mundos. Não é, se a casa continuar sendo a Árvore com o Jardim e os mundos forem as mesmas Regiões projetadas por `projectMap`. Quebra se o planeta virar um segundo lugar de progresso ou se a luz do Protagonista virar estado (RN-142 item 5).
- **O fundador quer "Torá, Bíblia, Talmud, Cabalá"** em todas as tarefas. Não recomendo dizer não à ideia; recomendo dizer **ainda não** a Talmud e Cabalá no público real, e **ainda não** a todas as tarefas. A Torá escrita já está na Bíblia e o Revisor evangélico assina (Lv 19:35-36, no exemplo do protótipo, é Torá). O que separa Talmud e Cabalá não é valor; é quem revisa e o que a constituição diz.
- **Meu parecer de 06/12** pediu "duas Trilhas novas, não mais". Hoje há seis em rascunho. Registro que a recomendação não foi seguida e que isso é parte do risco de §6.

---

## 10. Decisões que cabem ao fundador [F]

1. **Congelamento de escopo** até a primeira Lição usada por adulto do público real, com a regra "uma entra, uma sai" (§6).
2. **Abertura dentro do limite de X3** (uma tela, conta como o Bloco opcional do Dia) ou **reabrir X3** com o guru e medir de novo o tempo do Dia.
3. **Escopo mínimo da Abertura:** 3 para adultos (Dias 1, 2 e 8) + 6 histórias para criança se couberem até a data de corte.
4. **Cabalá fora das Aberturas no MVP;** Talmud e Pirkei Avot só no `family` até haver Revisor judeu (depende também de d1 e t).
5. **Mundo de ideias como desenho de J6**, decidido antes de J6 começar; **planeta caminhável para depois de P9.**
6. **Dia 8:** Abertura antes do Aquecimento ou Dia 8 sem Abertura no primeiro teste [D2].
7. **Limiares de §7** no pré-registro de J14, assinados antes da primeira sessão.
8. **Parceiro não confessional** na fase 0, ao lado da igreja, para que H-A2 seja testada.
9. **Nomear o Revisor evangélico (F-10)** antes de escrever a quarta Abertura. Sem ele, cada texto novo é fila.
