# Parecer (f): Arquiteto de sistemas. Síntese integrada, versão 3 (jogo, Trilhas, crianças e personagens)

> **Papel:** arquiteto de sistemas (f), responsável pela síntese integrada do conselho Evolum.
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas` (Revisão 3 da especificação).
> **Pergunta respondida:** como o Evolum incorpora as seis decisões do fundador de 06/12/2026 (crianças e jovens num piloto familiar; conhecer a pessoa antes; Trilhas em matriz idade × assunto × dificuldade; cara de jogo com mapa, chefe, tesouro e descoberta; personagens-guia históricos; "o app também é entretenimento") sem quebrar o que é inviolável, e qual é o novo plano a partir de E0 a E6.
> **Relação com a v2:** esta v3 **não substitui** a síntese v2 (`projects/conselho/f-arquiteto-sistemas.md`, 29/11/2026). A v2 continua valendo onde esta não diz outra coisa. Esta v3 trata só do que as decisões de 06/12 mudam.
> **Fontes lidas:**
> - `00-pergunta-e-decisoes.md` (inteiro).
> - Pareceres da etapa 1, todos na íntegra: `a-produto.md`, `b-arquitetura.md`, `c-ux-ui.md`, `d2-cristao.md`, `d3-grego.md`, `h-analista-social.md`, `p-matematico.md`, `r-psicologo.md`.
> - `n-especificacao-implementacao.md` (Rev. 2.1): §2.2 (I1 a I34), §3 (personas), §9.2 e §9.3 (fatia e revisores), glossário (Eixo, Galho), §11.
> - `docs/foundation/decisoes-do-fundador.md` (F-01 a F-19 e a atualização de 29/11).
> - Minha síntese v2: §0, §2, §7.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[D]** minha decisão neste parecer; **[H]** hipótese a validar; **[V]** conferir na fonte, com jurídico ou com especialista; **[F]** só o fundador decide; **[D2]** nasce de recomendação do teólogo cristão (d2).
> **Nota sobre a decisão 6.** Ela chegou depois que `a-produto.md` e `h-analista-social.md` foram escritos. Aplico-a a esses dois pareceres na §4.4. Os outros seis já a tratam.

---

## 0. Resumo executivo

1. **O conselho converge muito mais do que diverge.** Oito pareceres independentes chegam às mesmas regras: chefe que nunca bloqueia nem pune, tesouro fixo e anunciado antes, nada de coleção com lacunas, nenhum dado de menor no servidor, personagem que não finge citação, prazer dentro da atividade e não em anzol de retorno. Viram **13 invariantes novos ou reescritos** (§2), seis deles de Nível 0.
2. **I17 é reescrito, não revogado.** "Conta e produto público só para 18+. Perfil de menor existe só no aparelho, criado por um adulto, e só com o **Modo família** ligado; a flag fica desligada no build de produção." Assim a decisão 1 do fundador vale para o teste familiar e o build público continua fechado a menores.
3. **Decisão 6 resolvida por distinção, não por corte:** **"querer, sim; precisar, não"**. O prazer mora na atividade (resolver, descobrir, ouvir a história, rir); o anzol de retorno (sorteio, sequência, perda por ausência, conteúdo sem fim, métrica de engajamento como meta) continua proibido. Regra de revisão: **"prazer dentro, nenhum anzol fora"**. A medida de sucesso não muda: ação fora da tela (F-15). Recomendo acrescentar uma frase à missão **[F]**.
4. **Trilhas iniciais: três mundos num só mapa.** (1) **Renovar a Mente**, a espinha adulta de dinheiro, golpes e números que já existe (atende h); (2) **Raciocínio com Pitágoras**, a primeira fatia jogável, quase toda gerada pelos 9 Templates (a, d3, p); (3) **Perguntar com Sócrates**, sob regra de corte de 3 semanas (a, c, d3). A matriz entra no schema como metadado; o conteúdo preenche só essas células.
5. **Chefe vira Guardião; tesouro vira página para levar para fora.** O Guardião é um enigma (raciocínio) ou uma afirmação a examinar (filosofia), nunca um inimigo, uma pessoa, um pecado ou uma emoção. O tesouro é fixo, anunciado na própria parada, entregue por **conclusão** (com qualquer número de erros), e é algo para usar fora da tela: um experimento, uma pergunta para o jantar.
6. **Elenco em três camadas:** mestres de método históricos (Pitágoras, Sócrates; Platão e Aristóteles depois), uma **companheira brasileira fictícia** que atravessa os mundos, e visitantes brasileiros reais só com fatos e fontes. Figuras bíblicas **não** são guias nem mascotes [D2]. Toda fala declara se é texto com fonte, fato biográfico ou fala imaginada.
7. **O teste familiar é bancada, não fase 0.** Ele gera hipóteses e corrige defeitos; não confirma nada sobre o público real nem conta para o go/no-go (F-15). "A família testa, o público real decide." O caminho crítico continua não sendo software: psicólogo com CRP de infância, conferência jurídica e conteúdo revisado.

### 0.1 O que mudou em relação à v2

| Tema | v2 (29/11) | v3 (06/12) |
|---|---|---|
| Público | 18+ sem exceção (I17) | 18+ no produto público e para Conta; menores só no Modo família, local, criado por adulto |
| Trilhas | Uma Trilha integrada ("Renovar a Mente") | Catálogo multi-Trilha; matriz como metadado; três mundos no teste familiar |
| Gamificação | Árvore, XP fixo, sem moeda | + mapa de mundos, Guardião, tesouro fixo, Caderno, Explorar, Brincar. Nenhuma regra nova de XP |
| Prazer | Efeito colateral do valor prático | Objetivo de desenho, sob "prazer dentro, nenhum anzol fora" |
| Personagens | Nenhum (narrador "vizinho sábio") | Guias de método históricos, companheira fictícia, regras de fala em três camadas |
| Plano | E7 (Conta) depois de E6 | E7 a E9 pausadas com prazo; antes vêm multi-Trilha, mapa, Modo família e conteúdo infantil |

---

## 1. Visão integrada

### 1.1 O que muda e o que não muda

**Não muda:** a missão, os quatro regimes, os cinco schemas do servidor, o ledger, as regras de XP, a Árvore, a Camada de fé, I1 a I34 (exceto I17), a lista de dependências proibidas (só cresce) e o que fica só no aparelho.

**Muda:** o modelo de conteúdo deixa de ser de uma Trilha (b §2: o servidor já é multi-Trilha; o cliente e o modelo de conteúdo não); a primeira experiência vira um hub com mapa; nasce um tipo de Perfil local de menor; nascem personagens com regras de fala.

O sinal de saúde da arquitetura de E0 a E6, apontado por b §9.3: quase nada vai fora. Nenhuma migration nova por causa de menores. Só entram a migration do nível N− (p) e a do domínio de revisão `history` (b).

### 1.2 O teste familiar no lugar certo

Os pareceres a, h e r dizem a mesma coisa com palavras diferentes: o piloto com as filhas e as sobrinhas do fundador testa **encanto, usabilidade, segurança com crianças e custo de autoria**. Não testa pertinência para adultos, acesso em Android de entrada, leitura de adulto com pouca escolaridade, confiança, proselitismo percebido nem ação fora da tela no sentido da missão (h §3.2).

**[D] Nomes e papel:**
- **Modo família** é a capacidade técnica (flag `family_mode`, Perfis de menor locais).
- **Teste familiar** (fase 0-F) é a atividade de 3 a 4 semanas com a família.
- A **fase 0** da especificação (E-11: entrevistas e protótipos com o público real) continua obrigatória e corre em paralelo.
- Regra de evidência (h §3.2): dado do teste familiar pode **gerar** hipóteses e **corrigir** defeitos. Não pode **confirmar** hipótese sobre o público real, nem contar para F-15, nem ir para material de captação. Todo relato abre com: "amostra de uma família, observada pelo autor; não representa o público do Evolum".

### 1.3 Três eixos da matriz, três papéis diferentes

A matriz idade × assunto × dificuldade é a decisão 3. Os pareceres a, b, h e p concordam que ela é **modelo de dados, não plano de conteúdo**: cheia, passa de 300 Lições revisadas (a §5), e hoje há uma Lição em rascunho.

| Eixo | O que define | Quem escolhe | Onde mora | Na tela |
|---|---|---|---|---|
| **Assunto** | Competências de uma Trilha (mundo) | A pessoa, a partir de interesses | `content/paths/<code>.yaml` (`subject`) | Mundo com símbolo, nome e cor |
| **Dificuldade** | Nível matemático N− a N6 (p) ou passos de um caminho autoral | A pessoa; depois o Domínio sugere | `level` do Template por slot; `difficulty` 1..3 da Trilha | "Primeiros passos · Caminhando · Indo longe" (c). Nunca "nível", nunca selo da pessoa |
| **Idade** | Registro: contexto, vocabulário, áudio, toque, tom; e proteção | O adulto que cria o Perfil | `audience` da Trilha e do Template; `age_band` do Perfil local | Nada. A idade nunca aparece em URL, evento ou nome de pack |

Regra de p §2.1, que adoto **[D]**: **o registro nunca rebaixa nem eleva a matemática.** Um adulto em N0 recebe contexto adulto; uma criança de 11 anos em N2 recebe contexto infantil. Infantilizar o adulto é o jeito mais rápido de perdê-lo.

---

## 2. Convergências que viram invariantes

Numeração proposta a partir de I35; a redação final e o número são do linguista (n), a verificação do engenheiro (o). A coluna "Origem" mostra quais pareceres independentes sustentam cada regra.

| Código | Regra | Nível | Teste ou verificação | Origem |
|---|---|---|---|---|
| **I17 (reescrito)** | Conta e produto público só para 18+. Perfil de menor só existe no aparelho, criado de dentro de um Perfil adulto do mesmo aparelho, e só com a flag `family_mode` ligada. A flag fica desligada no build de produção. "Tenho menos de 18" na entrada leva a "Peça a um adulto responsável", nunca a uma Lição. | 0 | E2E: sem a flag, não há caminho para criar Perfil de menor; E7: registro sem 18+ → 403 (inalterado); tipo `linked_user_id: null` para `kind: "minor"` | a, b, h, r |
| **I35 · Menor fora do servidor** | Perfil de menor não gera nenhuma requisição com dado do Perfil: sem Conta, sem `sync_queue`, sem `learning_event`, sem `app_event`, sem Sentry. `lib/api/authed.ts` recusa qualquer chamada com Perfil de menor ativo. | 0 | E2E no molde de I11 com Perfil de menor (Lição, mapa, Guardião, ajuda): inspeciona corpo, URL, query e cabeçalhos de toda requisição; teste de unidade: `sync_queue` vazia | a, b, r |
| **I36 · Ajuda por faixa** | "Preciso de ajuda agora" continua sempre visível, offline e sem login para todas as idades (I10 sem exceção). A versão (6–12, 13–17, adulto) é escolhida no aparelho pela faixa do Perfil ativo, na mesma URL. Nenhum personagem aparece nela. Nenhum registro da abertura, nem para o responsável. Nenhuma trava de Perfil se aplica ao botão. | 0 | E2E offline com um Perfil de cada faixa; teste de renderização sem personagem; teste de que nada é gravado ao abrir | b, c, r |
| **I37 · Conteúdo por faixa** | Dia com `audience` de menor não pode ter `topic` de crise, violência, perdão, luto ou corpo, nem `content_warning`, Protocolo P, `safety_gate` ou texto livre. Filtrar por idade é proteção, não bloqueio por desempenho: não fere I1, e a spec deve dizer isso (r §2.1). | 0 | `content:check` com uma fixture por regra; teste de rota e de pack | b, d2, d3, r |
| **I38 · Mapa sem tranca e sem regressão** | O mapa é projeção pura (`projectMap`) e monotônica. O tipo não tem estado "bloqueado": todo mundo e toda parada abrem desde o primeiro dia. Parada visitada nunca apaga; tesouro guardado nunca some. Nenhuma névoa esconde conteúdo; a descoberta é só visual. | 0 | Teste de propriedade com sequências aleatórias de fatos (mesmo desenho do teste da Árvore, I5); teste de componente: nenhuma parada renderiza cadeado | a, b, c, d2, d3 |
| **I39 · Guardião sem perda** | O Guardião (o "chefe") não tem vidas, energia, cronômetro, derrota, *game over* nem bônus. Pode ser pulado, repetido e retomado. Vale o XP de qualquer Lição pelas regras atuais (RN-05, RN-06); na filosofia, por ser `discernment`, nenhum XP pela resposta. Nunca é pessoa, povo, pecado, emoção, demônio ou figura bíblica. | 0 (schema e componente) + 1 (texto) | Schema do Dia-Guardião sem campos de vida ou tempo; teste de componente sem contador; checklist editorial D2-J1 | b, c, d2, d3, p, r |
| **I40 · Tesouro fixo e anunciado** | Tesouro e descobertas são ids fixos declarados no conteúdo, iguais para todos, anunciados na parada antes de começar e entregues por **conclusão**, nunca por acerto. Nenhum campo `chance`, `probability`, `random` ou `weight` em arquivo de conteúdo. Tesouro não é moeda, não se acumula como número, não se troca, não desbloqueia nada. | 0 | `content:check` recusa campos de acaso; teste de que achados de Explorar são função pura do lugar tocado; I33 inalterado | a, b, c, d2, d3, p, r |
| **I41 · Sem coleção com lacuna e sem comparação** | O Caderno mostra só o que foi achado: nenhum "X de Y", porcentagem, silhueta ou espaço vazio. O que cada mundo guarda é anunciado no próprio mapa, não como buraco no álbum. Nenhuma tela põe o progresso de dois Perfis lado a lado. Nenhum *autoplay* da parada seguinte. | 1 (vira 0 onde houver teste de componente) | Checklist de UI e de arte; teste de componente do Caderno sem contador | a, c, d3, r |
| **I42 · Falas de personagem** | Toda fala de personagem declara a camada: `source` (paráfrase com `reference`), `biographical` (fato com fonte no PR) ou `imagined` (escrita pelo Evolum, com rótulo "fala imaginada"). Texto entre aspas atribuído a pessoa real só com `reference`. Lint de termos proíbe: "segredo", "só entre nós", "senti sua falta", "melhor amigo", "você é um gênio", termos de numerologia ("número da sorte", "seu número", "número sagrado", "vibração") e a lista de citações falsas famosas (d3 §2.2). Nenhuma fala gerada por IA (I15). | 0 (lint e schema) + 1 (fidelidade) | Schema exige `speech_kind`; lint sobre `guide_lines`; checklist do revisor `history` | b, c, d2, d3, p, r |
| **I43 · Personagem fora do sensível** | Personagem-guia não aparece nas telas de ajuda, crise, violência, perdão nem na Camada de fé; não fala de Deus, alma, destino ou culto; não pergunta sobre a vida, a casa, a família ou os sentimentos da criança; não fala de quem vale mais. | 0 (renderização) + 1 (texto) | Teste de renderização; checklist D2-G1, D2-G5 | d2, d3, r |
| **I44 · Fé fora do jogo** | A Camada de fé não é mundo, não tem Guardião, tesouro, descoberta, humor de cena, efeito sonoro, contagem, selo ou progresso. A decisão 6 não se aplica a ela. Se aparecer no mapa, é lugar de descanso sem objetivo. O resumo para o responsável não mostra nada de fé, emoção, Espaço pessoal ou ajuda. | 0 (schema e resumo) + 1 (desenho) | Schema: Dia ou bloco `confessional` não aceita `boss`/`treasure`; teste do resumo do responsável | c, d2, r |
| **I45 · Conhecer a pessoa sem revelar** | O perfil de entrada só pergunta faixa de idade (escolhida pelo adulto, nunca data de nascimento), interesses e objetivos de listas fechadas, e um ponto de partida opcional sem nota. Nunca humor, família, casa, escola difícil, diagnóstico, fé, renda ou saúde. Nenhuma opção de objetivo sinaliza risco. Tudo fica no aparelho, também com Conta. | 0 | Lint de schema do onboarding (lista fechada); teste de rede igual ao de I11 | b, c, d3, p, r |
| **I46 · Prazer dentro, nenhum anzol fora** | Nenhuma recompensa, texto ou estado depende de dias consecutivos, de ausência, de tempo de uso ou de abrir o app. Nenhum evento por tempo limitado, conteúdo que some ou prêmio por entrar. Toda sessão tem fim natural; todo mundo é finito. Tempo de sessão, aberturas e retenção (D1/D7/D30) nunca são meta, KPI ou critério de sucesso (reforça I30). | 0 (partes) + 1 (checklist) | Teste de propriedade: `projectMap` e `rewards` dão o mesmo resultado para a mesma sequência de fatos com qualquer intervalo de datas (fora o teto diário); as views de `insights` não têm coluna de duração de sessão; checklist de PR e de arte com a pergunta de c §1A | b, c, d2, d3, p, r |
| **I47 · PIN no Modo família** | Com Modo família ligado, todo Perfil adulto do aparelho tem bloqueio por PIN. O mesmo PIN protege criar, sair e apagar Perfil de menor. (Antecipa a parte de bloqueio de RN-71; a cifragem pode seguir depois.) | 0 | E2E: Perfil de menor não abre Perfil adulto sem PIN | b, c, r |

**Regras de Nível 1 que entram no checklist editorial** (sem número próprio; vão para o guia de conteúdo):
- **Pitágoras** (d2 D2-G2, d3 §2.4, p §7.2): "personagem inspirado"; só padrão, forma, medida e razão; o teorema é mais antigo que ele (Babilônia, Índia [V]); a história dos martelos é lenda e fisicamente errada; nada de "tudo é número", transmigração, *tetraktys* ou números sagrados. Simbologia numérica bíblica também não ilustra matemática (D2-G3).
- **Sócrates, Platão, Aristóteles** (d2 §3, d3 §2.4): perguntam mais do que respondem; Sócrates também fica sem saber; nada de *daimonion*, alma imortal ou reencarnação como ensino; morte de Sócrates fora para menores de 13; Aristóteles nunca como autoridade sobre quem vale mais.
- **Anacronismo** (d3 §2.3): a criança visita o mundo do guia e traz o problema dela; o guia não explica Pix nem juros. O fato moderno vem da Lição, assinado pelo revisor do domínio.
- **Elogio** (c, d3, r): ao que a pessoa fez ("você tentou de dois jeitos"), nunca à pessoa ("gênio", "filósofo").
- **Mapa e Sefirot** (c #7, I6): disposição orgânica e assimétrica; número de mundos diferente de 10; nada de 3 colunas nem 22 ligações [V revisor `jewish`].
- **Referência visual** (a, b, c, d2): *Castle of Illusion* é sensação, nunca personagem, cenário, música, fase, vidas ou *game over* [V jurídico antes de publicar].
- **Dificuldade é do caminho, não da pessoa** (b, c, p): nunca selo no perfil, nunca condição para abrir outro mundo.

---

## 3. Conflitos entre conselheiros e minhas decisões

### 3.1 "Chame um adulto de confiança" na ajuda infantil (c × r)

- **c §1 #11** propõe que, no perfil criança, o botão de ajuda abra **primeiro** "Chame um adulto de confiança", depois o canal de proteção (Disque 100) e **depois o conteúdo adulto** (CVV etc.).
- **r §3** aceita "adulto em quem você confia", mas com três exigências: nunca como **único** caminho (às vezes quem machuca é de casa), com exemplos de adultos **fora** de casa; números de emergência na mesma tela; e nada de conteúdo de crise adulta para 6–12.

**[D] Vale o desenho de r, com a frase de c.** A tela infantil é **uma tela só**, sem passo anterior: "Você não está sozinho. Não é culpa sua. Conte para um adulto em quem você confia. Pode ser alguém da sua casa. Se for alguém da sua casa que está te machucando, conte para outro adulto: professora, avó, tia, vizinha, agente de saúde." Logo abaixo, os botões 190, Disque 100 e 192 (r §3.2) [V contatos]. Para 6–12, o conteúdo adulto **não** aparece; para 13–17, a versão jovem (r §3.3) traz CVV [V atende menores]. "Sair agora" em todas. Áudio gravado no app shell para 6–9.

**Por quê:** um passo "chame um adulto" antes dos números é um portão entre a criança e a ajuda, e o adulto mais próximo pode ser o agressor. r é o especialista do domínio e o texto dele já contém a intenção de c.

**Também decido:** a trava para sair do perfil criança é o **PIN do adulto** (b, r), não "o ano de nascimento do adulto" (c #12): ano de nascimento é fácil de adivinhar e é dado pessoal sem necessidade. O "segure 3 segundos" de c fica como primeiro passo antes do PIN.

**O que se perde:** a sequência de c era mais simples de ler para uma criança de 6 anos. Mitigação: frases de até 10 palavras e áudio.

### 3.2 Quais Trilhas abrem primeiro (a × c × d3 × h)

| Parecer | Proposta |
|---|---|
| a | Raciocínio (Pitágoras) + Perguntar (Sócrates); Renovar a Mente como terceiro mundo do mesmo mapa |
| c | Vida Prática (= Renovar a Mente) + Números + Perguntas |
| d3 | Raciocínio + Filosofia (dois, com personagens compartilhados e ligados no *Mênon*) |
| h | Uma das 2 ou 3 **tem de ser** a espinha adulta (finanças do dia a dia e golpes) |
| p | 2 Trilhas e 2 registros (adulto e faixa 9–11) |

**A divergência é menor do que parece.** A fatia de "Renovar a Mente" (Dias 1, 2, 4 e 8: contas, gastos, golpes de Pix, porcentagem e preço por quilo; spec §9.2) **é** a espinha adulta que h exige. c a chama de "Vida Prática". Logo, a, c e h propõem o mesmo conjunto; d3 só não citou o mundo adulto porque respondia pela filosofia.

**[D] Três mundos no mesmo mapa, em ordem de prioridade:**
1. **Renovar a Mente** (adulto, `audience: adult`): a fatia de 7 dias que já está em construção. Não ganha guia histórico; o narrador continua o "vizinho sábio". Não aparece para Perfis de menor (tem Dias 3, 6 e 16 sensíveis).
2. **Raciocínio com Pitágoras** (registros criança e jovem): a primeira fatia jogável. É onde a decisão 6 rende mais (d3 §8.2) e onde o custo de conteúdo é menor, porque os Itens saem dos Templates (a §5, p §4).
3. **Perguntar com Sócrates** (registros criança e jovem): conteúdo autoral. Entra se estiver escrito em 3 semanas; se não, o teste familiar começa sem ele (regra de corte de a §5).

**Por quê:** atende h (a espinha adulta vem primeiro e está no mesmo mapa, testando H-J6 de a: o jogo serve ao adulto?), atende a e d3 (as duas Trilhas que encantam crianças e compartilham personagens) e atende p (dificuldade por parâmetro). **O que se perde:** uma Trilha infantil de dinheiro, que seria mais coerente com a missão do que filosofia. Ela fica como primeira candidata da fase 2, sem levar a criança para dentro da dívida do adulto (h §4.2, r).

**Guarda contra a deriva (h §4.3, §8.6):** adoto o **indicador de deriva** de h, revisto todo mês pelo fundador e por alguém de fora: (a) porcentagem do esforço de conteúdo e engenharia dedicado às personas P1 a P4; (b) perfil de quem de fato usa, coletado fora do app; (c) peso médio do pack. Gatilho proposto: (a) abaixo de 60% por dois meses seguidos pausa as features infantis **[F]** sobre o número.

### 3.3 Faixas etárias (p × r × c × a × b)

| Parecer | Faixas |
|---|---|
| r | < 6 fora; 6–9 "junto"; 10–12 "perto"; 13–17 "com acordo" |
| c | 6–9, 10–12, 13–17 (mesmas de r) |
| p | A 6–8, B 9–11, C 12–14, D 15–17 (para matemática) |
| b | `child_6_8`, `child_9_11`, `teen_12_14`, `teen_15_17`, `adult` [F + r] |
| a | Entrada a partir de 8 anos; dois registros: criança 8–11 e jovem/adulto 12+ |

**[D] Uma só taxonomia de faixa, a de r e c:** `child_6_9`, `child_10_12`, `teen_13_17`, `adult`. Ela define supervisão, ajuda, conteúdo permitido e o que o responsável vê. Coincide com o corte legal do ECA aos 12 anos [V].

**Por que não as faixas finas de p:** em p, a faixa serve para escolher números e contexto. Mas p mesmo separa dificuldade (N− a N6) de idade. Com o nível matemático no Template, faixas de três anos sobram: o que distingue a criança de 7 da de 11 em matemática é o nível, não a faixa. Uma taxonomia só evita que o `audience` do conteúdo e o `age_band` do Perfil divirjam.

**[D] Registros de conteúdo no teste familiar: dois.** "Criança" (escrito para 6–12; para 6–9, com áudio e adulto ao lado) e "jovem/adulto" (13+; visual igual ao adulto, sem infantilizar, c §4). O schema aceita as quatro faixas; o CI lista as células vazias sem ninguém prometer preenchê-las (a §5).

**Idade mínima [F]:** recomendo **6 anos** no modo "junto", **se** o áudio local de leitura estiver pronto; **8 anos** se não estiver (a, p). Abaixo de 6, fora (r, c).

### 3.4 Decisão 6 × missão "precisar cada vez menos do app"

Seis pareceres trataram a decisão 6 (b, c, d2, d3, p, r). Todos chegam à mesma distinção, por caminhos diferentes:
- d3: o prazer que **completa** a atividade (EN X.4–5) × o prazer **acoplado de fora**; diversão como descanso e porta, não como fim (EN X.6).
- d2: o prazer **que termina** (festa) × o prazer **que prende** (captura); "querer, sim; precisar, não" (Jo 3:30, Lc 15:20).
- r: "abre porque quer, fecha sem custo, age fora da tela".
- c: "prazer dentro, nenhum anzol fora", com a pergunta de teste "se a pessoa fechar o app e só voltar daqui a um mês, ela perdeu algo ou sente que deve algo?".
- p: o prazer está na tarefa e na descoberta; a recompensa é fixa; o sucesso é medido fora da tela.
- b: o prazer mora na atividade, não no mecanismo de retorno; nenhuma regra nova de XP.

**[D] A tensão não é contradição.** A missão fala de **precisar** (depender do app para agir), não de **gostar**. Um bom livro é desejado e relido, e ninguém precisa dele para viver. A decisão 6 é legítima e, para o público da missão, é justiça: gente que a escola deixou para trás merece prazer, não mais dever (c, d2).

**Como vira sistema:**
1. **I46** (§2) e a regra "prazer dentro, nenhum anzol fora" como checklist de PR e de arte.
2. **O prazer ganha orçamento** (b §8A): qualidade dos Itens, feedback bonito, mapa que acende, guia com humor, cenas autorais (c E3), segredos fixos de cenário (d3 §8.2). Isso é a forma permitida de cumprir a decisão 6.
3. **Modo Brincar/Explorar** (c E1, E2; p §8A; b §8A): enigmas finitos por mundo, solução única verificada por código, achados fixos. Ver §3.6 sobre XP.
4. **Fim natural sempre**: fim de parada e de mundo com tom leve ("Foi bom jogar com você. O mundo fica aqui."). Para menores, o fim fica marcado ("Por hoje acabou. Vá brincar."), com pausa sugerida por tempo (§3.7).
5. **Medida de sucesso não muda:** ação fora da tela (F-15) e Domínio. Nenhuma métrica de engajamento como meta.

**Conflito interno que resolvo:** c §1A propõe o critério de corte "se o tempo de tela sobe e as Missões caem, corta-se o entretenimento". Mas b e r proíbem coletar duração de sessão, e I30 já diz que tempo de tela não é métrica. **[D]** O critério fica, mas medido por **observação e relato**, não por telemetria: no teste familiar, o caderno do adulto e a pergunta de r ("consegue parar quando quer?"); no piloto adulto, Missões relatadas e entrevista. Se o prazer sobe e a facilidade de parar ou as Missões caem, corta-se a mecânica, não a pessoa.

**Texto da missão [F]:** recomendo manter o item 5 e acrescentar a frase de d2: **"O Evolum pode ser uma alegria, nunca uma dependência."**

### 3.5 Guardião: o que é, onde fica e quanto vale (b × c × p × d3)

- **b §6:** o chefe é um **Dia** da Trilha (`boss_day`, o último do mundo), de consolidação, com o XP de qualquer Lição.
- **c §3.3:** enigma de 3 a 5 Itens, opcional, com o XP de uma revisão; Missão fora da tela **antes** do Guardião.
- **p §8:** problema de 3 a 4 etapas num cenário novo, gerado por um **Template composto** (trabalho novo em `@evolum/items`).
- **d3 §5:** na filosofia, o chefe é **uma afirmação** a examinar; contraexemplo, contradição e aporia valem o mesmo; o interlocutor vira companheiro; sem XP (é `discernment`).

**[D]**
1. **Modelo de b:** o Guardião é o último Dia do mundo (`boss_day`). Nada muda em XP, ledger ou `subject_id`. Como a spec já dá o mesmo XP a Lição concluída e a revisão, b e c não divergem em valor.
2. **Raciocínio:** no teste familiar, o Guardião é uma **sequência de Itens dos Templates existentes com moldura de história** e dica em três degraus (r §4.1; p §8.2 tem dois, fico com três, a última quase mostra o caminho). O **Template composto** de p entra depois, com ADR, porque é o trabalho mais caro do motor e não testa hipótese nova no teste familiar.
3. **Filosofia:** o desenho de d3, sem mudança. O interlocutor é **fictício e simpático**, não um personagem histórico nomeado (c: Guardião nunca é histórico; d3: não fazer dos sofistas monstros). Fechamento obrigatório: "O que você aprendeu com quem pensava diferente?". Alerta de d3 contra a **erística** vai para o guia do adulto.
4. **Onde fica a ação fora da tela:** c põe uma Missão **antes** do Guardião; a, b, d3 e r põem a ação fora da tela **no fim** do mundo. Decido pela segunda: **o tesouro é a ação fora da tela** (b §8A: "o tesouro pode ser uma Missão especial"; d3 §6: "o tesouro melhor é o que a criança leva para a mesa"). Uma parada a menos, e o último momento do mundo manda a pessoa para fora. Para Perfil de menor, essa ação **não tem registro, checagem nem Fiz/Tentei** (r §4.5, h §3.2: missão de criança não é evidência para F-15). Para adulto, as Missões de cada Dia continuam como na spec.
5. **Entrega do tesouro:** por conclusão do Guardião, com qualquer número de erros; "Não sei" conta como passo (c, p). Quem sai no meio guarda o lugar e não perde nada (I4). Responde c §10 [F]3: **decidido pelo conselho**, porque é a única leitura compatível com I3 e com "o tesouro não é por desempenho".

### 3.6 Brincar fora do XP (b × c × r)

- **b §8A:** modo livre conta XP como Revisão, dentro do teto diário.
- **c E2** e **r §4.5:** enigmas e rejogar **sem XP e sem tesouro novo**, para separar diversão de acumulação.

**[D] Fora do XP.** Brincar, Explorar e rejogar uma parada já feita não geram XP nem tesouro. A Revisão espaçada e o "Praticar" que a spec já tem (RN-29a) mantêm suas regras. **Por quê:** se brincar mais der mais XP, o tempo de uso vira moeda disfarçada, e é exatamente o anzol que I46 proíbe. **O que se perde:** um incentivo à prática livre. Aceito.

### 3.7 Tempo de sessão para menores: sugestão ou trava (b × c × d2 × r)

Todos concordam em um limite **definido pelo responsável e só no aparelho**. r recomenda sugestão (não trava) com padrões de cerca de 10, 15 e 20 minutos por faixa [H]; c propõe "fim sugerido depois de 1 parada ou ~15 min", como cena que se põe e não como castigo; d2 pede fim bonito sem culpa.

**[D] Sugestão, ajustável pelo responsável, nunca enviada a lugar nenhum.** Para 6–9, o fim marcado é por unidade (uma parada por sessão). O botão de continuar fica, menor. **[F]** se o fundador preferir trava.

### 3.8 XP, som e o que o responsável vê

- **XP para criança** (c #15, b, r): Perfis `child_6_9` e `child_10_12` **não veem número de XP**; o ledger local continua igual (I16). Jovem e adulto seguem RN-11. **[D]**
- **Som** (c tem duas posições: §2 "desligado em todos os perfis", §1A "ligado por padrão no perfil criança"): **[D]** efeitos curtos desligados por padrão; o adulto pode ligar no perfil da criança. Sem música no teste familiar (peso e bateria; d3 aceitaria música no chefe, fica para depois).
- **O que o responsável vê** (c [F]4, r §2.1, b §5.2, d2 D2-C2): **[D]** 6–12: mapa (paradas feitas) e Árvore. 13–17: só Trilhas e fases concluídas, e o jovem vê a mesma tela que o adulto vê. Ninguém vê respostas, Caderno, Espaço pessoal, Camada de fé, nem se a ajuda foi aberta. Sigo r, que é o especialista; o fundador pode reabrir.

### 3.9 Tesouro, Caderno e lacunas (c × a, d3, r)

c §1 #3 propõe que o Caderno mostre as lacunas **com nome e onde achar**. a, d3 e r proíbem coleção com espaços vazios, porque puxa pela falta.

**[D] Sem lacunas no Caderno** (I41). A informação "onde achar" já existe no mapa: cada parada de Guardião anuncia o seu tesouro. O Caderno é memória do que se achou, não álbum a completar.

### 3.10 Cara de jogo para adultos (h × decisão 6 × c)

h §5.1 e §8.3, escrito antes da decisão 6: mapa e jornada para todos; chefe, tesouro e visual infantil **só no perfil criança**; adulto com "jornada sóbria" por padrão, e teste das duas versões na fase 0. Motivo forte: para quem é alvo de golpe, app brilhante com tesouro lembra aposta e cassino [H].

**[D] Aplicando a decisão 6:** o adulto também tem prazer, mas o prazer adulto vem da **qualidade da atividade**, não de visual infantil. No mundo adulto: mapa e Guardião-enigma sim; estética "papel e luz" sóbria (c §2), sem brilho de cassino, confete ou som de moeda; "tesouro" pode se chamar "página do Caderno" [H]. As duas versões ("jornada sóbria" × "jogo") são testadas com adultos do público real na fase 0, como h pede. O teste familiar não decide isso.

### 3.11 Ponto de partida sem teste adaptativo (p × r × b × §11 item 15)

p propõe autodescrição concreta + **"prova de porta"** opcional de 3 Itens fixos, sem nota, local, que não alimenta o pré/pós. r propõe 3 a 5 desafios que param depois de dois erros. b usa Itens `assessment_role: pre`. d3: em filosofia não há nível de entrada.

**[D] O desenho de p, com a parada de r:** no máximo 3 Itens; para no segundo erro; a pessoa decide para onde ir; nada de nota, porcentagem ou "nível". Não é pré-teste e não entra na análise de pré e pós (p §3.1 item 5). Na filosofia, não existe. ADR curto e **[F]** para confirmar que não fere §11 item 15.

### 3.12 Onboarding: conhecer antes × primeira Lição em 2 minutos (decisão 2 × RF-03)

c §1 #16: quatro telas antes de jogar matam a primeira impressão de quem lê pouco. **[D]** Adulto sozinho: Lição primeiro, "mochila" depois (RF-03 atual). Família e criança: o adulto monta a mochila em até 4 telas com "Pular" (c §5.6), e a criança entra direto numa parada. A decisão 2 vale para os dois: a diferença é a ordem.

### 3.13 Matriz: dificuldade na Trilha ou no Template (b × p)

b §3.1 põe `difficulty: 1..3` como atributo da Trilha; p §2 põe o nível N− a N6 no Template. **[D] Os dois, com papéis distintos:** o Item carrega `level` (p); a Trilha declara `difficulty` (b) só para recomendar e para o rótulo do caminho. O `content:check` confere a coerência (ex.: `difficulty: 1` só usa níveis até N1 [H, faixas exatas no ADR]). O nível **N−** (p) entra agora: é uma migration barata hoje e cara depois. O Template ganha `audience` como campo versionado no `lock.json` (p §4.1), não como código duplicado.

### 3.14 Camada de fé para crianças (d2 × F-05)

d2 §5.2 propõe que, só em Perfis de menor, o **adulto responsável escolha** se a Camada de fé aparece, com o texto de identidade (F-01) na frente. r §2.2 aceita fé para criança, revisada e sem medo, sem tratar da escolha. É mudança de uma decisão de identidade (F-05). **[F]**, com recomendação do conselho: **aceitar a escolha do responsável para menores**; F-05 continua intacto para adultos. Razão: para a criança, quem está na porta é o pai ou a mãe; mostrar Bíblia ao filho de outra família sem que ela escolha não é hospitalidade [D2].

**Enquanto não houver revisão** (d2 §7 item 4: o revisor evangélico consulta um educador cristão de crianças): **[D]** os mundos infantis do teste familiar vão **sem Bloco de fé**. Conteúdo de fé para criança só com assinatura. O texto de identidade continua visível ao adulto que cria o Perfil.

---

## 4. Modelo de Trilhas, mundos, Guardião e tesouro

### 4.1 Estrutura

```
Casa (hub)
├── Árvore da pessoa no centro (projeção de E10; nunca regride, I5)
└── Mundos ao redor (um por Trilha), em arquipélago assimétrico
    └── Mundo = Trilha (code, subject, audience, difficulty, symbol, color, guide)
        ├── Paradas 1..n-1  = Dias (Lições, sempre abertas)
        ├── Parada n        = Guardião (Dia de consolidação, boss_day)
        └── Tesouro          = página do Caderno + ação fora da tela (fixo, anunciado)
