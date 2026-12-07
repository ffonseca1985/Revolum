# Parecer h — O piloto familiar como fase 0: o que valida, o que não valida e como não perder a missão

- **Papel:** analista social e sociólogo (h), foco em Brasil, periferias, educação popular e avaliação de impacto.
- **Data:** 06/12/2026.
- **Pergunta respondida:** o piloto familiar (filhas, sobrinhas e família do fundador) pode servir de fase 0? O que ele valida e o que não valida para o público real (adultos de baixa renda que a escola deixou para trás)? Como desenhar o teste? A cara de jogo e os personagens greco-cristãos afastam ou atraem o público real? Como evitar a deriva para "app infantil de classe média"?
- **Fontes lidas:** `rodadas/2026-12-06-jogo-trilhas-criancas/00-pergunta-e-decisoes.md` (decisões 1 a 5 e recomendação do orquestrador); meu parecer `h-analista-social.md` §2 (barreiras), §2.3 (efeitos colaterais), §6 (fases do piloto e indicadores); `n-especificacao-implementacao.md` §3 (personas P1 a P6 e "fora do recorte"), RNF-01 e RNF-02 (orçamento de dados e aparelho), RN-104 (teste de fase 0 da Lição de perdão), E-10, E-11 e E-21 (comitê de ética e roteiro da fase 0), riscos 2, 6 e 7 do fim da spec; `a-produto.md` §1 e §2 (persona primária, "a persona de 41 anos é o fundador"); `docs/foundation/decisoes-do-fundador.md` (F-15, go/no-go); `AGENTS.md` (missão, I17, I15, I28, §11); `TodaAConversa.txt` (grep por "crianças", "filhas", "jogo").
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese, **[V]** verificar, **[F]** decisão do fundador. Separo [fato] de [hipótese] no texto corrido.

---

## 1. Diagnóstico em uma frase

O piloto familiar é um bom **teste de bancada** (encanto, fluxo, defeitos, segurança com crianças), mas não é a fase 0: ele não tem ninguém com a dor, o aparelho, o plano de dados, o letramento e o tempo do público real, e quem observa é o pai e o tio das participantes; se ele virar a principal fonte de decisão, o Evolum vai ser desenhado para quem já tem mais, que é exatamente o efeito Mateus que o conselho tenta evitar desde o primeiro parecer.

---

## 2. Quem esse piloto alcança e quem fica de fora

### 2.1 Quem está na amostra

- Crianças e jovens da família do fundador, mais alguns adultos da família.
- **[hipótese]** Capital escolar acima da média brasileira, escola com boa estrutura, aparelho bom ou tablet, Wi-Fi em casa, tempo livre supervisionado, familiaridade com jogos.
- **[fato]** Relação afetiva e hierárquica com quem pesquisa: o fundador é pai, tio ou parente. Ele também é o autor do produto.
- **[fato]** n muito pequeno (uma família, poucas casas).

### 2.2 Quem fica de fora (o público da missão)

Cruzo com as personas da spec (§3), que já são **[H]**:

| Persona | Está no piloto familiar? | O que falta para representá-la |
|---|---|---|
| P1 Jéssica, 31, mãe solo, negativada, 1h10 de ônibus | Não | Dor financeira real, tempo picado, Android cheio, plano controle |
| P2 Dona Lúcia, 62, lê devagar, alvo de golpe | Não | Leitura lenta, uso por áudio, medo de golpe, desconfiança de app |
| P3 Carlos, 20, entregador, sem religião | Não | Dificuldade escolar, ausência de fé, pressa, vergonha de "não saber" |
| P4 Facilitador de periferia | Não | Turma, roteiro impresso, pouco tempo, pouca tecnologia |

A spec diz, com todas as letras, que estão "fora do recorte: menores de 18 anos; o próprio fundador como usuário-alvo" (`n` §3; `a` §1). O piloto familiar é composto justamente pelos dois grupos fora do recorte. Isso não o torna inútil. Torna-o outra coisa.

### 2.3 Barreiras que o piloto familiar não toca

