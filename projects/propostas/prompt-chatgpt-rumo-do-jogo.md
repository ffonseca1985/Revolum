# Para onde o jogo do Evolum deve ir

Data: 12/12/2026. Estado de referência: Revisão 3.2.1 da especificação (rodada `2026-12-08-mundo-de-ideias`), commit `8b2d24f`.

O documento tem três partes:

1. **Prompt para o ChatGPT.** Para que serve, o que fazer com a resposta e o bloco para copiar e colar.
2. **Opinião do Claude.** Para onde eu levaria o jogo e o Mapa, e o que falta para as pessoas voltarem por vontade própria.
3. **Conversa com a outra sessão.** O que a sessão "Mapa, filósofos e realismo do mundo" respondeu.

---

## 1. Prompt para o ChatGPT

**Para que serve.** O conselho do Evolum é feito de agentes de IA (skills do Claude Code) que leem os mesmos documentos e tendem a concordar entre si. Este prompt pede uma **opinião de fora**, de um modelo que nunca viu o projeto, sobre o rumo do jogo. Por isso ele explica tudo do zero: o produto, o público, como é construído, quem decide, o que já foi decidido e o que não pode mudar.

**O que fazer com a resposta.** Colar a resposta inteira numa sessão do Claude Code no repositório. Ela entra como mais uma voz ("o sábio é aquele que aprende com todos"): o conselho lê, o arquiteto de sistemas (f) integra, o guru (m) confere a coerência, o linguista (n) escreve na especificação o que o fundador aprovar e o engenheiro (o) verifica. Nada da resposta vira código direto.

**Como usar.** Copie o bloco inteiro e cole numa conversa nova. Se o ChatGPT perguntar algo, responda a partir das seções 2 e 3 deste documento ou da especificação.