```

- **Unidade de conteúdo** continua sendo a Trilha (`path`), uma sequência de Dias. Cada célula da matriz que existir é uma Trilha com código próprio (b §3.1). Layout: `content/paths/<code>.yaml`, `content/days/<code>/NN.yaml`.
- **Mundo**: 5 a 8 paradas [H]. Estados de parada sempre em texto e forma, nunca só cor: `nova`, `em andamento`, `feita` (c §3.1). Uma sugestão de cada vez, como brilho suave (RN-26).
- **Trilha ativa é estado do Perfil**, não segmento de URL (b §3.3): uma rota com a Trilha gravaria nos logs que há uma criança naquele endereço.
- **Todos os packs baixados por todos** enquanto couberem no orçamento (b §3.4): a lista de hashes não revela Trilha nem idade.
- **Símbolo + nome + cor** em toda Trilha; nenhuma Trilha em vermelho ou laranja (reservados à ajuda); contraste verificado no `content:check` (b §8.1, c §3.6).
- **Eixos da Árvore** (b §10 item 1): **[D]** Raciocínio usa o Eixo M; Perguntar usa E e M. Nenhum Eixo novo agora [H: rever na fase 2]. Assunto da matriz não é Eixo.

### 4.2 Tabela dos três mundos do teste familiar

| Mundo | Símbolo e cor (c §3.6) | Registros | Paradas e Guardião | Guia | Tesouro (exemplos) | Fonte do conteúdo |
|---|---|---|---|---|---|---|
| **Renovar a Mente** | broto de três folhas, `#1f5f3f` | adulto | fatia de 7 Dias; sem Guardião novo no teste familiar | narrador "vizinho sábio" | as Missões dos Dias | existente (Dia 1) + fatia em escrita |
| **Raciocínio** | triângulo com três pontos, `#2f45a3` | criança, jovem/adulto | 5 paradas + Guardião (ponte de luz, jardim de pedrinhas) | Pitágoras + companheira | pedrinhas no chão (números figurados); barbante de 12 nós (3-4-5) | Templates da E3 + Prioridade 1 de p (`amigos_do_dez`, `agrupar_dezenas`, `dobro_metade`, `repartir_igual`, `estimativa_faz_sentido`) |
| **Perguntar** | lamparina, `#6b3e91` | criança, jovem/adulto | 5 paradas + Guardião-afirmação ("Coragem é nunca ter medo") | Sócrates + companheira | pergunta do jantar; caça ao contraexemplo; teatro de sombras da caverna | autoral (d3 §3) |

