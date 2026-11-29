# Parecer (a) — Produto e estratégia do app EVOLUM

> Papel: analista de produto / estrategista de apps.
> Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e trechos relevantes de `TodaAConversa.txt` (origem da ideia, "isso pode virar um aplicativo?", público sem dinheiro, "Duolingo para a vida", Seeds/loja, concorrentes, métricas, essência espiritual).
> Convenção: **[H]** = hipótese a validar; **[V]** = dado citado na conversa ou de memória que precisa ser verificado na fonte antes de uso público.

---

## 0. Resumo executivo (o que eu diria ao fundador em 1 minuto)

1. A missão está clara e é forte: **a Palavra de Deus é a raiz, a educação é o instrumento, a transformação fora da tela é o objetivo.** O problema é que o produto descrito hoje tenta ser 12 dimensões, 8 escolas, Bíblia + Torá + Cabala + filosofia + saúde + finanças + cidadania, com moeda, loja, árvore, floresta e mentor IA. Isso não é um MVP; é um roadmap de 5 anos.
2. A ideia nasceu do plano pessoal de 90 dias de um profissional com rotina pesada. **O público declarado (pessoas sem recursos) nunca foi entrevistado.** Login, tipo de celular, pacote de dados, nível de leitura, canal (WhatsApp) e quem distribui o app não aparecem em nenhum documento. Esse é o maior buraco.
3. O diferencial real não é gamificação (Duolingo, Habitica, OPTMZ já fazem). É a combinação **gratuita + competências práticas de sobrevivência (dinheiro, golpes, leitura, emoções) + fé cristã transparente + distribuição comunitária (igrejas, ONGs)**. O produto deve ser desenhado em torno disso.
4. Recomendo um MVP-cunha: **uma única trilha de 21 dias, "Renovar a Mente"**, com 3 eixos (dinheiro e proteção; mente e leitura; emoções e caráter), reflexão bíblica opcional, áudio em toda lição e **uma missão real por dia**. Saúde/nutrição/exercício, Cabala, IA, loja ampla e Floresta ficam fora.
5. Há uma decisão estratégica que ninguém tomou e que muda funding, distribuição e conteúdo: **o Evolum é um projeto cristão aberto a todos, ou um projeto neutro com conteúdo cristão opcional?** Os documentos tentam ser os dois. Recomendo assumir a primeira opção.

---

## 1. Problema

### 1.1 O que o problema é (formulado para teste)

Adultos brasileiros de baixa renda saíram da escola (ou não a concluíram) sem um conjunto de competências básicas para a vida: ler e interpretar bem, fazer contas do dia a dia, organizar dinheiro e dívidas, reconhecer golpes, lidar com ansiedade/raiva/conflitos e sustentar pequenos hábitos. O conhecimento existe e boa parte é gratuita (Banco Central, Ministério da Saúde, YouTube, igrejas), mas está **disperso, em linguagem difícil, sem sequência, sem prática e sem acompanhamento**. O resultado é repetição dos mesmos ciclos (endividamento, decisões impulsivas, conflito familiar) — o "correr atrás do próprio rabo" que o fundador descreve.

### 1.2 O que ainda é premissa fraca

| Premissa implícita nos documentos | Por que é fraca | Como testar |
|---|---|---|
| "Pessoas sem recursos querem um app de desenvolvimento integral." | Quem tem pouco tempo e dinheiro busca resolver dores concretas (dívida, emprego, filho na escola), não "desenvolvimento integral". | 15–20 entrevistas + teste de 3 promessas de landing/mensagem de WhatsApp (ex.: "saia do vermelho", "pense melhor", "renove sua mente"). |
| "Gamificação estilo Duolingo engaja esse público." | Duolingo é otimizado para quem já tem motivação e tempo de tela; o público-alvo tem dados móveis limitados e celular cheio. | Medir ativação e D7 no piloto com e sem lembrete por WhatsApp. |
| "Seeds para gastar na loja motivam." | Itens cosméticos (temas, avatar) têm baixo valor para quem tem carência material; e Seeds com valor real exigem orçamento que não existe. | Pergunta direta em entrevista + teste A/B no piloto (com e sem loja). |
| "O mesmo app serve o jovem de 18, a mãe de 35, o profissional de 41 e o idoso de 65." | Sem foco de persona, o conteúdo fica genérico para todos. A persona de 41 anos é o próprio fundador, não o público-alvo. | Escolher 1 persona primária para o MVP. |
| "Conteúdo de 7 dias valida o produto." | 7 dias mede curiosidade, não transformação nem retenção. | Construir a fatia técnica com 7 dias, mas pilotar com 21. |

