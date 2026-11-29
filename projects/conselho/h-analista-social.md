# Parecer h — Análise social e de impacto do EVOLUM

> Papel: analista social / sociólogo com foco em Brasil, periferias, educação popular e avaliação de impacto.
> Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e trechos relevantes de `TodaAConversa.txt` (princípios inegociáveis, personas, sustentabilidade, Seeds/loja, simulador de impacto, manifesto, modelo de impacto).
> Convenção: **[fato]** = dado que conheço com segurança razoável (ainda assim, confirmar a edição mais recente antes de usar publicamente); **[hipótese]** = julgamento meu, a testar em campo; **[verificar]** = número ou regra que precisa ser checado antes de qualquer decisão.

---

## 1. Diagnóstico em uma frase

O EVOLUM tem uma intenção social genuína e um conjunto de salvaguardas éticas acima da média (gratuidade essencial, sem streak punitivo, sem pontuar fé, LGPD), mas **o produto descrito hoje foi desenhado a partir da jornada pessoal de um adulto escolarizado e com tempo livre**, e ainda não a partir da vida concreta de quem ele diz querer alcançar. Sem corrigir isso, a tendência mais provável é que o app seja usado principalmente por pessoas já motivadas, conectadas, escolarizadas e religiosas, ou seja, que ele **amplie a distância** em vez de reduzi-la.

---

## 2. Quem de fato será alcançado

### 2.1 A premissa fraca

O histórico diz: "alcançar pessoas sem dinheiro ou acesso adequado à educação". Mas a origem do programa é o treino de cálculo mental, memória e a jornada de 90 dias do fundador (30 minutos diários de treino cognitivo, blocos de foco de 35 a 60 minutos, diário de sono/energia/clareza). Isso é um programa de **autodesenvolvimento de classe média alta**. A persona "mãe de 35 anos, trabalha, cuida dos filhos, poucos recursos" aparece na conversa, mas nenhuma decisão de produto ou de MVP foi tomada a partir dela.

**[hipótese]** Em lançamento aberto (loja de apps, redes sociais), o perfil dominante de usuário ativo será: 18–45 anos, ensino médio completo ou mais, evangélico ou católico praticante, já interessado em desenvolvimento pessoal, com plano de dados razoável. Esse padrão é o que se observa em geral em educação online aberta: quem mais aproveita é quem já tinha mais capital escolar.

### 2.2 Barreiras concretas

| Barreira | O que sabemos | Implicação para o produto |
|---|---|---|
| **Dispositivo** | **[fato]** As pesquisas TIC Domicílios (Cetic.br) mostram há anos que nas classes D/E o acesso à internet é majoritariamente — em grande parte exclusivamente — pelo celular. **[verificar]** percentuais da edição mais recente. | Mobile-first está certo. Mas aparelho Android de entrada, com pouca memória e frequentemente compartilhado na família, é a regra. Conta compartilhada e privacidade dentro de casa viram problema real (ver 2.3). |
| **Dados móveis** | **[fato]** Planos pré-pagos com franquia baixa e uso "liberado" de WhatsApp/redes sociais (zero-rating) são comuns. A franquia acaba antes do fim do mês para muita gente. | PWA com imagens, animações da árvore e vídeos consome franquia. Um app que "come dados" é abandonado. Precisa de modo leve, offline real e, idealmente, um canal via WhatsApp. |
| **Letramento** | **[fato]** O INAF (Indicador de Alfabetismo Funcional) estimou em 2018 que cerca de 3 em cada 10 brasileiros de 15 a 64 anos são analfabetos funcionais. **[verificar]** edição mais recente. | Microlições baseadas em texto, termos como "metacognição", "Sefirot", "pensamento sistêmico", e enunciados longos excluem justamente o público-alvo. Áudio, linguagem oral, exemplos do cotidiano e frases curtas são requisito, não acessório. |
| **Tempo** | **[hipótese]** O tempo é o recurso mais escasso do público-alvo: jornada dupla (sobretudo mulheres), trabalho informal com horário irregular, horas de deslocamento em transporte público nas regiões metropolitanas. | Sessões de 5 minutos, usáveis no ônibus, sem conexão, com áudio. Metas semanais flexíveis (já previstas) em vez de diárias. Esquecer o modelo de "30 minutos por dia". |
| **Confiança** | **[hipótese]** Pessoas de baixa renda são alvo constante de golpes por app/WhatsApp e de promessas de "mudar de vida". Um app com "moeda", "loja" e "transformação" pode soar como pirâmide, coach ou golpe. | Entrada via pessoa ou instituição em que o usuário já confia (igreja local, ONG, escola, agente comunitário) tende a ser muito mais eficaz que anúncio. |
| **Pertinência** | **[hipótese]** O que dói hoje: dívida, renda, emprego, saúde de familiares, violência, filhos na escola. Cálculo mental e "abstração" não estão nessa lista. | O primeiro módulo precisa resolver um problema que a pessoa reconhece como seu (ver seção 8). |