Todas as de `h` §2.2: aparelho de entrada e compartilhado, franquia de dados que acaba, letramento funcional, tempo, confiança ("isso parece golpe? parece igreja?") e pertinência ("isso resolve o que dói em mim?"). Nenhuma delas aparece numa casa com Wi-Fi e uma criança curiosa ao lado do pai.

---

## 3. O que o piloto familiar valida e o que não valida

### 3.1 Valida (com boa confiança, como teste de bancada)

1. **Defeitos e fluxo**: o player roda, a ajuda offline abre, o mapa navega, ninguém se perde no fim de uma Lição.
2. **Compreensão de enunciados por crianças** de idades diferentes (não por adultos de baixa escolaridade; ver 3.2).
3. **Encanto e frustração imediatos** da cara de jogo: o chefe assusta ou diverte? o tesouro é entendido? a criança quer voltar?
4. **Sinais precoces de compulsão** com crianças: pedir "só mais um" sem querer o conteúdo, birra ao parar, interesse no tesouro e não na matemática. Isso é um teste real de I3 e da recomendação anti-vício do orquestrador.
5. **Supervisão**: se o modo "adulto ao lado, tudo no aparelho, sem Conta" funciona na prática dentro de casa.
6. **Custo de autoria**: quanto tempo leva escrever, revisar e ilustrar uma célula da matriz idade × assunto × dificuldade. Esse número é decisivo para o plano (ver §4.4).
7. **Uso em dupla adulto-criança**: se aprender junto funciona, o que é útil para a missão (ver §8, recomendação 5).

### 3.2 Não valida (e não pode ser usado como evidência para)

1. **Pertinência para adultos**: se finanças, golpes, direitos e contas interessam a quem vive essas dores.
2. **Acesso**: consumo de dados, desempenho em Android de 2 a 3 GB, uso sem Wi-Fi, celular compartilhado (RNF-01, RNF-02).
3. **Leitura**: criança alfabetizada em boa escola não representa adulto com alfabetismo funcional limitado. São dificuldades diferentes: a criança não conhece o assunto; o adulto conhece o assunto e tem dificuldade com o texto. O conserto de uma não conserta a outra.
4. **Dignidade adulta**: se a cara de jogo infantiliza o adulto (ver §5).
5. **Confiança e proselitismo percebido**: se a Camada de fé e a identidade declarada soam como igreja para quem não tem religião ou tem outra (E-21).
6. **Retenção sem vínculo**: a criança volta porque o pai pede, mostra ou elogia. Isso não diz nada sobre quem não conhece ninguém do projeto.
7. **Ação fora da tela no sentido da missão** (F-15: Missões Fiz/Tentei, "formatura com ação relatada"). Missão de criança supervisionada não é evidência de que a Jéssica renegocia a dívida.
8. **Canal**: Facilitador, Turma, Círculo. Nada disso existe numa família.

**Regra que proponho:** dado do piloto familiar pode **gerar** hipóteses e **corrigir** defeitos. Não pode **confirmar** hipótese sobre o público real nem contar para o go/no-go de F-15.

---

## 4. Riscos

### 4.1 Viés de amostra e de observação

| Viés | Como aparece | Mitigação |
|---|---|---|
| Amostra de conveniência | Só uma família, um estrato social | Rotular os achados como "teste familiar"; nunca extrapolar |
| Desejabilidade social | Criança quer agradar o pai e o tio; adulto da família quer apoiar o projeto | Observador que não seja o fundador em parte das sessões; perguntar sobre o que foi chato e confuso, não "gostou?" |
| Efeito do pesquisador-autor | O fundador vê o que espera ver e conserta na hora | Roteiro fixo, anotação antes de interpretar, ver §6 |
| Efeito novidade | Tudo é bonito na primeira semana | Medir a terceira semana, não a primeira tarde |
| Viés de sobrevivência | Só se ouve quem continuou | Perguntar a quem parou, em especial às crianças mais velhas |

### 4.2 Ética com menores