---

## 2. Público-alvo e personas

**Recorte do MVP:** adultos (18+), renda familiar baixa (classe C2/D/E) [H], usuários de Android de entrada, alcançados via comunidade (igreja/ONG), alfabetizados mas com leitura limitada. Menores ficam fora (consentimento parental, LGPD, conteúdo).

Contexto que o produto precisa respeitar (todos marcados para verificação):
- Parte relevante dos adultos brasileiros tem alfabetismo funcional limitado; o INAF historicamente indica algo na faixa de 3 em cada 10 [V — confirmar edição mais recente]. Consequência: **áudio em toda lição, frases curtas, ícones, nada de parágrafos longos.**
- Uso de internet é majoritariamente pelo celular, com plano pré-pago/controle e franquia pequena; WhatsApp é o canal dominante e em muitos planos não consome franquia [V — prática comercial comum, verificar com operadoras atuais].
- Celular compartilhado na família, aparelho com pouco espaço e troca/roubo frequente de aparelho [H]. Consequência: login recuperável sem e-mail, sem perder progresso.
- Evangélicos são uma fatia grande e crescente da população de baixa renda; o Censo 2022 trouxe dados de religião [V — verificar números no IBGE]. Igrejas são a rede comunitária mais capilar das periferias [H forte].

### Personas (arquétipos hipotéticos — validar em campo)

**P1 — Jéssica, 31 anos, mãe solo, Zona Leste de São Paulo (persona primária)**
Operadora de caixa; 1h10 de ônibus por trajeto; dois filhos. Android de entrada com memória cheia, plano controle. Evangélica, frequenta célula na quarta. Nome negativado, usa cartão para fechar o mês. Ansiosa, dorme mal.
- *Quer:* sair do vermelho, ter paz, ajudar os filhos na escola.
- *Pode dar:* 10 minutos no ônibus, com fone, às vezes sem sinal.
- *Barreiras:* vergonha da situação financeira, pouco espaço no celular, desconfiança de "app que pede dados".
- *Sucesso para ela:* montou um orçamento de verdade, negociou uma dívida, ensinou algo ao filho.

**P2 — Carlos, 20 anos, entregador de app, periferia do Recife**
Terminou o ensino médio com dificuldade em matemática e interpretação. Quer um emprego com carteira ou curso técnico. Passa o dia no celular, mas fragmentado.
- *Quer:* passar em processo seletivo, "ficar mais esperto", ganhar mais.
- *Barreiras:* acha estudo chato, desiste rápido, compara-se com outros.
- *Sucesso:* melhorou em leitura/raciocínio, fez a primeira planilha de ganhos e gastos, resolveu problemas novos sem ajuda.

**P3 — Dona Lúcia, 62 anos, aposentada do INSS, interior de Minas**
Baixa escolaridade, católica, usa WhatsApp por áudio. Alvo frequente de golpe (falso parente, consignado, Pix).
- *Quer:* não ser enganada, manter a cabeça ativa, ler a Bíblia com mais entendimento.
- *Barreiras:* lê devagar, tem medo de "apertar errado".
- *Sucesso:* identificou e recusou um golpe; faz 1 desafio de memória por dia.

**P4 — Pastor Antônio / coordenadora de ONG (persona de distribuição, B2B2C)**
Lidera um grupo de 30–200 pessoas. Quer um material sério, gratuito, que não contradiga a fé da comunidade e que ele consiga acompanhar.
- *Quer:* um "curso" para o grupo/célula, com evidência simples de que as pessoas avançaram.
- *Barreiras:* desconfiança de conteúdo "esotérico" (Cabala é um risco concreto aqui), falta de tempo, baixa familiaridade com tecnologia.
- *Sucesso:* turma concluiu a trilha; testemunhos reais; ele pede a próxima trilha.

**Fora do recorte do MVP:** o profissional de 41 anos com formação superior (é o fundador; bom piloto interno, mau alvo), crianças e adolescentes.

> Observação crítica: a P4 é provavelmente **o canal de aquisição mais barato e o que mais determina o sucesso**. Nenhum documento a menciona. Recomendo tratá-la como cliente de primeira classe (modo turma/facilitador como *Should* do MVP).

