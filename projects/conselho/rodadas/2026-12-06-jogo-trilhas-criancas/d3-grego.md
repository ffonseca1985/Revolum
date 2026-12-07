# Parecer d3 (Filósofo grego): Trilhas de filosofia e raciocínio, personagens gregos, chefe e honra digital

> **Papel:** conselheiro d3, filósofo grego (Sócrates, Platão, Aristóteles, Stoa).
> **Data:** 06/12/2026.
> **Pergunta respondida:** como fazer uma Trilha de filosofia e uma de raciocínio para crianças, jovens e adultos; como usar Sócrates, Platão, Aristóteles e Pitágoras como personagens-guia sem anacronismo, citação inventada nem caricatura; como o chefe pode ser um desafio dialético (elenchos) e não um inimigo; e como meu alerta sobre honra digital (parecer d3 §3.3, Ética a Nicômaco I.5) se aplica a mapa, chefe e tesouro; e, a pedido do orquestrador, como a decisão 6 (o app também é entretenimento) muda essas recomendações (§8).
> **Fontes lidas:** `rodadas/2026-12-06-jogo-trilhas-criancas/00-pergunta-e-decisoes.md` (inteiro); meu parecer `d3-grego.md` (§1.6, §3.1 a §3.5, §4, §5, §6, §8); `docs/foundation/politica-de-fontes.md` (inteiro); `docs/foundation/constitution.md` (regra 6); `n-especificacao-implementacao.md` (glossário de `activity_kind`, RF-12, RN-05, RN-25, §9.2 Dias 2, 3 e 6); `AGENTS.md` (invariantes Nível 0 e §11).
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H] hipótese, [V] conferir na fonte, [F] decisão do fundador, [D2] recomendação do teólogo. Cito livro e passo só quando tenho segurança; o que é leitura minha está dito.

---

## 0. Tese em uma frase

Os gregos servem ao Evolum como **método de perguntar e de raciocinar**, não como oráculos com frases prontas. Por isso os personagens-guia devem **fazer perguntas** muito mais do que dar respostas, cada fala deve dizer se é **texto antigo com referência** ou **fala imaginada**, o chefe deve ser **uma afirmação a examinar**, e não uma pessoa a derrotar, e o tesouro deve ser algo para **usar fora da tela**, e não um troféu para exibir.

---

## 1. Primeiro, a pergunta antes da resposta: o que se quer formar?

Pergunto como sempre: habilidade, hábito, juízo ou fé?

| Trilha | O que forma | Regime (f §1.4; spec RN-05, RN-25) | XP |
|---|---|---|---|
| **Raciocínio** | Habilidade (technē): contar, padrões, razões, se-então, achar a contradição, conferir uma prova | `techne`, Itens `knowledge` com gabarito | Sim, pelas regras atuais (valor fixo, teto, só `knowledge`) |
| **Filosofia** | Hábito de perguntar e juízo (início de phronēsis) | `ethos`, com Itens `knowledge` só onde há gabarito real (ex.: "qual destas frases é um contraexemplo?") e `discernment` nas perguntas de sentido | Só nos Itens `knowledge`. **Nunca** pela resposta a "o que é justiça?" |

Duas consequências:

1. **A Trilha de filosofia não pode virar quiz de filósofos.** Saber que Aristóteles foi aluno de Platão é informação; saber perguntar "como você sabe?" é o que se quer. O risco do Fedro (meu parecer §2.1) cresce com o jogo: o placar puxa para o que é fácil de corrigir. Regra proposta: em cada Lição de filosofia, a parte que vale é a pergunta levada para casa, e ela não vale ponto.
2. **A idade muda o que é possível.** Aristóteles diz que o jovem não é ouvinte adequado das lições de política e ética, por falta de experiência da vida (EN I.3), e que jovens podem ser bons em geometria mas não são prudentes (EN VI.8). Leio isso assim: para crianças, **raciocínio pode ir fundo; filosofia moral deve ficar no perguntar e no distinguir**, sem pretender formar prudência. E Aristóteles também diz que faz grande diferença ser habituado desde jovem (EN II.1). Logo, para crianças, o que importa é o **hábito** de perguntar e de dar razões, não a teoria.

---

## 2. Os personagens-guia: fidelidade, anacronismo e caricatura

### 2.1 O problema de fundo: ninguém sabe o que esses homens "diriam"

