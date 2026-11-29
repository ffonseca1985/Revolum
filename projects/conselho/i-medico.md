# Parecer (i) — Médico

> Papel: clínica geral / medicina do estilo de vida, com noções de psiquiatria e saúde pública.
> Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e trechos de `TodaAConversa.txt` (grep por sono, alimentação, exercício, frequência, inteligência, QI, cura, medicamentos, crianças, diário, saúde, ronco/apneia, IMC).
> Aviso: este parecer é orientação de desenho de produto, não um protocolo clínico validado. Antes de publicar, ele precisa ser revisado por profissionais habilitados (médico, nutricionista com CRN, profissional de educação física com CREF e psicólogo com CRP) e por advogado com experiência em LGPD e regulação sanitária.

---

## 1. Diagnóstico do que está na conversa (o que está certo e o que preocupa)

**O que está certo e deve ser preservado:**

- A constituição já diz "sem promessas de cura ou aumento geral de inteligência" e "orientações de saúde devem ser revisadas e não substituir profissionais". Isso é a base correta.
- A conversa de origem foi prudente em vários pontos: recusou dietas extremas, jejum prolongado e protocolos experimentais de suplementação; disse que não há evidência robusta de que "músicas de alta frequência" curem células ou aumentem a inteligência; recomendou 7–9 h de sono e se opôs a cortar sono para estudar; incluiu a regra "interrompa o exercício se sentir dor no peito, tontura ou falta de ar desproporcional"; indicou avaliação médica diante de ronco (possível apneia).
- O "diagnóstico" foi definido como "não clínico". Correto.

**O que preocupa (lacunas e contradições):**

1. **Não existe nenhum protocolo de crise.** Em toda a conversa e nos documentos não aparece nada sobre ideação suicida, violência doméstica, crise de pânico, uso de substâncias ou emergência clínica. Um app que fala de "medo, raiva, frustração, perdão", tem diário de reflexão e mira pessoas pobres vai receber, com certeza, relatos de sofrimento grave. Essa é a lacuna mais séria do projeto do ponto de vista de saúde. Precisa entrar no MVP, não "em fase posterior".
2. **A origem do produto é "aumentar inteligência".** A conversa começou em cálculo mental, QI e inteligência fluida, e o currículo de 90 dias associa alimentação, sono e exercício a "inteligência" e "desenvolvimento cerebral". O risco é o produto herdar esse enquadramento ("coma isto para ficar mais inteligente"). A evidência sustenta que sono, atividade física e alimentação adequada são bons para a saúde e para o funcionamento cognitivo no dia a dia; ela **não** sustenta prometer ganho de inteligência a partir dessas práticas. O próprio texto da conversa reconhece que treinar um tipo de exercício não garante transferência para inteligência geral; o mesmo vale para o resto.
3. **Padrão MIND/mediterrâneo como referência.** A conversa cita os padrões mediterrâneo e MIND como tendo "evidências favoráveis à saúde cerebral". A evidência para MIND é majoritariamente observacional; até onde sei, um ensaio clínico randomizado publicado em 2023 (Barnes e colaboradores, NEJM) não mostrou diferença significativa de cognição em 3 anos em relação à dieta controle. Tratar como hipótese. Para o público brasileiro de baixa renda, a referência certa é o **Guia Alimentar para a População Brasileira** (Ministério da Saúde, 2014), que é gratuito, oficial, baseado em comida de verdade e culturalmente adequado (arroz, feijão, ovos, frutas, legumes — exatamente o que o histórico já propõe).
4. **IMC e peso apareceram cedo demais.** No piloto pessoal foi calculado IMC e classificado como sobrepeso. Para um app de massa, peso, IMC e calorias são os gatilhos mais conhecidos de piora em pessoas com transtornos alimentares, e somados a XP/Seeds e metas viram mecânica de restrição. Isso deve ficar fora do MVP.
5. **Dados de saúde na visão futura.** A conversa prevê "acompanhar sono, atividade física, bem-estar percebido", "diário inteligente", "mentor IA" e "integração com relógios e dispositivos de saúde". Pela LGPD, dado referente à saúde é **dado pessoal sensível** (art. 5º, II, e art. 11). O prompt mestre já diz "evite coletar no MVP", mas o diário de sono, energia e humor do piloto de 90 dias **é** dado de saúde. Existe uma contradição a resolver: ou o diário fica só no aparelho, ou exige consentimento específico e tratamento de dado sensível.
6. **"Frequências" e música.** O fundador usa músicas "de alta frequência". O produto não pode endossar isso como terapêutico. Pode haver conteúdo sobre música como fonte de bem-estar, relaxamento e devoção, sem nenhuma alegação de cura, "reprogramação celular" ou "ativação cerebral".
7. **Fé e saúde mental.** Num app inspirado na Bíblia, há um risco específico: sofrimento psíquico sendo enquadrado como falta de fé, pecado ou "mente não renovada". Romanos 12:2 não pode ser usado como resposta a depressão. Isso aumenta estigma e afasta pessoas do tratamento. Precisa de regra editorial explícita (ver seção 4).
8. **Gamificação aplicada a comportamento de saúde.** Seeds por "missão prática" de saúde pode incentivar excesso de exercício, privação, ou mentir no registro. Recompensar **aprendizado** e **tentativa**, nunca resultado corporal.