- O consentimento das sobrinhas é dos pais delas, não do tio. Mais o assentimento da própria criança e o direito de parar a qualquer hora, sem custo.
- Sem gravação de voz ou imagem da criança, salvo autorização escrita dos pais; nenhum dado sai do aparelho (coerente com a recomendação do orquestrador).
- Se algum resultado for publicado como pesquisa, inclusive em post ou apresentação a parceiro, o tratamento de dado de criança tem regra própria (LGPD art. 14 e ECA **[V]**) e pode exigir comitê de ética (Res. CNS 510/2016 **[V]**; E-10).
- Nenhum conteúdo de dívida, crise, violência ou perdão para crianças. Acrescento um cuidado social: em casas de baixa renda, levar a criança para dentro da dívida do adulto pode gerar angústia e "parentificação" **[H, confirmar com o psicólogo r]**.

### 4.3 Deriva para "app infantil de classe média"

**[hipótese bem fundamentada]** Esse é o maior risco da rodada. Os mecanismos são concretos:

1. **Ciclo de retorno desigual.** O fundador recebe opinião das filhas toda noite e do público real, talvez, a cada mês. Quem dá retorno mais rápido e com mais afeto molda o produto.
2. **Atração do esforço.** Mundos, chefes, personagens e cor por Trilha consomem engenharia e arte. Cada hora ali sai do áudio, do modo leve, do roteiro do Facilitador e das Lições de golpe e de contas.
3. **Troca de assunto.** "Filosofia" e "raciocínio" são temas de quem já tem a vida básica resolvida. A espinha adotada pelo conselho é finanças do dia a dia e proteção contra golpes (h §8, adotado). Se as primeiras Trilhas forem as que encantam crianças, a espinha some sem que ninguém decida isso.
4. **Peso e dados.** Visual futurista e animado tende a estourar o orçamento de RNF-01 (pack de um Dia ≤ 100 KB, primeira visita ≤ 500 KB). Bonito no tablet, inutilizável no Android de entrada com o plano no fim.
5. **Marca.** Se a primeira imagem pública do Evolum é um jogo infantil, o Facilitador de periferia não o leva a uma turma de adultos, e o adulto não o usa no ônibus por vergonha **[H]**.
6. **Métrica errada.** Engajamento de criança (tempo, volta diária) vira referência informal, contra o princípio "precisar cada vez menos do app".

### 4.4 A matriz idade × assunto × dificuldade multiplica o trabalho

Cada célula precisa de autor, Revisor do domínio e, se for sensível, assinatura (I14). Três idades × três assuntos × três dificuldades são 27 células antes de qualquer áudio. Com equipe pequena, a matriz cheia garante que a célula do adulto de baixa renda fique rasa. Concordo com o orquestrador: começar com 2 ou 3 Trilhas, e **uma delas tem de ser a espinha adulta**.

---

## 5. Cara de jogo e personagens greco-cristãos: afastam ou atraem o público real?

Não há dado. São hipóteses concorrentes, e a fase 0 com o público real é que decide (E-11, m acordo 27).

### 5.1 Cara de jogo

| A favor (atrai) **[H]** | Contra (afasta) **[H]** |
|---|---|
| Adultos jovens (P3, Carlos) jogam no celular; um mapa com progresso visível pode dar sensação de avanço que a escola nunca deu | Adultos mais velhos (P2) e mães (P1) podem ler "coisa de criança" e se sentir tratados como alunos inferiores, o que fere I34 |
| Descoberta e tesouro podem reduzir o medo de errar (o "Não sei" sem vergonha) | Para quem é alvo frequente de golpe, app "brilhante" com tesouro lembra cassino, aposta ou golpe de recompensa **[H forte, dado o contexto das bets]** |
| Pode ajudar o uso em família (criança e adulto juntos) | Consumo de dados e de memória (§4.3 item 4) |

A distinção que importa: **mapa e jornada** (metáfora de percurso, já próxima da Árvore) tendem a ser aceitos por adultos; **chefe, tesouro e visual infantil** são os elementos mais arriscados. A spec já prevê Modo calmo (I28); proponho testar, na fase 0 com adultos, duas versões da mesma tela: "jornada sóbria" e "jogo". Não decidir no gosto.