- **Sócrates não escreveu nada.** Todo "Sócrates" que conhecemos é o de Platão, o de Xenofonte ou o de Aristófanes (que zomba dele em *As Nuvens*). O Sócrates do Evolum será um quarto retrato. Isso não é problema, desde que seja dito.
- **Pitágoras também não deixou nada escrito.** Aristóteles fala dos "chamados pitagóricos" (Metafísica I.5), e as biografias que o tornaram lendário (Porfírio, Jâmblico, Diógenes Laércio) são de séculos depois. Grande parte do que se diz dele é lenda.
- **Platão e Aristóteles escreveram muito**, mas Platão escreveu diálogos, e não é simples dizer quando um personagem fala por ele.

Conclusão: **todo personagem é uma recriação**. O que precisamos garantir é que a recriação não atribua aos antigos o que eles não disseram.

### 2.2 Regra de três camadas para cada fala

Proponho que toda fala de personagem histórico, no conteúdo, declare uma destas três camadas (campo no schema de conteúdo, por exemplo `speech_kind`):

| Camada | O que é | Como aparece na tela | Exige |
|---|---|---|---|
| `source` | Paráfrase fiel de um passo localizável | Pequena referência visível ("Platão, *Mênon*") | `reference` com obra e passo; assinatura de revisor com formação em clássicos [F] |
| `biographical` | Fato de vida razoavelmente seguro (ex.: Sócrates foi condenado em Atenas em 399 a.C.) | Sem marca especial | Fonte no PR |
| `imagined` | Fala escrita pelo Evolum, no espírito do método | Rótulo discreto "fala imaginada" ou um ícone explicado uma vez | Nunca entre aspas como citação; nunca com referência |

E três proibições, testáveis por lint e por revisão:

1. **Nenhuma frase entre aspas atribuída a um autor sem `reference`.** É a mesma regra da política de fontes para versículos (I15, RN-53), estendida aos clássicos.
2. **Nenhuma das citações falsas famosas.** Lista inicial para o lint de termos (a completar com o revisor):
   - "Somos o que repetidamente fazemos; a excelência, portanto, não é um ato, mas um hábito." É de Will Durant, resumindo Aristóteles, não de Aristóteles.
   - "Só sei que nada sei." É fórmula tardia. O passo real (Apologia 21d) diz algo mais modesto e mais interessante: Sócrates não pensa saber o que não sabe. Use a versão fiel.
   - "Conhece-te a ti mesmo" como frase de Sócrates. Era inscrição do templo de Delfos; Sócrates a retoma, não a inventa.
   - "Educar a mente sem educar o coração não é educação", atribuída a Aristóteles: não conheço passo que a sustente [V].
   - "Que não entre aqui quem não sabe geometria" na porta da Academia: a fonte é muito tardia [V]. Se entrar, como lenda rotulada.
3. **Nenhum personagem fala com autoridade sobre o mundo de hoje.** Sócrates não explica o Pix nem a taxa de juros. Isso seria anacronismo e, pior, empréstimo de autoridade: a criança aceitaria o fato porque "Sócrates disse".

### 2.3 Como evitar o anacronismo sem perder o encanto

Há dois desenhos possíveis. Recomendo o segundo.

- **(a) O sábio que viaja no tempo** e comenta o celular. Divertido, mas obriga o personagem a opinar sobre o presente, e cada opinião vira anacronismo ou ventriloquismo.
- **(b) A criança visita o mundo dele e traz o problema dela.** O mapa tem a Ágora, a Academia, o Liceu, a oficina de cordas de Pitágoras. O personagem não sabe nada do Pix; **ele pergunta**: "Esse 'Pix' de que você fala, como você sabe que a mensagem é mesmo da sua tia?". O conteúdo moderno vem da Lição (fato, assinado pelo revisor do domínio); o personagem traz só o **método**. Isso é fiel ao Sócrates de Platão, que quase sempre pergunta, e respeita a política de fontes (filosofia como método, rotulada).

### 2.4 O que cada um pode dizer (e o que não pode)