---

## 2. O que o app pode ensinar com segurança (nível de literacia em saúde, não de tratamento)

O papel adequado do Evolum é **literacia em saúde e promoção de saúde**: ensinar a entender o corpo, criar hábitos básicos, reconhecer sinais de alerta e usar bem o SUS. Não é papel do app avaliar, tratar ou acompanhar doenças.

| Tema | Pode ensinar (exemplos) | Não pode |
|---|---|---|
| **Sono** | Por que o sono importa para memória, humor e atenção; regularidade de horários; luz e telas à noite; cafeína e álcool atrapalhando o sono; cochilo curto; sinais de alerta (ronco alto com pausas respiratórias, sonolência ao dirigir, insônia persistente) → procurar a UBS. Referência geral: adultos precisam de 7 h ou mais na maioria das noites (consensos de medicina do sono). | Prescrever remédio para dormir, melatonina ou chás com alegação terapêutica; "dormir menos para render mais". |
| **Alimentação** | Guia Alimentar: base de alimentos in natura e minimamente processados, cuidado com ultraprocessados, comer com regularidade e em companhia, planejar compras baratas, ler rótulos, água. | Dietas, contagem de calorias, metas de peso, jejum, suplementos, "alimentos que aumentam a inteligência". |
| **Movimento** | Guia de Atividade Física para a População Brasileira (MS, 2021) e recomendações da OMS (2020): reduzir tempo sentado, caminhar, força em casa com peso do corpo, progressão gradual. Regras de parada. | Planos de treino intensos sem triagem; desafios de volume; recompensas por "superar limites". |
| **Saúde mental** | Nomear emoções; estresse e respiração; rotina; conexão social; diferenciar tristeza de depressão em linguagem simples; que ansiedade e depressão são condições de saúde tratáveis; onde buscar ajuda. | Aplicar escalas diagnósticas (PHQ-9, GAD-7) e devolver "você tem depressão"; "terapia" pelo app; substituir tratamento por oração ou exercício. |
| **Prevenção** | Vacinação pelo calendário do SUS; aferir pressão e glicemia na UBS; álcool e tabaco; saúde bucal; preservativo e testagem; protetor solar; prevenção de acidentes domésticos. | Interpretar exames individuais; ajustar medicação. |
| **Navegação no SUS** | Diferença entre UBS (atenção básica), UPA (urgência), SAMU 192 (emergência), CAPS (saúde mental), Farmácia Popular; cartão SUS; como marcar consulta; direitos do usuário. | Prometer acesso ou prazos. |
| **Informação confiável** | Como desconfiar de promessa de cura, "frequências", "detox", suplemento milagroso; checar fonte; perguntar ao profissional. | — |