---

## 3. Proposta de valor

**Para quem a escola falhou e o dinheiro não sobra, o Evolum é uma escola da vida no celular, gratuita, que em 10 minutos por dia ensina a pensar melhor, cuidar do dinheiro, se proteger e lidar com as emoções — com raiz na Palavra de Deus e uma missão prática para aplicar no mesmo dia.**

Valor por persona:
- Jéssica: "Em 21 dias você monta seu orçamento, entende sua dívida e encontra mais paz — no ônibus, ouvindo."
- Carlos: "Treine a cabeça como quem treina o corpo: leitura, lógica e contas que caem em prova e na vida."
- Dona Lúcia: "Aprenda a reconhecer golpes e mantenha a mente ativa, com áudio e sem pressa."
- Pastor/ONG: "Um curso gratuito e sério para a sua turma, que você acompanha e que respeita a fé."

**Princípio de produto que diferencia:** o app só "conta" a lição como transformadora quando ela vira **ação fora da tela** (missão). XP mede estudo; a Árvore mostra missões cumpridas.

---

## 4. Diferenciação frente aos concorrentes

Os nomes vêm da conversa de origem; posicionamentos e números citados lá (ex.: 1,6 mi visitantes do Meu Bolso em Dia; 800 mil jogadores e US$ 1,8 mi do Freerice) foram gerados no chat e estão **[V]**. A afirmação "não há concorrente que reúna tudo" não foi demonstrada.

| Concorrente | O que faz bem | Onde não atende a P1/P2/P3 | Como o Evolum se posiciona |
|---|---|---|---|
| **Duolingo** | Loop diário, microlições, retenção | Ensina idiomas; streak punitivo; freemium | Mesmo ritmo, outro conteúdo (vida prática); sem punição por ausência |
| **Khan Academy** | Gratuito, sério, currículo escolar | Linguagem escolar; não trata dinheiro, emoções, fé; pouco loop de hábito | Competências de vida adulta, linguagem simples, áudio |
| **Fabulous / Finch / Headspace** | Hábitos e bem-estar com ótimo design | Pago/freemium, foco classe média, inglês na origem | Gratuito, contexto brasileiro de baixa renda |
| **OPTMZ / Habitica / Skillion** | Gamificação da vida, XP, atributos | Rastreiam hábitos, não ensinam; sem missão social | Ensino estruturado + missão real |
| **Brilliant / Elevate / Lumosity** | Exercícios cognitivos de qualidade | Pago; promessas de "treino cerebral" questionáveis | Raciocínio aplicado a problemas reais; nenhuma promessa de aumento de inteligência |
| **Meu Bolso em Dia, Aprender Valor (Banco Central), Fundação Bradesco** | Educação financeira gratuita e confiável | Plataformas de curso, pouco hábito diário, sem dimensão emocional/espiritual | **Parceiro, não inimigo**: reaproveitar/referenciar conteúdo licenciável e apontar para eles |
| **YouVersion e apps de Bíblia offline** (ausentes da conversa) | Dominam o "tempo devocional" diário, gratuitos, enormes | Não conectam a Palavra a competências práticas | Concorrente direto pelo slot de 10 min/dia do público cristão. Diferencial: "da Palavra para a prática" |
| **Igreja / célula / EBD (presencial)** | Confiança, comunidade, frequência | Pouco material estruturado de vida prática | **Canal de distribuição**, não concorrente |

**Fosso defensável (realista):** não é software (copiável) nem gamificação (commodity). É (1) **metodologia + conteúdo revisado** para esse público, (2) **rede de parceiros comunitários** que distribuem e facilitam, (3) **confiança** construída por gratuidade real e ausência de venda de dados. Os três levam anos e são onde o investimento deve ir.

---

## 5. Escopo do MVP

### 5.1 O que entra

**Uma trilha, 21 dias, "Renovar a Mente"** (o MVP técnico pode nascer com 7 dias publicados, mas o piloto precisa dos 21). Cada dia, 8–12 minutos:
1. **Abertura (1 min, opcional e separada):** um versículo + reflexão curta, rotulada como "Reflexão bíblica". Pulável sem consequência e sem recompensa.
2. **Microlição (3–5 min):** um conceito de um dos 3 eixos, com áudio.
3. **Exercício (3–4 min):** 3–5 questões com feedback explicativo; 1 questão de revisão espaçada de dias anteriores.
4. **Missão do dia (fora da tela):** uma ação concreta e pequena ("anote tudo o que gastar hoje", "pergunte ao banco o CET da sua dívida", "fique 5 minutos sem responder no calor da raiva"). Confirmação por auto-relato, com reflexão opcional de 1 linha.

