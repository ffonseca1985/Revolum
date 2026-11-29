# D1, Revisão 2: a Cabala na estrutura do Evolum, com integridade

> Conselho Evolum, papel "d1, estudioso judeu da Cabala". Data: 29/11/2026.
> Base: `decisoes-fundador.md` (F-01, F-02, F-03, F-05, F-13), meu parecer `d1-cabalista.md`, `t-sabio-tora-talmud.md`, `u-contemplativo-cristao.md`, `hb-escola-herois-da-fe.md` e `n-especificacao-implementacao.md` (§1, §2.2, §6.2, §6.7, §8.5, §11, §12.1).
> Convenção do parecer anterior: **[Fonte]** referência tradicional que conheço com segurança razoável; **[Interpretação]** leitura de uma escola, em geral chassídica; **[Hipótese]** opinião minha a validar; **[Verificar]** exige conferência com o revisor judeu.
> **Postura.** A decisão F-03 ("manter, o app é judaico-cristão") é definitiva e não a reabro. Eu tinha recomendado outra coisa. Meu trabalho agora é fazer a decisão funcionar sem ferir a tradição de onde as Sefirot vêm e sem ferir a identidade cristã do app. Onde a integridade exige limite, digo o limite e o teste que o garante.
> Este parecer é uma simulação. Ele não substitui o revisor judeu real de F-13, que ainda não foi nomeado (F-10).

---

## 0. Proposta em cinco linhas