### 5.2 Personagens-guia greco-cristãos

| A favor **[H]** | Contra **[H]** |
|---|---|
| Aspiracional: "agora me ensinam o que ensinam aos ricos"; dá prestígio ao conteúdo | Sócrates, Platão, Aristóteles e Pitágoras são símbolos de erudição escolar; para quem a escola deixou para trás, podem sinalizar "isso não é para mim" |
| Narrativa ajuda a memória | Todos homens, europeus na iconografia habitual, de 2.500 anos atrás. **[fato]** A maioria da população brasileira se declara preta ou parda (Censo 2022 **[V]** percentual). O público real quase não se vê no elenco |
| Personagens bíblicos são conhecidos de evangélicos e católicos | Personagem bíblico guiando o Núcleo (matemática, finanças) aproxima a fé do conteúdo medido e aumenta o proselitismo percebido para P3 (sem religião) e para religiões de matriz africana (F-05, risco 6 da spec) |

**Risco de integridade (cruza com I15 e a regra de não inventar citações):** "Pitágoras diz…" escrito por nós é fala inventada atribuída a pessoa real. Para adulto de baixa escolaridade, a fronteira entre ficção e citação é menos clara **[H]**. Regra proposta: o personagem fala como personagem de história ("imagine Pitágoras numa feira…"), com marca de ficção; frase entre aspas atribuída a pessoa real só com fonte **[V]** e Revisor.

**Recomendação sobre o elenco:** se houver personagens, metade ou mais devem ser pessoas que o público real reconhece como "gente como eu" ou como heróis próximos: brasileiros, mulheres, negros, gente do povo. Exemplos para o conselho avaliar, cada um com revisão de direitos de imagem e herdeiros **[V]**: Carolina Maria de Jesus (escrita, contas da casa, fome, dignidade), Paulo Freire (educação de adultos), Luiz Gama (direitos), Zilda Arns e Irmã Dulce (saúde e cuidado, cristãs), Nise da Silveira (saúde mental). Do lado bíblico, figuras de ofício e vida prática (José administrando a escassez, Neemias planejando, Rute e Abigail) cabem melhor na Camada de fé do que como guias do Núcleo. Alternativa mais barata e talvez mais forte **[H]**: um guia comum e fictício (uma vizinha, um entregador) e os históricos como visitantes ocasionais.

---

## 6. Como desenhar o teste familiar (para que ele sirva para alguma coisa)

### 6.1 Nome e lugar no plano

- Chamar de **"teste familiar"** (ou fase 0-F), não de fase 0. A fase 0 da spec (E-11: 15 a 30 entrevistas, 2 rodadas de protótipo, público real, poder de derrubar decisões) continua obrigatória e corre em paralelo.
- Duração: 3 a 4 semanas, sessões curtas (15 a 20 minutos), 2 a 3 vezes por semana.

### 6.2 Antes de começar (pré-registro caseiro)

Escrever numa página, antes da primeira sessão, e não mudar depois:
1. O que esperamos ver (ex.: "a criança de 8 anos conclui uma Lição sem ajuda"; "o chefe não causa choro nem birra").
2. O que nos faria mudar de ideia (ex.: "se mais da metade pedir tesouro e não o conteúdo, retiramos o tesouro").
3. Quem observa e quem pergunta (idealmente outro adulto em parte das sessões, não o fundador).

### 6.3 Observação (roteiro fixo, uma folha por sessão)

- Tempo até o primeiro Item; onde travou; onde pediu ajuda e a quem.
- Momentos de encanto (riso, "olha!") e de frustração (suspiro, abandono, "não entendi").
- Reação ao chefe e ao tesouro: fala do conteúdo ou da recompensa?
- Ao parar: aceita parar? pede "só mais um"? (sinal de compulsão, I3)
- Fora da tela, dias depois: contou a alguém? usou o que aprendeu? (sem perguntar diretamente na hora; observar e anotar)

