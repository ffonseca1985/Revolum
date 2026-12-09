# Parecer (r): Psicólogo clínico — o viajante, as Aberturas e o botão de ajuda

> **Papel:** psicólogo clínico (PhD), com prática em infância e adolescência, ansiedade, depressão, TOC, trauma (inclusive religioso), violência doméstica e famílias.
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`.
> **Pergunta respondida:** (1) o viajante "perdido" e a metáfora da escuridão são seguros para pessoas vulneráveis e para crianças de 8, 10 e 13 anos? (2) Que riscos traz uma Abertura de fonte religiosa antes de toda tarefa (culpa, escrupulosidade, trauma religioso, sensação de pregação, menores)? (3) O pedido de tirar o botão vermelho "Preciso de ajuda agora" do topo, trocado por um ícone discreto: o que é aceitável para I10?
> **Fontes lidas:** `00-pergunta-e-decisoes.md` (esta rodada); meu parecer `r-psicologo.md` §2.2 (camadas de proteção), §3.2 (culpa e vergonha, escrupulosidade), §4.1 (depressão), §8 item 1; meu parecer `rodadas/2026-12-06-jogo-trilhas-criancas/r-psicologo.md` §2 (faixas), §3 (ajuda por faixa), §4 e §5 (jogo e personagens), §10 (linguagem); `n-especificacao-implementacao.md` (Revisão 3.1) por `grep`: glossário (Protagonista, Camada de fé, Jardim, Mapa, Cuidado), I7, I10, I24, I32, I34, I36, I37, I41, I43, RF-17 CA5, RF-23, RF-24, RF-25, RF-52, RN-53, RN-121, RN-128, RN-130, RN-139, RN-142, RNF-18, E-27, E-35, §11; `c-ux-ui.md` (WCAG 3.2.6, ícone com rótulo); `rodadas/2026-12-06-jogo-trilhas-criancas/c-ux-ui.md` (itens 9 e 11); `AGENTS.md`.
> **Não lido:** o canvas do protótipo (Claude Design) não foi aberto; usei a descrição do briefing. Todos os arquivos pedidos existiam no contêiner.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H], [V], [F], [D2].
> **Aviso:** orientação de desenho de produto e conteúdo, não protocolo clínico validado. Textos para menores e a tela de ajuda precisam de Revisor `mental_health` com `child_specialist: true` (RN-128).

---

## 0. Conclusão em uma página

1. **O mundo de ideias é bom para a saúde emocional, se a casa ficar sempre à vista.** Uma casa no centro, para onde o viajante sempre volta, é a imagem de "base segura": explorar porque se tem para onde voltar. Para criança, é a melhor parte da proposta. Mantenho.
2. **"Perdido" e "escuridão" não vão para a tela de menor.** Medo do escuro e medo de se perder (de se separar de quem cuida) são medos comuns em 8 anos. Para adulto deprimido, "escuridão" é a palavra com que ele descreve a própria dor. Proponho que o arco seja contado, na tela, como **"da pergunta à descoberta"**; a luz fica como imagem (a lamparina acesa desde o início, já no protótipo); "escuridão" e "perdido" ficam só como nome interno do arco (RN-142). Exceção boa: o Protagonista pode **errar o caminho e pedir ajuda**, porque isso ensina a pedir ajuda.
3. **Aberturas religiosas: aceitável como convite, não como porta de toda tarefa.** Antes de cada tarefa, sem escolha, uma palavra religiosa vira ritual obrigatório. Para quem tem escrupulosidade (TOC de tema religioso), alimenta a checagem ("se eu pular, é pecado?"); para quem foi ferido por uma igreja, é um gatilho em toda tela; para quem não crê, soa como pregação e condição implícita (I32). O que proponho: o gancho que "chama a atenção" existe em todo Dia, mas é **uma história ou pergunta para todos**; a fonte da Torá, da Bíblia ou do Talmud aparece **ao lado**, num cartão aberto por um toque, sempre visível (F-05), nunca uma tela que a pessoa precisa passar. **[F]**
4. **Duas Aberturas do protótipo envergonham a vítima.** Pv 14:15 ("o simples dá crédito a tudo") antes de golpes e Pv 22:3 ("os simples passam e sofrem a pena") antes de "Antes de clicar". Quem já caiu num golpe, e é muita gente do público, lê: "você sofreu porque é simples". Para uma criança de 10 anos: "quem é enganado é bobo". Trocar ou reenquadrar, com d2 e t **[D2]**.
5. **Sem Abertura religiosa em Dia sensível.** Nada antes do Dia 16 (perdão), dos Dias de emoção, do Cuidado, do check-in, da ajuda e de qualquer conteúdo com `sensitive_flags`. Versículo antes de emoção é o caminho mais curto para "ansiedade é falta de fé" (I24).
6. **Menores:** sem a fé ligada (RN-130), "uma história para começar" está certa, mas também precisa de Revisor com `child_specialist`. Com a fé ligada, no futuro: Abertura religiosa só com educador cristão de crianças **e** CRP, sem Deus que vigia, castiga ou fica triste. Cabalá, nunca para menor. Não vejo razão clínica para mudar o item 6 da constituição nem o I6 **[D2]**.
7. **Botão de ajuda: pode deixar de ser vermelho e pode sair do topo. Não pode virar um ícone sem palavra.** I10 diz "sempre visível"; para quem está em crise, visível quer dizer **achado em poucos segundos sem ter aprendido antes**. O piso aceitável está no §3: ícone **com a palavra "Ajuda"**, no mesmo lugar em todas as telas, fora de menus, contraste AA, alvo de toque grande, sem animação. Ícone sozinho, não aceito. **[F]** entre as opções que cumprem o piso.

---

## 1. O viajante, o "perdido" e a escuridão

### 1.1 O que é bom

- **Casa no centro e volta para casa.** Em psicologia do desenvolvimento, a criança explora melhor quando tem uma base segura para onde voltar. O desenho "céu de mundos em volta da casa" traduz isso sem dizer. A Árvore e o Jardim como casa fazem a casa ser lugar de crescer, não de cobrança.
- **Lamparina acesa desde o início** (protótipo; RN-142 item 2). Ninguém começa sem luz. Isso é o que impede a leitura "você está nas trevas até aprender".
- **Mundos com sugestão, nunca tranca** (I1, I38). A criança não fica "presa" num mundo, o que evita a vivência de estar perdida dentro do próprio jogo.

### 1.2 O risco, por perfil

| Quem | O que a imagem pode fazer | Cuidado |
|---|---|---|
| Criança de 8 anos (`child_6_9`) | Medo do escuro e medo de se perder são comuns nessa idade. Céu noturno amplo, personagem pequeno e sozinho, cena de "perdido" podem assustar ou dar pesadelo. Leitura literal: "perdido" = longe da mãe. | Céu de noite calmo (estrelas, não breu); casa sempre visível na tela do Mapa; nenhuma cena de viajante sozinho chorando, chamando alguém ou sem saber voltar; nenhum escurecimento súbito; nada que surja do escuro. Na tela, nunca as palavras "perdido", "escuridão", "sozinho". |
| Criança de 10 anos (`child_10_12`) | Entende a metáfora, mas pode ligar "não saber" a "ser burro", sobretudo se tem dificuldade na escola. | O arco é "ainda não sei → descobri", com o erro como parte do caminho. Nunca "quem não sabe está no escuro". |
| Jovem de 13 anos (`teen_13_17`) | Pico de início de ansiedade e depressão. "Estou perdido", "tudo escuro" é linguagem dele para sofrimento real. Também rejeita o que soa infantil ou moralista. | Mesma regra do adulto. A metáfora não pode virar "saia da escuridão" como tarefa. |
| Adulto deprimido ou em luto | "Escuridão" é a palavra da própria dor. Um arco "da escuridão à luz" pode sugerir que ele ainda não chegou à luz por falta de esforço ou de fé. | RN-142 item 1 já proíbe ligar escuridão a depressão. Peço mais: a palavra "escuridão" não aparece em texto de tela; a luz nunca é medida (RN-142 item 5). |
| Pessoa ferida por religião | "Trevas × luz" é vocabulário de púlpito; pode soar como "você está nas trevas porque não crê". | RN-142 item 3 já cobre. A imagem da luz só encontra Jo 8:12 ou Sl 119:105 em Bloco opcional (RN-142 item 4), nunca no Mapa. |

### 1.3 O que proponho

1. **Na tela, o arco se chama "da pergunta à descoberta".** "Da escuridão à luz" fica como nome interno em RN-142, para o editor. A luz continua como imagem: a lamparina que já está acesa e clareia mais o caminho conforme o viajante aprende. **[F]**, porque o arco é do fundador (FJ-06).
2. **O Protagonista pode errar o caminho, nunca ficar perdido sozinho.** Cena aceitável: "Peguei o caminho errado. Voltei e perguntei." Isso ensina que pedir ajuda faz parte de achar o caminho, a mesma mensagem da tela de ajuda. Cena vetada: o Protagonista sozinho, com medo, sem saída, sem ninguém.
3. **Casa sempre à vista no Mapa**, em toda escala de zoom, inclusive quando o viajante está "num mundo". A volta para casa é sempre um toque.
4. **A casa é a Árvore, não a família.** Não desenhar pais, irmãos ou uma casa de família na casa do Mapa. Para a criança cuja casa não é segura, a "casa" do app não pode ser a casa dela.
5. **Lint (para n):** ampliar a lista de RN-142 só para falas do Protagonista em Trilha com Faixa de menor: "escuridão", "escuro", "perdido", "perdida", "sozinho", "sozinha", "trevas". Fixture em J7. Para adulto, checklist Nível 1.
6. **Teste com criança [H]:** mostrar o Mapa a uma criança de 8 anos e perguntar "como esse viajante está se sentindo?". Se a resposta for "com medo", "perdido" ou "triste", ajustar a arte antes de [C].

---

## 2. Aberturas religiosas antes de cada tarefa

### 2.1 A vontade do fundador é legítima

Começar por algo que toca antes de ensinar é bom ensino: dá sentido ao que vem depois e prende a atenção. Textos da Torá, da Bíblia e do Talmud têm força para isso, e a identidade judaico-cristã é declarada (missão, linha 1). O que avalio é **a forma**: uma palavra religiosa **obrigatória no caminho de toda tarefa**.

### 2.2 Quem pode se machucar

| Quem | Como a Abertura obrigatória machuca | Gravidade |
|---|---|---|
| Pessoa com **escrupulosidade** (TOC de tema religioso) | Um texto moral antes de cada tarefa vira ritual. Pular gera dúvida e culpa ("pulei a palavra de Deus"); ler alimenta a checagem ("será que fiz algo desonesto no troco?"). Lv 19:35-36 antes do troco pode disparar exatamente isso. | Alta para poucos |
| Pessoa com **trauma religioso** (abuso em igreja, exclusão, ouvir que a violência doméstica devia ser suportada) | Um versículo em toda tela é um gatilho que não se evita. A pessoa abandona o app, e com ele o caminho até a ajuda. | Alta para poucos, mas o público tem muitos |
| Quem **não crê** ou é de outra fé | Sensação de pregação: "isto é catequese com matemática no meio". Lê como condição implícita, contra I32 e contra a hospitalidade radical. | Média para muitos |
| Quem **caiu num golpe** ou se acha "burro" | Pv 14:15 e Pv 22:3 dizem, na leitura comum, que o simples sofre por ser simples. Isso soma vergonha à vítima ("eu sou o simples"), e vergonha paralisa e isola (meu parecer §3.2). | Média para muitos |
| Pessoa **em crise** | Versículo antes de conteúdo emocional sugere "se você tivesse fé, não sentiria isso" (I24). | Alta |
| **Criança** | Lê ao pé da letra, tende a obedecer e a se culpar. "O simples dá crédito a tudo" vira "eu sou bobo". Texto de Deus antes de toda tarefa, sem a família escolher, fere RN-130. | Alta, mas RN-130 já protege |

### 2.3 O que proponho

1. **O gancho é de todos; a fonte é convite.** Todo Dia abre com uma **história ou pergunta curta que chama a atenção**, válida para quem crê e para quem não crê (por exemplo: "Um feirante tinha duas balanças. Para que serviria a segunda?"). Ao lado, um cartão "**De onde vem esta ideia**" com a fonte nomeada (Levítico, Provérbios, Pirkei Avot), aberto por um toque, com Texto recontado (RN-53). O cartão é sempre visível no Perfil adulto (F-05, sem opção de ocultar), mas **não é uma tela que se atravessa**. Isso cumpre a vontade do fundador ("primeiro chamar a atenção, captar pelos ensinamentos") sem transformar a fé em pedágio. **[F]**
2. **Se o fundador preferir a Abertura como tela antes da lição**, o piso é: "Pular" com o mesmo destaque de "Continuar" (RF-17 CA5), na mesma posição; pular não grava nada, não muda nada e não aparece em lugar nenhum (I7); nenhum texto de culpa no botão ("Pular" e não "Agora não", "Depois", "Prefiro não ouvir a Palavra"); e uma preferência do Perfil "Começar direto pela lição", que **não esconde** a Camada de fé (os blocos continuam ali, visíveis), só deixa de pô-la na frente. Esta preferência não é a opção de ocultar proibida em §11 item 18, mas d2 precisa confirmar essa leitura **[D2] [F]**.
3. **Onde não há Abertura religiosa, nunca:** Dia 16 e qualquer `topic: perdao`; Dias com `topic` `emocao`, `relacao`, `luto`; check-in; Cuidado; telas de ajuda, crise e "Sair agora"; conteúdo com `sensitive_flags` ou `content_warning`; Guardião (I39 já tira o Guardião de Dia de fé; o inverso vale também: fé não abre a luta com o Guardião). Regra do `content:check` (para n).
4. **Regras editoriais de toda Abertura** (checklist Nível 1, assinatura conjunta de `theology` e, quando o Dia tiver Faixa de menor, `mental_health` com `child_specialist`):
   - narrativa ou pergunta, não ordem com ameaça;
   - nenhum tema de castigo, inferno, juízo, impureza, maldição, "Deus vê tudo", "Deus fica triste";
   - nenhum texto que explique sofrimento como castigo ou falta de fé (I24);
   - nenhum texto que ponha a culpa em quem foi enganado, ferido ou ficou pobre;
   - nunca "você deve"; preferir "a tradição diz…", "o que você acha?";
   - nunca ligada a desempenho na lição seguinte ("quem é justo acerta o troco").
5. **As cinco Aberturas do protótipo** (rascunho, sem revisão):

| Abertura | Leitura clínica | Proposta |
|---|---|---|
| Lv 19:35-36 (balança justa) antes do troco | Boa ideia: honestidade e conta certa. Risco baixo; para escrupuloso, pode virar checagem. | Manter, contada como história da balança, sem "você está sendo desonesto?". |
| Pv 14:15 antes de golpes | Envergonha a vítima. | Trocar por texto que fale de **perguntar antes de agir** ou de quem engana como responsável; ou reenquadrar: "não é bobo quem foi enganado; quem engana é que erra" **[D2]**. |
| Pirkei Avot 4:1 (Ben Zoma) antes de Perguntar | Muito boa: aprender com todos, sem culpa. | Manter. |
| Pirkei Avot 1:12 (Hillel) antes de Conviver | Boa ("ama a paz e persegue a paz"). A última parte ("aproxima-as da Torá") pode soar como convite a converter; não é tema meu. | Manter a primeira parte; t e d2 decidem o recorte **[D2]**. |
| Pv 22:3 antes de "Antes de clicar" | Mesmo problema de Pv 14:15: "os simples sofrem a pena". | Trocar ou reenquadrar; para Faixa de menor, nunca **[D2]**. |

   A redação exata dos versículos é da tradução que d2 e t escolherem **[V]**.
6. **Cabalá nas Aberturas.** Fora do meu domínio teológico, mas do lado clínico: a Cabala popular no Brasil chega misturada a numerologia, "energias", fio vermelho e sorte. Para ansiosos e para quem tem pensamento mágico, isso reforça rituais de controle. Para menores, não, em nenhuma hipótese. Não vejo ganho clínico que justifique mudar o item 6 da constituição ou I6 para pôr Cabalá antes de toda tarefa. d1 e t decidem a parte de tradição **[D2]**.
7. **Repetição gasta o gancho [H].** Uma Abertura antes de toda Parada, todo dia, tende a virar tela que se pula sem ler. Medir no piloto de papel: as pessoas leem, pulam, ou reclamam de "sermão"?

### 2.4 Menores

| Faixa | Sem a fé ligada (padrão, RN-130) | Com as duas chaves de RN-130 (futuro) |
|---|---|---|
| 8 anos (`child_6_9`) | "Uma história para começar": até 3 frases curtas, com áudio, concreta, com pergunta no fim. Nada de moral pronta ("criança boa faz…"). | Só texto escrito para criança por educador cristão de crianças, assinado também por CRP com `child_specialist`. Deus que cuida, nunca que vigia, castiga ou fica triste. Sem Provérbios sobre "simples" e "tolos". |
| 10 anos (`child_10_12`) | Igual, com dilema simples ("o que você faria?"). | Igual. Sem texto sobre culpa ou pecado pessoal. |
| 13 anos (`teen_13_17`) | Dilema ou pergunta; nada que soe como sermão. O jovem que sente pregação larga o app. | Texto como pergunta aberta, não lição de moral. Cuidado com escrupulosidade, que costuma começar na adolescência. |

Regras comuns: a história para menor **não é fonte religiosa disfarçada** (sem parábola recontada sem dizer de onde vem; isso seria fé escondida, contra a escolha do Responsável); sem personagem-Guia falando de Deus (I43); nunca antes de conteúdo que a criança não pode ver (I37). Para a família de outra fé ou sem religião, as duas chaves de RN-130 são a proteção certa; não proponho mudança.

---

## 3. O botão "Preciso de ajuda agora"

### 3.1 O que I10 exige, clinicamente

I10: sempre visível, sem login, offline; o botão nunca se mexe e nunca espera transição (RNF-18). A pessoa que mais precisa dele é a que **nunca reparou nele antes**: em crise, a atenção se estreita, a leitura piora e as mãos tremem; no público do Evolum, soma-se tela barata, sol e pouca leitura. "Visível" quer dizer **reconhecido de primeira, sem aprendizado prévio**. Vermelho e topo não são exigência; reconhecimento é.

### 3.2 O pedido do fundador tem razão em parte

- Um botão vermelho grande num mundo bonito parece alarme. Para criança de 8 anos, pode assustar ("por que tem um botão de emergência?") ou virar brinquedo. Para quem divide o celular com um agressor, um "PRECISO DE AJUDA" vermelho na tela inicial chama atenção de quem olha por cima do ombro.
- Por isso, aceito **perder o vermelho e sair do topo**. Não aceito **perder a palavra**.

### 3.3 Piso para I10 (todas as condições juntas)

1. **Ícone com palavra.** Rótulo de texto visível, no mínimo "**Ajuda**". Ícone sozinho (coração, boia, interrogação, "SOS" pequeno) **não cumpre** I10: ícone sem rótulo é ambíguo para quem lê pouco (regra do próprio c: ícone sempre com rótulo) e "?" lê como "como usar o app".
2. **Nome acessível completo:** "Preciso de ajuda agora", para TalkBack, e alcançável cedo na ordem de foco.
3. **Mesmo lugar em todas as telas** (WCAG 3.2.6, ajuda consistente): Mapa, mundo, Abertura, Lição, Guardião, entrada, Eu, telas cheias e imersivas. Pode ser canto de cima ou barra de baixo; **embaixo, ao alcance do polegar, é até melhor** em celular grande [H].
4. **Um toque**, nunca dentro de menu, gaveta, "Eu" ou "Mais".
5. **Nada cobre o botão:** nem diálogo, nem cena do planeta, nem Guardião, nem Abertura, nem teclado aberto quando houver campo.
6. **Contraste:** texto ≥ 4,5:1 e contorno ≥ 3:1 contra o fundo, em cada tema e sobre a arte animada (inclusive céu escuro).
7. **Alvo de toque** de pelo menos 48 × 48 px **[V c, conferir com a norma que o projeto usa]**.
8. **Fora do contêiner animado** e sem animação (RNF-18 item 2 e 7). Não pulsa, não brilha para chamar atenção.
9. **Cor:** vermelho e laranja continuam reservados à ajuda (RN-138, RN-139 item 7), mesmo que o botão escolha um tom mais calmo. Nenhuma Trilha ou mundo usa essas cores, para que, no dia em que o botão for vermelho ou laranja, ele não se confunda.
10. **Menor:** mesmo botão, mesmo lugar, mesma palavra (I36). Nenhuma trava de Perfil ou PIN (RF-50 CA2).

### 3.4 Opções que cumprem o piso [F]

| Opção | Como fica | Minha leitura |
|---|---|---|
| A | Pílula pequena "Ajuda" com ícone, canto fixo, cor calma de alto contraste | Aceitável. É o mínimo. |
| B | "Preciso de ajuda" com ícone na barra de baixo, sempre presente | Melhor para leitura e polegar; recomendo. |
| C | Botão vermelho "Preciso de ajuda agora" no topo (como hoje) | Aceitável e mais seguro para crise; pior para criança e para quem divide o celular. |
| D | Ícone sem palavra | **Não aceitável.** Fere I10. |

### 3.5 Como provar (para n e o)

- **Nível 0, automatizado (J6 e J10):** em cada tela do Mapa e da Lição, com Perfil adulto e de menor, com e sem Modo calmo, o botão existe, tem texto visível não vazio, nome acessível "Preciso de ajuda agora", caixa ≥ 48 × 48 px, não está coberto (teste de `elementFromPoint` no centro do botão), está na mesma posição em todas as telas e não tem animação. Proponho acrescentar "com rótulo de texto, mesmo lugar, fora de menus" ao texto de I10 **[para n]**.
- **[H] teste de achar:** com pelo menos 5 adultos do perfil P1 e as crianças do teste familiar, mostrar uma tela do Mapa e perguntar "se você precisasse de ajuda urgente agora, onde tocaria?". Critério que proponho: todos acham em até 5 segundos, sem dica. Quem não acha, a opção cai.
- **[H] criança que toca por curiosidade:** observar no piloto. A tela de menor não registra nada (I36); o `tel:` abre o discador e a ligação ainda pede outro toque. Se crianças ligarem sem querer, rever o texto, não o botão.

---

## 4. Linguagem a corrigir

| Evitar | Usar |
|---|---|
| "O viajante está perdido na escuridão" | "O viajante tem uma pergunta e sai para descobrir" |
| "Saia das trevas", "venha para a luz" (no jogo) | "A lamparina clareia mais um pedaço do caminho" |
| "Ele estava sozinho e com medo" (menor) | "Ele errou o caminho, voltou e perguntou" |
| "O simples acredita em tudo" (antes de golpe) | "Quem engana é que erra. Vamos aprender a desconfiar" |
| "Antes de aprender, ouça a Palavra" | "De onde vem esta ideia" (cartão aberto por toque) |
| Botão "Agora não" / "Depois" para pular a Abertura | "Pular", com o mesmo destaque de "Continuar" |
| Ícone de ajuda sem palavra | "Ajuda" ou "Preciso de ajuda" com ícone |

---

## 5. Checklist de aceite desta rodada

- [ ] Arco do Protagonista na tela como "da pergunta à descoberta"; "escuridão", "perdido", "sozinho", "trevas" fora das falas em Trilha com Faixa de menor (lint em J7) **[F]**.
- [ ] Casa sempre à vista no Mapa e volta em um toque; casa sem figuras de família.
- [ ] Teste com criança de 8 anos: o viajante não parece com medo nem perdido **[H]**.
- [ ] Abertura: gancho para todos + cartão de fonte por toque (recomendado) ou tela pulável com o piso do §2.3 item 2 **[F] [D2]**.
- [ ] `content:check` recusa Abertura religiosa em Dia de perdão, emoção, relação, luto, com `sensitive_flags` ou `content_warning`, e em Trilha com Faixa de menor sem as duas chaves de RN-130.
- [ ] Pv 14:15 e Pv 22:3 trocados ou reenquadrados **[D2]**.
- [ ] Toda Abertura com assinatura `theology`; com Faixa de menor, também `mental_health` com `child_specialist`.
- [ ] Pular a Abertura não grava nada e não muda nada (I7).
- [ ] Botão de ajuda cumpre os 10 itens do §3.3; teste automatizado de §3.5; teste de achar com P1 e crianças **[H]**.
- [ ] I10 ganha "com rótulo de texto, mesmo lugar em todas as telas, fora de menus" **[para n]**.

---

## 6. Pontos [V], [H], [F] e [D2]

- **[F]** Nome do arco na tela ("da pergunta à descoberta") (§1.3).
- **[F]** Abertura como cartão ao lado do gancho (recomendado) ou como tela pulável antes da lição (§2.3).
- **[F]** Opção A, B ou C do botão de ajuda; D não é opção (§3.4).
- **[D2]** Se a preferência "Começar direto pela lição" é compatível com F-05 e §11 item 18 (§2.3 item 2).
- **[D2]** Troca ou reenquadramento de Pv 14:15 e Pv 22:3; recorte de Pirkei Avot 1:12 com t (§2.3 item 5).
- **[D2]** Cabalá nas Aberturas: do lado clínico, não recomendo; a decisão de tradição é de d1, t e d2 (§2.3 item 6).
- **[V]** Redação dos versículos e de Pirkei Avot na tradução escolhida por d2 e t.
- **[V]** Tamanho mínimo de alvo de toque pela norma adotada pelo projeto (c).
- **[H]** Medo do Mapa noturno em criança de 8 anos; leitura ou pulo das Aberturas e sensação de sermão; tempo para achar o botão de ajuda em cada opção; criança que toca a ajuda por curiosidade.
- **Fora desta rodada:** E-35 (link "Sou adulto" na ajuda de menor) segue pendente comigo; mantenho o Padrão (sem link) até responder em separado.