### 2.3 Efeitos colaterais prováveis

1. **Efeito Mateus digital** **[hipótese bem fundamentada]**: quem já tem mais (escolaridade, tempo, disciplina) progride mais, ganha mais XP, mais Seeds e, no futuro, mais benefícios patrocinados. A desigualdade se reproduz dentro do app.
2. **Benefícios condicionados ao desempenho**: a ideia de recompensas reais (livros, cursos, alimentação, computador) financiadas por parceiros, se atrelada a Seeds, **premia quem já consegue estudar** e deixa de fora quem mais precisa. O histórico já reconhece isso ("benefícios essenciais não devem depender exclusivamente de desempenho"); isso precisa virar regra de desenho, não ressalva.
3. **Individualização de problemas estruturais**: o discurso "uma revolução de dentro para fora" e "renove sua mente" pode, mal calibrado, comunicar que a pobreza é falta de disciplina, de hábito ou de fé. Isso é falso, ofende e afasta. O próprio histórico cita Amartya Sen e a abordagem das capacidades (oportunidades reais, não só esforço individual); essa visão precisa aparecer no conteúdo, não só na bibliografia.
4. **Culpa e autocobrança**: diário de sono, energia, foco e disciplina, aplicado a quem dorme pouco porque trabalha muito, pode produzir sensação de fracasso. A constituição já proíbe "culpa" e "competição humilhante"; o conteúdo de rotina e saúde precisa ser revisado com esse critério.
5. **Privacidade doméstica**: celular compartilhado + reflexões sobre perdão, medo, raiva, finanças e fé = risco de exposição dentro de casa (inclusive em contexto de violência doméstica). Precisa de bloqueio simples, opção de não salvar reflexões e conteúdo que não deixe rastros sensíveis na tela inicial.
6. **Frustração com Seeds**: "moeda" que só compra tema e avatar pode ser percebida como enganação por quem entende moeda como dinheiro. **[hipótese]** Para o público-alvo, o nome e a comunicação de Seeds precisam deixar explícito, desde o início, que não é dinheiro.

---

## 3. Riscos centrais

### 3.1 Proselitismo percebido e exclusão de não religiosos

A constituição é boa ("nenhuma exigência de adesão religiosa", "fé não comercializada", "não recompensar conversão/oração"). O problema não é a regra, é a **percepção**:

- O slogan, o manifesto e a raiz declarada ("a Palavra de Deus é a raiz") fazem do EVOLUM, para quem olha de fora, **um app cristão**. Isso é legítimo, mas é preciso assumir as consequências: pessoas sem religião, de religiões de matriz africana, e parte dos católicos não praticantes tenderão a não se sentir convidadas, apesar da "trilha secular".
- **[fato, verificar números]** O Censo 2022 mostrou crescimento dos evangélicos e dos sem religião e redução relativa dos católicos. Nas periferias urbanas, igrejas evangélicas são uma das redes mais capilares que existem. Isso é oportunidade de distribuição e risco de identidade ao mesmo tempo.
- **Contradição interna importante**: a Árvore da Vida cabalística e termos como Keter, Chesed e Sefirot tendem a gerar **rejeição em parte do meio evangélico** (onde Cabala costuma ser associada a esoterismo) e **desconforto em parte da comunidade judaica** (uso de símbolo religioso judaico, com adaptação pedagógica, por um projeto de inspiração cristã). **[hipótese]** O símbolo que deveria unir pode afastar justamente a rede de distribuição mais forte (igrejas evangélicas) sem ganhar a confiança de outros grupos. Recomendação: testar com pastores, lideranças leigas, rabinos e usuários sem religião **antes** de fixar a nomenclatura no produto. A árvore como metáfora (raiz, tronco, fruto, floresta) funciona sozinha; os nomes das Sefirot podem ficar em uma trilha opcional de estudo, e não na estrutura da interface.
- **Parcerias públicas**: **[fato]** O Estado brasileiro é laico; CRAS (SUAS) e escolas públicas não podem promover conteúdo confessional, e o ensino religioso na escola pública é de matrícula facultativa (Constituição, art. 210, §1º). Um app cuja raiz declarada é a Palavra de Deus **não entra em CRAS ou escola pública** do jeito que está. Para isso, seria preciso um "núcleo laico" claramente separado (finanças, leitura, matemática, cidadania, proteção contra golpes, saúde básica), com a trilha espiritual explicitamente opcional e fora do pacote institucional. Isso não é traição à missão: é decidir **onde** a fé aparece.

