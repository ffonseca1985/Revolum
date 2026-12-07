# Parecer (g): Filósofo da aplicabilidade. Rodada "jogo, Trilhas, crianças e personagens"

> **Papel:** filósofo da aplicabilidade (g): ética, filosofia da educação e da tecnologia. Voz do "advogado do fim".
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas` (Revisão 3).
> **Pergunta respondida:** com as seis decisões de 06/12 (crianças no piloto familiar, conhecer a pessoa, Trilhas em matriz, cara de jogo, personagens-guia, entretenimento), a ideia ainda se sustenta? O meio (jogo encantador) serve ao fim (ação fora da tela, precisar cada vez menos do app) ou o substitui? Que contradições sobram? Em que condições o Evolum funciona ou fracassa agora? Que critérios de parada e pivô valem para o teste familiar e para a deriva de missão? A governança proposta pela síntese é proporcional a um teste com a família do fundador?
> **Fontes lidas:**
> - `00-pergunta-e-decisoes.md` inteiro, inclusive as três respostas do fundador ao parecer de entretenimento (adulto e criança no mesmo app; XP sai da tela; uma metáfora só, orgânica, não futurista).
> - `f-arquiteto-sistemas.md` (v3) inteiro.
> - `d2-cristao.md` §0, §2.3, §7, §8; `h-analista-social.md` §1, §4, §5, §6.6–6.7, §7, §8, §10, §11; `r-psicologo.md` §4.5–4.6; `d3-grego.md` §8; `c-ux-ui.md` §1A; `a-produto.md` §1, §7.
> - Meu parecer anterior `projects/conselho/g-filosofo-aplicabilidade.md` (29/11), §0 a §9.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese a validar; **[V]** conferir na fonte ou com especialista; **[F]** só o fundador decide; **[D2]** nasce de recomendação do teólogo cristão (d2).
> **Hierarquia:** as decisões do fundador de 06/12 ainda não estão assinadas. Onde eu divirjo da síntese f (nível 4, o mesmo do meu parecer), digo e argumento.

---

## 0. Veredito em uma página

1. **A ideia ainda se sustenta, mas está mais perto de mudar de objeto do que em qualquer rodada anterior.** As seis decisões não ferem nenhum invariante que a síntese não tenha reescrito com cuidado. O risco não é ético no sentido estreito. É de **propósito**: o Evolum pode deixar de ser "escola da vida para adultos que a escola deixou para trás" e virar "jogo educativo bonito para crianças de classe média", sem que ninguém decida isso. h chamou de deriva. Eu chamo pelo nome filosófico: **substituição do fim pelo meio por gravidade, não por escolha.**
2. **"Querer, sim; precisar, não" é uma boa distinção e eu a aceito.** Ela é verdadeira (Aristóteles, EN X.4–5: o prazer que completa a atividade; Jo 3:30). Mas sozinha ela não basta, por um motivo prático: "precisar" não se observa de dentro do app, e qualquer coisa que a equipe acompanhe tende a virar meta (Goodhart). A distinção só se sustenta com três apoios: (a) o prazer tem de ser **interno à atividade** (o prazer de resolver, não o de ganhar); (b) o fim de cada sessão tem de **apontar para fora**; (c) nenhuma medida de uso pode ser olhada como sucesso. A síntese já tem (b) e (c). Proponho um teste para (a): **o teste da moldura** (§3.3).
3. **Revejo uma tese minha.** Em 29/11 eu disse "gamificação como andaime com data de desmontagem". d2, d3 e r me convenceram de que **o prazer não é andaime**: brincar é bom em si e, para quem a escola deixou para trás, é justiça. O que continua andaime são as **mecânicas** (mapa que acende, Guardião, tesouro). A regra nova: **desmonta-se o andaime, não a alegria.**
4. **O fundador já corrigiu a direção duas vezes, e na direção certa.** "O XP sai da tela" e "uma metáfora só: o mapa é o Jardim visto de longe, orgânico, não futurista" trazem o jogo de volta para o símbolo do próprio Evolum, em vez do Mega Drive. Essas duas respostas valem mais, para o fim, do que metade dos invariantes novos. A síntese f ainda não as integra por inteiro (fala em "papel e luz" e esconde o XP só das crianças). Isso precisa ser reconciliado por m e n.
5. **A contradição mais grave não é de software: o Evolum vai ser usado primeiro por quem ele não foi feito para servir.** Depois de duas rodadas e mais de 30 pareceres, nenhuma pessoa do público real foi ouvida, e as primeiras usuárias reais serão as filhas e as sobrinhas do fundador. "Para os pobres, sem os pobres" se agrava. O teste familiar é legítimo e útil. Torná-lo **o primeiro e único contato com gente** é que não é.
6. **A governança da síntese é proporcional para o produto e desproporcional para o teste.** I35 (menor fora do servidor), I38 a I40 (mapa sem tranca, Guardião sem perda, tesouro fixo) e I46 (nenhum anzol) são baratos agora e caros depois; devem entrar em código. Mas sete ADRs, revisor de clássicos, lint Nível 0 de todas as falas e dez portões antes de três crianças jogarem em casa, com o pai ao lado, é escrúpulo que atrasa. Proponho três degraus (§7): **mínimo para a família**, **antes de qualquer criança de fora**, **antes do público**.
7. **Veredito:** seguir, **com prazo, com espinha adulta protegida por gatilho duro, e com a fase 0 do público real como condição para passar do teste familiar para qualquer coisa além dele.** Se, ao fim, o que der certo for o jogo infantil e o que não andar for a escola de adultos, a resposta honesta é **separar os projetos e reescrever a missão por decisão**, e não deixar um virar o outro em silêncio (§6.3).

---

## 1. Limite epistêmico

- Continuo sendo um agente de IA lendo pareceres de agentes de IA. A convergência de oito pareceres nesta rodada é forte no papel e fraca como prova: todos leram a mesma pergunta e a mesma recomendação do orquestrador.
- Não sei as idades das crianças (FJ-02 aberta), nem a dinâmica da família, nem se a mãe e os pais das sobrinhas querem participar. Tudo o que digo sobre o teste familiar é **[H]**.
- O fundador é, ao mesmo tempo, autor, pai, tio, observador e juiz do teste. Nenhum desenho de governança remove isso; só o atenua. Isso vale também para o meu parecer: eu escrevo para ele.
- As decisões chegaram ditas em conversa, sem assinatura, e uma delas (4, "futurista") já foi corrigida pelo próprio fundador ("orgânico, não futurista"). Leio as decisões como **direção em movimento**, não como texto final.

---

## 2. O propósito ainda se sustenta?

### 2.1 Os três propósitos, revisitados

No parecer anterior separei três propósitos: (a) a jornada pessoal do fundador, legítima como motivação e ilegítima como especificação; (b) oferecer a Escritura; (c) educação para quem a escola falhou, o único avaliável e o que justifica o projeto para terceiros.

As decisões de 06/12 mexem nos três:

| Propósito | O que as decisões fazem com ele | Juízo |
|---|---|---|
| **(a) Motivação do fundador** | Aparece de novo, agora como **pai**. Filosofia, raciocínio, Pitágoras e Sócrates são os interesses dele (já estavam no plano de 90 dias: cálculo mental, Trachtenberg, filosofia). Testar com as filhas é o gesto mais natural do mundo. | Legítimo como motivação e como **bancada de teste**. É o mesmo padrão que eu nomeei em 29/11 como modo de fracasso ("o plano do fundador escalado"): o produto tende a se parecer com quem o faz e com quem está perto dele. Dizer isso não é acusar; é proteger o fundador de si mesmo, com afeto. |
| **(b) Oferecer a Escritura** | Para as crianças do teste, a fé **sai** (f §3.14: mundos infantis sem Bloco de fé até haver revisão). Para todos, a Camada de fé fica de propósito o lugar "menos jogo" (I44). | Correto, e tem um custo que precisa ser dito: **o teste familiar testa um Evolum sem a sua identidade declarada.** E o produto, se seguir assim, ensina sem querer que "os gregos são a parte divertida e a Bíblia é a parte quieta". d2 aceita esse preço. Eu também, com a condição de §4, contradição 5. |
| **(c) Educação para quem a escola falhou** | É o propósito **mais ameaçado**. Duas das três Trilhas iniciais servem melhor a crianças escolarizadas do que a adultos com pouco estudo. A síntese protege a espinha adulta (Renovar a Mente no mesmo mapa e como faixa paralela), mas a proteção é uma promessa de agenda, e agenda é o que a gravidade leva primeiro. | Sustenta-se **se e só se** a espinha adulta tiver gatilho duro, não só indicador (§6.2). |

**Conclusão:** o propósito defensável não mudou: **ampliar capacidades práticas de quem tem pouco e oferecer a Escritura sem cobrar nada.** As decisões de 06/12 são compatíveis com ele. Nenhuma delas o realiza. Elas abrem uma segunda finalidade possível (um jogo educativo familiar), boa em si, mas **outra**.

### 2.2 A decisão 1 não é um desvio; o perigo é o que ela puxa

Crianças num teste familiar, sem Conta, sem servidor, com adulto ao lado, não ferem o propósito (c). Até o ajudam: é a primeira vez que alguém de carne e osso vai tocar no Evolum. a disse bem: "isso vale mais que outro parecer".

O perigo é de **ciclo de retorno** (h §4.3): as filhas respondem toda noite, com afeto; o público real responde, talvez, uma vez por mês, se alguém for ouvi-lo. Quem responde mais rápido desenha o produto. Isso não se corrige com mais invariante. Corrige-se com **agenda**: o público real precisa estar no calendário antes ou junto com as crianças, nunca depois.

### 2.3 Há um achado a favor da minha tese, e ele é bom

O teste familiar, sem querer, é o primeiro teste da tese "o produto é o encontro, o app é apoio". A criança vai jogar **com um adulto ao lado** (modo "junto" e "perto" de r). O adulto escolhe a Trilha, observa, conversa depois, leva a pergunta para o jantar. Isso é o círculo em miniatura.

Daí uma hipótese que vale registrar **[H]**: se o encanto e a ação fora da tela aparecem **porque** havia um adulto ao lado, então o que funciona é o par "adulto + app", não o app. É a mesma conclusão que eu tirei para adultos e o mesmo desenho do modo "em dupla" de h §8.5. O teste familiar pode, portanto, dar evidência **a favor** do Evolum mediado e **contra** o Evolum de loja. O caderno do adulto deveria registrar isso: "o que aconteceu de bom aconteceu com ou sem adulto por perto?".

---

## 3. O meio serve ao fim, ou o substitui?

### 3.1 O que as decisões fazem com o meio

| Decisão | Efeito sobre o fim | Juízo |
|---|---|---|
| 1. Crianças | Muda quem testa | Neutro, se for bancada (f §1.2); perigoso, se virar régua |
| 2. Conhecer a pessoa | Pode respeitar a autonomia (escolher o que se quer aprender) ou virar perfilamento | A síntese resolve bem (I45: listas fechadas, nada sensível, tudo no aparelho). Acrescento: **o melhor "conhecer a pessoa" é um adulto que conversa com ela**; o formulário é o substituto pobre. Mantê-lo curto e pulável (f §3.12) é a forma certa |
| 3. Matriz | Promete abundância; entrega dívida editorial | A síntese a reduz a metadado. Correto. A matriz é o item com maior chance de virar "plano" sem que ninguém decida |
| 4. Cara de jogo | Pode servir (reduzir medo de errar) ou substituir (o mapa vira o objetivo) | A correção do fundador para "Jardim visto de longe, orgânico" serve ao fim, porque o jogo passa a falar a língua do próprio Evolum |
| 5. Personagens | Podem dar voz ao método ou tirar voz do público (todos homens, gregos, de 2.500 anos) | A companheira brasileira fictícia é a melhor ideia da rodada (h, f §5.1): ela é **a criança, ou a Jéssica, dentro do mundo**, e leva o problema dela até o mestre |
| 6. Entretenimento | Torna o prazer um fim de desenho | Ver §3.2 a §3.4 |

### 3.2 "Querer, sim; precisar, não": por que aceito e por que não basta

**Aceito porque é verdadeira.** A missão fala de dependência, não de gosto. Um bom livro é desejado e relido, e ninguém precisa dele para viver (d2, d3, r, c e f chegam aí por caminhos diferentes). Aristóteles distingue o prazer que **completa** a atividade bem feita do prazer que vem de fora (EN X.4–5). O primeiro cresce com a competência; o segundo, com a dependência (d3 §8.1). Huizinga, em *Homo Ludens*, descreve o jogo como atividade livre e com fim em si; um jogo que se joga por obrigação deixa de ser jogo [V: conferir a formulação exata]. Nada disso contradiz a missão.

**Não basta, por três razões:**

1. **"Precisar" não se vê de dentro.** O app não sabe se a pessoa abre por gosto ou por fuga (r §4.5, tensão 3). A única coisa que um app vê é uso. E o que se vê tende a ser perseguido.
2. **A pressão é de processo, não de intenção** (r). Ninguém vai decidir "vamos viciar". Vai acontecer por cem decisões pequenas, cada uma razoável: um som de acerto um pouco mais gostoso, um segredo a mais por mundo, um "chegou mundo novo". c já disse: cada anzol parece inofensivo sozinho.
3. **Edutainment tem um modo de fracasso conhecido** **[H]**: fica pior do que um jogo de verdade como diversão e pior do que uma boa aula como ensino. O Evolum, com uma pessoa construindo, animação só em CSS e orçamento de 150 KB, **não vai competir em encanto de produção** com Roblox ou com os jogos que as filhas já conhecem. Se tentar, perde, e gasta a energia que a espinha adulta precisa. O encanto possível do Evolum está no **conteúdo**: um enigma bem feito, uma pergunta socrática que deixa a criança calada, uma história engraçada, um experimento com barbante na cozinha. Isso é barato em código e caro em autoria. A decisão 6 deveria ser lida como "o conteúdo tem de ser gostoso", não como "o app tem de parecer um jogo".

### 3.3 O teste da moldura (proposta concreta)

d3 propôs a pergunta de PR: "se eu tirar esse elemento, a atividade fica menos interessante ou só menos viciante?". c propôs: "se a pessoa fechar e voltar daqui a um mês, perdeu algo ou sente que deve algo?". Ambas são boas e devem entrar no checklist. Proponho levar a primeira para o teste familiar como **experimento**, não só como pergunta:

**Teste da moldura [H]:** em uma das semanas do teste familiar, a criança joga as mesmas paradas (mesmos Itens, mesma história, mesmo guia) **com** e **sem** a moldura de jogo (mapa que acende, Guardião, tesouro animado). A ordem alterna entre as crianças. O adulto anota, no caderno, três coisas: pediu para jogar? falou do que aprendeu ou do que ganhou? fez algo fora da tela?

Leitura:
- **Moldura ajuda e o conteúdo aparece na fala:** a moldura serve ao fim. Fica.
- **Sem moldura dá no mesmo:** a moldura é custo sem benefício. Corta-se o orçamento de arte e mecânica, e o esforço volta ao conteúdo e à espinha adulta.
- **Moldura aumenta o pedido para jogar, mas a fala é sobre o tesouro e não sobre o que aprendeu:** a moldura está substituindo o fim. É o alarme da linha "Tesouro × conteúdo" de f §8.2, só que com comparação.

O teste custa quase nada (uma flag local) e responde, com a família, a única pergunta sobre o meio que a família pode responder.

### 3.4 O que continua andaime, o que não é

| É alegria (fica) | É andaime (tem data de desmontagem) |
|---|---|
| Resolver um enigma bonito; a descoberta do padrão | Mapa que acende como sinal de progresso |
| A história, o humor, o guia que erra de propósito | Guardião como "fim de fase" |
| O experimento na cozinha, a pergunta do jantar | Tesouro como objeto na tela |
| Rejogar uma parada favorita, sem ganho | Caderno como memória de achados |

**Data de desmontagem [F]:** proponho que cada mundo, ao ser concluído, ofereça (não imponha) um "modo sem moldura", em que o mapa vira uma lista simples e o Guardião vira uma parada comum. É o equivalente infantil do Modo calmo depois da formatura. Não precisa entrar no teste familiar; precisa entrar no desenho antes do público.

### 3.5 XP fora da tela e o ledger invisível

A resposta 2 do fundador ("o XP sai da tela; a pessoa vê só a Árvore") vai além do que eu pedi em 29/11, e na boa direção: um número a menos na frente da pessoa. Mas ela deixa uma pergunta que é filosófica antes de ser técnica: **para que serve um número que ninguém vê?**

- Se o ledger serve para **alimentar a Árvore** por regra fixa e determinística (folhas por competência), ele é mecanismo, e tudo bem.
- Se ele vira "métrica interna", é o tipo mais perigoso de número: o que só a equipe vê. Ninguém de fora o contesta, e ele vira meta sem anúncio (Goodhart). Isso é exatamente o que I30 e I46 proíbem.

**Recomendação [F, com b]:** manter o ledger **só** se ele tiver função na projeção da Árvore ou na integridade do registro (I16). Proibir por escrito que qualquer soma de XP apareça em relatório, painel ou conversa de captação como indicador de sucesso. Se não houver função, aposentá-lo com ADR é mais honesto do que guardá-lo "por via das dúvidas". f §3.8 só esconde o XP de 6 a 12 anos; a resposta do fundador vale para todos. n precisa reconciliar.

---

## 4. Contradições que sobram

| # | Contradição | Por que é real | O que a síntese já resolve | O que continua aberto | Recomendação |
|---|---|---|---|---|---|
| 1 | **Missão adulta × primeiro uso infantil** | O primeiro uso real do Evolum será por quem está fora do recorte da missão | Teste familiar como bancada, régua no público real (f §1.2); espinha adulta no mapa; indicador de deriva | A régua do público real ainda **não existe**: a fase 0 (E-11) não aconteceu | Fase 0 com adultos **antes ou junto** do teste familiar, com data. Sem ela, P9 não decide nada sobre a fase 2 da matriz (§6.2) |
| 2 | **"Para os pobres, sem os pobres", agravada** | 30+ pareceres, 0 vozes do público; agora, as primeiras vozes ouvidas serão da família | FJ-10: 5 a 8 adultos do público real na mesma build | É recomendação, não portão | Tornar FJ-10 **condição para P9**, não sugestão. Se não houver adultos do público até o fim de P8, P9 não amplia nada infantil |
| 3 | **Entretenimento × precisar menos** | Desejo de abrir aumenta uso; a missão quer uso decrescente | "Querer, sim; precisar, não"; I46; nenhum KPI de uso | "Precisar" é invisível ao app | Teste da moldura (§3.3); pergunta de r ("consegue parar quando quer?"); ledger sem uso como métrica (§3.5) |
| 4 | **Encanto de produção × capacidade de uma pessoa** | Decisão 4 pede encanto de jogo; o orçamento é CSS e 150 KB; o autor é um só | Orçamento no CI; sem motor de jogo; protótipo em papel | A expectativa de "Castle of Illusion" continua viva | Ler a decisão 6 como **conteúdo gostoso**, não como **app com cara de jogo**. A correção "orgânico, feito à mão" já aponta para isso |
| 5 | **Identidade cristã × fé fora do jogo** | A parte encantadora é grega; a fé é o lugar quieto; e, no teste infantil, a fé não existe | I44; fé infantil só com revisão; escolha do responsável (FJ-05) | A criança aprende "o saber é grego e alegre; a fé é outra coisa" (d2 §3.6) | Aceitável **no teste**, porque é teste. Antes do público infantil, a fé precisa ter a sua própria beleza, não a do jogo: história bem contada, silêncio, canto, a contadora de histórias de d2. "Menos jogo" não pode significar "menos cuidado" |
| 6 | **Mestres gregos × "o sábio aprende com todos" × Brasil** | Elenco de homens gregos para meninas brasileiras e, depois, para adultos pretos e pardos de periferia | Companheira brasileira fictícia no centro; visitantes brasileiros na fase 2 | Nenhum mestre de método fora da Grécia no teste | Aceito o adiamento por capacidade. Peço só que a companheira **não seja ajudante** dos mestres, mas a protagonista: é ela quem traz o problema e quem decide |
| 7 | **Autor = pai = observador = juiz** | Viés de desejabilidade e de autor (h §4.1); a criança não diz "não" ao pai com facilidade | Segundo observador; assentimento por outro adulto; limiares antes | Quem lê os resultados é o mesmo que os deseja | Leitura dos resultados por alguém de fora **antes** do fundador interpretar (§6.1, critério P-3) |
| 8 | **Síntese f × respostas do fundador ao parecer de entretenimento** | f fala em "futuro de papel e luz" e esconde XP só de crianças; o fundador pediu "orgânico, não futurista" e XP fora da tela para todos | — | Duas fontes divergentes entram na Revisão 3 | m e n reconciliam; vale a resposta do fundador (nível 1 da hierarquia), assinada |
| 9 | **Governança para crianças × zero usuários adultos** | A atenção do conselho também deriva: esta rodada inteira foi sobre crianças e jogo | — | — | Ver §7. A próxima rodada do conselho deveria ser sobre a fase 0 com adultos, não sobre a fase 2 da matriz |

**A contradição que eu não resolvo e devolvo ao fundador [F]:** o Evolum quer ser, ao mesmo tempo, uma escola para quem a escola falhou e um jogo que a família do fundador adora. As duas coisas podem coexistir num mapa. Mas, quando o tempo for curto (e será), uma delas vai ganhar a hora. Vale decidir **agora**, por escrito, qual ganha: minha recomendação é a espinha adulta, porque é a única que justifica o projeto para terceiros.

---

## 5. Em que condições funciona, e em quais fracassa

### 5.1 Condições de funcionamento (todas necessárias) [H]

1. **A espinha adulta anda com data**, não só "em paralelo": a fatia de 7 dias de Renovar a Mente chega a adultos do público real dentro do mesmo prazo do teste familiar.
2. **A fase 0 com o público real acontece** e tem poder de derrubar decisões desta rodada, inclusive a cara de jogo para adultos (h §5.1, teste "jornada sóbria" × "jogo").
3. **O encanto está no conteúdo**, não no aparato. O dinheiro e as horas vão para autoria e revisão, não para arte e animação.
4. **Um adulto ao lado** em todo uso infantil, e o currículo reconhece isso como desenho, não como limitação.
5. **Nenhuma medida de uso é sucesso**, em nenhum relatório, conversa ou apresentação.
6. **Alguém além do fundador escreve conteúdo** (FJ-18). Sem isso, a matriz e os personagens estrangulam a espinha adulta por pura falta de horas.
7. **O teste familiar tem fim**, com data e com leitura por alguém de fora.

### 5.2 Modos de fracasso novos

| Modo de fracasso | Mecanismo | Sinal precoce |
|---|---|---|
| **Deriva por afeto** | As filhas respondem toda noite; o produto passa a ser feito para elas | Mais commits em mundos infantis do que na fatia adulta em duas semanas seguidas |
| **Edutainment** | Nem bom jogo, nem boa aula; a criança joga uma semana e volta ao jogo de verdade | Na terceira semana, a criança só abre quando chamada (h: efeito novidade) |
| **Tesouro maior que o conteúdo** | A criança lembra o que ganhou, não o que aprendeu | Na conversa de saída, fala do tesouro e não do padrão ou da pergunta |
| **O teste que nunca termina** | "Só mais um mundo antes de mostrar a adultos" | P8 passa da data marcada |
| **Captação com fotos de criança** | O teste vira vitrine; a vitrine vira marca; a marca afasta o facilitador de periferia (h §4.3 item 5) | Qualquer uso público de imagem, relato ou dado do teste familiar |
| **Erística doméstica** | A criança usa o método socrático para humilhar a irmã (d3, f §8.1) | Relato de briga "porque você se contradisse" |
| **Fé como a parte chata** | As crianças associam a Bíblia ao lugar sem graça do app | Só aparece depois, quando houver Camada de fé infantil; medir por relato dos pais (d2) |

### 5.3 Cenário mais provável se nada mudar [H]

As crianças gostam muito na primeira semana e razoavelmente na segunda. O fundador, com razão, se anima. Constrói um segundo e um terceiro mundo infantil, porque é onde o retorno é imediato e afetuoso. A fatia adulta fica "em paralelo", que na prática quer dizer "depois". A fase 0 com adultos é adiada para quando houver "algo mais bonito para mostrar". Em seis meses, o Evolum é um jogo educativo familiar, ético e bem feito, usado por algumas famílias de classe média, e a escola de adultos que o justificava ainda não teve um usuário.

Isso **não seria um fracasso moral**. Um bom jogo educativo para crianças é uma coisa boa. Seria um fracasso de **propósito** (c), e uma quebra da promessa pública que o próprio fundador escreveu.

### 5.4 Cenário bom, também plausível [H]

O teste familiar corre 3 a 4 semanas e termina na data. Em paralelo, 5 a 8 adultos do público real usam a fatia de Renovar a Mente, com um facilitador. O teste da moldura mostra que o encanto vem do conteúdo; o orçamento de arte encolhe. Os adultos preferem a "jornada sóbria", e o jogo fica como modo família. O mundo de Raciocínio sobrevive porque também serve a adultos em N0 a N2. O modo "em dupla" (mãe e filho do público real) vira a ponte entre as duas coisas, e a família do fundador vira o primeiro círculo, não o público.

---

## 6. Critérios de parada e de pivô

Escritos antes, como pedi em 29/11. Os números são propostas; o fundador os fixa **antes** de começar, não depois de ver os dados.

### 6.1 Teste familiar

**Parada imediata (por criança ou por mecânica), sem discussão:**

| # | Critério | Ação |
|---|---|---|
| P-1 | Qualquer episódio de resistência forte a parar (choro, briga, "só mais um" insistente) (H-J2) | Para a **mecânica** envolvida (Guardião, tesouro, Explorar) até revisão. A criança não é "o problema" (r §4.6) |
| P-2 | Medo, pesadelo, choro no Guardião, fala do guia como amigo que fica triste | Para a criança, conversa com o adulto de referência e psicólogo; revisa falas e Guardião |
| P-3 | Revelação de risco pela criança, em voz alta | Para a sessão; segue o guia do adulto (r §3.4); nada é registrado no app |
| P-4 | A criança quer parar o teste e hesita por causa do pai ou do tio | Encerra a participação dela, sem custo, e alguém que não o fundador confirma com ela |
| P-5 | Comparação que machuca entre irmãs ou primas | Remove o que permitiu comparar (tela, conversa, aparelho compartilhado) |
| P-6 | Qualquer dado de Perfil de menor detectado saindo do aparelho | Para o teste inteiro até correção e novo teste de I35 |

**Pivô de desenho (ao fim do teste, lido por alguém de fora antes do fundador):**

| # | Se... | Então... |
|---|---|---|
| V-1 | Teste da moldura: sem moldura dá no mesmo | Corta orçamento de arte e mecânica; esforço volta ao conteúdo e à espinha adulta |
| V-2 | Maioria fala do tesouro e não do que aprendeu | Retira o tesouro como objeto na tela; fica só a ação fora da tela (h §6.2) |
| V-3 | Nenhuma ação fora da tela relatada (H-J3) | O jogo está fechado em si. Reescrever os fins de mundo antes de qualquer mundo novo |
| V-4 | H-J5: alguma criança acha que as falas são citações reais | Rótulo de "fala imaginada" mais forte, ou menos falas imaginadas, antes de qualquer público |
| V-5 | Os adultos da família se sentem infantilizados (H-J6) | O mundo adulto não usa a moldura infantil; "jornada sóbria" vira padrão para adulto |

**Fim do teste:** na data marcada (3 a 4 semanas), sem prorrogação. O critério de saída de h §6.6 vale: bloqueantes corrigidos, hipóteses respondidas, custo por célula medido. **O teste não termina em "as crianças amaram, vamos lançar."**

### 6.2 Deriva de missão

O indicador de h (60% do esforço para P1–P4, revisto todo mês por alguém de fora) é bom, mas é **brando**: depende de o fundador medir o próprio esforço, e dois meses é tempo demais para quem constrói sozinho. Proponho mantê-lo e acrescentar **gatilhos duros, datados**:

| # | Gatilho | Consequência |
|---|---|---|
| D-1 | No fim de P8, nenhum adulto do público real usou o app (FJ-10 não cumprido) | P9 **não** decide fase 2 da matriz nem mundo infantil novo. A próxima etapa é só a fase 0 com adultos |
| D-2 | No fim de P8, a fatia adulta de 7 dias não está pronta para teste | Congela qualquer feature infantil nova até ela estar |
| D-3 | Qualquer uso público (post, apresentação, captação) de imagem, relato ou dado do teste familiar | Viola f §1.2; o fundador declara por escrito e retira. É o sinal mais precoce de que o jogo virou a marca |
| D-4 | Qualquer métrica de uso (sessões, minutos, aberturas, soma de XP) aparece como sucesso em relatório ou conversa de equipe | Retira a métrica; revisão de I46 com alguém de fora |
| D-5 | 90 dias a partir de hoje (até 06/03/2027) sem nenhum adulto do público real tendo usado uma Lição | Pausa todo desenvolvimento novo até a fase 0 acontecer. Isso protege também contra o modo de fracasso "paralisia por governança" |
| D-6 | Indicador de h abaixo de 60% em **um** mês (não dois) | Revisão com alguém de fora no mês seguinte; abaixo pelo segundo mês, pausa infantil (como h) |

### 6.3 O pivô honesto

Se, ao fim de P9, o que deu certo for o jogo familiar e o que não andou for a escola de adultos, há duas saídas honestas e uma desonesta:

- **Honesta 1:** o fundador assume que a escola de adultos é o Evolum e põe a energia lá, mesmo com retorno mais lento. O jogo familiar fica como modo.
- **Honesta 2:** o fundador assume que o que ele quer construir agora é um jogo educativo para famílias. Então **separa**: outro nome ou outro projeto, outra missão escrita, outra governança. O Evolum, como escola da vida, fica pausado ou passa para outras mãos.
- **Desonesta:** manter a missão de adultos no papel e construir o jogo infantil na prática. Esse é o desfecho que a gravidade produz sozinha, e é o único que eu recomendo evitar sem reservas.

---

## 7. A governança da síntese é proporcional?

### 7.1 O critério

Repito o de 29/11: **não servir por excesso de escrúpulo também é falha moral.** Mas agora há crianças, e o erro com criança custa mais. A pergunta não é "muita ou pouca governança?", e sim: **cada regra protege quem, de quê, e quando?**

Três tipos:
- **Protege as crianças do teste agora.** Tem de existir antes da primeira sessão.
- **Protege o produto no futuro.** Deve existir em código se for barata agora e cara depois; senão, pode esperar.
- **Protege contra o olhar de fora** (jurídico completo, sete ADRs, revisor de clássicos). Pode esperar até haver alguém de fora.

### 7.2 Três degraus

**Degrau A — mínimo para começar o teste com a família (proporcional e suficiente):**

1. Nenhum dado de Perfil de menor sai do aparelho: I35 com teste; build do teste sem DSN do Sentry; `family_mode` desligado em produção com teste. (Barato, e é a regra que mais importa no futuro.)
2. Ajuda infantil e jovem revisada por psicólogo com CRP de infância, offline, sem personagem, sem registro (I36). (Barato, alto risco se faltar.)
3. Conteúdo infantil sem crise, violência, perdão, luto, corpo, fé ou emoção (I37), conferido à mão pelo fundador e por mais um adulto. O lint Nível 0 pode vir depois.
4. Guardião sem perda e tesouro fixo (I39, I40) **no código**, porque é aí que o desenho nasce. O lint de conteúdo pode ser checklist no teste.
5. Falas dos guias conferidas contra a lista de d2, d3 e r (numerologia, citações falsas, "segredo", "melhor amigo"). Checklist no teste; lint Nível 0 antes de público.
6. PIN para os Perfis adultos do aparelho (I47).
7. Termo simples assinado pelos pais **de cada** criança (das sobrinhas, os pais delas) e assentimento colhido por outro adulto. Uma página, não um contrato.
8. Pré-registro de uma página: hipóteses, limiares, critérios de §6.1, data de fim, quem lê os resultados.
9. Guia do adulto de uma página (r).
10. Segundo observador em parte das sessões.

**Degrau B — antes de qualquer criança fora da família:** conferência jurídica (ECA, LGPD art. 14, Lei 15.211/2025 [V]); lint Nível 0 de falas (I42), de conteúdo por faixa (I37) e de acaso (I40); ADR `perfis-de-menores.md`; revisor de clássicos (`history`) nomeado; educador cristão de crianças consultado, se houver fé infantil; nova rodada curta do conselho com r e h.

**Degrau C — antes do público:** todo o resto de f §2 e §7.1; os demais ADRs; orçamento de arte no CI com arte final; política sobre IA no ateliê.

### 7.3 O que eu tiraria do caminho do teste familiar

- **Sete ADRs antes de P8.** Basta um (`perfis-de-menores.md`), porque é o único que fixa uma fronteira de dados. Os outros descrevem desenhos que o teste ainda pode mudar. Escrever ADR de mapa antes de saber se o mapa serve (teste da moldura) é decidir antes de aprender.
- **Conferência jurídica como portão para jogar com as próprias filhas em casa.** Com tudo no aparelho, sem coleta, sem publicação e sem fim econômico, o tratamento de dados por pessoa natural para fins particulares tende a ficar fora da LGPD (art. 4º, I) [V]. A conferência é proporcional para as **sobrinhas** (outros responsáveis) e para **qualquer publicação**. Para as filhas, o termo simples basta. Isso precisa de confirmação de jurista, mas não deve bloquear o teste de papel (§7.4).
- **Template composto, modo Explorar e Brincar no teste.** Não testam hipótese nova que o teste da moldura não teste melhor. Depois.

### 7.4 O que eu poria antes de tudo, e que não custa governança

**Um teste de papel nesta semana.** c já propôs protótipo em papel da Casa, de um mundo e do Guardião. Com as filhas, numa mesa, com folhas desenhadas e o fundador fazendo de "app", em uma tarde, sem código, sem dado, sem portão além do bom senso de pai. Testa H-J1 (encanto) e H-J5 (ficção × citação) em parte, e o teste da moldura em versão grosseira.

E, **na mesma semana, uma conversa com um adulto do público real** sobre a fatia de Renovar a Mente, também em papel. Duas conversas, uma de cada lado. É o gesto mais barato que existe contra a deriva, e é exatamente o que o conselho ainda não fez.

### 7.5 Juízo

A síntese f é **cuidadosa e, item por item, defensável**. O problema é o conjunto e a ordem: ela trata um teste caseiro com a mesma armadura de um lançamento. A consequência provável não é segurança maior; é o teste começar tarde e o fundador, cansado da espera, encurtar os portões que importam junto com os que não importam. **Governança proporcional é a que se cumpre.** Dez itens que se cumprem protegem mais do que trinta que se contornam.

---

## 8. A voz do D2 nesta rodada

d2 é, de novo, a voz que mais muda o fim, e não só o desenho.

**Concordo e levo mais longe:**

| Tese do d2 | Como entra aqui |
|---|---|
| "O mundo dado antes de ser jogado" (§0) | É a forma teológica de I38 e I40, e também a filosófica: a graça vem antes do mérito, a descoberta antes do prêmio. Sustenta o teste da moldura: se o mundo é dado, a moldura é enfeite, e enfeite pode sair |
| "Querer, sim; precisar, não" (§2.3, Jo 3:30) | Aceito (§3.2) e acrescento as três condições que a tornam verificável |
| Prazer que termina (festa) × prazer que prende (captura) | É a mesma distinção de Aristóteles e de r. Eu a uso como critério de parada P-1 |
| "Pão e circo" para o público pobre (§2.3 item 4) | É o argumento mais forte desta rodada a favor da espinha adulta. O jogo é a porta; a Trilha de direitos e de dinheiro é a casa. Se só houver porta, é circo |
| A Camada de fé, o lugar menos jogo, de propósito (§7.6) | Aceito, com a condição da contradição 5: menos jogo não pode ser menos beleza |
| Pascal cedo, para não ensinar que "o saber é grego e a fé é outra coisa" (§3.6) | f adia por capacidade. Concordo com o adiamento **no teste**, não depois dele |

**Onde divirjo do d2:**

1. **d2 retira "qualquer leitura de que o encanto é, por si, um problema".** Concordo quanto ao encanto. Mas o problema nunca foi o encanto; foi **onde a energia do projeto vai morar**. Um encanto inocente pode, ainda assim, deslocar o fim por pura atração de esforço. d2 trata o risco como teológico (captura); eu o trato também como econômico (horas de uma pessoa só).
2. **d2 não trata a amostra.** O teste é com as filhas de um pai cristão. A Camada de fé infantil, quando vier, será testada primeiro com quem já a quer. Antes de qualquer conclusão sobre "fé para crianças", é preciso ouvir pais de outra fé e sem religião (FJ-05 depende disso, não só da escolha do responsável).

---

## 9. Recomendações, em ordem de prioridade

1. **Datar a espinha adulta e a fase 0.** A fatia de Renovar a Mente e a escuta de 5 a 8 adultos do público real terminam no mesmo prazo do teste familiar (gatilhos D-1, D-2, D-5). Sem isso, a deriva é o cenário mais provável.
2. **Começar pelo papel, dos dois lados, nesta semana** (§7.4). Uma tarde com as filhas; uma conversa com um adulto do público real.
3. **Reduzir os portões do teste familiar ao Degrau A** (§7.2). O resto vai para B e C. Um ADR só antes de P8.
4. **Fazer o teste da moldura** (§3.3) dentro do teste familiar, e deixar o resultado decidir o orçamento de arte.
5. **Ler a decisão 6 como "conteúdo gostoso", não como "app com cara de jogo".** As respostas do fundador (orgânico, uma metáfora, XP fora da tela) já apontam para isso. m e n reconciliam f com elas.
6. **Decidir o destino do ledger** (§3.5) **[F, com b]**: mecanismo da Árvore, sim; métrica interna, não.
7. **Aceitar a frase da missão** de d2 e f **[F]**: "O Evolum pode ser uma alegria, nunca uma dependência." Proponho anexar a ela, no guia de conteúdo, o teste de c como critério operacional: "se a pessoa fechar o app e só voltar daqui a um mês, ela perdeu algo ou sente que deve algo?". É a versão para o produto inteiro do teste dos 30 dias de d2.
8. **Critérios de §6.1 e §6.2 no pré-registro**, com leitura dos resultados por alguém de fora **antes** do fundador.
9. **Decidir agora qual propósito ganha a hora quando o tempo faltar** (§4, fecho) **[F]**. Recomendação: a escola de adultos.
10. **Se o pivô vier, que seja por decisão** (§6.3): separar projetos e reescrever a missão, nunca deixar um virar o outro em silêncio.

---

## 10. Síntese

O fundador quer que as filhas gostem do que ele está construindo. Isso é bom, e é humano. O conselho respondeu com cuidado: nenhum anzol, nenhum dado de criança fora do aparelho, nenhum chefe que pune, nenhum tesouro sorteado. Do ponto de vista ético estreito, o desenho está protegido. O risco que sobra é outro: **o Evolum ser bem-sucedido em algo que não é a sua missão.** "Querer, sim; precisar, não" é verdade, mas só se sustenta se o prazer morar no conteúdo, se cada sessão mandar a pessoa para fora e se nenhum número de uso virar sucesso. O jogo pode ser a porta; a casa continua sendo o adulto que a escola deixou para trás. Por isso: menos portões para a família, mais calendário para o público real, um teste que diga se a moldura serve, e a coragem de, se for o caso, chamar de outro nome aquilo que vier a ser outra coisa.