```text
Você é um game designer sênior com experiência em jogos educacionais, jogos "cozy"
(A Short Hike, Alto's Odyssey, Journey, Sky, Monument Valley, Messenger da Abeto) e
produtos de aprendizagem de massa (Duolingo, Khan Academy, Brilliant). Também entende
de design ético: sem dark patterns, sem compulsão, sem recompensa variável.

Quero sua opinião franca sobre PARA ONDE O JOGO DO MEU PRODUTO DEVE IR. Leia o contexto
inteiro antes de responder: você não sabe nada do projeto, e tudo o que precisa está
abaixo. Se achar que uma regra minha atrapalha, diga qual, por quê e o que perderia ao
quebrá-la, mas não proponha nada que a quebre sem marcar isso com clareza.

=== 0. POR QUE ESTOU TE PERGUNTANDO ===
O produto é construído por um fundador sozinho, com agentes de IA (Claude Code) que
escrevem o código, e guiado por um "conselho" de 22 especialistas que também são
agentes de IA (seção 7). Esse conselho lê os mesmos documentos e tende a concordar
consigo mesmo. Quero uma voz de fora, sem esse viés, sobre uma pergunta só: como
transformar o que existe num jogo que as pessoas queiram jogar, sem trair as regras.

Sua resposta não vira código direto. Ela vai ser lida pelo conselho como mais um
parecer, conferida contra as regras e, se o fundador aprovar, escrita na especificação
e testada. Por isso: seja concreto, diga o custo de cada ideia e marque com clareza o
que respeita, tensiona ou quebra cada regra.

=== 1. O QUE É O EVOLUM ===
O Evolum é uma "escola da vida" gratuita, em português do Brasil, de identidade
judaico-cristã declarada e hospitalidade radical: a fé está à vista, mas nunca é
condição de acesso nem é medida. Missão em cinco linhas:
1. Escola da vida gratuita, judaico-cristã declarada, hospitalidade radical.
2. Para adultos que a escola deixou para trás: contas do dia a dia, dinheiro, golpes,
   direitos, saúde, emoções e comunicação.
3. Um currículo de 21 dias, levado a pequenos grupos por facilitadores, com um app leve
   que também serve a quem estuda sozinho.
4. Oferece a Escritura e a comunidade sem medir a fé de ninguém.
5. Sucesso é a pessoa agir fora da tela e precisar cada vez menos do app.

Regra fundamental do projeto: "O sábio é aquele que aprende com todos" (Pirkei Avot
4:1). Limite: aprender com todos não é adorar com todos.

É um PWA (app web instalável), leve, que funciona offline em Android de entrada.
A pessoa começa como Visitante, sem conta. Não há receita, anúncio nem venda.

Regra de ouro do jogo: "querer, sim; precisar, não". Prazer dentro, nenhum anzol fora.

=== 2. VOCABULÁRIO (cada termo tem um sentido só) ===
- Trilha: um percurso de conteúdo (ex.: "Renovar a Mente", 21 Dias). No Mapa, cada
  Trilha é uma Região.
- Dia ou Parada: uma unidade de uns 5 minutos (Microlição + Itens + Missão).
  "Dia" é o nome no conteúdo; "Parada" é o mesmo Dia visto no Mapa.
- Trecho: uma fase de uma Região, com nome de lugar; termina num Guardião.
- Item: um exercício. Microlição: a explicação curta antes dos Itens.
- Missão: uma tarefa para fazer FORA da tela (ex.: conferir o preço por quilo no
  mercado). A pessoa responde "Fiz", "Tentei" ou "Não deu"; nada se perde.
- Guardião: o último Dia de um Trecho, com moldura de história (cenário ou armadilha,
  ex.: o golpe). Não é chefe com vida: não há derrota.
- Tesouro: uma ferramenta para a vida, guardada ao concluir o Guardião
  (ex.: "Pare, confira, conte"). Igual para todos, anunciada antes.
- Descoberta: uma frase fixa que cada Dia entrega ao terminar.
- Caderno de descobertas: onde ficam Tesouros, Descobertas e o que a pessoa escolhe
  "Levar comigo". Só no aparelho.
- Árvore (Minha Árvore): a imagem do crescimento da pessoa (Água, Raízes, Galhos,
  Folhas). Nunca regride, nunca mostra número.
- Jardim: o lugar da fé, ao lado da Árvore. Muda só com a fé aberta e nunca entra no
  progresso.
- Camada de fé: blocos opcionais de Escritura recontada e tradição, sempre visíveis
  para adulto, sempre puláveis, nunca medidos.
- Guia: personagem que explica na Lição. Só três: Pitágoras, Sócrates e o Protagonista.
- Protagonista ou viajante: o personagem da pessoa no planeta.
- Encontro: parar perto de um filósofo no planeta e ouvir uma lição de vida.
- Fatos e projeção: o app só guarda fatos ("Dia 3 feito", "Missão 3 feita"). Árvore e
  Mapa são calculados desses fatos por funções puras: mesma sequência de fatos, mesmo
  desenho, qualquer que seja a data.
- Facilitador, Turma, Círculo: quem leva o currículo, o grupo e o encontro presencial.
- Revisor: especialista humano que assina o conteúdo do seu domínio (psicólogo,
  teólogo evangélico, revisor judeu com veto, educador matemático etc.).
- Modo calmo: preferência que desliga todas as animações.
- Perfil de menor e Modo família: crianças só num teste familiar fechado, só no
  aparelho, sem conta, criadas por um adulto com PIN.

=== 3. PARA QUEM ===
- Jéssica, 31, mãe solo, operadora de caixa, periferia de São Paulo, Android com memória
  cheia, plano controle, 1h10 de ônibus, nome negativado. Quer sair do vermelho, não cair
  em golpe, ter paz.
- Dona Lúcia, 62, aposentada, interior de Minas, lê devagar, usa WhatsApp por áudio,
  alvo frequente de golpe.
- Carlos, 20, entregador de app, Recife, dificuldade com matemática e leitura, sem
  religião. Quer "ficar mais esperto" e passar em processo seletivo.
- Facilitador: pastor de periferia, coordenadora de ONG ou técnica de CRAS, que leva o
  currículo a pequenos grupos (Turma) em encontros presenciais (Círculo).
- Teste familiar fechado: crianças (8 a 12) e jovens (13 a 17), só no aparelho, sem
  conta, com um adulto Responsável.

=== 4. CONTEÚDO QUE EXISTE HOJE ===
Temas: contas do dia a dia, dinheiro, golpes (Pix, falso parente), direitos, saúde,
emoções (psicoeducação segura, sem diagnóstico), comunicação, raciocínio, filosofia
prática e a Camada de fé (Escritura recontada, nunca versículo gerado por IA).

Trilhas (cada uma vira uma Região do Mapa):
- Renovar a Mente (adulto, 21 Dias; 7 escritos): "Contas de cabeça", "Golpes de Pix e
  do falso parente", "Pensamento não é fato", "Preço por quilo e desconto", "Para onde
  vai meu dinheiro", "Para que servem as emoções", "Descanso possível".
- Raciocínio (adulto, jovem e 10 a 12; 6 Dias).
- Raciocínio "pedrinhas" (8 a 12; 6 Dias).
- Perguntar (filosofia com Sócrates; 10 a 17; 6 Dias).
- Conviver (habilidades sociais; 8 a 17; 6 Dias).
- Antes de clicar (golpes para jovens de 13 a 17; 6 Dias).
- Histórias de heróis da fé ("Gente que voltou": José, Amós, Isaque etc.), em rascunho.

Quase tudo está em rascunho. Nenhum conteúdo sensível é publicado sem assinatura de um
Revisor humano do domínio, e os Revisores ainda estão sendo nomeados. Isso faz a
produção de conteúdo ser lenta: é o gargalo real do projeto, não o código.

=== 5. TELAS E MECÂNICAS (o que já está construído ou prototipado) ===
Navegação: quatro abas, Hoje, Mapa, Minha Árvore, Eu. Pílula branca "Ajuda", sempre no
mesmo lugar, que abre a tela de crise offline e sem login.

- Hoje: saudação neutra; botão grande para a próxima Parada sugerida; Missão em
  andamento; Constância semanal (sem streak, sem dias perdidos).
- Mapa: a Árvore e o Jardim no centro. Em volta, uma Região por Trilha. Cada Região tem
  Trechos e Paradas num caminho sinuoso. Nenhuma Parada é trancada: todas abrem.
  Estados: nova, em andamento, feita. Uma Parada tem a marca "Sugerida". Decidido:
  dentro da Região aparece um destino escrito como capacidade na vida ("Você sabe
  conferir um Pix antes de pagar") e "faltam N paradas". Sem pontos. Há uma lista
  acessível equivalente.
- Planeta 3D (camada opcional sobre o Mapa, atrás de flag): uma pequena esfera em CSS
  e SVG (sem WebGL), com o viajante no topo, o mundo girando sob os pés, ruas, casario
  colonial, árvores e marcos de cada Trilha. Minimapa no canto, no estilo dos jogos de
  corrida (casa, Regiões e filósofos; tocar leva até lá). Viajante com braços e pernas
  articulados em SVG. Com Modo calmo ou "reduzir movimento", aparece o Mapa plano.
  Nada do planeta é gravado. Inspiração: Messenger, da Abeto.
  Limite de hoje: os lugares do planeta são fixos e não mudam com o progresso.
- Encontros: filósofos parados na rua (Pitágoras, Sócrates; Aristóteles, Sêneca e
  Epicteto na fase 2). Perto de um, "Ouvir": uma lição de vida num balão, com
  "Para levar" e "Levar comigo". Figuras bíblicas e sábios judeus podem falar, mas só
  o próprio dito ou a passagem, recontada, com a fonte, nunca fala inventada. O
  filósofo fala sozinho quando o viajante chega perto; a figura de fé só fala quando a
  pessoa toca. Limite de hoje: um dito por filósofo e só dois filósofos; depois de
  ouvir uma vez, acabou.
- Lição (Dia): Abertura curta (gancho, às vezes de fonte bíblica ou da tradição
  judaica), Microlição com Guia (balão marcado "fala imaginada"), Itens, "Não sei"
  sempre disponível, pista em três degraus, sem cronômetro. Modos de resposta
  dinâmicos: reta numérica para contar pulando, bandeja de notas e moedas para montar
  troco. Os Itens de matemática são gerados por motor determinístico (template +
  semente), nunca por IA.
- Fim natural: "Você praticou: {competências}", Folhas novas na Árvore, Descoberta do
  Dia, cartão "Agora, fora da tela" com a Missão, e "Por hoje está bom? Até a
  próxima." Sem autoplay da próxima Parada.
- Guardião: mesmo player da Lição, com moldura de história e Tesouro anunciado antes
  ("Ao concluir, você guarda: Três perguntas de bolso"). Sem vidas, sem derrota, sem
  pontuação; pode ser pulado e retomado. Concluir só com "Não sei" também guarda o
  Tesouro. Nunca é pessoa, povo, pecado, emoção ou figura bíblica.
- Minha Árvore: cresce com fatos (Dia feito, Missão feita). Nunca regride, murcha ou
  mostra número.
- Eu: Caderno de descobertas, "Levar comigo", Espaço pessoal (só no aparelho),
  preferências (Modo calmo, cronômetro desligado por padrão), Perfis.
- Mochila (primeira entrada): até 4 telas puláveis (interesses e objetivos de listas
  fechadas) e uma Prova de porta opcional (até 3 perguntas, sem nota) que sugere por
  onde começar.
- Rejogar: Parada feita pode ser jogada de novo pelo prazer, sem gravar nada.
- Missões: sempre com variante sem custo, sem sair de casa e sem contato obrigatório.
  "Não deu" sem perda. Descanso escolhido conta como dia praticado.
- Visual: "futurista animado" (vetor, luz, camadas, parallax, partículas). O fundador
  recusou pixel art.

=== 6. COMO O PRODUTO É CONSTRUÍDO ===
- Equipe: um fundador, sem time de engenharia, sem artista, sem game designer. O código
  é escrito por agentes de IA (Claude Code) a partir de uma especificação escrita.
- Especificação: um documento único (PRD) com glossário, 48 invariantes (I1 a I48),
  requisitos (RF), regras de negócio (RN), modelo de dados e plano em etapas. Se o
  código e a especificação divergem, vale a especificação. Decisões do fundador
  prevalecem sobre ela.
- Invariantes viram testes: as regras de "Nível 0" (seção 9) quebram o build se forem
  violadas (lint, testes de propriedade com 1.000 sequências, E2E que inspeciona cada
  requisição de rede).
- Stack: Next.js (PWA), TypeScript, PostgreSQL com Drizzle, Turborepo com um pacote por
  domínio, offline com service worker, Vercel. Orçamento de bundle medido no CI.
- Conteúdo é código: arquivos YAML/MDX no repositório, validados por schema; o CI só
  publica o que tem assinatura do Revisor do domínio. Rascunho nunca vai para produção.
- O repositório é público. Nada de dado pessoal, nem texto bíblico licenciado (por isso
  o texto é recontado).
- Estado: base técnica, Lição, Mapa plano, Árvore, Guardião, Guias e o protótipo do
  planeta prontos ou em curso. Conta, sincronização e Turma digital estão pausadas até
  depois do teste com gente real.
- Próximos marcos:
  (a) "fase 0": 5 a 8 adultos do público real, recrutados por um parceiro (um grupo de
      igreja de periferia e um não confessional), usam o app por 3 a 4 semanas, com
      duas versões para comparar: "jornada sóbria" × "jogo";
  (b) teste familiar fechado com crianças, em paralelo;
  (c) "P9": rodada do conselho que lê os resultados, lidos antes por alguém de fora, e
      decide o que continua. Há gatilhos de parada escritos antes do teste, e uma data
      limite fixa (06/03/2027) sem prorrogação.
- O caminho crítico não é código: são Revisores humanos nomeados, conteúdo assinado e
  o parceiro da fase 0.

=== 7. QUEM DECIDE: O CONSELHO (SKILLS) ===
Cada conselheiro é uma "skill": um arquivo de instruções que dá a um agente de IA um
papel fixo, as fontes que deve ler, o que deve proteger e o formato do parecer. O
fundador convoca os que o tema pede; os pareceres ficam gravados no repositório. São 22:

Produto e técnica
- (a) Produto: escopo do MVP, prioridade, personas, métricas, diferenciação de Duolingo
  e Habitica.
- (b) Arquitetura de software: stack, banco, offline, privacidade (LGPD), custos.
- (c) UX/UI: telas, fluxos, acessibilidade WCAG 2.2 AA, aparelho fraco, padrões
  proibidos de gamificação.
- (p) Matemático: numeracia funcional, níveis N0 a N6, motor de Itens determinístico.

Fé e tradição
- (d1) Cabalista: Sefirot, termos hebraicos, risco de apropriação; tem poder de veto
  sobre conteúdo judaico, junto com o Revisor judeu.
- (d2) Teólogo e pastor cristão: graça × desempenho, uso de versículos, nada de
  teologia da prosperidade, evangelizar sem manipular.
- (t) Sábio da Torá e do Talmud: estudo fixo no lugar de streak, chavruta (estudar em
  dupla), "lishmá" (estudar pelo valor, não pelo prêmio), o que não apropriar.
- (u) Contemplativo cristão: oração, silêncio, descanso; a prática de fé fica fora de
  qualquer mecânica de jogo.
- (hb) Guru bíblico: heróis da fé ("Gente que voltou"), microlições bíblicas.

Filosofia
- (d3) Filósofo grego: o que se pode ensinar ou medir num app; virtude × pontos.
- (e) Filósofo do mundo: não culpar o indivíduo por problemas estruturais; direitos;
  neutralidade partidária.
- (g) Filósofo da aplicabilidade: o meio (app gamificado) serve ao fim (agir fora da
  tela)? Condições de fracasso, critérios de parada.

Saúde e vida
- (r) Psicólogo clínico: emoções, crise, violência, perdão, pessoas vulneráveis à
  gamificação (TDAH, compulsão, depressão), menores.
- (i) Médico, (l) Nutricionista, (j) Educação física: limites de saúde, não
  diagnosticar, não prescrever.
- (q) Comunicação: escuta, assertividade, conflito; crítica do que da PNL é mito.
- (h) Analista social: quem de fato é alcançado, barreiras (dados, leitura, tempo),
  desenho do piloto, parcerias com igrejas, ONGs e CRAS.

Síntese e verificação (sempre nesta ordem, depois dos pareceres)
- (f) Arquiteto de sistemas: integra os pareceres, decide conflitos, transforma
  convergências em invariantes.
- (m) Guru da coerência: confere se tudo bate com a visão, o manifesto e a intenção
  original do fundador; lista o que manter, cortar ou corrigir.
- (n) Linguista: escreve a especificação sem ambiguidade (glossário, RF, RN, testes).
- (o) Engenheiro de verificação: procura contradições e lacunas não testáveis e diz se
  uma etapa pode começar.

Ferramentas de apoio (não são conselheiros)
- Orquestrador do conselho: escolhe quem convocar e em que ordem.
- Painel de avaliadores: pessoas simuladas, de uma criança de 8 anos a uma idosa de 62,
  que usam o app no navegador e dizem o que travou e o que encantou.
- Guia de arte e movimento: regras do visual e das animações (só CSS, SVG, Canvas 2D e
  Web Animations API; Modo calmo).

Fluxo de uma decisão: pergunta do fundador → pareceres em paralelo → f integra →
g pergunta se se sustenta → m confere coerência → fundador decide → n escreve na
especificação → o verifica → agentes implementam com testes.

=== 8. DECISÕES JÁ TOMADAS (08/12/2026; não reabra sem dizer por quê) ===
1. Jornada SEM pontos: destino como capacidade na vida, fases (Trechos), Guardião no fim
   de cada fase e "faltam N paradas". Pontos foram considerados e recusados.
2. Sábios no planeta, em forma estreita: só o próprio dito ou a passagem, recontada,
   com a fonte, nunca fala inventada.
3. Cabalá nas Aberturas: só para adulto, depois, com Revisor judeu nomeado (o conselho
   preferia deixar fora).
4. Mapa em camadas: Mapa plano é a base; o planeta 3D é uma camada desligável, medida
   em Android fraco antes de ir para alguém de fora.
5. Ajuda: pílula branca "Ajuda", sempre no mesmo lugar, sem animação.
6. Roupa do avatar: só depois do teste com o público real.
7. Escopo: "tudo junto" (planeta 3D, sábios e lição dinâmica em paralelo). O conselho
   recomendou congelar e fazer uma frente por vez; o fundador decidiu o contrário.
8. Fase 0 com dois grupos (igreja de periferia e não confessional), para comparar.

=== 9. REGRAS INVIOLÁVEIS (NÍVEL 0, TESTADAS NO BUILD) ===
- Nenhum conteúdo bloqueado por dinheiro, moeda ou desempenho. Todo Dia publicado abre.
- Sem recompensa variável ou aleatória: nada de sorteio, raridade, baú, "surpresa".
  Tesouros e Descobertas são fixos, iguais para todos, anunciados antes, entregues por
  conclusão, nunca por acerto.
- Sem moeda, loja, carteira, pedidos. XP existe no banco mas está congelado: nenhuma
  tela mostra pontos.
- A Árvore e o Mapa nunca regridem; nenhum número na Árvore nem no Mapa (exceção
  decidida: "faltam N paradas" dentro da Região). O Mapa é projeção pura dos fatos.
- Nada depende de dias seguidos, ausência, tempo de uso ou de abrir o app. Nada por
  tempo limitado. Tempo de sessão e retenção nunca são meta.
- Sem streak, ranking, ligas, níveis nomeados, conquistas por tempo de uso. Avatar e
  roupa só depois do teste com o público real (grátis, sem loja, nunca por desempenho).
- Fé nunca gera recompensa, métrica ou progresso; a Camada de fé é sempre visível e
  sempre opcional; não é Região, não tem Guardião, Tesouro, som nem contagem.
- Emoção, fé, saúde e reflexão ficam só no aparelho. Sem analytics de terceiros.
- Nenhuma pergunta aberta que leve a pessoa a revelar risco; nenhuma escala clínica.
- Sem IA generativa no produto (nem mentor, nem versículo, nem correção). Sem
  notificação push, SMS, WhatsApp.
- Sem comunidade digital, chat ou comentários (a comunidade é presencial: Turma e
  Círculo). Sem botão de compartilhar.
- Técnica: sem motores de jogo nem bibliotecas de animação (Three, Pixi, Phaser, GSAP,
  Lottie, Rive, Framer Motion) e sem View Transitions API. Movimento só com CSS, SVG,
  Canvas 2D e Web Animations API. Orçamento de bundle apertado. Modo calmo desliga
  todas as animações. O botão "Ajuda" nunca espera animação. Sem música.
- Guias permitidos: Pitágoras, Sócrates e o Protagonista. Nenhuma figura bíblica como
  mascote ou guia; Jesus, Deus e anjos nunca como personagem.
- Para crianças: nada de emoção, crise, perdão, luto, corpo; golpe só "desconfie de
  quem pede senha ou foto", e só de 10 a 12 anos.

=== 10. O PROBLEMA ===
O fundador sente que o produto ainda parece "lições com um mapa em volta", e não um
jogo. Ele pediu: mundo de ideias (sensação de Pequeno Príncipe: um viajante que vai de
pequeno mundo em pequeno mundo e sempre volta para casa), planeta 3D, sábios falando em
balão, lições mais dinâmicas, um destino claro ("onde quero chegar e quanto falta"),
e um mundo que cresce por demanda conforme o conteúdo cresce.

Quero que o Evolum seja um jogo dinâmico em que as pessoas entrem e VOLTEM porque vale
a pena, sem anzol, sem culpa e sem compulsão, e que leve a pessoa a agir na vida.

Restrições reais que sua resposta precisa respeitar: uma pessoa e agentes de IA; nenhum
artista; conteúdo lento por causa da revisão humana; poucas semanas até a fase 0;
celulares fracos com pouca memória e dados caros.

=== 11. O QUE QUERO DE VOCÊ ===
Responda em português do Brasil, com títulos curtos e numerados como abaixo, para eu
poder levar cada parte ao conselho:

1. Diagnóstico: por que, com essas regras, o produto pode parecer pouco "jogo". Seja
   específico (o que falta no loop, no feedback, na variedade, na narrativa).
2. Três direções possíveis para o jogo (ex.: "mundo que se reconstrói com o que você
   aprende", "jornada narrativa por capítulos", "jogo de dupla/grupo para o Círculo"),
   cada uma com: fantasia central, loop de 5 minutos, loop da semana, loop do mês,
   como o Mapa/planeta evolui, custo de produção de conteúdo e de arte (para uma pessoa
   sem artista), riscos. Recomende UMA e diga por quê.
3. O Mapa: como deve evoluir do mapa plano atual até o planeta, o que cada Região deve
   ser (que lugar, que cena da vida real da Jéssica, da Dona Lúcia e do Carlos), como
   mostrar progresso sem número e sem tranca, e como o mundo cresce quando uma Trilha
   nova é publicada.
4. Retenção saudável: o que faz alguém voltar amanhã e daqui a um mês SEM streak,
   notificação, sorteio, pontos ou ranking. Liste mecanismos concretos e marque, para
   cada um, qual regra acima ele respeita ou tensiona.
5. Requisitos: lista priorizada (Precisa / Deveria / Pode / Não fazer) do que o Evolum
   precisa ter para ser um jogo dinâmico, incluindo conteúdo, arte, movimento, som,
   feedback ("juice") possível só com CSS/SVG/Canvas 2D, desempenho em Android fraco,
   acessibilidade e Modo calmo.
6. O que cortar ou adiar: o que no plano atual parece esforço com pouco retorno. Diga
   se concorda com a decisão "tudo junto" (seção 8, item 7) ou com o conselho.
7. Experimentos para a fase 0 com 5 a 8 adultos reais: 3 a 5 hipóteses testáveis, o
   que medir sem medir tempo de sessão, e o critério para matar uma ideia.
8. Referências: jogos ou apps concretos que fazem bem cada coisa que você recomendar,
   e o que exatamente copiar da mecânica (não da arte).
9. Para o conselho: para cada proposta sua, qual conselheiro da seção 7 deveria
   revisá-la primeiro e por quê, e as 3 perguntas que você faria ao fundador.

No fim, uma tabela com todas as suas propostas: proposta | respeita, tensiona ou
quebra regra (qual) | custo (baixo, médio, alto) | quando (antes ou depois da fase 0).

Não me elogie. Se uma ideia do fundador for fraca, diga. Se minhas regras inviabilizam
um jogo de verdade, diga onde e proponha a menor mudança possível.
```