### 6.4 Perguntas (curtas, depois da sessão, nunca durante)

Para crianças:
1. "O que você aprendeu hoje? Me explica como se eu não soubesse."
2. "Qual parte foi chata ou difícil?"
3. "Quem é esse personagem? Ele existiu de verdade?" (testa a fronteira ficção-realidade)
4. "Se não tivesse tesouro, você jogaria mesmo assim?"
5. "Você mostraria isso para um amigo? Por quê?"

Para os adultos da família:
1. "Você usaria isso no ônibus, com gente olhando?"
2. "Isso parece feito para você ou para seus filhos?"
3. "O que nesta tela parece igreja? O que parece jogo de aposta?"

### 6.5 Indicadores (descritivos, sem pretensão estatística)

| Indicador | Para quê |
|---|---|
| % de sessões concluídas sem ajuda, por idade | Clareza dos enunciados |
| Explicação correta do conteúdo com palavras próprias (sim/parcial/não) | Aprendizagem, não só diversão |
| Nº de pedidos de "só mais um" e de reclamações ao parar | Alarme de compulsão |
| Menções espontâneas a tesouro vs a conteúdo | Recompensa substituindo o sentido |
| Retorno espontâneo (sem convite) na semana 3 | Interesse além da novidade |
| Horas de autoria e revisão por Lição | Custo real da matriz |
| Peso do pack e consumo de dados por sessão | Antecipa RNF-01 |

### 6.6 Critério de saída do teste familiar

O teste termina quando: (a) os defeitos bloqueantes estão corrigidos; (b) há resposta para as hipóteses pré-registradas; (c) o custo por célula da matriz está medido. Ele **não** termina em "as crianças amaram, vamos lançar".

### 6.7 Um controle barato contra o viés

Acrescentar, desde já, **5 a 8 adultos do público real** fora da família, recrutados por parceiro (EJA, CRAS, ONG ou igreja de periferia), remunerados pelo tempo, testando a **mesma build**. Atenção: não usar funcionários da casa ou da empresa do fundador; a relação de dependência contamina a resposta e é eticamente frágil. Essa comparação lado a lado (família × público real) é o que transforma o teste familiar em informação útil.

---

## 7. Teoria da mudança desta rodada e o elo mais fraco

1. **Insumo:** cara de jogo, personagens, Trilhas por perfil.
2. **Atividade:** a pessoa joga Lições curtas, sozinha ou em família.
3. **Resultado intermediário:** encanto, retorno, compreensão.
4. **Resultado:** competência aplicada (fazer conta da compra, reconhecer golpe, organizar orçamento).
5. **Impacto:** ação fora da tela; menos dívida, menos golpe, mais autonomia; precisar menos do app.

**Elo mais fraco:** de 3 para 4. Encanto não é aprendizagem, e aprendizagem não é ação. O teste familiar mede bem o elo 3 em crianças. Não mede o 4 nem o 5 no público real. Toda decisão que depender desses elos precisa da fase 0 e do piloto com adultos.

---

## 8. Recomendações (como conciliar)