Eixos da trilha 1 (máximo 3):
- **Dinheiro e proteção:** orçamento, juros e CET, dívida e renegociação, golpes de Pix/WhatsApp.
- **Mente e leitura:** interpretação de texto curto, cálculo mental aplicado (troco, porcentagem, parcela), lógica simples.
- **Emoções e caráter:** pausa antes de reagir, perdão, autodomínio, gratidão, constância.

Por que esses: dores agudas e frequentes nas personas, resultado mensurável (pré/pós-teste), baixo risco regulatório e de dano, e boa ponte natural com textos bíblicos já listados no histórico (Pv 4:7, Pv 16:32, Tg 1:19, Tg 1:22, Ef 4:32, Mt 6:25–34, Fp 4:8).

**Diagnóstico inicial:** 5–8 perguntas de objetivo e contexto (não clínicas) + mini pré-teste de 6–8 questões dos 3 eixos. O mesmo teste ao final dá o ganho de aprendizagem.

### 5.2 O que corta (e por quê)

| Corta do MVP | Motivo |
|---|---|
| Saúde, nutrição, exercício prescritivo | Risco de dano e responsabilidade; exige revisão profissional. Entra na trilha 2, partindo de fontes públicas reconhecidas (ex.: Guia Alimentar para a População Brasileira e Guia de Atividade Física, ambos do Ministério da Saúde [V — confirmar edições]) e revisão de médico/nutricionista/educador físico. |
| Cabala, Torá, Sefirot na interface | Risco de rejeição pelo público evangélico/católico e de apropriação indevida do ponto de vista judaico. A Árvore da Vida é bíblica em si (Gn 2:9; Pv 3:18; Ap 22:2): use essa base no produto e deixe as correspondências sefiróticas como estudo interno. |
| Mentor IA | Custo variável, risco de alucinação em tema sensível, não é necessário para validar o loop. |
| Jornada de 90 dias e 12 dimensões | Diluição. Visão, não MVP. |
| Loja ampla, certificados, mentoria extra, biblioteca | Itens sem orçamento ou sem conteúdo pronto. |
| Floresta / doações via Seeds / benefícios reais | Exige dinheiro garantido, regras e revisão jurídica. |
| Comunidade, chat, ranking | Moderação cara, risco de exposição e humilhação. |
| Menores de idade, app nativo, i18n além de pt-BR | Fora do recorte. |
| Personalização adaptativa de trilha | Com uma trilha, personalizar é prematuro (contradiz `arquitetura.md`, que fala em "trilha personalizada"). |

---

## 6. Funcionalidades priorizadas (MoSCoW)

### Must have (sem isso o piloto não valida nada)
1. **Entrada sem atrito e recuperável:** começar sem cadastro e salvar progresso depois com login Google ou link mágico; avaliar código por WhatsApp/SMS (custo por mensagem [V]). E-mail como único caminho é ruim para P1/P3 [H].
2. **Trilha de 21 dias** com microlição, exercícios, correção no servidor, feedback explicativo e revisão espaçada simples.
3. **Áudio em todas as lições** e modo de texto grande; funcionar em Android de entrada e 3G/4G fraco (meta de peso de página definida pela arquitetura).
4. **Missão diária com auto-relato** e reflexão opcional.
5. **Pré e pós-teste** da trilha (métrica central de aprendizagem).
6. **Progresso visível:** dia atual, Árvore simples crescendo com missões cumpridas, XP.
7. **Reflexão bíblica opcional**, rotulada e separada de ciência; sem recompensa por consumi-la.
8. **Lembrete diário opt-in** (push do PWA no Android; WhatsApp como evolução) com horário escolhido pelo usuário.
9. **Admin editorial** com rascunho → revisão → publicação e registro de fonte e revisor.
10. **LGPD básica:** termo claro, exclusão de conta, nenhuma coleta de saúde ou crença; preferência por conteúdo espiritual tratada com cuidado (pode revelar convicção religiosa, que é dado sensível pela LGPD; consentimento explícito ou não persistir).
11. **Instrumentação de eventos** para as métricas da seção 7.