---

## 2. Opinião do Claude: para onde o jogo deve ir

### 2.1 O diagnóstico

O Evolum já tem as peças de um jogo (Mapa, Trechos, Guardião, Tesouro, Descoberta, Guias, planeta). O problema não é falta de 3D. O problema é que **nada no mundo muda por causa do que a pessoa aprendeu**. Hoje a Parada acende e a Árvore ganha folha. São marcas de "concluído", não consequências. Um jogo prende quando a ação tem efeito visível num mundo que a pessoa entende.

Antes de propor, uma correção de premissa. O pedido "entrem e fiquem" esbarra em I46 e na medida de sucesso ("precisar cada vez menos"). A meta certa é **voltar porque vale**, não **ficar**. Isso muda o desenho: o jogo deve ser curto e denso, e dar vontade de voltar amanhã com uma história para contar, não de ficar mais 20 minutos.

### 2.2 A direção que eu escolheria: "o bairro que se acende"

O planeta deixa de ser um céu de ideias abstrato e vira **um bairro da vida da Jéssica**, em escala de brinquedo. Cada Trilha é um lugar que ela reconhece:

| Trilha | Lugar no planeta | O que a pessoa "conserta" ao aprender |
|---|---|---|
| Renovar a Mente (dinheiro) | Feira e mercadinho | Placas de preço por quilo aparecem; a balança passa a funcionar |
| Golpes (Renovar, Antes de clicar) | Ponto de ônibus, celular gigante, agência | Um farol acende na esquina onde mora o golpe |
| Perguntar | Praça (a ágora), onde Sócrates fica | Bancos aparecem na praça; mais gente para conversar |
| Conviver | Pátio e varanda das casas | Janelas se abrem; vizinhos acenam |
| Raciocínio | Oficina e caminhos com pedras | Pontes e atalhos se montam |
| Casa (Árvore e Jardim) | O centro, para onde o viajante sempre volta | A Árvore cresce; o Jardim muda só com a fé, fora do progresso |