| Personagem | Pode fazer e dizer (fiel) | Não pode | Cuidado de caricatura |
|---|---|---|---|
| **Sócrates** | Perguntar "o que é X?"; pedir um exemplo e depois buscar o contraexemplo; admitir que não sabe (Apologia 21d); dizer que a vida sem exame não vale ser vivida (Apologia 38a), com referência; o episódio do *Mênon* (82b–85b) em que um menino escravo, só respondendo perguntas, descobre como dobrar a área de um quadrado | Dar sentenças morais prontas; falar do seu *daimonion* ou de deuses como guia (fora da política de fontes); humilhar o interlocutor | Não é o velhinho que sempre ganha. No *Mênon* e no *Eutífron* a conversa termina sem resposta. Mostrar isso: **ele também fica sem saber**. A morte dele (cicuta) não entra para crianças; para jovens, só com revisão do psicólogo (r) [H] |
| **Platão** | A alegoria da caverna (República VII, início do livro), contada como **história e pergunta** ("e se o que vemos fossem sombras?"); escrever diálogos para pensar; fundar uma escola | Ensinar a teoria das Formas ou a imortalidade da alma como verdade (isso é doutrina, não método, e toca a fé); falar da cidade ideal como modelo | Não é "o sonhador". Também não é só "o aluno de Sócrates". Mostrar que ele **escrevia perguntas para os outros continuarem** |
| **Aristóteles** | Observar e classificar (plantas, animais, coisas da casa); "todos os homens por natureza desejam saber" (Metafísica I.1); a admiração como começo de filosofar (Metafísica I.2; também Platão, Teeteto 155d); o meio-termo entre dois excessos (EN II); que a virtude nasce do hábito (EN II.1); o silogismo simples; discordar do próprio mestre por amor à verdade (EN I.6, paráfrase; a fórmula latina "amigo de Platão, mais amigo da verdade" é posterior) | Defender a escravidão natural e a inferioridade da mulher (Política I). Isso ele **disse**, e por isso não pode ser apagado nem repetido como verdade | Não é "o homem das listas". Para jovens (13+), dizer com honestidade: **o grande pensador também errou feio**, e por isso pensamos com ele e não obedecemos a ele. Para crianças, simplesmente não pô-lo como autoridade sobre quem vale mais |
| **Pitágoras** | Pedrinhas que formam triângulos e quadrados (números figurados); par e ímpar; razões simples nas cordas (a oitava como 2:1, a quinta como 3:2), **atribuídas pela tradição**; o triângulo 3-4-5 | Dizer "eu descobri o teorema". Relações desse tipo já eram conhecidas antes dele, na Babilônia [V: tablete Plimpton 322]. Falar de transmigração das almas, de números sagrados ou de regras da sua irmandade religiosa | A honestidade é a lição: **"chamam pelo meu nome, mas outros sabiam antes de mim"**. E a história dos martelos do ferreiro é lenda, e fisicamente errada [V]: ótimo chefe de raciocínio ("essa história pode ser verdade? vamos testar com copos d'água") |

### 2.5 Dois alertas que vão além dos quatro nomes

1. **Só homens, e todos da elite de uma cidade que excluía mulheres e escravos.** O fundador vai testar com as filhas e as sobrinhas. Não proponho inventar uma filósofa grega para equilibrar. Proponho: (a) dizer, para jovens, quem ficava fora da Ágora; (b) lembrar que o menino que descobre o quadrado no *Mênon* era escravo, e isso diz algo sobre quem é capaz de pensar; (c) abrir espaço para outras guias em outras Trilhas [F]. Diotima, no *Banquete*, ensina Sócrates, mas pode ser personagem criada por Platão [V]; se entrar, com esse rótulo.
2. **Filosofia não é espiritualidade concorrente** (política de fontes; manifesto: aprender com todos não é adorar com todos). Os personagens não falam de deuses, alma imortal, destino ou números divinos. Se o fundador quiser uma ponte com a fé (por exemplo, Paulo no Areópago, Atos 17), isso é decisão de outro conselheiro e de outra camada, assinada pelo revisor evangélico [D2]. Eu não a ponho na boca de Sócrates.

### 2.6 Quem assina

A política de fontes diz que filosofia é assinada pelo Editor. Para um **banco de falas de personagens históricos**, isso é pouco: o erro mais provável é de atribuição, e o Editor não tem como conferir. Recomendo um revisor com formação em filosofia antiga ou letras clássicas para as falas `source` [F]. As `imagined` podem ficar com o Editor, porque se declaram imaginadas.

---

## 3. Trilha de filosofia: o que ensinar, para que idade, com que prática fora da tela

Princípio geral: o app **prepara a pergunta**; a conversa acontece **fora**, com um adulto ou com irmãos e primos. Para crianças, esse é também o modo seguro (supervisão de adulto, nada sai do aparelho). Uma referência real e útil é a tradição de "filosofia para crianças" de Matthew Lipman, com a "comunidade de investigação" [V: conferir métodos e evidência antes de citar].

