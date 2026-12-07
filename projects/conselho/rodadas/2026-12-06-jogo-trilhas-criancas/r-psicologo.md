# Parecer (r): Psicólogo clínico — crianças, jogo, conhecer a pessoa e personagens

> **Papel:** psicólogo clínico (PhD), com prática em infância e adolescência, conflitos familiares, TDAH, TOD, ansiedade, depressão, trauma e violência doméstica.
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas` (Revisão 3).
> **Pergunta respondida:** em que condições crianças e jovens podem entrar no piloto familiar; o que cada faixa pode e não pode ver; como fica "Preciso de ajuda agora" para criança; que riscos trazem chefe, tesouro, descoberta e personagens; como "conhecer a pessoa" sem violar I12. Inclui a decisão 6 (entretenimento), recebida durante a rodada (§4.5).
> **Fontes lidas:** `00-pergunta-e-decisoes.md` (esta rodada); meu parecer `r-psicologo.md` §2 (protocolos, recursos §2.3, violência §2.4), §4 (gamificação), §6 (famílias e menores); `rodadas/2026-11-29-revisao-2/r-protocolo-perdao.md` (contatos de `perdao_violencia`); `n-especificacao-implementacao.md` §2.2 (I1, I3, I4, I7, I10, I11, I12, I17, I22, I23, I27, I28), RN-63, RN-102, E5/E11 (testes); `decisoes-fundador.md` (F-04/F-07, F-05, F-06); `docs/foundation/decisoes-do-fundador.md`.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H], [V], [F], [D2].
> **Aviso:** orientação de desenho de produto e conteúdo, não protocolo clínico validado. Antes de uma criança usar o app, o conteúdo infantil e a tela de ajuda infantil precisam de psicólogo com CRP com experiência em infância e adolescência. A parte legal precisa de advogado com experiência em LGPD e direito da criança.

---

## 0. Conclusão em uma página

1. **Mudo meu parecer, com condições.** Em `r` §6.2 eu disse "não abrir para menores antes de um projeto próprio". A decisão do fundador cria esse projeto, em escala mínima: um **piloto familiar fechado**, com crianças que ele conhece, adultos presentes e nada no servidor. Nessa forma, o risco é baixo e aceitável. **O que não muda:** o produto público continua 18+ (I17 vale para quem chega de fora). A exceção é um **Modo família**, desligado em produção, em que só um adulto cria o perfil da criança no aparelho.
2. **Faixas:** menos de 6 anos fica fora. **6–9 "junto"** (adulto sentado ao lado), **10–12 "perto"** (adulto no mesmo ambiente) e **13–17 "com acordo"** (uso combinado; o adulto vê só o progresso escolar). Cada faixa tem conteúdo e tela de ajuda próprios (§2 e §3).
3. **Crise, violência, perdão, luto e sexualidade não entram como Lição para nenhum menor no piloto.** A tela de ajuda **continua sempre visível** para todas as idades (I10 não tem exceção). A versão infantil fala com a criança e não manda "contar para os pais" como único caminho, porque às vezes quem machuca é de casa.
4. **Nada do menor sai do aparelho.** Sem Conta, sem evento, sem Sentry com dados da sessão, sem `app_event`. O adulto não vê se a criança abriu a ajuda. Essa é a regra que mais protege e a mais fácil de testar.
5. **O jogo é aceitável se nunca punir.** Chefe sem vidas, sem cronômetro, sem "game over", sem bloqueio e sem violência: é um **guardião que propõe um enigma**, não um inimigo a derrotar. Tesouro **fixo e anunciado antes** (nada de baú com suspense). Descoberta sem contador de "faltam X" nem álbum com buracos. Sessão curta com fim claro ("Por hoje acabou. Vá brincar.").
6. **"Conhecer a pessoa" só pergunta o que o app sabe usar:** faixa de idade, interesses por cartões de imagem, o que quer aprender e um ponto de partida sem nota. Nunca família, casa, humor, medo, escola difícil, diagnóstico, fé ou renda. As respostas ficam no aparelho.
7. **Personagens-guia, só com falas escritas e revisadas, e com regras contra o vínculo de dependência:** não sentem falta, não ficam tristes com a ausência, não pedem segredo, não perguntam da vida da criança e não aparecem na tela de ajuda. "Só entre nós" é frase de aliciamento e fica proibida em qualquer fala.
8. **Antes da primeira sessão com criança** (porta de entrada do piloto): tela de ajuda infantil revisada, termo do responsável e assentimento da criança, guia de 1 página para os adultos (inclusive o que fazer se a criança revelar algo) e critérios de parada definidos (§7).
9. **Decisão 6 ("também é entretenimento") é compatível com a clínica**, se o prazer vier do próprio jogo (curiosidade, competência, beleza, humor, história) e não do anzol (recompensa variável, medo de perder, sequência, conteúdo sem fim). O teste não é "quanto a pessoa usa", é **"ela abre porque quer e fecha sem custo?"**. Proponho ler a missão como "querer, não precisar" e proibir métricas de retenção como meta (§4.5).

---

## 1. O que muda nos meus pareceres anteriores

| Ponto | Antes (`r` §6.2, 18/11 e 29/11) | Agora | Por quê |
|---|---|---|---|
| Menores no produto | Não abrir antes de projeto próprio | **Piloto familiar fechado** permitido nas condições do §7. Produto público continua 18+ | O fundador decidiu. Um piloto pequeno, presencial e local é o "projeto próprio" em escala mínima, e dá aprendizado real com risco controlado |
| Verificação de idade | Exigida pela lei | No piloto, **o adulto cria o perfil e declara a faixa**. Não há autocadastro de menor | No círculo de famílias conhecidas, o adulto é a verificação. Para abrir ao público, volta a exigência legal [V] |
| Conteúdo | Escrito por especialista em infância | **Mantido.** Adaptar o adulto não basta. No piloto, só Trilhas de raciocínio, matemática, leitura e filosofia para crianças, mais "nomear emoções" para 6–12 com revisão de CRP | Conteúdo cognitivo tem risco baixo; conteúdo emocional exige revisor |
| Moeda e loja | Nenhuma para criança | **Mantido**, e I33 já garante | — |
| Texto livre | Nenhum para criança; adolescente só com protocolo de revelação | **Nenhum texto livre para menor no piloto**, nem a resposta aberta do Dia 1, nem caderno | Não há protocolo de revelação pronto; sem pergunta, não há revelação a tratar (I12) |
| Protocolo de revelação | Exigido | **Exigido, em forma reduzida:** tela de ajuda infantil + guia do adulto (§3.4) | Mesmo sem texto livre, a criança pode contar ao adulto em voz alta |
| Controle parental × privacidade | Responsável vê progresso escolar, não emocional | **Mantido e reforçado:** ninguém vê aberturas da ajuda | O responsável pode ser quem machuca |
| Ética e pesquisa | Termo, assentimento e CEP se houver pesquisa | Termo e assentimento **sempre**; CEP **se houver publicação ou uso dos dados fora da família** [V] | — |

**Contradição a registrar:** a decisão 1 do fundador revoga I17 "para esse piloto". Concordo, desde que fique escrito assim: I17 continua Nível 0 para o produto público, e o Modo família tem invariantes próprios (§8). Revogar I17 sem mais nada deixaria o build público aberto a menores, o que não aceito. **[F]** confirmar essa leitura.

**Conflito de interesse a nomear (sem dramatizar):** o fundador é pai, tio e pesquisador ao mesmo tempo. Crianças tendem a agradar o adulto que ama: dizem que gostam, jogam mais do que querem e escondem o que as assusta. Isso distorce o aprendizado do piloto. Mitigação: o assentimento e a conversa de fim de piloto são feitos por **outro adulto**, e "não quero mais" precisa ser uma resposta fácil e sem custo.

---

## 2. Faixas etárias: supervisão e o que cada uma pode ver

### 2.1 Supervisão

| Faixa | Modo | Como funciona | O adulto vê |
|---|---|---|---|
| < 6 | **Fora** | Sem perfil. Pré-leitor; tela e jogo competem com brincar livre, sono e vínculo | — |
| 6–9 | **Junto** | Adulto sentado ao lado. Sessão aberta pelo adulto. Áudio em tudo (muitos ainda leem mal). Uma fase por sessão | Fases feitas e o que foi aprendido |
| 10–12 | **Perto** | Adulto no mesmo ambiente. A criança abre a sessão; o adulto sabe quando | Fases feitas e o que foi aprendido |
| 13–17 | **Com acordo** | Uso autônomo, com combinado escrito entre adulto e jovem (quando, quanto, onde). O jovem sabe o que o adulto vê | **Só** Trilhas e fases concluídas. Nunca respostas, escolhas ou o que abriu |

Regras comuns:
- **Perfil de adulto com PIN** no Modo família. A criança não entra no perfil do adulto (carta não enviada, Dia 16, Cuidado adulto). Isso também protege o adulto.
- **Nenhuma tela "da família"** com o progresso de todos lado a lado. Cada perfil vê só o seu (ver comparação, §4.3).
- **Ninguém vê se a ajuda foi aberta**, nem o adulto, nem o servidor. A ajuda não deixa rastro no perfil.
- Filtrar conteúdo por idade **não viola I1**: I1 proíbe bloqueio por dinheiro, moeda ou desempenho. Proteção por idade é outra coisa e deve ser declarada assim na spec, para ninguém "corrigir" depois. **[n]**

### 2.2 O que cada faixa pode e não pode ver (piloto)

| Tema | 6–9 | 10–12 | 13–17 | Observação |
|---|---|---|---|---|
| Tela "Preciso de ajuda agora" | **Sim, sempre** (versão infantil) | **Sim, sempre** (versão infantil) | **Sim, sempre** (versão jovem) | I10 sem exceção, offline e sem login |
| Matemática, raciocínio, leitura, lógica | Sim | Sim | Sim | Sem cronômetro (I27) |
| Filosofia para crianças (perguntar, dar razões, escutar) | Sim, só perguntas sobre o mundo | Sim | Sim | Sócrates pergunta sobre ideias, nunca sobre a vida da criança |
| Nomear emoções (alegria, tristeza, medo, raiva; sentir ≠ agir) | Sim, com CRP | Sim, com CRP | Dias 3 e 6 adaptados, com CRP | Sem check-in de humor para menor |
| Dinheiro (troco, poupar, preço) | Sim | Sim | Sim, inclusive orçamento | — |
| Golpes | Não | "Desconfie de quem pede senha ou foto" (nível básico) | Golpes comuns; **sem** sextorsão e aliciamento até ter especialista | Tema protetor, mas exige especialista em segurança online [V] |
| Crise, suicídio, autolesão | **Não** como Lição | **Não** como Lição | **Não** no piloto | Adolescência é o pico de início de ansiedade, depressão e autolesão. Conteúdo para 13–17 vale ouro, mas exige projeto próprio com CRP de adolescência |
| Violência, abuso, proteção do corpo | Não como Lição | Não como Lição | Não como Lição | "Meu corpo é meu; segredo ruim × surpresa boa" é protetor, mas precisa de especialista; fica para depois do piloto [H] |
| Perdão (Dia 16) | **Não** | **Não** | **Não** | Em família, o discurso do perdão pressiona crianças a perdoar quem as fere em casa (I22). Risco alto, ganho baixo nessa idade |
| Luto | Não | Não | Não | Lição de luto dispara memória em criança enlutada sem adulto preparado |
| Fé (Histórias, Camada de fé) | Sim, revisada para criança [D2] | Sim | Sim | F-05: visível. **Sem** medo como motivação ("Deus castiga", inferno), sem XP (I7) |
| Corpo, comida, peso | Não | Não | Não | Risco de transtorno alimentar em pré-adolescentes; fora do MVP de qualquer modo (§11 item 14) |

---

## 3. "Preciso de ajuda agora" para criança e jovem

### 3.1 Princípios

- **Mesma rota, mesma URL, mesmo comportamento offline** que a do adulto (I10, I11). A versão é escolhida **no aparelho**, pela faixa do perfil ativo. Nenhum parâmetro diz "criança" na requisição.
- **Voz do app, não de personagem.** Nenhum guia aparece nas telas de ajuda (§5).
- **Áudio gravado embutido no app shell** para 6–9 (lê a tela em voz alta), sem pedido de rede.
- **"Sair agora"** também na versão infantil.
- **Nunca** "conte para seus pais" como única saída. Sempre "um adulto em quem você confia", com exemplos fora de casa.
- **Nunca** notificar o responsável, salvar a abertura ou mudar o comportamento do app depois.

### 3.2 Texto de partida, 6–12 (para o CRP revisar)

> **Você não está sozinho.**
> Se alguém está te machucando, ou te dando medo, ou se você está triste demais:
> **Não é culpa sua.**
> Conte para um adulto em quem você confia.
> Pode ser alguém da sua casa.
> Se for alguém da sua casa que está te machucando, conte para outro adulto: professora, avó, tia, vizinha, agente de saúde.
>
> [ **190** — Se você está em perigo agora ]
> [ **Disque 100** — Para contar que uma criança está sendo machucada ]
> [ **192** — Se alguém se machucou muito ]
> **Conselho Tutelar:** a escola sabe o telefone.

Regras: frases de até 10 palavras, botões grandes com ícone, número clicável (`tel:`), sem "suicídio", sem descrever violência, sem pergunta.

### 3.3 Texto de partida, 13–17

> **O que você está sentindo importa.**
> Se você está pensando em se machucar, ou alguém está te machucando, você merece ajuda agora.
> **Não é culpa sua.**
>
> [ **CVV 188** — Para conversar, a qualquer hora ] [V atende menores e horários]
> [ **190** — Perigo agora ]
> [ **Disque 100** — Violência contra criança e adolescente ]
> [ **192** — SAMU ]
> **Conselho Tutelar** e **CAPSi** (UBS indica) · Canal de ajuda da SaferNet para violência online [V]
> Uma pessoa para quem posso ligar · Um lugar seguro para onde posso ir agora. *(não é salvo)*

Mesmas regras de `r` §2.3: sem método, sem "pense na sua família", sem "estamos acompanhando você".

### 3.4 Revelação: o que acontece fora da tela

Sem texto livre, o app não recebe revelação. Mas a criança pode **contar ao adulto em voz alta**, inclusive porque o app falou de "segredo ruim" ou de medo. O guia do adulto (1 página, entregue antes do piloto) diz:

1. Escute com calma. Acredite. Não interrogue, não peça detalhes, não prometa segredo.
2. Diga: "Obrigado por me contar. Não é culpa sua. Vou te ajudar."
3. Não confronte a pessoa apontada. Isso pode pôr a criança em risco.
4. Procure o **Conselho Tutelar** ou o **Disque 100**. Suspeita de maus-tratos contra criança deve ser comunicada ao Conselho Tutelar (ECA, art. 13) [V].
5. Avise o responsável pelo piloto que **houve uma situação** (sem detalhes da criança), para pausar e revisar (§7).

---

## 4. Gamificação para crianças: chefe, tesouro, descoberta, personagens

Crianças são mais sensíveis que adultos a recompensa, frustração e comparação. O controle de impulso ainda está em formação, e em TDAH ainda mais. O encanto de *Castle of Illusion* vem da exploração e da surpresa visual, não de punição. Isso dá para manter.

### 4.1 Chefe

**Risco:** frustração (choro, raiva, desistir), medo (criança de 6–8 assusta com figura ameaçadora), sensação de fracasso pessoal, e a ideia de que aprender é lutar.

**Regras:**
1. **Guardião, não inimigo.** O chefe propõe um enigma ou desafio que junta o que a fase ensinou. Vencer é **resolver**, não destruir. Sem combate, sangue, morte ou "derrotar".
2. **Sem vidas, sem cronômetro, sem "game over", sem tela de derrota.** Errar mostra "Ainda não. Quer uma dica?" e deixa tentar de novo, quantas vezes quiser (I4, I27).
3. **Dica em três passos**, a última praticamente mostra o caminho. Ninguém fica preso.
4. **Pular sem perda** (I1, I4). O mundo seguinte abre de qualquer jeito.
5. **Visual não assustador para 6–9:** expressão curiosa, sem dentes, sem escuro súbito, sem som de susto. Música sem crescendo de tensão.
6. **Nenhum chefe em Lição de emoção ou de fé.** Fé não é prova a vencer (I7); emoção não é inimigo ("vencer o medo" é linguagem a corrigir, `r` §3.3).

### 4.2 Tesouro e descoberta

**Risco:** recompensa variável (o mecanismo mais ligado à compulsão), o suspense do baú que imita *loot box*, e o colecionismo (álbum com buracos puxa a criança de volta pela falta, não pelo interesse).

**Regras:**
1. **Tesouro fixo e anunciado antes.** O mapa já mostra o que há no fim da fase ("Aqui está a carta estelar de Pitágoras"). Nada de baú fechado com rufar de tambor, brilho crescente ou "o que será?" (I3). O conteúdo é sempre o mesmo para a mesma fase.
2. **O tesouro é conhecimento ou enfeite**: uma curiosidade, uma ilustração, um pedaço do mapa. Nunca vantagem, nunca moeda (I33).
3. **Descoberta sim, contador não.** Áreas escondidas e curiosidades podem existir. Proibido: "3 de 12 encontrados", porcentagem do mundo, álbum de figurinhas com lacunas, "você perdeu 2 segredos".
4. **Sem "quase"**: nada de animação de quase-acerto que convida a tentar de novo por excitação.
5. **Lei 15.211/2025 (ECA Digital):** pelo que conheço, ela trata de caixas de recompensa e de mecanismos de engajamento em produtos para menores. Tesouro fixo e anunciado nos deixa longe disso, mas o texto vigente precisa de conferência [V].

### 4.3 Comparação entre irmãs e primas

Num piloto de primas e irmãs, a comparação vai acontecer, e não é o app que a evita sozinho.
- Sem tela de família, sem ranking, sem "sua prima está no mundo 3" (já vetado: §11 item 2).
- Mapas diferentes por Trilha deixam cada criança num caminho próprio. Isso **ajuda**: não há a mesma régua.
- Guia do adulto: "Não compare. Pergunte o que ela descobriu, não até onde chegou."
- A criança mais nova ou com mais dificuldade é a que mais sofre. Observar no piloto [H].

### 4.4 TDAH (e crianças em geral)

1. **Sessão curta, fim claro:** 6–9, até cerca de 10 min; 10–12, até cerca de 15; 13–17, até cerca de 20 [H]. Ao fim de uma fase: "Por hoje acabou. Vá brincar." O app **não** começa a fase seguinte sozinho (sem *autoplay*).
2. **Pausa sugerida pelo tempo de uso**, que o adulto pode ignorar. É proteção, não bloqueio de conteúdo. **[F]/[b]** decidir se é sugestão (minha recomendação) ou trava.
3. **Mais tempo não dá mais tesouro.** Teto fixo por dia; depois disso o jogo continua possível, mas sem ganho. Isso tira o incentivo ao hiperfoco.
4. **Sem notificação para menor**, nunca (já fora do MVP, §11 item 10).
5. **Modo calmo** (I28) oferecido na criação do perfil, e sugerido para quem se agita com som e animação.
6. **Erro sem castigo:** sem X vermelho com som, sem tremer a tela. Mostra a resposta certa e o porquê.
7. **Não prometer nada sobre TDAH.** Pais de criança com TDAH vão querer usar o app "para treinar atenção". Treino cognitivo por app não trata TDAH (`r` §4.1, §6.3). O guia do adulto diz isso.
8. **Não usar o app como prêmio ou castigo** ("se não fizer o Evolum, sem TV"). Isso transforma aprender em dever e o app em moeda de troca. Vai no guia do adulto.

### 4.5 Decisão 6: "o app também é entretenimento, não só lição de casa"

Decisão do fundador recebida durante a rodada. Concordo com o espírito: aprender por dever cansa e é abandonado, sobretudo por criança e por quem tem TDAH. Prazer genuíno melhora adesão. O problema não é o prazer, é **de onde ele vem**.

**Duas fontes de "querer abrir", clinicamente diferentes:**

| Prazer do jogo (aceitável) | Anzol de retenção (vetado) |
|---|---|
| Curiosidade: "o que tem no próximo mundo?", com o mundo visível no mapa | Suspense de recompensa incerta (I3) |
| Competência: resolver algo difícil e perceber que aprendeu | Medo de perder: sequência, prêmio de login diário, "evento só hoje" |
| Beleza, música, humor, história, personagens bem escritos | Contador de coleção, álbum com buracos |
| Rejogar uma fase favorita, sem ganho | Conteúdo sem fim, *autoplay*, "só mais uma" automática |
| Autonomia: escolher Trilha, caminho, ritmo | Vidas, energia, espera para jogar de novo |
| | Comparação social, ranking |

**Como a decisão 6 muda minhas recomendações:**
1. **Aceito o prazer como objetivo legítimo**, não só como meio. Antes eu tratava jogo apenas como risco a conter. Agora: o app pode ser gostoso de abrir mesmo sem tarefa (passear no mapa, rever uma fase, ouvir a história de novo).
2. **Rejogar é livre e sem ganho.** Fase concluída pode ser jogada de novo pelo prazer, sem XP nem tesouro novo. Isso separa diversão de acumulação.
3. **Fim de sessão muda de tom para adultos:** de "por hoje está ótimo, vá viver" (que soa como lição de casa) para um fechamento leve e opcional. **Para menores, o fim claro fica** (§4.4): criança precisa da moldura do adulto e do app.
4. **A "descoberta fora da tela"** (§9) vira convite divertido, não tarefa: sem checagem, sem registro, sem cobrança.

**Onde a decisão 6 entra em tensão:**

1. **Com a missão ("precisar cada vez menos do app").** Se a pessoa abre pelo prazer, ela usa mais. Minha leitura: a missão fala de **precisar** (dependência, uso para fugir, dificuldade de parar), não de **querer** (como se quer um bom livro ou um jogo de tabuleiro, que ninguém "precisa"). Sucesso passa a ser: **abre porque quer, fecha sem custo, age fora da tela**. Sugiro que o filósofo (g) e o fundador confirmem essa leitura **[F]**. Se ela não for aceita, as duas frases se contradizem e é preciso escolher.
2. **Com os invariantes anti-vício (I3, sem streak).** A tensão é real, mas está no **processo**, não na intenção. Quando "querer abrir" vira meta, a equipe passa a medir retenção, e retenção otimizada leva aos mecanismos vetados quase por gravidade. Salvaguardas:
   - **Proibido usar DAU, tempo de sessão, frequência ou retenção D1/D7/D30 como meta ou critério de sucesso.** Podem ser observados para detectar abuso (uso excessivo), nunca otimizados. **[g], [n]**
   - **Proibido prêmio por abrir o app**, mesmo fixo. Isso é primo da sequência. Recompensa só por concluir Lição (como já está).
   - **Proibido:** evento por tempo limitado, conteúdo que some, vidas ou energia, *autoplay*, notificação de "volte".
   - I3, sem streak, sem ranking e sem níveis nomeados **continuam inegociáveis**. A decisão 6 não os revoga, e eu me oponho a qualquer leitura que os revogue.
3. **Com quem usa o jogo para fugir.** Para adulto deprimido ou ansioso, um mundo bonito e sem exigência pode virar esquiva: jogar em vez de agir, ou em vez de pedir ajuda. O app não pode detectar isso (não avalia risco individual). Mitigação: o Cuidado e a ajuda sempre a um toque, e o currículo continua levando para Missões fora da tela.
4. **Com o tempo da criança.** Entretenimento compete com sono, brincar livre e convivência. Por isso os limites de sessão por faixa (§4.4) **ficam**, mesmo com a decisão 6.
5. **Com fé e emoção.** Entretenimento não alcança a Camada de fé (I7: fé fora do laço do jogo, sem tesouro, sem chefe) nem as Lições de emoção e crise. Sofrimento não é fase de jogo.

**Indicador que proponho para o piloto [H]:** "Consegue parar quando quer?" (pergunta ao adulto e, para 10+, à criança), junto com "fez algo fora da tela por causa do que aprendeu?". Se o prazer subir e a facilidade de parar cair, o jogo passou do ponto.

### 4.6 Sinais de alerta a observar no piloto [H]

Choro ou raiva no chefe; pedir para jogar "só mais um" com insistência; birra ao parar; falar do personagem como amigo que fica triste; medo do personagem ou do chefe; pesadelo; comparação que machuca; dizer que gosta só para agradar. Qualquer um desses **conta como dado do piloto**, não como falha da criança.

---

## 5. Personagens-guia e vínculo parassocial

Crianças formam vínculo forte com personagens; até 7 anos, a fronteira entre fantasia e realidade ainda é porosa. Personagem com falas escritas (sem IA, I15) é risco muito menor que um "mentor" conversacional. Mesmo assim, o roteiro pode criar culpa e dependência.

**O personagem pode:**
- explicar, perguntar sobre **a ideia** ("Por que você acha que o triângulo tem três lados?"), contar a própria história e o que descobriu;
- elogiar **o esforço específico** ("Você testou dois caminhos antes de achar esse.");
- errar e mostrar como corrigiu (Pitágoras também errou);
- dizer até logo de modo neutro ("Até a próxima descoberta.").

**O personagem nunca:**
1. Diz que sente falta, que ficou triste, sozinho ou esperando ("Senti sua falta!", "Achei que você não vinha mais"). Isso é culpa como retenção, vetado pela constituição.
2. Diz que é amigo, melhor amigo ou que gosta da criança mais que dos outros.
3. **Pede ou guarda segredo** ("só entre nós", "não conta pra ninguém"). Esse é padrão de aliciamento; a criança não deve ouvir isso de nenhuma figura de confiança. **Lint obrigatório** sobre as falas. **[b], [n]**
4. Pergunta sobre a vida da criança: casa, família, escola, sentimentos, medo, segredos.
5. Aparece na tela de ajuda ou fala de crise, violência ou perdão. Pode, no máximo, dizer em Lição comum: "Se algo está difícil, toque em Ajuda."
6. Fala por Deus ou como autoridade de fé. Personagem histórico não é guia espiritual; a Camada de fé tem a própria voz [D2].
7. Elogia de modo vazio e constante ("Você é um gênio!"). Elogio de traço fixo piora a reação ao erro; elogio de esforço ajuda [H, evidência de mentalidade de crescimento é modesta].

**Identificação:** na primeira aparição, "Pitágoras viveu de verdade, há muito tempo, na Grécia. Este é um desenho dele, que inventamos para contar o que ele descobriu." Isso ajuda a criança pequena a separar história real de personagem.

**Revisão:** cada fala de personagem para menor passa por revisor de conteúdo **e** por psicólogo (lista de proibidos acima). A escolha e a fidelidade histórica dos personagens fica com os filósofos e o teólogo.

---

## 6. "Conhecer a pessoa" sem provocar revelação (I12)

**Princípio de sempre:** se perguntar, tem de saber responder. O onboarding só pergunta o que o app sabe usar para escolher a Trilha, e cada resposta fica **no aparelho**.

### 6.1 Pode perguntar

| Pergunta | Forma | Para quê |
|---|---|---|
| Faixa de idade | Adulto escolhe a faixa do perfil (6–9, 10–12, 13–17, 18+). **Não** data de nascimento | Conteúdo e ajuda certos; minimização de dados |
| Do que gosta | Cartões com imagem: números, histórias, perguntas, desenhar, natureza, estrelas, construir… | Escolher Trilha e mundo |
| O que quer aprender | Lista fixa de assuntos (os das Trilhas existentes) | Escolher Trilha |
| Por onde começar | 3 a 5 desafios curtos, sem tempo, apresentados como "vamos achar seu ponto de partida" | Escolher dificuldade |

Regras do ponto de partida: para depois de dois erros seguidos; não mostra nota, porcentagem nem "nível N" (nome de nível é veto de F-04/F-07); a pessoa pode trocar a dificuldade depois, sem explicação; o resultado **não é rótulo da pessoa**, é "começamos por aqui".

### 6.2 Não pode perguntar (adulto ou criança)

- Como você está se sentindo, como foi seu dia, você está feliz.
- Com quem mora, como é sua família, seus pais brigam, alguém te trata mal.
- Se tem medo de alguém, se sofre *bullying*, se a escola é difícil.
- Diagnóstico: TDAH, ansiedade, depressão, autismo, "você tem dificuldade de…".
- Fé: se acredita, quanto reza, de que igreja é. Medir fé viola I7 e F-05.
- Renda, dívida em valor, peso, corpo, saúde.

### 6.3 Objetivos para adultos

A lista de objetivos do adulto pode ter "entender minhas emoções" ou "cuidar de mim". Duas regras:
1. **Nenhuma opção que sinalize risco** ("sair de uma relação ruim", "parar de me machucar"). O app não sabe responder a isso numa tela de escolha de Trilha. Esses caminhos ficam na ajuda e no Cuidado, sempre acessíveis.
2. **A escolha de Trilha sensível é dado sensível.** Escolher "emoções" ou "fé" revela algo da pessoa. Essa escolha **não sai do aparelho** (I11), mesmo com Conta. Só Trilhas technē podem ir ao servidor, e só se a arquitetura precisar. **[b]**

---

## 7. Condições para o piloto familiar ser aceitável

Todas são porta de entrada: sem elas, criança não usa o app.

1. **Fechado e pequeno:** só por convite, famílias que o fundador conhece, até cerca de 5 famílias e 12 crianças [H]. Duração definida (por exemplo, 4 semanas), com conversa de fim.
2. **Modo família desligado no build público.** O produto em produção continua com a declaração 18+ (I17). O perfil de menor só existe com a flag ligada, e só um adulto o cria. **[b]**
3. **Nada do menor no servidor:** sem Conta, sem `learning_event`, sem `app_event`, sem Sentry com dados da sessão do perfil menor, sem áudio pedido pela rede. O piloto aprende por **observação dos adultos**, não por métrica. Teste automatizado no molde do teste de I11. **[b], [o]**
4. **Termo do responsável** (simples, uma página) e **assentimento da criança**, na linguagem dela, colhido por **outro adulto que não o fundador**: "Você pode parar quando quiser e ninguém vai ficar chateado." [V jurídico]
5. **Tela de ajuda infantil e jovem** (§3) revisada por psicólogo com CRP com experiência em infância, com contatos conferidos [V].
6. **Conteúdo do §2.2 apenas.** Nada de crise, violência, perdão, luto como Lição. Conteúdo de emoção para menor só com assinatura de CRP. Conteúdo de fé para criança com revisão teológica [D2].
7. **Regras de jogo do §4 e de personagem do §5** implementadas antes, não depois.
8. **Guia do adulto (1 página):** modo da faixa, tempo de sessão, não comparar, não usar como prêmio ou castigo, não prometer nada sobre TDAH, o que fazer se a criança revelar algo (§3.4), sinais de alerta (§4.6).
9. **Critérios de parada:** qualquer revelação de risco → pausa do piloto daquela família e revisão com o psicólogo; sofrimento repetido no chefe, birra intensa ao parar ou medo de personagem → ajuste antes de continuar; criança que não quer mais → sai, sem pergunta.
10. **Sem publicação nem uso dos dados fora da família** sem aprovação de comitê de ética (CEP) [V]. Relato interno para o conselho, sem nome de criança, pode.
11. **Conferência jurídica rápida antes do piloto**, e completa antes de qualquer abertura além do círculo familiar: ECA, LGPD art. 14, Lei 15.211/2025 e orientações da ANPD [V].

---

## 8. Proposta de invariantes para o Modo família (para `n` e `o`)

| Código proposto | Regra | Nível | Teste sugerido |
|---|---|---|---|
| I17 (reescrito) | Público 18+ no produto público. Menor só no Modo família, com perfil criado por adulto no aparelho e flag desligada em produção | 0 | E2E: sem flag, não há como criar perfil de menor |
| IM-1 | Perfil de menor não gera nenhuma requisição com dado do perfil: sem Conta, sem evento, sem Sentry | 0 | E2E no molde de I11, com perfil menor |
| IM-2 | Ajuda em versão por faixa, escolhida no aparelho, mesma URL, offline; nenhum registro da abertura | 0 | E2E offline com perfil de cada faixa |
| IM-3 | Conteúdo com `topic` de crise, violência, perdão, luto ou corpo não abre em perfil menor | 0 | Teste de rota e de pack |
| IM-4 | Chefe sem vidas, sem cronômetro, sem derrota e pulável; tesouro fixo e declarado no conteúdo antes da fase | 0 | Schema: `boss` sem campo de vidas/tempo; `treasure` com conteúdo fixo |
| IM-5 | Nenhum contador de coleção ("X de Y"), nenhum *autoplay* de fase | 1 | Checklist de UI |
| IM-6 | Falas de personagem sem "segredo", "só entre nós", "senti sua falta", "melhor amigo", e sem pergunta sobre a vida pessoal | 0 | Lint de termos sobre falas de personagem (estende RN-58a) |
| IM-7 | Personagem não aparece nas telas de ajuda, crise, violência e perdão | 0 | Teste de renderização |
| IM-8 | Onboarding sem pergunta fora da lista do §6.1; respostas no aparelho | 0 | Lint de schema do onboarding + teste de rede |

A redação final é do linguista (n); a verificação, do engenheiro (o).

---

## 9. Sobre a recomendação inicial do orquestrador

- **Confirmo:** I3 e vetos anti-vício mantidos; chefe sem bloqueio nem perda; tesouro fixo; menor só no aparelho, sob supervisão; falas escritas, sem IA; começar com 2 ou 3 Trilhas.
- **Corrijo:** "sem temas de crise, violência e perdão para crianças" está certo para **Lições**, mas a **tela de ajuda não sai nunca**; ela muda de linguagem. E "sob supervisão de um adulto" precisa de gradação por faixa (§2.1): um adolescente de 15 anos vigiado como uma criança de 7 deixa de usar ou passa a esconder.
- **Acrescento:** tesouro **anunciado antes** (fixo não basta se a animação imita baú surpresa); proibição de "segredo" em fala de personagem; ninguém vê a abertura da ajuda; assentimento colhido por outro adulto.
- **Discordo de um risco implícito:** o mapa futurista com mundos pode virar o centro do produto. A missão diz que sucesso é **precisar cada vez menos do app**. Para criança, isso é ainda mais verdadeiro: o melhor fim de sessão é a criança ir brincar, ler ou conversar com o adulto sobre o que descobriu. Proponho que toda fase termine com uma **descoberta para fazer fora da tela** (contar triângulos na casa, perguntar a alguém "por quê?"), sem registro e sem prêmio.

---

## 10. Linguagem a corrigir ou evitar com crianças

| Evitar | Usar |
|---|---|
| "Derrote o chefe", "vença o medo", "destrua" | "Resolva o enigma do guardião", "o medo avisa; vamos ver o que ele diz" |
| "Errado!", "Fracassou", "Game over" | "Ainda não. Quer uma dica?" |
| "Você é um gênio!" | "Você tentou de dois jeitos. Isso é pensar." |
| "Senti sua falta!", "Volte amanhã!" | "Até a próxima descoberta." |
| "Conte para seus pais" (único caminho) | "Conte para um adulto em quem você confia" + exemplos fora de casa |
| "Deus fica triste quando você…" | Sem medo ou culpa como motivação [D2] |
| "Faltam 3 tesouros!" | Nada. A descoberta não tem contador |

---

## 11. Checklist de aceite antes da primeira sessão com criança

- [ ] Leitura de I17 como "público 18+; menores só no Modo família" assinada pelo fundador [F].
- [ ] Flag do Modo família desligada em produção; teste E2E prova que o build público não cria perfil de menor.
- [ ] Teste de rede: perfil menor não envia nada (IM-1).
- [ ] Ajuda infantil (6–12) e jovem (13–17) revisadas por CRP com experiência em infância; contatos conferidos [V]; offline; sem personagem; sem registro de abertura.
- [ ] Conteúdo restrito ao §2.2; emoção para menor com assinatura de CRP; fé para criança com revisão teológica [D2].
- [ ] Chefe e tesouro conforme §4; personagens conforme §5; lint de falas ativo.
- [ ] Onboarding conforme §6; nada sai do aparelho.
- [ ] Perfil de adulto com PIN no Modo família.
- [ ] Termo do responsável e assentimento colhido por outro adulto [V].
- [ ] Guia do adulto entregue e lido.
- [ ] Critérios de parada combinados com as famílias.
- [ ] Conferência jurídica rápida feita [V].

---

## 12. Pontos [V], [H] e [F]

- **[V]** Texto, vigência e regulamentação da Lei 15.211/2025 (ECA Digital), em especial caixas de recompensa, verificação de idade e mecanismos de engajamento.
- **[V]** LGPD art. 14 e orientações da ANPD para dados de crianças, mesmo em app que não envia dados.
- **[V]** ECA art. 13 (comunicação de suspeita de maus-tratos ao Conselho Tutelar) e a redação correta para o guia do adulto.
- **[V]** CVV 188 atende menores de idade? Horário e canais atuais; Disque 100; Canal de ajuda da SaferNet (nome, endereço, faixa atendida).
- **[V]** Se o piloto familiar precisa de CEP quando não há publicação (minha leitura: não precisa, mas precisa de termo e assentimento).
- **[H]** Tamanhos de sessão por faixa, tamanho do piloto e efeito do mapa por Trilha sobre a comparação entre irmãs e primas.
- **[H]** Efeito do elogio de esforço (a evidência sobre mentalidade de crescimento é modesta e mista).
- **[F]** Confirmar I17 reescrito (§1); pausa por tempo de uso como sugestão ou trava (§4.4); idade mínima de 6 anos; quem colhe o assentimento; leitura da missão como "querer, não precisar" e proibição de métricas de retenção como meta (decisão 6, §4.5).