Por que esta direção:

- **Respeita os invariantes sem esforço.** O bairro é uma projeção pura dos fatos (como `projectMap`): só cresce, é igual para todos com a mesma sequência de fatos, não depende de data. Nada tranca: todas as ruas são visitáveis desde o início, só que apagadas.
- **Dá o "quanto falta" sem número.** A pessoa vê a feira meio montada. O "faltam N paradas" decidido em DF-1 fica dentro da Região, como placa de obra.
- **Liga o jogo à vida.** O Tesouro é a ferramenta que acende o lugar ("Pare, confira, conte" acende o farol do golpe). A Missão fora da tela é o que faz o viajante voltar para casa com algo.
- **Cresce por demanda.** Trilha nova publicada = lote novo no bairro, com obra. Isso responde ao pedido 12 sem construtor complexo: basta o bloco `world:` no YAML da Trilha.

### 2.3 Os três loops

- **5 minutos (o Dia).** Abertura curta → Lição com manipulação (reta numérica, bandeja de troco, arrastar, montar), não quiz de alternativa → Fim natural → o lugar acende um pouco, com animação curta (desligada no Modo calmo).
- **Semana (o Trecho).** Destino escrito como capacidade ("Você sabe conferir um Pix antes de pagar") → Guardião como **situação realista** (a mensagem do falso parente chega; você conduz a conversa), não prova → Tesouro entregue como ferramenta de bolso.
- **Mês (a Missão e o Círculo).** A pessoa volta para contar "fiz" ou "não deu" (ambos valem) e isso, não o tempo de tela, é o que mais acende o bairro. No grupo, o Facilitador usa o Guardião da semana como dinâmica do Círculo.