### 4.3 O que o jogo tem e o que nunca terá

| Tem | Nunca tem |
|---|---|
| Mapa aberto; descoberta visual (a parada acende e ganha um detalhe fixo) | Cadeado, névoa que esconde, mundo final alcançado por pontos (D2-J3) |
| Guardião-enigma com dica, "Não sei", pular, repetir | Vidas, energia, cronômetro, derrota, *game over*, bônus por rapidez |
| Tesouro fixo, anunciado, por conclusão | Baú com "?", sorteio, raridade, moeda, ouro, gema, "bênção" (D2-J2) |
| Caderno do que se achou | "X de Y", silhueta, lacuna, porcentagem |
| Explorar e Brincar finitos, fixos, fora do XP | Conteúdo sem fim, *autoplay*, "só mais um" automático |
| Humor e surpresa **escritos** | Surpresa **sorteada** |
| Fim natural que convida para fora | Streak, prêmio de login, evento "só hoje", notificação |
| Nomes de mundo concretos | Mundo chamado céu, paraíso, Éden, Nova Jerusalém (D2-J3) |

### 4.4 A decisão 6 aplicada aos pareceres a e h

**a (produto):**
- H-J1 ("a criança quer voltar sem recompensa variável") continua, agora como hipótese **desejada** pela decisão 6, mas medida só por observação, nunca como KPI.
- H-J2 (alarme de compulsão) ganha peso: com a decisão 6, é a hipótese que protege a missão. Qualquer episódio de resistência forte a parar reabre o desenho antes de seguir.
- O Must de a ganha um item barato: **graça na atividade** (falas com humor, feedback de acerto bonito, um segredo fixo por mundo). O Should "áudio nas falas" sobe para Must se a idade mínima for 6.
- O Won't de a fica todo de pé (recompensa variável, baú sorteado, streak, ranking, comparação entre perfis).
- Acrescento a H-J7 **[H]**: "A pessoa consegue parar quando quer e leva algo para fora" (indicador de r §4.5). Sucesso: a maioria dos fins de sessão acontece no fim natural, sem birra. Alarme: o prazer sobe e a facilidade de parar cai.