| Faixa | O que ensinar | Formato no app | Prática fora da tela |
|---|---|---|---|
| **6 a 8** (com adulto lendo junto) | Admirar-se ("por que será?"); distinguir (é igual ou parecido? é justo ou só é a regra?); dar uma razão ("por quê?") | História curta com um personagem que pergunta; 2 ou 3 escolhas com figura; sem texto livre | **Pergunta do jantar**: o app mostra uma pergunta ("um amigo pode ser um bicho?"); a família conversa; nada é registrado. **Teatro de sombras da caverna** com lanterna e as mãos (República VII) |
| **9 a 12** | Definir e buscar contraexemplo; fato × opinião × suposição (liga com o Dia 6 adulto, "Pensamento não é fato"); "como você sabe?"; meio-termo entre dois excessos (coragem entre medo de tudo e não ter medo de nada) | Mini-diálogo socrático ramificado, escrito à mão, sem IA (meu parecer §5.4), terminando em pergunta aberta; Itens `knowledge` para reconhecer contraexemplo; 1 `discernment` no máximo (RN-25) | **Caça ao contraexemplo**: durante a semana, achar um caso que derruba uma regra dita em casa ("todo pássaro voa"). **Caminhada de conversa** com um adulto, à maneira do Liceu [V: a ligação do nome "peripatético" com ensinar caminhando é tradição] |
| **13 a 17** | O elenchos completo; premissa e conclusão; falácias comuns; deliberação em casos (meu parecer §5.5); trechos curtos reais e rotulados: Apologia, a caverna, EN II | Casos de deliberação com razões a favor e contra; leitura de trecho curto com 3 perguntas; o chefe dialético (§5) | **Diálogo em dupla** (philia): os dois defendem a posição contrária à sua por 5 minutos e depois dizem o que aprenderam. **Exame da noite falado**, não escrito, se a pessoa preferir |
| **Adultos** | O que já está na spec: `discernment`, exame do dia, uma lição socrática em aporia | Sem mudança | Círculos de pequenos grupos já previstos |

Fora da Trilha de filosofia para menores, em linha com a recomendação do orquestrador: crise, violência, perdão, morte de Sócrates (para menores de 13), escravidão e guerra como tema central. Para 13 a 17, escravidão e exclusão entram **como fato histórico e pergunta**, não como caso pessoal.

Para crianças, o exame da noite **não é escrito nem guardado**: é uma conversa de 2 minutos com o adulto, com as perguntas na tela. Isso resolve a dúvida [H] do meu parecer anterior (escrita reflexiva × voz) do jeito mais simples para essa idade, e preserva I11 e I12.

---

## 4. Trilha de raciocínio: o que ensinar, para que idade, com que prática fora da tela

Aqui o jogo pode ser mais jogo, porque há gabarito. Platão defende a aritmética no currículo por ela levar a alma a pensar, não pelo uso no comércio (República VII); leio isso como apoio a tratar o raciocínio como treino de atenção e de rigor, sem prometer "aumento de inteligência" (Constituição, regra 6).

| Faixa | O que ensinar | Guia | Prática fora da tela |
|---|---|---|---|
| **6 a 8** | Contar e agrupar; par e ímpar; padrões que se repetem; "se chove, então..." | Pitágoras e as pedrinhas | **Pedrinhas no chão**: montar triângulos (1, 3, 6, 10) e quadrados (1, 4, 9, 16). Curiosidade verdadeira: "cálculo" vem do latim *calculus*, pedrinha |
| **9 a 12** | Números figurados; razões e proporções; triângulo 3-4-5; silogismo simples ("todo... / algum... / então..."); classificar por critério | Pitágoras; Aristóteles classificador | **Barbante com 12 nós** fazendo um canto reto (3-4-5). **Copos com água** para ouvir que metade da coluna soa uma oitava acima [V: conferir com o matemático (p) e com um músico a montagem que funciona]. **Classificar** objetos da casa por dois critérios diferentes e ver que a classificação muda |
| **13 a 17** | O quadrado do *Mênon* (dobrar a área pela diagonal); prova por contradição; por que √2 não é razão de inteiros (a história de Hípaso é lenda, rotular); falácias formais; conferir uma prova | Sócrates (no *Mênon*), Pitágoras, Aristóteles | **Papel e tesoura**: recortar e remontar quadrados para ver a diagonal. **Detetive de argumentos**: achar o erro de raciocínio numa propaganda ou mensagem real da semana (liga com golpes, Dia 6 adulto) |

Regras que já valem e não mudam: correção por código determinístico (I15, motor de Itens da E3), cronômetro desligado (I27), XP de valor fixo (I3). O pedido ao matemático (p) é conferir cada afirmação histórica de matemática; eu respondo pela parte grega.