### 2.4 A maior alavanca ainda não usada: jogar em dupla

O que mais traz alguém de volta sem anzol é **outra pessoa**. O Evolum já tem a regra fundamental ("aprende com todos"), a chavruta do conselheiro t e o Círculo presencial. Proposta: **modo "Jogar em dupla"** no Guardião, num celular só, passando a vez (sem conta, sem rede, sem placar). Serve à Jéssica com a filha, à Dona Lúcia com a neta e ao Círculo. Não fere I11, I35 nem I46, porque nada sai do aparelho.

### 2.5 Requisitos para virar jogo dinâmico (em ordem)

**Precisa**
1. **Ritmo de conteúdo.** É o gargalo real. Renovar a Mente tem 7 de 21 Dias; nenhum Dia publica sem assinatura de Revisor. Sem um Trecho novo por semana durante a fase 0, nenhum mapa salva a retenção. Isso é decisão de gente (Revisores nomeados), não de código.
2. **Lições com manipulação** em todos os Dias de dinheiro e raciocínio (já começou com RN-163). É o que mais muda a sensação de "jogo" por real gasto.
3. **Consequência visível no mundo** (o bairro que se acende), com feedback curto: brilho, som curto de toque, partícula leve. Só CSS, SVG e Web Animations API, dentro do orçamento de bundle.
4. **Destino e fases legíveis** (DF-1): cada Região diz aonde leva, em linguagem de vida.
5. **Guardião como situação**, não como lista de Itens com moldura.
6. **Desempenho no Android de entrada** medido antes de ligar o planeta para alguém de fora.