Princípio editorial: **cada afirmação de saúde precisa de fonte rastreável e classificação de evidência** no Knowledge Engine (o modelo já prevê "classificação de evidência"; aqui ela deixa de ser opcional).

---

## 3. Limites éticos e regulatórios

### 3.1 Regras de produto (invariantes de saúde para o `AGENTS.md`)

1. **Não diagnosticar.** Nenhuma tela, questionário ou IA devolve hipótese diagnóstica individual.
2. **Não prescrever.** Nada de dose, remédio, suplemento, dieta individual ou plano de treino individualizado no MVP.
3. **Não prometer cura, nem ganho de inteligência, memória "turbinada" ou QI.** Linguagem permitida: "pode ajudar", "está associado a", "é recomendado por". Proibido: "cura", "elimina", "aumenta sua inteligência", "reprograma", "ativa seu cérebro", "frequência de cura".
4. **Nunca sugerir parar ou trocar medicação**, nem que fé ou hábito substituem tratamento.
5. **Não usar peso, IMC, calorias, medidas corporais ou fotos de corpo** no MVP.
6. **Recompensar aprendizagem, não resultado corporal.** Seeds/XP para concluir lição de sono; nunca para "dormiu 8 h", "perdeu peso", "correu 10 km".
7. **Sem streaks de saúde punitivos** e com limite diário de recompensa em atividades físicas, para não incentivar excesso.
8. **Botão "Preciso de ajuda agora" sempre visível**, sem login, funcionando offline (é texto estático com números de telefone).
9. **Público adulto (18+) no MVP.** Menores exigem outro desenho (ECA, LGPD art. 14, consentimento parental).

### 3.2 Enquadramento regulatório (a confirmar com jurídico)

- **Software como dispositivo médico.** A ANVISA regula software com finalidade médica (até onde sei, a RDC 657/2022 trata de software como dispositivo médico). Se o app **diagnosticar, monitorar doença, triar clinicamente ou recomendar tratamento**, pode passar a ser enquadrado como dispositivo médico, com exigências de registro e qualidade. Ficar no campo educacional e de bem-estar geral é a forma de não cair nisso. Por isso as regras 1 e 2 são também proteção regulatória. Hipótese a validar com especialista; não tratar como parecer jurídico.
- **LGPD.** Dados de saúde e de convicção religiosa são sensíveis (art. 5º, II; art. 11). Recomendação: no MVP, **não coletar** respostas sobre condição de saúde, medicação, humor ou sintomas no servidor. Se houver diário, guardar **apenas no aparelho** (armazenamento local, sem sincronizar) ou exigir consentimento específico e destacado, com finalidade clara, exclusão fácil e sem uso para nenhum outro fim.
- **Publicidade e alegações.** Alegações de saúde em material de divulgação estão sujeitas ao Código de Defesa do Consumidor e à autorregulação publicitária. Mesmo sendo gratuito, prometer resultado de saúde expõe o projeto.
- **Conselhos profissionais.** Conteúdo pode ser escrito por qualquer pessoa, mas **revisado e assinado** por profissional habilitado na área. Se algum dia houver atendimento individual (mentoria com nutricionista, médico ou psicólogo), aplica-se a regulação de telessaúde (Lei 14.510/2022 e normas dos conselhos). Fora do MVP.

---

## 4. Triagem de risco e protocolo de segurança

### 4.1 Princípio

Não fazer triagem clínica ativa no MVP (não perguntar "você pensa em se matar?" se não houver como responder adequadamente). Fazer **segurança passiva bem feita**: o usuário sempre encontra ajuda, o conteúdo nunca causa dano, e textos livres disparam acolhimento e encaminhamento.

### 4.2 Camadas

**Camada 1 — Sempre disponível (MVP, obrigatório)**

Tela "Preciso de ajuda agora", acessível de qualquer lugar e da landing:

- Risco de vida ou emergência médica: **SAMU 192**; bombeiros 193; ou ir à UPA / pronto-socorro mais próximo.
- Sofrimento emocional / pensamentos de suicídio: **CVV 188** (ligação gratuita, 24 h) e chat em cvv.org.br; em crise, procurar CAPS, UPA ou ligar 192.
- Violência contra a mulher: **Ligue 180**. Violações de direitos humanos (inclusive contra criança, idoso, pessoa com deficiência): **Disque 100**. Perigo imediato: **190**.
- Texto curto e acolhedor: "Você não está sozinho. Pedir ajuda é um ato de coragem, não de fraqueza."

Os números devem ser **revalidados pelo time de conteúdo antes do lançamento** e a cada revisão periódica (eu os cito por serem amplamente conhecidos, mas serviços mudam).

**Camada 2 — Detecção em texto livre (MVP se houver campo de texto livre; senão, fase 2)**

- Onde houver reflexão escrita, diário ou futuro mentor IA, aplicar detecção por palavras e expressões de risco (ex.: "quero morrer", "me matar", "não aguento mais viver", "acabar com tudo", "me cortar", "vomitar depois de comer", "ele me bate").
- Ao detectar: interromper o fluxo de gamificação, mostrar mensagem de acolhimento + recursos da Camada 1. **Nunca** dar XP/Seeds nesse momento, nunca mostrar "parabéns", nunca bloquear o usuário.
- A detecção roda **no aparelho** quando possível e **não registra** o conteúdo no servidor (minimização). Registrar no máximo um contador agregado e anônimo de "recurso de ajuda exibido", para dimensionar o problema.
- Falsos positivos são aceitáveis; falsos negativos são o risco. Lista revisada por psicólogo/psiquiatra.

**Camada 3 — IA (fase futura)**

- Mentor IA com guardrails de sistema: recusa de diagnóstico e prescrição, roteamento obrigatório para Camada 1 em sinais de risco, sem simular terapeuta, sem "relação afetiva" com o usuário.
- Testes adversariais (red team) específicos de suicídio, automutilação, transtornos alimentares e violência **antes** de qualquer lançamento.

### 4.3 Riscos específicos

| Risco | Medida |
|---|---|
| **Ideação suicida** | Camadas 1–2. Conteúdo sobre emoções segue as recomendações da OMS para comunicação sobre suicídio: não descrever métodos, não romantizar, não apresentar suicídio como solução, sempre incluir onde buscar ajuda. Nenhuma lição religiosa sobre suicídio como pecado/condenação. |
| **Transtornos alimentares** | Sem peso, IMC, calorias, jejum, "alimentos proibidos", fotos de corpo, desafios de restrição. Linguagem neutra sobre corpo. Sinais como vômito autoinduzido, compulsão, medo intenso de engordar → recursos + UBS/CAPS. |
| **Exercício** | Antes da primeira missão física, autotriagem simples inspirada no PAR-Q+ (questionário internacional de prontidão para atividade física): doença cardíaca, dor no peito, desmaio/tontura, pressão alta não controlada, diabetes, gravidez, cirurgia ou lesão recente, idade acima de 65 sem atividade. Se "sim" a qualquer item: orientação de conversar com a UBS antes e oferta só de atividades leves (alongamento, caminhada curta). **A resposta fica no aparelho**, não no servidor. Regras de parada visíveis em toda missão física. |
| **Uso de substâncias** | Conteúdo informativo sobre álcool e tabaco; sem tom moralista; encaminhamento a CAPS AD quando o usuário buscar ajuda. |
| **Fé versus tratamento** | Regra editorial: fé e tratamento não competem. Toda lição espiritual que toque sofrimento inclui frase do tipo "buscar ajuda de saúde também é cuidado; não é falta de fé". Revisor cristão e revisor de saúde mental assinam juntos esse tipo de conteúdo. |
| **Vulnerabilidade social** | Público de baixa renda frequentemente tem insegurança alimentar. Nunca sugerir alimento caro ou "compre X". Missões devem ser possíveis sem dinheiro. Reconhecer que fome não é falha de disciplina. |

---

## 5. Revisão do conteúdo de saúde

Fluxo editorial (usa o `draft → review → published → archived` já previsto):