1. **Duas portas, uma régua.** O teste familiar acontece e tem valor, mas a régua do produto é o público real. Decisão de produto que afeta adultos só é tomada com dado da fase 0 com adultos. O teste familiar não derruba decisão; a fase 0 pode derrubar (m acordo 27). **[F]** confirmar.
2. **A espinha vem primeiro.** Das 2 ou 3 Trilhas iniciais, uma é obrigatoriamente a espinha adulta (finanças do dia a dia e golpes). Filosofia e raciocínio entram depois ou em paralelo, nunca no lugar dela. **[F]**
3. **Cara de jogo em camadas.** Mapa e jornada para todos; chefe, tesouro e visual infantil só no perfil criança até a fase 0 dizer o contrário. Perfil adulto com "jornada sóbria" por padrão, e testar as duas versões com adultos. Orçamento de RNF-01 vale para todas as versões.
4. **Elenco que o público reconhece.** Metade ou mais dos personagens-guia brasileiros, mulheres, negros, gente do povo; personagem bíblico na Camada de fé, não como guia do Núcleo; ficção marcada como ficção (I15).
5. **Transformar a família em ponte para a missão.** Em casas de baixa renda, é comum a criança ajudar o adulto com o celular **[H]**. Um modo "em dupla" (criança e adulto juntos, sem Conta, no aparelho) pode servir à Jéssica e ao filho dela, não só às filhas do fundador. Testar isso na fase 0 com famílias do público real, com o cuidado de §4.2 (criança fora da dívida do adulto).
6. **Indicador de deriva da missão**, revisto a cada mês pelo fundador e por alguém de fora: (a) % do esforço de conteúdo e engenharia dedicado às personas P1 a P4; (b) perfil de quem de fato usa (escolaridade, renda, idade, aparelho), coletado fora do app; (c) peso médio do pack. Gatilho proposto **[H]**: se (a) cair abaixo de 60% em dois meses seguidos, pausa nas features infantis até recuperar.
7. **Escrever as limitações.** Todo relato do teste familiar abre com: "amostra de uma família, observada pelo autor; não representa o público do Evolum".
8. **Crianças de verdade, se um dia forem público.** O público infantil coerente com a missão são crianças de escola pública e de famílias de baixa renda, não as do fundador. Isso exige outra rodada: ECA, LGPD art. 14 **[V]**, escola ou serviço como parceiro, psicólogo. Fora do escopo agora.

---

## 9. Parcerias para equilibrar o viés (curto prazo)

| Parceiro | Oportunidade | Risco |
|---|---|---|
| **EJA** (Educação de Jovens e Adultos) | É literalmente "adultos que a escola deixou para trás"; turma já formada; professor como Facilitador | Escola pública laica: a Camada de fé sempre visível pode impedir o uso em aula **[V]**; reabre F-18 (núcleo laico para parceiro público) |
| CRAS | Público de baixa renda; famílias inteiras (teste do modo "em dupla") | Benefício nunca condicionado a uso (I19, I32); técnicos sem tempo |
| Igreja de periferia | Confiança, turma, espaço | Desejabilidade social; tratar fé como condição implícita |
| ONG de bairro | Flexível, pode remunerar e recrutar sem religiosidade | Capacidade pequena |

---

## 10. Contradições a resolver

1. **I17 e §3 da spec × decisão 1.** A spec exclui menores e o fundador como usuário-alvo; o teste familiar é feito com os dois. Proponho: I17 continua valendo para o produto e o piloto do público; o teste familiar é exceção nomeada, com regras próprias (sem Conta, sem servidor, adulto ao lado). **[F]**
2. **Matriz de Trilhas × "começar com uma trilha"** (`a` §1, `h` §8). A matriz é visão; o plano precisa dizer quais 2 ou 3 células existem no piloto e qual é a espinha.
3. **Visual futurista × RNF-01 e RNF-02.** Ou se ajusta o visual ao orçamento, ou se admite que o produto deixa de servir ao Android de entrada. Recomendo a primeira opção.
4. **Personagens que falam × não inventar citações (I15, convenções §1).** Resolver com marca de ficção e Revisor.
5. **Personagem bíblico guiando o Núcleo × "o Núcleo nunca depende da fé"** (F-05, risco 6). Cabe ao d2 e ao arquiteto (f).
6. **Go/no-go de F-15 × dados do teste familiar.** Os dados da família não contam para o go/no-go; a spec deve dizer isso.

---

## 11. Conclusão

O teste familiar é um bom laboratório, e é natural um pai começar pelas filhas. O perigo não é testar com elas; é passar a desenhar para elas. A conciliação é simples de dizer e difícil de manter: a família testa, o público real decide; a espinha adulta vem primeiro; a cara de jogo entra em camadas e dentro do orçamento de dados; o elenco tem a cara do Brasil; e um indicador de deriva, olhado todo mês por alguém de fora, avisa quando o Evolum estiver virando o app de quem já tem mais.