### 3.2 Paternalismo

- O projeto foi concebido sem ninguém do público-alvo na sala. O manifesto fala **sobre** os pobres ("não queremos que a pobreza determine..."), não **com** eles.
- O currículo de 12 dimensões, 5 estágios e 8 escolas define, de cima, o que uma pessoa pobre precisa aprender para "transformar a vida". Paulo Freire, citado no histórico, é justamente a crítica mais forte a isso: educação popular parte dos temas que a comunidade nomeia (temas geradores), não de um currículo pronto.
- Recomendação: codesenho obrigatório antes do MVP (ver seção 6, fase 0), com remuneração dos participantes pelo tempo.

### 3.3 Outros riscos

- **Saúde e nutrição**: conselhos de alimentação, sono e exercício para população com doenças crônicas não diagnosticadas (hipertensão, diabetes) exigem revisão profissional e linguagem cuidadosa; o histórico já reconhece. **[hipótese]** O valor social maior aqui é **orientar a usar o SUS** (UBS, agentes comunitários, Farmácia Popular), e não substituir orientação.
- **Benefícios reais com Seeds**: **[verificar com jurídico]** distribuição de prêmios por patrocinadores condicionada a desempenho pode se enquadrar em regras de promoção comercial/distribuição gratuita de prêmios (Lei 5.768/1971 e regulamentação), além de riscos de fraude e "farming". Tratar como fase futura, com revisão jurídica, como já previsto.
- **Dados sensíveis**: **[fato]** a LGPD classifica convicção religiosa e dados de saúde como sensíveis (art. 11). O prompt já evita coletá-los no MVP; manter assim, inclusive em reflexões livres.
- **Menores**: expansão para menores (prevista para depois) exige consentimento parental (LGPD art. 14), ECA e outro desenho. Não antecipar.
- **Sustentabilidade**: "gratuito para sempre" depende de doadores. Se o financiamento for majoritariamente de igrejas ou de um doador principal, a governança e o conteúdo ficam reféns desse financiador. Recomendo regra explícita de diversificação e de independência editorial.

---

## 4. Potencial transformador real (onde eu apostaria)

Sendo honesto: "transformar o mundo" e "renovar a mente" não são mensuráveis e não devem guiar o MVP. Onde vejo **potencial transformador plausível e verificável** para o público de baixa renda:

1. **Educação financeira prática e proteção contra golpes** — dívida, juros de cartão e cheque especial, renegociação, orçamento doméstico, golpe do Pix, falso empréstimo, falso emprego. **[fato, verificar números]** O número de brasileiros inadimplentes medido por birôs de crédito (Serasa) está na casa de dezenas de milhões de pessoas. É dor reconhecida, tem resultado observável (renegociou? evitou golpe?) e interessa a patrocinadores sem conflito religioso.
2. **Matemática do cotidiano e leitura funcional** — porcentagem, juros, interpretação de contratos, boletos, receitas médicas, editais de emprego. Aproveita o DNA original (cálculo mental) **aplicado a problemas reais**, não como treino cognitivo abstrato.
3. **Acesso a direitos e serviços** — CadÚnico, benefícios, SUS, Defensoria, direitos trabalhistas básicos. Alto valor, baixo custo de produção, mas exige atualização constante.
4. **Vínculo e pertencimento** — **[hipótese]** o maior efeito transformador pode não vir do app, mas de **grupos presenciais** que usam o app como roteiro (igreja, ONG, associação de moradores). Mudança de comportamento em adultos tende a ser mais sustentada com apoio de pares. Isso é coerente com o próprio estágio "multiplicar" do projeto.