### Should have (piloto melhor, mas dá para começar sem)
12. **Modo turma/facilitador:** código de turma para igreja/ONG; o facilitador vê progresso agregado (não individual sem consentimento).
13. **Seeds com ledger** (ganho por lição/missão, limite diário anti-farming) e **loja mínima** com 2–3 itens digitais (tema, moldura da árvore). Serve para testar se a moeda motiva; não prometer nada físico.
14. **Cache offline** das lições já baixadas, com sincronização idempotente das respostas.
15. **Compartilhar no WhatsApp** a missão cumprida ou um card da lição (canal de crescimento orgânico).
16. **Retomada gentil:** voltar depois de dias parado sem perder nada e sem mensagem de culpa.

### Could have
17. Conquistas por marcos de missão. 18. Avatar e temas extras. 19. Trilha 2 (Corpo acessível) já em rascunho. 20. Painel do facilitador com relatório exportável. 21. Versão em áudio da lição para enviar como áudio no WhatsApp.

### Won't have (agora)
Mentor IA; Cabala/Sefirot na UI; 90 dias e 12 dimensões; Floresta e benefícios reais; comunidade/ranking; menores; app nativo; blockchain; monetização com anúncio.

---

## 7. Métricas de sucesso

A conversa definiu bem a filosofia ("medir quanto a pessoa evolui fora do app, não quanto tempo fica nele"). Faltam definições operacionais. Proposta:

**North Star:** *Aprendizes praticantes semanais* — pessoas que, na semana, concluíram ao menos 3 lições **e** ao menos 1 missão real.

| Camada | Métrica | Definição | Meta do piloto [H — calibrar] |
|---|---|---|---|
| Ativação | 1ª lição concluída | % de quem abre o app e conclui a lição 1 na mesma sessão | ≥ 60% |
| Hábito | Retenção D7 / D21 | % ativos no dia 7 e 21 entre os que concluíram a lição 1 | D7 ≥ 35%; D21 ≥ 20% |
| Conclusão | Trilha concluída | % que chega ao dia 21 (dias praticados, não corridos) | ≥ 20% solo; ≥ 40% em turma |
| Aprendizagem | Ganho pré/pós | Diferença média de acertos no mesmo teste | +20 p.p. |
| Retenção do saber | Revisão D+7 | % de acerto em questões revisadas 7 dias depois | ≥ 70% |
| Aplicação | Missões cumpridas | Missões auto-relatadas / missões ofertadas | ≥ 50% entre ativos |
| Resultado de vida | Ações-chave | % que relata: fez orçamento; verificou CET/renegociou; recusou golpe | Medir linha de base |
| Agência | Autoeficácia percebida | Escala curta validada no início e fim (ex.: Escala de Autoeficácia Geral; confirmar validação em português [V]) | Medir linha de base |
| Canal | Turmas ativas | Turmas com ≥ 5 pessoas ativas na semana | 3–5 parceiros no piloto |
| Custo | Custo por aprendiz praticante/mês | Infra + conteúdo amortizado + operação | Medir |

**Guardrails (sinais de que o produto está virando o que não queremos):** tempo médio diário subindo acima de ~20 min sem ganho de aprendizagem; reclamações de culpa/pressão; usuários com contas múltiplas para farmar Seeds; queda de missões cumpridas enquanto lições sobem (estudar sem aplicar).

**Honestidade de claim:** auto-relato de missão não prova transformação. Comunicação pública deve falar em "aprendizagem medida" e "ações relatadas", nunca em "vidas transformadas comprovadamente", até haver avaliação externa.

---

## 8. Modelo de sustentabilidade

### 8.1 Onde está o custo de verdade
Infra para alguns milhares de usuários tende a ser baixa em Vercel/Neon [V — orçar planos atuais; não assumir plano gratuito em produção]. **O custo dominante é conteúdo:** escrever, gravar áudio e revisar (pedagogo, teólogo, profissional de finanças e, na trilha 2, saúde). Cada trilha de 21 dias revisada é um projeto editorial. Depois vem operação de parceiros (suporte a facilitadores).