1. **Duas árvores, duas funções, nunca sobrepostas.** A **Árvore pessoal** (Água, Raízes, Galhos, Folhas, Jardim) continua bíblica (Jr 17:7-8) e é a única que reflete o caminho da pessoa. O **Mapa das Sefirot** é um mapa de estudo **estático, igual para todos**, que organiza o currículo de caráter (`ethos`). Ele não mostra nada sobre a pessoa.
2. **A estrutura que entra é a do equilíbrio.** O conteúdo se liga a **pares** (Chochmah/Binah, Chesed/Gevurah, Netzach/Hod) ou a nós da coluna do meio (Da'at, Tiferet, Yesod, Malchut). Nenhum conteúdo se liga a uma Sefirá lateral sozinha, e nenhum se liga a Keter.
3. **Português primeiro, hebraico transliterado depois, Nome divino nunca.** Não usar escrita hebraica, os 22 caminhos, letras, planetas, cores de "energia" nem práticas meditativas sobre as Sefirot.
4. **Origem dita com honestidade.** A árvore da vida é bíblica. O diagrama das Sefirot é tradição mística judaica posterior. O app diz as duas coisas, em blocos separados, sem dizer que uma confirma a outra.
5. **Tudo o que é Cabala passa pelo veto judeu (F-13)** e só é publicado com assinatura `jewish` válida. Sem revisor nomeado, o Mapa fica desligado, e isso decorre de F-13, não reabre F-03.

---

## 1. Tabela Sefirot → dimensões de caráter (versão definitiva)

### 1.1 Antes da tabela: o que ela é e o que não é

- Na tradição, as Sefirot são, antes de tudo, **modos de manifestação divina**. Projetá-las nas faculdades da alma é uma leitura legítima, sobretudo chassídica (o *Tanya* e Chabad tratam as faculdades da alma como espelho das Sefirot) **[Interpretação]**. A tabela abaixo segue essa leitura e deve dizer isso na tela.
- A tabela liga as Sefirot a **dimensões de caráter**, não a Competências. No glossário da spec, Competência (`competency`) é habilidade observável que gera Folha. Uma Sefirá **nunca** é Competência, nunca gera Folha e nunca tem Domínio.
- Toda relação é `inspira` ou `analogia_parcial`. `equivale_a` continua proibido (I13).
- **"Dez e não nove, dez e não onze"** **[Fonte: Sefer Yetzirah 1:4]**. As listas contam dez Sefirot: umas incluem Keter, outras põem Da'at no lugar dela. O Mapa mostra as duas, com status diferente (ver 1.3), e explica isso em uma frase.

### 1.2 A tabela

| Nó (código) | Nome na tela (PT · transliteração) | Sentido tradicional, em resumo | Dimensão de caráter no Evolum | Ligável a conteúdo? |
|---|---|---|---|---|
| `keter` | Coroa · Keter | Acima do intelecto consciente. Na Chassidut, vontade profunda (*ratzon*) e deleite (*taanug*) **[Interpretação]** | "O que me move por dentro". **Não é dimensão de trabalho.** É o que não se mede | **Não.** Só texto explicativo no Mapa |
| `chochmah` | Sabedoria · Chochmah | O lampejo, a ideia em semente (*koach mah*, "potência do quê") **[Interpretação]** | Abertura ao novo, intuição inicial | Só pelo par `chochmah_binah` |
| `binah` | Entendimento · Binah | Desenvolver, analisar e dar forma ao lampejo | Compreender, analisar, discernir | Só pelo par `chochmah_binah` |
| `daat` | Conhecimento · Da'at | Integração, conhecimento interiorizado, vínculo. Em Chabad, completa a tríade ChaBaD **[Interpretação]** | **Do saber ao viver**: quando o que aprendi muda o que faço | Sim, nó próprio |
| `chesed` | Bondade · Chesed | Bondade que se expande, doação | Generosidade, dar | Só pelo par `chesed_gevurah` |
| `gevurah` | Força e limite · Gevurah | Contenção, limite, julgamento (*din*). Isolada, vira severidade **[Interpretação, raiz luriânica]** | Limite saudável, autocontenção, saber dizer não | Só pelo par `chesed_gevurah`. **Nunca sozinha** |
| `tiferet` | Beleza · Tiferet | Síntese de Chesed e Gevurah. Associada a *rachamim* (compaixão) e a *emet* (verdade) | Equilíbrio, verdade com compaixão | Sim, nó próprio |
| `netzach` | Perseverança · Netzach | Vitória, persistência, impulso para avançar | Persistir, recomeçar | Só pelo par `netzach_hod` |
| `hod` | Reconhecimento · Hod | Esplendor. Ligação com *hoda'ah*: agradecer e admitir **[Interpretação chassídica]** | Gratidão, reconhecer o erro, saber ceder | Só pelo par `netzach_hod` |
| `yesod` | Fundamento · Yesod | Canal, vínculo que transmite. "O justo é fundamento do mundo" (Pv 10:25, *tzadik yesod olam*) **[Fonte]** | Integridade, ser confiável, cumprir a palavra | Sim, nó próprio |
| `malchut` | Reino · Malchut | Receptividade: não tem luz própria, recebe e manifesta. Associada à fala | Concretizar, palavra que vira ato, receber e servir | Sim, nó próprio |

Correções em relação à tabela de origem (já apontadas no parecer anterior, agora definitivas):
- "Propósito" sai de Keter: propósito como meta escolhida rebaixa o conceito.
- "Compaixão" sai de Chesed e vai para Tiferet (*rachamim*).
- "Comunicação" sai de Hod: não conheço base para ela.
- "Hábitos" sai de Yesod: era leitura livre. Entra "integridade, vínculo".
- Malchut ganha a dimensão de receptividade, que a leitura "ação" apagava.
- Da'at entra.
- As conotações de aliança e sexualidade de Yesod e a associação de Malchut com a *Shechiná* **não** entram no app. São reais na literatura, mas exigem um contexto que um app de microlições não oferece.

### 1.3 Os pares e o equilíbrio: a regra estrutural

A lição central da Árvore sefirótica é o **equilíbrio entre forças opostas**, organizado em três colunas (direita, esquerda e centro). Maximizar cada atributo separadamente contradiz a estrutura que se diz imitar. Daí a regra:

| Unidade ligável | Tensão que a lição deve trabalhar | Exemplo de tema `ethos` (Eixo E) |
|---|---|---|
| `chochmah_binah` | Ter a ideia × pensar bem nela | Decidir sem pressa, pensar antes de assinar |
| `chesed_gevurah` | Dar × pôr limite | Ajudar a família sem se destruir; dizer não sem culpa |
| `netzach_hod` | Persistir × reconhecer e ceder | Insistir no objetivo e admitir quando errou |
| `daat` | Saber × viver | A Missão como ponte entre a lição e a vida |
| `tiferet` | Síntese: verdade com compaixão | Falar a verdade sem ferir |
| `yesod` | Ser confiável | Cumprir o combinado |
| `malchut` | Palavra que vira ato | Fazer o que se disse; servir |

- Um conteúdo ligado a um par **apresenta os dois polos na mesma unidade**. Gevurah sem Chesed é exatamente a dureza que a constituição do Evolum proíbe ("sem culpa e sem medo").
- O par Chesed/Gevurah toca em limites, família e violência. Ele exige também a assinatura `mental_health`, porque "limite" e "rigor" podem ser usados para justificar severidade ou abuso.
- O desenho do Mapa reforça a regra: os pares aparecem ligados por uma linha horizontal com a legenda "em equilíbrio". O nó do meio de cada nível aparece como síntese.

---

## 2. Como o Mapa aparece na interface

### 2.1 Onde aparece

1. **Na tela Minha Árvore, um link discreto: "De onde vem a imagem da árvore".** Ele abre uma página com dois blocos separados e identificados (ver §3):
   - **"Na Bíblia"**: Gn 2:9, Pv 3:18, Jr 17:7-8, Sl 1:3 e Ap 22:2, este identificado como texto do Novo Testamento, lido pelos cristãos.
   - **"Na tradição judaica"**: o Mapa das Sefirot, com o cabeçalho fixo de fonte judaica.
2. **No fim de uma Lição de `ethos` ligada a um nó, um bloco opcional "Raiz judaica".** Ele explica o nó ou o par em 3 a 5 telas: sentido tradicional, leitura pedagógica marcada como analogia parcial e uma pergunta de reflexão que nunca é salva. Pular não custa nada.
3. **Em nenhum outro lugar.** O Mapa não aparece na navegação principal, em abas, notificações, tela de XP, Formatura, Constância, Turma, imagens de compartilhamento, ícone ou tema do app, nem no roteiro do Círculo. Se o Círculo usar o tema, o roteiro passa pelo mesmo veto.

### 2.2 Como aparece

- **Estático e igual para todos.** Não há check, cor de progresso, contador, "você está aqui", nó aceso, nó apagado, percentual, "lições concluídas neste nó" nem "sua Sefirá". O Mapa renderiza do mesmo jeito para uma pessoa com zero lições e para uma pessoa com 21.
- **Português como título, transliteração como subtítulo** ("Bondade · Chesed"). Sem escrita hebraica, para não virar estética decorativa. O sábio T alerta para o uso crescente de símbolos judaicos como decoração em ambientes evangélicos brasileiros, e o app não deve entrar nessa estética.
- **Disposição em três colunas, sem os 22 caminhos.** Sem letras hebraicas, sem planetas, sem tarô, sem cores de "energia". O diagrama com 22 caminhos ligados a tarô e astrologia vem da *Qabalah* hermética ocidental, não da Cabala judaica. O desenho final é aprovado pelo revisor judeu.
- **Keter no alto, como coroa aberta e sem caixa de dimensão**, com a legenda "o que move, e não se mede". **Da'at com contorno tracejado**, com a nota sobre as duas contagens.
- **Toque num par ou num nó** abre o texto (sentido tradicional, leitura pedagógica, pergunta de reflexão) e uma **lista fixa** das Lições da Trilha que dialogam com ele. A lista é a mesma para todos e não marca o que a pessoa já fez.
- **Lista acessível equivalente**, lida pelo TalkBack de cima para baixo, coluna da direita, esquerda e centro, com áudio, como as Microlições.
- **Framing**: o título é "Mapa das Sefirot: como a tradição judaica pensa o equilíbrio do caráter". O app não diz "aprenda Cabala". Há uma tradição de reservar o estudo cabalístico a quem tem base em Torá **[Fonte: tradição rabínica; Maimônides faz advertência análoga no início do *Mishnê Torá*]**. O app apresenta o mapa para conhecer a tradição, não para iniciar alguém nela.

### 2.3 O que não pode haver (proibições de interface e conteúdo)

- Pontuação, nível, XP, Folha, Raiz, Domínio, meta, lembrete ou conquista ligados a uma Sefirá.
- Quiz ou teste do tipo "qual Sefirá é você", "seu perfil sefirótico", "sua Sefirá dominante" ou diagnóstico de "desequilíbrio".
- Prática sobre as Sefirot: meditar, visualizar, "ativar", "abrir", "canalizar". As Sefirot não entram em `pratica_fe`. A Cabala entra como estudo, nunca como rito.
- Gematria, numerologia, amuleto, fio vermelho, "energia", "vibração", promessa de prosperidade ou cura.
- **Nomes divinos**, em qualquer forma: o Tetragrama em hebraico, YHWH/YHVH, Javé, Jeová, Yahweh, Iavé e os Nomes que a literatura associa a cada Sefirá (Ehyeh, Elohim, El, El Shaddai, Adonai, Tzevaot e outros). Também não usar *Ein Sof* nem *Shechiná* como rótulo. O texto explicativo pode citá-los só com assinatura `jewish`, nunca em interface.
- Sefirot ligadas a personagens bíblicos ou a Histórias da coleção "Gente que voltou". Isso é o sincretismo apontado pelo HB (§5.2): sefirá colada em herói ou em apóstolo.
- Antropologia da alma (Nefesh, Ruach, Neshamah) mapeada para corpo, mente e espírito. Ela não faz parte da decisão F-03 e fica fora.

---

## 3. Fundamento bíblico, identidade cristã e as duas tentações

### 3.1 O que é bíblico e o que não é

- **Bíblico, comum a judeus e cristãos:** Gn 2:9 (a árvore da vida no jardim); Pv 3:18 (a sabedoria "é árvore de vida para os que dela lançam mão"). Na liturgia judaica, esse versículo é cantado ao recolocar o rolo da Torá na arca, aplicado à própria Torá **[Fonte]**. Também Jr 17:7-8 e Sl 1:3 (a árvore junto às águas, já lastro da Água e das Raízes).
- **Bíblico, só no cânon cristão:** Ap 22:2 (a árvore da vida cujas folhas são "para a cura das nações"). Mostrar sempre com a identificação "Novo Testamento".
- **Não bíblico:** o diagrama das dez Sefirot. É tradição mística judaica, desenvolvida sobretudo na Idade Média (o Zohar, na Castela do século XIII) e depois em Safed, no século XVI (Moshe Cordovero; Isaac Luria, cujo ensino Chaim Vital registrou na obra chamada *Etz Chaim*) **[Fonte, datas aproximadas]**. O app deve dizer isso numa frase: **"A Bíblia fala da árvore da vida. As Sefirot não estão na Bíblia: são uma forma como a tradição judaica, séculos depois, pensou a criação e o ser humano."**

### 3.2 Coerência com F-02 ("Bíblia como norma; tradição judaica como raiz")

F-02 resolve a incoerência que o contemplativo U apontou (§0, item 2): a Cabala não entra como norma, entra como **tradição judaica**. Na implementação:
- Todo bloco de Cabala tem `tradition: judaica` e `layer: tradicao_judaica`. **Nunca** `tradition: biblia`.
- A norma de fé e de prática do app continua sendo a Escritura. Nenhum bloco de Cabala dá ordem, promessa ou diretriz de fé. Ele descreve como uma tradição pensa.

### 3.3 Sem sincretismo: a Cabala não vira doutrina cristã

- O Mapa não é teologia do Evolum. Ele é estudo de uma tradição, identificado como tal.
- Nenhum texto do app diz que a Cabala "confirma", "comprova" ou "aponta para" a fé cristã, nem que a fé cristã "completa" a Cabala.

### 3.4 Sem "cristianização": a Cabala não vira prova de Cristo

Esta é a sombra histórica mais séria. Desde o Renascimento (Pico della Mirandola, Reuchlin), a **"Cabala cristã"** leu as Sefirot como prova oculta do cristianismo, em parte com objetivo de converter judeus **[Fonte]**. Um app cristão que mantém as Sefirot herda essa sombra. Regras:
- Nenhuma leitura trinitária da tríade superior (Keter/Chochmah/Binah = Trindade), nenhuma "Tiferet = Cristo", nenhuma ligação de Ap 22:2 com o diagrama.
- No bloco "Raiz judaica" e no Mapa: sem referência do Novo Testamento, sem os termos Jesus, Cristo, Messias, Trindade e Espírito Santo. A fé cristã fala nos seus próprios blocos, identificada.
- A fonte judaica fala por si (I29), sem frase final do tipo "e Jesus completou isso".
- Nenhuma trilha, missão, notificação ou comunicação usa a Cabala para alcançar judeus com objetivo de conversão (regra do sábio T).

### 3.5 Sobre "judaico-cristão"

O termo é do fundador e fica. Para que ele não seja lido como fusão, proponho a leitura que o app comunica: **um projeto cristão que reconhece e honra a raiz judaica, deixando a tradição judaica falar com a própria voz.** O texto de entrada (RF-01) pode dizer "de identidade cristã, com raiz judaica declarada". A redação final é do fundador e dos dois revisores. Muitos judeus rejeitam "judaico-cristão" quando o termo sugere uma tradição única **[Hipótese, mas comum no diálogo inter-religioso]**. O conteúdo deve desmentir essa leitura na prática.

### 3.6 Cabeçalho fixo (gerado pelo sistema, não digitado pelo autor)

> "Este conteúdo vem da tradição judaica, que o estuda e vive há séculos. Nós o apresentamos com gratidão e respeito, tal como é lido nessa tradição, e foi revisado por um educador judeu. O Evolum é um projeto cristão: aqui, as Sefirot são um mapa para pensar o caráter, não uma doutrina do app nem uma medida da sua fé."

Texto final sujeito ao veto `jewish` e à assinatura `biblical_evangelical`.

---

## 4. Regras e invariantes técnicos testáveis

Numeração provisória `K-xx`. O linguista (n) atribui o número definitivo na Revisão 2.

### 4.1 Mudanças no texto da especificação

| Onde | Hoje | Proposta |
|---|---|---|
| §1 Glossário | Sem termo | **Mapa das Sefirot** (`sefirot_map`): mapa de estudo estático da tradição judaica, igual para todos, que organiza o currículo de `ethos` por pares. Não é projeção de dados da pessoa. **Raiz judaica** (`jewish_root`): bloco opcional de `estudo_fe`, `tradition: judaica`, que explica um nó ou par. **Nó sefirótico** (`sefirot_node`): código da lista fechada em K-01 |
| §1 Termos proibidos | Sefirot e seus nomes, proibidos em toda parte | Proibidos **fora** do componente `sefirot_map` e dos blocos `jewish_root` assinados. Proibidos em toda parte: as combinações de K-09 e os Nomes divinos de K-07 |
| §2.2 **I6** | "Sefirot [...] fora da UI, do modelo de dados e do progresso". Nível 1 | "As Sefirot aparecem só no Mapa das Sefirot e em blocos Raiz judaica assinados por `jewish`. Nunca entram no progresso, na Árvore pessoal, no servidor, em métricas, em XP ou em notificações. Nomes divinos, ritos e símbolos judaicos decorativos ficam fora." **Nível 0** (testes K-01 a K-12) |
| §6.2 Árvore | — | Nova RN: "A projeção `tree_state` não lê `sefirot_link`. O Mapa das Sefirot não é parte da Árvore pessoal nem é desenhado sobre ela." |
| §6.7 RN-54 | `jewish` desligado na fatia | `jewish` **ligado** com veto (F-13). Exigido em todo bloco com `tradition: judaica` |
| §6.7 RN-58 | Sem `concept` nem `concept_relation` | Mantida. `sefirot_link` é um campo do bloco, não um grafo |
| §11 item 7 | "Cabala em qualquer forma" fora | "Cabala fora, exceto o Mapa das Sefirot e os blocos Raiz judaica de K-01 a K-12" |
| §10 E0, "Pronto quando" | `grep` por "Sefirot como estrutura" | `grep` por "Sefirot" fora de `content/jewish/**`, `apps/web/features/sefirot-map/**`, `content/lint/terms.yaml` e `docs/history/**` |
| §12.1 F-03 | "Árvore bíblica e Cabala fora" | "Mantida (decisão do fundador). Implementação: este parecer" |

### 4.2 Invariantes K

| Código | Regra | Teste (etapa) |
|---|---|---|
| **K-01** | `sefirot_link.node ∈ {chochmah_binah, daat, chesed_gevurah, tiferet, netzach_hod, yesod, malchut}`. Não existe valor para uma Sefirá lateral sozinha nem para `keter` | E4: schema Zod rejeita `gevurah`, `chesed`, `keter` e qualquer valor fora da lista |
| **K-02** | `sefirot_link` só é aceito em Lições de regime `ethos`. Proibido em `techne`, `pratica_fe`, Histórias e em qualquer bloco que cite personagem bíblico | E4: refinamento Zod por `regime` e por tipo de bloco |
| **K-03** | Toda Lição com `sefirot_link` tem um bloco `jewish_root` com `tradition: judaica`, `layer: tradicao_judaica` e `review_domains ⊇ {jewish}`. Se o nó é `chesed_gevurah`, também `mental_health` | E4: CI de conteúdo + RN-59 (assinatura válida por `block_hash`) |
| **K-04** | `sefirot_link` tem `relation ∈ {inspira, analogia_parcial}`. `equivale_a` não existe no enum | E4: schema |
| **K-05** | Nenhuma tabela, coluna, rota, evento de `app_event` ou campo de payload do servidor contém `sefir`, `sefirot` ou o nome de qualquer nó | E1: teste de arquitetura no mesmo molde do I33 (fronteira de palavra) |
| **K-06** | `tree_state` não depende de `sefirot_link` | E10: teste de propriedade: alterar ou remover `sefirot_link` de todos os packs não muda `tree_state` para nenhuma sequência de eventos |
| **K-07** | Nomes divinos proibidos em interface, sem exceção: Tetragrama em escrita hebraica, YHWH, YHVH, Javé, Jeová, Yahweh, Iavé, Ehyeh, Elohim, El Shaddai, Adonai, Tzevaot/Sabaoth. Em `content/**`, só com exceção registrada em `terms.yaml` e assinada por `jewish` | E4: lint de termos (RN-58a), `scope: both` |
| **K-08** | Nenhum caractere do bloco Unicode hebraico (U+0590 a U+05FF) em strings de interface. Em conteúdo, só em blocos com assinatura `jewish` | E4: lint por faixa Unicode |
| **K-09** | Proibido em qualquer escopo: nome de nó junto de "nível", "XP", "pontos", "meta", "ativar", "energia", "vibração", "canalizar", "sua Sefirá", "qual Sefirá", "perfil sefirótico", "desequilíbrio". Também "gematria", "numerologia", "tarô", "fio vermelho", "Cabala prática" | E4: lint de termos com padrão de coocorrência na mesma frase |
| **K-10** | Em blocos `jewish_root` e no conteúdo do Mapa: sem referência a livros do Novo Testamento e sem os termos Jesus, Cristo, Messias, Trindade e Espírito Santo | E4: lint por `references[].book` (lista NT em `books.yaml`) e por termos, com escopo `content/jewish/**` |
| **K-11** | O componente `sefirot-map` recebe só dados do pack. Ele não importa `core/learning`, `core/economy`, os stores de progresso, o Espaço pessoal nem a sessão | E1: regra de `dependency-cruiser` (§8.5). E10: teste de snapshot: perfis com 0 e com 21 Dias concluídos renderizam DOM idêntico |
| **K-12** | Abrir o Mapa ou um bloco `jewish_root` não gera requisição, evento de observabilidade nem registro local de contagem. O conteúdo está no pack (I11) | E11: o teste E2E de rede do I11 inclui o Mapa |
| **K-13** | O cabeçalho de fonte judaica (§3.6) é gerado pelo sistema a partir de `tradition: judaica`, nunca digitado pelo autor | E11: teste de renderização, no molde do I23 |
| **K-14** | Flag `sefirot_map` ligada só se todos os blocos do Mapa e todos os `jewish_root` publicados têm assinatura `jewish` válida. Sem isso, o link "De onde vem a imagem da árvore" mostra só o bloco "Na Bíblia" | E4: teste do CI. E10: teste de componente com a flag desligada |
| **K-15** | Fora de `sefirot-map` e `jewish_root`, nenhum nome de nó aparece: notificações, Formatura, compartilhamento, ícones, temas, Turma, painel do Facilitador | E4: lint de termos com escopo de pastas |
| **K-16** | O Mapa tem a mesma informação em lista acessível e áudio | E17: teste com leitor de tela (no molde do RF-16 CA4) |

Nível 1, sem teste automático completo: a qualidade do texto de cada nó, a apresentação dos dois polos de cada par na mesma unidade, a ausência de leitura cristológica implícita e o desenho do diagrama. Esses itens ficam no checklist editorial e sob veto `jewish`.

### 4.3 Estrutura de arquivos sugerida

- `content/jewish/sefirot/map.yaml`: os nós, os pares, os textos e as transliterações, com assinaturas.
- `content/jewish/sefirot/nodes/<node>.mdx`: um arquivo por nó ou par.
- `CODEOWNERS`: `content/jewish/**` e as entradas de Nomes divinos de `content/lint/terms.yaml` exigem a conta do revisor judeu (RN-59).

---

## 5. O que exige veto do revisor judeu

O veto de F-13 é vinculante: sem aprovação, o CI não publica. Exigem a assinatura `jewish`:

1. A tabela da §1, a tradução e a transliteração de cada nó e o texto de cada nó e de cada par.
2. O desenho do diagrama: disposição, linhas, Keter e Da'at.
3. O cabeçalho fixo (§3.6) e a frase de origem (§3.1).
4. Todo bloco `jewish_root` e toda ligação `sefirot_link` entre Lição e nó. A ligação também é interpretação.
5. A lista de Nomes divinos e de termos de K-07 a K-10 e qualquer exceção nela.
6. Qualquer uso de escrita hebraica.
7. A página "De onde vem a imagem da árvore", com assinatura conjunta `jewish` e `biblical_evangelical`, porque une os dois blocos.
8. Qualquer menção à Cabala em comunicação pública: loja de apps, site, redes sociais, material de parceiro e roteiro do Círculo.
9. A redação de "judaico-cristão" no texto de entrada (RF-01), na parte que fala da tradição judaica.
10. Ligar a flag `sefirot_map` em produção.

O revisor também deve opinar, antes de qualquer texto, sobre o escopo do que se pode ensinar a não judeus sobre Cabala **[Verificar]**. O sábio T lembra a discussão em Sanhedrin 59a e a cautela tradicional. Se o revisor disser que um nó não deve ser ensinado nesse formato, o nó fica sem texto, só com o nome e a frase de origem.

Para a fatia de 7 dias: se o revisor judeu (F-10) não estiver nomeado e não tiver assinado até o fechamento da fatia, a flag fica desligada. O código entra; o conteúdo, não.

---

## 6. Riscos residuais

1. **Leitura esotérica pelo público evangélico [Hipótese].** Para parte do público cristão brasileiro, "Cabala" soa como ocultismo. Mitigações: o nome do Mapa em português, o lugar secundário na interface, o framing "tradição judaica" e nada de estética mística. **Testar na fase 0 de usabilidade** (h), com a pergunta "o que você entende quando vê esta tela?".
2. **Leitura de apropriação pelo público judeu.** Mesmo com cuidado, um app cristão com Sefirot herda a sombra da Cabala cristã. O veto reduz o risco, mas não o zera. Uma única captura de tela fora de contexto pode bastar.
3. **Não achar revisor.** Rabinos e educadores observantes podem recusar assinar Cabala para público não judeu e iniciante. O perfil provável é um educador judeu com formação acadêmica em estudos judaicos e respeito comunitário. Se ninguém assinar, o Mapa não sai, e a decisão fica sem efeito prático. O fundador deve saber disso desde já (F-10).
4. **Deriva futura.** Moeda pós-piloto (F-04), Mentor IA, temas, avatares e "desafio de 49 dias" do Ômer são os caminhos mais prováveis para as Sefirot virarem cosmético ou medida. Os testes K-05, K-09 e K-15 devem continuar valendo depois do MVP, e qualquer exceção precisa de ADR e veto.
5. **Facilitador improvisando.** No Círculo, fora do app, um Facilitador pode ensinar "Cabala" por conta própria, incluindo numerologia ou "energias". O código de conduta (F-08) deve ter uma cláusula: Sefirot só a partir do roteiro revisado.
6. **Parcialidade inevitável.** Projetar as Sefirot no caráter humano é uma leitura de escola, sobretudo chassídica, e deixa de lado o sentido primário: atributos divinos. A tela deve dizer isso. Um leitor especialista ainda vai achar a apresentação rasa. Num app de cinco minutos, isso é inevitável e aceitável, desde que declarado.
7. **Gevurah como licença para dureza.** Mesmo pareada, a linguagem de "rigor" e "limite" pode ser usada para justificar severidade consigo ou com outros. Por isso o par Chesed/Gevurah exige também a assinatura `mental_health`.
8. **Crítica de incoerência.** O U disse que um crítico apontaria "a Bíblia basta, mas a Cabala entra" em cinco minutos. F-02 dá a resposta ("raiz judaica, não norma"). O app precisa publicá-la num texto curto de "por quê", assinado pelos dois revisores, em vez de deixá-la implícita.

---

## 7. Resumo para o linguista (n) e o engenheiro (o)

- **Entra:** Mapa das Sefirot estático e igual para todos; blocos opcionais Raiz judaica em Lições de `ethos`; a tabela da §1 com Da'at e com pares; o link "De onde vem a imagem da árvore", com dois blocos separados.
- **Não entra:** Sefirot no progresso, na Árvore pessoal, no servidor, em XP, em métricas, em notificações, em práticas de fé, em Histórias ou personagens; Nomes divinos; escrita hebraica sem assinatura; leitura cristológica; 22 caminhos; esoterismo.
- **Muda na spec:** I6 (Nível 0), termos proibidos (§1), RN-54 (`jewish` ligado com veto), §6.2 (nova RN), §11 item 7, E0 e F-03 (§12.1), mais K-01 a K-16.
- **Depende de:** revisor judeu nomeado (F-10). Sem ele, flag desligada.
