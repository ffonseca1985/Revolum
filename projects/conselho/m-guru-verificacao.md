# Parecer (m): Guru de verificação. Coerência final antes da especificação

> Papel: verificador de coerência, com formação ampla (Escritura e tradição espiritual, filosofia, ciência, negócios sociais, tecnologia, experiência humana). Data: 29/11/2026.
> Pergunta: depois de 23 pareceres, **tudo está de acordo?** Visão, manifesto, constituição, pareceres, integração (f) e análise filosófica (g) são coerentes entre si e com a intenção original do fundador? O que manter, cortar ou corrigir antes de especificar?
> Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md` e `arquitetura.md` na íntegra; `f-arquiteto-sistemas.md` e `g-filosofo-aplicabilidade.md` na íntegra; `d2-cristao.md` nas seções 0–2 e 9–11; resumos, vereditos, contradições e recomendações de a, b, c, d1, d3, e, h, i, j, l, p, q, r, t, u, hb (hb1 a hb4 pelos vereditos e pela síntese hb). Em `TodaAConversa.txt` li as passagens da entrevista pessoal (~l. 1110–1130), da virada social (~l. 2585), do "Duolingo para a vida" (~l. 2723), da Cabala como estrutura (~l. 4428–4450), do quadro de fontes (~l. 4543–4580), do desejo de comprar com Seeds (~l. 4145) e da essência (~l. 5033).
> **Pedido do usuário nesta rodada: "sim, inclua o agente 2".** Sigo a leitura adotada por hb3, hb, f e g: agente 2 = **D2 (teólogo e pastor cristão)**. A voz dele tem seção própria (§6), com a verificação de cada recomendação dele. **[H]** Se "agente 2" for outro, só a §6 muda.
> Convenções: **[H]** hipótese; **[V]** conferir na fonte ou com especialista antes de uso público; **[F]** só o fundador decide.

---

## 0. Veredito em uma página

1. **O conselho está, no essencial, de acordo, e a síntese f (v2) é coerente.** Não encontrei contradição estrutural entre f e g. g não contesta o desenho de f; contesta o **centro de gravidade** (app × encontro) e o **tamanho da governança**. As duas críticas procedem e cabem no desenho de f sem refazê-lo.
2. **O maior problema agora não está nos pareceres, mas nos documentos de origem.** O `02-evolum-prompt-claude.md` e o `arquitetura.md` ainda mandam construir o que o conselho desmontou: dois apps, admin no MVP, 8 a 10 domínios, Zustand/TanStack/AI SDK "obrigatórios", cadastro antes da lição, níveis Semente → Legado, missão = 30 XP/5 Seeds, carteira e compra como critério de aceite, árvore sefirótica. **Um engenheiro (humano ou agente) que ler o prompt mestre construirá o produto errado.** Reescrevê-los é a primeira tarefa da especificação, não um detalhe.
3. **A intenção original do fundador foi preservada no que é raiz e transformada no que é forma.** Preservados: gratuidade, foco em quem a escola deixou para trás, a Palavra de Deus declarada, a recusa da manipulação. Transformados ou cortados: o "Duolingo" como motor, a Cabala como estrutura, a moeda que "compra coisas", o cálculo mental como centro, o perdão no MVP, os 90 dias, as 12 dimensões. **Várias dessas mudanças contrariam preferências que o fundador expressou na conversa** (§2). Elas só valem se ele as ratificar por escrito. O conselho não pode decidir por ele, e alguns pareceres escrevem como se ele já tivesse decidido.
4. **A "decisão do fundador sobre as fontes" (Bíblia como norma; budismo e confucionismo fora) não está registrada em nenhum dos documentos de origem.** Na conversa, ele disse o contrário: "temos que buscar conceitos externos" e propôs a Cabala como estrutura. A decisão aparece só como premissa nos pareceres u e f. Pode ser verdadeira, mas precisa virar documento assinado antes de virar especificação.
5. **Há quatro correções pontuais que nenhum parecer fez** (§3.3): (a) "licença aberta do currículo" (g) e "tradução bíblica licenciada" (f) se chocam; (b) a loja de "oportunidades" de f reintroduz bloqueio de conteúdo e um "certificado de ensinou alguém" que premia ato autodeclarado; (c) o dia de f soma até 17 minutos e cinco blocos, embora prometa cerca de 5; (d) a afirmação "Rm 12:2 está na voz passiva" é mais forte do que a gramática permite (a forma é médio-passiva; a leitura passiva é majoritária, mas é leitura).
6. **Pontos cegos do conselho inteiro:** a ética e a segurança dos **facilitadores e parceiros** (se o encontro é o centro, quem garante que a igreja ou ONG parceira não condiciona ajuda à fé?); aprovação em **comitê de ética em pesquisa** para o piloto randomizado com população vulnerável; **religiões de matriz africana** e intolerância religiosa nas periferias; **raça** e representação; criptografia real dos dados "só no aparelho"; e a **capacidade concreta de execução** (quem faz, com que dinheiro, em quanto tempo).
7. **Veredito:** pode especificar, desde que antes (a) o fundador ratifique por escrito as 12 decisões de identidade da §7, (b) o prompt mestre e o `arquitetura.md` sejam reescritos a partir de f com as correções deste parecer e (c) os invariantes sejam separados em "bloqueia o build" e "checklist". A especificação deve descrever **um currículo de 21 dias levado a pequenos grupos, com um app leve de apoio**, e não um app de massa.

---

## 1. Mapa de coerência entre os documentos

### 1.1 O que está alinhado em todas as camadas

| Tema | Visão / manifesto | Constituição | Pareceres | f (integração) | g (filosofia) | Situação |
|---|---|---|---|---|---|---|
| Gratuidade do essencial | "oferecer gratuitamente" | "Educação essencial gratuita" | todos | I1 | apoia | **Coerente** |
| Sem manipulação, culpa, dependência | "pessoas livres" | "Sem medo, culpa, manipulação, dependência" | a, c, d2, r, t, u | I2–I5, I28, I30 | apoia e radicaliza | **Coerente** |
| Fé não comprada nem medida | "liberdade de consciência" | "Fé não comercializada" | d2, u, hb, r | regimes, I7, I11 | apoia | **Coerente** |
| Sem promessas de cura ou inteligência | — | "sem promessas de cura ou aumento geral de inteligência" | i, p, l, q | I9 | — | **Coerente** |
| Ciência, filosofia e fé separadas | "unir ciência, filosofia e sabedoria espiritual" | "identificadas separadamente" | d1, u, b, q | `tradition`, `layer`, I13 | pede que a escolha seja dita como decisão | **Coerente, com ajuste de texto** |
| Adulto primeiro | — | — (prompt: público adulto) | r, b, h | I17 | — | **Coerente** |
| Transformação fora da tela | "A transformação fora da tela é o objetivo" | — | a, e, h, t | missões → raízes; formatura | "objetivo" como horizonte, não meta | **Coerente, com ajuste de texto** |

### 1.2 O que está desalinhado

| # | Desalinhamento | Onde | Gravidade | Correção |
|---|---|---|---|---|
| A1 | Prompt mestre e `arquitetura.md` contradizem f em stack, escopo, economia, fluxo e critérios de aceite | 02, arquitetura × f | **Crítica** (gera o produto errado) | Reescrever os dois a partir de f + este parecer (pendência P1) |
| A2 | Constituição: "Palavra de Deus como **inspiração** explícita"; f: Bíblia como **norma** espiritual | histórico §4 × f §1.2 | Média | Escolher a palavra. Recomendo: "norma para o conteúdo de fé; inspiração para o projeto; oferta, nunca condição" |
| A3 | Manifesto: "a Palavra é a raiz"; f: camada de fé ocultável sem custo | histórico §1 × f C3 × g §4.1 | Média | Adotar a formulação de g: "a Palavra é a raiz de quem faz o Evolum e o dom que ele oferece, não o mecanismo que o faz funcionar" |
| A4 | Slogan "de dentro para fora" × teoria de mudança "de fora para dentro" (graça, d2) e "de baixo para cima, juntos" (e, t) | histórico × f §1.3 | Baixa | Manter o slogan; escrever a teoria de mudança com os três vetores no manifesto |
| A5 | Promessa "Transforme o mundo" | histórico §2 × e, g, f D14 | Média | Adotar a promessa de e: "Renove sua mente. Cuide da sua vida. Cuide de quem está perto. Não se conforme." |
| A6 | "Duolingo para a vida" como categoria pública | histórico, prompt × g §2.3, c, h | Média | Uso só interno (explica o formato). Não usar em material público: o produto deixou de ser isso, e o nome de marca alheia traz risco jurídico **[V]** |
| A7 | Seeds "não comprável, não sacável" × desejo de "comprar coisas" | histórico × conversa ~l. 4145 | Alta para a confiança | Moeda fora do piloto (acordo 14) |
| A8 | Constituição não cita: neutralidade partidária, dado íntimo só no aparelho, independência editorial, nada condicionado por parceiros, política de fontes | histórico §4 × f I11, I18, I20; g | Média | Acrescentar à constituição (§8) |

### 1.3 Pequenas inconsistências internas de f (corrigir na especificação)

1. **Pré-teste do dia 1:** C8 fala nas "questões 1 a 10 de p"; a grade do dia 1 usa as "questões 1–5". Definir: o dia 1 usa 1–5; as outras entram nos dias 2, 4 e 8, como já está na grade. O pós-teste do dia 21 usa formas paralelas de todas as dez.
2. **Missão "com alguém" × I21 ("sem contato obrigatório"):** os dias 7, 14 e 20 propõem conversar ou ensinar alguém. Cada uma dessas missões precisa de uma variante solitária explícita na grade (por exemplo, "escrever o que você ensinaria").
3. **North Star** ("3 lições e 1 missão por semana") é métrica de uso. g pede a métrica de fim acima dela. Os dois cabem juntos (acordo 20).
4. **Gate de publicação** (§4.3) lista o dia 3 e o dia 6 como dependentes do psicólogo, e os dois estão na fatia de build. Isso é correto, mas significa que **o psicólogo com CRP é pré-requisito da fatia**, e não só do piloto.
5. **`concept` e `concept_relation`** constam do módulo content do MVP, mas nada da grade de 21 dias precisa de um grafo de conceitos. Basta `reference`, `tradition` e `layer`. O grafo fica para a fase 2.

---

## 2. Alinhamento com a intenção original do fundador

Li a conversa de origem buscando o que o fundador disse com as próprias palavras, e não o que o assistente acrescentou. g (§1) está certo: boa parte da "visão" é coautoria de um interlocutor que concordava com tudo. Por isso separo três coisas.

### 2.1 O que o fundador disse (as palavras dele)

| Intenção | Palavras (aproximadas da conversa) | Onde |
|---|---|---|
| Alcançar quem não tem dinheiro, onde a escola falhou | "quero que ele seja usado para que pessoas que não tenham dinheiro possam usá-lo… meio de transformação [onde] a escola falhou" | ~l. 2585 |
| Formato | "Tipo um Duolingo para a vida" | ~l. 2723 |
| A Palavra como essência | "quero expandir a mente das pessoas com a palavra de Deus, difundindo com esse app de forma gratuita e sustentável… cansei de correr atrás do mesmo rabo… Essa é a essência do app" | ~l. 5033 |
| Cabala e fontes externas | "Árvore da vida (cabala), temos que buscar conceitos externos para montar tudo" | ~l. 4428 |
| Moeda com valor de uso | "a partir do seed a pessoa poder comprar coisas dentro do aplicativo" | ~l. 4145 |
| Jornada pessoal | "não lembrar do passado, não ter medo, perdoar mais, ser temente a Deus"; "ter mais ação do que reação" | ~l. 1121–1126 |
| Velocidade | Preferiu Next.js + Postgres + Vercel "pela velocidade"; o prompt mestre manda "começar agora" | histórico §11; prompt §11 |

### 2.2 O que o conselho fez com cada intenção

| Intenção do fundador | Destino no desenho atual | Leitura honesta | Precisa de ratificação? |
|---|---|---|---|
| Quem não tem dinheiro, onde a escola falhou | **Reforçada**: espinha de numeracia funcional, dinheiro, golpes, direitos; áudio, offline, 5 min | É a intenção mais bem servida pelo conselho | Não |
| A Palavra de Deus como essência | **Preservada e disciplinada**: camada de fé diária, visível por padrão, ocultável, sem métrica | Fiel ao "gratuito" e ao respeito; muda o sentido mecânico de "raiz" (A3) | **Sim** (camada ocultável) |
| "Duolingo para a vida" | **Quase toda desmontada**: sem streak, sem níveis, sem ligas, moeda em dúvida | Fiel à constituição dele, infiel ao formato que ele imaginou | **Sim, explicitamente** (g §6) |
| Cabala e "conceitos externos" | **Invertida**: Cabala fora da estrutura; budismo e confucionismo fora; Árvore bíblica | Pode ser a decisão dele (u, f dizem que é), mas não está nos documentos de origem e contraria o que ele disse na conversa | **Sim, por escrito** |
| Moeda que "compra coisas" | **Adiada ou eliminada** | Correta: a promessa sem recurso destrói confiança (h, c, g). Contraria um desejo explícito | **Sim** |
| Jornada pessoal (perdão, medo, cálculo) | **Separada do produto**: perdão fora do MVP; cálculo vira N0–N2 | Correta (d2 §10.4, r, p, g §2.1). Exige maturidade emocional do fundador para aceitar | **Sim** (perdão) |
| Velocidade | **Freada**: fase 0 de 6 a 8 semanas, 11 revisores, licença bíblica | Freio justificado, mas excessivo para a fatia de 7 dias (g §4.2) | Sim (data do primeiro uso real) |

### 2.3 Juízo

O conselho foi **mais fiel à constituição que o fundador escreveu do que às preferências que ele expressou**. Isso é, em geral, o certo: a constituição é a versão refletida da intenção, e as preferências soltas da conversa são a versão entusiasmada. Mas há um risco humano que nenhum parecer nomeou: **um fundador que recebe 23 pareceres dizendo "não" a quase tudo o que imaginou pode perder a energia que é o motor do projeto** (R16 de f). A especificação precisa devolver a ele, com clareza, o que **sobreviveu e ficou mais forte**: a gratuidade, o pobre no centro, a Escritura oferecida com dignidade, a árvore com lastro bíblico (que é mais dele, como cristão, do que as Sefirot) e uma escola que pode de fato chegar a alguém. A jornada pessoal de 90 dias dele não precisa morrer. Ela só não é o produto. Recomendo que ele a continue, como discípulo e não como especificação.

---

## 3. Verificação por eixo: lacunas, excessos, contradições, pontos cegos

### 3.1 Lacunas (o que falta e é necessário antes de especificar)

| # | Lacuna | Por que importa | Proposta |
|---|---|---|---|
| L1 | **Ratificação escrita do fundador** (fontes, Cabala, moeda, perdão, camada ocultável, "Duolingo" desmontado) | Sem ela, a especificação descansa em decisões presumidas | Documento curto `docs/foundation/decisoes-do-fundador.md`, assinado e datado (P2) |
| L2 | **Código de conduta e termo de parceria** para igrejas, ONGs, CRAS e facilitadores | Se o encontro é o centro (g), a regra "nada condicionado à fé" precisa valer também fora do app; o app não controla o parceiro | Termo com: nenhuma ajuda condicionada à fé, à presença ou ao desempenho; nenhum uso dos dados do painel para fins religiosos ou comerciais; dever de encaminhar crises; proteção contra abuso no círculo |
| L3 | **Formação e segurança do facilitador** | O facilitador vira "usuário principal" (g) e ouve relatos de dívida, violência e crise | Roteiro de círculo com limites ("não é terapia"), protocolo de encaminhamento, o que fazer diante de violência doméstica e de risco de suicídio, revisado por r e assistente social |
| L4 | **Ética em pesquisa** do piloto avaliativo | Piloto randomizado com população vulnerável e escalas clínicas exige, no Brasil, apreciação por Comitê de Ética em Pesquisa (sistema CEP/Conep; Res. CNS 466/2012 e 510/2016 **[V]**) | Incluir na fase 2 de f; parceria com universidade facilita |
| L5 | **Dado local de fato protegido** | IndexedDB não é cifrado por padrão; PIN de perfil sem cifragem só esconde a tela | Cifrar o Espaço pessoal com chave derivada do PIN, quando houver PIN **[V viabilidade em aparelho de entrada]**; deixar claro na tela o que o PIN protege e o que não protege |
| L6 | **Plano de execução**: quem escreve, quem revisa, quem programa, com que orçamento, em quanto tempo | O fundador trabalha das 10h às 23h (j); R16 de f é "Alta/Alto" e não tem plano | Orçamento mínimo da fatia (revisores + licença + áudio) e cronograma com uma data de primeiro uso real (P6, P7) |
| L7 | **Volume editorial estimado** | 21 microlições, 15 a 20 templates, 13 histórias, 3 práticas, roteiros de círculo, áudio humano | Estimar horas por peça com os primeiros revisores; usar a fatia de 7 dias para medir **[H]** |
| L8 | **Licença do próprio conteúdo** | g propõe licença aberta; nada está decidido | Ver correção C-a (§3.3) |

### 3.2 Excessos (o que cortar ou adiar)

| # | Excesso | Corte proposto |
|---|---|---|
| X1 | 30 invariantes tratados como iguais | Dividir em **Nível 0** (bloqueia o build, vira teste automatizado) e **Nível 1** (checklist de PR e de editorial). Proposta de Nível 0: I1, I3, I5, I7, I10, I11, I12, I15, I16, I17, I22, I23. O resto é checklist |
| X2 | 11 papéis de revisor antes de qualquer uso | Para a **fatia de 7 dias**: educador matemático, finanças, psicólogo com CRP, biblista católico, biblista evangélico. O educador judeu entra quando as "Outras vozes" judaicas entrarem; até lá, a fatia sai sem elas. Os demais papéis entram no ritmo da grade de 21 dias |
| X3 | O dia com cinco blocos (microlição, prática, missão, história de fé, prática de fé, fechar o dia), até ~17 min | O app oferece **o núcleo (≈5 min) e a missão**. Depois, **no máximo um** bloco opcional por dia (história **ou** prática **ou** fechar o dia), alternados. Isso protege o público de pouco tempo e reduz a sensação de tarefa |
| X4 | 13 histórias bíblicas em 17 dos 21 dias, com "Outras vozes" judaicas e cristãs | Piloto com as **7 histórias do MVP de hb** + a síntese de Jr 17 no dia 21; as outras 6 entram na trilha completa da fase 2. Reduz carga de revisão e de leitura **[H, testar]** |
| X5 | `concept` / `concept_relation` no MVP | Adiar para a fase 2 (§1.3, item 5) |
| X6 | Painel de facilitador com métricas no MVP | Manter só contagem agregada (k≥5) e lista de presenças do círculo, controlada pelo facilitador; nada de painel de desempenho individual |
| X7 | Ledger de Seeds com loja atrás de flag no build | Construir o ledger de **XP**. Não construir carteira, produto, pedido nem loja até a decisão pelos dados (acordo 14). Menos código, menos risco |
| X8 | Detalhamento de 90 dias, 39 histórias, 8 unidades de comunicação, trilha judaica | Já está como fase 2/3 em f. Não especificar agora. Só o que a fatia e o piloto de 21 dias exigem |

### 3.3 Contradições que nenhum parecer apontou (correções)

**C-a. Licença aberta × tradução bíblica licenciada.** g quer publicar o currículo com licença aberta; f exige texto bíblico de tradução licenciada (ARA, NVI, NAA e NTLH têm dono). O texto licenciado **não pode** entrar num pacote de licença aberta. Correção: (1) o currículo próprio (lições, roteiros, missões, histórias **recontadas**) em licença aberta, por exemplo Creative Commons com atribuição **[V qual variante; considerar se o "compartilhar igual" protege contra apropriação comercial]**; (2) o texto bíblico citado fica fora da licença aberta, com referência visível e o crédito exigido pela editora; (3) avaliar uma tradução em domínio público para o pacote aberto **[V]**. Essa separação também reduz o risco R2 de f: a lição pode recontar a história em linguagem simples, revisada pelos biblistas, e citar só o versículo-chave da tradução licenciada.

**C-b. Loja de "oportunidades" × gratuidade do essencial.** f propõe que Seeds comprem "desafio extra, material imprimível para ensinar alguém, certificado de 'ensinou alguém'". Três problemas: desafio e material são **conteúdo educacional atrás de moeda**, o que c (§1, item 2) e I1 proíbem; o "certificado de ensinou alguém" **atesta um ato de serviço autodeclarado**, o que reintroduz o anel de Giges (d3) e a caridade por interesse (d2 §10.3) que f mesmo removeu das missões. Correção: se a moeda existir, ela não desbloqueia nada educacional nem atesta nenhum ato moral. Por isso, e pela simplicidade, **piloto sem moeda**.

**C-c. "~5 minutos por dia" × o dia de f.** Somando os blocos de f §4.1, o dia vai de 4 a cerca de 17 minutos. Correção: X3.

**C-d. "Rm 12:2 está na voz passiva".** d2, f e g afirmam como fato. A forma grega *metamorphousthe* é um imperativo presente cuja morfologia é **médio-passiva** (as duas vozes têm a mesma forma nesse tempo); a leitura passiva ("sede transformados") é a das traduções e comentários mais comuns, e é teologicamente forte, mas é **leitura**, não dado morfológico isolado **[V com o biblista]**. Correção de texto: "o verbo é um imperativo que, na leitura mais comum, está na passiva: uma ordem para deixar-se transformar". O argumento de d2 (dom e cooperação) fica até mais preciso: é ordem e é dom ao mesmo tempo.

**C-e. Numeração da Mishná.** f, t e hb citam Avot 3:17 (a árvore de raízes e galhos) e Avot 5:23 ("conforme o esforço, a recompensa"). A numeração dos parágrafos de Avot varia entre edições **[V]**. No app, citar com a edição usada e conferir pelo educador judeu.

**C-f. Nome da moeda × linguagem da árvore.** O manifesto diz "cada aprendizado é uma semente; cada ação, uma raiz; cada transformação, um fruto". A metáfora botânica é boa e bíblica (a semente é a Palavra na parábola do semeador, Mc 4:14). O problema apontado por d2 e hb não é a semente; é a **moeda chamada semente**, que encosta em "semear oferta para colher bênção". Correção: manter a metáfora no manifesto e na árvore; **não** chamar a moeda (se existir) de Seeds nem de Sementes. "Seeds", em inglês, também é barreira para o público (c).

### 3.4 Pontos cegos

| # | Ponto cego | Por que é sério aqui | Recomendação |
|---|---|---|---|
| B1 | **Religiões de matriz africana** | Nas periferias brasileiras há intolerância religiosa documentada contra candomblé e umbanda **[V dados]**. Um app cristão distribuído por igrejas pode ser lido como parte disso. Nenhum parecer menciona essas religiões | Regra editorial: nenhum conteúdo demoniza outra religião; a hospitalidade radical de d2 vale para elas por nome. Incluir pessoas dessas tradições nos testes da fase 0 |
| B2 | **Raça e representação** | A maior parte da população de baixa renda no Brasil é preta e parda **[V IBGE, edição recente]**. f nota só o déficit de mulheres nas histórias | Ilustrações, nomes e exemplos que reflitam o público; personagens bíblicos sem embranquecimento visual **[H]** |
| B3 | **Pessoas com deficiência além da leitura** | c cobre WCAG, letra grande e TTS. Surdos usuários de Libras não aparecem | Fase 2: lições-chave em Libras **[H custo]**; no MVP, legendas no áudio humano |
| B4 | **O parceiro como ponto de falha ética** | Ver L2. A igreja ou ONG pode usar o círculo para cobrar presença, dízimo ou adesão | Termo de parceria e canal de denúncia independente do parceiro |
| B5 | **Justiça profética × política partidária** | Amós, Neemias (juros abusivos) e "não vos conformeis" são conteúdo de justiça. Lidos fora de contexto, parecem política de partido; I20 (neutralidade) pode ser invocado para censurar o texto bíblico | Regra: o Evolum fala de justiça, direitos e dignidade com a Escritura e a lei; não fala de partido, candidato ou eleição. Exemplos de fronteira no guia editorial |
| B6 | **A saída do projeto** | Se o Evolum fechar, o que acontece com dados e conteúdo? | Licença aberta (C-a) + exportação local + compromisso de exclusão de dados na constituição |
| B7 | **Quem avalia o próprio conselho** | g (§1): 23 agentes de IA convergindo não é validação | A fase 0 tem poder formal de derrubar decisões deste conselho. Escrever isso no plano, com o critério: o que acontece se o público rejeitar a árvore, a camada de fé ou o formato de lição |

---

## 4. Manter, cortar, corrigir

### 4.1 Manter (núcleo validado por vários pareceres independentes)

1. Os **quatro regimes** (technē, ēthos, estudo de fé, prática de fé) e as regras de recompensa por regime, com gates testados (f §1.4, §3.4).
2. **Missão nunca paga; faz crescer raízes**; "Tentei" vale igual a "Fiz"; variante sem custo e sem contato.
3. **Água dada no dia 1**, árvore sem regressão, sem percentuais, com lista acessível equivalente.
4. **Fé, emoção, saúde e reflexão só no aparelho**; pack idêntico para todos.
5. **Cuidado** (ajuda offline, "Sair agora", check-in por botões) como critério de aceite.
6. **Conteúdo como código** com assinatura do revisor por domínio e CI que bloqueia.
7. **Motor de itens template+seed** com correção determinística; N0–N2; cronômetro desligado.
8. **Modo visitante** → primeira lição → conta.
9. **Política de fontes** com `tradition` e `layer`; Cabala fora da estrutura; nada de `equivale_a`.
10. **Perdão fora do MVP**; "dar nome ao próprio erro" com carta não enviada.
11. Regra **"farinha e Torá"** e o teste estrutural do editorial.
12. **Fase 0 em paralelo** ao build técnico.
13. **Piloto avaliativo com braço "app + círculo"** e critérios de parada fixados antes.

### 4.2 Cortar ou adiar

1. Carteira, loja e moeda do build do MVP (X7, C-b).
2. Níveis nomeados (já cortados por f).
3. `concept_relation` e grafo de conhecimento (X5).
4. Admin com RBAC, IA, comunidade digital, Floresta, benefícios reais, menores, i18n (já em f).
5. A expressão "Duolingo para a vida" em comunicação pública (A6).
6. "Certificado de ensinou alguém" e qualquer item que ateste ato moral (C-b).
7. Mais de um bloco opcional por dia (X3).
8. Seis das treze histórias do piloto de 21 dias (X4, **[H]**).

### 4.3 Corrigir antes de especificar

1. Reescrever `02-evolum-prompt-claude.md` e `arquitetura.md` (A1).
2. Constituição: "norma" × "inspiração" (A2) e os acréscimos da §8.
3. Manifesto: três camadas do propósito (g §2.1), "raiz" com o sentido de g (A3), teoria de mudança com três vetores (A4), nova promessa (A5).
4. Texto sobre Rm 12:2 (C-d) e numeração de Avot (C-e).
5. Inconsistências internas de f (§1.3).
6. Separar a licença do currículo da licença bíblica (C-a).

---

## 5. O que g acrescentou a f, e como integrar

g não muda o software de f; muda a estratégia. Integração proposta:

| Tese de g | Integração na especificação |
|---|---|
| O produto é o encontro; o app é apoio | O piloto de usabilidade **já** acontece só com parceiros mediadores (código de turma obrigatório no piloto). O facilitador é persona primária da especificação, com fluxos próprios: abrir turma, baixar roteiro, ver presença agregada |
| Proporcionalidade ética | Invariantes em dois níveis (X1); revisores mínimos para a fatia (X2); **data do primeiro uso real** escrita no plano |
| Público como coautor | 2 pessoas do público no painel editorial, remuneradas; a fase 0 com poder de veto (B7) |
| Gamificação como andaime com data de desmontagem | Modo calmo sugerido depois da formatura (já em f, fase 2); XP some do perfil depois da formatura, e ficam raízes e "ensinou alguém" |
| Piloto sem moeda (Ockham) | Adotado (acordo 14) |
| Duas métricas de topo | Adotado (acordo 20) |
| Critérios de parada e pivô | Adotado (P12) |
| O método sobrevive ao app | Licença aberta, com a separação de C-a |

Divergência minha com g: **"o produto é o encontro" não pode virar dependência do encontro.** Muitas pessoas do público não terão círculo perto (zona rural, turno noturno, quem não quer ir à igreja). O app precisa ser bom sozinho para technē, mesmo que o efeito de ēthos dependa de gente. Por isso, a especificação descreve dois modos com o mesmo conteúdo: **com turma** (padrão do piloto) e **sozinho** (sempre possível, nunca punido).

---

## 6. A voz do agente 2 (D2, teólogo e pastor cristão), incluída a pedido

D2 nomeou a tensão de origem do projeto: **graça × motor de desempenho × sincretismo simbólico**, com o aviso de que, sem decisão deliberada, o desfecho seria "autoajuda com versículos". Verifiquei uma por uma as dez recomendações priorizadas dele (D2 §11) contra o desenho atual.

| # | Recomendação do D2 | Situação no desenho (f + este parecer) | Verificação |
|---|---|---|---|
| 1 | Separar fé e gamificação; zero XP, Seeds, streak ou cobrança em práticas devocionais | Regime "prática de fé": nada gerado, nada no servidor (f §1.4) | **Atendida integralmente**, com teste automatizado |
| 2 | Reavaliar o nome Seeds | Moeda fora do piloto; nome sem carga religioso-financeira se voltar (acordo 14; C-f) | **Atendida e reforçada** |
| 3 | Árvore ancorada na Bíblia; Sefirot fora da estrutura | Gn 2:9; Pv 3:18; Sl 1:3; Jr 17:7-8; Jo 15; Ap 22:2 (f §1.5, C4) | **Atendida**, pendente de ratificação do fundador (P2) |
| 4 | "Cristão declarado, hospitalidade radical"; benefício separado da fé | f D1 (C); I7, I19; fé ocultável sem custo | **Atendida no app.** Lacuna fora do app: parceiros (L2, B4) |
| 5 | Versículos só de base licenciada, nunca de IA, com contexto | I15; f §4.3; licença na fase 0 | **Atendida**, com a correção de licença (C-a) |
| 6 | Revisor teológico, conselho ecumênico, declaração de fé mínima | f D11; biblistas católico e evangélico; pastor de periferia | **Parcial.** Falta decidir o credo de base e incluir o pentecostal, que D2 pediu nominalmente (P9) |
| 7 | Água e raízes dadas no dia 1; descanso semanal; retorno sem culpa | Água dada; raízes por ação (divergência aceita, ver abaixo); dias 7 e 14; I4 | **Atendida com ajuste** |
| 8 | Perdão com salvaguarda; jejum e aconselhamento fora do app | Perdão fora do MVP; I22; sem jejum alimentar (I8); sem aconselhamento | **Atendida e endurecida** |
| 9 | Títulos de nível sem conotação espiritual | Sem níveis nomeados (C17) | **Atendida** |
| 10 | Sucesso espiritual = conexão com comunidade real | Métrica "conectou-se a comunidade ou serviço real"; nada da camada de fé medido | **Atendida** |

**Onde o desenho diverge do D2 e eu confirmo a divergência:**

1. **Raízes "independentes de desempenho".** O desenho segue Jr 17:7-8 (proposta de hb e hb3): a **água** é dada; as **raízes** crescem com a ação. Confirmo. A leitura é mais fiel ao texto que o próprio D2 citou e atende ao agente T (Avot 3:17). A graça continua antes, que era o ponto de D2.
2. **Estudo bíblico gerando XP.** D2 aceita, por ser compreensão e não piedade. f adia para a fase 2 por causa da inferência de religião (LGPD). Confirmo o adiamento, com uma observação: na fase 2, o XP do estudo bíblico só deve existir se o teste da fase 0 mostrar que o usuário entende a diferença entre "pontos pela compreensão" e "pontos pela fé" (g §3.2). Se não entender, o estudo bíblico fica sem XP para sempre, e isso é teologicamente coerente (Lc 15).
3. **"Recompensar a reflexão sobre o ato de serviço"** (D2 §10.3, como inclinação). Rejeitada por f, r e g. Confirmo: premiar a reflexão estimula inventar ou expor demais.

**Onde levo o D2 mais longe:**

- O **teste dos 30 dias** de D2 ("se o usuário some 30 dias, o que o app diz ao voltar?") deve virar **teste E2E obrigatório**: a primeira tela depois de 30 dias de ausência não pode conter perda, atraso, contagem de dias perdidos nem "recomeçar". É um invariante verificável por código, e o mais teológico de todos.
- A preocupação de D2 com **"cristãos de arroz"** (assimetria entre quem dá e quem recebe) não termina no app. Ela vale ainda mais para o parceiro presencial, onde o risco de condicionar é maior (L2, B4).
- O aviso de D2 sobre Mt 6:25-34 ("não andeis ansiosos pelo que comer" dito a quem não tem o que comer) é a versão cristã da regra "farinha e Torá" de t. As duas devem aparecer juntas, com as duas fontes, no guia editorial, como sinal de que as tradições convergem sem se fundir.

---

## 7. Acordos finais (decisões consolidadas)

Decisões que considero consolidadas pelo conselho e verificadas aqui. As marcadas **[F]** dependem de ratificação escrita do fundador (P2); as demais podem entrar na especificação.

**Identidade e propósito**
1. **[F]** O Evolum é uma escola da vida gratuita, **de identidade cristã declarada e hospitalidade radical**, para adultos que a escola deixou para trás.
2. O propósito tem três camadas, escritas no manifesto: **entrega** capacidades práticas; **oferece** a Escritura e a comunidade; é **movido** pela fé e pela inquietação de quem o faz. Nenhuma promessa pública de "transformar" vidas ou o mundo; o Evolum oferece **ocasiões** de transformação.
3. Promessa pública: "Renove sua mente. Cuide da sua vida. Cuide de quem está perto. Não se conforme." O slogan "Uma revolução de dentro para fora" pode ficar, com a teoria de mudança de três vetores no manifesto (de fora para dentro, de dentro para fora, de baixo para cima, juntos).
4. "Duolingo para a vida" é descrição interna do formato, não comunicação pública.

**Fontes**
5. **[F]** A Bíblia é a norma do conteúdo de fé; a tradição judaica entra como raiz das Escrituras, com voz própria e revisor judeu com veto; a tradição cristã entra como testemunha; filosofia e ciência entram como método, rotuladas. Budismo, confucionismo e outras religiões ficam fora, e a política diz que é **escolha de identidade, não juízo sobre as outras**.
6. **[F]** A Árvore é bíblica (Gn 2:9; Pv 3:18; Sl 1:3; Jr 17:7-8; Jo 15:4-5; Ap 22:2). A Cabala sai da UI, do modelo de dados, da loja e do progresso; os mapeamentos de personagem para sefirá ficam só como nota interna marcada "criação do conselho, não tradição".
7. Nenhum conteúdo demoniza outra religião, incluindo as de matriz africana (B1).

**Pedagogia e currículo**
8. Quatro regimes: **technē** (medido), **ēthos** (convidado, sem moeda), **estudo de fé** (oferecido, local), **prática de fé** (nada registrado).
9. Dois tipos de atividade: `knowledge` (corrigível) e `discernment` (sem gabarito); questão de valor é sempre `discernment`.
10. O MVP é a trilha integrada **"Renovar a Mente"**: fatia de 7 dias no build (dias 1, 2, 3, 4, 6, 7, 8 de f) e 21 dias no piloto. Espinha: numeracia funcional, dinheiro, proteção e direitos. Emoção e comunicação como psicoeducação segura. Corpo e comida como literacia.
11. O dia oferece o **núcleo (≈5 min) + missão**, e no máximo **um** bloco opcional (história, prática ou fechar o dia). Sempre há versão de 3 min.
12. **Perdão fora do MVP**; no lugar, "dar nome ao próprio erro" com carta não enviada e cláusula de segurança.
13. A matemática começa em N0–N2, sem cronômetro, com correção determinística por template+seed; nenhuma alegação de QI ou de "treino cerebral".

**Economia e árvore**
14. **O piloto roda sem moeda.** Só XP, com ledger. Carteira e loja não são construídas até que dados e uma decisão do fundador as justifiquem; se voltarem, não desbloqueiam nada educacional, não atestam ato moral, não prometem bem físico sem recurso garantido e não se chamam Seeds nem Sementes. **[F]** (contraria o desejo de "comprar coisas" e o critério de aceite do prompt mestre).
15. XP igual por lição concluída e por revisão feita; nunca por `discernment`, missão, prática de fé ou conteúdo confessional; sem níveis nomeados.
16. Árvore: **água dada no dia 1**; **raízes** por missão (Fiz ou Tentei); **folhas** por competência dominada; **Jardim** de fé só no aparelho, sem números; sem regressão.
17. Missões nunca geram moeda nem XP; toda missão tem variante sem custo, sem sair de casa e sem contato obrigatório.

**Segurança, dados e cuidado**
18. Fé, emoção, saúde e reflexão ficam **só no aparelho**; o pack é idêntico para todos; um teste E2E verifica a rede. Quando houver PIN, o Espaço pessoal é cifrado (L5).
19. Cuidado é critério de aceite: ajuda offline e sem login, "Sair agora", check-in por botões, texto "não é terapia"; teste E2E do fluxo de crise e **teste E2E do retorno depois de 30 dias** (D2).

**Medida e avaliação**
20. Duas métricas de topo, nesta ordem: **formaturas com ação relatada** (fim) acima de **praticantes semanais** (meio). Nunca tempo de tela, XP, tamanho da árvore ou qualquer dado da camada de fé.
21. Piloto de usabilidade só com parceiros mediadores; piloto avaliativo com três braços (só app, app + círculo, lista de espera), pré-registro, avaliador independente e aprovação em comitê de ética.

**Governança e operação**
22. Conteúdo como código com assinatura do revisor por domínio; o CI bloqueia o que falta.
23. Invariantes em dois níveis: Nível 0 bloqueia o build e vira teste; Nível 1 é checklist (X1).
24. Para a fatia de 7 dias, os revisores mínimos são: educador matemático, finanças, psicólogo com CRP, biblista católico e biblista evangélico. Os demais papéis entram conforme a grade.
25. O currículo próprio é publicado com licença aberta; o texto bíblico licenciado fica fora dela (C-a).
26. Neutralidade político-partidária: justiça e direitos sim, partido e candidato nunca (B5).
27. A fase 0 tem poder formal de derrubar decisões deste conselho.

---

## 8. Acréscimos propostos à constituição

Para entrar em `docs/foundation/constitution.md`, além dos nove itens atuais:

1. A Bíblia é a norma do conteúdo de fé; o Evolum oferece a Escritura e não mede a fé de ninguém.
2. As fontes do Evolum foram escolhidas por identidade, não por juízo sobre outras tradições. Nenhuma religião é desqualificada no conteúdo.
3. Nada, dentro ou fora do app, é condicionado à fé, à presença em culto ou ao desempenho, inclusive nos parceiros.
4. Dados de fé, emoção, saúde e reflexão ficam com a pessoa, no aparelho dela.
5. Independência editorial diante de qualquer financiador; teto de concentração por financiador.
6. Neutralidade político-partidária.
7. Sucesso é a pessoa agir e precisar cada vez menos do app.
8. O conteúdo próprio é bem comum, com licença aberta; se o Evolum fechar, o método fica e os dados são apagados.

---

## 9. Pendências (base para a especificação)

Ordenadas pelo que bloqueia primeiro.

1. **Reescrever `02-evolum-prompt-claude.md` e `arquitetura.md`** a partir de f + este parecer: um app, três packages, cinco módulos, sem moeda no MVP, visitante → conta, critérios de aceite novos. Sem isso, nenhuma especificação está segura.
2. **Ratificação escrita do fundador** das decisões marcadas [F] nos acordos 1, 5, 6 e 14, além de: camada de fé ocultável (A3), perdão fora do MVP, desmontagem consciente do "Duolingo" e separação entre a jornada pessoal dele e o produto.
3. **Licença da tradução bíblica** e decisão sobre recontar as histórias com citação só do versículo-chave (C-a). Maior risco de bloqueio da camada de fé.
4. **Nomear os 5 revisores mínimos da fatia** (acordo 24) e o psicólogo com CRP como pré-requisito do build.
5. **Escolher a licença aberta** do currículo **[V]** e escrever a separação em relação ao texto bíblico.
6. **Orçamento mínimo da fatia**: revisores, licença, áudio humano do núcleo, teste em 3 aparelhos de entrada.
7. **Data do primeiro uso real**, escrita e defendida (g).
8. **Termo de parceria e código de conduta do facilitador** (L2, L3), com revisão de r, assistente social e jurídico.
9. **Escopo confessional da revisão**: credo de base (D2 sugere Apostólico ou Niceno) e inclusão de revisor pentecostal (D11 de f).
10. **Corrigir no texto-base** Rm 12:2 (C-d), numeração de Avot (C-e) e as inconsistências internas de f (§1.3); planilha única com todas as marcas [V] dos 23 pareceres.
11. **Roteiro da fase 0**: 15 a 30 entrevistas e 2 rodadas de protótipo, com as perguntas obrigatórias "isso parece igreja? parece golpe?", "a prática te deixou mais em paz ou mais cobrado?", "o que faz a sua árvore crescer?", e com pessoas de religiões de matriz africana e sem religião na amostra.
12. **Critérios de go/no-go e de pivô** do piloto, fixados antes (f D12; g §8.8), incluindo: se só o braço "app + círculo" mostrar efeito, o Evolum vira currículo para círculos com app de apoio.
13. **Comitê de ética em pesquisa** para o piloto avaliativo (L4) **[V]**.
14. **Nome do produto e da escola bíblica** (Evolum: INPI e domínios; "Gente que voltou" × "Heróis da Fé"), testados com o público.
15. **Estrutura jurídica e política de financiamento** (f D15, D16), com teto por financiador.
16. **Cofundador ou responsável de conteúdo e comunidade** (R16 de f).
17. **Viabilidade de cifrar o Espaço pessoal** em aparelho de entrada (L5) **[V]**.
18. **Decisão posterior ao piloto**, não antes: moeda sim ou não; XP no estudo bíblico (fase 2); núcleo laico para parceiros públicos; trilha judaica e consulta rabínica; Ubuntu.

---

## 10. Síntese

O conselho fez o trabalho difícil: tirou do meio o que contradizia o fim. O desenho que sobra é coerente. Ele mede o que se ensina, convida o que se pratica, oferece a Escritura sem medi-la e não registra a oração. A ação fora da tela vira raiz, e a graça vira água dada no primeiro dia. O que ainda não está de acordo não é a ideia; são os papéis em volta dela. O prompt mestre manda construir outro produto, várias decisões de identidade foram presumidas em vez de assinadas, e a ética que protege o usuário dentro do app ainda não alcança o parceiro que o recebe fora dele. Corrigido isso, a especificação pode descrever algo pequeno e verdadeiro: 21 dias de conteúdo útil, levados por pessoas a pequenos grupos, com um app leve que sabe ficar em segundo plano. É menos do que o fundador sonhou na primeira conversa, e talvez seja mais fiel ao que ele disse ser a essência: a Palavra oferecida de graça a quem ficou para trás, para que as coisas mudem.