---

## 5. O chefe como elenchos, não como inimigo

### 5.1 O que é elenchos, e o que ele não é

No Sócrates de Platão, o elenchos examina **uma afirmação** que o interlocutor faz com segurança, mostrando que ela entra em contradição com outras coisas que ele também aceita. O alvo é a afirmação, e o ganho é dos dois: quem perde a falsa certeza ganha a pergunta. Platão distingue isso da **erística**, a arte de vencer discussões a qualquer preço, que ele ridiculariza no *Eutidemo*.

Esse é o risco principal de um "chefe filosófico" para crianças: **ensinar erística**. Uma criança que aprende a "pegar o outro no erro" pode usar isso para humilhar a irmã no jantar. E o próprio Sócrates conta que ganhou inimigos ao expor quem se julgava sábio (Apologia, 21c–23a). Não copiar essa parte.

### 5.2 Desenho proposto

- **O chefe é uma afirmação, não uma criatura.** Exemplos: "Coragem é nunca ter medo." "Quem tem mais coisas é mais feliz." "Se todo mundo compartilha, é verdade." "Essa história dos martelos de Pitágoras é verdadeira." O interlocutor pode ser um personagem confiante, inspirado em figuras dos diálogos (Eutífron, Mênon), mas **simpático**, nunca vilão, nunca ridicularizado. Os sofistas reais (Protágoras, Górgias) eram pensadores sérios; o retrato hostil é de Platão. Não fazer deles monstros.
- **Como se "vence":** achar um contraexemplo, mostrar a contradição, **ou** chegar honestamente a "não sei, e agora quero saber" (aporia). As três saídas têm o mesmo valor e a mesma tela de chegada. "Não sei" é uma vitória, como pedi no meu parecer (§5.4).
- **Depois do chefe, o interlocutor vira companheiro.** Fala imaginada no fim: "Eu tinha certeza. Agora tenho uma pergunta melhor. Vem comigo procurar?". Isso ensina que o outro não é derrotado, é ganho para a conversa (philia).
- **Pergunta de volta à criança:** "O que você aprendeu com quem pensava diferente?". Esse é o fechamento obrigatório do chefe de filosofia.
- **Na Trilha de raciocínio**, o chefe é **um problema** (o quadrado do *Mênon*, o triângulo com barbante), com dicas graduadas escritas à mão, sem vida, sem relógio e sem perda.

### 5.3 Regras que o chefe não pode quebrar

| Regra | Por quê |
|---|---|
| Não bloqueia nada: o mundo seguinte abre mesmo sem enfrentar o chefe | I1 |
| Não há derrota, vida, energia ou perda; "não deu" e "não sei" não custam nada | I4 |
| No chefe de filosofia, nenhum XP pela resposta, porque é `discernment` | RN-05, RN-25 |
| No chefe de raciocínio, XP fixo pelas regras existentes, igual ao de qualquer Lição | I3 |
| O texto do chefe é escrito e revisado; nada gerado | I15 |
| Para menores, o chefe nunca é sobre a vida da própria criança ou da família | I12 e decisão de menores |

---

## 6. Honra digital (EN I.5) aplicada a mapa, chefe e tesouro

Retomo o argumento. Aristóteles recusa a honra como bem supremo porque ela depende mais de quem a dá do que de quem a recebe (EN I.5). Num jogo, quem dá a honra é o próprio jogo. Se mapa, chefe e tesouro existirem para **ser vistos**, o produto ensina a fazer as coisas pelo aplauso, que é o contrário do que o ato virtuoso exige (escolher o ato por ele mesmo, EN II.4).

Mas há uma nuance importante para crianças. Aristóteles aceita que a educação comece com prazer e dor (EN II.3; X.9), e que o hábito se forma desde cedo (EN II.1). Logo, **algum encanto é andaime legítimo**. A questão é para onde o andaime aponta: para o próprio ato e para o mundo fora da tela, ou para o símbolo.