### 8.2 Fontes de receita, em ordem de viabilidade [H]
1. **Doadores e mantenedores cristãos** (pessoas e empresas alinhadas à missão), incluindo o "adote um aprendiz" para usuários com renda ("sua contribuição mantém X pessoas estudando").
2. **Igrejas, denominações e ONGs** como parceiros institucionais: gratuito para o membro; contribuição voluntária ou licença institucional com painel de turma e trilhas customizadas.
3. **Empresas (RH/ESG)**: programa de educação financeira e emocional para colaboradores de base; a empresa paga e o conteúdo continua gratuito ao público.
4. **Patrocínio de trilha** no modelo Freerice (o patrocinador financia uma trilha ou um benefício real; sem anúncio invasivo).
5. **Editais e fundações** — com a ressalva da seção 9: financiadores laicos e editais públicos podem restringir conteúdo religioso [H — verificar caso a caso].

**Não fazer:** anúncios, venda de dados, venda de Seeds, paywall de conteúdo essencial.

**Estrutura jurídica:** decidir entre associação/instituto sem fins lucrativos (facilita doação e parceria com igrejas/ONGs) e empresa social com braço de licenciamento. Precisa de advogado; afeta conta para doações, emissão de recibos e editais.

**Sobre o exemplo do histórico** (10 mil ativos, 30% beneficiados, R$ 20/mês = R$ 60 mil/mês): isso significa R$ 720 mil/ano **só em benefícios**, sem operação. Não há funding identificado. Não deve aparecer em nenhuma promessa ao usuário.

---

## 9. Riscos de produto (e mitigação)

| # | Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|---|
| 1 | **Escopo explode** (12 dimensões, 3 tradições, saúde, IA) e nada fica bom | Alta | Alto | Uma trilha, 3 eixos, critério de "não entra" escrito e respeitado |
| 2 | **Construir para o fundador, não para o público** (origem no plano pessoal de 90 dias) | Alta | Alto | 15–20 entrevistas antes de produzir conteúdo; piloto com pessoas reais de baixa renda |
| 3 | **Distribuição**: app gratuito sem verba de marketing não chega a quem precisa | Alta | Alto | Canal comunitário (igrejas/ONGs) + compartilhamento no WhatsApp; persona P4 no design |
| 4 | **Ambiguidade de identidade religiosa**: "inspirado na Palavra de Deus" + "liberdade de consciência" + Cabala. Evangélicos podem rejeitar a Cabala como esotérica; judeus podem ver apropriação; financiadores laicos podem recusar conteúdo de fé | Média-alta | Alto | Decidir: identidade cristã transparente e acesso aberto. Árvore da Vida fundamentada na Bíblia; Cabala fora da UI; conteúdo de fé sempre rotulado e opcional |
| 5 | **Seeds sem valor real frustram; com valor real atraem fraude e custo** | Média | Médio | MVP com loja mínima cosmética e teste A/B; benefício real só com orçamento, limites e antifraude. Atenção ao efeito de recompensas extrínsecas sobre a motivação intrínseca (Deci & Ryan) |
| 6 | **Barreiras técnicas do público**: celular cheio, dados limitados, aparelho compartilhado ou roubado, baixa leitura | Alta | Alto | PWA leve, áudio, sem cadastro inicial, login recuperável, teste em aparelho de entrada real |
| 7 | **Gargalo editorial**: conteúdo raso ou com erro (teológico, financeiro) mina a confiança | Alta | Alto | Fluxo de revisão obrigatório; menos lições, melhores; nenhuma geração em massa por IA |
| 8 | **Claims excessivos** ("transformação", "inteligência", "cura") | Média | Alto (reputação/legal) | Linguagem de comunicação revisada; métricas honestas; nada de saúde no MVP |
| 9 | **Capacidade do fundador**: a conversa relata jornada de trabalho longa | Alta | Alto | Escopo enxuto; buscar cofundador de conteúdo/comunidade; parcerias para revisão |
| 10 | **Retenção baixa típica de apps educativos gratuitos** | Alta | Médio | Turma/facilitador, lembretes no horário do usuário, missões curtas, retomada sem culpa |
| 11 | **Marca/nome não validados** (INPI, domínios, lojas) | Média | Médio | Busca no INPI e domínio antes de qualquer material público |
| 12 | **LGPD em dados sensíveis** (crença, saúde, emoções relatadas) | Média | Alto | Não coletar no MVP; reflexões de missão privadas, opcionais e excluíveis |