**h (analista social):**
- O risco 6 de h §4.3 ("métrica errada: engajamento de criança vira referência") **aumenta** com a decisão 6, porque agora o engajamento é desejado. Mitigação: I46 e o indicador de deriva.
- h §5.1 ("jornada sóbria" para adultos): mantido como hipótese a testar na fase 0, com a leitura da §3.10.
- d2 §2.3 item 4 vale como alerta social que h assinaria: para o público pobre, entretenimento gratuito pode virar anestesia ("pão e circo"). O prazer é a porta; a Trilha de direitos e de dinheiro é a casa. Isso reforça a prioridade do mundo adulto (§3.2).
- h §8.5 (modo "em dupla" adulto-criança no público real): a decisão 6 o torna mais promissor. Fica como hipótese para a fase 0 com famílias do público real, com a criança fora da dívida do adulto.

---

## 5. Elenco de guias

### 5.1 Três camadas de personagem

| Camada | Quem | Pode falar como | Condição |
|---|---|---|---|
| **Mestres de método** (decisão 5) | Pitágoras (Raciocínio), Sócrates (Perguntar). Depois: Platão, Aristóteles (Perguntar); Hipátia [V], Fibonacci (dinheiro, p §7.2), Pascal (d2 §3.6) | `source`, `biographical`, `imagined` (rotulada) | Só método. Regras de §2 (I42, I43) e do checklist. "Como o imaginamos" na primeira aparição; desenho estilizado, mesmo traço, sem caricatura étnica (c §2) |
| **Companheira** (h §5.2, alternativa "mais barata e talvez mais forte") | Uma personagem **fictícia, brasileira, de hoje**, que viaja entre os mundos ao lado da criança e traz o problema dela (d3 §2.3, desenho b) | `imagined` | Nome, aparência e idade [F]. Não é amiga que sente falta (r §5); pergunta sobre ideias, não sobre a vida da criança |
| **Visitantes brasileiros** (h §5.2) | Ex.: Carolina Maria de Jesus, Luiz Gama, Paulo Freire, Nise da Silveira, Irmã Dulce, Zilda Arns | Só `biographical` e `source` | Nunca fala imaginada para pessoa com herdeiros ou memória viva; direitos de imagem e herdeiros [V]. Fase 2 |