| Elemento | Vira honra digital quando... | Fica sadio quando... |
|---|---|---|
| **Mapa** | Mostra percentual grande, compara com outros, tem áreas trancadas, ou apaga o caminho quando a pessoa some | É **memória do caminho**: onde estive, o que descobri, em que ordem. Tudo visitável (I1); dificuldade sugerida, não barreira; nada regride (como a Árvore, I5). Para uma família com várias crianças no mesmo aparelho, **nenhum mapa ao lado do outro** |
| **Chefe** | Tem troféu de "vencedor", tela especial só para quem acertou, contagem de chefes derrotados | A chegada é igual para contraexemplo, contradição e aporia (§5.2). Nenhum contador de chefes. O reconhecimento é o personagem que vira companheiro |
| **Tesouro** | É sorteado (proibido, I3); é item de status para exibir; vem em coleção com espaços vazios à mostra, que puxam para completar [H: efeito de compulsão, pedir ao psicólogo (r)] | É **fixo e anunciado antes** ("neste mundo há o barbante de 12 nós"); é algo para **usar fora da tela**: uma pergunta para o jantar, um experimento (copos, pedrinhas, sombras), um cartão de prática, um trecho curto e fiel de um texto antigo com referência. O tesouro melhor é o que a criança **leva para a mesa da família** |

Três regras práticas, todas testáveis:

1. **Nenhum elogio à pessoa ("você é inteligente", "você é um filósofo").** O personagem nomeia o que a criança **fez** ("você achou o caso que derruba a regra"). Isso também respeita o alerta do meu parecer sobre rótulos (§2.3).
2. **A honra que vale é a de quem convive.** O fim de cada mundo sugere: "Mostre o tesouro para alguém da sua casa e faça a pergunta". O reconhecimento passa a vir de uma pessoa, não do placar. É o mais perto de philia que um app pode chegar.
3. **Nenhum símbolo de Trilha vira insígnia de identidade.** O símbolo e a cor de cada Trilha (decisão 3) marcam o **assunto**, não a pessoa. Nada de "você é da casa da filosofia".

---

## 7. "Conhecer a pessoa antes de tudo" (decisão 2), lido por um socrático

Concordo com a intenção e repito o alerta do meu parecer (§2.3): **um questionário de entrada não é autoconhecimento**, e o resultado nunca deve virar rótulo. Proponho:

- A entrada **sugere** Trilhas e a pessoa (ou o adulto, para a criança) **escolhe**; trocar é sempre fácil e não custa nada.
- Perguntar interesses e objetivos em escolhas simples, sem texto livre (I12) e sem nada que pareça teste de capacidade para crianças.
- O "o que já sabe" se mede com **um ou dois problemas de raciocínio** com gabarito, não com autoavaliação. Em filosofia, não há nível de entrada: todo mundo começa perguntando.
- Tudo fica no aparelho, sem Conta para menores, como recomendou o orquestrador.
- Depois de algumas semanas, a pergunta volta: "o que você queria aprender? continua querendo?". Essa revisão é o autoconhecimento de verdade, e é dela.

---

## 8. Decisão 6: "o app também é entretenimento, não só lição de casa"

### 8.1 O que os gregos diriam: concordo, com uma distinção

O fundador tem razão, e os gregos estão com ele. Platão diz que o homem livre não deve aprender nada como escravo, que o estudo forçado não fica na alma, e que as crianças devem ser educadas **brincando** (República VII, 536d–537a). Nas *Leis* (livro I) há a ideia de que a criança aprende a futura arte por meio do jogo [V: conferir o passo exato]. Portanto, querer que a pessoa abra o app **com prazer** não contradiz a paideia; é a paideia.

A distinção que importa vem de Aristóteles, e é a que separa um bom jogo de uma armadilha:

- **Prazer que nasce da própria atividade.** Para Aristóteles, o prazer acompanha e completa a atividade bem feita (EN X.4–5): o prazer de resolver o quadrado do *Mênon* está em resolvê-lo. Esse prazer **cresce com a competência** e leva a pessoa a querer a coisa por ela mesma (o alvo de EN II.4).
- **Prazer acoplado de fora.** Prêmio sorteado, sequência a não perder, contador que pede para completar. Esse prazer não está na atividade; está no gancho. Ele **cresce com a dependência**, não com a competência.
- **Diversão como fim.** Aristóteles diz que seria absurdo trabalhar e sofrer a vida inteira para se divertir; a diversão é descanso em vista da atividade séria, e cita Anacársis: brincar para depois agir com seriedade (EN X.6). Leio assim: entretenimento é legítimo como **descanso e como porta**, não como o fim do produto.

Regra que proponho para a decisão 6: **todo prazer do Evolum deve estar dentro da atividade (descobrir, resolver, ouvir a história, fazer o experimento), nunca colado nela de fora.** Isso é testável no checklist de PR: "se eu tirar esse elemento, a atividade fica menos interessante ou só menos viciante?". Se for só menos viciante, sai.