**Deveria**
7. Modo "Jogar em dupla".
8. Encontros que reagem ao que a pessoa já fez (Sócrates pergunta sobre a Parada que ela acabou de fazer), com variação determinística, nunca sorteada.
9. Voltar da Missão como momento de jogo: o viajante chega em casa, e a pessoa diz "fiz" ou "não deu".

**Pode (depois)**
10. Avatar e roupa (depois de P9, como decidido).
11. Planeta 3D completo com ruas giratórias.

**Não fazer**
Pontos, streak, sorteio, notificação e ranking. E nada de planeta 3D antes de existir conteúdo para enchê-lo: mundo bonito e vazio é a pior primeira impressão.

### 2.6 Onde eu discordo do rumo atual

- **DF-7 ("tudo junto") é o maior risco.** Planeta 3D, Encontros, Lição dinâmica e construtor em paralelo, com um fundador e agentes, competem com o caminho crítico (conteúdo assinado, fase 0, D-5 em 06/03/2027). O conselho recomendou congelar, e eu concordo. Se for para escolher uma frente: **Lição dinâmica primeiro**, porque cada minuto do usuário passa ali; o planeta é visto por segundos.
- **O planeta abstrato ("céu de ideias") não conversa com a Jéssica.** Ela não sonha com asteroides; ela pega ônibus e vai à feira. A sensação de Pequeno Príncipe pode ficar no tom (o viajante, a casa, a volta), mas o lugar tem de ser reconhecível.
- **Medir a coisa certa na fase 0:** "voltou para contar a Missão", "começou outro Trecho na semana seguinte" e entrevista. Nunca tempo de sessão (I46).