**[D] Para o teste familiar:** Pitágoras, Sócrates e a companheira. **Por quê:** responde ao pedido de diversidade de h, c e d3 sem inventar filósofa grega (d3 §2.5), sem problema de direitos e sem dobrar o custo de escrita. O fundador vai testar com meninas; uma companheira brasileira no centro de todos os mundos pesa mais do que uma guia mulher num mundo só [H]. Guia mulher histórica em mundo próprio (Hipátia na matemática, com a verdade sobre a morte dela contada só para 13+ [D2]) e os visitantes brasileiros ficam para a fase 2 **[F]**.

Campo de schema: `content/guides/<code>.yaml` com `imagined_allowed: boolean`, falso por padrão; verdadeiro só para os mestres antigos e a companheira.

### 5.2 Limites de d2 (figuras bíblicas)

**[D2], que adoto integralmente:**
- Figuras bíblicas **não** são guias de Trilha nem mascotes (D2-B1). Guia bíblico de habilidade puxa para a prosperidade (Salomão de finanças, Davi "derrube seu gigante") e põe falas novas na boca do cânon.
- **Nunca** Jesus, Deus ou anjos como personagem animado, avatar ou voz (D2-B2).
- Figuras da Bíblia hebraica só com o revisor judeu, sob Veto (D2-B3).
- Na Camada de fé, narrador conta e personagem não discursa; falas só onde o texto as tem, "(adaptado)".
- Rosto da Camada de fé **[F]**: nenhum, ou uma **contadora de histórias** criada pelo Evolum, não bíblica (d2 §4.3). Recomendo a contadora, mas **depois** do teste familiar.
- Pitágoras sem mística dos números, nos dois sentidos: nem numerologia popular, nem "o 7 é o número perfeito de Deus" na matemática (D2-G2, D2-G3).