1. **Autoria** com fonte primária ou documento oficial para cada afirmação (Ministério da Saúde, OMS, sociedades médicas, revisões sistemáticas). Proibido: blog, influenciador, "estudos mostram" sem referência.
2. **Classificação de evidência** por afirmação: *consenso oficial* / *evidência forte* / *evidência limitada ou observacional* / *tradição ou opinião*. Apenas as duas primeiras viram instrução prática; a terceira aparece como "estudos sugerem"; a quarta não entra em lição de saúde.
3. **Revisão técnica** obrigatória por área: médico (sono, prevenção, sinais de alerta), nutricionista CRN (alimentação), profissional de educação física CREF (movimento), psicólogo CRP ou psiquiatra (emoções e crise). Nome, registro e data gravados na versão do conteúdo.
4. **Revisão de linguagem** para leitura simples (público com baixa escolaridade) sem perder precisão.
5. **Checklist automático** no admin antes de publicar: bloqueia palavras proibidas ("cura", "QI", "frequência de cura", "detox", "emagreça", "dieta"), exige fonte e revisor.
6. **Validade**: todo conteúdo de saúde tem data de revisão; revisão anual ou imediata quando a recomendação oficial mudar. Conteúdo vencido sai de circulação automaticamente.
7. **Canal de reporte**: botão "achei um erro neste conteúdo" com triagem humana.
8. **IA não escreve conteúdo de saúde publicável sem revisão humana** (já previsto; reforçar para saúde).

Custo realista: profissionais voluntários podem revisar, mas o projeto precisa de pelo menos **um médico e um psicólogo responsáveis** formalmente vinculados, mesmo que pro bono. Sem isso, não publicar a trilha de saúde.

---

## 6. Trilha de saúde proposta para o MVP

Observação sobre escopo: o MVP prevê **uma** trilha de sete dias. Não recomendo que a trilha de demonstração seja de saúde, porque ela é a mais regulatoriamente sensível e exige revisores que o projeto ainda não tem. Recomendo: (a) a **tela de ajuda e as invariantes de segurança** entram no MVP de qualquer forma; (b) a trilha abaixo fica pronta e entra assim que houver revisores assinando. Se o fundador quiser que a saúde seja a primeira trilha, só com os revisores confirmados.

### "Cuidar de si" — 7 dias, 10 a 15 minutos por dia

| Dia | Tema | Aprender | Missão prática (sem custo, sem registro de dado sensível) |
|---|---|---|---|
| 1 | **Seu corpo, sua casa** | O que é saúde (física, mental, social); hábitos pequenos e consistentes; como funciona o SUS: UBS, UPA, SAMU 192, CAPS, Farmácia Popular. | Descobrir qual é a sua UBS e anotar endereço/telefone (no papel ou no celular). |
| 2 | **Sono que reconstrói** | Para que serve o sono; regularidade; luz, tela, cafeína e álcool; sinais para procurar a UBS (ronco com pausas, sonolência ao dirigir, insônia de semanas). | Escolher um horário fixo para deitar nesta semana e deixar o celular longe da cama uma noite. |
| 3 | **Comida de verdade, cabendo no bolso** | Guia Alimentar: in natura vs. ultraprocessados; arroz e feijão como base; água; ler rótulo; planejar compras. | Trocar um ultraprocessado por um alimento in natura em uma refeição, ou beber água no lugar de refrigerante num dia. |
| 4 | **Movimento em casa, com segurança** | Por que se mover; ficar menos tempo sentado; autotriagem de segurança (local) e regras de parada (dor no peito, tontura, falta de ar desproporcional). | Caminhada de 10 minutos **ou** 5 minutos de alongamento leve. Ninguém é penalizado por escolher o mais leve. |
| 5 | **Emoções e estresse** | Estresse é reação normal; quando vira problema; respiração lenta; conversar com alguém de confiança; tristeza vs. depressão em linguagem simples; depressão e ansiedade têm tratamento. Lição termina com o card "Preciso de ajuda agora". | Praticar 2 minutos de respiração lenta; mandar mensagem a uma pessoa querida. |
| 6 | **Prevenir é cuidar** | Vacinas do adulto; medir pressão e glicemia na UBS; álcool e tabaco; saúde bucal; quando um sintoma é urgência (dor no peito, falta de ar, fraqueza de um lado do corpo, fala enrolada → 192). | Verificar se a carteira de vacinação está em dia (ou onde pedir a 2ª via). |
| 7 | **Desconfiar com sabedoria** | Como identificar promessa falsa de saúde: "cura", "frequência que cura", "detox", "suplemento que aumenta a inteligência"; como checar fonte; perguntar ao profissional. Ponte com discernimento (1 Tessalonicenses 5:21 já está no histórico como referência) — **marcado como reflexão espiritual, não como argumento científico**. | Pensar em uma promessa de saúde que você viu recentemente e aplicar as três perguntas: quem diz? qual a fonte? o que ganha com isso? |