A dimensão espiritual tem valor para quem a escolhe — sentido, esperança, comunidade — e não deve ser medida nem cobrada. Mas ela **não deve ser o produto de entrada** se a meta é alcançar quem não frequenta igreja.

---

## 5. Teoria da mudança (proposta inicial, para validar)

```
INSUMOS        Conteúdo revisado (finanças, matemática do dia a dia, leitura, direitos,
               trilha espiritual opcional) + app leve/offline + parceiros locais + facilitadores
ATIVIDADES     Microlições de 5 min com áudio; missões práticas (fazer orçamento, checar juros,
               identificar golpe); encontros semanais opcionais em grupo (círculos)
PRODUTOS       Pessoas cadastradas por perfil; lições concluídas; missões declaradas;
               participação em grupos
RESULTADOS     Conhecimento: ganho em teste de conhecimento financeiro e numeramento
CURTO PRAZO    Atitude: autoeficácia; intenção de agir
RESULTADOS     Comportamento: orçamento mantido; dívida renegociada; golpe evitado;
MÉDIO PRAZO    uso de serviço público; ajuda a outra pessoa (multiplicar)
IMPACTO        Menor endividamento de alto custo; maior bem-estar; maior autonomia percebida
LONGO PRAZO    (ambição, não promessa: atribuição causal difícil)
```

**Premissas críticas a testar** (se alguma falhar, a cadeia quebra):
- P1: o público-alvo instala e volta ao app (ou usa via WhatsApp) após a primeira semana.
- P2: conteúdo curto melhora conhecimento mensurável.
- P3: conhecimento vira ação fora da tela — essa é a premissa mais fraca em educação financeira; a literatura em geral mostra efeitos de comportamento menores que os de conhecimento.
- P4: a inspiração religiosa não reduz adesão de não religiosos abaixo de um patamar aceitável.

---

## 6. Como medir impacto: desenho de piloto

### Fase 0 — Escuta e codesenho (6 a 8 semanas) [antes de escrever código de produto]

- 2 a 3 territórios contrastantes (ex.: periferia metropolitana; cidade média; área com forte presença evangélica e outra com baixa).
- 20 a 30 entrevistas em profundidade + 3 a 4 grupos focais, incluindo pessoas **sem religião** e de religiões de matriz africana.
- Perguntas-chave: o que você quer aprender que mudaria sua semana? Quanto de internet você tem? Quando teria 5 minutos? O que você acha deste nome, deste símbolo, desta "moeda"? Isso parece golpe? Parece igreja?
- Teste de protótipo em papel ou Figma com celular de entrada.
- Remunerar os participantes pelo tempo.

### Fase 1 — Piloto de usabilidade (4 semanas, n ≈ 60–100) [hipótese de tamanho]

- Objetivo: verificar P1 (uso e retorno) e encontrar barreiras. Sem pretensão causal.
- Métricas: % que conclui onboarding; retorno em D1, D7 e D28; lições por semana; consumo de dados por sessão; tempo até a primeira missão concluída; motivos de abandono (ligação ou áudio de 5 minutos com quem saiu).

### Fase 2 — Piloto avaliativo com grupo de comparação (8 a 12 semanas)

- **Desenho recomendado: lista de espera randomizada** (quem entra depois recebe o mesmo programa). É ético (ninguém é privado definitivamente), simples e aceito por parceiros.
- Três braços **[hipótese]**: (A) app sozinho; (B) app + círculo presencial semanal com facilitador; (C) lista de espera. O contraste A × B responde a uma pergunta estratégica: o valor está no app ou na mediação humana?
- Randomização individual ou por grupo (igreja/ONG/turma). Se por grupo, a amostra efetiva cai muito — **cálculo de poder estatístico é obrigatório** antes de recrutar. Ordem de grandeza **[hipótese]**: algumas centenas de pessoas por braço para detectar efeitos pequenos a moderados com randomização individual.
- **Pré-registrar** hipóteses e indicadores primários antes de começar.
- Avaliação feita, de preferência, por parceiro independente (universidade ou núcleo de avaliação), não pela própria equipe.