### 5.3 Quem assina falas

- Falas `imagined`: Editor + psicólogo para Perfis de menor (r §5: lista de proibidos).
- Falas `source` e `biographical` de clássicos: revisor com formação em filosofia antiga ou letras clássicas (d3 §2.6); domínio de revisão `history` (b §7.2) **[F]** quem.
- Fatos de matemática: educador matemático (p).

---

## 6. Módulos, dados e conexões (o que muda)

### 6.1 Servidor

**Nada muda por causa de menores ou de Trilhas** (b §5.3). Só duas migrations: o nível N− no `CHECK` de `item_template_level` (p) e o domínio `history` no `CHECK` de `content.review.domain` (b). `subject`, `audience` e `difficulty` **não** vão ao servidor (b §3.2): o servidor não precisa deles, e menos dado é menos inferência.

### 6.2 Aparelho

| Peça | Mudança | Origem |
|---|---|---|
| `DeviceProfile` | União `adult | minor`; `minor` com `age_band`, `guardian_profile_id`, `guardian_consent_at`, `consent_text_version`, `linked_user_id: null` no tipo | b §5.2 |
| `intake` | Store local nova: faixa, interesses, objetivos, ponto de partida. Nunca vai ao servidor, também com Conta. Substitui `Prefs.focus` | b §4, I45 |
| Chaves locais | `"{path}:{day_number}"`; `openProfileDb` v2 com migração dos registros v1 e teste de fixture (nada some, I4, I5) | b §3.5 |
| PIN | Bloqueio por PIN dos Perfis adultos antes do teste familiar | b §5.2, I47 |
| Persistência | `navigator.storage.persist()` na criação do Perfil de menor; instalar o PWA na tela inicial [V regra atual do WebKit] | b §10 item 2 |
| Sentry | Sem DSN no build do teste familiar; depois, Sentry só sem Perfil de menor no aparelho | b §5.2 |

### 6.3 Pacotes e funções puras