**Contradições internas nos documentos a resolver:**
- `arquitetura.md` torna obrigatórios Zustand, TanStack Query e Vercel AI SDK e fala em "trilha personalizada"; o prompt mestre diz "somente quando necessário" e uma trilha só. Prevalece o prompt mestre.
- Dois slogans em uso ("Uma revolução de dentro para fora" e "A escola da vida, para todos"). Sugestão: o primeiro como slogan e o segundo como posicionamento, como já está no histórico; padronizar.
- O MVP técnico (7 dias) e a jornada-visão (90 dias) precisam de um meio-termo de piloto (21 dias).

---

## 10. Próximos passos de produto (antes e durante o build)

1. **Semana 0–2, descoberta:** 15–20 entrevistas (P1, P2, P3) e 3–5 conversas com líderes (P4); teste de mensagem por WhatsApp com 3 promessas. Decidir a persona primária e a promessa.
2. **Decisão de identidade religiosa** (seção 9, risco 4), registrada por escrito.
3. **Roteiro da trilha 1** (21 dias × 4 blocos) com fontes, revisado por pedagogo, teólogo e profissional de finanças; gravar áudios.
4. **Build da fatia vertical** (prompt mestre) já com áudio, auto-relato de missão, pré/pós-teste e eventos.
5. **Piloto fechado:** 3–5 turmas parceiras, 100–300 pessoas [H], 21 dias, com painel das métricas da seção 7.
6. **Decisão go/no-go** com base em ativação, D21, ganho pré/pós e missões cumpridas, e não em downloads.

---

## 11. Proposta do app em uma página

> **EVOLUM — Renove sua mente. Transforme sua vida.**
> *A escola da vida, gratuita, no seu celular.*

**Para quem:** adultos brasileiros de baixa renda que a escola não preparou para a vida — começando pela mãe trabalhadora endividada e ansiosa (P1), alcançada pela própria igreja ou ONG (P4).

**Problema:** o que é preciso saber para viver melhor (dinheiro, golpes, leitura, contas, emoções, constância) existe, mas está espalhado, difícil e sem prática. As pessoas repetem os mesmos ciclos.

**Solução:** 10 minutos por dia, com áudio, num celular simples: uma reflexão bíblica opcional, uma microlição, exercícios com explicação e **uma missão real para fazer no mesmo dia**. A Árvore da Vida cresce com cada missão cumprida.

**Primeira trilha (MVP): "Renovar a Mente" — 21 dias, 3 eixos**
- Dinheiro e proteção (orçamento, juros, dívida, golpes)
- Mente e leitura (interpretação, contas do dia a dia, lógica)
- Emoções e caráter (pausa, perdão, autodomínio, constância)

**Como chega às pessoas:** por igrejas, células e ONGs (modo turma com facilitador) e por compartilhamento no WhatsApp. Sem anúncio pago no início.

**Por que é diferente:** Duolingo ensina idioma; Khan ensina escola; YouVersion ensina a ler a Bíblia; apps de hábito são pagos e de classe média. O Evolum leva **da Palavra à prática** em competências de sobrevivência, de graça, para quem mais precisa e com a comunidade junto.

**Regras que não se negociam:** conteúdo essencial sempre gratuito; fé transparente e nunca obrigatória nem recompensada; nenhum dado vendido; sem culpa, ranking humilhante ou streak punitivo; nenhuma promessa de cura ou de "mais inteligência".

**Economia:** XP mede estudo; a Árvore mostra ações reais; Seeds (com ledger seguro) compram itens digitais simples, como teste. Benefícios reais só quando houver patrocinador pagando.

**Como sabemos que funciona:** aprendizes praticantes semanais (North Star), ganho pré/pós-teste, missões cumpridas, ações-chave relatadas (orçamento feito, dívida renegociada, golpe evitado), autoeficácia. Não tempo de tela.

**Sustentabilidade:** mantenedores e doadores alinhados à missão, igrejas/ONGs parceiras, empresas (programa para colaboradores de base) e patrocínio de trilhas. Custo principal: conteúdo revisado.

**Fora do MVP:** IA, saúde/nutrição/exercício (trilha 2, com profissionais), Cabala na interface, 90 dias e 12 dimensões, Floresta, comunidade, menores.

**Próximo marco:** 20 entrevistas → roteiro revisado da trilha 1 → fatia vertical → piloto com 3–5 turmas parceiras por 21 dias → decisão baseada em aprendizagem e ação, não em downloads.