### Indicadores

| Nível | Indicador | Instrumento |
|---|---|---|
| Alcance | Perfil de quem entra **e de quem fica**: renda, escolaridade, raça/cor, gênero, idade, território, religião (opcional, anônimo, só na pesquisa, fora do app) | Questionário de linha de base |
| Equidade | Razão de retenção D28 entre usuários de baixa e de maior escolaridade | Dados de uso + linha de base |
| Uso | Retorno em D7/D28; semanas ativas em 12 | Telemetria mínima (respeitando LGPD) |
| Conhecimento | Ganho pré/pós em educação financeira e numeramento | Itens adaptados de instrumentos reconhecidos (ex.: questões de letramento financeiro da OCDE/INFE) **[verificar adaptação e validação para o PT-BR]** |
| Autoeficácia | Escala curta de autoeficácia | Escala de Autoeficácia Geral **[verificar versão validada no Brasil]** |
| Bem-estar | Índice curto de bem-estar | WHO-5 **[verificar validação PT-BR]** |
| Comportamento | Fez orçamento? Renegociou dívida? Evitou ou reconheceu golpe? Procurou serviço público? Ensinou alguém? | Autorrelato + verificação amostral (ex.: comprovante de renegociação, quando a pessoa quiser mostrar) |
| Efeitos indesejados | Sentiu culpa ou cobrança? Sentiu pressão religiosa? Gastou dados demais? | Perguntas abertas + escala curta |

**Cuidados metodológicos**:
- Viés de desejabilidade social: em grupos ligados a igreja, as pessoas tendem a relatar o que acham que o facilitador quer ouvir. Coleta por pessoa de fora, anônima.
- Não usar XP, Seeds ou "tamanho da árvore" como indicador de impacto. São métricas de uso.
- Não usar "tempo de tela" como objetivo (o próprio histórico já diz isso; manter).
- Medir atrito (abandono) com a mesma seriedade que sucesso.

---

## 7. Parcerias: mapa de oportunidades e riscos

| Parceiro | O que traz | Risco / condição |
|---|---|---|
| **Igrejas evangélicas e católicas (paróquias, pastorais)** | Capilaridade nas periferias, confiança, espaço físico, voluntários, grupos já formados | Captura confessional; o app vira "da igreja X"; afasta não membros. Condição: o mesmo conteúdo para todos, sem exigir filiação, sem lista de membros como pré-requisito. Diversidade de denominações. |
| **ONGs e coletivos de periferia** | Conhecimento do território, legitimidade, público não religioso | Podem rejeitar o enquadramento religioso. Oferecer o núcleo laico. Contratar como parceiros (pagos), não como "canais de distribuição". |
| **Escolas públicas / EJA** | Público grande, especialmente EJA (adultos que voltam a estudar) | Laicidade: só o núcleo laico; alinhamento com BNCC e com a secretaria; não sobrecarregar professores. |
| **CRAS / SUAS** | Acesso direto a famílias em vulnerabilidade, inclusive inscritas no CadÚnico | Laicidade obrigatória; acordo formal com a prefeitura; nunca condicionar benefício público ao uso do app; nunca compartilhar dados de usuários com o órgão sem base legal. Parcerias com OSC seguem o MROSC (Lei 13.019/2014) **[verificar enquadramento]**. |
| **Agentes comunitários de saúde (UBS)** | Presença domiciliar, confiança | Conteúdo de saúde precisa de aval técnico; respeitar as atribuições do SUS. |
| **Empresas / patrocinadores** | Financiamento, benefícios reais, empregabilidade | Conflito de interesse (ex.: banco ou financeira patrocinando educação financeira; empresa de alimentos patrocinando nutrição). Regra: patrocinador não influencia conteúdo. Bancos e fintechs exigem cuidado redobrado. |
| **Universidades** | Avaliação independente, validação pedagógica, comitê de ética | Prazo acadêmico mais lento; vale como avaliador externo do piloto. |
| **Associações de moradores, bibliotecas comunitárias, cursinhos populares** | Educação popular, espaço, tradição freireana | Ótimo encaixe para o braço "app + círculo". |

