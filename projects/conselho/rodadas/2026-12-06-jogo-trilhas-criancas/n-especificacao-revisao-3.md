# Parecer (n): Especificação, Revisão 3. Documento de mudanças sobre a Revisão 2.1

> **Papel:** linguista da língua portuguesa e analista de sistemas (n), autor da especificação.
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`.
> **Pergunta respondida:** como a especificação incorpora as decisões do fundador de 06/12/2026 (crianças e jovens num teste familiar; conhecer a pessoa antes; Trilhas em matriz; cara de jogo com mapa, Guardião, Tesouro e Descoberta; personagens-guia; entretenimento), as três respostas ao parecer x (um app só com tipo de Perfil; XP fora da tela; uma metáfora só) e a confirmação final sobre o XP ("congelar, não remover"), e qual é o plano de implementação a partir de E0 a E6 já construídas.
> **Fontes lidas:**
> - `00-pergunta-e-decisoes.md` inteiro, inclusive a nota de que o estilo visual ficou em aberto [F], a decisão delegada sobre o XP, a **confirmação do fundador sobre o XP** (congelar, não remover), que prevalece sobre a decisão delegada, e as **respostas do fundador às decisões FJ do guru** (FJ-03, FJ-22, FJ-02 e FJ-06 respondidas; FJ-21, FJ-23 e FJ-15/FJ-10 ainda abertas). As respondidas são tratadas aqui como decididas (§13.1).
> - `x-entretenimento.md` inteiro.
> - `m-guru-verificacao.md` inteiro: acordos **AJ-01 a AJ-27**, decisões **FJ-01 a FJ-28**, correções de §4.3 e inconsistências de §1.3. É a base desta revisão.
> - `f-arquiteto-sistemas.md` (v3) inteiro e `g-filosofo-aplicabilidade.md` (§0, §3.3 a §4, §6, §7, §8, §9), lidos com as correções de m.
> - `b-arquitetura.md` §2 a §13; `p-matematico.md` §2.2, §3, §4.3, §5, §6, §8; `r-psicologo.md` §2 a §8; `c-ux-ui.md` §3, §5.5 a §6; `d2-cristao.md` tabela D2; `a-produto.md` §4 (personas P7 a P10).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 2.1): §0, §1, §2.2, §3, §4.1 a §4.13, §5, §6.1 a §6.9, §7, §8.5, §9, §10, §11, §12.1.
> - Código em `implementacao/integracao` (E0 a E6): `content/templates/meta.yaml`, `content/templates/lock.json`, `content/days/01.yaml`, `content/topics.yaml`, `content/care/flags.yaml`, `packages/items/src/templates.property.test.ts`, `packages/economy/src/domain/index.ts`, a árvore de `apps/web/lib` e `apps/web/app/(learn)`, e os arquivos de `apps/web` que hoje mostram ou calculam XP.
> - O estilo visual está em aberto (FJ-20). As propostas em `projects/propostas/` **não** foram julgadas aqui: esta revisão só dá as regras que valem para qualquer estilo (RN-139).
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese a validar; **[V]** conferir na fonte, com jurídico ou com especialista; **[F]** só o fundador decide; **[D2]** nasce de recomendação do teólogo cristão (d2); **[r]** salvaguarda do psicólogo. Marca nova: **Padrão [F]** = comportamento que o engenheiro implementa enquanto a decisão do fundador não sai, escolhido para custar pouco a reverter.
> **Escopo do documento:** só mudanças. O que esta revisão não menciona continua valendo como está na 2.1. A incorporação ao documento principal vem **depois** da verificação do engenheiro (o).

---

## 0. Como ler esta revisão

1. **Hierarquia.** (1) As palavras do fundador de 06/12, inclusive a confirmação do XP e as respostas às FJ; (2) os acordos AJ de m; (3) esta revisão; (4) a 2.1 onde esta revisão não fala; (5) f e g, só onde m não os corrigiu. Onde f diverge do fundador (XP visível para jovem e adulto, estética "papel e luz", mapa em arquipélago), vale o fundador.
2. **Estilo visual.** O item 3 das respostas do fundador diz "orgânico, não futurista". A nota de confirmação, escrita depois, deixa o estilo **em aberto** [F]. Vale a nota (m §3.8 item 6). Nenhuma linha desta revisão decide estilo. Quem ler só o item 3 vai construir o estilo errado.
3. **Nomes do código.** Os pacotes por domínio (`@evolum/items`, `@evolum/content`, `@evolum/learning`, `@evolum/economy`…) e as rotas em inglês (`/today`, `/learn`, `/tree`, `/me`, `/day/[n]`) já construídos prevalecem sobre `packages/core/*` e `/dia/{n}` da 2.1 (ADRs `fronteiras-de-dominio.md` e `idioma-do-codigo.md`). Esta revisão usa os nomes reais.
4. **Numeração.** Invariantes novos de I35 a I48. RF novos de RF-42 a RF-58. RN novas de RN-110 a RN-142. Pendências editoriais novas de E-25 em diante. Decisões do fundador desta rodada: FJ-01 a FJ-28 (numeração de m). Etapas novas do plano: **J0 a J14** (J de jogo); as etapas E7 a E19 da 2.1 continuam existindo, pausadas ou suspensas (§11).
5. **Três marcas de bloqueio no plano** (legenda de m §9): **[P]** bloqueia o protótipo jogável (build de bancada, usado por adultos, sem Perfil de menor); **[C]** bloqueia a primeira sessão com criança no app; **[Pub]** bloqueia o uso público. O protótipo de **papel** não depende de nada desta revisão (AJ-27): pode começar hoje.

---

## 1. Resumo das mudanças

1. **I17 é reescrito, não revogado.** Conta e produto público continuam só para 18+. Perfil de menor existe só no aparelho, criado de dentro de um Perfil adulto com PIN, e só com o **Modo família** ligado. O build de produção tem o Modo família desligado (AJ-01).
2. **Um app só.** O tipo de Perfil (adulto ou menor) e a Faixa etária decidem o que aparece (AJ-02).
3. **XP fora da tela e congelado.** Nenhuma tela mostra XP. Nenhum fluxo novo grava XP. O schema `economy`, as migrations e `rewards.ts` ficam no repositório, sem leitor. E9 fica suspensa. A Árvore é a única progressão visível (AJ-06, I48). A Árvore nunca dependeu do XP (RN-12 a RN-18 não leem o ledger).
4. **Uma metáfora só.** O **Mapa** é a Árvore e o terreno ao redor, vistos de longe. Cada Trilha visível é uma **Região** do terreno. O Mapa não tem progresso próprio: lê os mesmos fatos da Árvore. O **Jardim** continua sendo o lugar da fé, sem jogo (AJ-07, AJ-08).
5. **Catálogo de Trilhas.** A matriz idade × assunto × dificuldade é metadado. Cada célula escrita é uma Trilha com código próprio. No teste familiar, duas portas no mesmo Mapa (FJ-03, decidida): Renovar a Mente para adultos, com Guardião-golpe; Raciocínio, com Pitágoras, para crianças e jovens. Perguntar, com Sócrates, fica sob regra de corte (AJ-19).
6. **Mecânicas de jogo, todas sem perda e sem acaso.** Parada, Trecho, Guardião (problema ou armadilha, nunca pessoa), Tesouro fixo e anunciado por conclusão, Descoberta fixa, Caderno de descobertas sem lacuna (I38 a I41).
7. **Guias com falas declaradas.** Pitágoras, Sócrates e um Protagonista brasileiro fictício (menina, menino ou os dois; FJ-06, decidida), cujo arco vai "da escuridão à luz" com cinco cuidados ainda em confirmação [H] (RN-142). Toda fala declara a camada (`source`, `biographical`, `imagined`). Nenhuma IA. Nenhum personagem em ajuda, crise ou fé (I42, I43).
8. **Conhecer a pessoa sem revelar.** A **Mochila** pergunta Faixa etária (escolhida pelo adulto), interesses e objetivos de listas fechadas, e oferece uma **Prova de porta** opcional de 3 Itens. Tudo fica no aparelho, também com Conta (I45).
9. **Proteção do menor.** Nada do Perfil de menor sai do aparelho (I35). Ajuda por Faixa etária, em tela única, com a frase do adulto de confiança e os números juntos (I36). Conteúdo de menor sem crise, violência, perdão, luto, corpo e emoção; golpes fora para 6–9 e, para 10–12, só "desconfie de quem pede senha ou foto" (I37). Idade mínima do teste: 8 anos (FJ-02, decidida). PIN em todo Perfil adulto com Modo família (I47).
10. **Plano novo.** J0 a J14, a partir de E0 a E6. Correções de p (J1) e congelamento do XP (J2) começam já. Código de menor só depois da assinatura de FJ-01. E7, E8 e E10 a E19 do servidor ficam pausadas até a rodada pós-teste (P9), com o gatilho D-5 em 06/03/2027. E9 fica suspensa. A faixa adulta (E11, E12, E13, E18 e a fase 0 com o público real) não para.

---

## 2. Glossário (§1 da 2.1)

### 2.1 Termos novos

| Termo | Definição |
|---|---|
| **Caderno de descobertas** | Tela, só no aparelho, que mostra as páginas que o Perfil já achou: as Descobertas das Paradas feitas e as páginas de Tesouro dos Guardiões concluídos. É **derivado** do progresso local, sem store própria (RN-118). Não mostra contagem, lacuna, silhueta nem "X de Y" (I41). Escreve-se sempre por extenso: "caderno", sozinho, continua sendo o caderno de texto livre do Espaço pessoal (§2.4). |
| **Catálogo** | Conjunto das Trilhas publicadas, listado no manifesto v2 (§8.3). É igual para todos os aparelhos. |
| **Convite** (`invitation`) | Ação fora da tela proposta num Dia de Trilha cujo público é só de menores, no lugar da Missão. Não tem marcação (Fiz, Tentei, Não deu), registro nem cobrança (r §4.5, f §3.5). Não faz crescer Raiz (RN-129). |
| **Descoberta** (`discovery`) | Detalhe fixo do cenário e frase curta que uma Parada revela quando fica "feita". É declarada no conteúdo, igual para todos, sem sorteio (I40). A frase vai para o Caderno de descobertas. |
| **Dificuldade** (`difficulty`) | Atributo da Trilha, de 1 a 3, que serve só para recomendar e para rotular o caminho. Na interface: "Primeiros passos", "Caminhando", "Indo longe". Nunca é selo da pessoa, nunca abre nem fecha nada e nunca sobe por desempenho. Não confundir com Nível matemático. |
| **Faixa etária** (`age_band`) | Valor de lista fechada: `child_6_9`, `child_10_12`, `teen_13_17`, `adult`. Escolhida pelo adulto ao criar o Perfil; nunca data de nascimento. Decide supervisão, ajuda, conteúdo permitido e o que o Responsável vê. Nunca vai a URL, evento, cabeçalho ou nome de pack (AJ-20). |
| **Fala imaginada** | Fala de personagem escrita pelo Evolum (`speech_kind: imagined`). Aparece com o rótulo "fala imaginada" (I42). |
| **Fim natural** | Tela de encerramento de uma Parada ou de um Trecho, com tom leve e um convite para fora da tela. Não inicia a Parada seguinte sozinha (RF-54). |
| **Guardião** (`boss`) | O "chefe" de um Trecho: o último Dia do Trecho, de consolidação, com moldura de história e dica em três degraus. É **um problema ou uma armadilha**, nunca pessoa, povo, pecado, emoção, demônio ou figura bíblica. Na Região adulta pode ser **o golpe** (mecanismo), nunca o golpista (pessoa). Sem vidas, tempo, derrota ou perda; pode ser pulado (I39). No código, `boss` (o inglês `guardian` é reservado ao Responsável, §2.4). |
| **Guia** (`guide`) | Personagem que apresenta uma Região e conversa sobre o método. No teste familiar: Pitágoras (Raciocínio), Sócrates (Perguntar) e o Protagonista. Fala por `guide_lines`, sempre com camada declarada (I42). |
| **Mapa** (`map`) | Visão de longe da Árvore do Perfil e do terreno ao redor dela, com uma Região por Trilha visível. É **projeção pura** (`projectMap`) dos mesmos fatos que a Árvore lê, sem estado próprio de progresso (I38). "Mapa", sozinho, é sempre este; "Mapa das Sefirot" e "mapa de apoio" são outros termos e se escrevem por extenso. |
| **Mochila** (`intake`) | Conjunto local de respostas que serve para "conhecer a pessoa": interesses e objetivos de listas fechadas, e o ponto de partida escolhido. A Faixa etária fica no Perfil. Nunca vai ao servidor, também com Conta (I45, RN-123). |
| **Modo família** (`family_mode`) | Capacidade do build, ligada por variável de build, que permite criar Perfis de menor. Desligada no build de produção (I17). |
| **Moldura** (`frame`) | Conjunto das mecânicas de jogo em volta do conteúdo: Mapa que acende, moldura de história do Guardião, anúncio e revelação do Tesouro, Descoberta animada. Pode ser desligada por Perfil para o teste da moldura (RF-56). O conteúdo (Itens, Microlição, falas) é o mesmo com e sem Moldura. |
| **Nível matemático** (`level`) | Nível do Template: **N−** (no código, `Nm`; pré-numeracia) e N0 a N6 (p §2.2). Interno: nunca aparece na interface. |
| **Parada** | Representação de um Dia no Mapa. Toda Parada é um Dia; todo Dia de uma Trilha é uma Parada. Estados: "nova", "em andamento", "feita". Não existe Parada bloqueada (I38). |
| **Perfil adulto** (`kind: "adult"`) | Perfil do aparelho de pessoa com 18 anos ou mais. É o Perfil da 2.1. Pode ligar-se a uma Conta. |
| **Perfil de menor** (`kind: "minor"`) | Perfil do aparelho de pessoa com menos de 18 anos, criado por um Responsável de dentro de um Perfil adulto do mesmo aparelho, só com Modo família. Nunca liga a Conta; nada dele sai do aparelho (I35). Na fala do fundador, "Perfil criança"; na especificação, sempre "Perfil de menor". |
| **Prova de porta** (`starting_check`) | Desafio opcional de até 3 Itens fixos, oferecido na Mochila ou ao entrar numa Região, que só sugere por onde começar. Para no segundo erro, não mostra nota e não é pré-teste (RN-125). |
| **Protagonista** (`companion`) | Personagem fictícia, brasileira, de hoje, que atravessa as Regiões ao lado de quem joga e traz o problema dela para o Guia. É ela quem pergunta e decide, não ajudante dos mestres (g, AJ-17). Pode ser uma menina, um menino ou os dois (FJ-06, decidida). Seu arco é "da escuridão à luz": estar perdido ou sem saber, e se encontrar pelo que aprende e faz, sob os cuidados de RN-142. Só fala `imagined`. Nome, idade e aparência: E-27. Na fala do fundador e de x, "companheira"; na especificação, sempre "Protagonista". |
| **Região** | Área do Mapa que corresponde a uma Trilha visível ao Perfil. Tem símbolo, nome e cor da Trilha. Na interface pode aparecer como "mundo" [H, fase 0]; no texto da especificação, sempre "Região". |
| **Responsável** (`guardian`) | Adulto que cria um Perfil de menor, guarda o PIN e aceita o termo local. No código, `guardian_profile_id`. |
| **Teste familiar** | Uso do Modo família pela família do fundador, com data de fim, pré-registro e segundo observador. É **bancada**: gera hipóteses e corrige defeitos; não confirma nada sobre o público real, não conta para F-15 e nunca vai para material de captação (AJ-22, RN-134). |
| **Tesouro** (`treasure`) | Página fixa do Caderno de descobertas e uma ação fora da tela, anunciadas no Mapa e no início do Guardião, entregues quando o Guardião é **concluído**, com qualquer número de erros. Igual para todos. Não é moeda, não se acumula como número, não se troca e não abre nada (I40). |
| **Trecho** (`segment`) | Sequência de Dias consecutivos de uma Trilha, de 5 a 8 Paradas [H], que pode terminar num Guardião. Os Trechos de uma Trilha cobrem todos os seus Dias, sem buraco nem repetição (RN-115). |
| **Trilha ativa** (`active_path`) | Trilha que o Perfil está seguindo agora. É estado do Perfil no aparelho, nunca segmento de URL (RN-111). |

### 2.2 Termos alterados

| Termo | Nova definição (substitui a da 2.1) |
|---|---|
| **Árvore** | Inalterada, com dois acréscimos: (1) é a **única progressão visível** do Evolum; (2) é uma por Perfil e reúne todas as Trilhas do Perfil (um Galho por Eixo, como hoje). O Mapa é a mesma Árvore vista de longe. |
| **Conta** | Inalterada, com o acréscimo: só Perfil adulto liga a Conta. |
| **Jardim** | Inalterado no sentido: parte da Árvore ligada às Histórias e às Práticas de fé. Acréscimo: no Mapa, o Jardim aparece como **lugar de descanso**, sem Parada, Trecho, Guardião, Tesouro, Descoberta nem contagem. **Não** é Região e nenhuma Trilha é "região do Jardim" (AJ-08). Perfil de menor: RN-130. |
| **Ledger** | Livro-razão append-only de XP no servidor. **Congelado no MVP**: existe no schema, nenhum fluxo grava nele, nenhuma consulta o lê (I48). |
| **Modo calmo** | Preferência que desliga sons, animações e o brilho das Paradas no Mapa. (O XP saiu de todas as telas; o Modo calmo não precisa mais escondê-lo.) |
| **Perfil do aparelho** | Inalterado, com o acréscimo: é de um de dois tipos, Perfil adulto ou Perfil de menor. |
| **Trilha** (`path`) | Sequência ordenada de Dias com código próprio e estes atributos: assunto (`subject`), público (`audience`, lista de Faixas etárias), Dificuldade, símbolo, cor, Guia (opcional) e Trechos. Cada célula da matriz idade × assunto × dificuldade que existe é uma Trilha. O catálogo do teste familiar tem as Trilhas de §10. |
| **XP** | Pontos de prática. **Congelados no MVP**: não aparecem em nenhuma tela, não são calculados no aparelho e não são gravados no servidor (I48). O código e o schema ficam no repositório até decisão escrita do fundador. |

### 2.3 Termos proibidos na interface (acréscimos ao lint de RN-58a)

Em toda a interface e em todo conteúdo: "XP" (I48), "vidas", "game over", "derrota", "você perdeu", "bloqueado", "trancado", "moeda", "moedinha", "gema", "ouro", "baú", "raro", "sorte", "surpresa!" como anúncio de prêmio, "nível" seguido de número ou nome, "gênio", "melhor amigo", "senti sua falta", "segredo", "só entre nós", "número da sorte", "seu número", "número sagrado", "vibração". Nomes de Região proibidos: RN-141. O escopo exato e as exceções (ex.: "segredo" numa Microlição de golpe adulto que ensina "golpista pede segredo") ficam em `content/lint/terms.yaml`, como hoje.

### 2.4 Colisões de nome resolvidas

| Colisão | Resolução |
|---|---|
| "caderno" (Espaço pessoal, texto livre) × caderno de jogo | O de jogo é sempre "Caderno de descobertas", por extenso. |
| "Mapa" × "Mapa das Sefirot" × "mapa de apoio" | "Mapa" sozinho = o Mapa do jogo. Os outros dois sempre por extenso. No código: `projectMap`/`map` × `sefirot_map`. |
| "Guardião" (chefe) × "guardian" (Responsável) | Código do chefe: `boss`, `boss_day`, `boss_frame`. Código do Responsável: `guardian_profile_id`. |
| "Guia" (personagem) × "guia do adulto" (documento de r) | O documento passa a chamar **Orientação ao Responsável**. "Guia" é só o personagem. |
| "mundo" (fala do fundador, f, c) | Na especificação: "Região" (área do Mapa) ou "Trecho" (sequência de Dias com Guardião). "Mundo" pode ser palavra de interface [H]. |
| "Perfil criança" (fundador, x) | "Perfil de menor", que inclui 13–17. |

---

## 3. Visão, missão e personas (§2.1 e §3 da 2.1)

**§2.1, Medida de sucesso: inalterada.** "A pessoa age fora da tela e precisa cada vez menos do app." Acréscimo: a leitura "querer, sim; precisar, não" e a regra "prazer dentro, nenhum anzol fora" (I46) valem para todo desenho. A frase "O Evolum pode ser uma alegria, nunca uma dependência" é FJ-04. **Padrão [F]:** a frase não entra em nenhum texto de interface nem no manifesto até a assinatura; I46 vale desde já.

**§3, Personas do teste familiar.** Acrescentar, **fora do recorte da missão** e só para o teste familiar (a §4, com a taxonomia única de Faixa etária):

| Código | Persona | O que precisa | Barreiras que o produto trata |
|---|---|---|---|
| **P7** | Criança leitora, `child_6_9` (modo "junto") e `child_10_12` (modo "perto") | Sentir que está numa aventura; entender sem pedir ajuda a cada tela | Frase curta, áudio, alvo grande, "Não sei" sem vergonha, Guardião que não pune |
| **P8** | Jovem, `teen_13_17` | Ser tratado como capaz; desafio de verdade | Trilha jovem/adulto; nada infantilizado |
| **P9** | Responsável | Confiar no que a criança vê; saber se ajudou, sem vigiar | Nada sai do aparelho; visão de leitura do caminho (RF-51) |
| **P10** | Família testando (o fundador como operador) | Aprender o que funciona antes do público | Pré-registro, segundo observador, leitura por alguém de fora |

A linha "Fora do recorte: menores de 18 anos" vira: "Fora do recorte da missão: menores de 18 anos. Eles só usam o Evolum no teste familiar, pelo Modo família (I17); o que eles fazem não mede o Evolum (RN-134)."

---

## 4. Invariantes (§2.2 da 2.1)

### 4.1 Invariantes reescritos

| Código | Texto novo (substitui ou acrescenta) | Nível | Teste ou verificação |
|---|---|---|---|
| **I1** | Acrescentar: "Filtrar Trilhas pela Faixa etária do Perfil é **proteção, não bloqueio**: não fere I1. Entre as Trilhas visíveis a um Perfil, todo Dia publicado abre, sem depender de Dia anterior, de Guardião ou de Prova de porta." | 0 | J3: teste de rota (todo `/day/[n]` publicado da Trilha ativa responde e abre); J6: nenhuma Parada tem estado bloqueado; J8: teste de que o filtro só usa `audience` |
| **I3** | Inalterado no texto. Teste novo: | 0 | J6: `content:check` recusa campo de acaso (I40); J5 e J6: teste de propriedade de `tree_state` e `projectMap` (mesma sequência de fatos, mesmo resultado); o teste de valores fixos de `rewards.ts` continua verde, congelado (I48) |
| **I5** | Acrescentar: "Nenhum número é renderizado na Árvore nem no Mapa, fora da lista acessível." O teste de propriedade é **um só** para a Árvore e o Mapa (com I38). | 0 | J5 (Árvore) e J6 (Mapa): 1.000 sequências aleatórias de fatos; zero fatos → Água presente; teste de componente sem dígito no SVG |
| **I7** | Acrescentar: "Na projeção, fato de bloco `confessional`, `estudo_fe` ou `pratica_fe` nunca faz nascer Galho, Folha, Parada feita, Descoberta nem Tesouro." O gate de RN-05 continua no código congelado. | 0 | J5 e J6: teste de propriedade com fatos de fé; E15 (quando retomada): nenhum evento de fé chega ao servidor **[D2]** |
| **I16** | Acrescentar: "O cliente nunca envia estado de progresso (Árvore, Domínio, Folha, Parada, Tesouro); envia fatos, e o servidor recorrige." O ledger continua append-only, congelado. | 0 | E2: testes existentes contra Postgres real continuam verdes; E8 (quando retomada): payload de sync sem campo de estado |
| **I17** | **Texto novo:** "Conta e produto público só para 18+. Perfil de menor só existe no aparelho, criado de dentro de um Perfil adulto do mesmo aparelho, protegido por PIN (I47), e só com o Modo família ligado. O build de produção tem o Modo família desligado. Na entrada, 'Tenho menos de 18' nunca leva a uma Lição: sem Modo família, mostra 'O Evolum ainda não atende menores de 18 anos.'; com Modo família, mostra 'Peça a um adulto deste celular para criar o seu Perfil.' Nas duas, 'Preciso de ajuda agora' continua a um toque." | 0 | J8: E2E sem a flag, nenhum caminho cria Perfil de menor; o build de produção falha se `family_mode` for verdadeiro; teste de tipo `linked_user_id: null` em Perfil de menor; E6 (ajustado em J8): "menos de 18" não chega a nenhuma Lição; E7 (quando retomada): registro sem 18+ → 403, inalterado |
| **I27, I28** | Inalterados. Acréscimo a I28: o Modo calmo também desliga as animações do Mapa e do Guardião. | 0 | J6: com Modo calmo, `getAnimations().length === 0` no Mapa |

### 4.2 Invariantes novos

| Código | Princípio | Nível | Teste ou verificação |
|---|---|---|---|
| **I35 · Menor fora do servidor** | Perfil de menor não gera nenhuma requisição com dado do Perfil: sem Conta, sem `sync_queue`, sem `learning_event`, sem `app_event`, sem Sentry, sem contador de ajuda (RF-39). `lib/api/authed.ts` recusa qualquer chamada com Perfil de menor ativo. Vale também quando outro Perfil do mesmo aparelho tem Conta ligada: a sincronização do adulto nunca leva nada do menor (AJ-03). | 0 | J8: E2E no molde de I11 com Perfil de menor (Lição, Mapa, Guardião, Caderno de descobertas, ajuda, Mochila), inspecionando corpo, URL, query e cabeçalhos de toda requisição; teste de unidade: `sync_queue` nunca recebe escrita com Perfil de menor ativo. E7 (quando retomada): o mesmo E2E com um Perfil adulto com Conta no mesmo aparelho |
| **I36 · Ajuda por faixa** | "Preciso de ajuda agora" continua sempre visível, offline e sem login para todas as idades (I10 sem exceção). A versão (6–12, 13–17, adulto) é escolhida no aparelho pela Faixa etária do Perfil ativo, na mesma URL e sem parâmetro. A versão de menor é **uma tela só**: a frase do adulto de confiança, com exemplos de adultos de fora de casa, e os números na mesma tela, nunca um passo antes dos números (AJ-05, FJ-25). Nenhum personagem aparece nela. Nada é registrado na abertura, nem para o Responsável. Nenhuma trava de Perfil se aplica ao botão. | 0 | J10: E2E offline com um Perfil de cada faixa; teste de renderização sem componente de Guia; teste de que abrir a ajuda não grava nada no IndexedDB e não faz requisição com Perfil de menor; teste de que a trava de saída (RF-50) não intercepta o botão de ajuda |
| **I37 · Conteúdo por faixa** | Dia de Trilha cujo `audience` contém alguma Faixa de menor não pode ter: `topics` `perdao`, `emocao`, `relacao`, `luto`, `corpo`; `topics` `golpe` se o `audience` contém `child_6_9`; `topics` `golpe` em `child_10_12` fora do escopo "desconfie de quem pede senha ou foto" (`scam_scope: password_or_photo`); nenhuma `sensitive_flag`; `content_warning`; Protocolo P; `safety_gate`; campo de texto livre; check-in; Bloco opcional de fé enquanto `child_faith_enabled` for falso (RN-128). Filtrar por idade é proteção, não bloqueio (I1). | 0 | J11: `content:check` com uma fixture por regra; teste de que o player não abre Dia de outra faixa por URL direta com Perfil de menor ativo |
| **I38 · Mapa sem tranca, sem progresso próprio e sem regressão** | O Mapa é projeção pura (`projectMap`) dos mesmos fatos que a Árvore lê e não guarda estado. O tipo não tem estado bloqueado: toda Região e toda Parada abrem desde o primeiro dia. Parada feita nunca volta a nova; Tesouro guardado nunca some. Nenhuma névoa esconde conteúdo; a Descoberta é só visual. Nenhum "Região concluída" como selo, medalha ou contador. | 0 | J6: o mesmo teste de propriedade de I5 (Árvore e Mapa juntos); teste de componente: nenhuma Parada renderiza cadeado; teste de tipo: `NodeState` não tem `locked` |
| **I39 · Guardião sem perda** | O Guardião não tem vidas, energia, cronômetro, derrota, *game over* nem bônus. Pode ser pulado, repetido e retomado. Conta como qualquer Lição para Galho e Domínio; nada a mais. É problema ou armadilha, nunca pessoa, povo, pecado, emoção, demônio ou figura bíblica; na Região adulta pode representar um golpe como mecanismo, nunca o golpista como pessoa (AJ-10, AJ-11). Não existe Guardião em Dia de fé, de emoção, de cuidado ou com `sensitive_flags`. | 0 (schema e componente) + 1 (texto) | J6: schema do Guardião sem campos de vida, tempo ou pontuação; teste de componente sem contador; `content:check` recusa `boss_day` em Dia `confessional`, de `ethos` ou com `sensitive_flags`; checklist editorial D2-J1 |
| **I40 · Tesouro e Descoberta fixos** | Tesouro e Descoberta são ids fixos declarados no conteúdo, iguais para todos, anunciados antes (o Tesouro, no Mapa e no início do Guardião) e entregues por **conclusão**, nunca por acerto. Nenhum campo `chance`, `probability`, `random`, `weight`, `rarity` em arquivo de conteúdo. O Tesouro não é moeda, não se acumula como número, não se troca e não abre nada. | 0 | J6: `content:check` recusa campos de acaso; teste: Guardião concluído só com "Não sei" guarda o Tesouro; I33 inalterado |
| **I41 · Sem coleção com lacuna e sem comparação** | O Caderno de descobertas mostra só o que foi achado: nenhum "X de Y", porcentagem, silhueta nem espaço vazio. O que cada Trecho guarda é anunciado no Mapa, não como buraco no Caderno. Nenhuma tela, **inclusive o seletor de Perfil**, põe o progresso de dois Perfis lado a lado ou mostra progresso de outro Perfil. Nenhum *autoplay* da Parada seguinte. | 1; 0 onde há teste | J6: teste de componente do Caderno de descobertas sem contador; J8: teste do seletor de Perfil (só apelido e cor); checklist de UI e de arte |
| **I42 · Falas declaradas** | Toda fala de personagem declara a camada: `source` (paráfrase com `reference`), `biographical` (fato com `fact_ref`) ou `imagined` (com o rótulo "fala imaginada"). Texto entre aspas atribuído a pessoa real só com `reference`. Lint de termos proibidos nas falas (RN-121). Nenhuma fala gerada por IA (I15). | 0 (schema e lint) + 1 (fidelidade) | J7: schema exige `speech_kind`; lint sobre `guide_lines`, com fixture por termo; checklist do Revisor `history` |
| **I43 · Personagem fora do sensível** | Guia não aparece nas telas de ajuda, crise, violência, perdão, check-in, Camada de fé, Mapa das Sefirot nem Protocolo P. Não fala de Deus, alma, destino ou culto; não pergunta sobre a vida, a casa, a família, a escola ou os sentimentos de quem joga; não fala de quem vale mais. | 0 (renderização) + 1 (texto) | J7: teste de renderização; regra de `dependency-cruiser` (§9.1); checklist D2-G1, D2-G5 |
| **I44 · Fé fora do jogo** | A Camada de fé não é Região nem Trecho e não tem Guardião, Tesouro, Descoberta, humor de cena, efeito sonoro, contagem, selo ou progresso. A decisão 6 não se aplica a ela. No Mapa, o Jardim é lugar de descanso sem objetivo. A visão do Responsável não mostra nada de fé, emoção, Espaço pessoal, Caderno de descobertas nem ajuda. | 0 (schema e visão do Responsável) + 1 (desenho) | J6: schema recusa `boss_day`, `treasure` e `discovery` em Dia ou bloco `confessional`; J8: teste da visão do Responsável |
| **I45 · Conhecer sem revelar** | A Mochila só pergunta interesses e objetivos de listas fechadas e oferece a Prova de porta opcional sem nota. A Faixa etária é escolhida pelo adulto, nunca por data de nascimento. Nunca pergunta humor, família, casa, escola difícil, diagnóstico, fé, renda ou saúde. Nenhuma opção de objetivo sinaliza risco. Tudo fica no aparelho, também com Conta. | 0 | J9: lint das listas fechadas (`content/subjects.yaml`, `content/goals.yaml`) contra termos proibidos; teste de rede igual ao de I11 durante a Mochila |
| **I46 · Prazer dentro, nenhum anzol fora** | Nenhuma recompensa, texto ou estado depende de dias consecutivos, de ausência, de tempo de uso ou de abrir o app. Nenhum evento por tempo limitado, conteúdo que some ou prêmio por entrar. Toda sessão tem Fim natural; toda Trilha é finita. Tempo de sessão, aberturas e retenção (D1, D7, D30) nunca são meta, KPI ou critério de sucesso, em nenhum relatório (reforça I30). | 0 (partes) + 1 | J5 e J6: teste de propriedade: `tree_state` e `projectMap` dão o mesmo resultado para a mesma sequência de fatos com qualquer intervalo de datas entre eles; E15 (quando retomada): nenhuma view de `insights` tem coluna de duração de sessão; checklist de PR e de arte: "se a pessoa fechar o app e só voltar daqui a um mês, ela perdeu algo ou sente que deve algo?" |
| **I47 · PIN no Modo família** | Com o Modo família ligado, todo Perfil adulto do aparelho tem bloqueio por PIN. O mesmo PIN protege criar, sair, ver e apagar Perfil de menor. (Antecipa a parte de bloqueio de RN-71; a cifragem continua P.) | 0 | J8: E2E: Perfil de menor não abre Perfil adulto sem PIN; criar Perfil de menor exige PIN definido |
| **I48 · XP congelado, sem leitor** | XP não aparece em nenhuma tela, para nenhum Perfil, com ou sem Modo calmo. Nenhum fluxo grava XP: nenhuma rota, cron ou job grava em `reward_grant`, `ledger_entry`, `xp_balance` ou `daily_xp`, e o aparelho não calcula XP. Nenhuma view, painel ou relatório lê essas tabelas. O schema de XP, as migrations e `rewards.ts` ficam no repositório, sem uso fora do próprio pacote e dos seus testes. Descongelar exige decisão escrita do fundador e ADR; "métrica interna" nunca é motivo (AJ-06, m §2.3 item 2). | 0 | J2: E2E que percorre todas as telas (com e sem Modo calmo) e falha se encontrar o texto "XP"; regra de `dependency-cruiser` (§9.1); teste de arquitetura: nenhuma referência às quatro tabelas fora de `packages/economy/src/infra` e de `packages/db/migrations`; não existe rota `api/cron/reconcile` |

### 4.3 Tabela do `AGENTS.md`

J0 atualiza a tabela de Nível 0 do `AGENTS.md`: I17 com o texto novo; I1, I3, I5, I7, I16 com os testes novos; e as linhas Nível 0 de I35, I36, I37, I38, I39 (schema e componente), I40, I42 (schema e lint), I43 (renderização), I44 (schema), I45, I46 (partes), I47 e I48.

---

## 5. Requisitos funcionais

### 5.1 RF alterados

| RF | Mudança | Critérios de aceite novos ou alterados | Etapa |
|---|---|---|---|
| **RF-02** Modo visitante | Inalterado para o adulto: declaração → tela 1 do onboarding → Dia 1 da Trilha `renovar-a-mente`. | CA4 novo: o Visitante adulto começa com `active_path = renovar-a-mente`; a Mochila vem depois da primeira Lição (RF-47). | J3, J9 |
| **RF-03** Onboarding | A tela 1 fica (leitura e letra). As telas 2 e 3 e a pergunta aberta são substituídas pela Mochila (RF-47), depois da primeira Lição. A pergunta aberta "O que você gostaria que mudasse na sua vida?" continua, opcional, como última tela da Mochila do adulto (só no aparelho, RF-03 CA2). `Prefs.focus` deixa de existir; `daily_minutes` fica. | CA1 a CA3 inalterados; CA4 sai. | J9 |
| **RF-04** Confirmação de idade | A opção [Tenho menos de 18] segue I17: sem Modo família, a mensagem atual; com Modo família, "Peça a um adulto deste celular para criar o seu Perfil." | CA3 inalterado (nenhuma Lição); CA5 novo: com Modo família, a tela mostra o botão de ajuda e nenhum botão que crie Perfil sem PIN de adulto. | J8 |
| **RF-05** Guardar minha árvore | Não aparece em Perfil de menor. | CA1: "recarregar mostra a mesma Árvore" (sai "o mesmo XP"). CA2: "a sincronização da fila do Visitante gera um único `attempt` por tentativa" (sai "gera XP exatamente uma vez"). CA10 novo: com Perfil de menor ativo, a oferta não aparece. | J2, J8; E7 |
| **RF-06** Perfis e PIN | Com Modo família, PIN obrigatório em Perfil adulto (I47). | CA4 reescrito: "Não existe tela que mostre dados de dois Perfis lado a lado; o seletor de Perfil mostra só apelido e cor" (I41). CA8 novo: com Modo família, um Perfil adulto sem PIN é levado a criar o PIN antes de criar Perfil de menor. | J8 |
| **RF-07** Navegação | As quatro abas continuam. A aba Aprender mostra o Mapa (RF-42). Rótulo na interface: "Mapa" **[H, fase 0]**; rota `/learn` inalterada. | CA3 novo: com Perfil de menor ativo, a barra e o botão de ajuda continuam iguais. | J6 |
| **RF-08** Hoje | Mostra a próxima Parada sugerida da Trilha ativa (RN-26). | CA1 reescrito: nenhuma tela mostra XP (I48). CA3 novo: a Constância semanal não aparece em Perfil de menor [H; r: menos placar para criança]. | J2, J6, J8 |
| **RF-09** Aprender | Substituído pelo Mapa (RF-42). A lista atual vira a **lista acessível** do Mapa. | CA1 a CA3 valem por Trilha: `/day/[n]` é estático para `n` de 1 a `MAX_DAY_NUMBER` (30); o Dia aberto é o da Trilha ativa; sem pack, "Em breve". | J3, J6 |
| **RF-13** Revisão espaçada | Inalterado, exceto CA2. | CA2 **suspenso** (XP por Revisão). A Revisão avança agenda e Domínio como antes. | J2 |
| **RF-14** Fim da Lição | **Substituído por RF-54.** | — | J2 |
| **RF-15** Missão | Inalterado para Trilhas com público adulto. Trilha só de menores usa Convite (RN-129). | CA3 reescrito: "Marcar a Missão não grava nada além do Status de missão" (I48). | J2, J11 |
| **RF-16** Minha Árvore | Uma Árvore por Perfil, com todas as Trilhas. Perfil de menor: RN-130. | CA7 novo: nenhum número no desenho da Árvore fora da lista acessível (I5). CA8 novo: tocar em "Ver de longe" leva ao Mapa (mesma Árvore). | J5 |
| **RF-23** Ajuda | Versão por Faixa etária (RF-52, I36). | CA4 alterado: o contador `help_shown` não é enviado com Perfil de menor ativo (I35). | J10 |
| **RF-24** Check-in | Nunca aparece em Perfil de menor (r §2.2). | CA4 novo: com Perfil de menor ativo, nenhuma tela mostra check-in. | J8 |
| **RF-25** Sair agora | Inalterado. | CA2 reescrito: "Pular uma Lição avisada não altera Constância nem Árvore negativamente." | J2 |
| **RF-28** Modo calmo | Desliga sons, animações e brilho do Mapa. | CA1 reescrito: o texto "XP" não aparece em nenhuma tela, com ou sem Modo calmo (teste global de I48). CA2 novo: com Modo calmo, nenhum elemento do Mapa e do Guardião tem animação ativa. | J2, J6 |
| **RF-29** Preferências | Acréscimo: "Efeitos de som" (desligado por padrão em todos os Perfis; RN-133). | CA3 novo: sem toque explícito, nenhum som toca. | J6 |
| **RF-30** Offline e sincronização | Manifesto v2 e todos os packs de todas as Trilhas para todos (RN-113). Perfil de menor não tem fila. | CA1 reescrito: "gera um único `attempt`" (sai "um único lançamento de XP"). CA4: `progress_cache` não guarda XP novo. CA6 novo: a lista de packs baixados é a mesma para qualquer Perfil e qualquer Faixa etária. | J2, J3, J8 |
| **RF-31, RF-31a** Turma | Inalterados, exceto "não muda XP" → "não muda a Árvore nem o acesso". Perfil de menor nunca entra em Turma. | — | E14 |
| **RF-33** Exportar e excluir | Inalterado; as linhas de XP exportadas são vazias enquanto congelado. | — | E16 |
| **RF-34** Pré-teste | O pré-teste continua só no Dia 1 de `renovar-a-mente`. A Prova de porta não é pré-teste e não entra na análise de pré e pós (RN-125). | CA4 novo: nenhuma resposta da Prova de porta vira `answer` nem entra na fila. | J9 |

### 5.2 RF novos

**RF-42 · Mapa · F**
A aba Aprender mostra o Mapa: a Árvore do Perfil no centro, vista de longe, e o terreno ao redor, com uma Região por Trilha visível ao Perfil (RN-128 decide quais). Cada Região mostra símbolo, nome e cor da Trilha, seus Trechos e Paradas num caminho sinuoso, o Guardião no fim de cada Trecho que o tiver e o Tesouro anunciado ao lado do Guardião. O Jardim aparece como lugar de descanso, sem Parada (Perfil adulto). Tocar numa Parada torna a Trilha da Região a Trilha ativa e abre o Dia. Há lista acessível equivalente.
- CA1: Nenhuma Parada tem estado bloqueado, cadeado ou névoa; todas abrem (I1, I38).
- CA2: Estados sempre em texto e forma, nunca só cor: "nova", "em andamento", "feita". Uma única Parada tem a marca "Sugerida" (RN-26), como brilho suave.
- CA3: Nenhum número, porcentagem ou "X de Y" no Mapa (I41, I5). A lista acessível lista Paradas feitas por nome, sem contagem.
- CA4: A Trilha e a Faixa etária não aparecem em nenhuma URL (RN-111).
- CA5: Trocar de Região não apaga nada (I4, I5).
- CA6: TalkBack lê a lista na ordem: Árvore, Regiões (na ordem do catálogo), Trechos, Paradas.
- Testes em J6.

**RF-43 · Parada feita e Descoberta · F**
Uma Parada fica "feita" quando o Dia está concluído (Lição concluída pela RN-02, ou Dia de pausa pela RN-27). Ao ficar feita, a Parada acende e revela a Descoberta do Dia, se houver, com a frase que vai ao Caderno de descobertas.
- CA1: A mesma Parada revela sempre a mesma Descoberta para todo Perfil (I40).
- CA2: Com a Moldura desligada (RF-56) ou com Modo calmo, a Descoberta aparece sem animação.
- CA3: Uma Parada feita nunca volta a "nova" (I38).

**RF-44 · Guardião · F**
O último Dia de um Trecho pode ser um Guardião (RN-115). O player é o mesmo da Lição, com a moldura de história (`boss_frame`): título, 1 a 3 telas de abertura, o Tesouro anunciado ("Ao concluir, você guarda: {nome}"), os Itens e a dica em três degraus por Item ("Me dá uma pista"). "Não sei" está sempre disponível. O botão "Pular o Guardião" leva de volta ao Mapa.
- CA1: Sem cronômetro, vidas, barra de energia, pontuação nem tela de derrota (I39, I27).
- CA2: Erro mostra "Ainda não. Quer uma pista?" e a explicação, como RF-11 CA2.
- CA3: Sair no meio guarda o ponto e mostra "O Guardião espera sem pressa. Seu caminho até aqui está guardado." Nada se perde (I4).
- CA4: Pular o Guardião não muda nenhuma Parada nem a Árvore.
- CA5: Concluir o Guardião com todas as respostas "Não sei" guarda o Tesouro (I40).
- CA6: Nenhum personagem histórico é o Guardião; o Guia pode apresentar o Guardião, que é figura de cenário ou armadilha (c §3.3, I39).
- Testes em J6.

**RF-45 · Tesouro e Caderno de descobertas · F**
Ao concluir o Guardião, a tela mostra o Tesouro anunciado: a página do Caderno de descobertas e a ação fora da tela ("Para levar lá para fora: …"). O Caderno de descobertas fica em "Eu" e mostra só as páginas achadas, na ordem em que foram achadas.
- CA1: Sem contagem, lacuna, silhueta, "X de Y" nem porcentagem (I41).
- CA2: O anúncio do Tesouro usa o nome fixo do conteúdo; sem baú, rufar, brilho crescente nem "Surpresa!" (I40, RN-139).
- CA3: A ação fora da tela do Tesouro, em Trilha só de menores, não tem marcação; em Trilha adulta, é a Missão do Dia do Guardião (RN-116).
- CA4: O Caderno de descobertas não aparece na visão do Responsável (I44).

**RF-46 · Guias e falas · F**
Na primeira aparição de cada Guia, uma tela "Quem é este guia?" diz se a pessoa existiu, quando, e que o desenho e as falas imaginadas são do Evolum (texto de partida de r §5: "Pitágoras viveu de verdade, há muito tempo, na Grécia. Este é um desenho dele, que inventamos para contar o que ele descobriu."). As falas aparecem em balão com o nome do Guia; fala `imagined` tem o rótulo "fala imaginada"; fala `source` aparece com aspas e a referência embaixo.
- CA1: Toda fala tem `speech_kind` (I42).
- CA2: Nenhum Guia nas telas de I43 (teste de renderização).
- CA3: "Ouvir" nas falas usa a mesma regra de voz de RF-10 CA2, identificada como "leitura do celular".

**RF-47 · Mochila · F**
Até 4 telas, todas com "Pular" (c §5.6): (1) "Quem vai jogar?" só na criação de Perfil de menor, com a Faixa etária escolhida pelo adulto por botão; (2) "Do que você gosta?" (até 3 cartões de `content/subjects.yaml`); (3) "O que quer conseguir?" (até 2 de `content/goals.yaml`); (4) Prova de porta opcional (RF-48). Saída: "Sugerimos começar por {Região}, {Dificuldade}, porque você escolheu {interesse} e {objetivo}." com [Começar] e [Escolher outra]. Ordem: adulto sozinho faz a Mochila **depois** da primeira Lição (RF-03); Perfil de menor faz a Mochila na criação, com o Responsável, e entra direto numa Parada.
- CA1: Nenhuma pergunta fora das listas fechadas; nenhuma sobre fé, renda, saúde, humor, família ou escola (I45).
- CA2: Nenhuma requisição leva resposta da Mochila (teste de rede, I45).
- CA3: Refazer a Mochila não apaga nada (I4, I5).
- CA4: A sugestão nunca escolhe sozinha; todas as Trilhas visíveis continuam abertas (I1).
- Testes em J9.

**RF-48 · Prova de porta · F**
"Quer experimentar um desafio antes de entrar? São até 3 perguntas, sem nota." Itens gerados pelos Templates da Trilha com Sementes novas, sem cronômetro, com "Não sei". Para no segundo erro. Resultado: 3 acertos → "Você já sabe isso. Quer começar pelo caminho seguinte?"; 1 ou 2 → começa aqui; 0, "Não sei" ou parada no segundo erro → "Quer começar por um caminho com passos mais curtos?". A pessoa decide sempre.
- CA1: Nunca mais de 3 Itens; nunca nota, porcentagem ou "nível".
- CA2: Nenhuma resposta é gravada; só a escolha final de por onde começar (RN-125).
- CA3: Não existe em Trilha de assunto `filosofia` (d3).
- Testes em J9.

**RF-49 · Criar Perfil de menor · F (só com Modo família)**
Em "Eu > Perfis", um Perfil adulto com PIN vê "Criar Perfil para uma criança ou um jovem". Fluxo: PIN do adulto → Faixa etária (botões, sem data) → apelido e cor → termo local do Responsável (texto versionado, uma tela, com "Concordo") → Mochila com o Responsável → primeira Parada sugerida.
- CA1: Sem Modo família, o botão não existe (I17).
- CA2: O Perfil criado tem `kind: "minor"`, `guardian_profile_id`, `guardian_consent_at`, `consent_text_version` e `linked_user_id: null` (RN-126).
- CA3: Ao criar, o app pede `navigator.storage.persist()` (b §10 item 2) e grava o resultado só em `evolum-meta`.
- CA4: Nenhuma requisição leva dado do novo Perfil (I35).
- Testes em J8.

**RF-50 · Trava de saída do Perfil de menor · F**
"Trocar de perfil", com Perfil de menor ativo, pede "Segure o botão por 3 segundos" e depois o PIN de um Perfil adulto do aparelho.
- CA1: Sem o PIN, o Perfil de menor não abre nenhum Perfil adulto (I47).
- CA2: A trava nunca se aplica ao botão "Preciso de ajuda agora" nem à tela de ajuda (I36, I10).

**RF-51 · Visão do Responsável · F (só com Modo família)**
De dentro do Perfil adulto que é o Responsável, com PIN, "Ver o caminho de {apelido}" mostra, em leitura: para `child_6_9` e `child_10_12`, o Mapa e a Árvore do menor; para `teen_13_17`, só as Trilhas e os Trechos concluídos, e o jovem vê no próprio Perfil, em "Eu", a frase "Seu Responsável vê: Trilhas e trechos concluídos."
- CA1: Nunca mostra respostas, Caderno de descobertas, Espaço pessoal, Camada de fé, Jardim, Mochila nem se a ajuda foi aberta (I44).
- CA2: Não existe painel remoto nem visão de dois Perfis lado a lado (I41).

**RF-52 · Ajuda por faixa · F**
A sobreposição de RF-23 escolhe a versão pela Faixa etária do Perfil ativo, em memória. Versão 6–12: texto de r §3.2 (tela única: frase do adulto de confiança com exemplos de fora de casa; botões 190, Disque 100 e 192; orientação sobre o Conselho Tutelar). Versão 13–17: texto de r §3.3 (CVV 188 [V atende menores], 190, Disque 100, 192, Conselho Tutelar, CAPSi, canal de ajuda para violência online [V]; plano de duas linhas não salvo). Adulto: RF-23 inalterado. "Sair agora" em todas.
- CA1: Mesma URL e mesmo comportamento offline nas três versões (I36).
- CA2: Para 6–9, áudio gravado no app shell, sem pedido de rede, quando houver gravação; sem gravação, "Ouvir" segue RF-10 CA2.
- CA3: Os textos de menor vêm de `content/care/help-child.yaml` e `content/care/help-teen.yaml`, com assinatura `mental_health` de Revisor com `child_specialist: true` (RN-128). Sem assinatura, ficam `draft`: o preview mostra, a produção não publica, e o build do teste familiar recusa sessão com criança (portão de J14).
- CA4: Frases de até 10 palavras na versão 6–12; nenhuma pergunta; sem "suicídio"; sem descrição de violência (r §3.2).
- Testes em J10.

**RF-53 · Sugestão de pausa para menor · F**
Para Perfil de menor, o Responsável define um tempo sugerido de sessão, só no aparelho. Padrão [H, r §4.4]: 10 minutos para `child_6_9`, 15 para `child_10_12`, 20 para `teen_13_17`. Ao passar o tempo, no próximo Fim natural, a tela diz "Por hoje chega. Que tal brincar lá fora?". Para `child_6_9`, o Fim natural vem depois de **uma** Parada por sessão. O botão de continuar existe, menor (FJ-12, Padrão [F]: sugestão, não trava).
- CA1: O tempo de sessão é medido só no aparelho e nunca é guardado além da sessão nem enviado.
- CA2: Nenhum texto de culpa ou de perda.

**RF-54 · Fim natural (substitui RF-14) · F**
O fim de uma Parada mostra: "Você praticou: {nomes das Competências}", Folhas novas, se houver, a Descoberta, se houver, e o convite para fora da tela (Missão ou Convite). Botões: [Voltar ao Mapa] e o texto "Por hoje está bom? Até a próxima." Para Perfil de menor, o fecho é "Por hoje acabou. Vá brincar."
- CA1: Nenhum número de XP, nenhum teto diário visível (I48).
- CA2: Sem *autoplay* da Parada seguinte (I41, RF-10 CA3).
- CA3: O Fim do último Dia de um Trecho com Guardião mostra o Tesouro (RF-45).

**RF-55 · Rejogar · F**
Uma Parada feita pode ser jogada de novo pelo prazer. O player abre em modo `replay`.
- CA1: Em `replay`, nada é gravado: nem tentativa, nem fila, nem `lesson_resume` (RN-119).
- CA2: A Árvore, o Mapa e o Caderno de descobertas não mudam depois de um `replay` (AJ-14).
- CA3: Praticar (RN-29a) continua sendo o caminho de Revisão avulsa e de Domínio.

**RF-56 · Moldura desligável (teste da moldura) · F**
Preferência local por Perfil, `frame_off`, que o Responsável ou o observador do teste liga em "Eu > Preferências > Para o teste" (visível só no build do teste familiar). Com `frame_off`: a aba Aprender mostra a lista acessível em vez do desenho do Mapa; o Guardião abre como Parada comum, sem moldura de história nem anúncio do Tesouro; a Descoberta e a página do Tesouro entram no Caderno de descobertas sem revelação animada.
- CA1: Os Itens, a Microlição e as falas são os mesmos com e sem Moldura (teste de DOM do conteúdo do Item).
- CA2: Ligar e desligar não muda nenhum fato gravado.
- CA3: No build de produção a preferência não aparece [até FJ-28, que pode reaproveitá-la como "modo sem moldura" antes do público].

**RF-57 · Apagar Perfil de menor · F (só com Modo família)**
O Responsável, com PIN, apaga o Perfil de menor: o app apaga o banco `evolum-profile-{id}` e a entrada em `evolum-meta`.
- CA1: Depois de apagar, nenhum dado do Perfil existe no IndexedDB nem no Cache Storage (teste E2E).
- CA2: Uma frase avisa antes: "Isso apaga tudo o que {apelido} fez neste celular. Não dá para desfazer."

**RF-58 · Trilha ativa · F**
O Perfil tem uma Trilha ativa. A tela Hoje sugere Paradas da Trilha ativa. Tocar numa Parada de outra Região troca a Trilha ativa.
- CA1: A Trilha ativa fica em `prefs.active_path`, no aparelho; nenhuma URL, query ou cabeçalho a contém (RN-111).
- CA2: Trocar a Trilha ativa não apaga nem esconde nada.

---

## 6. Requisitos não funcionais (§5 da 2.1)

| Código | Mudança |
|---|---|
| **RNF-01** | Acrescentar: arte por Trilha (Guia, símbolos e fundo da Região) ≤ 150 KB gzip; um Guia ≤ 12 KB por pose; JS da Moldura ≤ 15 KB gzip, carregado por `import()` só em `/learn` e no Guardião; o player de Lição não carrega código do Mapa **[H, medir com a arte real]**. O CI mede bundle e arte **antes da primeira peça de arte** (J4). |
| **RNF-03** | Acrescentar: Mapa, Guardião, Caderno de descobertas, Mochila e Perfil de menor funcionam sem rede. |
| **RNF-04** | Acrescentar: o Mapa tem lista acessível equivalente; cor de Trilha com contraste ≥ 4,5:1 para texto e ≥ 3:1 para UI, verificado no `content:check` (RN-138); símbolo + nome + cor em toda Trilha, para não depender de cor. |
| **RNF-06** | Inalterado: o servidor não recebe nada novo. Acrescentar: "Nada de Perfil de menor; nada da Mochila; nenhuma Faixa etária; nenhum dado de Mapa, Tesouro, Descoberta ou Caderno de descobertas." |
| **RNF-08** | Inalterado no texto; vale para o ledger congelado. |
| **RNF-12** | A meta de cobertura ≥ 90% passa a valer para `@evolum/items` e para as projeções de `@evolum/economy/domain` (`tree.ts`, `map.ts`). |
| **RNF-18 (novo) · Movimento** | Só CSS, Web Animations API e View Transitions; só `transform` e `opacity`; nada em laço fora da tela visível; Modo calmo (`html[data-calm]`) e `prefers-reduced-motion` zeram toda animação. Sem View Transitions no aparelho, a tela troca sem animação **[V suporte no aparelho de referência]**. |

---

## 7. Regras de negócio (§6 da 2.1)

### 7.1 RN alteradas

- **RN-01 · Não existe moeda.** Acrescentar: "Nenhum fluxo grava XP no MVP (I48)."
- **RN-02 · Lição concluída.** O critério de conclusão fica **ativo e inalterado** (primeira resposta de todos os Itens `knowledge` da variante; "Não sei" conta; acerto não é exigido; servidor confere a cobertura). Ele alimenta Galho (RN-14), Parada feita (RF-43), Guardião concluído (RN-116) e Domínio. A parte de XP (10 XP, `period_key`, `subject_id`) fica **congelada**: o texto é preservado e marcado "congelado (I48)".
- **RN-03 a RN-10.** **Suspensas com E9**, texto preservado e marcado "congelado (I48)". Exceção: a convenção do slot 99 de RN-03 (posição de Revisão, `purpose: review`, `assessment_role = none`) continua ativa, porque o aprendizado a usa.
- **RN-11 · XP fora da tela.** Texto novo: "O XP não aparece em nenhuma tela, para nenhum Perfil (I48)."
- **RN-14 · Galho.** Acrescentar: "Conclusão pela RN-02, de qualquer Trilha do Perfil, inclusive de um Guardião."
- **RN-16 · Jardim.** Acrescentar: "No Mapa, o Jardim é lugar de descanso sem objetivo (I44). Perfil de menor: RN-130."
- **RN-26 · Ordem dos Dias.** Vale **por Trilha ativa**: a tela Hoje sugere o menor Dia publicado não concluído da Trilha ativa, com a exceção de `content_warning`. O Guardião é sugerido como qualquer Dia; nunca é condição para o Trecho seguinte.
- **RN-29a · Praticar.** Sai "Dá XP pela RN-03". O resto fica.
- **RN-72 · Idade.** Texto novo: "Sem declaração 18+ na entrada, um Perfil adulto não é criado e não há Lição. Perfil de menor só se cria por RF-49, com Modo família. Sem declaração 18+ no registro, não há Conta."

### 7.2 RN novas

**Catálogo e Trilhas**

- **RN-110 · Filtro por faixa.** Um Perfil vê as Trilhas publicadas cujo `audience` contém a sua Faixa etária. Perfil adulto tem Faixa `adult`. O filtro só usa `audience`; interesses, objetivos e Dificuldade **ordenam** e nunca escondem (b §4.2). Filtrar por faixa é proteção, não bloqueio (I1). Teste em J8.
- **RN-111 · Trilha e idade fora da URL.** A Trilha ativa é estado do Perfil; as rotas continuam `/today`, `/learn`, `/tree`, `/me`, `/day/[n]`. O `code` de uma Trilha não contém número de idade nem as palavras "criança", "crianca", "infantil", "jovem", "teen", "kid", "child", "adulto", "adult" (`content:check`). Teste em J3.
- **RN-112 · Chaves locais por Trilha.** `days_done`, `lesson_resume` e `progress_cache.lessons` usam a chave `"{path_code}:{day_number}"`. `openProfileDb` vai para a versão 2 e copia os registros v1 para `renovar-a-mente:{n}`. Teste em J3 com fixture v1: nada some (I4, I5).
- **RN-113 · Um manifesto para todos.** O manifesto v2 é único e igual para todo aparelho; o aparelho baixa todos os packs de todas as Trilhas publicadas e a arte listada, depois da primeira Lição e fora do modo economia de dados. Quando o total passar de 2 MB **[H]**, abre-se ADR antes de mudar (b §3.4). Teste em J3: a lista de packs pedidos é a mesma para dois Perfis de faixas diferentes.

**Mapa, Guardião, Tesouro e Descoberta**

- **RN-114 · Projeção do Mapa.** `projectMap(catalog, facts) → MapState` é função pura em `@evolum/economy/domain/map.ts`, ao lado de `tree.ts`, e lê os mesmos fatos locais que `tree_state`: Dias concluídos por Trilha (RN-02, RN-27), pontos de retomada (`lesson_resume`) e nada mais. Estados de Parada: `new`, `in_progress`, `done`; marca `suggested` só numa Parada (RN-26). Não existe `locked`. Tesouro `kept` quando o Dia do Guardião está concluído. Nada do Mapa é gravado (b §6.2). Teste de propriedade em J6.
- **RN-115 · Trechos e Guardião.** No arquivo da Trilha, `segments: [{ id, title, days: [a..b], boss_day?, treasure? }]`. Os `days` dos Trechos cobrem `1..day_count` sem buraco nem repetição. `boss_day` é opcional; se existir, é o último Dia do Trecho, e `treasure` é obrigatório. O Dia do Guardião é `kind: lesson`, regime `techne`, `confessional: false`, sem `sensitive_flags`, sem `content_warning`, e tem `boss_frame` (título, 1 a 3 telas, `hints` com três degraus por slot). Para Item gerado, os degraus 2 e 3 podem vir da explicação do Template; se a interface do Template não expuser passos, o degrau 3 mostra a explicação inteira (b decide no código). Teste em J6 (fixtures do `content:check`).
- **RN-116 · Guardião concluído e Tesouro.** O Guardião está concluído quando a Lição do Dia está concluída pela RN-02. Nesse momento o Tesouro é guardado. Em Trilha com público adulto, a ação fora da tela do Tesouro é a Missão do Dia do Guardião, que segue RF-15 e RN-12. Em Trilha só de menores, é um Convite (RN-129). Sem Guardião concluído, o Tesouro continua anunciado no Mapa, sem lacuna no Caderno de descobertas.
- **RN-117 · Descoberta.** No arquivo do Dia, `discovery: { id, caption, art? }` opcional. Dia `confessional`, Bloco de fé e Dia com `sensitive_flags` não têm Descoberta (I44).
- **RN-118 · Caderno de descobertas derivado.** As páginas mostradas são calculadas do progresso local (Descobertas de Paradas feitas e Tesouros guardados), sem store própria. Ordem: a ordem em que os fatos aconteceram.
- **RN-119 · Rejogar sem efeito.** O modo `replay` (RF-55) não grava tentativa, fila, `lesson_resume` nem estado. Teste em J6: IndexedDB idêntico antes e depois.
- **RN-141 · Nomes de Região e de Trecho.** Proibidos: "céu", "paraíso", "Éden", "Nova Jerusalém" e qualquer nome de lugar bíblico de destino final (D2-J3); nomes de Sefirá (RN-94). Nenhum Trecho final "alcançado" por desempenho. Lint em J6 **[D2]**.

**Guias e falas**

- **RN-120 · Camadas de fala.** `content/guides/<code>.yaml`: `code`, `name`, `period`, `existed` (bool), `intro` (texto de "Quem é este guia?"), `imagined_allowed` (bool, falso por padrão; verdadeiro só para Pitágoras, Sócrates e o Protagonista no teste familiar), `poses` (id e texto alternativo). No Dia, `guide_lines: [{ guide, speech_kind, text, reference?, fact_ref? }]`. `source` exige `reference`; `biographical` exige `fact_ref`; `imagined` exige `imagined_allowed: true` no Guia. Texto entre aspas em fala de pessoa real exige `reference`. Teste em J7.
- **RN-121 · Lint das falas.** `content/lint/guide-terms.yaml` proíbe: "segredo", "só entre nós", "não conta pra ninguém", "senti sua falta", "estava te esperando", "fiquei triste", "melhor amigo", "gosto mais de você", "você é um gênio", "você é um filósofo", "número da sorte", "seu número", "número sagrado", "vibração", "tudo é número", "harmonia das esferas", "transmigração", "tetraktys", e a lista de citações falsas famosas de d3 §2.2 (entra no arquivo no PR de J7; a lista é de d3 e p) **[r, D2]**. Fixture por termo em J7.
- **RN-122 · Onde o Guia não está.** Componentes de Guia não são renderizados nem importados nas telas de I43 (regra de `dependency-cruiser`, §9.1). Uma fala de Guia pode dizer, numa Lição comum: "Se algo está difícil, toque em Ajuda." (r §5 item 5). Figuras bíblicas nunca são Guias; Jesus, Deus e anjos nunca são personagens (D2-B1, D2-B2). Pitágoras e Sócrates seguem o checklist de f §2 (Nível 1) **[D2]**.
- **RN-142 · Arco do Protagonista "da escuridão à luz"** (FJ-06; cuidados 1 a 5 em **[H]** até d2, r e c confirmarem). (1) A "escuridão" é estar perdido ou sem saber; nunca é pecado, depressão, doença, pobreza nem falta de fé (I24, I34). (2) A luz cresce com o que o Protagonista aprende e faz, mas já existe antes de qualquer acerto, como a Água (RN-13): nenhuma cena mostra o Protagonista sem luz nenhuma. (3) O arco não é de conversão e não insinua que quem não crê está nas trevas (I7, I32). (4) A imagem da luz pode encontrar Jo 8:12 ou Sl 119:105 só num Bloco opcional da Camada de fé, pulável, com Texto recontado (RN-53), sem o personagem em cena (I43), e só em Trilha de público adulto enquanto `child_faith_enabled` for falso (RN-128) **[D2]**. (5) A luz do Protagonista nunca é mecanismo de progresso: não é medida, não cresce por acerto na tela, não aparece no Mapa como estado e não substitui a Árvore (I38, I48). Lint em J7: `content/lint/guide-terms.yaml` ganha, para falas do Protagonista, "pecado", "trevas" ligadas a quem joga, "perdido sem Deus", "depressão". Checklist editorial Nível 1 para o resto.

**Mochila, recomendação e Prova de porta**

- **RN-123 · Mochila local.** Store `intake` do Perfil: `interests` (até 3 códigos de `content/subjects.yaml`), `goals` (até 2 códigos de `content/goals.yaml`), `start_choice` (código da Trilha e Dificuldade escolhidas) e `updated_at`. Nunca vai ao servidor, também com Conta (I45). As listas não têm opção que sinalize risco (r §6.3) nem que revele fé ou saúde; "Conhecer a Bíblia" fica como interesse de Trilha só quando houver Trilha de fé publicada.
- **RN-124 · Recomendação.** `recommendPaths(intake, ageBand, catalog) → PathCode[]`, pura, em `@evolum/learning/domain`, recebendo o catálogo como dado simples. Filtra só por `audience` (RN-110); ordena por interesse, depois objetivo, depois Dificuldade crescente. Determinística (teste de propriedade em J9).
- **RN-125 · Prova de porta.** Até 3 Itens de Templates da Trilha, com Sementes `fnv1a32("starting_check:" + profile_id + ":" + n)`; regra fixa de RF-48; não cria `attempt`, não entra na fila, não toca `competency_state`, não gera Folha nem Descoberta. Só `start_choice` é gravado. A regra é fixa, não estima habilidade nem escolhe Item pelo acerto anterior; por isso não é o "teste adaptativo" de §11 item 15 (FJ-13, Padrão [F]: confirmado).

**Perfil de menor e Modo família**

- **RN-126 · Perfil de menor.** `DeviceProfile` é união discriminada (b §5.2): `{ kind: "adult", …, adult_declared_at, linked_user_id: string | null, pin_hash, pin_salt }` e `{ kind: "minor", …, age_band: "child_6_9" | "child_10_12" | "teen_13_17", guardian_profile_id, guardian_consent_at, consent_text_version, linked_user_id: null, pin_hash?: never }`. Só RF-49 cria Perfil de menor. Só o Responsável (com PIN) o apaga. Idade mínima no teste familiar: **8 anos** (FJ-02, decidida: as crianças previstas estão nas três faixas de menor e ninguém tem menos de 8). O código da faixa continua `child_6_9`, para a taxonomia não mudar, mas o botão diz "De 8 a 9 anos". Não há botão abaixo de 8 nem modo "junto, com áudio" para 6 e 7 anos; esse modo só volta com nova decisão do fundador. Teste em J8: a tela de Faixa etária não oferece idade abaixo de 8.
- **RN-127 · Perfil de menor sem rede.** Com Perfil de menor ativo: nenhuma escrita em `sync_queue`; `lib/api/authed.ts` recusa toda chamada; a oferta "Guardar minha árvore" não aparece; RF-39 não envia; nenhum áudio é pedido pela rede fora do grupo do Dia sem credenciais, como para qualquer Perfil (§8.6 item 6 da 2.1). O build do teste familiar não tem `NEXT_PUBLIC_SENTRY_DSN`. Depois do teste, o Sentry só carrega se `evolum-meta` não tiver nenhum Perfil de menor (b §5.2 item 4) [H]. Testes em J8.
- **RN-128 · Conteúdo por faixa.** Regras do `content:check` para Dia de Trilha com `audience` contendo Faixa de menor:

  | Regra | `child_6_9` | `child_10_12` | `teen_13_17` |
  |---|---|---|---|
  | `topics`: `perdao`, `luto`, `corpo`, `relacao`, `emocao` | Recusado | Recusado | Recusado (reabrir `emocao` exige FJ-24 e CRP) |
  | `topics`: `golpe` | Recusado | Só com `scam_scope: password_or_photo` (a mensagem "desconfie de quem pede senha ou foto"), assinatura `finance` + `mental_health` com `child_specialist`; sem caso narrado de vítima | Golpes comuns, com assinatura `finance` + `mental_health`; sem sextorsão nem aliciamento |
  | Qualquer `sensitive_flag`, `content_warning`, Protocolo P, `safety_gate` | Recusado | Recusado | Recusado |
  | Campo de texto livre | Recusado | Recusado | Recusado |
  | Bloco opcional de fé | Recusado enquanto `child_faith_enabled: false` em `review-config.yaml` (Padrão [F] de FJ-05) | idem | idem |
  | Fala de Guia | Assinatura `mental_health` de Revisor com `child_specialist: true` | idem | idem |
  | Template | Só versões com `audience` que contenha a faixa (RN-137) | idem | idem |

  `topics` ganha os códigos `luto` e `corpo` em `content/topics.yaml`. O player também recusa abrir, com Perfil de menor ativo, Dia de Trilha fora da faixa, mesmo por URL direta. Testes em J11.
- **RN-129 · Convite.** Dia de Trilha cujo `audience` só tem Faixas de menor não tem `mission`; tem `invitation: { text, costs_money: false, leaves_home: false }` (até 2 linhas). Contato com a família é permitido. O Convite não tem botões de marcação e não grava nada. Teste em J11.
- **RN-130 · Árvore do Perfil de menor.** Água desde o primeiro uso; Galhos e Folhas pelas regras de sempre; **sem Raízes**, porque não há Missão marcada (RN-129), e sem lugar vazio de Raiz (I41). Padrão [F] de FJ-05: o **Jardim não é desenhado** em Perfil de menor enquanto não houver conteúdo de fé infantil assinado e decisão de FJ-05; F-05 continua intacta para Perfil adulto **[D2]**. Teste em J5 e J8.
- **RN-131 · Visão do Responsável.** Regras de RF-51. Construída como leitura da projeção do Perfil de menor, aberta em memória com o PIN do Responsável; nada é copiado para o Perfil adulto. Teste em J8.
- **RN-132 · Sessão de menor.** Regras de RF-53. O contador de tempo vive em memória durante a sessão.
- **RN-133 · Som.** Efeitos curtos desligados por padrão em todos os Perfis; o adulto pode ligá-los no próprio Perfil e no Perfil de menor de que é Responsável. Sem música no MVP. Nenhum som de moeda, caixa registradora, caça-níquel ou fanfarra de prêmio (RN-139).

**Teste familiar e medição**

- **RN-134 · Dado do teste familiar (Nível 1).** Nada do teste familiar conta para F-15, para RF-38 ou para material de captação. Todo relato abre com: "Amostra de uma família, observada pelo autor; não representa o público do Evolum." O que se aprende vem do caderno de observação do adulto, fora do app. Uso público de imagem, relato ou dado do teste dispara o gatilho D-3 (§11.6).

**XP congelado**

- **RN-135 · Congelamento.** As seis condições de m §3.1: (1) nenhum arquivo de `apps/web` nem caso de uso de outro domínio importa `rewards.ts` ou as tabelas de XP; (2) nenhuma rota, cron ou job grava em `reward_grant`, `ledger_entry`, `xp_balance` ou `daily_xp`, e o cron de reconciliação (RN-10) não é criado; (3) nenhuma view de `insights`, painel ou relatório lê essas tabelas; (4) o texto "XP" não aparece em nenhuma tela; (5) ADR `docs/adr/xp-congelado.md` com o que está congelado, por quê, o que o piloto precisa mostrar para descongelar e a proibição de "métrica interna"; (6) o XP local já gravado no aparelho fica onde está, sem leitura e sem migração.

**Itens e motor**

- **RN-136 · Níveis e coerência.** `Level` aceita `Nm` (N−) e `N0` a `N6`. O `content:check` falha quando o `level` de `content/templates/meta.yaml` difere do `level` do Template registrado com o mesmo `code@version` (p §6). A Dificuldade da Trilha limita os níveis usados: Dificuldade 1 usa só `Nm` a `N1`; 2 usa `N0` a `N3`; 3 usa `N2` a `N6` **[H; faixas exatas no ADR `trilhas-e-catalogo.md`]**. A Faixa etária nunca rebaixa nem eleva a matemática: decide só o contexto (AJ-21).
- **RN-137 · Público do Template.** Cada versão em `meta.yaml` declara `audience` (lista de Faixas cujo contexto o Template serve). Os 9 Templates da fatia: `[teen_13_17, adult]`. Mudar `audience` não muda o código nem o `lock.json`. Teste em J11.
- **RN-33 · Restrições de nível (inalterada).** Vale sem lista de exceções para toda versão não retirada (J1).

**Desenho e arte (valem para qualquer estilo; FJ-20 em aberto)**

- **RN-138 · Cor e símbolo de Trilha.** Toda Trilha tem símbolo (id do catálogo de símbolos), nome e cor. Cor com contraste ≥ 4,5:1 contra a superfície para texto e ≥ 3:1 para UI, e texto sobre ela ≥ 4,5:1, em cada tema existente. Vermelho e laranja reservados à ajuda: o `content:check` recusa cor de Trilha com matiz entre 0° e 40° e saturação acima de 40% [H; o limiar exato vai no ADR `arte-e-movimento.md`].
- **RN-139 · Regras de arte para qualquer estilo** (m §3.5). Toda proposta de estilo e toda peça de arte cumprem: (1) uma metáfora só: o Mapa desenha a Árvore e o terreno; nenhum segundo mapa de progresso; (2) orçamento de RNF-01 medido no CI antes da primeira peça; (3) a Lição é legível ao sol em tela barata, em qualquer estilo; a Moldura pode ter estilo; (4) sem motor de jogo nem biblioteca de animação (RNF-18, §9.1); (5) sem brilho de cassino: confete, moeda, baú com "?", som de caça-níquel, partículas de prêmio; (6) sem cadeado, névoa que esconde e silhueta de coleção; (7) símbolo + nome + cor; vermelho e laranja só na ajuda; (8) sem geometria das Sefirot (RN-140); (9) arte original, com licença escrita em `content/art/LICENSES.md`; *Castle of Illusion* e *World of Illusion* só como sensação, nunca personagem, cenário, música, fase, vidas ou *game over* [V jurídico antes do público]; (10) funciona para 13–17 e para adulto sem infantilizar; (11) antes da escolha, cada proposta é vista num Android de entrada, ao sol, com letra grande, por pelo menos um adulto do público real e uma criança da família [H]. Itens 1 a 10 são checklist de PR de arte (Nível 1); os itens 2, 4 e 7 têm teste (J4, J12).
- **RN-140 · Mapa e Sefirot.** Disposição orgânica e assimétrica; número de Regiões diferente de 10; nada de três colunas nem 22 ligações; a Árvore do Mapa nunca é desenhada sobre o Mapa das Sefirot (RN-85). Checklist de arte; o Revisor `jewish` confere o desenho antes da arte final pública [V `jewish`].

---

## 8. Modelo de dados (§7 da 2.1)

### 8.1 Servidor

**Nada muda por causa de menores, Trilhas, Mapa ou Mochila.** Menor não gera linha no banco. `subject`, `audience`, `difficulty`, `segments`, `boss_frame`, `treasure`, `discovery` e `guide_lines` **não** vão ao servidor.

Duas migrations, imutáveis depois de aplicadas:

| Migration | Mudança | Etapa |
|---|---|---|
| `item_template_level_nm` | `CHECK` de `content.item_template.level` aceita `Nm` além de `N0` a `N6` | J1 |
| `review_domain_history` | `CHECK` de `content.review.domain` aceita `history` e `early_education` (pedagogo dos anos iniciais; só exigido no Degrau B) | J7 |

**Schema `economy`: congelado (I48).** As cinco tabelas (`reward_rule`, `reward_grant`, `ledger_entry`, `xp_balance`, `daily_xp`), os `CHECK`, os papéis e os testes de E2 ficam. Nenhuma linha é gravada fora dos testes. A frase de §7.1 da 2.1 "A Árvore não tem tabela…" ganha: "O Mapa também não; `map.ts` fica ao lado de `tree.ts`."

**`content.path`:** sem coluna nova. O `import-plan` passa a importar `paths: [...]` (b §3.2).

### 8.2 Aparelho (IndexedDB)

| Banco · Store | Mudança | Vai ao servidor? |
|---|---|---|
| `evolum-meta` · `profiles` | `DeviceProfile` vira união `adult | minor` (RN-126). Perfil de menor sem `adult_declared_at` e com `linked_user_id: null` no tipo | Perfil adulto: como hoje. Perfil de menor: **nunca** |
| Perfil · `prefs` | Sai `focus`. Entram `active_path` (RF-58), `sound_effects` (bool, falso), `frame_off` (bool, falso; RF-56), `session_hint_minutes` (só menor; RF-53) | Só os campos já espelhados em `identity.profile` (RNF-06); os novos **nunca** |
| Perfil · `intake` (nova) | RN-123 | **Nunca** |
| Perfil · `days_done`, `lesson_resume` | Chave `"{path_code}:{day_number}"` (RN-112); `openProfileDb` v2 | Não |
| Perfil · `progress_cache` | `lessons` por chave nova; o campo de XP existente fica, sem escrita nova e sem leitura (RN-135 item 6) | Não |
| Perfil · `sync_queue` | Nunca recebe escrita com Perfil de menor ativo (RN-127) | Sim, só Perfil adulto com Conta |
| Perfil · `personal`, `faith_seen` | Inalterados | Nunca |

Nenhuma store de Mapa, Tesouro, Descoberta ou Caderno de descobertas: tudo é derivado (RN-114, RN-118).

### 8.3 Conteúdo, pack e manifesto

**Arquivos de `content/`:**

| Caminho | Conteúdo |
|---|---|
| `content/paths/<code>.yaml` | `code`, `title`, `subject`, `audience` (lista de Faixas), `difficulty` (1..3), `symbol`, `color`, `guide` (opcional), `day_count`, `segments` (RN-115) |
| `content/days/<path_code>/NN.yaml` | Dia, como hoje, mais `boss_frame` (só no Dia do Guardião), `discovery` (opcional), `guide_lines` (opcional), `invitation` (só em Trilha de menor; no lugar de `mission`) |
| `content/treasures/<id>.yaml` | `id`, `name`, `page` (título, 1 a 3 frases, arte opcional), `outside_action` (texto); assinaturas como qualquer bloco |
| `content/guides/<code>.yaml` | RN-120 |
| `content/subjects.yaml`, `content/goals.yaml` | Listas fechadas da Mochila (RN-123) |
| `content/care/help-child.yaml`, `content/care/help-teen.yaml` | Textos de RF-52 |
| `content/ui/family-consent.yaml` | Termo local do Responsável, versionado |
| `content/lint/guide-terms.yaml` | RN-121 |
| `content/art/**`, `content/art/LICENSES.md` | Arte por hash (J12) |
| `content/templates/meta.yaml` | Ganha `audience` por versão (RN-137); `troco_completar@1` com `level: N0`; `mult_decomposicao@2` (J1) |
| `content/review-config.yaml` | Ganha `child_faith_enabled: false` e os domínios `history`, `early_education` |
| `content/reviewers.yaml` | Ganha `child_specialist` (bool) por Revisor |

O Dia 1 atual muda de `content/days/01.yaml` para `content/days/renovar-a-mente/01.yaml` (J3).

**Manifesto v2** (`/packs/manifest.json`, igual para todos):

```ts
interface PackManifest {
  format: 2;
  draft: boolean;
  paths: Record<string, {           // chave: path code
    title: string; subject: string; audience: AgeBand[]; difficulty: 1 | 2 | 3;
    symbol: string; color: string; guide: string | null; day_count: number;
    segments: { id: string; title: string; days: [number, number]; boss_day: number | null; treasure: string | null }[];
    days: Record<number, string>;   // day_number → content_hash
  }>;
  treasures: Record<string, string>; // id → content_hash
  guides: Record<string, string>;    // code → content_hash
  art: Record<string, string>;       // id → content_hash
  sefirot_map?: string;              // inalterado (RN-93)
}
```

O pack de um Dia ganha `boss_frame`, `discovery`, `guide_lines` e `invitation` quando existirem. `PACK_FORMAT = 2`.

### 8.4 O que muda em cada pacote

| Pacote | Mudança | Etapa |
|---|---|---|
| `@evolum/items` | `Level` com `Nm`; `mult_decomposicao@2` (N2); `mult_decomposicao@1` marcada `retired` no registro; Templates novos (RN-137, §10.3) | J1, J11 |
| `@evolum/content` | Modelo multi-Trilha; manifesto v2; regras novas do `content:check` (RN-111, RN-115 a RN-117, RN-120, RN-121, RN-128, RN-129, RN-136 a RN-138, RN-141; I39, I40, I44); importação de `paths` | J3, J6, J7, J11 |
| `@evolum/learning/domain` | `recommendPaths` (RN-124); `suggestNextDay` recebe os Dias da Trilha ativa | J3, J9 |
| `@evolum/economy/domain` | `tree.ts` (projeção da Árvore, antecipada de E10) e `map.ts` (`projectMap`); `rewards.ts` congelado | J5, J6 |
| `@evolum/db` | As duas migrations de §8.1 | J1, J7 |
| `@evolum/ui` | Componentes de Mapa (com lista acessível), Parada, Guardião, Tesouro, Caderno de descobertas, balão de fala; tokens de cor por Trilha | J5, J6, J7, J12 |
| `apps/web` | Telas novas e alteradas de §5; `lib/local` com Perfil de menor, `intake`, chaves v2; `lib/api/authed.ts` recusa Perfil de menor; remoção do XP das telas | J2 a J10 |

---

## 9. Arquitetura (§8 da 2.1)

### 9.1 Fronteiras novas (`dependency-cruiser`, a acrescentar a §8.5 da 2.1 e ao `AGENTS.md`)

10. **XP congelado.** Só arquivos de `packages/economy/src/**` importam `rewards.ts`; nada de `apps/web` nem de outro pacote importa `applyReward`, `REWARD_RULES`, `DAILY_XP_CAP` ou o schema de XP (I48).
11. **Projeções.** `projectMap` e `tree_state` ficam em `@evolum/economy/domain`; `recommendPaths` em `@evolum/learning/domain`. É proibido reimplementá-los em `apps/web` (amplia a regra 6 da 2.1 / 7 do `AGENTS.md`).
12. **Guia fora do sensível.** `apps/web/lib/screens/{help,check-in,story,practice,forgiveness,sefirot-map,tree-origin}/**` não importam componentes de Guia (I43).
13. **Mapa sem dado pessoal.** `apps/web/lib/screens/map/**` não importa `lib/local/personal*` nem `faith_seen`.
14. **Dependências proibidas crescem:** `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `pixi.js`, `three`, `phaser`, `gsap` (b §8.1), além das da 2.1.

### 9.2 Renderização, observabilidade e build

- **Renderização (ADR `renderizacao-do-aprendiz.md`, atualização em J3):** `/learn` é o Mapa; `/day/[n]` com `n` de 1 a `MAX_DAY_NUMBER` (30) e a Trilha em estado; Trilha e Faixa etária nunca em URL. Mapa, Guardião, Tesouro, Caderno de descobertas, Mochila, criação de Perfil de menor e visão do Responsável são estados de tela sem URL própria, como a História.
- **Observabilidade (ADR `observabilidade.md`, atualização em J8):** RN-127.
- **Build do teste familiar (J13):** build de preview com `NEXT_PUBLIC_FAMILY_MODE=true`, conteúdo `draft` permitido, sem DSN do Sentry, com acesso restrito aos aparelhos da família pela proteção de deploy da plataforma [V: a proteção usa cookie da plataforma, que não carrega dado de Perfil]. O build de produção falha se `NEXT_PUBLIC_FAMILY_MODE` for verdadeiro ou se houver `draft` (teste em J13). Aceitável só porque o público é a família, com adulto presente e sem tema sensível (f §7). Não vira hábito.

### 9.3 ADRs

| ADR | Quando | Conteúdo |
|---|---|---|
| `xp-congelado.md` | J2 | RN-135 |
| `perfis-de-menores.md` | J8 (antes da primeira sessão com criança) | RN-126, RN-127, RN-130, RN-131; I17 reescrito; I35; I47 |
| `trilhas-e-catalogo.md` | J3 | Matriz como metadado; uma Trilha por célula; layout de `content/`; manifesto v2; Trilha ativa fora da URL; chaves locais; RN-136 (faixas de Dificuldade × nível) |
| `ponto-de-partida.md` | J9 | RN-125; por que não é o teste adaptativo de §11 item 15 |
| `arte-e-movimento.md` | J12 | RN-138, RN-139, RNF-18; política sobre ferramentas de IA no ateliê (FJ-16) |
| `mapa-de-jogo.md` | **Depois do teste da moldura** (g §7.3) | Até lá, as regras vivem nesta especificação (RN-114 a RN-119) |
| `stack.md` (atualização) | J4 | Dependências proibidas novas |

---

## 10. Conteúdo do teste familiar (§9 da 2.1)

### 10.1 Regiões

| Região (Trilha) | `audience` | Dificuldade | Símbolo e cor de partida (c §3.6) | Trechos e Guardião | Guia | Fonte do conteúdo | Situação |
|---|---|---|---|---|---|---|---|
| **Renovar a Mente** (`renovar-a-mente`) | `[adult]` | 1 | broto de três folhas, `#1f5f3f` | Trecho 1 = Dias 1 a 8, Guardião no **Dia 8** (FJ-22, decidida; §10.2); Trechos 2 e 3 = Dias 9 a 15 e 16 a 21, sem Guardião até haver conteúdo; o Trecho com o Dia 16 nunca tem Guardião | Nenhum (narrador "vizinho sábio") | Fatia de §9.2 da 2.1 | Dia 1 em `draft`; Dias 2 a 8 em escrita (E18) |
| **Raciocínio** (código neutro, ex.: `raciocinio-pedrinhas`) | `[child_6_9, child_10_12, teen_13_17]` (porta das crianças e jovens, FJ-03) | 1 | triângulo com três pontos, `#2f45a3` | Trecho 1 = 5 Paradas + Guardião-enigma (Dia 6) | Pitágoras + Protagonista | Templates de §10.3 | A escrever (J11) |
| **Perguntar** (código neutro) | `[child_10_12, teen_13_17]` no teste; `[child_6_9]` só com perguntas sobre o mundo (r §2.2) | 1 | lamparina, `#6b3e91` | Trecho 1 = 5 Paradas + Guardião-afirmação ("Coragem é nunca ter medo") | Sócrates + Protagonista | Autoral (d3 §3) | **Regra de corte:** entra só se estiver escrito e revisado em 3 semanas a partir da verificação desta revisão; senão o teste começa sem ele (f §3.2) |

As cores são de partida; a cor final depende de FJ-20 e passa por RN-138. Raciocínio usa o Eixo M; Perguntar usa os Eixos M e E [H, rever na fase 2]. Os Dias de Raciocínio e Perguntar são `techne` (habilidade verificável: contar, medir, achar contraexemplo), com no mínimo 3 Itens `knowledge` (RN-25); isso evita no Perfil de menor o rodapé e o check-in de `ethos`. Raciocínio serve de 8 a 17 anos numa Trilha só: o registro do texto deve funcionar para 13–17 sem infantilizar (RN-139 item 10), e a Faixa etária não muda a matemática (AJ-21). Se o jovem achar a Trilha infantil, isso é achado do teste, não motivo para abrir outra Trilha antes de P9 [H]. A versão adulta de Raciocínio (`[adult]`) só entra se houver tempo [H].

### 10.2 Guardião da Região adulta (FJ-22, decidida)

O Guardião do Trecho 1 de Renovar a Mente é o **Dia 8**, com o Núcleo de §9.2 da 2.1 (porcentagem, desconto e preço por quilo) e a moldura "**A promoção que engana**": um folheto com um "leve 3, pague 2" que sai mais caro por quilo e um desconto calculado sobre o preço inflado. É o golpe como mecanismo, sem rosto, sem nome de pessoa, sem grupo social reconhecível, e quem já caiu nunca é tratado como tolo (I34, I24, AJ-11). Os Itens são os de §9.2 (`preco_por_unidade` e `porcentagem_ancora` com `assessment_role: pre`, e os 2 gerados de revisão de troco e decomposição), com dica em três degraus. Tesouro de partida: página "Como ler uma promoção" + a Missão do Dia 8 (comparar o preço por quilo de dois itens). Revisores: MAT, FIN, LS (E-25). O Dia 8 continua com o mesmo número, Missão e Bloco opcional (História de Isaque). Para criança e jovem, o Guardião é um enigma (o Guardião-enigma de Raciocínio), nunca golpe (FJ-22).

### 10.3 Templates do teste familiar

| Template | Nível | `audience` | Uso | Origem |
|---|---|---|---|---|
| `amigos_do_dez` | Nm | `[child_6_9, child_10_12]` | **Fora do teste familiar**: ninguém tem menos de 8 (FJ-02) e a Trilha inclui 13–17; fica para a fase 2 | p §4.3, Prioridade 1 |
| `agrupar_dezenas` | Nm | `[child_6_9, child_10_12]` | idem | idem |
| `dobro_metade` | N1 | `[child_6_9, child_10_12, teen_13_17, adult]` | Raciocínio | idem |
| `repartir_igual` | N1 | idem | Raciocínio | idem |
| `estimativa_faz_sentido` | N0 a N2 por parâmetro | idem | Raciocínio e Guardião | idem |
| `mult_decomposicao_inteiros` | N1 | idem | Variante só com inteiros (6 × 49, 4 × 19, 7 × 99) | p §5 |
| `numeros_figurados` | N1 | `[child_10_12, teen_13_17, adult]` | Fora da Trilha Raciocínio do teste, porque o `audience` não cobre 8–9 (RN-128); o Guardião-enigma usa `estimativa_faz_sentido` | p §4.3, Prioridade 2 |

Cada Template segue E3: parâmetros com restrição explícita, distrator por regra de erro nomeada (RN-32), explicação passo a passo, oráculo independente nos testes de propriedade, assinatura MAT e revisão de microcopy com alguém de EJA e, para criança, com professora dos anos iniciais (FJ-08). A ordem de autoria é a da tabela; a regra de corte vale do fim para o começo.

### 10.4 Quem revisa no teste familiar

| Papel | O quê | Sem a assinatura |
|---|---|---|
| Psicólogo com CRP **e experiência em infância** (`mental_health`, `child_specialist: true`) | `help-child.yaml`, `help-teen.yaml`, falas de Guia para menor, termo local, Orientação ao Responsável | **Nenhuma sessão com criança** (portão de J14, sem exceção) |
| Educador matemático (MAT) | Templates novos e `mult_decomposicao@2` | Template fica `draft`; no teste familiar, `draft` é aceito no build restrito (§9.2) |
| Filosofia antiga ou letras clássicas (`history`) | Falas `source` e `biographical` de Pitágoras e Sócrates | No teste: checklist à mão contra d2, d3 e r (m Degrau A). Antes do público: assinatura obrigatória |
| Linguagem simples (LS) | Tudo | Igual à 2.1 |
| Professora dos anos iniciais (`early_education`) | Registro 6–9 | Recomendado antes de C; obrigatório antes do público (Degrau B) |

---

## 11. Plano de implementação novo

### 11.1 Ponto de partida (o que já está construído)

| Etapa | Estado em `implementacao/integracao` | O que esta revisão muda nela |
|---|---|---|
| E0 | Feita | J0 atualiza `AGENTS.md`, `prd.md` e `decisoes-do-fundador.md` |
| E1 | Feita | Regras novas de `dependency-cruiser` (§9.1) entram em J2 e J4 |
| E2 | Feita (cinco schemas, ledger protegido) | Ledger congelado (I48); duas migrations novas (J1, J7) |
| E3 | Feita (9 Templates) | J1 corrige `mult_decomposicao` e `troco_completar`; J11 acrescenta Templates |
| E4 | Feita (Dia 1 `draft`) | J3 torna multi-Trilha; J6, J7, J11 acrescentam regras |
| E5 | Feita (shell, ajuda offline, Sair agora, check-in) | J10 acrescenta a ajuda por faixa |
| E6 | Feita (player do Dia 1 local; mostra "+10 XP") | J2 tira o XP; J3 troca as chaves locais |

### 11.2 Etapas J0 a J14

Cada etapa termina com CI verde e PR revisado. "Pode começar" diz o que precisa estar pronto antes. As estimativas são grosseiras, de b §9.2, para um engenheiro experiente **[H]**.

#### J0 · Documentos, verificação e assinatura · bloqueia **[C]**
- **Objetivo:** fonte de verdade antes de qualquer código de menor.
- **Entregáveis:** verificação desta revisão pelo engenheiro (o); incorporação no documento principal como Revisão 3; `docs/product/prd.md` atualizado; `AGENTS.md` com a tabela de §4.3, as regras de §9.1, os nomes de §2.4 e os itens de §12; `docs/foundation/decisoes-do-fundador.md` com as decisões de 06/12 e as FJ de §13.1 para assinatura; nota em F-04/F-07: "XP congelado no MVP".
- **Testes:** nenhum de código. Revisão humana.
- **Pronto quando:** o fundador assinou **FJ-01** (I17 reescrito); o engenheiro liberou a revisão; o `AGENTS.md` não contém "Público 18+" sem a exceção do Modo família.
- **Pode começar:** já. Não bloqueia J1 a J5.

#### J1 · Correções de p · bloqueia **[C]** e **[Pub]**
- **Objetivo:** o Dia 1 cumpre RN-33 e os níveis declarados batem com o código.
- **Entregáveis:** (1) `packages/items/src/templates/multiplication-by-decomposition.v2.ts`, igual ao v1 exceto `level: "N2"`; registro `mult_decomposicao@2`; entrada nova em `content/templates/lock.json`; o hash de v1 não muda. (2) `mult_decomposicao@1` marcada `retired: true` no registro: continua carregável (RN-34a, RNF-16), mas o `content:check` recusa Dia que aponte para versão retirada. (3) Remoção de `CENT_STEP` de `templates.property.test.ts`: o teste de RN-33 vale para toda versão não retirada, sem lista de exceções. (4) `content/days/renovar-a-mente/01.yaml` (ou `01.yaml`, se J3 ainda não entrou) com o slot 4 em `mult_decomposicao@2`; a Microlição não muda. (5) `content/templates/meta.yaml`: entrada `mult_decomposicao@2` com `level: N2`; `troco_completar@1` com `level: N0`. (6) Regra do `content:check`: `meta.level` igual ao `level` do Template registrado (RN-136). (7) `Level` com `Nm`; migration `item_template_level_nm`.
- **Testes:** propriedade de RN-33 verde sem exceção; exemplo de p §10 q4 (6 × R$ 4,90 = R$ 29,40) reproduzido por v2 com Semente fixa; fixture com `meta.level ≠ registry.level` falha com mensagem em português; fixture com Dia apontando para `mult_decomposicao@1` falha; teste do `lock.json` verde (v1 intacto, v2 novo); `level = 'Nm'` grava contra Postgres real.
- **Pronto quando:** `pnpm test`, `pnpm content:check` e `pnpm db:migrate` verdes; o Dia 1 usa v2.
- **Pode começar:** já (não depende de assinatura). Esforço: 1 dia.

#### J2 · XP fora da tela e congelado · bloqueia **[P]**
- **Objetivo:** cumprir a decisão do fundador: nenhuma tela mostra XP, nenhum fluxo o grava, o código fica.
- **Entregáveis:** remover a exibição e o cálculo de XP de `apps/web/lib/screens/today/today-screen.tsx`, `apps/web/app/(learn)/today/page.tsx`, `apps/web/lib/screens/lesson/lesson-end.tsx`, `apps/web/lib/screens/profiles/profiles.tsx`, `apps/web/lib/screens/day/mission-view.tsx`, `apps/web/app/(learn)/me/page.tsx` e `apps/web/lib/local/attempts.ts`; `apps/web/lib/local/profile-db.ts` deixa de escrever XP (o campo e a versão do banco ficam, RN-135 item 6); Fim natural (RF-54); regra 10 de §9.1; teste de arquitetura das quatro tabelas; ADR `xp-congelado.md`; atualização de RN-01 a RN-11 no texto incorporado.
- **Testes:** E2E que percorre entrada, Hoje, Mapa (lista atual), Dia 1 completo, Missão, Árvore, Eu e Perfis, com e sem Modo calmo, e falha se achar "XP" (I48, RF-28 CA1); `dependency-cruiser` falha com fixture que importa `applyReward` de `apps/web`; teste de unidade: `attempts.ts` não chama nada de `@evolum/economy`; os testes de E2 e de `rewards.ts` continuam verdes.
- **Pronto quando:** um Visitante conclui o Dia 1 em modo avião e vê "Você praticou: …" sem número (substitui o "Pronto quando" de E6).
- **Pode começar:** já (decisão fechada pelo fundador). Esforço: 1 dia.

#### J3 · Multi-Trilha com uma Trilha só · bloqueia **[P]**
- **Objetivo:** o modelo de conteúdo e o aparelho aceitam N Trilhas, sem mudar o comportamento de hoje.
- **Entregáveis:** b §3.2 inteiro (`ContentModel` com `paths`, `selectDays` por Trilha, `rules.ts` com `day_count` por Trilha e `day1_open_answer` por regra, `import-plan` com `paths`, manifesto v2 de §8.3, `pack-client` v2); `pathSchema` com os campos de §8.3 e `segments`; `content/paths/renovar-a-mente.yaml` com `audience: [adult]`, `difficulty: 1`, símbolo, cor e os Trechos de §10.1 (o `boss_day: 8` só entra com J6); mudança para `content/days/<path>/NN.yaml`; `MAX_DAY_NUMBER = 30` e rotas estáticas `/day/1` a `/day/30`; `prefs.active_path` (padrão `renovar-a-mente`); `openProfileDb` v2 (RN-112); regra de código neutro (RN-111); ADR `trilhas-e-catalogo.md`; atualização do ADR de renderização.
- **Testes:** fixture com duas Trilhas, cada uma com Dia 1, sem colisão no pack nem no manifesto; manifesto idêntico para quaisquer preferências; `segments` com buraco, repetição ou `boss_day` fora do Trecho falham; código de Trilha com "infantil" falha; migração do banco local v1 → v2 com fixture: nada some; `/day/1` a `/day/30` respondem 200 e não são dinâmicas; nenhuma requisição contém o código da Trilha na URL; todos os E2E de E5 e E6 verdes.
- **Pronto quando:** o app se comporta como antes, com uma segunda Trilha `draft` de fixture visível só no preview.
- **Pode começar:** já. Esforço: 4 a 5 dias.

#### J4 · Orçamento no CI e dependências proibidas · bloqueia J12 e **[Pub]**
- **Objetivo:** o jogo não come o orçamento em silêncio.
- **Entregáveis:** orçamento de bundle de RNF-01 no CI (antecipado de E17); verificação de arte no `content:build` (RNF-01); regra 14 de §9.1 em `.dependency-cruiser.cjs` e `packages/eslint-config/restrictions.js`; atualização do ADR `stack.md`.
- **Testes:** CI falha com fixture de bundle acima do orçamento e com fixture de arte acima de 150 KB; `dependency-cruiser` falha com fixture que importa `lottie-web`.
- **Pronto quando:** os três testes falham com as fixtures e passam sem elas.
- **Pode começar:** já. Esforço: 1 a 2 dias.

#### J5 · Árvore local (parte de aparelho de E10, antecipada) · bloqueia **[P]**
- **Objetivo:** a Árvore, única progressão visível, existe no aparelho antes do Mapa.
- **Entregáveis:** `packages/economy/src/domain/tree.ts` (RN-12 a RN-18, RN-130) lendo os fatos locais; tela `/tree` com SVG provisório (formas simples, sem estilo decidido, cumprindo RN-139) e lista acessível (RF-16); gate de I7 na projeção. Ficam em E10, para depois: `GET /api/me/tree`, a página "De onde vem a imagem da árvore" e o componente `sefirot-map`.
- **Testes:** I5: 1.000 sequências aleatórias de fatos (com `fiz` → `nao_deu`, nova `mission_version`, zero fatos → Água); I7: fatos de fé não geram Galho nem Folha; I46: mesma sequência com intervalos de datas diferentes dá o mesmo estado; nenhum dígito no SVG; TalkBack lê Água, Raízes, Galhos, Folhas, Jardim; Perfil de menor (fixture de tipo) sem Raízes e sem Jardim.
- **Pronto quando:** marcar "Tentei" na Missão do Dia 1 faz uma Raiz aparecer no aparelho, e nada a remove.
- **Pode começar:** já. Esforço: 2 a 3 dias.

#### J6 · Mapa, Trechos, Guardião, Tesouro, Descoberta e Caderno de descobertas · bloqueia **[P]**
- **Objetivo:** a cara de jogo, sem perda e sem acaso, sobre a mesma Árvore.
- **Entregáveis:** `packages/economy/src/domain/map.ts` (RN-114); tela do Mapa em `/learn` (RF-42) com a lista atual como lista acessível; RF-43, RF-44, RF-45, RF-54, RF-55, RF-56; Caderno de descobertas em "Eu"; `content/treasures/`; `boss_frame`, `discovery` no schema do Dia; regras do `content:check` de I39, I40, I44, RN-115 a RN-117 e RN-141; `boss_day: 8` em `renovar-a-mente` com o Dia 8 de fixture `draft` (o texto real é E-25); lint de termos de §2.3; Modo calmo por atributo `html[data-calm]`.
- **Testes:** I38 junto com I5 (propriedade); tipo `NodeState` sem `locked`; nenhuma Parada com cadeado; nenhum número no Mapa; Guardião: sem cronômetro, vidas ou contador (componente); concluído só com "Não sei" guarda o Tesouro; "Pular o Guardião" não muda nada; sair no meio e voltar retoma; Caderno de descobertas sem contagem e sem lacuna; `replay` deixa o IndexedDB idêntico; `frame_off`: DOM do Item igual com e sem Moldura; com Modo calmo, `getAnimations().length === 0` no Mapa e no Guardião; fixtures do `content:check` (Guardião em Dia `ethos`, `boss_day` com `sensitive_flags`, campo `chance`, `treasure` em Dia `confessional`, Região chamada "Paraíso"); I11 continua verde (nenhuma requisição nova).
- **Pronto quando:** um adulto percorre o Trecho 1 de Renovar a Mente no Mapa (Dias 1 a 8 em fixture), enfrenta o Guardião do Dia 8 respondendo só "Não sei", guarda o Tesouro, vê a página no Caderno de descobertas, e nada sai do aparelho além do que já saía.
- **Pode começar:** depois de J3 e J5 e da verificação desta revisão por o; usa a decisão de FJ-22 e o padrão de FJ-21. Não precisa de FJ-01. Esforço: 4 a 5 dias.

#### J7 · Guias e falas · bloqueia **[C]** (schema, I43, lint) e **[Pub]** (Revisor `history`)
- **Objetivo:** personagens com falas declaradas e fora do sensível.
- **Entregáveis:** `content/guides/` (RN-120); `guide_lines` no Dia; tela "Quem é este guia?" (RF-46); balão com rótulo "fala imaginada"; lint de RN-121; regra 12 de §9.1; migration `review_domain_history`; `child_specialist` em `reviewers.yaml`.
- **Testes:** fixture para cada regra de RN-120 (`source` sem `reference`, `imagined` com Guia sem `imagined_allowed`, aspas sem `reference`); fixture para cada termo de RN-121; teste de renderização: nenhum Guia nas telas de I43; `dependency-cruiser` falha com fixture que importa o balão em `lib/screens/help`; `review.domain = 'history'` grava contra Postgres real.
- **Pronto quando:** um Dia de fixture com falas das três camadas passa, e cada fixture inválida falha com mensagem em português.
- **Pode começar:** depois da verificação por o. Esforço: 2 dias.

#### J8 · Modo família e Perfis de menor · bloqueia **[C]**
- **Objetivo:** uma criança pode jogar no celular da família sem que nada dela saia do aparelho.
- **Entregáveis:** flag `NEXT_PUBLIC_FAMILY_MODE` (falsa por padrão); `DeviceProfile` união (RN-126); PIN obrigatório em Perfil adulto com Modo família (I47; bloqueio sem cifragem, antecipado de E12); RF-04 com Modo família; RF-49, RF-50, RF-51, RF-53, RF-57; I35 e RN-127 (`authed.ts`, `sync_queue`, oferta de Conta, RF-39); seletor de Perfil só com apelido e cor (I41); check-in ausente para menor (RF-24 CA4); Constância ausente para menor (RF-08 CA3); filtro de catálogo (RN-110); Árvore do menor (RN-130); termo local `content/ui/family-consent.yaml` (`draft` até revisão de r e conferência jurídica, FJ-17); ADR `perfis-de-menores.md`; atualização do ADR `observabilidade.md`.
- **Testes:** I35: E2E com Perfil de menor ativo em Lição, Mapa, Guardião, Caderno de descobertas, Mochila e ajuda, inspecionando corpo, URL, query e cabeçalhos de toda requisição (sem Conta no aparelho, porque E7 ainda não existe; o cenário com Conta entra em E7); unidade: `sync_queue` sem escrita com Perfil de menor; tipo: ligar Perfil de menor a Conta não compila; I17: build de produção sem caminho para criar Perfil de menor; build de produção falha com a flag verdadeira; "menos de 18" não chega a Lição, com e sem flag; I47: Perfil de menor não abre Perfil adulto sem PIN; criar Perfil de menor sem PIN definido é impossível; apagar Perfil de menor remove banco e entrada (RF-57); visão do Responsável não mostra Caderno de descobertas, fé, Espaço pessoal nem ajuda (I44); seletor sem progresso; Perfil de menor não vê Trilha `[adult]` nem por URL direta.
- **Pronto quando:** um adulto com PIN cria um Perfil `child_10_12`, a criança joga uma Parada de fixture em modo avião e com rede, e o teste de rede não encontra nenhuma requisição com dado dela.
- **Pode começar:** depois de **FJ-01 assinada** e de J0 e J3 (b §10 item 5: nada de código de menor antes da assinatura e da especificação). Esforço: 3 a 4 dias.

#### J9 · Mochila, recomendação e Prova de porta · bloqueia **[C]**
- **Objetivo:** conhecer a pessoa sem revelar nada.
- **Entregáveis:** store `intake` (RN-123); `content/subjects.yaml` e `content/goals.yaml`; telas de RF-47 (adulto depois da primeira Lição; menor na criação); `recommendPaths` (RN-124); Prova de porta (RF-48, RN-125); "Isso está fácil" e "Isso está difícil" em cada Região, trocando de Trilha sem perda; remoção de `Prefs.focus`; ADR `ponto-de-partida.md`.
- **Testes:** lint das listas (I45); teste de rede durante a Mochila (nenhuma requisição com resposta); propriedade de `recommendPaths` (determinística; nunca esconde Trilha visível); Prova de porta: para no segundo erro, nunca mais de 3 Itens, não grava `attempt` nem fila (IndexedDB só ganha `start_choice`); refazer a Mochila não muda Árvore nem Mapa.
- **Pronto quando:** um adulto termina o Dia 1, faz a Mochila, recebe uma sugestão com "por que sugerimos" e escolhe outra Região sem perder nada.
- **Pode começar:** a parte de adulto, depois de J3 e da verificação por o; a parte de menor, depois de J8. Esforço: 2 dias.

#### J10 · Ajuda por faixa · bloqueia **[C]** (sem exceção)
- **Objetivo:** I36.
- **Entregáveis:** RF-52; `content/care/help-child.yaml` e `help-teen.yaml` com os textos de partida de r §3.2 e §3.3 em `draft`; contatos novos em `contacts.yaml` com `verified_at` [V: CVV para menores, canal de violência online, orientação do Conselho Tutelar]; áudio de 6–9 no pré-cache do app shell quando gravado; RF-23 CA4 alterado.
- **Testes:** E2E offline, sem Conta, com um Perfil de cada faixa: a versão certa abre, na mesma URL; sem Guia; abrir não grava nada e não faz requisição com Perfil de menor; "Sair agora" em todas; a trava de RF-50 não intercepta o botão; versão 6–12 sem as palavras "suicídio", "abuso", "estupro" (lint); axe sem violações.
- **Pronto quando:** os E2E passam e os dois textos de menor estão **assinados** pelo psicólogo com CRP de infância (FJ-08); sem assinatura, o código está pronto, mas o portão de J14 continua fechado.
- **Pode começar:** depois de FJ-01 e J8. Esforço: 1 a 2 dias de código; a assinatura depende de pessoa.

#### J11 · Conteúdo e Templates do teste familiar · bloqueia **[C]** (Raciocínio) e **[P]** (texto do Dia 8)
- **Objetivo:** ter o que jogar, dentro do permitido.
- **Entregáveis:** regras do `content:check` de RN-128, RN-129 e RN-137; `luto` e `corpo` em `topics.yaml`; `child_faith_enabled: false`; Templates de §10.3, na ordem, com testes de E3; Trilha Raciocínio (5 Paradas + Guardião + Tesouro + Descobertas + falas de Pitágoras e do Protagonista) em `draft`; texto real do Dia 8 Guardião-golpe (E-25); Perguntar sob a regra de corte. Escrita: FJ-18 (Padrão [F]: o fundador escreve, com convite a alguém da família ou a um editor).
- **Testes:** fixture para cada linha de RN-128 (`emocao` em Trilha `child_10_12`, `golpe` em `child_6_9`, `golpe` em `child_10_12` sem `scam_scope`, `sensitive_flags`, `content_warning`, texto livre, Bloco de fé com a flag falsa, Template com `audience` sem a faixa); Dia de Trilha de menor com `mission` falha; com `invitation` sem as flags falha; testes de propriedade dos Templates novos (10.000 Sementes, oráculo independente, distratores distintos, RN-33 para `Nm`, `N0`, `N1`).
- **Pronto quando:** `pnpm content:check` passa com Raciocínio inteiro em `draft` e falha com cada fixture; as falas foram conferidas à mão contra as listas de d2, d3 e r por dois adultos (m Degrau A).
- **Pode começar:** Templates e escrita, já; regras de menor, depois de J8. O caminho crítico real do teste familiar é este conteúdo revisado (b §13). Esforço de código: 3 a 4 dias; de conteúdo: depende de pessoas.

#### J12 · Arte e movimento · bloqueia **[Pub]**; bloqueia **[C]** só se o build do teste tiver arte final
- **Objetivo:** dar rosto ao jogo dentro do orçamento, no estilo que o fundador escolher.
- **Entregáveis:** depois de **FJ-20**: tokens por Trilha (`--path-color`, `--path-color-strong`, `--path-on-color`), `data-theme` se o estilo pedir tema escuro, RN-138 no `content:check`, pipeline `content/art/` (SVGO, hash, manifesto `art`), `LICENSES.md`, RNF-18, ADR `arte-e-movimento.md`. **Antes de FJ-20**, o teste familiar usa formas simples e os símbolos de §10.1, que já cumprem RN-139.
- **Testes:** contraste de cada cor em cada tema (fixture abaixo de 4,5:1 falha); cor de Trilha vermelha ou laranja falha; Modo calmo e `prefers-reduced-motion` sem animação ativa; orçamento de J4 verde com a arte real.
- **Pronto quando:** a arte da Região escolhida está no orçamento, passa no teste de RN-139 item 11 e tem licença escrita.
- **Pode começar:** depois de FJ-20 e J4. Esforço: 2 a 3 dias de código; a arte depende do ilustrador (FJ-16).

#### J13 · Build do teste familiar · bloqueia **[C]**
- **Objetivo:** um build só para os aparelhos da família, sem tocar a produção.
- **Entregáveis:** §9.2 (build de preview com Modo família, `draft` permitido, sem DSN do Sentry, acesso restrito); RF-56 visível só nesse build; instruções de instalação do PWA na tela inicial (b §10 item 2) [V regra atual do WebKit para quem usa iPhone].
- **Testes:** build de produção: sem `draft`, flag falsa, sem caminho para Perfil de menor, sem a preferência `frame_off`; build do teste: flag verdadeira e sem nenhuma referência a DSN do Sentry no bundle.
- **Pronto quando:** o build abre em dois celulares da família, instalado, e o teste de I35 passa nele.
- **Pode começar:** depois de J8. Esforço: 1 dia.

#### J14 · Portões do Degrau A (não é código) · bloqueia **[C]**
- **Objetivo:** governança proporcional que se cumpre (g §7, m §3.7).
- **Entregáveis:** (1) psicólogo com CRP de infância nomeado e textos de J10 assinados; (2) termo do Responsável de **cada** criança (das sobrinhas, os pais delas) e assentimento colhido por outro adulto que não o fundador; (3) pré-registro de uma página: hipóteses H-J1 a H-J7, critérios de parada P-1 a P-6, pivôs V-1 a V-5, gatilhos D-1 a D-6, teste da moldura (g §3.3), data de fim (3 a 4 semanas, sem prorrogação), leitor de fora que lê os resultados **antes** do fundador; (4) Orientação ao Responsável de uma página (r §3.4, §4.4); (5) segundo observador em parte das sessões; (6) I37 conferido à mão por dois adultos, se o lint de J11 ainda não estiver verde; (7) **Degrau A′:** conferência jurídica rápida antes de qualquer criança de outro Responsável, mesmo da família (FJ-17) [V].
- **Testes:** checklist assinado no repositório (sem dado pessoal, sem nome de criança).
- **Pronto quando:** os itens 1 a 6 estão marcados antes da primeira sessão com criança, e o item 7 antes da primeira sessão das sobrinhas (FJ-02: elas participam).
- **Pode começar:** já (documentos), em paralelo com o código.

### 11.3 Faixa adulta, que não para

É a guarda contra a deriva (h, g, AJ-24). Corre em paralelo a J0 a J14, com o mesmo build:

| Etapa | O que fica | O que esta revisão muda |
|---|---|---|
| **E11** Camada de fé local | Inteira, no aparelho | "Pronto quando": "quem pula todos os Blocos opcionais conclui a fatia com a mesma Árvore, salvo o Jardim" (sai "mesmo XP"); nenhuma Descoberta nem Tesouro em bloco de fé (I44) |
| **E12** Espaço pessoal | Fechar o dia, caderno, carta não enviada, exportação local, spike de cifragem | O bloqueio por PIN foi para J8 |
| **E13** Constância, retorno, Modo calmo | Inteira | I28: o teste global de "XP" fica em J2; aqui, o Dia 1 e o Mapa em Modo calmo sem animação |
| **E18** Conteúdo da fatia | Trabalho editorial dos Dias 1 a 8 | Dia 8 com moldura de Guardião (E-25) |
| **Fase 0 (E-11)** | 5 a 8 adultos do público real, por parceiro, remunerados, na mesma build, versão "jornada sóbria" × "jogo" (h §8.3) | Condição de P9 (FJ-10, AJ-24) |

Os adultos da fase 0 usam o Evolum como Visitantes (sem Conta): E7 e E8 não são necessárias para eles.

### 11.4 Pausadas, suspensas e retomada

| Etapa | Situação | Retomada |
|---|---|---|
| **E7** Conta, idade e consentimento | **Pausada** até P9 | Ao retomar: acrescentar o E2E de I35 com um Perfil adulto com Conta e um Perfil de menor no mesmo aparelho (AJ-03); "Guardar minha árvore" nunca em Perfil de menor |
| **E8** Aprendizagem no servidor | **Pausada** até P9 | Ao retomar: `path_code` de qualquer Trilha com `audience` adulto; payload sem estado de progresso (I16) |
| **E9** Economia de XP | **Suspensa, não apagada** (decisão do fundador) | Só por decisão escrita do fundador e ADR (I48). Os testes de I3, I7 e I16 que ela tinha estão em J2, J5, J6 e E2 |
| **E10** Missões e Árvore | **Parte de aparelho antecipada em J5**; resto (`GET /api/me/tree`, página "De onde vem a imagem da árvore", componente `sefirot-map`) pausado até P9 | Sem mudança de texto, exceto "Missão não gera XP" → "Missão não grava nada além do Status" |
| **E14** Turma e Facilitador | **Pausada** até P9 | Perfil de menor nunca entra em Turma |
| **E15** Métricas | **Pausada** até P9 | Teste novo de I46: nenhuma view com duração de sessão; nenhuma view lê tabela de XP (I48) |
| **E16** Privacidade da Conta | **Pausada** até P9 | Sem mudança |
| **E17** Desempenho e aparelho real | Orçamento de bundle antecipado em J4; o resto pausado | O relatório de aparelhos inclui o Mapa e o Guardião |
| **E19** Prontidão | **Pausada** | Inclui o Degrau C (§11.6) |

**P9 · Rodada curta do conselho** depois do teste familiar e da fase 0: lê os resultados (lidos antes por alguém de fora), decide o teste da moldura (V-1 a V-5), o ADR `mapa-de-jogo.md`, a fase 2 da matriz e **marca a data de retomada de E7**. Se D-1 disparar (nenhum adulto do público real usou o app), P9 não decide nada sobre crianças.

### 11.5 Ordem e paralelismo

```
Já:            J0 (docs) ─┐   J1   J2   J3 ──┬── J5 ──┐   J4   J14 (docs)   E11/E12/E13/E18 (faixa adulta)
                          │                  │        │
Após o (verif.):          │   J7   J9 (adulto)        └── J6        J11 (Templates e escrita)
                          │
Após FJ-01 assinada: ─────┴── J8 ── J10 ── J13      J9 (menor)   J11 (regras de menor)
Após FJ-20:                                         J12
                    ─── [P] protótipo jogável: J2 + J3 + J5 + J6 (+ texto do Dia 8 de J11)
                    ─── [C] primeira sessão com criança: [P] + J0 + J1 + J7 + J8 + J9 + J10 + J11 + J13 + J14 (+ J12 se houver arte final)
                    ─── teste familiar (3 a 4 semanas) ‖ fase 0 com 5 a 8 adultos ─── P9 ─── E7, E8, E10 (resto), E14, E15, E16, E17, E19
```

**Estimativa grosseira** só de código, para um engenheiro experiente: J1 a J13 em 5 a 7 semanas **[H, somando b §9.2 e esta revisão]**. O caminho crítico não é código: é o psicólogo com CRP de infância (J10, J14) e o conteúdo revisado de Raciocínio (J11).

**Cortes, se o tempo faltar**, nesta ordem (nenhum invariante Nível 0 entra na lista): (1) Perguntar inteiro (regra de corte); (2) `numeros_figurados`; (3) a versão adulta de Raciocínio; (4) RF-51 para 13–17 (fica só para 6–12); (5) arte final (J12): o teste roda com formas simples. Brincar, Explorar e o Template composto já estão fora (§12).

### 11.6 Gatilhos datados e degraus de governança

| Gatilho (g §6.2) | Consequência |
|---|---|
| **D-1** Fim do teste familiar sem nenhum adulto do público real tendo usado o app | P9 não decide fase 2 da matriz nem Região infantil nova; a próxima etapa é só a fase 0 |
| **D-2** Fim do teste familiar sem a fatia adulta pronta para teste | Congela qualquer feature infantil nova até ela estar |
| **D-3** Uso público de imagem, relato ou dado do teste familiar | O fundador declara por escrito e retira (RN-134) |
| **D-4** Métrica de uso aparece como sucesso em relatório ou conversa | Retira a métrica; revisão de I46 com alguém de fora |
| **D-5** **06/03/2027** sem nenhum adulto do público real tendo usado uma Lição | Pausa todo desenvolvimento novo até a fase 0 acontecer |
| **D-6** Indicador de deriva (FJ-11) abaixo de 60% em um mês | Revisão com alguém de fora; no segundo mês, pausa das features infantis |

Degraus (m §3.7): **A** = J14 (antes da primeira sessão com criança); **A′** = conferência jurídica rápida antes das sobrinhas; **B** (antes de qualquer criança de fora da família) = lint Nível 0 de I37, I40, I42 verdes, Revisor `history` nomeado, professora dos anos iniciais, rodada curta com r e h, parecer jurídico completo; **C** (antes do público) = todo o resto desta revisão, ADRs restantes, arte final no orçamento, política de IA no ateliê, modo "sem moldura" (FJ-28), Revisor `jewish` sobre o desenho do Mapa (RN-140), E7 a E19.

---

## 12. Fora de escopo do MVP (§11 da 2.1)

**Item que sai (reescrito):**
- **12.** Texto novo: "Menores de 18 anos no produto público e em Conta. No MVP, menores só usam o Evolum pelo Modo família, só no aparelho, no teste familiar (I17)."

**Itens que mudam de texto:**
- **2.** Acrescentar: "Avatar personalizável, roupas, temas ou cosméticos desbloqueáveis (c §1 #14)."
- **15.** Acrescentar: "A Prova de porta (RN-125) não é teste adaptativo." (FJ-13)

**Itens que entram:**

20. Qualquer tela de XP, qualquer fluxo que grave XP e qualquer relatório, painel ou view que o leia (I48).
21. Brincar, Explorar e enigmas livres fora dos Dias (AJ-14), até o teste da moldura.
22. Template composto para o Guardião (p §8.2), até ADR depois do teste familiar.
23. Motores de jogo e bibliotecas de animação: Motion, Lottie, Rive, Pixi, Three, Phaser, GSAP (§9.1).
24. Painel remoto do Responsável, sincronização entre aparelhos da família, backup em arquivo de Perfil de menor (b §10 itens 2 e 7).
25. Música.
26. Figuras bíblicas como Guias ou mascotes; Jesus, Deus ou anjos como personagem, avatar ou voz (D2-B1, D2-B2) **[D2]**.
27. Guardião que seja pessoa, povo, pecado, emoção, demônio ou figura bíblica; Guardião em Dia de fé, emoção ou cuidado (I39).
28. Guias além de Pitágoras, Sócrates e o Protagonista; visitantes brasileiros reais; Hipátia, Pascal, Fibonacci (fase 2, FJ-06).
29. Camada de fé em Trilha de menor, até FJ-05, consulta a pais de outra fé e sem religião, e revisão com educador cristão de crianças (AJ-18) **[D2]**.
30. Para Perfil de menor: emoção, crise, violência, proteção do corpo, perdão, luto, corpo e comida; golpes para 6–9; para 10–12, qualquer golpe além de "desconfie de quem pede senha ou foto" (I37, RN-128).
31. O Círculo como jogo de mesa (x §8), até a fase do Facilitador.
32. Diretor de jogo com palavra final (x §9, FJ-27), até depois do teste da moldura.
33. Morte de Sócrates para menores (FJ-14).
34. Prêmio por abrir o app, evento por tempo limitado, conteúdo que some, contagem de dias seguidos (I46).

---

## 13. Pendências e decisões do fundador (§12 da 2.1)

### 13.1 Decisões [F] desta rodada, com o comportamento padrão

Numeração de m §9. **Padrão [F]** é o que o engenheiro implementa até a decisão; todos custam pouco a reverter. Colunas P, C e Pub: o que a decisão bloqueia.

| # | Decisão | Padrão [F] implementado | Onde | P | C | Pub |
|---|---|---|---|---|---|---|
| **FJ-01** | Assinar as decisões de 06/12 e a leitura de I17 | Nenhum código de menor até a assinatura; I17 reescrito em texto | I17, J0, J8 | | ● | ● |
| **FJ-19** | XP | **Fechada pelo fundador (06/12):** congelar, não remover | I48, RN-135, J2 | | | |
| **FJ-21** | "Jardim" no Mapa: terreno da Árvore ou espaço de fé? **Aberta** | Mapa = Árvore e terreno; Regiões são do terreno; Jardim continua lugar de fé, sem jogo | §2, I38, I44 | ● | ● | ● |
| **FJ-03** | Trilhas iniciais e primeira fatia | **Decidida (06/12, a assinar):** duas portas no mesmo Mapa: Renovar a Mente (adultos, Guardião-golpe) e Raciocínio com Pitágoras (crianças e jovens); Perguntar sob regra de corte | §10 | | | |
| **FJ-02** | Idades, número de participantes, idade mínima | **Decidida (06/12, a assinar):** três crianças, uma em cada faixa de menor; ninguém abaixo de 8; sem modo "junto, com áudio"; as sobrinhas puxam o Degrau A′ | RN-126, RN-128, J14 | | | |
| **FJ-23** | Qual propósito ganha a hora quando faltar tempo? **Aberta** | A escola de adultos: a faixa adulta (§11.3) nunca é cortada para acelerar a infantil | §11.3, §11.5 | ● | | |
| **FJ-15 / FJ-10** | Ordem, prazo, controle com público real, gatilhos. **Abertas** | §11.4 e §11.6; 5 a 8 adultos do público real como condição de P9; D-5 em 06/03/2027 | §11 | ● | | |
| **FJ-20** | Estilo visual | Nenhum estilo; formas simples que cumprem RN-139 até a escolha entre as propostas de `projects/propostas/` | RN-139, J12 | | ● (só com arte) | ● |
| **FJ-22** | Chefe-golpista | **Decidida (06/12, a assinar):** o golpe, não o golpista, só na Região adulta: Dia 8 "A promoção que engana" (§10.2); para menor, Guardião-enigma | I39, §10.2 | | | |
| **FJ-24** | Emoção no Perfil de menor | Fora, como disse o fundador; reabrir só com CRP | I37, RN-128 | | ● | ● |
| **FJ-25** | Leitura de "a ajuda leva a um adulto" | Tela única: frase do adulto de confiança e os números juntos | I36, RF-52 | | ● | ● |
| **FJ-08** | Revisores novos | `child_specialist` (portão de C); `history` e `early_education` (portões B e Pub); educador cristão de crianças (antes de fé infantil) | §10.4 | | ● (CRP) | ● |
| **FJ-09** | Teste familiar: duração, limiares, observador, leitor de fora | 3 a 4 semanas sem prorrogação; pré-registro; segundo observador; leitor de fora; build restrito | J13, J14 | | ● | |
| **FJ-17** | Jurídico | Conferência rápida antes da primeira sessão das sobrinhas (obrigatória: FJ-02 confirma que elas participam); completa antes de qualquer criança de fora | J14 item 7 | | ● | ● |
| **FJ-12** | Tempo de sessão de menor | Sugestão ajustável pelo Responsável, só no aparelho; 6–9: uma Parada por sessão | RF-53 | | ● | |
| **FJ-26** | Governança em degraus | A, A′, B, C (§11.6) | §11.6 | | ● | |
| **FJ-04** | Frase da missão | Não entra em texto até a assinatura; I46 vale já | §3 | | | ● |
| **FJ-06** | Elenco | **Decidida (06/12, a assinar):** Pitágoras, Sócrates e o Protagonista (menina, menino ou os dois), com arco "da escuridão à luz". Os cinco cuidados de RN-142 ficam [H] até d2, r e c confirmarem. Até o nome (E-27): código `companion` | RN-120, RN-142, §10 | | ● (cuidados de RN-142) | ● |
| **FJ-18** | Quem escreve o conteúdo | O fundador, com convite a alguém da família ou a um editor | J11 | | | ● |
| **FJ-13** | Prova de porta × §11 item 15 | Confirmado: não é teste adaptativo (RN-125) | RN-125 | | ● | |
| **FJ-14** | Morte de Sócrates | Fora no teste familiar | §12 item 33 | | ● (se Perguntar entrar) | |
| **FJ-05** [D2] | Fé para menor: o Responsável escolhe? | `child_faith_enabled: false`; Jardim não desenhado em Perfil de menor (RN-130); depois de ouvir pais de outra fé e sem religião | RN-128, RN-130 | | | ● |
| **FJ-07** [D2] | Figuras bíblicas e rosto da fé | Nunca como Guias; contadora de histórias fictícia depois do teste | RN-122 | | | ● |
| **FJ-11** | Indicador de deriva | Revisão mensal por alguém de fora; D-6 | §11.6 | | | ● |
| **FJ-16** | Arte e orçamento | Arte original com licença escrita; política de IA no ateliê antes da primeira encomenda; papel antes | RN-139, J12 | | | ● |
| **FJ-27** | Diretor de jogo | Adiado até depois do teste da moldura; se vier, sem poder sobre métricas nem invariantes | §12 item 32 | | | ● |
| **FJ-28** | Modo "sem moldura" ao concluir um Trecho | Sim, antes do público, oferecido e nunca imposto; reaproveita RF-56 | RF-56 | | | ● |

**Resumo de bloqueio.** O **protótipo jogável** precisa de J2, J3, J5, J6 e do texto do Dia 8; usa as decisões de FJ-03 e FJ-22 e o padrão de FJ-21, e não espera assinatura. A **primeira sessão com criança** precisa de FJ-01 assinada, do CRP de infância (FJ-08), de J7 a J11, J13 e J14. A primeira sessão das sobrinhas precisa também de FJ-17 (Degrau A′). O **público** precisa de todas as FJ e de E7 a E19.

### 13.2 Pendências editoriais e de verificação (não são do fundador)

| # | Pendência | Responsável | Bloqueia |
|---|---|---|---|
| **E-25** | Texto do Dia 8 como Guardião "A promoção que engana" e do Tesouro "Como ler uma promoção" | Editor; MAT, FIN, LS | [P] (fixture serve), E18 |
| **E-26** | Raciocínio: 5 Paradas, Guardião, Tesouro, Descobertas, falas | Editor; MAT, LS, CRP infância (falas), checklist `history` | [C] |
| **E-27** | Protagonista: menina, menino ou os dois; nome, idade, aparência e o texto do arco "da escuridão à luz" dentro de RN-142, com olhar de alguém de fora da família (m §3.8 item 4) e confirmação de d2, r e c | Fundador (FJ-06) e editor | [C] |
| **E-28** | Contatos para menor: Disque 100, Conselho Tutelar, CVV para menores, canal de violência online, horários | PSI infância [V] | [C] |
| **E-29** | Lista de citações falsas famosas e de termos de numerologia para RN-121 | d3, p | J7 |
| **E-30** | Termo local do Responsável e assentimento | r, jurídico [V] | [C] |
| **E-31** | Pré-registro e Orientação ao Responsável | r, h, g | [C] |
| **E-32** | Faixas exatas Dificuldade × nível (RN-136) | p, b | J3 (ADR) |
| **E-33** | Perguntar: falas e Guardião-afirmação, no prazo da regra de corte | d3, editor | Perguntar |

**[V] desta revisão:** suporte a View Transitions no aparelho de referência; regra atual do WebKit para dados de PWA não instalado; proteção de deploy da plataforma para o build restrito; CVV para menores; Lei 15.211/2025, LGPD art. 14, ECA art. 13 e enunciado da ANPD; uso particular e LGPD art. 4º, I (g §7.3); BNCC para os Templates infantis (p §2.2).

### 13.3 Riscos que esta revisão não resolve

1. **Deriva de missão** (h, g): o jogo infantil ganha a hora. Freios: FJ-23, D-1 a D-6, faixa adulta paralela. Não há freio de código.
2. **Viés do autor** (pai, tio, autor e juiz). Freios: pré-registro, segundo observador, leitor de fora. Não há freio de código.
3. **Capacidade.** A mesma pessoa escreve, constrói, testa e decide. A lista de cortes de §11.5 existe por isso.
4. **Perda do progresso local do menor.** `persist()` e PWA instalado reduzem; não eliminam [V].
5. **Árvore como único placar.** Sem XP, qualquer contagem na Árvore vira o placar. RN-18 e I5 (nenhum número fora da lista acessível) ficam mais importantes.

---

## 14. Registro da Revisão 3

### 14.1 Correções de m §4.3

| # | Correção pedida | Onde foi tratada |
|---|---|---|
| 1 | XP fora da tela e congelado (§3.1 inteira) | I48; I3, I7, I16 em §4.1; RN-01 a RN-11 e RN-135 em §7; RF-05, RF-13, RF-14→RF-54, RF-15, RF-25, RF-28, RF-30 em §5.1; E9 suspensa e E-etapas em §11.4; §12 item 20; regra 10 de §9.1; J2 |
| 2 | I37 com "emoção" e "golpes" para 6–9 | I37 e RN-128; para 10–12, só "desconfie de quem pede senha ou foto", como o fundador fixou em FJ-02 |
| 3 | I39: problema ou armadilha, nunca pessoa | I39, glossário "Guardião", §10.2 |
| 4 | I46 sobre `projectMap` e `tree_state` | I46 |
| 5 | I38 + I5 num teste só; nenhum número fora da lista acessível | I5 e I38 em §4; J5 e J6 |
| 6 | Glossário: Mapa, Região, Jardim, Guardião, Tesouro, Caderno, Protagonista (antes "Companheira"), fala imaginada, Modo família, teste familiar | §2.1, §2.2, §2.4 |
| 7 | Estilo: nenhuma decisão | §0 item 2, RN-139, FJ-20, J12 |
| 8 | "Leva a um adulto" como orientação na tela única | I36, RF-52, FJ-25 |
| 9 | Inconsistências de m §1.3 | §14.2 |
| 10 | Frase da missão só depois de [F] | §3, FJ-04 |

### 14.2 Inconsistências de f (m §1.3)

1. Contagem: esta revisão tem **14 invariantes novos (I35 a I48) e 6 reescritos (I1, I3, I5, I7, I16, I17)**; I48 é novo em relação a f, pela decisão do fundador.
2. "Não muda: o ledger, as regras de XP" → "o ledger e as regras de XP ficam congelados, sem fluxo que os alimente" (§2.2 Ledger, I48).
3. Casa com a Árvore no centro × `projectMap` separado → o Mapa é a mesma Árvore vista de longe, sem estado próprio (I38, RN-114).
4. I46 sobre `rewards` → sobre `projectMap` e `tree_state`.
5. "Papel e luz" e "estética futurista" → nenhuma das duas; RN-139.
6. Motivo de Renovar a Mente não aparecer para menor → os Dias 3 e 6 (emoção) e o Dia 4 (golpes); o Dia 16 não está na fatia. Aqui o motivo formal é mais simples: o `audience` é `[adult]`.

### 14.3 Parecer x

| Item de x | Tratamento |
|---|---|
| 1 Adulto e criança no mesmo app | I17, RN-126, RF-49 |
| 2 XP fora da tela | I48 (com a confirmação "congelar") |
| 3 Uma metáfora só | Mapa, Região, Jardim (§2), I38, RN-140 |
| 4 O chefe é o golpista | "O golpe, não o golpista" (I39, §10.2, FJ-22) |
| 5 Tesouro fixo e descoberta sem sorteio | I40, RN-116, RN-117 |
| 6 Elenco misto | Pitágoras, Sócrates, Protagonista (FJ-06); visitantes brasileiros na fase 2 (§12 item 28) |
| 7 O primeiro minuto não é prova | Adulto: Lição antes da Mochila (RF-47); Prova de porta opcional e depois; menor: entra direto numa Parada |
| 8 Círculo como multiplayer | Fora até a fase do Facilitador (§12 item 31) |
| 9 Diretor de jogo | FJ-27, adiado (§12 item 32) |

### 14.4 Correções de p

- `mult_decomposicao` v2 em N2, v1 retirada sem apagar, `CENT_STEP` removido, Dia 1 em v2, variante N1 só com inteiros (`mult_decomposicao_inteiros`): J1 e §10.3. Vale RN-33.
- `troco_completar` em N0 no `meta.yaml` (o código já diz N0): J1.
- `content:check` falha se `meta.level` diferir do Template registrado: RN-136, J1.
- Nível N− (`Nm`) com migration barata agora: J1, §8.1.

### 14.5 A voz do D2

- **Adotado:** D2-J1 (I39), D2-J2 (I40), D2-J3 (RN-141), D2-J4 (I44, glossário "Jardim"), D2-E1 a D2-E4 (I46, RF-54), D2-G1 a D2-G5 (I43, RN-121, RN-122, checklist), D2-B1 a D2-B3 (RN-122, §12 item 26), D2-C1 (I37, RN-128), D2-C2 (RF-51, I44).
- **Levado ao fundador com padrão protetor:** D2-C3 → FJ-05 (`child_faith_enabled: false`; Jardim não desenhado em Perfil de menor). F-05 fica intacta para Perfil adulto.
- **Ponto novo que protege uma regra do D2:** a correção de nome do Jardim (AJ-08). Sem ela, as Regiões seriam "regiões do Jardim", e a fé viraria Região do jogo, contra D2-J4. d2 deve confirmar essa correção e o chefe-golpe (m §8 item 14).
- **Adiado no teste, não depois:** Pascal ao lado de Pitágoras (§12 item 28).

### 14.6 Respostas do fundador às FJ (06/12)

| FJ | Resposta | Onde entrou |
|---|---|---|
| FJ-03 | Aceita: duas portas no mesmo Mapa | §1 item 5, §10.1 (Raciocínio passa a incluir `teen_13_17`), §13.1 |
| FJ-22 | Aceita: o golpe, não o golpista; enigma para criança | I39, §10.1, §10.2, §13.1 |
| FJ-02 | Três crianças, uma por faixa de menor; ninguém abaixo de 8; Degrau A′ obrigatório | RN-126, I37, RN-128 (golpe restrito em 10–12), §10.3 (Templates `Nm` saem do teste), J14, FJ-17 |
| FJ-06 | Aceita, com Protagonista menina, menino ou os dois, e arco "da escuridão à luz" | Glossário "Protagonista", RN-142 [H], E-27 |
| FJ-21, FJ-23, FJ-15/FJ-10 | Abertas | Continuam com o Padrão [F] de §13.1 |

Consequência que o engenheiro deve conferir: com o jovem na porta de Raciocínio, a regra de `audience` de Template (RN-128) tira `amigos_do_dez`, `agrupar_dezenas` e `numeros_figurados` da Trilha do teste. A migration `Nm` (J1) continua, porque é barata e serve à fase 2.

### 14.7 O que não mudou

A missão; os quatro regimes; os cinco schemas; I2, I4, I6, I8 a I15, I18 a I34 (exceto os acréscimos de §4.1); a Camada de fé sempre visível para Perfil adulto (F-05); o Protocolo P; o Mapa das Sefirot atrás da flag; o que fica só no aparelho; o que o servidor recebe (RNF-06); a fatia de 7 Dias; os Revisores da 2.1.

---

## 15. Síntese

A Revisão 3 cabe no que já foi construído. O servidor não muda por causa de menores, Trilhas ou jogo: só duas migrations pequenas, e o XP fica congelado no schema sem leitor. O trabalho está no aparelho e no conteúdo. A Árvore passa a ser a única progressão, o Mapa é a mesma Árvore vista de longe, e o Jardim continua sendo o lugar quieto da fé. As regras de proteção viram teste antes de qualquer criança jogar: nada do Perfil de menor sai do celular, a ajuda está em uma tela com os números, e não há Guardião que puna nem Tesouro sorteado. O plano começa hoje pelo que não depende de ninguém: as correções de p, o XP fora da tela, o modelo multi-Trilha e a Árvore local. O código de menor espera a assinatura. O caminho crítico continua não sendo software: é o psicólogo com CRP de infância, o conteúdo revisado, e o primeiro adulto do público real usando uma Lição antes de 06/03/2027.