---

## 3. Conversa com a outra sessão

Mensagem enviada em 12/12/2026 à sessão "Mapa, filósofos e realismo do mundo". Resposta dela, resumida:

**O que ela está mudando agora** (só em `apps/web/lib/screens/planet/**`, sem commit, a pedido do fundador em 12/12):
- minimapa no canto, no estilo dos jogos de corrida (casa, Regiões e filósofos; tocar leva até lá);
- filósofos maiores, com o visual dos Guias; o viajante para ao lado deles em vez de cobri-los;
- viajante com braços e pernas articulados (esqueleto 2D em SVG com CSS, só enquanto anda);
- casas maiores, no estilo do casario colonial, e planeta maior.

**Já decidido, não reabrir:**
- o planeta só aparece com as flags ligadas;
- Modo calmo e "reduzir movimento" mostram o Mapa plano;
- nada do Mapa é gravado;
- sem bibliotecas de animação ou de jogo (§11 item 23);
- o filósofo fala sozinho; a figura de fé só fala quando a pessoa toca;
- sem "Ver como lista" no planeta (decisão do fundador de 09/12).

**Os três maiores buracos, na opinião dela:**
1. O planeta não dá razão para explorar: os lugares são fixos e não mudam com o progresso. Falta um "o que mudou desde a última vez" que venha só da projeção, sem depender de tempo.
2. Os Encontros são rasos: um dito por filósofo e só dois filósofos. Depois de ouvir, acabou.
3. Não existe o laço "agir fora da tela → o mundo reage". Uma Missão feita poderia acender algo no planeta (por conclusão, nunca por dias seguidos).

**Onde concordamos.** Os três buracos são os mesmos que a seção 2 aponta: o bairro que se acende (buracos 1 e 3), Encontros que reagem ao que a pessoa fez (buraco 2) e a Missão como o que mais acende o mundo (buraco 3). Os pontos 1 e 2 já entraram no prompt como "limites de hoje".

**Um cuidado para o "o que mudou desde a última vez".** O app pode comparar o que o aparelho mostrou na última vez com a projeção de agora: são duas listas de fatos. Ele não deve dizer quanto tempo passou nem usar data, para não ferir I46. Isso precisa de RN própria, escrita por n.

**Para a sessão do planeta:** o "bairro que se acende" (seção 2.2) cabe na camada atual sem estado novo. Cada lugar desenha um estado (apagado, meio aceso, aceso) calculado por `projectMap` a partir de Paradas feitas, Tesouros e Missões. Isso precisa passar pelo conselho antes de virar código, por causa de I5, I38 e da Missão como fato.