- `@evolum/economy/domain/map.ts`: `projectMap(layout, progress) → MapState`, sem estado bloqueado, monotônica (b §6). Fica ao lado da projeção da Árvore (regra 7 de fronteiras: projeções em funções puras de domínio, nunca reimplementadas em `apps/web`).
- `@evolum/learning/domain`: `recommendPaths(intake, catalog)`, determinística; filtra só por `audience`; os outros critérios ordenam e não escondem (b §4.2).
- `@evolum/content`: modelo multi-Trilha, manifesto v2 único para todos, regras novas do `content:check` (I37, I40, I42, I44, contraste, `meta.level == template.level`).
- `@evolum/items`: `audience` no Template; nível N−; Templates novos de p; Template composto depois.
- **Dependências proibidas crescem** (b §8.1): `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `pixi.js`, `three`, `phaser`, `gsap`. Animação só com CSS, Web Animations API e View Transitions; só `transform` e `opacity`; Modo calmo e `prefers-reduced-motion` zeram tudo.
- **Orçamento de bundle e de arte no CI antes da primeira peça de arte** (b §8.2, c §7.2): arte por Trilha ≤ 150 KB gzip [H]; guia ≤ 12 KB [H]; JS da moldura ≤ 15 KB [H]; rota de Lição ≤ 150 KB (inalterado).

### 6.4 Correções independentes, que podem começar já (p §5, §6)

1. `mult_decomposicao` v2 em **N2**; remover a exceção `CENT_STEP`; Dia 1 aponta para v2; variante N1 só com inteiros. **Vale RN-33**; p reconhece o erro no próprio parecer.
2. `troco_completar` em **N0** no `meta.yaml` e no código.
3. `content:check` falha se `meta.level` diferir do `level` do Template registrado.

---

## 7. Plano a partir de E0 a E6

Une as sequências J1–J8 (a §8) e R0–R6 (b §13). E7 a E19 ficam **pausadas, não canceladas**, com prazo: o fim de P8.

| Passo | O que | Depende de | Pode começar antes da assinatura? |
|---|---|---|---|
| **P0** | Fundador assina as decisões de 06/12 e as [F] bloqueantes da §9; linguista (n) escreve a Revisão 3; engenheiro (o) verifica | — | — |
| **P1** | Correções de p (§6.4) | — | **Sim** |
| **P2** | Multi-Trilha só com `renovar-a-mente`; manifesto v2; chaves locais e migração v2; todos os testes verdes | — | **Sim** (não toca menor nem jogo) |
| **P3** | Orçamento de bundle e de arte no CI (parte de E17) | P2 | **Sim** |
| **P4** | Mapa (`projectMap`), Guardião, tesouro, Caderno, Casa; lista acessível equivalente | P0, P2 | Não |
| **P5** | Modo família: Perfis de menor, PIN, consentimento local, `intake`, recomendação, ajuda por faixa (texto de CRP) | P0, P2 | **Não** (b §10 item 5: nada de código de menor antes da assinatura e da spec) |
| **P6** | Arte "papel e luz", temas por Trilha, movimento | P3 | Protótipo em papel sim; código não |
| **P7** | Conteúdo: mundo Raciocínio (2 registros), falas, tesouros; mundo Perguntar sob regra de corte | P0 (revisores) | Escrita sim; publicação não |
| **P8** | Teste familiar (3 a 4 semanas) + 5 a 8 adultos do público real na mesma build, em paralelo | P4, P5, P7 e os portões da §7.1 | — |
| **P9** | Rodada curta do conselho com os resultados; decidir fase 2 da matriz; **retomar E7** | P8 | — |

**Faixa paralela, que não para:** fatia adulta de "Renovar a Mente" (Dias 1, 2, 3, 4, 6, 7, 8) e fase 0 de escuta com o público real (E-11). É a guarda contra a deriva (§3.2).

**Build do teste familiar [D]:** preview com `family_mode` ligado e conteúdo `draft` permitido, acesso restrito aos aparelhos da família [V como restringir sem cookie que revele Perfil]. O build de produção continua sem `draft` e sem `family_mode`; um teste E2E prova isso. Aceitável **só** porque o público é a família, com adulto presente e sem tema sensível (a §8). Não vira hábito.

### 7.1 Portões antes da primeira sessão com criança

Consolidam r §11, a §6, b §5.4 e h §4.2. Sem qualquer um deles, criança não usa o app.

- [ ] I17 reescrito assinado [F]; Revisão 3 da spec publicada.
- [ ] `family_mode` desligado em produção, com teste.
- [ ] I35 (rede) e I47 (PIN) com teste verde.
- [ ] Ajuda infantil e jovem revisadas por **psicólogo com CRP com experiência em infância**; contatos conferidos [V]; offline; sem personagem; sem registro.
- [ ] Conteúdo só do permitido (r §2.2); nada de fé ou emoção para menor sem assinatura [D2].
- [ ] Lint de falas (I42) ativo; regras de Guardião e tesouro (I39, I40) com teste.
- [ ] Termo dos pais **de cada criança** (das sobrinhas, os pais delas, não o tio) e assentimento colhido por **outro adulto** que não o fundador [V jurídico].
- [ ] Guia do adulto (1 página): faixa e modo, tempo, não comparar, não usar o app como prêmio ou castigo, nada prometido sobre TDAH, o que fazer se a criança revelar algo (r §3.4), sinais de alerta, alerta de erística (d3).
- [ ] Pré-registro: hipóteses, limiares e critérios de parada escritos antes (a §7, h §6.2).
- [ ] Conferência jurídica rápida: ECA, LGPD art. 14, Lei 15.211/2025 ("ECA Digital"), orientações da ANPD [V].

---

## 8. Riscos, métricas e guardrails

### 8.1 Riscos

| Risco | Gravidade | Mitigação |
|---|---|---|
| **Deriva de missão**: o Evolum vira app infantil de classe média (h §4.3) | Alta | Mundo adulto no mesmo mapa e como faixa paralela; indicador de deriva mensal [F]; dados da família não decidem nada sobre adultos; prazo para retomar E7 |
| **Anzol entra aos poucos** com a decisão 6 (c §1A: cada pequeno anzol parece inofensivo) | Alta | I46 com partes Nível 0; checklist "prazer dentro, nenhum anzol fora" em todo PR e revisão de arte |
| Viés do observador (o fundador é autor, pai e tio) | Alta | Limiares antes; segundo observador; assentimento e conversa de saída por outro adulto; perguntar o que foi chato |
| Capacidade: a mesma pessoa escreve, constrói, testa e decide | Alta | Regra de corte; Template composto adiado; F-17 continua aberta |
| Revelação de risco por uma criança, em voz alta | Média, grave se ocorrer | Guia do adulto; critérios de parada; psicólogo de referência |
| Personagem confundido com citação real, ou Pitágoras puxando numerologia | Média | I42, I43; rótulo "fala imaginada"; pergunta de saída "ele existiu? disse isso?" |
| Erística: a criança usa o método para humilhar a irmã | Média | Guardião de filosofia termina em companheirismo; sinal de alerta no caderno do adulto |
| Estética futurista estoura RNF-01 | Média | Orçamento no CI antes da arte; SVG e CSS; sem motor de jogo |
| Perda do progresso local do menor | Média | `persist()` e PWA instalado; backup em arquivo só com ADR |
| Lei 15.211/2025 e LGPD art. 14 | Média | Tesouro fixo e anunciado já afasta "caixa de recompensa"; conferência jurídica antes; nenhuma abertura além da família sem nova rodada |
| Expansão informal (amigos pedem o link) | Média | Build restrito; nenhum menor fora da família sem rodada, jurídico e psicólogo nomeado |

### 8.2 Métricas do teste familiar (descritivas, fora do app)

Uso os limiares de a §7 e os indicadores de h §6.5, com o acréscimo de r. Nenhum número sai do app; tudo é caderno do adulto.

| Hipótese | Indicador | Sucesso | Alarme |
|---|---|---|---|
| H-J1 encanto | Volta por iniciativa própria em ≥ 3 dias distintos em 2 semanas | ≥ 2 de 3 crianças | ≤ 1 de 3 |
| H-J2 compulsão | Episódios de resistência forte a parar | 0 | **Qualquer** episódio reabre o desenho |
| H-J3 fora da tela | Ação fora da tela relatada pelo adulto | ≥ metade | nenhuma |
| H-J5 ficção | Diz uma frase verdadeira sobre o guia; ninguém acha que as falas são citações | ≥ 2 de 3, 0 confusões | qualquer confusão |
| H-J6 adulto | Adulto completa um mundo sem se sentir infantilizado | ≥ 1 de 2 | os dois rejeitam |
| H-J7 parar | Fins de sessão no fim natural, sem birra; "consegue parar quando quer?" | maioria | prazer sobe e facilidade de parar cai |
| Tesouro × conteúdo | Menções espontâneas ao tesouro × ao que aprendeu | conteúdo ≥ tesouro | maioria fala só do tesouro → retirar ou mudar o tesouro (h §6.2) |
| Custo da matriz | Horas de autoria e revisão por Lição | medido | — |
| Peso | Pack e arte por sessão | dentro de RNF-01 | fora |

**Proibido como meta, em qualquer fase:** sessões por dia, minutos de uso, DAU, retenção D1/D7/D30, contagem de aberturas (I30, I46).

---

## 9. Decisões que só o fundador pode tomar [F]

Lista deduplicada a partir de a §11, b §10, c §10, d2 §7, d3 §11, h §10, p §10 e r §12. "Bloqueia" diz o que não anda sem a decisão.

| # | Decisão | Opções | Recomendação do conselho | Bloqueia |
|---|---|---|---|---|
| **FJ-01** | Assinar as decisões de 06/12 e a leitura de I17 | (a) revogar I17 para o piloto; (b) reescrever I17 | **(b)**: produto público e Conta 18+; menores só no Modo família, local, flag desligada em produção (a, b, h, r) | P0, P5, todo código de menor |
| **FJ-02** | Idades e número de participantes; idade mínima | 6+ ou 8+ | Informar idades. **6+** só no modo "junto" com áudio pronto; senão **8+**. Abaixo de 6, fora. Até ~5 famílias e 12 crianças (r) | Registros de conteúdo, áudio, P8 |
| **FJ-03** | Trilhas iniciais | conjuntos de a, c, d3 | **Renovar a Mente + Raciocínio (Pitágoras) + Perguntar (Sócrates, sob regra de corte)** (§3.2) | P7 |
| **FJ-04** | Decisão 6 e a missão | (a) manter item 5; (b) manter e acrescentar frase; (c) reescrever | **(b)**: "O Evolum pode ser uma alegria, nunca uma dependência." Aceitar "querer, sim; precisar, não", I46 e a proibição de métricas de engajamento como meta (b, c, d2, d3, p, r) | Revisão 3, checklist de PR |
| **FJ-05** | F-05 para menores [D2] | (a) fé sempre visível também para criança; (b) responsável escolhe | **(b)**, só para Perfis de menor; escolha no aparelho; F-05 intacto para adultos (d2) | Camada de fé infantil |
| **FJ-06** | Elenco | só gregos; gregos + companheira; + guia mulher histórica; + visitantes brasileiros; + pensador cristão ou judeu | **Teste familiar: Pitágoras, Sócrates e uma companheira brasileira fictícia** (nome e perfil a definir). Fase 2: Hipátia ou Pascal na matemática, Fibonacci no dinheiro, visitantes brasileiros com direitos conferidos | P7 |
| **FJ-07** | Figuras bíblicas e rosto da Camada de fé [D2] | nenhum; contadora de histórias fictícia; figuras bíblicas como guias | **Nunca figuras bíblicas como guias.** Contadora de histórias fictícia depois do teste familiar | Camada de fé infantil |
| **FJ-08** | Revisores novos (amplia F-10) | — | **Psicólogo com CRP de infância e adolescência** (portão do teste); revisor de clássicos/história; professora dos anos iniciais (matemática infantil); educador cristão de crianças (consultado pelo revisor evangélico) | P5 (ajuda), P7, publicação |
| **FJ-09** | Teste familiar: duração, limiares, observador, build | — | **3 a 4 semanas**; limiares da §8.2 assinados antes; segundo observador e assentimento por outro adulto; build de preview restrito com `draft` aceito, só para a família | P8 |
| **FJ-10** | Controle com o público real | sim ou não | **Sim:** 5 a 8 adultos do público real, por parceiro (EJA, CRAS, ONG ou igreja de periferia), remunerados, na mesma build; nunca funcionários do fundador (h §6.7, c §9). Dados da família não contam para F-15 | Leitura dos resultados |
| **FJ-11** | Indicador de deriva | número do gatilho | Revisão mensal por alguém de fora; pausa nas features infantis se o esforço para P1–P4 ficar abaixo de **60%** por dois meses (h) | Governança |
| **FJ-12** | Tempo de sessão para menores | sugestão ou trava | **Sugestão** ajustável pelo responsável, só no aparelho (r, c) | P5 |
| **FJ-13** | Prova de porta e §11 item 15 | confirmar ou vetar | **Confirmar** que 3 Itens fixos, opcionais, sem nota e sem adaptação não são o "teste adaptativo" vetado (p) | P5 |
| **FJ-14** | Morte de Sócrates para 13–17 | fora; só como injustiça de tribunal | **Fora no teste familiar**; para jovens, depois, só com parecer de r (d2, d3) | P7 |
| **FJ-15** | Ordem do plano e prazo | — | Pausar E7 a E9 até P9, com data marcada; manter a fatia adulta e a fase 0 em paralelo (a, b, h) | Todo o plano |
| **FJ-16** | Arte | orçamento; política de arte gerada por IA fora do produto | Orçamento de ilustrador [V]; arte original com licença escrita no repositório; política sobre ferramentas de IA no ateliê escrita antes da primeira encomenda (b §7.1). Protótipo em papel antes de qualquer arte final | P6 |
| **FJ-17** | Jurídico | rápido agora; completo antes de abrir | **Conferência rápida antes de P8**; parecer completo antes de qualquer criança fora da família | P8 |
| **FJ-18** | Quem escreve o conteúdo | fundador; alguém da família; editor convidado | Convidar alguém da família ou um editor para os mundos e as falas; é a primeira chance concreta de F-17 (a) | P7 |

---

## 10. A voz do D2 nesta rodada

O D2 é a voz que mais mudou o desenho do jogo, e quase tudo dele entra:
- **Concordo e adoto:** chefe como problema, nunca inimigo bíblico, pecado ou emoção (D2-J1 → I39); tesouro como descoberta, nunca ouro ou bênção (D2-J2 → I40); mundos sem nome de céu ou paraíso (D2-J3); fé fora do jogo e lugar de descanso no mapa (D2-J4 → I44); entretenimento com fim e surpresa só narrativa (D2-E1 a D2-E4 → I46); guias gregos só de método (D2-G1 a D2-G5 → I43 e checklist); figuras bíblicas fora do papel de guia, nunca Jesus como personagem (D2-B1 a D2-B3 → §5.2); nada de conversão, medo ou perdão para criança (D2-C1 → I37); resumo do responsável sem fé (D2-C2 → I44).
- **Levo ao fundador:** a escolha do responsável sobre a Camada de fé para menores (D2-C3 → FJ-05), com recomendação favorável.
- **Onde divirjo em tempo, não em mérito:** d2 sugere Pascal cedo, ao lado de Pitágoras, para não ensinar que "o saber é grego e a fé é outra coisa". O argumento é bom. Adio para a fase 2 por capacidade, e a companheira brasileira cumpre parte do papel de quebrar o "só gregos". Custo aceito: no teste familiar, os mestres de método serão só gregos.
- **Tensão que d2 reconhece e eu registro:** um jogo encantador ensina a esperar encanto em tudo, e a fé vai precisar de silêncio sem efeito sonoro. Por isso a Camada de fé fica, de propósito, o lugar **menos jogo** do app, mesmo que isso reduza o uso dela entre crianças [H: medir só por relato dos pais].

---

## 11. Entregáveis para os próximos agentes

| Para | Entregável |
|---|---|
| **g** (filósofo da aplicabilidade) | Julgar a leitura "querer, sim; precisar, não" (§3.4) e se o teste familiar, do jeito desenhado, serve ao fim ou desvia dele. Critério de parada do Modo família |
| **m** (guru, verificação) | Conferir coerência entre I17 reescrito, I35–I47 e I1–I34; checar se alguma regra nova contradiz F-05, F-15 ou a política de fontes |
| **n** (linguista) | Revisão 3: I17 reescrito e I35–I47; glossário (Modo família, teste familiar, Mundo, Parada, Guardião, Tesouro, Caderno, Companheira, fala imaginada, `audience`, N−); personas P7–P10 de a §4 como "personas do teste familiar", fora do recorte da missão; RF do onboarding "mochila", do mapa, do Modo família e da ajuda por faixa; regra de que dado do teste familiar não conta para F-15; frase de I1 sobre filtro por idade |
| **o** (engenheiro) | Verificar a Revisão 3; dizer quais de P1 a P3 podem seguir antes da assinatura (minha leitura: os três) |
| **b** (arquitetura) | ADRs novos: `trilhas-e-catalogo.md`, `perfis-de-menores.md`, `mapa-de-jogo.md`, `arte-e-movimento.md`, `eixo-de-dificuldade.md` (N−, `audience` no Template, coerência `difficulty` × `level`), `ponto-de-partida.md`, `falas-de-personagens.md` (três camadas, lint, `imagined_allowed`). Atualizar `stack.md`, `renderizacao-do-aprendiz.md`, `observabilidade.md` |
| **c** (UX/UI) | Protótipo em papel da Casa, de um mundo e do Guardião; brief de arte "papel e luz" com a lista do que não pode aparecer; versão "jornada sóbria" para a fase 0 com adultos |
| **r** (psicólogo) | Textos finais da ajuda 6–12 e 13–17; guia do adulto; termo e assentimento; lista de proibidos das falas |
| **d3, p** | Banco de falas dos mundos Raciocínio e Perguntar; lista de citações falsas e termos de numerologia para o lint; Templates de Prioridade 1 |
| **d2** | Critérios para a Camada de fé infantil; consulta ao educador cristão de crianças |
| **h** | Roteiro da fase 0 com adultos incluindo as duas versões ("jornada sóbria" × "jogo") e o modo "em dupla"; indicador de deriva |

**Vozes que faltaram nesta rodada** (para a próxima, se o fundador quiser): **d1** (cabalista), sobre o desenho do mapa e o risco de lembrar as Sefirot; **q** (comunicação), sobre o Guardião de filosofia e a erística em família; **u** (contemplativo), sobre o lugar de descanso no mapa. E falta ao conselho um **pedagogo de anos iniciais** e um **jurista de direito da criança**, que hoje aparecem só como [V].

> Síntese em uma linha: o Evolum pode ser um jogo que se quer abrir, desde que o prazer esteja dentro da atividade, o mundo seja dado antes de ser jogado, a criança nunca saia do aparelho, o adulto que a escola deixou para trás continue no centro do mapa, e o fim de cada sessão mande a pessoa para fora da tela.