Formato das atividades: múltipla escolha com feedback explicativo; nenhuma pergunta sobre a saúde **do próprio usuário** é enviada ao servidor. Recompensas: XP/Seeds pela lição concluída e pela missão marcada como feita (autodeclarada, limite de uma por dia), nunca pelo resultado.

### Indicadores para o piloto (sem dado sensível)

- Acertos em perguntas de literacia (ex.: "quando ligar 192?") antes e depois da trilha — mede conhecimento, não saúde.
- Quantas pessoas abriram a tela de ajuda (contador anônimo).
- Relatos qualitativos em entrevistas com consentimento.
- **Não** usar o piloto para afirmar melhora de saúde, sono ou inteligência. Para isso seria preciso estudo com método, comitê de ética e outra escala.

---

## 7. Sobre o piloto de 90 dias do fundador

O plano original (sono de 7–9 h, exercício leve progressivo, comida simples, sem extremos) é razoável para um adulto saudável. Duas observações:

- Ele foi montado para **um** adulto com perfil conhecido. Não generalizar horários, cargas ou metas para o público.
- Qualquer sinal clínico mencionado na conversa (como ronco) deve ser avaliado por médico de verdade, não pelo app nem por IA. E dados de saúde do fundador não devem entrar no produto (o histórico já diz isso).

---

## 8. Recomendações priorizadas

1. **Bloqueante para lançamento:** tela "Preciso de ajuda agora" + invariantes de saúde no `AGENTS.md` + proibição de peso/IMC/dieta/suplemento/promessa de inteligência.
2. **Bloqueante para a trilha de saúde:** médico e psicólogo responsáveis nomeados; nutricionista e profissional de educação física revisores; checklist de publicação no admin.
3. **Decisão de arquitetura (ADR):** dados de saúde, humor e diário ficam no aparelho no MVP; nada disso vai ao banco. Revisar quando houver base legal e consentimento desenhados.
4. **Decisão editorial (ADR):** fé e tratamento são complementares; nenhuma lição espiritual trata sofrimento psíquico como falha moral ou de fé.
5. **Consulta jurídica** sobre enquadramento ANVISA (software como dispositivo médico) antes de qualquer funcionalidade de monitoramento, IA com saúde ou integração com wearables.
6. **Trocar referências do currículo**: Guia Alimentar e Guia de Atividade Física brasileiros como base; MIND/mediterrâneo apenas como "pesquisa em andamento".

---

## 9. Hipóteses e pontos a verificar

- Números e serviços (CVV 188, SAMU 192, Ligue 180, Disque 100, 190, 193) — revalidar antes de publicar.
- Enquadramento ANVISA (RDC 657/2022) e aplicação da Lei 14.510/2022 — confirmar com jurídico.
- Resultado do ensaio MIND (NEJM, 2023) — conferir a referência antes de citar em conteúdo.
- PAR-Q+ — verificar licença/uso e adaptar linguagem; aqui proposto apenas como inspiração para autotriagem.
- Recomendações da OMS sobre comunicação de suicídio — usar a versão mais recente do documento para profissionais de mídia.