### 8.2 Como a decisão 6 muda as minhas recomendações

| Recomendação deste parecer | Mudança |
|---|---|
| Personagens perguntam mais do que respondem (§2.3) | **Mantida, mas com mais humor e cena.** Sócrates pode ser engraçado (nos diálogos ele é irônico e brincalhão); Pitágoras pode errar o experimento dos martelos de propósito para a criança descobrir. O encanto vem da história e do mistério, não de recompensa |
| Chefe como afirmação a examinar (§5) | **Mais jogo, mesmo princípio.** Chefe pode ter cenário, música própria, vários "golpes" (cada afirmação nova do interlocutor) e uma reviravolta no fim. Continua sem vida, sem perda, sem troféu, sem XP na filosofia |
| Tesouro para usar fora da tela (§6) | **Mantida.** Mas o tesouro pode ser lindo na tela (animação de descoberta) antes de mandar a pessoa para fora. Beleza é legítima; o que não pode é sorteio nem coleção que pressiona |
| Mapa como memória (§6) | **Mais vivo.** Mundos podem ter segredos fixos para quem explora (um atalho, uma conversa extra com o personagem), porque explorar é prazer da atividade. Segredo **fixo e o mesmo para todos**, nunca aleatório (I3) |
| Trilha de raciocínio (§4) | **É onde a decisão 6 rende mais.** Quebra-cabeças de pedrinhas, cordas e diagonais são jogos de verdade, com o prazer dentro. Recomendo que a primeira fatia jogável da Revisão 3 venha dela |
| Sessões que terminam (meu parecer anterior §7.9) | **Mantida.** Cada mundo tem fim claro e uma tela de saída que convida a fazer algo fora ("vá buscar 10 pedrinhas"). Pode-se jogar de novo à vontade, mas o app não puxa |

### 8.3 Onde a decisão 6 entra em tensão com a missão e com os invariantes

1. **"Precisar cada vez menos do app" × "querer abrir pelo prazer".** A tensão é real, mas não é contradição. Um bom livro é lido com prazer e relido por gosto, e ninguém diz que o leitor "precisa" dele. A missão fala de **precisar**, não de **gostar**. Proposta de leitura [F]: o sucesso continua sendo a pessoa agir fora da tela e não depender do app para manter suas práticas; abrir o app por gosto é aceitável, **abrir por compulsão** não é. O sinal de alerta não é "ela abriu muito"; é "ela abre e não leva nada para fora", ou "fica mal quando não abre". Para crianças, o adulto é o juiz disso, no piloto (§10).
2. **I3 (sem recompensa variável).** A pressão do entretenimento vai para o sorteio: baú surpresa, prêmio raro, roleta. Isso é exatamente o mecanismo que I3 proíbe, e a decisão 6 não o revoga. **Surpresa é permitida; acaso não.** A diferença: surpresa é uma descoberta escrita pelo autor, igual para todos e repetível (o segredo atrás da coluna do Liceu); acaso é o sistema decidir na hora se você ganha. A primeira é narrativa; a segunda é máquina caça-níquel.
3. **Sem streak.** O entretenimento costuma vir com "volte amanhã para não perder". Fica proibido. O que pode haver: o mundo **lembra** onde a criança parou e o personagem a recebe pelo nome que ela escolheu, sem contar dias e sem nada perdido (I4).
4. **Honra digital (§6).** A decisão 6 aumenta a tentação de enfeitar a criança com títulos e insígnias, porque isso diverte. Mantenho o limite: enfeite no **mundo** (o cenário muda porque você descobriu algo), não na **pessoa** (você ganhou o título de "Grande Filósofo").
5. **Filosofia como dever × filosofia como jogo.** Aqui a decisão 6 **ajuda**: Sócrates conversava no ginásio e no banquete, não na sala de aula. Uma Trilha de filosofia com cara de lição de casa trairia o próprio Sócrates. O risco oposto é tratar a pergunta como mais um nível a passar; por isso a pergunta levada para casa continua sem ponto (§1).

Em uma frase: a decisão 6 pede que o Evolum seja **gostoso como um bom jogo de quebra-cabeça e como uma boa história**, e os invariantes pedem que ele **não seja gostoso como uma máquina de prender**. As duas coisas cabem juntas se o prazer estiver dentro da atividade.

---

## 9. Onde concordo e onde divirjo da recomendação inicial do orquestrador