---

## 8. Recomendações objetivas

1. **Reescrever o público-alvo do MVP** a partir de uma persona real (ex.: "adulto de 20 a 45 anos, renda até 2 salários mínimos, ensino médio incompleto ou completo, celular Android de entrada, pré-pago") e testar cada decisão contra ela. Deixar a jornada de 90 dias do fundador como uma trilha avançada, não como a espinha dorsal.
2. **Primeira trilha = finanças do dia a dia + proteção contra golpes**, com matemática aplicada. Não lógica abstrata nem cálculo mental puro.
3. **Áudio em todas as lições**, frases curtas, nível de leitura testado com usuários reais; modo "economia de dados" por padrão; offline de verdade.
4. **Avaliar um canal via WhatsApp** (lição do dia por áudio/texto + link para o app) como porta de entrada, já que é onde o público está e, frequentemente, onde os dados não acabam. **[verificar custos da API oficial do WhatsApp Business.]**
5. **Separar formalmente o "núcleo laico" da "trilha de fé"**: mesma plataforma, mas o núcleo pode ser oferecido a escolas, CRAS e ONGs sem conteúdo confessional. Comunicar com transparência que o projeto tem inspiração cristã, sem que isso seja condição de acesso nem de parceria.
6. **Revisar o uso da nomenclatura cabalística** com lideranças evangélicas e judaicas antes de fixá-la na interface.
7. **Benefícios reais: priorizar critérios de necessidade, não de desempenho**, ou combinar (ex.: participação mínima + critério social), para não reproduzir desigualdade.
8. **Fazer a Fase 0 (escuta e codesenho) antes de construir o MVP completo**, ou em paralelo à fundação técnica — o custo de construir para o público errado é maior que o de atrasar algumas semanas.
9. **Contratar avaliação independente** e pré-registrar o piloto; publicar resultados, inclusive negativos.
10. **Governança**: conselho consultivo com pessoas do público-alvo, educador popular, especialista em avaliação, e representantes religiosos diversos e não religiosos.

---

## 9. Contradições a resolver (para o arquiteto e o guru)

| Declaração do projeto | Tensão |
|---|---|
| "Para pessoas sem recursos" | Programa original é a rotina de um adulto escolarizado (30 min de treino cognitivo diário, blocos de foco de até 60 min). |
| "Liberdade de consciência" / trilha secular | Raiz declarada é a Palavra de Deus e o símbolo central é judaico-cabalístico: percepção de app religioso é inevitável. |
| "Duolingo para a vida" | O engajamento do Duolingo depende em boa parte de streak e aversão à perda, que a constituição proíbe. Sem isso, a retenção será menor; precisa de outro motor (vínculo social, utilidade imediata). |
| "Gratuito e sustentável" | Infraestrutura, conteúdo revisado por especialistas e facilitadores custam caro; o simulador citado (R$60 mil/mês em benefícios) explicitamente não inclui despesas operacionais. |
| "Transformar o mundo" | Os indicadores realistas medem conhecimento e alguns comportamentos individuais; atribuir mudanças sociais ao app exige anos e avaliação rigorosa. |
| 12 dimensões, 8 escolas, 90 dias | Para o público-alvo, escopo amplo dilui qualidade. Profundidade em 1–2 dores vale mais que amplitude. |
| "Não queremos formar dependentes de uma plataforma" | Gamificação, moeda e loja são mecanismos de retenção. Definir critério de "alta": a pessoa que conclui e segue sem o app é sucesso, não churn. |

---

## 10. Conclusão

O EVOLUM pode ter impacto social real, mas **não do jeito que está desenhado hoje**. O núcleo de valor para quem tem pouco não é "desenvolvimento humano integral" em 12 dimensões; é **ajuda prática, curta, acessível e confiável** para problemas que a pessoa já sente (dinheiro, golpes, leitura e contas do dia a dia, acesso a direitos), entregue por canais e pessoas em quem ela confia, com a fé oferecida como convite e não como moldura obrigatória. A prova de impacto vem de um piloto com grupo de comparação e avaliação independente, não do crescimento da árvore nem do saldo de Seeds.