- **Concordo** com tudo: anti-vício (I3, sem streak, ranking, ligas, níveis nomeados), chefe sem bloqueio nem perda, tesouro fixo, menores só no aparelho e sob adulto, falas escritas sem IA, começar com 2 ou 3 Trilhas.
- **Acrescento:** (a) a regra das três camadas de fala (§2.2) e o lint de citações falsas; (b) chefe de filosofia como `discernment`, sem XP, com aporia como vitória; (c) tesouro como objeto de uso fora da tela; (d) revisor de clássicos para falas `source` [F].
- **Aponto um risco que a recomendação não nomeia:** erística. Ensinar crianças a ganhar discussões é fácil e popular; ensinar a examinar juntas é difícil e é o que queremos.
- **Proponho, para começar, duas Trilhas e não três:** Raciocínio (Pitágoras, Aristóteles, Sócrates no *Mênon*) e Filosofia (Sócrates, Platão, Aristóteles). Elas compartilham personagens, o que reduz o custo de escrita e revisão, e se ligam no *Mênon*, onde a geometria e a pergunta socrática são o mesmo episódio.

---

## 10. O que o piloto familiar precisa observar (fora do app, sem placar)

O fundador vai observar a própria família. Isso é bom para encanto e ruim para medir: quem observa é parte interessada [H]. Sugiro que outro adulto da família anote também. Sinais, todos qualitativos e anotados fora do app:

**Sinais de que funcionou**
- A criança faz espontaneamente uma pergunta "o que é...?" ou "como você sabe?" fora da sessão.
- Usa um contraexemplo numa conversa real, sem querer humilhar ninguém.
- Leva um tesouro para a mesa (faz o experimento, puxa a pergunta).
- Diz "não sei" sem vergonha.
- Pede para fazer de novo o experimento, não para abrir o próximo tesouro.

**Sinais de alerta**
- Usa o método para vencer e ridicularizar irmãos ou adultos (erística).
- Volta ao app só pelo tesouro ou pelo mapa, e pula a pergunta.
- Compara mapas com a irmã ou a prima.
- Fica frustrada no chefe a ponto de largar (rever dicas e tom).
- Repete uma frase de personagem como verdade sobre o mundo ("Aristóteles disse que...").

Critério simples: se, depois de algumas semanas, as conversas em casa estão **melhores** (mais perguntas, mais razões, menos briga para ganhar), a Trilha de filosofia serve. Se só o uso do app aumentou, ela falhou, por mais bonito que esteja o mapa.

---

## 11. Resumo das recomendações

1. Personagens **perguntam** mais do que respondem; a criança visita o mundo deles e traz o problema de hoje (sem anacronismo).
2. Toda fala declara a camada: `source` (com referência), `biographical` ou `imagined` (rotulada). Nenhuma citação sem referência; lint com as citações falsas famosas.
3. Fidelidade sem caricatura: Sócrates também fica sem saber; Pitágoras admite que outros sabiam antes; Aristóteles errou sobre escravos e mulheres, e jovens devem saber disso.
4. Nada de deuses, alma imortal, daimonion, números sagrados ou transmigração na boca dos personagens (política de fontes; [D2] para qualquer ponte com a fé).
5. Filosofia: perguntar e distinguir para 6 a 12; elenchos, deliberação e trechos reais para 13 a 17. Raciocínio: pedrinhas, cordas, barbante, *Mênon*, prova por contradição.
6. Chefe = afirmação a examinar; contraexemplo, contradição e aporia valem o mesmo; o interlocutor vira companheiro; fechamento "o que aprendi de quem pensava diferente?". Alerta contra erística.
7. Mapa como memória, chefe sem troféu, tesouro fixo e anunciado, para usar fora da tela; nenhum elogio à pessoa, só ao que ela fez; nenhuma comparação entre crianças.
8. Decisão 6 (entretenimento): sim, com a regra de que todo prazer fica **dentro da atividade** (descobrir, resolver, ouvir, experimentar), nunca colado de fora; surpresa fixa e escrita é permitida, acaso não (I3); nada de "volte amanhã" (sem streak); enfeite no mundo, não na pessoa. Missão relida: gostar do app é aceitável, depender dele não [F]. A Trilha de raciocínio é a melhor primeira fatia jogável.
9. Decisões do fundador: revisor de clássicos para falas `source` [F]; outras guias além de quatro homens gregos [F]; se a morte de Sócrates entra para 13 a 17 (com r) [F].

> Sócrates conversava na praça e ia embora. Um bom personagem-guia faz o mesmo: deixa a criança com uma pergunta e a manda de volta para casa, onde a conversa de verdade acontece.
