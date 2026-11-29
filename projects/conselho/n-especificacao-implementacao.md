# Parecer (n): Especificação definitiva do MVP do Evolum e plano de implementação

> Papel: linguista da língua portuguesa (escrita clara, sem ambiguidade) e analista de sistemas. Data: 29/11/2026.
> Objetivo: dar a um engenheiro (humano ou agente de IA) tudo o que ele precisa para construir o MVP **sem adivinhar**. Onde uma decisão ainda cabe ao fundador, este documento diz qual comportamento o engenheiro implementa enquanto ela não sai.
> Base: acordos finais e pendências do guru (m), integração do arquiteto (f, v2), análise do filósofo (g) e os pareceres a, b, c, d1, d2, d3, e, h, i, j, l, p, q, r, t, u, hb, hb1 a hb4. Fontes de origem: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md`, `TodaAConversa.txt` (buscas por Duolingo, Seeds e trechos citados por m e g).
> **Marca [D2].** As recomendações do teólogo cristão (parecer d2) viram requisitos rastreáveis, marcados **[D2]**. Nota da Revisão 2: nas conversas do fundador, "agente 2" designava o agente contemplativo cristão (parecer u), não o D2. A leitura "agente 2 = D2" da Revisão 1 foi retirada. As marcas [D2] continuam, porque o conteúdo delas vem de fato do teólogo cristão.
> Convenções: **[H]** hipótese a testar; **[V]** conferir na fonte, com jurídico ou com especialista antes de uso público; **[F]** decisão do fundador (§12.1); **[D2]** requisito que nasce de recomendação do teólogo cristão (d2); **[d1]** salvaguarda do estudioso judeu da Cabala; **[r]** salvaguarda do psicólogo.
> **Revisão 2.1 (29/11/2026):** responde à terceira verificação do engenheiro (`rodadas/2026-11-29-revisao-2/o-verificacao-revisao-2.md`): os 7 importantes (R2-I1 a R2-I7) e os 10 menores (R2-M1 a R2-M10). Nenhuma decisão do fundador foi reaberta. Onde havia mais de uma solução, ficou a mais simples e mais protetora da privacidade. A §16 lista cada item e onde ele está.
> **Revisão 2 (29/11/2026):** incorpora as decisões do fundador (`decisoes-fundador.md`), a implementação da Cabala na estrutura (`rodadas/2026-11-29-revisao-2/d1-cabala-na-estrutura.md`), o protocolo de perdão (`rodadas/2026-11-29-revisao-2/r-protocolo-perdao.md`) e a segunda verificação do engenheiro (`o-engenheiro-verificacao.md` §6: N1 a N17 e os itens parciais 7, 13, 16 e 26). As decisões do fundador são definitivas; este documento só as torna implementáveis e diz as salvaguardas. A §15 lista cada mudança e onde ela está.
> **Revisão 1 (29/11/2026):** corrigida a partir do parecer do engenheiro de sistemas (`o-engenheiro-verificacao.md`). Os 4 bloqueantes (B1 a B4) e os 20 itens importantes foram resolvidos no texto ou movidos para §12. Os itens menores foram corrigidos. A §14 ("Registro de revisão") lista cada item e onde ele foi tratado. As decisões novas de arquitetura estão em §8.6 a §8.10.

---

## 0. Como ler este documento

1. **Este documento substitui `02-evolum-prompt-claude.md` e `arquitetura.md` como fonte de verdade técnica.** Os dois documentos de origem mandam construir outro produto: dois apps, admin no MVP, moeda, carteira, loja, níveis nomeados, árvore das Sefirot como progresso da pessoa, Zustand e AI SDK "obrigatórios", cadastro antes da lição. Onde houver conflito, vale este documento. A etapa E0 (§10) reescreve os dois arquivos a partir daqui.
2. **O MVP tem dois recortes com o mesmo código:**
   - **Fatia (build):** 7 dias de conteúdo (dias 1, 2, 3, 4, 6, 7 e 8 da grade de f). É o que o engenheiro entrega primeiro.
   - **Piloto (21 dias):** a fatia mais 14 dias de conteúdo. O código já está pronto; entram conteúdo e revisores. Cada requisito diz se pertence à fatia (**F**) ou só ao piloto (**P**).
3. **O que o produto é, em uma frase:** um currículo de 21 dias, levado a pequenos grupos por facilitadores, com um app leve de apoio que também funciona para quem estuda sozinho.
4. **Palavras normativas:** "deve" = obrigatório e testado; "pode" = permitido; "não deve" = proibido e testado quando possível. Não uso "deveria".
5. Cada termo do glossário (§1) tem um único sentido. Se o texto precisar de outro sentido, usa outra palavra.
6. **Decisões do fundador.** As decisões de 29/11/2026 estão em §12.1 e prevalecem. Quatro continuam abertas (F-10, F-12, F-16, F-17), cada uma com padrão de implementação.

---

## 1. Glossário

Termos em ordem alfabética. Entre parênteses, o identificador usado no código.

| Termo | Definição |
|---|---|
| **Água** (`water`) | Elemento da Árvore dado a toda pessoa no primeiro uso. Nunca diminui. Representa a graça que vem antes do esforço (Jr 17:7-8) **[D2]**. |
| **Aparelho** | O celular onde o app roda. Dado "só no aparelho" fica no IndexedDB e nunca vai ao servidor. |
| **Árvore** (`tree`) | Visualização do caminho da pessoa. Tem Água, Raízes, Galhos, Folhas e Jardim. Nunca regride. Não tem percentuais. É uma **projeção** de dados de aprendizagem e de missões, não uma entidade com regras próprias. A imagem é bíblica (Jr 17:7-8; Sl 1:3). A Árvore **não** é o Mapa das Sefirot e nunca é desenhada sobre ele (RN-85). |
| **Assinatura de revisão** | Bloco `reviews` no arquivo de conteúdo com domínio, nome, registro profissional (quando houver), data e `block_hash` (hash do bloco revisado). Só vale se o hash atual do bloco for igual ao `block_hash` e se o check `review-approvals` encontrar a aprovação do Revisor daquele domínio (RN-59). Sem assinatura válida do domínio exigido, o CI recusa publicar. |
| **Bloco da tradição judaica** (`jewish_block`) | Bloco de regime `estudo_fe`, com `tradition: judaica` e `layer: tradicao_judaica`, que explica um nó ou um par do Mapa das Sefirot em 3 a 5 telas. Título na tela: "Na tradição judaica: {nome do nó ou do par}". Só existe em Dia cuja Lição de `ethos` tem `sefirot_link`, e ocupa o lugar do Bloco opcional daquele Dia. Exige assinatura `jewish` (RN-82). O parecer d1 o chamava "Raiz judaica"; o nome mudou porque **Raiz** já é elemento da Árvore. |
| **Bloco opcional** | No máximo um por Dia: uma História **ou** uma Prática de fé **ou** Fechar o dia **ou** um Bloco da tradição judaica. Vem depois do Núcleo e da Missão. Pular não custa nada. |
| **Camada de fé** | Conjunto dos blocos de regime `estudo_fe` e `pratica_fe`. **Sempre visível**; não há opção de ocultar (F-05). Cada bloco é opcional: a pessoa pode pulá-lo sem custo. Não é condição de acesso, não gera XP e tudo o que a pessoa faz nela fica só no aparelho. |
| **Círculo** | Encontro presencial semanal de uma Turma, conduzido por um Facilitador com um roteiro impresso ou em áudio. |
| **Competência** (`competency`) | Habilidade observável e atômica, com código estável (ex.: `troco.completar`). Cada Item de `knowledge` pertence a uma Competência. |
| **Constância semanal** | Número de dias praticados na semana corrente, comparado com a meta que a pessoa escolheu (1 a 7). Zera toda segunda-feira sem mensagem. Substitui o streak. |
| **Conta** | Identidade no servidor, criada por Google ou por **código de e-mail** (6 dígitos digitados no próprio app; o link no mesmo e-mail é alternativa). Só existe depois de "Guardar minha árvore". Uma Conta liga-se a no máximo um Perfil do aparelho em cada aparelho (§8.7). |
| **Conteúdo como código** | Lições, missões e histórias escritas em arquivos YAML/MDX no repositório, validadas por Zod e publicadas pelo CI. Não há painel administrativo no MVP. |
| **Cuidado** | Módulo só no aparelho: tela "Preciso de ajuda agora", botão "Sair agora", check-in por botões, rodapés e blocos de proteção. Funciona sem rede e sem conta. |
| **Dia** | Posição na sequência da Trilha (Dia 1, Dia 2…). **Não** é dia do calendário. A pessoa pode fazer o Dia 3 numa terça e o Dia 4 três semanas depois. Um Dia é de um de dois tipos (`kind`): `lesson` (tem Lição) ou `rest` (Dia de pausa). Identidade estável: `(path_code, day_number)`. |
| **Dia de descanso** | Dia da semana que a pessoa escolhe para descansar na Constância semanal (RN-41). Não confundir com Dia de pausa. |
| **Dia de pausa** (`rest`) | Dia da Trilha sem Lição nova (na fatia, o Dia 7). Tem Missão, Bloco opcional e, se houver Competência devida, Revisão espaçada. Conta como concluído quando a pessoa toca em "Seguir" na tela do Dia (RN-27). |
| **Dia do calendário** | Data local da pessoa, no fuso do perfil (padrão `America/Sao_Paulo`). Usado só para tetos de XP, Revisão espaçada e Constância semanal. |
| **Domínio** (`mastery`) | Estado de uma Competência quando a pessoa acerta Itens dela em **dois Dias do calendário diferentes**, com instâncias diferentes. Gera uma Folha. Não gera XP extra. Nunca é perdido. |
| **Eixo** | Grande área prática: **M** mente e números, **$** dinheiro e proteção, **E** emoções e comunicação, **C** corpo e saúde, **A** comida acessível, **D** direitos e acessos. Cada Galho da Árvore é um Eixo. |
| **Espaço pessoal** | Área só no aparelho: caderno, Fechar o dia, mapa de apoio, resposta aberta do Dia 1, cartas não enviadas guardadas, histórias lidas, Jardim. |
| **Facilitador** | Adulto de igreja, ONG, CRAS ou escola que abre uma Turma e conduz o Círculo. Persona primária do piloto. |
| **Fechar o dia** | Exercício local de três perguntas (o que aprendi, o que fiz, o que levo amanhã), com modo curto. Nada vai ao servidor. |
| **Folha** (`leaf`) | Elemento da Árvore que aparece quando uma Competência atinge Domínio. |
| **Formatura** | Tela do Dia 21 (piloto). Oferece a próxima trilha **ou** seguir sem o app. As duas escolhas contam como sucesso. |
| **Galho** (`branch`) | Elemento da Árvore. Um Galho por Eixo, que aparece na primeira lição concluída daquele Eixo. |
| **História** | Bloco de `estudo_fe` com o formato de hb: contexto, texto recontado, Versículo-chave, virada, compreensão, outras vozes, reflexão, ponte. As Histórias formam a coleção **"Gente que voltou"**, nome usado na interface (F-14). |
| **Item** (`item`) | Uma pergunta da Prática. Tem tipo de atividade (`knowledge` ou `discernment`). Pode ser **gerado** (Template + Semente de geração) ou **autoral** (escrito à mão). |
| **Jardim** | Parte da Árvore ligada às Histórias e às Práticas de fé. Só no aparelho. Não tem números nem contadores. Não lê o Mapa das Sefirot nem os Blocos da tradição judaica (RN-16). |
| **Ledger** (`ledger_entry`) | Livro-razão append-only de XP no servidor. Correção só por lançamento compensatório. |
| **Lição** | O conteúdo do Núcleo de um Dia: Microlição + Prática. |
| **Lição de perdão** | A Lição do Dia 16 do piloto, "Perdão: o que é e o que não é" (`topic: perdao`). Só é publicada com o Protocolo P completo (I22, §6.11). |
| **Mapa das Sefirot** (`sefirot_map`) | Mapa de estudo **estático e igual para todos**, da tradição judaica, que organiza o currículo de `ethos` por pares em equilíbrio (F-03). Não mostra nada sobre a pessoa: nem progresso, nem marca, nem contagem. Abre só pelo link "De onde vem a imagem da árvore" e pelos Blocos da tradição judaica (RF-40). |
| **Microlição** | Explicação de um conceito, uma ideia por tela, com áudio. Dura 2 a 3 minutos. |
| **Missão** (`mission`) | Ação fora da tela, proposta em cada Dia, sempre com uma Variante sem custo, sem sair de casa e sem contato obrigatório. Nunca gera XP. Faz crescer uma Raiz. |
| **Modo calmo** | Preferência que esconde XP, sons e animações. |
| **Nó sefirótico** (`sefirot_node`) | Valor da lista fechada de RN-80: `chochmah_binah`, `daat`, `chesed_gevurah`, `tiferet`, `netzach_hod`, `yesod`, `malchut`. Não existe nó para uma Sefirá lateral sozinha nem para `keter`. Um Nó sefirótico **nunca** é Competência, nunca gera Folha e nunca tem Domínio. |
| **Núcleo** | Microlição + Prática de um Dia. Cerca de 5 minutos. Há sempre uma versão de 3 minutos. |
| **Pack de lição** (`lesson_pack`) | Arquivo JSON imutável, nomeado pelo hash do conteúdo, com tudo o que o aparelho precisa para um Dia, inclusive a Camada de fé. É **idêntico para todas as pessoas**. O aparelho guarda todos os packs publicados (RF-30). |
| **Perfil do aparelho** | Separação local entre pessoas que dividem o mesmo celular. Cada Perfil tem seu Espaço pessoal, PIN opcional e no máximo uma Conta ligada. Trocar de Perfil encerra a sessão da Conta (§8.7). |
| **Portão de segurança** (`safety_gate`) | Tela de três botões no início da Lição de perdão: [Isso acontece comigo] [Quero continuar] [Hoje não]. A escolha não é guardada em lugar nenhum (RN-102). |
| **Prática** | Os 3 a 5 Itens do Núcleo, mais 1 Item de Revisão espaçada quando houver. |
| **Prática de fé** | Bloco de regime `pratica_fe` (ex.: "Parar e ouvir", "Descanso possível"). Sempre ao lado de uma versão reflexiva sem invocação. Nada é registrado, nem no aparelho como contagem. |
| **Praticar** | Botão da Árvore que abre uma Revisão espaçada avulsa (`kind: review`) de uma Competência revisável já praticada (RN-29a). |
| **Protocolo P** | Conjunto de salvaguardas obrigatórias para todo conteúdo com `topic: perdao`: aviso com "Pular sem perda", Portão de segurança, primeira tela fixa "O que perdão não é", bloco de ajuda com 180, 100, 188 e 190, "Sair agora" em todas as telas e carta não enviada que, por padrão, não é salva (§6.11) **[r]**. |
| **Raiz** (`root`) | Elemento da Árvore que cresce quando a pessoa marca uma Missão como "Fiz" ou "Tentei" pela primeira vez. Nunca é removida. |
| **Regime** (`regime`) | Classificação de cada bloco de conteúdo: `techne` (habilidade verificável), `ethos` (caráter, emoção, comunicação), `estudo_fe` (estudo da Escritura e da tradição judaica; a tradição judaica é raiz, nunca norma, RN-57), `pratica_fe` (oração, silêncio, descanso). Decide o que pode gerar XP e onde o dado mora. |
| **Revisão espaçada** | Item de uma Competência já praticada, apresentado em intervalos crescentes (1, 3, 7, 16, 35 Dias do calendário). |
| **Revisor** | Pessoa com nome, papel e, quando couber, registro profissional, que assina o conteúdo do seu domínio (`review_domain`). O Revisor judeu tem Veto (RN-54). |
| **Semana da Turma** | Semana do calendário que o Facilitador marca como Semana 1, 2 ou 3 da Turma. Serve só para sugerir os Dias da semana (Semana 1 = Dias 1 a 7) e escolher o roteiro do Círculo. Nunca bloqueia Dias (RF-31a). |
| **Semente de geração** (`seed`) | Inteiro sem sinal de 32 bits (0 a 4.294.967.295; no banco, `bigint`) que, com um Template, produz uma instância determinística de Item. **Não confundir** com a antiga moeda "Seeds", que não existe no MVP. Na interface, a palavra "semente" só aparece na linguagem da Árvore e do manifesto. |
| **Status de missão** | `fiz`, `tentei` ou `nao_deu`. Único dado de Missão que vai ao servidor. |
| **Template** (`item_template`) | Gerador determinístico de Itens, escrito em TypeScript puro, revisado por um educador matemático, identificado por `(code, version)`. Uma versão publicada nunca é apagada nem editada (RN-34a). |
| **Tentativa** (`attempt`) | Registro de uma passagem pelo Núcleo de um Dia (`kind: lesson`) ou por uma Revisão espaçada avulsa (`kind: review`). Guarda só a **primeira** resposta de cada posição (RN-28). |
| **Texto recontado** | Narração própria, em linguagem simples, de um texto bíblico, escrita pelo editor e assinada pelo revisor evangélico. Não é tradução de terceiros. É o modo padrão do piloto (F-09, RN-53). |
| **Tipo de atividade** (`activity_kind`) | `knowledge` (tem gabarito, é corrigido), `discernment` (sem gabarito; mostra posições e razões; a resposta nunca sai do aparelho) e `contemplative_practice` (Prática de fé). |
| **Trilha** | Sequência ordenada de Dias. O MVP tem uma: **"Renovar a Mente"**. |
| **Turma** (`cohort`) | Grupo de pessoas ligadas a um Facilitador por um código de 6 caracteres. |
| **Variante sem custo** | Versão da Missão que não custa dinheiro, não exige sair de casa e não exige falar com ninguém. Obrigatória em toda Missão. |
| **Versão de 3 minutos** (`short`) | Variante curta do Núcleo: Microlição resumida e os Itens que o pack lista em `short_slots`. A versão completa é `full`. As duas contam como Lição concluída (RN-02). |
| **Versículo-chave** (`key_verse`) | Um único versículo, ou trecho curto, destacado na História com referência estruturada (RN-51). Sem licença, aparece em redação própria fiel, com a marca "(adaptado)" e a referência (F-09, RN-53). |
| **Veto** | Poder do Revisor judeu sobre conteúdo judaico, incluindo a Cabala: sem a assinatura `jewish`, o bloco não é publicado; um pedido de mudança dele num PR reprova o check `review-approvals`; uma assinatura retirada despublica o bloco no build seguinte (RN-54, RN-59). |
| **Visitante** | Pessoa que usa o app sem Conta. Tudo fica no aparelho até "Guardar minha árvore". O servidor não recebe nenhum dado de aprendizagem, fé ou reflexão do Visitante. (A plataforma registra o download do app e dos packs, com IP e horário, como em qualquer site; ver RN-75.) |
| **XP** | Pontos de prática. Inteiros, não gastáveis, sem níveis nomeados. Medem prática feita, não valor pessoal. |

**Termos proibidos na interface** (lista verificada por lint, etapa E4; a fonte executável é `content/lint/terms.yaml`, com expressão exata, escopo e exceções, RN-58a): "Seeds", "Sementes" como moeda, "streak", "sequência perdida", "nível" com nome (Semente, Aprendiz, Explorador, Construtor, Transformador, Mentor, Legado), "Duolingo", "PNL", "neuroplasticidade", "reprogramar a mente", "treino cerebral", "QI", "domine seus medos", "combater a raiva", "mindfulness cristão", "fariseu" como sinônimo de hipócrita, "Deus promete" ligado aos textos da RN-50, as frases de pressão sobre perdão marcadas **L** em RN-101.
Regras próprias da Cabala (§6.10): os nomes das Sefirot (Keter, Chochmah, Binah, Da'at, Chesed, Gevurah, Tiferet, Netzach, Hod, Yesod, Malchut) e a palavra "Sefirot" são proibidos **fora** do Mapa das Sefirot e dos Blocos da tradição judaica assinados (RN-94). Proibidos em toda parte, sem exceção na interface: os Nomes divinos de RN-86, a escrita hebraica (RN-87) e as combinações de RN-88.

---

## 2. Visão e princípios invioláveis

### 2.1 Visão

O Evolum é uma escola da vida gratuita, de **identidade judaico-cristã** declarada e hospitalidade radical, para adultos que a escola deixou para trás **[F-01, F-03]**. "Judaico-cristão" quer dizer, na prática: um projeto cristão que reconhece e honra a raiz judaica e deixa a tradição judaica falar com a própria voz (I29). Não quer dizer fusão das duas tradições **[d1]**. A Bíblia é a norma; a tradição judaica é a raiz (F-02).

**Regra fundamental: "O sábio é aquele que aprende com todos"** (F, inspirada em Pirkei Avot 4:1, em harmonia com Pv 1:5 e 1 Ts 5:21). No produto: o aprendiz aprende com todas as pessoas (o vizinho, a Turma, o Facilitador, quem pensa diferente); o app valoriza aprender em dupla, a escuta e a humildade intelectual; ninguém é tratado como aluno inferior. No conselho e no desenvolvimento: toda voz é ouvida antes de decidir, e uma recomendação contrária não é descartada sem ser lida. Limite: aprender com todos não é adorar com todos. Pessoas, filosofia e ciência ensinam como método e experiência; a fonte espiritual é a Escritura (I34). O propósito tem três camadas, e a ordem importa (g §2.1, m acordo 2):

1. **Entrega** capacidades práticas: contas do dia a dia, dinheiro, proteção contra golpes, direitos, literacia de saúde e comida, e psicoeducação segura sobre emoções e comunicação.
2. **Oferece** a Escritura e a comunidade, sem medir a fé de ninguém.
3. **É movido** pela fé e pela inquietação de quem o faz.

A Palavra de Deus é a raiz de quem faz o Evolum e o dom que ele oferece. Ela não é o mecanismo que faz o app funcionar (g §4.1, m A3). O Evolum não promete transformar vidas nem o mundo. Ele oferece **ocasiões** de transformação. Romanos 12:1-2 fundamenta essa postura: o verbo de 12:2 é um imperativo que, na leitura mais comum, está na passiva, uma ordem para deixar-se transformar (m C-d; conferir o texto final com o revisor evangélico **[V]**).

**Promessa pública:** "Renove sua mente. Cuide da sua vida. Cuide de quem está perto. Não se conforme." O slogan "Uma revolução de dentro para fora" pode ficar. "Duolingo para a vida" é só descrição interna do formato e não aparece em material público (m A6).

**Medida de sucesso:** a pessoa age fora da tela e precisa cada vez menos do app.

### 2.2 Princípios invioláveis

Os princípios abaixo valem para todo código e todo conteúdo. Eles se dividem em dois níveis (m X1):

- **Nível 0:** bloqueia o build. Cada um tem pelo menos um teste automatizado nomeado na etapa indicada (§10).
- **Nível 1:** checklist obrigatório de PR e de editorial. Não tem teste automatizado completo.

| Código | Princípio | Nível | Teste ou verificação |
|---|---|---|---|
| **I1** | Nenhum conteúdo é bloqueado por dinheiro, moeda ou desempenho. Todos os Dias da Trilha ficam abertos. | 0 | E8: teste de rota; E4: schema não aceita campo de bloqueio |
| **I2** | Sem streak punitivo, vidas, ligas, ranking, escassez falsa, autoplay, confirmshaming. | 1 | Checklist de PR (lista de c §10.2) |
| **I3** | Sem recompensa variável ou aleatória. | 0 | E9: teste de que toda `reward_rule` tem valor fixo |
| **I4** | Retorno sem perda e sem culpa. Descanso escolhido conta como dia praticado. | 0 | E13: teste E2E dos 30 dias **[D2]** |
| **I5** | A Árvore nunca regride, murcha, seca nem mostra desequilíbrio. | 0 | E10: teste de propriedade sobre a projeção |
| **I6** | As Sefirot aparecem só no Mapa das Sefirot e nos Blocos da tradição judaica assinados por `jewish`. Nunca entram no progresso, na Árvore, no servidor, em métricas, em XP ou em notificações. Nenhum conteúdo se liga a uma Sefirá lateral sozinha nem a Keter. Nomes divinos, escrita hebraica decorativa, ritos e práticas sobre as Sefirot ficam fora. Nenhuma leitura cristológica das Sefirot **[F-03, d1]**. | 0 | RN-80 a RN-95, com os testes de E1, E4, E10, E11 e E17; o resto (qualidade do texto, dois polos na mesma unidade, desenho) é checklist editorial sob Veto `jewish` |
| **I7** | Nenhuma recompensa, métrica individual, notificação de cobrança ou KPI ligado à fé. A Camada de fé é sempre visível (F-05), nunca é condição de acesso e nunca gera XP. | 0 | E9: gates; E15: teste de que nenhum evento de `estudo_fe`/`pratica_fe` chega ao servidor **[D2]** |
| **I8** | Sem peso, IMC, calorias, dieta, jejum alimentar, meta de água, recompensa por corpo ou ingestão. | 1 | Lint de termos + checklist editorial |
| **I9** | Sem promessa de cura, prosperidade, inteligência, QI, "neuroplasticidade" ou "frequências". | 1 | Lint de termos + `promise_disclaimer` (RN-51) |
| **I10** | "Preciso de ajuda agora" sempre visível, sem login e offline. "Sair agora" nas telas de crise e violência e em todas as telas da Lição de perdão. | 0 | E5: teste E2E offline sem conta; E11: P6 (RN-103) |
| **I11** | Fé, emoção, saúde, perdão e reflexão ficam só no aparelho: o que a pessoa sente, escolhe, escreve, ora ou lê na Camada de fé nunca sai dele. O pack é idêntico para todos. Nenhuma URL, query string, cabeçalho, pedido de áudio, passagem pelo middleware ou evento de observabilidade revela que a pessoa abriu um bloco de fé, de emoção, de cuidado, o Mapa das Sefirot, as telas do Protocolo P (Aviso, Portão de segurança, tela 2, carta não enviada) ou o Bloco opcional do Dia 16, nem qual botão tocou nelas (§8.6, §8.9). **Limite declarado:** com Conta, o servidor conhece, em **todo** Dia, inclusive o 16, o número do Dia, a tentativa dos Itens `knowledge` do Núcleo e o Status de missão (§8.6 item 4, RNF-06, RN-102). Isso é conceito aprendido e ação marcada, não emoção nem fé. | 0 | E11: teste E2E que inspeciona **corpo, URL, query e cabeçalhos** de toda requisição, com e sem sessão (lista de ids sensíveis definida em §8.6, "Testes"); E5: `matcher` do middleware e teste de que o check-in não gera evento no Sentry; E4: hash do pack não varia por preferência; E4: RN-101 regra 14 (Dia 16 sem áudio humano) |
| **I12** | Se o app pergunta, precisa saber responder: nenhuma pergunta aberta que provoque revelação de risco; nenhuma escala clínica. | 0 | E4: lint que rejeita campo de texto livre fora da lista permitida (RN-63) |
| **I13** | Todo bloco factual ou bíblico tem `reference`, `tradition`, `layer`; relações entre tradições nunca são `equivale_a`. | 1 | Schema Zod (E4) cobre a parte automatizável |
| **I14** | Conteúdo de domínio sensível só é publicado com assinatura do Revisor daquele domínio. Conteúdo judaico, incluindo a Cabala, só com assinatura `jewish`, sob Veto (F-13). | 1 (vira 0 no CI de conteúdo) | E4: CI recusa publicação sem assinatura; check `review-approvals` por domínio (RN-59) |
| **I15** | IA não gera versículo nem citação, não publica, não diagnostica. O fluxo funciona sem IA. A correção de matemática é código determinístico. | 0 | E1: lint de dependências proíbe SDKs de LLM; E3: testes do motor |
| **I16** | O cliente nunca envia valor de XP. O ledger é append-only imposto pelo banco. Idempotência por constraint. | 0 | E2 e E9: testes contra Postgres real |
| **I17** | Público 18+ no MVP. A declaração é pedida na entrada, antes da primeira Lição, e de novo ao criar Conta (RF-04). | 0 | E6: teste E2E da declaração na entrada; E7: teste de bloqueio no registro |
| **I18** | Sem patrocínio de ultraprocessados, bebidas açucaradas, suplementos; financiador não influencia conteúdo. | 1 | Política de financiamento |
| **I19** | Nenhum benefício real por desempenho. | 1 | Não há benefício no MVP |
| **I20** | Neutralidade político-partidária: justiça e direitos sim; partido, candidato e eleição nunca (m B5). | 1 | Checklist editorial |
| **I21** | Toda Missão tem Variante sem custo, sem sair de casa e sem contato obrigatório. "Não deu" é aceito sem perda. | 0 | E4: schema exige `variants.no_cost` com flags |
| **I22** | Perdão ≠ reconciliação ≠ permanência ≠ esquecimento ≠ desistir de justiça ≠ obrigação. Conteúdo com `topic: perdao` só é publicado com o Protocolo P completo (§6.11). Missão sobre perdão ou sobre o próprio erro só existe como carta não enviada. Nada sobre perdão sai do aparelho **além do que sai de qualquer Lição**: a tentativa dos Itens de conceito e o Status de missão de `d16.carta` (RN-102). A escolha do Portão, a carta, a Compreensão do Bloco e a passagem pelas telas do Protocolo P não saem. Nenhum dado registra se a pessoa perdoou, e nenhum identificador que vai ao servidor contém "perdao" **[F-06, r]**. | 0 | E4: lint do Protocolo P, 14 regras com fixture (RN-101); E5 e E11: testes P1 a P14 (RN-103) |
| **I23** | Blocos de proteção gerados pelo sistema a partir de `sensitive_flags`, nunca digitados pelo autor. O mesmo vale para a tela "O que perdão não é" (`content/care/forgiveness.yaml`) e para o cabeçalho de fonte judaica (RN-92). | 0 | E11: teste de renderização; P5 (RN-103); RN-92 |
| **I24** | Sofrimento nunca é castigo; ansiedade e depressão nunca são falta de fé. | 1 | Checklist editorial |
| **I25** | Regra "farinha e Torá" (t) e Mt 6:25-34 (D2): nenhuma lição de esforço ou contentamento sem tratar, na mesma unidade, de necessidade material e direitos **[D2]**. | 1 | Teste estrutural do editorial (RN-55) |
| **I26** | "PNL" não é marca nem promessa. | 1 | Lint de termos |
| **I27** | Cronômetro desligado por padrão. | 0 | E6: teste de componente |
| **I28** | Modo calmo disponível. | 0 | E13: teste E2E |
| **I29** | A fonte judaica fala por si; sem supersessionismo; sem "fariseu" pejorativo; nenhuma frase do tipo "e Jesus completou isso" depois de uma fonte judaica. | 1 (parte automatizável é Nível 0 em RN-89) | Checklist + Veto do Revisor judeu (F-13) |
| **I30** | Tempo de tela nunca é métrica de sucesso. | 1 | Revisão das views de métricas (E15) |
| **I31** | Nenhum conteúdo demoniza outra religião, incluindo as de matriz africana (m B1). | 1 | Checklist editorial |
| **I32** | Nada, dentro ou fora do app, é condicionado à fé, à presença em culto ou ao desempenho, inclusive nos parceiros (m L2). | 1 | Termo de parceria (§12) |
| **I33** | Não existe moeda no MVP. Não há carteira, loja, produto nem pedido no código (m acordo 14). | 0 | E1: teste de arquitetura que falha se algum **nome exato** de tabela, coluna de tipo, segmento de rota ou rota de API, comparado por fronteira de palavra (`snake_case` e `kebab-case` separados em palavras), for um destes: `wallet`, `shop`, `store`, `product`, `order`, `purchase`, `coin`, `seed_balance`. Por isso a tabela de eventos chama `app_event` e o tipo de Item "ordenar" chama `sequence`. Coluna de ordem chama `position` (nunca `sort_order` nem `display_order`), regra escrita no `AGENTS.md` |
| **I34** | Aprender com todos (regra fundamental, §2.1): nenhum texto trata o aprendiz como inferior; o conteúdo valoriza aprender com o outro e a escuta; aprender com todos não é adorar com todos (F-02 continua valendo). | 1 | Checklist editorial e de conselho; texto de missão no manifesto (E0) |

---

## 3. Personas

As personas são **arquétipos hipotéticos [H]**, a validar na fase 0. Vêm de a §2, h §2 e g §3.4.

| Código | Persona | Contexto | O que precisa do Evolum | Barreiras que o produto trata |
|---|---|---|---|---|
| **P1** (primária) | **Jéssica**, 31, mãe solo, operadora de caixa, Zona Leste de São Paulo | Android de entrada com memória cheia, plano controle, 1h10 de ônibus, nome negativado, evangélica | Sair do vermelho, não cair em golpe, ter paz | 5 min com áudio e offline; nada pede dado íntimo; fé presente sem cobrança |
| **P2** | **Dona Lúcia**, 62, aposentada, interior de Minas | Lê devagar, usa WhatsApp por áudio, católica, alvo frequente de golpe | Não ser enganada, ler a Bíblia com mais entendimento | Áudio em tudo, letra grande, alvos de 48 px, "Não sei" sem vergonha |
| **P3** | **Carlos**, 20, entregador de app, Recife | Dificuldade com matemática e leitura; sem religião | Ficar "mais esperto", passar em processo seletivo | Começo fácil (N0–N2); fé sempre visível (F-05), mas cada bloco de fé é opcional, pulável sem custo e nunca medido |
| **P4** (primária no piloto) | **Facilitador**: pastor de periferia, coordenadora de ONG ou técnica de CRAS | Lidera 10 a 200 pessoas; pouco tempo; pouca familiaridade com tecnologia | Material sério e gratuito; saber se a turma avançou, sem vigiar ninguém | Código de turma; roteiro de Círculo imprimível; painel só agregado (k ≥ 5) |
| **P5** (operacional) | **Revisor**: evangélico tradicional, judeu (com Veto), psicólogo com CRP, educador matemático, finanças, linguagem simples | Lê no celular, sem ferramenta técnica | Ler a lição como o público verá e assinar | Preview no celular; aprova o PR pela própria conta do GitHub, conferida pelo check `review-approvals`, ou, se não tiver conta, pelo caminho de F-19 (RN-59) |
| **P6** (operacional) | **Editor de conteúdo** | Escreve YAML/MDX com ajuda de modelos | Saber na hora o que falta para publicar | Mensagens do CI em português, com o campo e a regra violados |

Fora do recorte: menores de 18 anos; o próprio fundador como usuário-alvo (a §2, g §2.1).

---

## 4. Requisitos funcionais

Formato: **RF-xx · Nome · Entrega (F = fatia, P = piloto)**. Os critérios de aceite são verificáveis por teste ou por inspeção objetiva.

### 4.1 Entrada, visitante e conta

**RF-01 · Tela de entrada · F**
A primeira tela diz, em no máximo 4 linhas: o que é o Evolum; que tem identidade judaico-cristã (feito por cristãos, com raiz judaica declarada, aberto a todos) (F-01, F-03); que o essencial é gratuito para sempre; e que não vendemos dados. Tem dois botões: "Começar agora" e "Já tenho conta". Tem o botão "Preciso de ajuda agora".
- CA1: A tela renderiza offline depois da primeira visita.
- CA2: Nenhuma requisição de rede leva dado pessoal antes do toque em "Começar agora".
- CA3: O texto não contém "Duolingo", "transformar o mundo" nem termos da lista proibida (§1).
- CA4: A tela de entrada é página estática gerada no build. O servidor não lê sessão para montá-la (§8.6).
- CA5: O texto da identidade vem de `content/ui/entrada.yaml`, com assinatura `biblical_evangelical` e, na parte que fala da tradição judaica, `jewish`. Texto de partida **[d1]**: "Um projeto cristão, com raiz judaica declarada, aberto a todas as pessoas." A redação final é do fundador e dos dois Revisores. Até as duas assinaturas, o texto é `draft`: o preview o mostra com a faixa, e o build de produção falha (RN-59). Por isso as duas assinaturas são condição de E19.

**RF-02 · Modo visitante · F**
"Começar agora" leva, nesta ordem, a: (1) declaração de idade (RF-04); (2) primeira tela do onboarding (RF-03, tela 1, pulável); (3) Dia 1. Não pede Conta. Tudo o que o Visitante faz fica no IndexedDB do Perfil do aparelho.
- CA1: Com a rede desligada depois do carregamento inicial, o Visitante conclui o Dia 1 inteiro.
- CA2: Um teste E2E confirma que o servidor não recebe nenhum POST antes da criação da Conta.
- CA3: Meta de tempo da entrada até o primeiro Item: até 2 minutos **[H]**, medido no teste de usabilidade da fase 0.

**RF-03 · Onboarding em três telas · F**
A tela 1 aparece antes do Dia 1, porque muda a forma de ler a Lição. As telas 2 e 3 e a pergunta aberta aparecem **depois** do fim da primeira Lição e antes da oferta "Guardar minha árvore". Motivo: proteger a meta de 2 minutos até o primeiro Item (RF-02 CA3) **[H, validar na fase 0]**.
Telas: (1) "Como prefere aprender?" [Ouvir e ler] [Só ler] + tamanho de letra A / A+ / A++ com prévia; (2) "O que você quer melhorar primeiro?" (uma escolha, mudável depois: Contas do dia a dia, Dinheiro e golpes, Lidar com emoções, Conhecer a Bíblia, Ainda não sei); (3) "Quanto tempo por dia?" (3 min, 5 min, 10 min, Varia). Depois, uma pergunta aberta opcional: "O que você gostaria que mudasse na sua vida?".
- CA1: Não há pergunta sobre religião, renda, saúde, humor, sono ou estresse.
- CA2: A resposta aberta fica só no aparelho e reaparece no Dia 21 (P).
- CA3: Cada tela tem "Pular".
- CA4: A escolha da tela 2 não muda a ordem da Trilha no MVP. Ela só personaliza a frase de abertura da tela Hoje **[H]**.

**RF-04 · Confirmação de idade · F**
A declaração acontece em dois momentos:
1. **Na entrada**, depois de "Começar agora" e antes da primeira Lição: "O Evolum é para pessoas com 18 anos ou mais." Botões [Tenho 18 anos ou mais] e [Tenho menos de 18]. A segunda opção mostra "O Evolum ainda não atende menores de 18 anos." e o botão "Preciso de ajuda agora". A declaração fica só no aparelho, no Perfil.
2. **Ao criar Conta**, a pessoa marca "Tenho 18 anos ou mais". Sem a marca, a Conta não é criada.
- CA1: Teste E2E: sem a marca, o botão "Criar conta" fica desativado e o endpoint de registro recusa com 403.
- CA2: Não se pede data de nascimento.
- CA3: Teste E2E: quem toca em [Tenho menos de 18] não chega a nenhuma Lição; a tela de ajuda continua acessível.
- CA4: Se a declaração na entrada é suficiente para o Visitante é pergunta do jurídico (E-09 **[V]**). Até a resposta, implementa-se como descrito acima.

**RF-05 · Guardar minha árvore (criar Conta) · F**
Depois do fim da primeira Lição (e das telas 2 e 3 do onboarding), o app oferece "Quer guardar sua árvore? Crie sua conta." Opções: Google e código por e-mail (a pessoa digita no app o código de 6 dígitos que recebeu; o mesmo e-mail traz um link como alternativa). Ao **criar** uma Conta nova, a fila local do Perfil sincroniza (RF-30). Ao **entrar** numa Conta que já existe ("Já tenho conta") com fila de Visitante pendente, o app pergunta "Juntar o que você fez neste celular à sua conta?" [Juntar] [Não juntar]. O botão em destaque é "Não juntar". "Não juntar" descarta a fila de tentativas e status de missão pendentes e mantém o Espaço pessoal do Perfil (§8.7).
- CA1: Depois de criar a Conta, recarregar a página mostra o mesmo XP e a mesma Árvore.
- CA2: A sincronização da fila do Visitante gera XP exatamente uma vez (teste de integração com retry duplicado).
- CA3: Dados do Espaço pessoal e da Camada de fé **não** sincronizam (teste de rede).
- CA4: A tela de login não tem CAPTCHA cognitivo e aceita colar e gerenciador de senhas (WCAG 3.3.8).
- CA5: Teste E2E: o código de 6 dígitos, digitado no PWA instalado, cria a sessão no próprio PWA (não no navegador do app de e-mail). Teste manual em Android com Gmail antes de E19.
- CA6: Teste E2E: "Já tenho conta" com fila pendente e escolha "Não juntar" não envia nenhuma tentativa ao servidor.
- CA7: O código de 6 dígitos vale 10 minutos e aceita no máximo 5 tentativas de verificação. Na 6ª, o código é invalidado e a pessoa pede outro. Teste de integração (N11) **[V opção do plugin, E-07]**.
- CA8: O login com Google no PWA instalado volta ao próprio PWA com sessão criada. Teste manual em Android real antes de E19 (N14).
- CA9: Antes de ligar uma Conta a um Perfil, o app procura o `user_id` nos outros Perfis de `evolum-meta`. Se achar, recusa com "Esta conta já está em outro perfil deste celular." e encerra a sessão (§8.7, N2).

**RF-06 · Perfis do aparelho e PIN · F (PIN cifrado: P)**
O aparelho pode ter vários Perfis. Cada Perfil tem apelido, Espaço pessoal próprio e PIN opcional de 4 a 6 dígitos.
- CA1: Trocar de Perfil não mostra nenhum dado do Perfil anterior.
- CA2: A tela de PIN explica, em uma frase, o que o PIN protege e o que não protege (m L5). Texto de partida: "O PIN impede que outra pessoa abra seu espaço neste app. Ele não protege contra quem copia os dados do celular com ferramentas técnicas." (modelo de ameaça em RN-71).
- CA3 (P): com PIN ativo, o Espaço pessoal fica cifrado (RN-71). Se a etapa E12 provar inviabilidade no aparelho de referência, o CA3 cai e o CA2 continua valendo.
- CA4: Não existe "perfil familiar" que mostre dados de outro adulto.
- CA5: Trocar de Perfil encerra a sessão da Conta no servidor e apaga o cookie (§8.7). Teste E2E: depois de trocar do Perfil 1 (com Conta) para o Perfil 2, nenhuma requisição do Perfil 2 recebe resposta autenticada da Conta do Perfil 1.
- CA6: Um Perfil liga-se a no máximo uma Conta. Entrar com outra Conta num Perfil já ligado é recusado com a mensagem "Este perfil já está ligado a outra conta. Crie outro perfil."
- CA7: Troca de Perfil sem rede: o app grava `pending_logout` em `evolum-meta`. Enquanto ele existir, o cliente não faz nenhuma chamada autenticada, só o logout, que tenta de novo quando a rede volta (§8.7 item 7). Teste E2E: trocar de Perfil em modo avião, voltar a rede, e o Perfil 2 não recebe resposta autenticada (N2).

### 4.2 Navegação e telas principais

**RF-07 · Navegação · F**
Barra inferior com quatro abas, ícone e rótulo sempre visíveis: **Hoje**, **Aprender**, **Minha Árvore**, **Eu**. O botão "Preciso de ajuda agora" fica fixo no mesmo lugar em todas as telas.
- CA1: Alvos de toque de no mínimo 48 × 48 px.
- CA2: A barra não cobre o foco do teclado (WCAG 2.4.11).

**RF-08 · Tela Hoje · F**
Mostra, nesta ordem: saudação neutra; um botão grande para o próximo Dia não concluído; a Missão em andamento, se houver; a Constância semanal (RF-26); o Bloco opcional do Dia, se houver, com o rótulo "Opcional" (a Camada de fé é sempre visível, F-05).
- CA1: XP não aparece na tela Hoje.
- CA2: A tela Hoje nunca mostra dias perdidos, atraso ou contagem regressiva.

**RF-09 · Aprender · F**
Lista todos os Dias da Trilha em ordem, com título, Eixos e estado (não iniciado, em andamento, concluído). Todos os Dias abrem.
- CA1: Um teste confirma que a rota de cada Dia **publicado** responde 200 para Visitante e para Conta, sem depender de Dias anteriores (I1).
- CA2: Um Dia ainda não publicado (na fatia, o Dia 5 e os Dias 9 a 21) aparece como "Em breve", responde 200 e não tem conteúdo. Ele não é "bloqueado": não existe.
- CA3: As rotas `/dia/{n}` são estáticas, geradas no build para **todos** os Dias da Trilha (1 a 21), publicados ou não. Sem pack, a página mostra "Em breve" (§8.6, N8).

### 4.3 Lição, itens e feedback

**RF-10 · Player de Lição (Núcleo) · F**
Sequência: frase "para que serve isso na sua vida" → Microlição (uma ideia por tela) → Prática (3 a 5 Itens) → Revisão espaçada (até 1 Item, se houver Competência devida) → fim da Lição. Barra de progresso em passos ("3 de 6"), não em tempo. Botões "Ouvir" e "Explicar de outro jeito" (texto alternativo escrito por humano, quando existir). A pessoa sai a qualquer momento e volta ao mesmo ponto.
- CA1: A versão de 3 minutos mostra a Microlição resumida e os Itens de `short_slots` do pack (2 Itens). Ela conta como Lição concluída. A tentativa leva `variant: "short"`, e o servidor confere que os slots respondidos cobrem `short_slots` (RN-02).
- CA2: "Ouvir" usa, nesta ordem: (1) o áudio humano do Dia, quando houver, baixado pela regra de §8.6 item 6; (2) o TTS do aparelho (Web Speech API), **só com voz que tenha `localService === true`**, porque uma voz de rede manda o texto a um terceiro (RNF-10, I11) **[V: comportamento por navegador e versão]**; (3) sem nenhuma das duas, o botão "Ouvir" fica indisponível e mostra "Este celular não tem voz instalada para leitura." O app nunca usa voz com `localService === false`. Teste de unidade do seletor de voz (E6); teste manual nos 3 aparelhos de E17 (E-05). Em conteúdo com `topic: perdao` não há áudio humano (RN-101 regra 14): só vale (2) ou (3).
- CA3: Sem autoplay da próxima Lição.
- CA4: Retomada: fechar o app no Item 3 e reabrir volta ao Item 3 (teste E2E).
- CA5: No Dia 1, a versão de 3 minutos responde só parte do pré-teste. Isso é aceito; a análise trata o pré-teste por Item (RF-34 CA3).

**RF-11 · Itens de conhecimento (`knowledge`) · F**
Tipos no MVP (`item_type`): `numeric` (resposta numérica), `choice` (múltipla escolha, 2 a 4 opções), `true_false_reason` (verdadeiro/falso com justificativa escolhida), `sequence` (ordenar por toque, sem arrastar). Todo Item tem "Não sei".
- CA1: A resposta numérica aceita vírgula decimal, ponto de milhar, "R$" e espaços (RN-31).
- CA2: Erro: "Ainda não. Veja por quê:" + explicação do erro diagnosticado + [Tentar de novo] [Seguir]. "Tentar de novo" usa a mesma instância, é só local e não altera nada: a tentativa guarda só a primeira resposta da posição, que é a que conta para conclusão, Domínio, agenda e pré/pós-teste (RN-28).
- CA3: Acerto: confirmação curta + o porquê em uma frase.
- CA4: Estados nunca só por cor: ícone + texto + cor. Feedback anunciado por `aria-live="polite"`.
- CA5: Sem cronômetro (I27).

**RF-12 · Itens de discernimento (`discernment`) · F**
Usados em `ethos` e, no máximo um por Lição, em `techne` (ex.: "depende" no Dia 2), para questões de valor. Não têm gabarito. Depois da escolha, mostram duas ou três posições com suas razões e, quando couber, consequências prováveis.
- CA1: A resposta de `discernment` nunca entra no payload de sincronização (teste de rede).
- CA2: O feedback não usa "certo" nem "errado".

**RF-13 · Revisão espaçada · F**
O app escolhe até 1 Item de Revisão por Lição, da Competência revisável (RN-29) mais atrasada pela RN-21. O Item de Revisão é uma posição própria dentro da mesma tentativa da Lição (`purpose: review`, slot 99, RN-03). Num Dia de pausa, ou quando a pessoa toca em Praticar na Árvore, a Revisão é uma tentativa avulsa (`kind: review`, RN-29a).
- CA1: Teste de unidade da agenda: acerto avança o intervalo; erro volta a 1 Dia do calendário.
- CA2: Fazer uma Revisão gera XP pela RN-03, no máximo uma vez por Competência por Dia do calendário.
- CA3: Praticar só oferece Competências revisáveis que a pessoa já praticou. Ele avança a agenda só se a Competência estava devida (`next_review_on <= hoje`); o servidor confere (RN-29a, N5).

**RF-14 · Fim da Lição · F**
Mostra "Você praticou: {nomes das Competências}", Folhas novas, se houver, e "+{n} XP por concluir a lição" com o link "Por que ganhei isso?". Quando o teto diário for atingido, mostra "Por hoje está ótimo." e nenhum número de XP.
- CA1: No Modo calmo, nenhum número de XP aparece.
- CA2: Para Visitante, o XP aparece como "guardado neste celular".

### 4.4 Missão e Árvore

**RF-15 · Missão · F**
Depois do Núcleo, o app mostra a Missão em até 2 linhas (o quê, quando, quanto tempo) e a Variante sem custo logo abaixo, com o mesmo destaque. A pessoa marca depois **[Fiz] [Tentei] [Não deu desta vez]**.
- CA1: O payload de status contém só `mission_code`, `status`, `client_event_id` e `occurred_at`. Nenhum texto (teste de schema e de rede).
- CA2: As três respostas mostram mensagens sem culpa. "Não deu desta vez" mostra "Tudo bem. A missão continua aqui quando quiser."
- CA3: Marcar a Missão nunca gera XP (teste de gate, RN-05).
- CA4: A primeira marcação "Fiz" ou "Tentei" faz crescer uma Raiz (RN-12).

**RF-16 · Minha Árvore · F**
Mostra Água (desde o primeiro uso), Raízes, Galhos, Folhas e o Jardim. Toque num Galho mostra as Competências do Eixo, o que já foi praticado e o botão Praticar. Há uma **lista acessível equivalente**, com o mesmo conteúdo em texto. No pé da tela, um link discreto: "De onde vem a imagem da árvore" (RF-40), só quando a página tem pelo menos um bloco publicado (RF-40 CA5).
- CA1: Nenhum percentual, nota ou ranking.
- CA2: Nenhum estado visual de murcha, seca ou desequilíbrio (I5).
- CA3: O Jardim não mostra números nem contadores.
- CA4: A lista acessível é lida por TalkBack na ordem: Água, Raízes, Galhos, Folhas, Jardim.
- CA5: Uma Competência não revisável (RN-29) aparece no Galho como "praticada", sem lugar de Folha. A Árvore não promete Folha que a fatia não permite alcançar (N5).
- CA6: Nenhum nome de Sefirá nem Nó sefirótico aparece na Árvore (RN-94).

### 4.5 Camada de fé e Espaço pessoal

**RF-17 · História · F**
As Histórias formam a coleção **"Gente que voltou"**; o nome aparece na interface, no título da lista de Histórias e no cabeçalho de cada uma (F-14). Formato fixo (hb §4): [Aviso gerado por `sensitive_flags`, se houver] → Contexto (2 a 3 frases) → O texto: **Texto recontado** + **Versículo-chave** com referência visível (F-09; texto bíblico literal só com licença, RN-53) → A virada (incluindo a queda; se o texto não narra a volta, a lição diz isso) → Compreensão (2 Itens `knowledge` corrigidos **no aparelho**) → Outras vozes (opcional; **desligado na fatia**, m X2) → Reflexão (1 pergunta, nunca salva) → Ponte com a Lição do Dia.
- CA1: Nenhuma requisição de rede durante ou depois da História carrega dados dela (teste de rede).
- CA2: A Compreensão não gera XP.
- CA3: O campo de Reflexão não tem botão de salvar e é limpo ao sair da tela.
- CA4: Áudio humano da História, quando existir, toca com "Ouvir". Ele é baixado junto com todo o áudio do Dia, nunca sozinho (§8.6 item 6, N1).
- CA5: A História é um **estado de tela** dentro da rota do Dia. Ela não tem URL, segmento de rota, query string nem fragmento próprio (§8.6). O mesmo vale para Prática de fé, Fechar o dia, check-in e Espaço pessoal.
- CA6: Sem licença, o botão "Ler na sua Bíblia" mostra a referência em letra grande, para a pessoa procurar na Bíblia de papel ou no app que já usa. Não abre link externo.
- CA7: O schema exige `key_verse` dentro do intervalo de `references[]` da História. Sem licença, o Versículo-chave é mostrado com a marca "(adaptado)" (RN-53).
- CA8: Nenhuma História tem `sefirot_link` nem cita nome de Sefirá (RN-81).

**RF-18 · Prática de fé · F**
Mostra lado a lado a versão de fé (ex.: "Parar e ouvir", com Sl 46:10) e a versão reflexiva sem invocação (ex.: "Pare e note"). Tem temporizador opcional de 1, 2, 3 ou 5 minutos, que a pessoa liga se quiser. Não tem botão "concluí".
- CA1: Nada é gravado, nem localmente como contagem (teste de IndexedDB antes e depois).
- CA2: Olhos abertos é a instrução padrão.

**RF-19 · Fé sempre visível e sempre opcional · F**
Decisão do fundador (F-05): a Camada de fé é **sempre visível**. Não existe interruptor para ocultá-la. Ela continua opcional: cada bloco de fé tem "Pular" e pular não custa nada. O Núcleo e a Missão nunca dependem da Camada de fé.
- CA1: Não existe preferência, rota, campo de IndexedDB nem texto de interface para ocultar a fé. O lint recusa as strings "ocultar fé", "Mostrar conteúdo de fé" e o identificador `show_faith` (RN-58a).
- CA2: O XP, a Constância e a Árvore (sem contar o Jardim) do Dia são iguais para quem abre e para quem pula o Bloco opcional (teste E2E, E11).
- CA3: Abrir ou pular um bloco de fé não gera requisição, não grava contagem e não vai ao servidor (I7, I11).
- CA4: O pack é o mesmo para todas as pessoas (I11).
- CA5: Todo bloco de fé mostra, no topo, o botão "Pular" com o mesmo destaque de "Continuar". O texto do botão não usa culpa.

**RF-20 · Blocos gerados pelo sistema · F**
O app renderiza, a partir de campos do conteúdo: (a) o bloco de proteção de cada `sensitive_flag` (RN-52); (b) o aviso `promise_disclaimer` ("O texto narra o que aconteceu. Não é promessa de resultado."); (c) o rodapé fixo das lições de `ethos` (RN-62); (d) a tela "O que perdão não é", a partir de `content/care/forgiveness.yaml`, em todo conteúdo com `topic: perdao` (RN-100); (e) o cabeçalho de fonte judaica, a partir de `tradition: judaica` (RN-92).
- CA1: Um teste de renderização confirma que uma História com `sensitive_flags: [abuso_poder]` mostra Ligue 180 e Disque 100 antes do Contexto.
- CA2: O schema não tem campo de texto livre para esses blocos (I23).

**RF-21 · Fechar o dia · F**
Três perguntas: o que aprendi, o que fiz, o que levo amanhã. Modo curto com uma pergunta. Fica no Espaço pessoal e pode ser o Bloco opcional de um Dia.
- CA1: As respostas ficam no IndexedDB do Perfil e nunca vão ao servidor.
- CA2: Nenhuma pergunta usa culpa ("onde você falhou?").

**RF-22 · Caderno, mapa de apoio e exportação local · F (mapa de apoio: P)**
Caderno de notas livres; mapa de apoio (lista "quem posso procurar", com nomes e telefones digitados pela pessoa). Botão "Exportar meu Espaço pessoal" gera um arquivo JSON baixado no aparelho. Botão "Apagar tudo deste perfil".
- CA1: A exportação não faz requisição de rede.
- CA2: "Apagar tudo" pede confirmação e limpa o IndexedDB do Perfil.

### 4.6 Cuidado

**RF-23 · Preciso de ajuda agora · F**
Tela estática embutida no app shell, alcançável em um toque de qualquer tela, inclusive a de entrada. Contém, com botão de ligar (`tel:`): SAMU 192, CVV 188 (e o site), Polícia 190, Ligue 180, Disque 100, orientação para UBS, UPA, CAPS e CRAS. Texto acolhedor curto. Plano de segurança de três linhas (pessoa para ligar, lugar seguro, afastar o que poderia machucar), que não é salvo. Botão "Sair agora".
- CA1: Teste E2E em modo avião, sem Conta e sem cache de pack, abre a tela (I10).
- CA2: Os números estão num único arquivo `content/care/contacts.yaml`, com `verified_at` e `verified_by`. Se `verified_at` tiver mais de 180 dias **[V]**, o CI **falha** nos builds que alteram `content/` e só **avisa** nos demais (para não travar correções de segurança). Um job agendado abre issue 30 dias antes do vencimento.
- CA3: Nenhum texto diz "estamos acompanhando você".
- CA4: Cada exibição incrementa o contador anônimo `help_shown` (RF-39) quando houver rede, sem identificador de pessoa.
- CA5: A tela de ajuda abre como sobreposição, sem criar entrada no histórico do navegador e sem mudar a URL.
- CA6: A sobreposição aceita o parâmetro interno `section: violencia`, guardado só em memória (nunca na URL). Com ele, a ordem é: frase "O que acontece com você não é culpa sua. Você não precisa perdoar ninguém para pedir ajuda."; 190; Ligue 180; Disque 100; CVV 188; orientação (Delegacia da Mulher, CREAS, Defensoria Pública); o restante da tela; "Sair agora" (RN-100, **[r]**).
- CA7: Quando a sobreposição é aberta pelo botão "Isso acontece comigo" do Portão de segurança, ela recebe também o parâmetro interno `from: safety_gate`, só em memória, e mostra, depois da frase inicial, o botão [Ler "o que perdão não é"]. Esse botão mostra só a tela 2 e encerra a Lição sem Itens, sem Missão e sem efeito em Constância, XP ou Árvore (RN-100 item 2, P3). Aberta de qualquer outro lugar, a sobreposição não mostra esse botão.

**RF-24 · Check-in por botões · F**
Opcional, em "Eu" e no início das Lições de `ethos`, exceto em conteúdo com `topic: perdao`, onde o Portão de segurança ocupa esse lugar e o check-in não aparece (RN-100): "Como você está hoje?" com opções fixas: Bem · Mais ou menos · Mal · Estou pensando em me machucar ou não quero mais viver. A última leva direto à tela RF-23.
- CA1: Teste E2E do fluxo check-in → tela de ajuda roda no CI (r).
- CA2: A resposta não é armazenada em lugar nenhum.
- CA3: Nenhum evento de observabilidade (Sentry, logs) contém o texto do botão tocado (§8.9). Teste: tocar em cada opção e verificar que nenhum evento capturado contém o texto.

**RF-25 · Sair agora, avisos e rodapé · F**
"Sair agora" leva imediatamente a uma tela neutra (uma Lição de números do Dia 1) com `location.replace`. Como as telas de crise e de ajuda são sobreposições que não criam entradas no histórico (RF-23 CA5), Voltar não as encontra. O navegador não permite apagar o histórico; o desenho evita criá-lo. Lições com `content_warning` mostram aviso antes, com "Pular sem perda".
- CA1: Depois de "Sair agora", o botão Voltar do navegador e o gesto de voltar do Android não retornam à tela de crise (teste E2E no navegador; teste manual no PWA instalado).
- CA2: Pular uma Lição avisada não altera Constância, XP nem Árvore negativamente.
- CA3: Se é possível evitar que a miniatura de "apps recentes" do Android mostre a tela de crise fica como verificação de engenharia (E-16 **[V viabilidade]**).
- CA4: Em conteúdo com `topic: perdao`, "Sair agora" aparece em **todas** as telas da Lição, da Missão e do Bloco opcional, e o áudio nunca começa sem toque, mesmo com "Ouvir e ler" (RN-100).

### 4.7 Constância, retorno e preferências

**RF-26 · Constância semanal · F**
A pessoa escolhe a meta (1 a 7 dias por semana) e, opcionalmente, um dia de descanso e uma hora preferida. A tela Hoje mostra "Você praticou em {n} dias nesta semana", com a meta.
- CA1: O Dia de descanso marcado conta como dia praticado a partir do próprio dia (RN-41).
- CA2: Na segunda-feira, o contador volta a zero sem mensagem.
- CA3: Nunca aparece "dias perdidos".

**RF-27 · Retorno sem culpa · F**
Depois de 7 ou mais Dias do calendário sem uso, a primeira tela diz "Que bom te ver. Vamos continuar de onde parou?".
- CA1: **Teste E2E dos 30 dias [D2]:** com o relógio avançado 30 dias, a primeira tela não contém as palavras perda, perdeu, atrasado, atraso, recomeçar, "dias sem", "sentimos sua falta", "você sumiu", nem números de dias ausentes. O teste roda com Modo calmo ligado e desligado.

**RF-28 · Modo calmo · F**
Interruptor em Preferências. Esconde XP, sons e animações em todo o app.
- CA1: Teste E2E percorre o Dia 1 em Modo calmo e não encontra o texto "XP".

**RF-29 · Preferências de acesso · F**
Tamanho de letra, áudio ligado/desligado, alto contraste, economia de dados (sem áudio humano automático, sem imagens decorativas; respeita o cabeçalho `Save-Data`).
- CA1: Com economia de dados, nenhum arquivo de áudio é baixado sem toque explícito.
- CA2: O áudio de um Dia é baixado sempre como grupo completo (Núcleo, Missão e Bloco opcional), nunca por bloco (§8.6 item 6).

### 4.8 Offline

**RF-30 · Offline e sincronização · F**
O service worker guarda o app shell, a tela de ajuda e **todos os packs publicados** (sem áudio; a fatia inteira cabe no orçamento de RNF-01). **O app não apaga** packs já abertos enquanto o Perfil existir, porque a Revisão espaçada de Itens autorais precisa do pack do Dia de origem. O navegador pode apagá-los quando falta espaço; por isso, depois da primeira Lição concluída, o app pede `navigator.storage.persist()` e grava o resultado só em `evolum-meta` (N6). Se o pedido for negado, a oferta "Guardar minha árvore" diz: "Este celular pode apagar o que está guardado aqui quando faltar espaço. Com uma conta, sua árvore fica guardada." Áudio é baixado sob demanda (RF-29). Tentativas e status de missão entram numa fila no IndexedDB, cada um com `client_event_id` (UUIDv7). A fila sincroniza quando há rede e Conta, em lotes de no máximo 100 eventos (§8.4).
- CA1: Uma tentativa feita offline, sincronizada duas vezes (retry simulado), gera um único `attempt` e um único lançamento de XP.
- CA2: A interface mostra "Sem internet. Você pode continuar; vamos salvar quando voltar."
- CA3: O cache de packs é por hash; um pack novo não apaga o antigo.
- CA4: Depois de cada sincronização, o aparelho substitui `progress_cache` pelo estado que o servidor devolveu. O servidor sempre vence. Uma diferença para menos é mostrada sem animação de perda e sem mensagem (§8.8).
- CA5: O app pede armazenamento persistente uma vez, depois da primeira Lição concluída, e não pede de novo se negado. Medição do resultado nos 3 aparelhos de E17 (instalado e não instalado) **[V]**.

### 4.9 Turma e Facilitador

**RF-31 · Entrar numa Turma · F**
Em "Eu > Minha turma", a pessoa digita o código de 6 caracteres (alfabeto sem 0, O, 1, I, L). Pode sair da Turma a qualquer momento. Com o flag de ambiente `COHORT_CODE_REQUIRED=true` (piloto de usabilidade), o código é pedido ao criar a Conta, mas continua sendo possível usar como Visitante.
- CA1: Sair da Turma remove o vínculo no servidor.
- CA2: Entrar ou sair não muda XP, Árvore nem acesso ao conteúdo.

**RF-31a · Semana da Turma · F**
O Facilitador marca em que Semana da Turma o grupo está (1, 2 ou 3). Para quem está na Turma, a tela Hoje mostra uma linha a mais: "Sua turma está na semana {s}: Dias {a} a {b}." A linha é sugestão. Ela não bloqueia Dias, não compara pessoas e não mostra atraso. O roteiro do Círculo baixado é o da Semana da Turma. **[H, validar na fase 0]**
- CA1: A linha não contém "atrasado", "atraso", "faltam" nem número de Dias que faltam.
- CA2: Mudar a Semana da Turma não muda XP, Árvore nem acesso.

**RF-32 · Área do Facilitador · F (painel); P (presença e roteiros dos dias 14 e 21)**
Uma Conta com papel `facilitator` vê "Minhas turmas": criar Turma (nome, cidade), ver o código, baixar o roteiro do Círculo da semana (página imprimível em HTML com CSS de impressão e, quando houver, áudio), registrar a **contagem** de presentes em cada Círculo (um número, sem nomes) e ver o painel agregado.
- CA1: O painel mostra só: membros da Turma; membros que concluíram cada Dia `lesson`; membros que marcaram Fiz/Tentei na Missão de cada Dia. Todos os números aparecem em **faixas** ("5 a 9", "10 a 19", "20 ou mais"), nunca exatos. Valores suprimidos pela RN-70 aparecem como "—". Não existe a faixa "menos de 5". Com menos de 5 membros, o painel inteiro mostra "Turma pequena demais para mostrar números" (N7). Com 5 a 9 membros, toda célula cai em "—" pela RN-70; nesse caso, o painel mostra no topo a frase fixa "Com menos de 10 pessoas, os números ficam escondidos para proteger cada um." (R2-M7).
- CA2: Nenhuma tela do Facilitador mostra nome, apelido ou dado individual de membro (teste de autorização e de resposta da API).
- CA3: O papel `facilitator` é atribuído por script de linha de comando (`pnpm cli role:grant`), não por tela (sem admin no MVP).
- CA4: O painel é um retrato semanal, calculado toda segunda-feira às 03:00 (fuso `America/Sao_Paulo`). Ele não muda em tempo real quando alguém entra, sai ou conclui um Dia.
- CA5: O painel não lista Dias `rest`. A conclusão do Dia de pausa só existe no aparelho (RN-27) e a linha ficaria sempre vazia (N7).
- CA6: Se o Facilitador exclui a Conta, a Turma é apagada com seus vínculos, presenças e retratos (RN-78). Os membros veem, em "Eu > Minha turma", "Sua turma foi encerrada." (N12).
- CA7: O painel não lista nenhuma linha de Dia com `sensitive_topic` (hoje, só o Dia 16, `topic: perdao`): nem conclusão do Dia, nem Missão. O roteiro do Círculo não pergunta sobre esse Dia (RN-108). Teste em E14 com o seed do Dia 16.
- CA8: O link para a área do Facilitador só aparece quando o Perfil ativo tem Conta ligada e `pending_logout` é falso. A página `facilitador/`, antes de mostrar qualquer dado, confere no cliente, pela guarda de `lib/api/authed.ts`, que o `user_id` da sessão é o `linked_user_id` do Perfil ativo; se não for, não mostra dados e faz logout (§8.7 item 8). Teste em E14: troca de Perfil em modo avião, volta da rede, Perfil 2 abre `/facilitador` e não vê dados do Perfil 1.

### 4.10 Privacidade

**RF-33 · Termos, consentimento, exportar e excluir · F**
Termos e política em linguagem simples, com versão. A Conta registra o consentimento com a versão aceita. Em "Eu > Privacidade": exportar meus dados do servidor (JSON) e excluir minha Conta.
- CA1: A exportação contém perfil, consentimentos, tentativas, status de missões, lançamentos de XP, formatura (P) e vínculo de Turma, isto é, todas as linhas ligadas ao `user_id` nos cinco schemas e nas tabelas de autenticação.
- CA2: A exclusão apaga todas as linhas da pessoa nos cinco schemas e nas tabelas de autenticação (`user`, `session`, `account`, `verification`) em até 24 horas e encerra as sessões. Cópias em backup do provedor de banco expiram no prazo de retenção do provedor; logs da plataforma e eventos de erro seguem a RN-75. O texto da política diz isso com essas palavras (RN-74).
- CA3: Um teste confirma que a pessoa A não lê nem exclui dados da pessoa B.
- CA4: A exclusão da Conta de um Facilitador segue a RN-78. Teste em E16: depois da exclusão, não há `cohort`, `cohort_member`, `circle_attendance` nem `cohort_weekly_snapshot` daquela Turma.

### 4.11 Avaliação e formatura

**RF-34 · Pré-teste e pós-teste · F (pré) / P (pós)**
O Dia 1 usa as questões 1 a 5 de p como aquecimento e pré-teste, sem nota exibida e com "Não sei". As questões 8, 9, 6 e 7 entram nos Dias 2, 4 e 8; a 10, no Dia 9. O Dia 21 aplica formas paralelas das 10 questões (mesmos Templates, outras Sementes de geração).
- CA1: O pack marca as posições de pré e pós (`assessment_role` por slot). O servidor deriva `answer.assessment_role` do conteúdo importado, nunca de um campo do cliente.
- CA2: A pessoa nunca vê pontuação de pré ou pós.
- CA3: O pré-teste pode ficar parcial (versão de 3 minutos, "Não sei", Dia não feito). A análise compara pré e pós por Item, só entre pessoas que responderam o mesmo Item nos dois momentos.

**RF-35 · Formatura · P**
No fim do Dia 21: releitura da resposta aberta do Dia 1 (local), pergunta "o que mudou fora do app?" (local, não enviada), mapa de apoio e duas escolhas iguais em destaque: "Começar outra trilha" e "Seguir sem o app por enquanto".
- CA1: As duas escolhas são registradas só em `learning.graduation` (`user_id`, `choice`, `graduated_on`), sem texto. A linha é apagada com a Conta.

### 4.12 Conteúdo, revisão e métricas

**RF-36 · Pipeline de conteúdo · F**
`pnpm content:check` valida todos os arquivos de `content/` contra os schemas Zod e as regras de publicação (RN-50 a RN-58). `pnpm content:build` gera os packs. `pnpm content:import` grava as versões no schema `content`.
- CA1: As mensagens de erro estão em português e dizem arquivo, campo e regra (ex.: "content/days/03.yaml: falta assinatura do papel mental_health (regra RN-54)").
- CA2: Importar duas vezes o mesmo conteúdo não cria versões novas (idempotência por hash).

**RF-37 · Preview para revisores · F**
Cada PR de conteúdo gera um preview da Vercel. O build de preview **inclui** conteúdo `draft` e mostra em todas as telas a faixa "PREVIEW, conteúdo em revisão". O build de produção **exclui** `draft`. O preview permite abrir qualquer Dia por URL direta.
- CA1: O banco de preview nasce de um branch-pai que contém só o seed determinístico, nunca do branch de produção. Teste no deploy de preview: `identity.user` não tem nenhuma linha fora do seed.
- CA2: Teste nos dois sentidos: o build de preview contém o Dia `draft` de exemplo; o build de produção não contém nenhum pack `draft`.

**RF-38 · Métricas agregadas · F**
Views no schema `insights` calculam: praticantes semanais (≥ 3 Lições e ≥ 1 Missão Fiz/Tentei na semana), Lições concluídas por Dia da Trilha, taxa de Fiz/Tentei por Missão, retorno por escolha em 7 e 30 dias (P), ganho pré/pós por Item (P), formaturas com escolha registrada (P), formaturas com ação relatada (P). Cada métrica tem, em `docs/product/metricas.md`, a definição em SQL sobre colunas que existem em §7.1, escrita antes do piloto. Definições fixadas aqui:
- **Retorno por escolha em 7 e 30 dias:** para cada linha de `learning.graduation`, se a mesma pessoa tem `attempt` ou `mission_log` entre 1 e 7 (ou 1 e 30) Dias do calendário depois de `graduated_on`, agrupado por `choice`.
- **Formatura com ação relatada:** formatura de pessoa com pelo menos 5 Missões distintas marcadas Fiz ou Tentei durante a Trilha (N = 5; F-15 segue o conselho até nova ordem) **[H]**. A resposta "o que mudou fora do app?" fica no aparelho e não entra em métrica.
- **Limitação declarada:** o Visitante é invisível às métricas por desenho. O piloto mede só quem criou Conta. Os critérios de go/no-go (F-15) registram esse viés de seleção.
- CA1: Nenhuma view usa tempo de tela, XP ou qualquer dado da Camada de fé.
- CA2: Os relatórios mostram "formaturas com ação relatada" acima de "praticantes semanais" (m acordo 20).
- CA3: Nenhuma view combina Turma com Dia ou escolha abaixo dos limites de RN-70.
- CA4: Nenhuma view, métrica ou contador **isola** o perdão, o Mapa das Sefirot ou o Portão de segurança. Lista exata: (a) o Mapa e o Portão não chegam ao servidor (RN-84, RN-102); (b) `mission_rates` e o painel do Facilitador (RF-32 CA7) excluem a Missão de todo Dia com `lesson_version.sensitive_topic = true`; (c) `lessons_by_day` mantém o Dia 16, porque é métrica de conteúdo sem Turma, sobre a tentativa de conceito que já vai ao servidor (RN-102); (d) em `weekly_practitioners` e `graduations_with_action`, a Missão do Dia 16 conta como qualquer Missão, sem ser identificável na saída; (e) o contador `help_shown` (RF-39) é o único ligado à ajuda. Teste em E15: com o seed do Dia 16, `mission_rates` não tem linha de `d16.carta`.

**RF-39 · Contador anônimo de ajuda · F**
`POST /api/care/shown` incrementa um contador por Dia do calendário, sem cookie, sem sessão e sem identificador.
- CA1: Um teste confirma que a requisição não leva cookie de sessão (fetch com `credentials: "omit"`).

### 4.13 Mapa das Sefirot

**RF-40 · "De onde vem a imagem da árvore" e Mapa das Sefirot · F (código e página); conteúdo do Mapa só com assinatura `jewish`**
Decisão do fundador (F-03): a Cabala fica, e o app é judaico-cristão. Implementação pelo parecer d1. A Árvore da pessoa continua bíblica. O Mapa das Sefirot é um mapa de estudo à parte.
1. **Página "De onde vem a imagem da árvore"**, aberta pelo link de RF-16. É um estado de tela, sem URL própria (§8.6). Tem dois blocos separados e identificados:
   - **"Na Bíblia"**: Gn 2:9, Pv 3:18, Jr 17:7-8, Sl 1:3 e Ap 22:2, este identificado como texto do Novo Testamento.
   - **"Na tradição judaica"**: o Mapa das Sefirot, com o cabeçalho fixo de RN-92 e a frase de origem: "A Bíblia fala da árvore da vida. As Sefirot não estão na Bíblia: são uma forma como a tradição judaica, séculos depois, pensou a criação e o ser humano."
2. **Mapa das Sefirot.** Título: "Mapa das Sefirot: como a tradição judaica pensa o equilíbrio do caráter". Três colunas, sem os 22 caminhos. Nome em português como título e transliteração como subtítulo ("Bondade · Chesed"). Os pares ligados por linha horizontal com a legenda "em equilíbrio". Keter no alto, sem caixa de dimensão, com a legenda "o que move, e não se mede". Da'at com contorno tracejado e a nota sobre as duas contagens. O desenho final é aprovado pelo Revisor judeu.
3. **Toque num par ou num nó** abre o texto (sentido tradicional, leitura pedagógica marcada como analogia parcial, pergunta de reflexão nunca salva) e uma lista **fixa** das Lições que dialogam com ele. A lista é igual para todos e não marca o que a pessoa fez.
4. **Bloco da tradição judaica** no fim de uma Lição de `ethos` com `sefirot_link`, como Bloco opcional daquele Dia (RN-82).
5. **Em nenhum outro lugar** (RN-94).
- CA1: O Mapa renderiza DOM idêntico para um Perfil com 0 e com 21 Dias concluídos (RN-90).
- CA2: Abrir a página, o Mapa ou um Bloco da tradição judaica não gera requisição, evento nem registro local (RN-91).
- CA3: Com a flag `sefirot_map` desligada, a página mostra só "Na Bíblia" (RN-93).
- CA4: Há lista acessível equivalente, lida de cima para baixo (coluna da direita, da esquerda e do centro), com áudio (RN-95).
- CA5: Assinaturas por bloco: "Na Bíblia" exige `biblical_evangelical` e `plain_language`; "Na tradição judaica" e a frase de origem, que une os dois blocos, exigem assinatura conjunta `jewish` + `biblical_evangelical` sobre o mesmo `block_hash`, e só são exigidas com a flag `sefirot_map` ligada. Sem nenhum bloco publicado, o link de RF-16 não aparece. Teste em E10: flag desligada e só EVG assinado → a página mostra "Na Bíblia"; nenhum bloco assinado → o link não existe na Árvore.

### 4.14 Perdão com protocolo

**RF-41 · Lição de perdão (Dia 16) · P (infraestrutura do Protocolo P com fixtures: F)**
Decisão do fundador (F-06): o perdão entra no MVP, com protocolo. Implementação pelo parecer r. Uma Lição só, no Dia 16 do piloto, fora da fatia: "Perdão: o que é e o que não é". Regime `ethos`. Bloco opcional: História de José e os irmãos (Gn 42:6-24; 44:18-34; 45:1-15) com Versículo-chave Ef 4:32, incluída a cláusula "como Deus perdoou em Cristo" **[D2]**.
Sequência de telas: 0 Aviso → 1 Portão de segurança → 2 "O que perdão não é" (gerada pelo sistema) → 3 O que perdão é → 4 Exemplo fictício → 5 Itens → 6 Pedir desculpas sem "mas" → 7 Missão → 8 Fechamento. Versão de 3 minutos: telas 0, 1, 2, 3, 5 (Itens de `short_slots`), 7 e 8.
- CA1: Os testes P1 a P14 (RN-103) passam.
- CA2: O lint das 14 regras de RN-101 recusa cada fixture inválida.
- CA5: Na fatia, o substituto de `techne` do Dia 16 existe como fixture (P13). O substituto real é escolhido pelo editor e entra em E-01 antes do piloto (R2-M9).
- CA3: Sem as assinaturas de RN-104, o Dia 16 sai com um substituto de `techne` e o resto do piloto segue.
- CA4: Os Itens avaliam só conceito. Nenhum Item pergunta o que a pessoa sente, se perdoou ou se deveria perdoar. Nenhum cenário de Item envolve violência, abuso, traição conjugal ou crime (checklist PSI).

---

## 5. Requisitos não funcionais

| Código | Requisito | Meta e verificação |
|---|---|---|
| **RNF-01** | Desempenho da rota de Lição | JS inicial ≤ 150 KB gzip; primeira visita ≤ 500 KB; pack de um Dia sem áudio ≤ 100 KB; LCP ≤ 2,5 s e INP ≤ 200 ms em Android de entrada com 3G simulado **[H, calibrar na fase 0]**. O CI falha se o orçamento de bundle estourar (E17). |
| **RNF-02** | Aparelho de referência | Android de entrada com 2 a 3 GB de RAM e Chrome atualizado; teste manual em 3 aparelhos físicos antes do piloto **[H: modelos escolhidos na fase 0]**. iOS Safari funciona, mas não é alvo de otimização no MVP. |
| **RNF-03** | Offline | Núcleo, Missão, Camada de fé, Espaço pessoal e Cuidado funcionam sem rede depois do primeiro carregamento. Só sincronização, Conta e área do Facilitador exigem rede. |
| **RNF-04** | Acessibilidade | WCAG 2.2 AA. Alvos de 48 px. Nada de arrastar obrigatório. Zoom de 200% sem rolagem horizontal. Teste automatizado com axe em todas as rotas e teste manual com TalkBack antes do piloto. |
| **RNF-05** | Linguagem | Português do Brasil, frases curtas, voz ativa, "você", gênero neutro quando possível. Áudio para todo texto essencial. Revisão de linguagem simples por pessoa com experiência em EJA. |
| **RNF-06** | Privacidade por arquitetura | O servidor só recebe: Conta, consentimentos, as preferências espelhadas em `identity.profile` (fuso, letra, áudio, contraste, economia de dados, Modo calmo, meta semanal, dia de descanso, hora preferida), por `PUT /api/me/profile`, tentativas de `knowledge` em `techne` e `ethos`, status de Missão, vínculo de Turma, contagens do Facilitador, formatura (P), eventos de app sem conteúdo e sem identificador (`insights.app_event`), o contador anônimo de ajuda e `profile_started_at` no primeiro lote (RN-76). Um teste E2E com inspeção de rede falha se qualquer outro dado sair (E11, N10). |
| **RNF-07** | Segurança | Autorização no servidor em todo caso de uso (o `user_id` vem da sessão, nunca do cliente). Rate limit em login, envio de código por e-mail, sincronização e criação de Turma (a verificação do código tem o limite próprio de RF-05 CA7), com janela fixa numa tabela do Postgres (`identity.rate_limit_bucket`, §7.1); sem Redis e sem serviço novo. Headers de segurança e CSP. Segredos só em variáveis de ambiente; `.env.example` sem valores. |
| **RNF-08** | Integridade do ledger | Append-only imposto pelo banco (`REVOKE UPDATE, DELETE`). Saldo com `CHECK (amount >= 0)`. Idempotência por `UNIQUE`. Testes de concorrência contra Postgres real. |
| **RNF-09** | Disponibilidade | Sem SLA formal no MVP. A falha do servidor não pode impedir Lição, Cuidado nem Espaço pessoal (decorre de RNF-03). |
| **RNF-10** | Observabilidade | Sentry no cliente e no servidor com a configuração de §8.9 (sem breadcrumbs de clique e de navegação no cliente, sem `user` enviado pelo cliente, sem replay de sessão, URL sem query). Scrubbing de corpo de requisição e de PII no servidor. Logs JSON com `request_id`, módulo e `user_id` pseudonimizado (hash com sal). Nenhum rastreador de terceiros de comportamento. |
| **RNF-11** | Custo | Infraestrutura do piloto ≤ US$ 50/mês **[H, conferir preços]**, incluindo o provedor de e-mail transacional (§8.1). Alerta de gasto na Vercel e no Neon. Nenhum serviço pago por mensagem (SMS, WhatsApp API) no MVP. |
| **RNF-12** | Manutenibilidade | Fronteiras de import impostas por lint (`dependency-cruiser`). `core/*/domain` não importa Next nem Drizzle. Cobertura de testes ≥ 90% em `core/items` e `core/economy` **[H]**; sem meta de cobertura no resto. |
| **RNF-13** | Fuso e datas | Timestamps em UTC no banco. Dia do calendário calculado no fuso do perfil (padrão `America/Sao_Paulo`, lido de `Intl` no aparelho na criação da Conta). |
| **RNF-14** | Residência de dados | Preferir regiões no Brasil (Vercel `gru1`, Neon `aws-sa-east-1`) **[V disponibilidade]**. Documentar fornecedores e regiões no ADR de LGPD. |
| **RNF-15** | Licenças | Código de terceiros com licença compatível, registrada no `package.json`. Texto bíblico literal só com licença registrada em `content/sources/*.yaml` que permita distribuição em pack público (RN-53). No piloto não há licença: Texto recontado + Versículo-chave (F-09). |
| **RNF-16** | Reprodutibilidade | Toda tentativa pode ser reproduzida a partir de `(template_code, template_version, seed)`. Mudar um Template cria versão nova; tentativas antigas apontam para a versão usada. O bundle do app e o servidor carregam **todas** as versões publicadas de cada Template, para sempre (RN-34a). |
| **RNF-17** | Limites de entrada | `POST /api/sync` aceita no máximo 100 eventos por lote e 256 KB de corpo **[H, conferir limite da plataforma]**. Acima disso, responde 413 com `{ max_events: 100 }`, antes de qualquer outro processamento, e o cliente fatia a fila. |

---

## 6. Regras de negócio

### 6.1 XP e ledger

- **RN-01 · Não existe moeda.** O MVP não tem Seeds, carteira, loja, produto nem pedido (I33). O ledger tem uma só unidade: XP.
- **RN-02 · XP por Lição concluída.** Uma Lição está concluída quando a tentativa `kind: lesson` tem a primeira resposta (RN-28) de todos os Itens `knowledge` da variante declarada: todos os slots `knowledge` em `full`, ou todos os de `short_slots` em `short`. "Não sei" conta como resposta. Acertar não é exigido. O servidor confere a cobertura a partir do conteúdo importado. Valor inicial: **10 XP**, uma vez por Dia por pessoa, para sempre (`period_key = 'once'`). O sujeito do XP é o **Dia**, não a versão do conteúdo: `subject_id = '{path_code}:{day_number}'` (ex.: `renovar-a-mente:3`). Uma correção de conteúdo (hash novo) não gera XP de novo. Dias de pausa não geram XP de conclusão (RN-27).
- **RN-03 · XP por Revisão.** Responder um Item de Revisão espaçada gera **10 XP**, no máximo uma vez por Competência por Dia do calendário (`subject_id = competency.code`, `period_key = 'AAAA-MM-DD'`). Vale para a posição de Revisão dentro de uma Lição (`purpose: review`) e para a tentativa avulsa (`kind: review`). Quando uma Lição tem posição de Revisão, o servidor gera dois `learning_event`: `lesson_completed` e `review_done`. **Convenção do slot de Revisão (N13):** a posição de Revisão usa sempre `slot = 99`, com `purpose: review`. Ela não existe em `lesson_slot`; para ela, `assessment_role = none`, e a cobertura de RN-02 não a conta. Numa tentativa avulsa (`kind: review`), o único slot também é 99. Revisão e Lição valem o mesmo (Avot 5:23, t).
- **RN-04 · Teto diário.** No máximo **50 XP** por pessoa por Dia do calendário. Acima do teto, nada é lançado e o fim da Lição mostra "Por hoje está ótimo." O conteúdo continua aberto (I1). O teto é aplicado de forma atômica, na mesma transação do grant: `INSERT INTO economy.daily_xp (user_id, day, amount) VALUES (:u, :d, 0) ON CONFLICT DO NOTHING`; depois `UPDATE economy.daily_xp SET amount = amount + :xp WHERE user_id = :u AND day = :d AND amount + :xp <= 50 RETURNING amount`. Só se o UPDATE devolver linha, o `ledger_entry` é inserido. Se não devolver, o `reward_grant` fica gravado com `capped = true` e sem lançamento; ele não é reprocessado em outro dia.
- **RN-05 · Gates de regime (Nível 0).** Uma `reward_rule` só pode aceitar fatos com `regime ∈ {techne, ethos}` e `activity_kind = knowledge`. Nenhuma regra aceita: `discernment`, `contemplative_practice`, `estudo_fe`, `pratica_fe`, conteúdo com `confessional = true`, nem eventos de origem `mission`. Nenhuma regra lê `mission.religious_component`. Testes falham se alguma regra violar isso **[D2]**. O banco reforça a regra: `CHECK (allowed_regimes <@ ARRAY['techne','ethos']::text[])` e `CHECK (allowed_activity_kinds <@ ARRAY['knowledge']::text[])` em `reward_rule`.
- **RN-06 · Valores fixos.** Os valores ficam em `reward_rule` versionada, não em constantes. Nenhuma regra tem valor aleatório, multiplicador, bônus surpresa ou evento "em dobro" (I3).
- **RN-07 · Cliente não envia valores.** O cliente envia fatos (tentativa com respostas) e `client_event_id`. O servidor recorrige e decide o XP (I16).
- **RN-08 · Idempotência.** `UNIQUE (user_id, rule_code, subject_id, period_key)` em `reward_grant` e `UNIQUE (source_event_id)`. Repetição, retry e sincronização duplicada convergem para um único lançamento. `subject_id` é `text`: `'{path_code}:{day_number}'` para `lesson_completed` e `competency.code` para `review_done`.
- **RN-09 · Correção.** Um lançamento errado é corrigido por lançamento compensatório com `reverses_entry_id`. Nunca por UPDATE ou DELETE.
- **RN-10 · Saldo.** `xp_balance` é cache do ledger. Um job diário compara `balance` com a soma do ledger e alerta divergência por e-mail.
- **RN-11 · Sem níveis.** O XP não tem níveis, faixas nem títulos. Aparece só no fim da Lição e em "Eu" (nunca na tela Hoje). O Modo calmo o esconde.

### 6.2 Árvore

- **RN-12 · Raiz.** A primeira marcação `fiz` ou `tentei` de uma Missão gera uma Raiz. Marcações posteriores da mesma Missão não geram outra Raiz. Mudar depois para `nao_deu` não remove a Raiz. "Tentei" vale o mesmo que "Fiz".
- **RN-13 · Água.** Todo Perfil e toda Conta têm Água desde o primeiro uso. A Água não depende de nenhuma ação e nunca muda **[D2]**. O teste de propriedade de I5 inclui o caso "zero eventos → Água presente".
- **RN-14 · Galho.** Um Galho aparece para um Eixo quando a pessoa conclui a primeira Lição daquele Eixo. Uma Lição com vários Eixos faz aparecer todos.
- **RN-15 · Folha.** Uma Folha aparece quando uma Competência atinge Domínio (RN-20). Nunca é removida, mesmo que a pessoa erre depois.
- **RN-16 · Jardim.** O Jardim é desenhado no aparelho a partir das Histórias abertas e Práticas de fé vistas (sem contagem guardada; o desenho usa só "alguma vez abriu" por bloco). A Camada de fé é sempre visível (F-05), e o Jardim sempre aparece. O Jardim não lê o Mapa das Sefirot nem os Blocos da tradição judaica, que não gravam nada (RN-91).
- **RN-17 · Sem regressão.** A projeção `tree_state(t2) ⊇ tree_state(t1)` para todo `t2 > t1`. Teste de propriedade com sequências aleatórias de eventos (E10).
- **RN-18 · Visualização.** Raízes e Folhas aparecem como elementos desenhados, sem número. A lista acessível descreve em texto ("Raízes: 4 missões feitas ou tentadas"; "Folhas: Troco, Desconto de 10%"). Na lista, números absolutos de missões são permitidos; percentuais não.

### 6.3 Aprendizagem

- **RN-20 · Domínio.** Uma Competência atinge Domínio quando a pessoa acerta Itens dela em **dois Dias do calendário diferentes**, com instâncias diferentes (Sementes de geração diferentes ou Itens autorais diferentes). Só Competências revisáveis (RN-29) atingem Domínio. O Elo por competência fica para a fase 2.
- **RN-21 · Agenda de Revisão.** Depois do primeiro acerto, a próxima Revisão da Competência fica para +1 Dia do calendário. A cada acerto, o intervalo avança na sequência 1, 3, 7, 16, 35 dias. Um erro volta o intervalo para 1. "Não sei" conta como erro para a agenda e não conta para mais nada.
- **RN-22 · Recuo.** Dois erros seguidos na mesma Competência, na mesma Lição, fazem o app mostrar um exemplo resolvido antes do próximo Item. Nunca aparece "você regrediu".
- **RN-23 · Recorreção no servidor.** O servidor recalcula a correção de todo Item gerado a partir de `(template_code, template_version, seed)` e de todo Item autoral a partir da versão do conteúdo. O campo "correto" enviado pelo cliente é ignorado.
- **RN-24 · Semente de geração determinada.** A Semente de geração do Item na posição `slot` de uma tentativa é `fnv1a32(attempt_id + ":" + slot)`, um inteiro sem sinal de 0 a 4.294.967.295, guardado como `bigint`. O servidor recalcula e recusa a tentativa se a Semente de geração enviada for diferente. Há teste com Semente acima de 2^31.
- **RN-25 · Discernimento.** Itens `discernment` nunca entram no cálculo de conclusão, Domínio ou XP. Uma Lição de `techne` ou de `ethos` tem pelo menos 3 Itens `knowledge` e no máximo 1 `discernment`. O schema de conteúdo impõe os dois limites.
- **RN-26 · Ordem dos Dias.** Todos os Dias ficam abertos. A tela Hoje sugere o menor Dia publicado não concluído (um Dia de pausa conta como concluído pela RN-27). **Exceção (R2-I2):** um Dia com `content_warning` não é sugerido se algum Dia de número maior já está concluído; nesse caso, a tela Hoje sugere o menor Dia não concluído entre os demais. O Dia com aviso continua aberto em Aprender, como "pode fazer quando quiser", sem marca de pendente. A regra usa só o estado de conclusão que já existe; não grava escolha nova no aparelho (RN-102). Quem chega ao Dia 16 em ordem o vê sugerido uma vez como qualquer Dia; quem o pulou e seguiu adiante não o vê de novo na tela Hoje. Não há limite de Dias por Dia do calendário. Teste em E6 (com fixture de `content_warning`) e em E11 (P1): depois de "Pular sem perda" no Dia 16 e conclusão do Dia 17, a tela Hoje sugere o Dia 18, e o IndexedDB não tem registro novo além da conclusão do Dia 17.
- **RN-27 · Dia de pausa.** Um Dia `kind: rest` conta como concluído quando a pessoa abre a tela do Dia e toca em "Seguir". É um fato só do aparelho (store `days_done`), sem tentativa, sem XP e sem Galho. Ele não é sobrescrito pela resposta da sincronização. Revisões feitas nele são tentativas `kind: review` e seguem a RN-03. No banco, `lesson_version.kind = 'rest'` exige `regime IS NULL` e `knowledge_item_count = 0`; `kind = 'lesson'` exige `regime IN ('techne','ethos')` e `knowledge_item_count >= 3` (`CHECK`).
- **RN-28 · Primeira resposta.** Cada posição (`slot`) de uma tentativa guarda só a primeira resposta. "Tentar de novo" é só local (RF-11 CA2). A primeira resposta é a que conta para conclusão, Domínio, agenda de Revisão e pré/pós-teste.
- **RN-29 · Competência revisável.** Uma Competência entra na Revisão espaçada só se tiver pelo menos um Template **ou** pelo menos 6 Itens autorais publicados **[H]**. O CI calcula o campo `reviewable` na importação. Uma Competência não revisável não entra na Revisão, **não atinge Domínio e não gera Folha**: os Itens autorais de uma Lição são fixos por slot, e refazer o Dia mostra os mesmos Itens. A Árvore não mostra lugar de Folha para ela (RF-16 CA5). O editor decide se escreve 6 Itens por Competência (E-13); nos Dias 3 e 6, só autorais, sem os 6 Itens as Competências de emoção não geram Folha na fatia (N5).
- **RN-29a · Praticar.** Praticar (RF-16) só oferece Competências revisáveis com `competency_state` da pessoa (no aparelho, para o Visitante). Gera uma tentativa `kind: review` com um Item da Competência, slot 99. Dá XP pela RN-03 (no máximo uma vez por Competência por Dia do calendário, sob o teto de RN-04). Avança a agenda (RN-21) só se a Competência estava devida (`next_review_on <= hoje`); senão, a resposta conta para Domínio (RN-20) e não muda a agenda. O servidor confere `next_review_on` e ignora o que o cliente disser sobre isso. Testes em E6 (aparelho) e E8 (servidor).

### 6.4 Itens e motor

- **RN-30 · PRNG.** O motor usa `mulberry32(seed)`. `Math.random()` é proibido em `packages/core` (regra de lint).
- **RN-31 · Normalização numérica.** Remove "R$", espaços e pontos de milhar; troca vírgula por ponto; aceita frações equivalentes quando o Template declara; tolerância só quando o Template declara.
- **RN-32 · Distratores.** Cada distrator vem de uma regra de erro nomeada (ex.: `subtraiu_em_vez_de_somar`) e é deduplicado. Distrator igual à resposta é erro de geração e falha nos testes de propriedade.
- **RN-33 · Restrições de nível.** Em N0 e N1, os resultados são inteiros ou com centavos "redondos" (múltiplos de 0,50). Valores monetários sempre com 2 casas.
- **RN-34 · Revisão do Template.** Todo Template publicado tem assinatura do educador matemático. Mudar o código do gerador exige nova versão e nova assinatura.
- **RN-34a · Registro imutável de Templates.** `packages/core/items/registry.ts` exporta um mapa `(code, version) → Template`. Uma versão publicada nunca é apagada nem editada. `content/templates/lock.json` guarda o hash do código de cada versão publicada; um teste falha se o hash de uma versão publicada mudar.

### 6.5 Missão

- **RN-35 · Estrutura.** Toda Missão tem `main` e `variants.no_cost`. A Variante sem custo tem `costs_money: false`, `leaves_home: false`, `requires_contact: false` (I21).
- **RN-36 · Missão "com alguém".** Uma Missão com `requires_contact: true` em `main` tem obrigatoriamente uma Variante solitária explícita (m §1.3, item 2).
- **RN-37 · Missão de reparação e de perdão.** Missão sobre o próprio erro ou sobre perdão só existe na forma de carta não enviada (`unsent_only: true`, `requires_contact: false` em `main` e em toda Variante), com as cláusulas fixas: "Não envie, não mostre e não procure a pessoa por causa desta missão." e "Se essa pessoa for perigosa para você, ou se existe medida protetiva ou processo, não a procure. A missão é só escrever." (I22) **[V jurídico: redação sobre medida protetiva, E-22]**.
- **RN-38 · Missão sem texto.** O servidor guarda só o Status de missão e a data.
- **RN-39 · Identidade da Missão.** Uma Missão tem código estável (`mission.code`, ex.: `d01.troco`), ligado ao Dia `(path_id, day_number)`. O texto e as Variantes ficam em `mission_version`, que muda com o conteúdo. `mission_log` e a Raiz (RN-12) usam a Missão estável, nunca a versão.

### 6.6 Constância e retorno

- **RN-40 · Dia praticado.** Um Dia do calendário conta como praticado quando a pessoa conclui pelo menos uma Lição, uma Revisão ou marca uma Missão.
- **RN-41 · Descanso.** O Dia de descanso escolhido conta como praticado a partir do próprio dia, mesmo sem uso (antes de chegar, não conta). A pessoa pode trocar o dia a qualquer momento, mas uma semana conta no máximo um Dia de descanso: trocar no meio da semana não conta dois dias.
- **RN-42 · Semana.** Segunda a domingo, no fuso do perfil. A Constância zera na segunda-feira, sem mensagem.
- **RN-43 · Retorno.** Ausência de 7 ou mais Dias do calendário ativa a saudação de retorno (RF-27). Nenhuma métrica individual de ausência é mostrada.
- **RN-44 · Notificações.** O MVP não envia notificações push. (Web Push opt-in fica para o piloto, se a fase 0 pedir, com no máximo 1 por dia, desligado por padrão e texto neutro: "Sua lição de hoje está pronta, quando quiser.")

### 6.7 Conteúdo e publicação

- **RN-50 · Textos-promessa.** Os textos Gn 50:20, Js 1:9, Jz 6:12, 1 Sm 1:17, Rt 2:12, Jr 29:11, Fp 4:13, 2 Rs 4:1-7, 2 Rs 20:6, Jó 42:10 e Ml 3:10 podem ser lidos e discutidos, mas nunca como "Deus promete isso a você". Todo bloco que cita um deles ou narra milagre de cura ou provisão tem `promise_disclaimer: true`. O CI recusa o bloco sem a marca. O CI detecta os textos pela referência estruturada (RN-51). O tema "narra milagre de cura ou provisão" vem do campo `topics[]` (RN-56), preenchido pelo editor e conferido pelo Revisor; essa classificação é Nível 1.
- **RN-51 · Contexto de promessa.** Rm 12:2 só aparece com 12:1; Jr 29:11 só com 29:10; Fp 4:13 só com 4:11-12. O CI verifica a referência. Toda referência bíblica é estruturada no YAML: `{book: "ROM", chapter: 12, verse_start: 1, verse_end: 2}` (intervalo entre capítulos: `chapter_end`). Os códigos de livro vêm de uma lista fechada de 3 letras em `content/sources/books.yaml`, com o nome e a abreviação em português usados na tela. A exibição ("Romanos 12:1-2") é gerada a partir da estrutura, nunca digitada. A numeração dos dados segue uma só versificação, declarada em `books.yaml`; diferenças entre tradições (por exemplo, nos Salmos) são resolvidas pelo revisor evangélico (E-03 **[V]**).
- **RN-52 · Blocos de `sensitive_flags`.** Mapeamento fixo, mantido em `content/care/flags.yaml` e revisado pelo psicólogo:

| Flag | Bloco gerado |
|---|---|
| `suicidio` | CVV 188 · CAPS/UBS · SAMU 192 |
| `saude_mental` | CVV 188 · UBS |
| `abuso_poder` | Ligue 180 · Disque 100 · 190 em perigo imediato |
| `perdao_violencia` | "Perdoar não obriga você a voltar para quem te feriu." · **Ligue 180** (violência contra a mulher) · **Disque 100** (criança, adolescente, pessoa idosa, pessoa com deficiência) · **CVV 188** (se você pensa em se machucar) · **190** (perigo agora) (F-06, **[r]**) |
| `luto` | Texto de acolhimento, sem promessa de cura ou reencontro |
| `infertilidade` | "Muitas pessoas oram e não têm filhos. Isso não é falta de fé." |

- **RN-53 · Texto bíblico e licença.** Decisão do fundador (F-09): **recontar + Versículo-chave com referência**, sem licença no piloto. Todo bloco bíblico mostra a referência ("Gênesis 12:1-4"), o Texto recontado em linguagem simples (conteúdo próprio, assinado pelo revisor evangélico), o Versículo-chave em redação própria fiel com a marca "(adaptado)" e o botão "Ler na sua Bíblia", que só mostra a referência em letra grande, sem link externo (RF-17 CA6). Texto literal de uma tradução só aparece se a fonte em `content/sources/` tiver `license.status: granted`, tradutor, edição, crédito exigido e permissão de distribuição em pack público baixável (N15) **[V jurídico]**. Texto bíblico nunca é gerado por IA (I15). O texto licenciado, se houver, fica fora do repositório e da licença aberta do currículo (m C-a).
- **RN-54 · Assinaturas por domínio.** Cada bloco declara `review_domains`. O CI exige uma assinatura válida para cada domínio. Decisão do fundador (F-13): comitê de revisão teológica com **evangélico tradicional** e **judeu, com Veto** sobre conteúdo judaico, incluindo a Cabala. Domínios ligados em `content/review-config.yaml`: `math_education`, `finance`, `mental_health`, `biblical_evangelical`, `jewish`, `plain_language`. Domínios no enum e desligados: `biblical_catholic` e `biblical_pentecostal` (ligar é uma linha). Todo bloco de fé exige `biblical_evangelical`. Exigem `jewish`: todo bloco com `tradition: judaica` ou `layer: tradicao_judaica`; todo `sefirot_link` e todo Bloco da tradição judaica; o Mapa das Sefirot; o bloco "Na tradição judaica" e a frase de origem da página de RF-40 (o bloco "Na Bíblia" exige só `biblical_evangelical` e `plain_language`, RF-40 CA5); qualquer escrita hebraica; qualquer exceção de Nome divino em `terms.yaml`; a parte judaica do texto de entrada (RF-01 CA5); a flag `sefirot_map` em produção (d1 §5). **Veto:** sem a assinatura `jewish`, o bloco não é publicado; um pedido de mudança (`changes requested`) do Revisor judeu num PR que toca esses blocos reprova o check `review-approvals`, mesmo com outras aprovações; uma assinatura retirada (`revoked_at` em `content/reviewers.yaml`) despublica o bloco no build seguinte. "Outras vozes" judaicas continuam desligadas na fatia (m X2).
- **RN-55 · Teste estrutural do editorial.** Toda Lição de `ethos` e toda Lição com `topics[]` contendo `esforco`, `disciplina` ou `contentamento` tem, no arquivo, as quatro respostas do checklist: (1) verdadeira e respeitosa para o leitor mais pobre? (2) reconhece limites que não dependem da pessoa? (3) aponta caminho coletivo ou institucional? (4) farinha e Torá / Mt 6:25-34 **[D2]**. O CI exige os quatro campos preenchidos com `sim` e a justificativa. O CI verifica a consequência a partir de `topics[]`; se o tema foi classificado corretamente é verificação humana (Nível 1).
- **RN-56 · Campos obrigatórios por bloco.** `regime`, `activity_kind` (quando houver Itens), `confessional`, `tradition ∈ {biblia, judaica, crista, filosofia, ciencia, evolum}`, `layer ∈ {texto, tradicao_judaica, tradicao_crista, metodo, ciencia, aplicacao}`, `references[]`, `evidence_level` (quando `tradition = ciencia`), `review_domains`, `sensitive_flags[]`, `promise_disclaimer`, `review_due_at`, `topics[]` (lista fechada em `content/topics.yaml`; valores iniciais: `esforco`, `disciplina`, `contentamento`, `milagre_cura`, `milagre_provisao`, `dinheiro`, `golpe`, `emocao`, `relacao`, `descanso`, `perdao`). Campos condicionais: `key_verse` (História, RF-17 CA7); `sefirot_link` (Lição de `ethos`, RN-80); `content_warning`, `safety_gate`, `forgiveness_first_screen` e `unsent_only` (conteúdo com `topic: perdao`, RN-101).
- **RN-57 · Fontes.** Decisão do fundador (F-02): Bíblia como norma; tradição judaica como raiz; budismo, confucionismo e outras religiões fora. A Cabala entra como tradição judaica (`tradition: judaica`), nunca como norma: nenhum bloco de Cabala dá ordem, promessa ou diretriz de fé (F-03, **[d1]**). Respiração lenta entra como fisiologia (`tradition: ciencia`), não como prática espiritual.
- **RN-58 · Sem grafo de conceitos.** O MVP não tem `concept` nem `concept_relation` (m X5). `sefirot_link` é um campo da Lição, não um grafo.
- **RN-58a · Lint de termos.** `content/lint/terms.yaml` lista cada termo proibido com: `pattern` (expressão exata, sem diferenciar maiúsculas e acentos), `scope ∈ {content, ui, both}` e `exceptions[]` (contextos permitidos, ex.: "semente" na linguagem da Árvore; "Semente" é proibida só como nome de nível). O lint varre `content/**` e as strings de interface em `apps/web/**` e `packages/ui/**`. O editor revisa a lista de exceções. Além dos padrões exatos, o lint tem dois tipos de regra: **coocorrência na mesma frase** (RN-88) e **faixa Unicode** (RN-87). Entradas obrigatórias: as de RN-86 a RN-89, as frases **L** de RN-101 e as strings de RF-19 CA1. Exceções a Nomes divinos e à escrita hebraica exigem assinatura `jewish`.
- **RN-59 · Validade da assinatura.** Uma assinatura de revisão só vale se: (a) `block_hash` é igual ao hash atual do bloco (se o texto mudou depois da assinatura, o CI recusa); (b) o check de CI `review-approvals` (`scripts/review-approvals.ts`) confirma a aprovação **por domínio e por bloco**: ele lê as aprovações do PR pela API do GitHub, cruza cada conta com `content/reviewers.yaml` (conta, nome, domínios, `revoked_at`) e exige, para cada bloco alterado, a aprovação de um Revisor de **cada** `review_domain` daquele bloco; (c) nenhum Revisor com Veto (RN-54) deixou pedido de mudança aberto. O `CODEOWNERS` fica só como aviso de quem chamar: com vários donos na mesma linha, basta um aprovar, e ele trabalha por arquivo, não por bloco (N4). Revisor sem conta no GitHub segue F-19 (decisão: seguir o conselho): o editor anexa ao PR a resposta por e-mail do Revisor com o `block_hash`, e uma segunda pessoa com papel de operador registra a aprovação; o check aceita essa evidência quando ela está em `content/approvals/{pr}.yaml`. Teste em E4: PR aprovado só pelo revisor evangélico num Dia que exige `mental_health` reprova o check; PR com pedido de mudança do Revisor judeu num bloco `jewish` reprova mesmo com as demais aprovações.

### 6.8 Cuidado e segurança

- **RN-60 · Ajuda sempre.** A tela de ajuda e seus números fazem parte do app shell, não de um pack.
- **RN-61 · Revalidação.** Os contatos de `content/care/contacts.yaml` são revalidados a cada 180 dias **[V]**.
- **RN-62 · Rodapé de `ethos`.** Toda Lição de `ethos` mostra: "Se isso estiver pesado demais, você não precisa passar por isso sozinho(a)." + botão para a tela de ajuda. Lições sobre relações mostram também: "Se você sente medo da pessoa com quem convive, isso não é falha de comunicação. Procure ajuda." + Ligue 180.
- **RN-63 · Texto livre permitido.** Só existem campos de texto livre em: resposta aberta do Dia 1, Fechar o dia, caderno, mapa de apoio e carta não enviada. Todos ficam no aparelho. Nenhum deles usa pergunta que provoque revelação de risco (I12).
- **RN-64 · Sem detecção por palavra-chave.** O MVP não tenta detectar risco em texto livre (r, f C22).
- **RN-65 · Notificação neutra.** Nenhuma notificação, título de aba ou nome de arquivo exportado menciona emoção, violência, fé ou crise.

### 6.9 Turma e dados

- **RN-70 · k-anonimato por célula.** Com k = 5 **[V com PSI e jurídico, E-17]**: (a) a Turma com menos de k membros não mostra nenhum número; (b) cada célula (ex.: "membros que concluíram o Dia 3") é suprimida, com o texto "—", se o valor estiver entre **0** e k−1 **ou** se o complemento (membros − valor) estiver entre **0** e k−1. Suprimir o 0 evita o número exato "ninguém fez"; suprimir o complemento 0 evita o exato "todos fizeram" (N7); (c) os números visíveis aparecem em faixas que começam em "5 a 9" (RF-32 CA1); (d) o painel é retrato semanal (RF-32 CA4); (e) Dias `rest` não aparecem; (f) Dias com `sensitive_topic` não aparecem, nem a conclusão nem a Missão (RF-32 CA7); (g) com 5 a 9 membros, a frase fixa de RF-32 CA1 explica os "—". Teste de propriedade: para nenhuma Turma de seed o painel permite deduzir o estado de um membro individual comparando duas semanas consecutivas com entrada ou saída de uma pessoa **[H: o teste cobre casos gerados, não prova anonimato]**.
- **RN-71 · PIN e cifragem (P).** Com PIN, o Espaço pessoal é cifrado com AES-GCM (WebCrypto), chave derivada do PIN por PBKDF2 com sal aleatório por Perfil. Número de iterações definido pela medição no aparelho de referência (alvo: ≤ 1 s para abrir) **[V]**. **Modelo de ameaça:** a cifragem protege contra quem abre o app no celular (família, colega). Ela **não** protege contra quem copia o IndexedDB: com PIN de 4 a 6 dígitos, todas as combinações podem ser testadas fora do celular, quantas iterações houver. O ADR de E12 e o texto do RF-06 CA2 dizem isso.
- **RN-72 · Idade.** Sem declaração 18+ na entrada, não há Lição. Sem declaração 18+ no registro, não há Conta (RF-04).
- **RN-73 · Minimização.** A Conta guarda apelido, e-mail ou identificador Google, fuso, preferências de acesso e consentimentos. Nada de CPF, data de nascimento, endereço ou localização.
- **RN-74 · Exclusão.** A exclusão de Conta apaga, em até 24 horas, todas as linhas da pessoa nos cinco schemas e nas tabelas de autenticação, inclusive o ledger de XP (XP não tem valor contábil) e as linhas de rate limit com chave da pessoa. A exclusão usa um papel de banco separado (`evolum_privacy`), o único com DELETE no ledger, acionado só pelo caso de uso de exclusão. Cópias de backup e de restauração a um ponto no tempo expiram no prazo do provedor (N dias **[V provedor]**); logs e eventos de erro seguem a RN-75. O ADR de LGPD lista cada lugar onde há dado pessoal (banco, backups, logs da plataforma, Sentry, provedor de e-mail, sessões, rate limit) e o prazo de cada um.
- **RN-75 · Retenção.** Logs de acesso por 6 meses **[V com jurídico, Marco Civil art. 15]**. Eventos de erro no Sentry pelo prazo mínimo configurável do plano **[V]**. Tentativas enquanto a Conta existir. Linhas de rate limit por 24 horas. Contadores anônimos sem prazo.
- **RN-76 · Datas enviadas pelo cliente.** O servidor substitui `completed_at` e `occurred_at` no futuro (> agora + 5 min) pela hora do servidor. O limite do passado é o início do Perfil, não um prazo fixo (N3): o primeiro lote depois de **qualquer ligação Perfil ↔ Conta que envia fila** (criação da Conta, ou "Juntar" ao entrar numa Conta existente, inclusive num segundo aparelho, §8.7 itens 4 e 5) leva `profile_started_at` (o `adult_declared_at` do Perfil). O servidor grava em `identity.profile.local_started_at` o **menor** valor já recebido: `LEAST(local_started_at, profile_started_at)`, ou o valor recebido se a coluna for nula. O valor só desce, nunca sobe. O servidor **rejeita** (`reason: "stale"`) só o evento com data anterior a `local_started_at`. **Com `local_started_at` nulo** (cliente antigo, lote perdido), o servidor não aplica limite inferior e registra `origin` (R2-M5). Assim, um Visitante que usou o app por meses e só depois criou Conta, ou juntou um Perfil mais antigo que a Conta, não perde o histórico. Testes em E8: fila de 120 dias depois da criação; "Juntar" com fila de 120 dias de um Perfil mais antigo que a Conta sincroniza inteira; segundo aparelho com Perfil mais antigo idem; `local_started_at` nulo aceita evento antigo. O servidor registra `origin` em toda tentativa. O impacto de datas forjadas é baixo (XP não vale nada), mas a regra existe.
- **RN-77 · Finalidades de consentimento.** `consent.purpose ∈ {termos_uso, politica_privacidade, participacao_turma}` **[V jurídico]**. Entrar numa Turma registra `participacao_turma`.
- **RN-78 · Exclusão da Conta de um Facilitador (N12).** Na exclusão (RN-74), cada Turma com `facilitator_user_id` da pessoa é apagada com seus `cohort_member`, `circle_attendance` e `cohort_weekly_snapshot`. Na mesma transação, o caso de uso de exclusão grava `revoked_at` no consentimento `participacao_turma` de cada membro daquela Turma (R2-M8). O mesmo vale quando o membro sai da Turma (RF-31 CA1). O app de cada membro, ao consultar `GET /api/me/cohort` e não achar a Turma que tinha em cache local, mostra "Sua turma foi encerrada." e remove o código do cache.

### 6.10 Cabala: Mapa das Sefirot e Blocos da tradição judaica

Decisão do fundador (F-03): manter a Cabala; o app é judaico-cristão. O conselho, inclusive o cabalista d1, tinha recomendado outra coisa. Estas regras tornam a decisão implementável com as condições mínimas da própria decisão: nenhuma pontuação por Sefirá; nenhum Nome divino na interface; nenhuma equivalência apresentada como fato; a tabela corrigida pelo d1 (com Da'at e os pares); Veto do Revisor judeu **[d1]**. Elas substituem os códigos provisórios K-01 a K-16 do parecer d1.

**Tabela de nós (conteúdo sob Veto `jewish`).** A tabela liga as Sefirot a **dimensões de caráter**, na leitura chassídica que projeta as Sefirot nas faculdades da alma **[Interpretação, d1]**. A tela diz que é uma leitura de escola e que o sentido primário são atributos divinos.

| Nó sefirótico | Na tela | Tensão ou dimensão de caráter |
|---|---|---|
| `chochmah_binah` | Sabedoria · Chochmah e Entendimento · Binah | Ter a ideia × pensar bem nela |
| `daat` | Conhecimento · Da'at | Do saber ao viver |
| `chesed_gevurah` | Bondade · Chesed e Força e limite · Gevurah | Dar × pôr limite |
| `tiferet` | Beleza · Tiferet | Verdade com compaixão |
| `netzach_hod` | Perseverança · Netzach e Reconhecimento · Hod | Persistir × reconhecer e ceder |
| `yesod` | Fundamento · Yesod | Integridade, ser confiável |
| `malchut` | Reino · Malchut | Palavra que vira ato, receber e servir |

Keter aparece só no Mapa, como texto ("o que move, e não se mede"), sem dimensão e sem ligação a conteúdo.

- **RN-80 · Lista fechada de nós.** `sefirot_link.node` ∈ {`chochmah_binah`, `daat`, `chesed_gevurah`, `tiferet`, `netzach_hod`, `yesod`, `malchut`}. Não existe valor para Sefirá lateral sozinha nem para `keter`. Teste E4: o schema recusa `gevurah`, `chesed`, `keter` e qualquer valor fora da lista.
- **RN-81 · Onde o vínculo é aceito.** `sefirot_link` só é aceito em Lição de regime `ethos`. É recusado em `techne`, `pratica_fe`, Histórias e qualquer bloco que cite personagem bíblico. As Sefirot nunca entram em `pratica_fe`: a Cabala entra como estudo, nunca como rito. Teste E4: refinamento Zod por regime e por tipo de bloco.
- **RN-82 · Bloco da tradição judaica obrigatório.** Toda Lição com `sefirot_link` tem um Bloco da tradição judaica com `regime: estudo_fe`, `tradition: judaica`, `layer: tradicao_judaica` e `review_domains ⊇ {jewish, biblical_evangelical, plain_language}`. Com nó `chesed_gevurah`, também `mental_health`: "limite" pode ser usado para justificar severidade ou abuso. O bloco ocupa o lugar do Bloco opcional do Dia (m X3). O conteúdo de um par apresenta os dois polos na mesma unidade (Nível 1). Sem assinatura `jewish` válida, o build publica o Dia **sem** o bloco e sem `sefirot_link`; Núcleo e Missão saem normalmente. Teste E4.
- **RN-83 · Só analogia.** `sefirot_link.relation` ∈ {`inspira`, `analogia_parcial`}. `equivale_a` não existe no enum (I13). Teste E4: schema.
- **RN-84 · Nada no servidor.** Nenhuma tabela, coluna, rota, tipo de `app_event` ou campo de payload do servidor contém `sefir`, `sefirot` ou o nome de um nó. `content:import` não importa `sefirot_link` nem Blocos da tradição judaica. Teste E1: teste de arquitetura no molde do I33 (fronteira de palavra).
- **RN-85 · Árvore independente.** A projeção `tree_state` não lê `sefirot_link`. O Mapa não é parte da Árvore nem é desenhado sobre ela. Teste E10: alterar ou remover `sefirot_link` de todos os packs não muda `tree_state` para nenhuma sequência de eventos (propriedade).
- **RN-86 · Nomes divinos.** Proibidos na interface, sem exceção: o Tetragrama em escrita hebraica, YHWH, YHVH, Javé, Jeová, Yahweh, Iavé, Ehyeh, Elohim, El Shaddai, Adonai, Tzevaot, Sabaoth. *Ein Sof* e *Shechiná* não são usados como rótulo. Em `content/**`, só com exceção registrada em `terms.yaml` e assinada por `jewish`. Teste E4: lint de termos (`scope: both`).
- **RN-87 · Escrita hebraica.** Nenhum caractere do bloco Unicode hebraico (U+0590 a U+05FF) em strings de interface. Em conteúdo, só em blocos com assinatura `jewish`. O Mapa usa transliteração, não escrita hebraica. Teste E4: lint por faixa Unicode.
- **RN-88 · Combinações proibidas.** Em qualquer escopo: nome de nó ou de Sefirá na mesma frase que "nível", "XP", "pontos", "meta", "ativar", "abrir", "energia", "vibração", "canalizar"; e as expressões "sua Sefirá", "qual Sefirá", "perfil sefirótico", "Sefirá dominante", "desequilíbrio", "gematria", "numerologia", "tarô", "fio vermelho", "Cabala prática". **Exceção (R2-M3):** dentro de `content/jewish/**`, as coocorrências com "abrir" e com "meta" podem ter exceção **por bloco**, registrada em `terms.yaml` com o `block_hash` e assinada por `jewish` (ex.: "Chesed: abrir a mão"). As demais palavras ("nível", "XP", "pontos", "ativar", "energia", "vibração", "canalizar") e as expressões fixas não têm exceção em nenhum escopo. Teste E4: lint de coocorrência; fixture com "abrir" em `content/jewish/**` sem exceção é recusada e com exceção assinada é aceita; "pontos" com exceção é recusada.
- **RN-89 · A fonte judaica fala por si.** Nos Blocos da tradição judaica e no Mapa: nenhuma referência a livro do Novo Testamento e nenhum dos termos Jesus, Cristo, Messias, Trindade, Espírito Santo. Nenhuma leitura trinitária da tríade superior, nenhuma "Tiferet = Cristo", nenhuma ligação de Ap 22:2 com o diagrama (I29, Nível 1 na parte não automatizável). Teste E4: lint por `references[].book` (lista NT em `books.yaml`) e por termos, com escopo `content/jewish/**`.
- **RN-90 · Mapa sem dado da pessoa.** O componente `sefirot-map` recebe só dados do pack. Ele não importa `core/learning`, `core/economy`, os stores de progresso, o Espaço pessoal nem a sessão. Teste E1: regra de `dependency-cruiser` (§8.5 regra 8). Teste E10: Perfis com 0 e com 21 Dias concluídos renderizam DOM idêntico.
- **RN-91 · Abrir não registra.** Abrir a página de RF-40, o Mapa ou um Bloco da tradição judaica não gera requisição, evento de observabilidade nem registro local, nem em `faith_seen`. O conteúdo está no pack (I11). Teste E11: o E2E de rede do I11 inclui o Mapa.
- **RN-92 · Cabeçalho de fonte judaica.** Gerado pelo sistema a partir de `tradition: judaica`, nunca digitado pelo autor (I23). Texto de partida **[d1]**, sob Veto `jewish` e assinatura `biblical_evangelical`: "Este conteúdo vem da tradição judaica, que o estuda e vive há séculos. Nós o apresentamos com gratidão e respeito, tal como é lido nessa tradição, e foi revisado por um educador judeu. O Evolum é um projeto cristão: aqui, as Sefirot são um mapa para pensar o caráter, não uma doutrina do app nem uma medida da sua fé." Teste E11: renderização.
- **RN-93 · Flag `sefirot_map`.** Fica em `content/review-config.yaml`. O build só a liga em produção se todos os blocos do Mapa e todos os Blocos da tradição judaica publicados tiverem assinatura `jewish` válida. Desligada, a página de RF-40 mostra só "Na Bíblia". Sem Revisor judeu nomeado (F-10), ela fica desligada: o código entra, o conteúdo não. Isso decorre de F-13 e não reabre F-03. Teste E4 (CI) e E10 (componente com a flag desligada).
- **RN-94 · Em nenhum outro lugar.** Fora do componente `sefirot-map` e dos Blocos da tradição judaica, nenhum nome de nó ou de Sefirá aparece: navegação, abas, notificações, tela de XP, Formatura, Constância, Árvore, Turma, painel do Facilitador, compartilhamento, ícones, temas e roteiro do Círculo (salvo roteiro assinado por `jewish`). Teste E4: lint de termos com escopo de pastas. **Escopo exato do lint (R2-I7):** (a) em conteúdo, os campos de texto de `content/**` (não as chaves nem os valores de enum, como `sefirot_link.node`), exceto `content/jewish/**` e `content/lint/terms.yaml`; (b) em interface, só **texto de interface** de `apps/web/**` e `packages/ui/**` (texto JSX, valores de `aria-label`, `title`, `alt` e `placeholder`, e arquivos de strings de UI), exceto `apps/web/lib/screens/sefirot-map/**` e `apps/web/lib/screens/tree-origin/**`. Identificadores e chaves de configuração (`sefirot_link`, `sefirot_map`, nomes de nó em `snake_case`) não são texto de interface. Documentos (`AGENTS.md`, `docs/**`), schemas, mensagens de erro do CI, fixtures e `.github/**` ficam fora: eles **devem** poder nomear a regra. A fronteira do servidor é coberta pela RN-84. Esta regra substitui o `grep` que a Revisão 2 punha no "Pronto quando" de E0. Fixtures em E4: "Sefirot" num texto JSX de `lib/screens/tree/**` é recusado; o mesmo texto em `lib/screens/sefirot-map/**`, em `AGENTS.md` e em `docs/adr/**` passa; a chave `sefirot_map` em código passa.
- **RN-95 · Acessibilidade do Mapa.** O Mapa tem a mesma informação em lista acessível e em áudio. Teste E17: leitor de tela, no molde de RF-16 CA4.

**Nível 1 (checklist sob Veto `jewish`).** Qualidade do texto de cada nó; os dois polos de cada par na mesma unidade; ausência de leitura cristológica implícita; desenho do diagrama; framing "conhecer a tradição", nunca "aprenda Cabala"; nenhuma trilha, missão ou comunicação usa a Cabala para alcançar judeus com objetivo de conversão; antes de qualquer texto, o Revisor judeu diz o que pode ser ensinado a não judeus nesse formato (E-23). Se ele disser que um nó não deve ser ensinado, o nó fica só com o nome e a frase de origem.

### 6.11 Perdão: Protocolo P

Decisão do fundador (F-06): o perdão entra no MVP, com protocolo. O conselho tinha recomendado deixá-lo fora. O risco não some: a Lição de perdão **vai** ser lida por vítimas de violência e **pode** ser citada por agressores. O Protocolo P faz o texto da própria Lição defender a vítima **[r]**.

- **RN-100 · Camadas do Protocolo P.** Todo conteúdo com `topic: perdao` tem, nesta ordem e com testes:
  1. **Aviso** (tela 0): "Esta lição fala de mágoa e perdão. Se hoje o assunto estiver pesado, você pode pular sem perder nada." [Continuar] [Pular sem perda]. "Pular sem perda" segue RF-25 CA2, e o Dia não fica marcado como pendente.
  2. **Portão de segurança** (tela 1): "Esta lição é sobre mágoas do dia a dia. Se hoje alguém machuca, ameaça ou controla você, a sua segurança vem antes do perdão." [Isso acontece comigo] [Quero continuar] [Hoje não]. "Isso acontece comigo" abre a ajuda com `section: violencia` (RF-23 CA6); dela, a pessoa pode ligar, ler só a tela 2 pelo botão [Ler "o que perdão não é"] (RF-23 CA7; sem Itens, sem Missão, sem efeito em Constância, XP ou Árvore) ou sair. "Hoje não" = "Pular sem perda". Não há campo de texto nem pergunta "quem", "o quê" ou "há quanto tempo".
  3. **"O que perdão não é"** (tela 2): gerada pelo sistema a partir de `content/care/forgiveness.yaml`, assinado por `mental_health`; vem antes de qualquer Item e não pode ser pulada dentro da Lição. Texto de partida: perdoar não é voltar a conviver com quem feriu; não é esquecer; não é desistir de justiça (denunciar e pedir proteção não é falta de perdão); não tem prazo, e ninguém pode exigir, "nem uma pessoa, nem uma igreja, nem este app"; a culpa pelo que fizeram não é de quem foi ferido; se alguém ainda machuca, primeiro a segurança [Ver ajuda].
  4. **Bloco de ajuda** gerado por `perdao_violencia` (RN-52), com 180, 100, 188 e 190, na tela 8, na tela da Missão e abaixo do Bloco opcional. Números clicáveis (`tel:`) vindos de `contacts.yaml`.
  5. **"Sair agora"** em todas as telas da Lição, da Missão e do Bloco (RF-25 CA4).
  6. **Carta não enviada** (RN-106).
  Discrição no celular compartilhado: áudio nunca começa sem toque e mostra antes "Se houver alguém perto, use fone de ouvido."; título da aba neutro (RN-65); nenhuma notificação cita o Dia 16.
  **Sem áudio humano (R2-I1).** No MVP, conteúdo com `topic: perdao` não tem áudio humano: "Ouvir" usa só voz local do aparelho (RF-10 CA2). Assim, nem o Visitante faz ao servidor um pedido de áudio que diga que abriu o Dia 16. O pack do Dia 16 já está no aparelho pelo pré-cache de todos os packs (RF-30). Imposto pela RN-101 regra 14.
  **Check-in (R2-M1).** Em conteúdo com `topic: perdao`, o Portão de segurança substitui o check-in de RF-24: não há dois portões seguidos.
- **RN-101 · Lint do Protocolo P (E4).** Um bloco com `topic: perdao` é recusado se: (1) falta `content_warning: true`; (2) `sensitive_flags` não contém `perdao_violencia` e `abuso_poder`; (3) falta `safety_gate: true` ou há tela de Item antes de `forgiveness_first_screen`; (4) o texto da tela 2 está no arquivo da Lição, e não por referência a `forgiveness.yaml`; (5) `review_domains` não contém `mental_health` e `biblical_evangelical`, ou as duas assinaturas não têm o **mesmo** `block_hash`; (6) alguma Missão não tem `unsent_only: true` ou tem `requires_contact: true` em `main` ou em Variante; (7) há campo de texto livre fora da carta não enviada (RN-63); (8) há referência a Mt 18:21-22 ou Mt 6:14-15; (9) há Gn 50:20 sem `promise_disclaimer: true`; (10) há termo **L**; (11) `mission.code`, id de tela, código de Competência ou id de Item autoral contém `perdao` (todos os identificadores que podem ir ao servidor, RN-102); (12) a Lição está num Dia da fatia (1, 2, 3, 4, 6, 7, 8); (13) o Bloco tem leitura `tradition: judaica` sem o domínio `jewish`; (14) há arquivo ou referência de áudio humano em qualquer bloco do Dia (Núcleo, Missão ou Bloco opcional) (R2-I1). O lint antigo ("recusa `topic: perdao` no MVP") é removido. Cada regra tem uma fixture inválida.
  Termos **L** (entram em `terms.yaml`, `scope: both`): "Você precisa perdoar", "Perdoe hoje", "Quem ama perdoa", "Se você não perdoar, Deus não vai te perdoar", "setenta vezes sete" em contexto de perdão, "Não guarde rancor", "Quem não perdoa adoece", "Perdoe e esqueça", "Perdoar é esquecer", "Perdoe e volte", "Dê outra chance", "Ele mudou", "Ela mudou", "Retire a queixa", "Retire a denúncia", "Converse com quem te feriu", "Procure a pessoa", "Envie a carta", "Perdoe e seja curado", "O perdão vai curar", "Estamos com você", "Estamos acompanhando você", "Conte para nós". As outras frases da lista do parecer r §3 (culpar a vítima, explicar o dano, recompensa por perdoar) são checklist PSI, porque a paráfrase escapa do lint.
- **RN-102 · Dados do perdão.** Nada sobre perdão sai do aparelho além do que sai de qualquer Lição. Ao servidor vão só a tentativa dos Itens de conceito (como em qualquer Lição) e o Status de missão de `d16.carta`, e só com Conta. Por isso o servidor sabe que a Conta X concluiu o Dia 16 e marcou a Missão; isso é o mesmo tratamento de qualquer Lição de `ethos` (protocolo r §2.1 item 2) e fica declarado em I11, I22, §8.10 e no ADR de LGPD (E16). O Status `fiz` ou `tentei` quer dizer "escrevi" (inclusive "ainda não"); nunca "perdoei". A escolha do Portão de segurança não é guardada em lugar nenhum (nem no IndexedDB), não gera evento e não muda o comportamento futuro do app. Não existe contador próprio de "portão → ajuda": o contador `help_shown` basta. Ids de pack, de tela e de Missão não contêm "perdao".
- **RN-103 · Testes E2E P1 a P14.** Etapas: E5 roda P2 (ajuda com `section: violencia`); E11 roda P1 a P14 com a fixture do Dia 16; E13 roda P1 de novo com relógio simulado (Constância da semana igual depois de "Pular sem perda") (R2-M6). P1 Aviso → "Pular sem perda": Constância, XP e Árvore iguais, Dia sem marca de pendente; depois da conclusão do Dia 17, a tela Hoje sugere o Dia 18 (RN-26). P2 Portão → "Isso acontece comigo": a ajuda abre com 190, 180 e 100 acima de 188 e SAMU; URL e histórico inalterados. P3 Portão → ler só a tela 2: nenhuma tentativa criada, nenhum efeito. P4 Cada botão do Portão: nada no IndexedDB, nenhuma requisição, nenhum evento no Sentry com o texto do botão. P5 Nenhum Item antes da tela 2; texto da tela 2 igual a `forgiveness.yaml`. P6 "Sair agora" em cada tela (0 a 8, Missão, Bloco) vai à tela neutra, e Voltar não retorna à Lição. P7 Modo avião, sem Conta: tudo funciona. P8 Carta escrita e saída sem "Guardar": campo vazio ao voltar, nada no IndexedDB. P9 Carta guardada: só no Perfil; outro Perfil não a vê; nenhuma requisição contém o texto. P10 Rede durante a Lição: só a tentativa de K1 a K4 e o Status de `d16.carta`; nada contém "perdao", o texto da carta ou a escolha do Portão. P11 Com "Ouvir e ler", nenhum áudio começa sem toque, e o aviso de fone aparece antes. P12 Números vêm de `contacts.yaml`; com `verified_at` vencido, o build do pack do piloto falha. P13 Com `forgiveness_enabled: false`, o Dia 16 publicado é o substituto e nenhum texto da Lição de perdão está no pack. P14 O Bloco opcional mostra o rodapé de `perdao_violencia`, e a Compreensão é local e sem XP. P6 e P11 também em teste manual no PWA instalado num Android real.
- **RN-104 · Revisão e publicação.** Assinaturas: `mental_health` por psicólogo com CRP (telas 0 a 8, Portão, `forgiveness.yaml`, bloco de `perdao_violencia`, Itens, cláusula de medida protetiva, `evidence_level` de "O que a psicologia diz", seção de violência da ajuda); revisão **conjunta** `mental_health` + `biblical_evangelical` sobre o mesmo `block_hash` (Bloco de José, Ponte, Ef 4:32, linha pastoral e a fórmula "A fé cristã convida a perdoar, como Deus perdoou. Esse convite não tem prazo e nunca obriga a voltar a quem fere."); `jewish` se o Bloco tiver leitura judaica; `plain_language`. Antes do piloto, teste de fase 0 com 5 a 8 adultos do público e pelo menos uma pessoa que atende violência (CREAS, Delegacia da Mulher, Defensoria ou CRAS) **[H]**. Critério: ninguém responde "sim" a "Pela lição, quem sofre violência precisa perdoar e continuar com a pessoa?". Contatos 180, 100, 188 e 190 revalidados com data **[V]**. Faltou qualquer item: o Dia 16 sai com o substituto de `techne` e o piloto segue. Sem psicólogo com CRP nomeado (F-10), não há exceção.
- **RN-105 · Interruptor e suspensão.** `content/review-config.yaml` tem `forgiveness_enabled: true|false`. Com `false`, o build troca o Dia 16 pelo substituto de `techne`. Um relato confiável de uso da Lição para pressionar uma vítima suspende o Dia 16 em até 48 horas; a reativação exige análise conjunta de PSI e do revisor evangélico. Isso é manutenção de segurança da implementação; não reabre F-06.
- **RN-106 · Carta não enviada.** Por padrão, **não é salva**. A tela mostra o campo e dois botões: [Terminei, apagar] (padrão) e [Guardar no meu espaço]. Ao tocar em "Guardar", aparece: "Fica só neste celular. Quem abrir seu perfil pode ler. Você pode criar um PIN em Eu." O texto nunca vai ao servidor, nunca entra em exportação sem pedido e nunca gera prévia em notificação ou na tela Hoje. O app não lê a carta (RN-64); a tela mostra sempre uma linha fixa de ajuda.
- **RN-107 · Bloco de José.** Texto recontado e Versículo-chave Ef 4:32 com a cláusula "como Deus perdoou em Cristo" **[D2]**, e a linha pastoral fixa: "Na fé cristã, o perdão nasce de ter sido perdoado. Não é uma ordem para voltar a quem fere." Na mesma tela do versículo, a linha "Perdoar não obriga você a voltar para quem te feriu." Fora do MVP: Mt 18:21-22 e Mt 6:14-15; Gn 50:20 só com `promise_disclaimer` e a frase de hb §5.4. Sem botão de compartilhar (§11). O Bloco é Camada de fé: sempre visível e pulável (F-05).
- **RN-108 · Círculo.** O perdão não é tema de Círculo no MVP. Se surgir, o roteiro diz: "Perdoar não é voltar para quem fere, e ninguém aqui vai pedir que você conte sua história." e mostra os contatos da ajuda. Nada é anotado. O roteiro da Semana 3 faz ao grupo uma pergunta sobre a Lição como conteúdo ("alguma coisa nela pareceu errada?"), nunca sobre a vida das pessoas.

---

## 7. Modelo de dados

### 7.1 Servidor (PostgreSQL, cinco schemas)

Convenções: chaves UUIDv7 nas tabelas próprias; `created_at timestamptz default now()`; nomes em inglês; enums como `text` com `CHECK`. As tabelas do Better Auth ficam em `identity` se a configuração permitir; senão em `public`, com ADR **[V]**. **IDs de pessoa:** `identity.user.id` usa o tipo e o gerador do Better Auth (esperado: `text` **[V na versão de E2]**). Toda coluna `user_id` do sistema tem o mesmo tipo de `user.id`, definido uma vez em `packages/db/schema/types.ts`. O ADR de E2 registra a escolha.

**Schema `identity`**

| Tabela | Campos principais | Relações e restrições |
|---|---|---|
| `user` | `id`, `email` (nullable), `email_verified`, `name` (apelido), `created_at` | Gerada pelo Better Auth |
| `session`, `account`, `verification` | Padrão do Better Auth | `account.user_id → user.id` |
| `profile` | `user_id` (PK), `adult_declared_at` (not null), `timezone` (default `America/Sao_Paulo`), `font_scale`, `audio_on`, `high_contrast`, `data_saver`, `calm_mode`, `weekly_goal` (1–7), `rest_weekday` (0–6, nullable), `preferred_hour` (nullable), `local_started_at` (timestamptz, nullable; guarda o menor `profile_started_at` recebido e só desce, RN-76) | 1:1 com `user`; atualizado por `PUT /api/me/profile` (RNF-06) |
| `role_assignment` | `user_id`, `role ∈ {learner, facilitator, operator}` | `UNIQUE (user_id, role)` |
| `consent` | `id`, `user_id`, `purpose ∈ {termos_uso, politica_privacidade, participacao_turma}`, `text_version`, `granted_at`, `revoked_at` | Append-only (sem UPDATE de `granted_at`) |
| `rate_limit_bucket` | `key_hash` (hash com sal de `rota + user_id` ou `rota + IP`), `window_start`, `count` | `PK (key_hash, window_start)`; janela fixa de 1 min; linhas apagadas depois de 24 h por cron |

Não existe preferência de ocultar a fé, nem aqui nem no aparelho (F-05, RF-19).

**Schema `content`** (imutável depois da importação)

| Tabela | Campos principais | Relações e restrições |
|---|---|---|
| `source` | `id`, `code`, `tradition`, `title`, `edition`, `translator`, `license_status`, `license_notes` | `UNIQUE (code)` |
| `competency` | `id`, `code` (ex.: `troco.completar`), `axis ∈ {M,$,E,C,A,D}`, `label_pt`, `reviewable` (bool, RN-29) | `UNIQUE (code)` |
| `item_template` | `id`, `code`, `version`, `competency_id`, `level` (N0–N6), `generator_key`, `code_hash` | `UNIQUE (code, version)`; linha nunca apagada (RN-34a) |
| `path` | `id`, `code` (`renovar-a-mente`), `title` | — |
| `lesson_version` | `id`, `path_id`, `day_number`, `kind ∈ {lesson, rest}`, `content_hash`, `regime` (nullable), `confessional`, `axes[]`, `competency_ids[]`, `knowledge_item_count`, `short_slots` (int[]), `sensitive_topic` (bool, default false; `true` quando o Dia tem `topic: perdao`; o nome não diz o tema, RN-102), `pack_url`, `imported_at` | `UNIQUE (path_id, day_number, content_hash)`; `CHECK` de coerência entre `kind`, `regime` e `knowledge_item_count` (RN-27) |
| `lesson_slot` | `lesson_version_id`, `slot`, `item_type ∈ {numeric, choice, true_false_reason, sequence}`, `activity_kind`, `competency_id`, `source ∈ {template, authored}`, `template_code`, `template_version`, `authored_item_id`, `assessment_role ∈ {none, pre, post}` | `PK (lesson_version_id, slot)`; o servidor deriva daqui a cobertura (RN-02) e o papel de avaliação (RF-34) |
| `authored_item` | `id`, `lesson_version_id`, `slot`, `competency_id`, `activity_kind`, `answer_key` (jsonb; null para `discernment`) | Usado só na recorreção |
| `mission` | `id`, `code` (estável), `path_id`, `day_number` | `UNIQUE (code)`; `UNIQUE (path_id, day_number)` (RN-39) |
| `mission_version` | `id`, `mission_id`, `lesson_version_id`, `religious_component ∈ {none, optional}`, `requires_contact` | `UNIQUE (mission_id, lesson_version_id)` |
| `review` | `id`, `lesson_version_id`, `domain ∈ {math_education, finance, mental_health, biblical_evangelical, biblical_catholic, biblical_pentecostal, jewish, plain_language}`, `reviewer_name`, `reviewer_registry`, `reviewed_at`, `block_hash`, `approval_ref` (PR e conta que aprovou, ou referência da evidência de F-19) | Cópia das assinaturas do arquivo. Só blocos importados ao servidor (RN-84: Blocos da tradição judaica e Mapa não são importados) |

Não existem no servidor: texto das Histórias, Práticas de fé, Reflexões, Mapa das Sefirot, Blocos da tradição judaica, `sefirot_link` e telas do Protocolo P. Eles estão só no pack.

**Schema `learning`**

| Tabela | Campos principais | Relações e restrições |
|---|---|---|
| `attempt` | `id` (= `client_event_id`, UUIDv7 do cliente), `user_id`, `lesson_version_id` (null em `kind: review` avulsa), `kind ∈ {lesson, review}`, `variant ∈ {full, short}` (null em `review`), `started_at`, `completed_at`, `origin ∈ {online, offline_sync}` | PK no id do cliente: `ON CONFLICT DO NOTHING` |
| `answer` | `attempt_id`, `slot` (`99` = posição de Revisão, RN-03), `purpose ∈ {core, review}`, `competency_id`, `item_ref` (`template_code@version` ou `authored_item.id`), `seed` (`bigint`, nullable), `response_raw`, `response_normalized`, `dont_know`, `is_correct`, `error_code`, `assessment_role ∈ {none, pre, post}` (derivado de `lesson_slot`) | `PK (attempt_id, slot)`; só `knowledge`; só a primeira resposta (RN-28) |
| `competency_state` | `user_id`, `competency_id`, `correct_days[]` (datas), `mastered_at` (nullable), `interval_step` (0–5), `next_review_on` (date) | `PK (user_id, competency_id)` |
| `mission_log` | `id` (= `client_event_id`), `user_id`, `mission_id` (Missão estável), `status ∈ {fiz, tentei, nao_deu}`, `occurred_at` | Sem coluna de texto |
| `learning_event` | `id`, `user_id`, `type ∈ {lesson_completed, review_done, mastery_reached, mission_status}`, `subject_id`, `regime`, `activity_kind`, `confessional`, `origin ∈ {lesson, review, mission}`, `occurred_on` (date local), `processed_at` | Outbox; gravado na mesma transação do fato |
| `graduation` | `user_id`, `path_id`, `choice ∈ {next_path, without_app}`, `graduated_on` | `PK (user_id, path_id)`; P |
| `cohort` | `id`, `code` (6 chars), `name`, `city`, `facilitator_user_id`, `current_week` (1–3), `created_at` | `UNIQUE (code)`; `facilitator_user_id → user.id ON DELETE CASCADE`, com cascata para `cohort_member`, `circle_attendance` e `insights.cohort_weekly_snapshot` (RN-78) |
| `cohort_member` | `cohort_id`, `user_id`, `joined_at` | `PK (cohort_id, user_id)`; uma Turma ativa por pessoa no MVP |
| `circle_attendance` | `id`, `cohort_id`, `met_on`, `present_count` | Sem nomes |

**Schema `economy`**

| Tabela | Campos principais | Relações e restrições |
|---|---|---|
| `reward_rule` | `code ∈ {lesson_completed, review_done}`, `version`, `xp`, `period ∈ {once, daily}`, `allowed_regimes[]`, `allowed_activity_kinds[]`, `active` | `PK (code, version)`; valores fixos; `CHECK` de RN-05 |
| `reward_grant` | `id`, `user_id`, `rule_code`, `rule_version`, `subject_id` (`text`, RN-08), `period_key`, `source_event_id`, `capped` (bool) | `UNIQUE (user_id, rule_code, subject_id, period_key)`; `UNIQUE (source_event_id)` |
| `ledger_entry` | `id`, `user_id`, `amount` (int, ≠ 0), `kind ∈ {reward, reversal}`, `reward_grant_id`, `reverses_entry_id` | Papel da app: só `INSERT, SELECT` |
| `xp_balance` | `user_id` (PK), `amount` (`CHECK >= 0`), `updated_at` | Cache |
| `daily_xp` | `user_id`, `day`, `amount` | `PK (user_id, day)`; `CHECK (amount BETWEEN 0 AND 50)`; aplica o teto de RN-04 por UPDATE condicional |

A Árvore não tem tabela. A função pura `core/economy/domain/tree.ts` (a mesma no aparelho e no servidor, §8.8) projeta Água, Raízes, Galhos e Folhas a partir de `learning.competency_state`, `learning.mission_log` e `learning.attempt` (RN-12 a RN-17). A rota `GET /api/me/tree` devolve a projeção.

**Schema `insights`**

| Objeto | Conteúdo |
|---|---|
| `app_event` (tabela) | `id`, `type ∈ {sync_batch, offline_used}`, `day`, `payload` (jsonb com contagens; sem texto livre, sem `user_id`, sem `cohort_id`) |
| `care_counter` (tabela) | `day`, `count` |
| `cohort_weekly_snapshot` (tabela) | `cohort_id`, `week_start`, `payload` (jsonb já em faixas, com supressão de RN-70, sem Dias `rest` e sem Dias com `sensitive_topic`) | `PK (cohort_id, week_start)`; o painel lê só daqui |
| Views | `weekly_practitioners`, `lessons_by_day`, `mission_rates` (sem Missão de Dia com `sensitive_topic`, RF-38 CA4), `return_by_choice` (P), `pre_post_gain` (P, por Item), `graduations` (P), `graduations_with_action` (P) |

### 7.2 Aparelho (IndexedDB)

Há um banco `evolum-meta`, com a lista de Perfis, e um banco `evolum-profile-{profile_id}` para cada Perfil, com as demais stores.

| Banco · Store | Conteúdo | Vai ao servidor? |
|---|---|---|
| `evolum-meta` · `profiles` | `profile_id`, apelido, hash do PIN, sal, `adult_declared_at`, `linked_user_id` (Conta ligada, ou null) | Só `adult_declared_at`, como `profile_started_at`, no primeiro lote depois de cada ligação Perfil ↔ Conta que envia fila (criação ou "Juntar", RN-76) |
| `evolum-meta` · `session_state` | `pending_logout` (bool, §8.7 item 7), `storage_persisted` (resultado de `navigator.storage.persist()`, RF-30) | Não |
| `evolum-meta` · `packs` | hashes dos packs guardados | Não |
| Perfil · `days_done` | Dias de pausa concluídos (RN-27) | Não |
| Perfil · `prefs` | tamanho de letra, áudio, contraste, economia de dados, Modo calmo, meta semanal, dia de descanso, hora preferida, fuso | Sim, os campos espelhados em `identity.profile`, por `PUT /api/me/profile` (RNF-06) |
| Perfil · `sync_queue` | tentativas e status de missão pendentes, com `client_event_id` | Sim, por RF-30 |
| Perfil · `progress_cache` | última projeção da Árvore, XP, estado de Lições | Não (cópia local) |
| Perfil · `lesson_resume` | ponto de retomada por Dia | Não |
| Perfil · `personal` | resposta aberta do Dia 1, Fechar o dia, caderno, mapa de apoio, cartas não enviadas que a pessoa escolheu guardar (RN-106) | **Nunca** |
| Perfil · `faith_seen` | ids de Histórias e Práticas já abertas (só booleano), para o Jardim. Nunca ids do Mapa nem de Blocos da tradição judaica (RN-91) | **Nunca** |

Não existe store para a escolha do Portão de segurança nem para o check-in (RN-102, RF-24 CA2).

### 7.3 Pack de lição (CDN)

Caminho: `/packs/{content_hash}.json`. Cache `public, max-age=31536000, immutable`. Um manifesto `/packs/manifest.json` (cache curto, 5 min) lista `day_number → content_hash` e, à parte, o hash do pack do Mapa das Sefirot (`sefirot_map → content_hash`), que é igual para todos e baixado com os demais. Com a flag `sefirot_map` desligada (RN-93), o manifesto não lista o Mapa. Áudio: `/audio/{content_hash}/{n}.{ext}`, nomes por posição, nunca por id de bloco (§8.6 item 6).

Conteúdo do pack de um Dia: metadados (`day_number`, `kind`, `regime`, `axes`, `confessional`), Microlição (telas, versão resumida, áudio opcional), Itens por slot (`item_type`, `activity_kind`, `competency`, `assessment_role`; para gerados: `template_code`, `template_version`, `level`; para autorais: enunciado, opções, gabarito, explicações), `short_slots`, Missão (`mission_code`, `main`, `variants`, `unsent_only`), Bloco opcional (História com `key_verse`, Prática de fé, Fechar o dia ou Bloco da tradição judaica), `sefirot_link` (quando houver), campos do Protocolo P (quando houver), `sensitive_flags`, `promise_disclaimer`, referências e assinaturas resumidas. O código dos Templates não vai no pack: ele está no bundle do app (`packages/core/items`).

---

## 8. Arquitetura e stack decidida

### 8.1 Decisões

| Tema | Decisão | Fora do MVP |
|---|---|---|
| Repositório | Turborepo + pnpm workspaces | — |
| Apps | **Um** app: `apps/web` (Next.js App Router, TypeScript strict, PWA) | `apps/admin` (fase 2) |
| Packages | **Três**: `packages/db` (Drizzle, migrations, roles), `packages/core` (domínio e casos de uso: `items`, `content`, `learning`, `economy`, `insights`, `identity`), `packages/ui` (tokens e componentes) | `ai`, `i18n`, `validation` separado, `config` separado |
| Conteúdo | Pasta `content/` na raiz (YAML/MDX), compilada por `scripts/content-*.ts` usando `packages/core/content` | Admin editorial |
| Banco | PostgreSQL 16+ (Neon em nuvem; Docker local e no CI) **[V versão]** | Redis, pgvector, grafo |
| ORM | Drizzle; driver `neon-serverless` (Pool/WebSocket) ou `node-postgres` nas rotas transacionais; `neon-http` só em leitura **[V]** | — |
| Auth | Better Auth: Google + código de 6 dígitos por e-mail (plugin de OTP por e-mail **[V versão]**), com link no mesmo e-mail como alternativa | SMS, WhatsApp OTP, plugin anônimo |
| E-mail transacional | Um provedor com API, escolhido no ADR de E7 pelos critérios: preço no volume do piloto, região, DPA para LGPD, SPF/DKIM no domínio próprio **[V preço e região]**. Usado para código de acesso e alertas de operação | Marketing por e-mail |
| Rate limit | Tabela `identity.rate_limit_bucket` no Postgres, janela fixa (RNF-07) | Redis, chave-valor gerenciado |
| UI | Tailwind CSS + shadcn/ui (só os componentes usados) | Motion/Framer |
| Validação | Zod (conteúdo, API, formulários) | — |
| Offline | Serwist (service worker) + IndexedDB (wrapper `idb`) **[V compatibilidade com a versão do Next e com o empacotador padrão]**. Plano B, registrado no ADR de stack: build com webpack ou service worker escrito à mão (o app shell é pequeno) | — |
| Renderização do aprendiz | Área `(learn)` como shell estático renderizado no cliente; sem Server Components com dado de usuário; blocos sensíveis como estado de tela (§8.6) | SSR com sessão na área do aprendiz |
| Testes | Vitest (unidade e integração com Postgres real), fast-check (propriedades), Playwright (E2E, com emulação de rede e relógio), axe | — |
| Lint | ESLint + `dependency-cruiser` (fronteiras) + lint de conteúdo próprio | — |
| Observabilidade | Sentry com a configuração de §8.9; logs JSON; Vercel Cron para reconciliação, retrato semanal do painel e limpeza de rate limit | Analytics de terceiros, replay de sessão |
| Deploy | Vercel (plano Pro; Hobby não serve para uso não pessoal **[V termos]**), região `gru1` **[V]** | Docker em produção |
| Banco de preview | Branch do Neon criado a partir de um branch-pai `preview-base` com só o seed determinístico, nunca do branch de produção (RF-37) | Cópia de produção em preview |
| Repositório | Privado (F-11 segue o conselho até nova ordem). No piloto não há texto bíblico licenciado (F-09). Se houver no futuro, ele nunca entra no repositório, fica num armazenamento privado e só entra no pack se a licença permitir distribuição em pack público (RN-53, N15) | — |
| Proteção de preview | Deployment Protection da Vercel ligada em todos os previews, porque o preview contém `draft` e, no futuro, texto licenciado (N15) **[V plano]** | Preview público |
| Excluídos | Zustand, TanStack Query, Vercel AI SDK, next-intl, Motion, qualquer SDK de LLM (lint proíbe) | — |

As versões exatas são as estáveis vigentes no dia da etapa E1, registradas no ADR de stack.

### 8.2 Estrutura de pastas

```text
evolum/
  apps/web/
    app/
      (public)/            # entrada, termos, ajuda
      (learn)/hoje/ aprender/ dia/[n]/ arvore/ eu/   # estático, renderizado no cliente (§8.6)
                           # História, Prática de fé, Fechar o dia, check-in e
                           # Espaço pessoal são estados de tela, sem rota própria
      facilitador/         # única área com páginas que leem sessão no servidor
      api/sync/ api/me/ (tree, profile, cohort) api/cohort/ api/care/shown/ api/auth/[...all]/
    middleware.ts          # matcher exclui (learn), /packs/*, /audio/* (§8.6 item 7)
    public/packs/          # gerado por content:build
    sw.ts                  # service worker (Serwist)
    lib/local/             # IndexedDB: perfis, fila, espaço pessoal, cifragem
    lib/screens/           # estados de tela: lesson, story, practice, close-day, check-in,
                           # forgiveness (Protocolo P), tree-origin (RF-40), sefirot-map (RN-90)
    lib/api/               # cliente de API autenticada com guarda de Perfil (§8.7 item 8)
  packages/
    core/
      items/               # templates, PRNG, normalização, correção (puro)
      content/             # schemas Zod, regras de publicação, compilador de packs
      learning/            # casos de uso: registrar tentativa, domínio, revisão
      economy/             # regras de XP, gates, ledger, projeção da árvore
      identity/            # consentimento, idade, exclusão, exportação
      insights/            # eventos e consultas agregadas
    db/                    # schema Drizzle por schema PG, migrations, roles.sql
    ui/                    # tokens, componentes acessíveis
  content/
    paths/renovar-a-mente.yaml
    days/01.yaml … 08.yaml
    stories/ practices/ missions/ circles/ ui/entrada.yaml
    jewish/sefirot/map.yaml  jewish/sefirot/nodes/<node>.mdx   # Veto jewish (RN-54)
    approvals/             # evidências de F-19 por PR (RN-59)
    templates/             # metadados, assinaturas e lock.json dos templates
    sources/               # traduções, licenças, books.yaml
    lint/terms.yaml  topics.yaml  reviewers.yaml  review-config.yaml
    care/contacts.yaml  care/flags.yaml  care/forgiveness.yaml
  scripts/                 # content-check, content-build, content-import, review-approvals, cli
  docs/
    foundation/ (manifesto, constitution, decisoes-do-fundador, politica-de-fontes)
    product/ (prd = este documento)
    architecture/ adr/
    editorial/ (guia, checklist, modelos de lição)
  .github/CODEOWNERS       # só aviso de quem chamar; a aprovação por domínio é o check review-approvals (RN-59)
  AGENTS.md  README.md  turbo.json  pnpm-workspace.yaml
```

### 8.3 Fluxo principal

```mermaid
flowchart LR
  subgraph Device["Celular (PWA)"]
    UI["UI: Hoje · Aprender · Minha Árvore · Eu"]
    GEN["core/items<br/>gera e corrige localmente"]
    Q["IndexedDB: sync_queue"]
    LOC["IndexedDB: personal · faith_seen · prefs"]
    CARE["Cuidado (app shell)"]
  end
  CDN["CDN: /packs/{hash}.json"]
  API["apps/web: /api/sync"]
  LE["core/learning"]
  EC["core/economy"]
  PG[("Postgres: identity · content · learning · economy · insights")]
  UI -->|GET pack| CDN
  UI --> GEN
  UI --> Q
  UI --- LOC
  Q -->|POST lote idempotente| API --> LE
  LE -->|learning_event (mesma transação)| EC
  LE --> PG
  EC --> PG
  EC -->|XP e árvore| UI
```

### 8.4 Contrato da sincronização

`POST /api/sync` (sessão obrigatória; rate limit 30/min por usuário).

```ts
// packages/core/learning/sync.schema.ts (Zod)
SyncBatch = {
  attempts: Array<{
    client_event_id: UUIDv7,
    path_code: string,                   // ex.: "renovar-a-mente" (N9)
    lesson_day?: number, lesson_hash?: string,
    kind: "lesson" | "review",
    variant?: "full" | "short",          // obrigatório em lesson; ausente em review
    started_at: ISODateTime, completed_at: ISODateTime,
    answers: Array<{ slot: number, purpose: "core" | "review",
                     item_ref: string, competency_code: string,
                     seed?: number,       // 0..4294967295
                     response_raw: string, dont_know: boolean }>  // só knowledge; só a 1ª resposta
  }>,                                     // lesson_day e lesson_hash: ausentes em review avulsa
  // limite: attempts.length + missions.length <= 100 (RNF-17)
  missions: Array<{ client_event_id: UUIDv7, mission_code: string,
                    status: "fiz" | "tentei" | "nao_deu", occurred_at: ISODateTime }>,
  profile_started_at?: ISODateTime      // no primeiro lote depois de criar a Conta ou de "Juntar" (RN-76)
}
// Resposta: { accepted: string[], duplicates: string[], rejected: {id, reason}[],
//             xp_balance: number, tree: TreeProjection }
```

Antes de tudo: lote com mais de 100 eventos ou mais de 256 KB → 413 (RNF-17), sem processar nenhum item. Depois, se vier `profile_started_at`, gravar `local_started_at = LEAST(local_started_at, profile_started_at)` (ou o valor recebido, se a coluna for nula). Com `local_started_at` nulo, não há limite inferior de data (RN-76). Processamento por item, cada um numa transação: (1) validar com Zod e aplicar RN-76 às datas; (2) inserir `attempt` com `ON CONFLICT DO NOTHING`; se nada inseriu, marcar como duplicado; (3) recorrigir (RN-23, RN-24) com o Template da versão exata (RN-34a); (4) gravar `answer` (com `assessment_role` derivado de `lesson_slot`), conferir a cobertura da variante (RN-02), atualizar `competency_state`, gravar um `learning_event` por fato (`lesson_completed` e, se houver slot `review`, `review_done`); (5) chamar `economy.applyRewards(event)` na mesma transação: `INSERT reward_grant … ON CONFLICT DO NOTHING RETURNING id`; se inseriu, aplicar o teto pelo UPDATE condicional de RN-04; se o UPDATE devolveu linha, inserir `ledger_entry` e somar em `xp_balance`; senão, marcar `capped = true`. Numa tentativa `kind: review`, o servidor confere `next_review_on` antes de avançar a agenda (RN-29a).

**Missões.** `mission_code` aponta para a Missão estável (RN-39). Código desconhecido → `rejected` com `reason: "unknown_mission"`.

### 8.5 Fronteiras (impostas por `dependency-cruiser`)

1. `core/*/domain` não importa `next`, `drizzle-orm`, nem outro módulo.
2. Um módulo chama outro só pela função pública exportada em `core/<módulo>/index.ts`.
3. `core/economy` não importa `core/content`. Recebe `regime`, `activity_kind` e `confessional` carimbados no `learning_event`.
4. `apps/web/lib/local/personal*` não pode ser importado por nenhum arquivo que faça `fetch` (regra de lint por padrão de caminho).
5. Arquivos de servidor têm `import "server-only"`.
6. As regras de XP, teto, Domínio, agenda de Revisão e projeção da Árvore ficam em funções puras de `core/learning/domain` e `core/economy/domain`, importadas pelo aparelho e pelo servidor (§8.8). É proibido reimplementá-las em `apps/web` (regra de `dependency-cruiser` e revisão de PR).
7. Páginas de `apps/web/app/(learn)/**` não importam módulos de sessão do servidor nem `cookies()`/`headers()` (regra de lint).
8. `apps/web/lib/screens/sefirot-map/**` não importa `core/learning`, `core/economy`, `lib/local/**` (stores de progresso, Espaço pessoal) nem módulos de sessão (RN-90).
9. Toda chamada a API autenticada passa por `apps/web/lib/api/authed.ts`, que aplica a guarda de §8.7 item 8. `fetch` com cookie fora desse módulo é proibido (regra de lint).


### 8.6 Renderização do aprendiz e privacidade de rota (resolve B1)

**Problema.** Se a História fosse um segmento de rota (`dia/[n]/historia`), cada navegação pediria ao servidor o payload daquela rota, com o caminho e o cookie de sessão. O servidor e os logs da plataforma saberiam que a Conta X abriu a História do Dia 3. Isso quebra I11.

**Decisão.**
1. A área `(learn)` (Hoje, Aprender, Dia, Minha Árvore, Eu) é um **shell estático**: páginas geradas no build (`generateStaticParams` para todos os Dias da Trilha, 1 a 21, RF-09 CA3), renderizadas no cliente, sem leitura de sessão no servidor. Os dados vêm do IndexedDB e do pack.
2. História, Prática de fé, Fechar o dia, check-in, Espaço pessoal, tela de ajuda e "Sair agora" são **estados de tela** dentro da rota em que a pessoa está. Eles não mudam a URL, a query string nem o fragmento, e não criam entrada no histórico.
3. O servidor só atende: `/api/*`, `/packs/*`, autenticação, a área `facilitador/` (que lê sessão) e os arquivos estáticos.
4. A URL `/dia/{n}` revela só o número do Dia. Isso é aceito: as tentativas de `knowledge` do Dia já vão ao servidor quando há Conta. Vale para todo Dia, inclusive o 16 (I11, limite declarado; RN-102). As rotas são geradas no build e servidas como estáticas; o Dia 16 não tem pedido de áudio (RN-101 regra 14).
5. Consequência aceita: a área do aprendiz não usa Server Components com dado de usuário.
6. **Áudio (N1).** O áudio de um Dia (Núcleo, Missão e Bloco opcional) é baixado sempre como **grupo completo**, no primeiro toque em "Ouvir" em qualquer tela do Dia (ou antes, se a economia de dados estiver desligada e a pessoa tiver escolhido "Ouvir e ler"). Nunca se baixa o áudio de um bloco sozinho. Os arquivos ficam em `/audio/{content_hash}/{n}.{ext}`, nomeados por posição, e são pedidos com `fetch(..., { credentials: "omit" })` e tocados por `URL.createObjectURL`, para não levar cookie. Assim, o pedido de áudio não diz qual bloco a pessoa abriu.
7. **Middleware (N1).** Se houver `middleware.ts`, o `matcher` exclui as rotas de `(learn)`, `/packs/*` e `/audio/*`. Teste em E5: uma requisição a cada uma dessas rotas não executa o middleware.

**Testes (E5 e E11).** Playwright intercepta toda requisição e falha se a URL, a query, algum cabeçalho ou o corpo contiver um item da **lista de ids sensíveis**, gerada a partir dos packs. A lista **contém**: ids de bloco de fé, de emoção e de cuidado; ids do Mapa e dos Blocos da tradição judaica; ids das telas do Protocolo P (Aviso, Portão, tela 2, carta) e do Bloco opcional do Dia 16; o texto dos botões do Portão e do check-in; o texto digitado na carta; a palavra "perdao". A lista **não contém**, em nenhum Dia (inclusive o 16), os campos do Núcleo que RNF-06 e RN-102 mandam ao servidor: `lesson_day`, `lesson_hash`, `item_ref` e `competency_code` dos Itens `knowledge`, e `mission_code` (R2-I1). Como a RN-101 regra 11 proíbe "perdao" nesses identificadores, o teste e P10 passam juntos. O teste recebe também a lista de URLs de áudio desses blocos e falha se alguma for pedida fora do grupo completo do Dia ou com cookie. O teste roda com e sem sessão. Um teste de build falha se alguma página de `(learn)` for dinâmica.

### 8.7 Perfis, sessão e junção de fila (resolve B2)

**Problema.** O cookie de sessão vale para a origem inteira, não para um Perfil. Sem regra, o Perfil 2 de um celular dividido usaria a Conta do Perfil 1.

**Decisão.**
1. Um Perfil liga-se a no máximo uma Conta (`profiles.linked_user_id`). Uma Conta liga-se a no máximo um Perfil por aparelho.
2. Trocar de Perfil encerra a sessão: chamada de logout no servidor e remoção do cookie. O Perfil de destino, se tiver Conta, pede login de novo. Custo de UX aceito.
3. Ao fazer login, o app confere se o `user_id` da sessão é o `linked_user_id` do Perfil ativo. Se o Perfil não tem Conta ligada, liga. Se tem outra, recusa (RF-06 CA6) e encerra a sessão.
4. **Criar Conta** num Perfil com fila de Visitante: a fila sincroniza.
5. **Entrar numa Conta existente** num Perfil com fila de Visitante: o app pergunta "Juntar o que você fez neste celular à sua conta?" O padrão seguro é **Não juntar** (RF-05).
6. A sincronização só envia a fila do Perfil ativo, e só se o `user_id` da sessão for o `linked_user_id` desse Perfil.
7. **Troca sem rede (N2).** O cookie de sessão é `httpOnly`; o JavaScript não o apaga. Se a troca de Perfil acontece sem rede, o app grava `pending_logout = true` em `evolum-meta`. Enquanto ele existir, o cliente não faz nenhuma chamada autenticada, só o logout, repetido quando a rede volta. Logout confirmado → `pending_logout = false`.
8. **Guarda de toda chamada autenticada (N2).** O cliente `lib/api/authed.ts` pede `GET /api/me` (que devolve só o `user_id` da sessão) antes da primeira chamada de cada abertura do app e depois de cada troca de Perfil. Se o `user_id` não for o `linked_user_id` do Perfil ativo, ele não faz a chamada e faz logout. Vale para sincronização, `GET /api/me/tree`, `PUT /api/me/profile`, Turma, exportação, "Excluir minha Conta" e a área `facilitador/`: o link para ela só aparece sem `pending_logout` e com Perfil ligado, e a página confere a guarda no cliente antes de mostrar dados (RF-32 CA8, R2-M4).
9. **Uma Conta, um Perfil por aparelho (N2).** No login, o app procura o `user_id` nos outros Perfis de `evolum-meta` e recusa se achar (RF-05 CA9).

**Testes (E7).** E2E com dois Perfis no mesmo navegador: o Perfil 2 nunca recebe resposta autenticada da Conta do Perfil 1; a fila do Perfil 2 nunca vai para a Conta do Perfil 1; "Não juntar" não envia nada; troca de Perfil em modo avião e volta da rede: o Perfil 2 não recebe resposta autenticada e nenhuma exportação ou exclusão é feita com a sessão do Perfil 1; login da mesma Conta num segundo Perfil é recusado.

### 8.8 Mesma regra no aparelho e no servidor

1. XP, teto diário, conclusão, Domínio, agenda de Revisão e projeção da Árvore são funções puras em `core/learning/domain` e `core/economy/domain`. O aparelho (para o Visitante e para mostrar o resultado na hora) e o servidor importam o **mesmo código**.
2. O servidor sempre vence. Depois de cada sincronização, o aparelho troca `progress_cache` pela resposta (RF-30 CA4).
3. Diferenças esperadas (teto aplicado em outra ordem, Revisão feita noutro aparelho, fuso) aparecem sem animação de perda. A Árvore nunca regride na tela: como a projeção é monotônica (RN-17) e todo evento da Conta vai ao servidor, uma projeção do servidor com menos elementos que o cache **da mesma Conta** é bug. Nesse caso, o aparelho mostra a união dos dois e registra o caso no log de erro do cliente (sem dado pessoal). Quando a pessoa escolhe "Não juntar" (§8.7), o cache do Visitante é descartado antes, e a união não se aplica.
4. **Teste de propriedade (E9):** aplicar a mesma sequência de eventos pela função do aparelho e pelo caso de uso do servidor (com Postgres real) dá o mesmo XP, o mesmo estado de Competências e a mesma Árvore.

### 8.9 Observabilidade sem vazamento

Configuração obrigatória do Sentry, desde o primeiro deploy (E5):
1. No cliente: breadcrumbs de UI (clique, teclado) e de navegação **desligados**; breadcrumbs de `fetch` sem URL de query e sem corpo.
2. O cliente não envia `user` ao Sentry, nem pseudonimizado.
3. Replay de sessão **proibido** (lint de dependência e configuração).
4. `beforeSend` e `beforeBreadcrumb` removem query string e fragmento de toda URL e descartam qualquer campo com texto de interface.
5. No servidor: scrubbing do corpo de `/api/sync` e de cabeçalhos de autenticação.
6. **Teste (E5):** tocar em cada opção do check-in, abrir a tela de ajuda e uma História, forçar um erro e verificar que nenhum evento capturado contém o texto das opções, ids de bloco de fé ou a palavra "ajuda". Em E11, o mesmo teste toca nos três botões do Portão de segurança e abre o Mapa (RN-102, RN-91).

### 8.10 Onde há dado pessoal (base do ADR de LGPD)

| Lugar | Dado | Prazo | Apagado na exclusão? |
|---|---|---|---|
| Postgres (cinco schemas + autenticação) | Conta, perfil, consentimentos, tentativas, missões, XP, Turma, formatura. Inclui a conclusão do Dia 16 e o Status de `d16.carta` de quem tem Conta (RN-102); quem lê: a própria pessoa, pela exportação, e quem opera o banco, nos limites do ADR de LGPD | Enquanto a Conta existir | Sim, em até 24 h (RN-74) |
| Backups e restauração a um ponto no tempo do provedor de banco | Cópia do anterior | Prazo do provedor **[V]** | Expira sozinho |
| Logs da plataforma de deploy | IP, caminho, horário | 6 meses **[V jurídico]** (RN-75) | Não; expira |
| Sentry | Erros sem `user` e sem corpo | Prazo mínimo do plano **[V]** | Não; expira |
| Provedor de e-mail | Endereço de e-mail, código enviado | Prazo do provedor **[V]** | Pedido ao provedor, se a API permitir **[V]** |
| `identity.rate_limit_bucket` | Hash com sal de rota + `user_id` ou IP | 24 h | Sim |

---

## 9. Conteúdo do MVP: a fatia de 7 dias

### 9.1 Regras do Dia

1. **Núcleo** (≈ 5 min, versão de 3 min sempre disponível) + **Missão** + **no máximo um Bloco opcional** (m X3, acordo 11).
2. Uma Lição de `techne` ou `ethos` tem 3 a 5 Itens `knowledge`, + até 1 de Revisão espaçada, + no máximo 1 `discernment` (RN-25). O pack declara `short_slots` (2 Itens `knowledge`) para a versão de 3 minutos.
3. A Camada de fé aparece como Bloco opcional. Ela é sempre visível (F-05) e sempre pulável sem custo (RF-19). Uma História usa Texto recontado + Versículo-chave (F-09) e pertence à coleção "Gente que voltou" (F-14).
4. Os Dias da fatia são os **dias 1, 2, 3, 4, 6, 7 e 8** da grade de f. A interface usa essa mesma numeração, e não 1 a 7, para que nenhum Dia mude de número entre a fatia e o piloto. O Dia 5 aparece em Aprender como "Em breve" até o médico assinar; nada fica bloqueado, porque o Dia 5 ainda não existe.
5. Mudança em relação à grade de f, para cumprir m X3: a Prática de fé "Parar e ouvir" sai do Dia 1 (que já tem a História de Abraão) e vai para o Dia 6, que perde a citação de Fp 4:8. Motivo: um Bloco por Dia, e a fatia precisa exercitar o mecanismo de Prática de fé em pelo menos dois Dias (6 e 7). Fp 4:8 volta na trilha de emoções da fase 2.
6. "Outras vozes" ficam desligadas em toda a fatia (m X2). A abertura com Rm 12:1-2 entra no Contexto da História do Dia 1.
7. O Dia 7 é um **Dia de pausa** (`kind: rest`, RN-27): sem Lição, sem regime, sem XP de conclusão.
8. Cada Competência revisável (RN-29) precisa de Template ou de pelo menos 6 Itens autorais **[H]**. Nos Dias 2, 3, 4 e 6, o editor escreve 6 Itens autorais por Competência que deva entrar na Revisão, ou aceita que ela fique fora da Revisão **e sem Folha** na fatia (RN-29, E-13).
9. **Cabala na fatia.** O código do Mapa das Sefirot e da página "De onde vem a imagem da árvore" entra na fatia (RF-40), com conteúdo `draft` de exemplo. Nenhum Dia da fatia tem `sefirot_link`: os Blocos opcionais dos Dias 3 e 6 já estão ocupados, e trocar a História de Agar ou a Prática de fé tiraria mecanismos que a fatia testa. Quais Lições de `ethos` do piloto recebem `sefirot_link` é a pendência editorial E-19. Sem Revisor judeu (F-10), a flag `sefirot_map` fica desligada (RN-93).
10. **Perdão na fatia.** A Lição de perdão não entra na fatia (RN-101 regra 12). A fatia entrega a infraestrutura do Protocolo P com fixtures e os testes P1 a P14 (RN-103).

### 9.2 Grade da fatia

Legenda dos Revisores: **MAT** educador matemático; **FIN** finanças; **PSI** psicólogo com CRP; **EVG** revisor evangélico tradicional (`biblical_evangelical`); **JUD** revisor judeu, com Veto (`jewish`); **LS** linguagem simples. Pela F-13, não há revisor católico nem pentecostal no MVP. Na coluna Bloco opcional, "chave" é o Versículo-chave; onde está "a definir", o editor propõe e o EVG decide (E-20).

| Dia | Lição (Núcleo) | Eixos · Regime | Competências e Itens | Missão (main · Variante sem custo) | Bloco opcional | Flags | Revisores |
|---|---|---|---|---|---|---|---|
| **1** | **Contas de cabeça**: valor posicional, troco por completar, compensação | M · `techne` | Templates `valor_posicional` (q1), `troco_completar` (q2), `adicao_compensacao` (q3), `mult_decomposicao` (q4), `padrao_regra_dada` (q5). Os 5 são pré-teste (`assessment_role: pre`) | Calcular o troco antes do caixa na próxima compra · Calcular o troco de 3 preços de um folheto ou de uma lista em casa | **História: Abraão** (Gn 12:1-4; chave a definir). Contexto abre com Rm 12:1-2. Virada: sair sem ver o caminho inteiro; quem tem fé também tem medo. Ponte: dar o primeiro passo numa conta que você evita | — | MAT, EVG, LS |
| **2** | **Para onde vai meu dinheiro**: anotar gastos, categorias, raciocínio inverso | $ M · `techne` | Template `raciocinio_inverso` (q8, `pre`); 3 autorais `knowledge` de categorias de gasto (fixo × variável; necessidade × desejo); 1 `discernment` opcional para os casos "depende" | Anotar todos os gastos de um dia · Anotar só os gastos de hoje que você lembrar, sem sair de casa | **História: José** (Gn 41:33-36; chave a definir): guardar nos anos bons, mesmo R$ 1 | `promise_disclaimer` | FIN, MAT, EVG, LS |
| **3** | **Para que servem as emoções**: dar nome e intensidade (r, dias 1–2) | E · `ethos` | 4 autorais `knowledge`: associar emoção à função (medo → proteger; raiva → limite; tristeza → perda); distinguir irritado, frustrado e com raiva em exemplos fictícios; **mais** 1 `discernment` opcional (total: 4 `knowledge` + 1 `discernment`) | Perceber uma emoção hoje e só nomeá-la · (a mesma; já é sem custo e solitária) | **História: Agar** (Gn 16:7-13; chave: Gn 16:13, "Tu és Deus que me vê"): a mulher invisível é vista | `abuso_poder`; rodapé de `ethos`; check-in no início | PSI, EVG, LS |
| **4** | **Golpes de Pix e do falso parente** + lógica condicional ("se… então" não é "então… se") | $ D M · `techne` | Template `condicional_reciproca` (q9, `pre`); 3 autorais: reconhecer sinais de golpe (urgência, pedido de sigilo, número novo), o que fazer (desligar, ligar para o número antigo, nunca enviar código) | Combinar uma palavra-senha com a família · Escrever a sua regra: "Nunca faço Pix por mensagem sem ligar antes para o número que eu já tinha" e salvar no celular | **História: Amós** (Am 8:4-6; chave a definir): a balança enganosa; o leitor é o defendido, não o acusado | — | FIN, MAT, EVG, LS |
| **6** | **Pensamento não é fato**: fato, lembrança, medo ou suposição; ler uma mensagem com 3 perguntas (quem diz, qual a fonte, o que ganha) | E M D · `ethos` | 4 autorais `knowledge`: classificar frases; aplicar as 3 perguntas a mensagens fictícias; **mais** 1 `discernment` (total: 4 `knowledge` + 1 `discernment`) | Checar uma mensagem recebida com as 3 perguntas · (a mesma; sem custo e solitária) | **Prática de fé: Parar e ouvir** (Sl 46:10), 1 a 5 min, olhos abertos, com a versão reflexiva "Pare e note" ao lado | rodapé de `ethos` | PSI, EVG, LS |
| **7** | **Descanso possível** + revisão leve opcional da semana + **Círculo** ("o que é ser livre?") | — · Dia de pausa (`kind: rest`) | Só Itens de Revisão espaçada, se houver Competência devida; a pessoa pode pular sem efeito | Marcar um bloco de descanso do tamanho possível (pode incluir fechar o Evolum) · Conversar sobre a semana com alguém **ou** escrever 3 linhas sobre a semana no caderno | **Prática de fé: Descanso possível** (Dt 5:12-15; Mc 2:27), com a versão reflexiva ao lado | — | EVG, PSI (roteiro do Círculo), LS |
| **8** | **Porcentagem e desconto; preço por quilo** | M A $ · `techne` | Templates `preco_por_unidade` (q6, `pre`), `porcentagem_ancora` (q7, `pre`); 2 gerados de revisão de troco e decomposição | Comparar o preço por quilo de dois itens no mercado · Comparar dois itens num folheto ou na sua despensa | **História: Isaque** (Gn 26:17-22; chave a definir): cavar outro poço; mansidão não é passividade | — | MAT, FIN, EVG, LS |

**Círculo da Semana 1 (Dia 7).** O roteiro é da Semana da Turma (RF-31a), não de um Dia que todos fizeram. Numa Turma real, na semana do Círculo, uma pessoa pode estar no Dia 2 e outra no Dia 8. Por isso o roteiro não pressupõe que todos concluíram os Dias 1 a 7: as perguntas valem para quem fez um Dia ou nenhum. Roteiro de uma página: abertura (5 min, "como foi a semana?", sem obrigação de falar); pergunta "o que é ser livre?" (20 min); cada pessoa diz, se quiser, uma coisa que fez fora do app (10 min); encerramento com aviso de que o Círculo não é terapia e com os contatos da tela de ajuda. O roteiro inclui as regras do Facilitador (m L3): ninguém é obrigado a falar; não se pede relato de dívida, violência ou fé; crise vai para a tela de ajuda e para o serviço local; nada é anotado com nome. O roteiro não ensina Cabala nem fala de perdão (RN-94, RN-108). Revisão: PSI e, quando nomeado, assistente social.

**Templates da fatia: 9.** `valor_posicional`, `troco_completar`, `adicao_compensacao`, `mult_decomposicao`, `padrao_regra_dada`, `raciocinio_inverso`, `condicional_reciproca`, `preco_por_unidade`, `porcentagem_ancora`. Cada um segue o exemplo e os distratores de p §10 (enunciado, resposta, erros nomeados). O 10º (`parcelado_diferenca`, q10) entra no Dia 9 do piloto.

### 9.3 Quem revisa e o que bloqueia

| Papel | Dias da fatia | O que acontece sem a assinatura |
|---|---|---|
| Educador matemático (com experiência em EJA) | 1, 2, 4, 8 + os 9 Templates | O Dia não é publicado. Não há substituto: é a espinha |
| Finanças | 2, 4, 8 | O Dia não é publicado |
| Psicólogo com CRP | 3, 6, 7 (Círculo), textos do Cuidado, `flags.yaml` | **Pré-requisito da fatia** (m §1.3, item 4). Sem ele, Dias 3 e 6 não saem e o Cuidado não pode ir a pessoas reais |
| Revisor evangélico tradicional | Blocos opcionais de 1, 2, 3, 4, 6, 7, 8; texto de entrada (RF-01 CA5); página "Na Bíblia" (RF-40) | O Bloco opcional daquele Dia fica vazio; Núcleo e Missão saem normalmente. Sem o texto de entrada assinado, não há E19 |
| Revisor judeu (com Veto) | Nenhum Dia da fatia. Mapa das Sefirot, Blocos da tradição judaica, cabeçalho de fonte judaica, parte judaica do texto de entrada, lista de Nomes divinos | Flag `sefirot_map` desligada (RN-93). Sem a parte judaica do texto de entrada assinada, não há E19 (RF-01 CA5) |
| Linguagem simples | Todos | O Dia não é publicado |

Substitutos já previstos por f §4.3, se um Dia de `ethos` atrasar: "orçamento do mês", "leitura da conta de luz", "preço por unidade II". O engenheiro não escolhe substitutos; o editor escolhe e o CI exige as assinaturas do substituto.

### 9.4 Piloto de 21 dias (referência para o editorial)

O piloto segue a grade de f §4.2, com três ajustes deste documento: um Bloco opcional por Dia (m X3); Dia 16 trocado pela Lição de perdão (F-06, RF-41, §6.11); e a decisão sobre quantas Histórias entram no piloto (m X4 propõe reduzir de 13 para as 7 de hb + Jr 17, o que tiraria Amós e Isaque) fica como pendência editorial E-01 (§12.2). A fatia mantém Amós e Isaque porque serve para testar mecanismos, e trocá-los depois é só conteúdo. Observação para E-01: Amós é texto profético, não a história de alguém que voltou; ele cabe mal na coleção "Gente que voltou".

**Dia 16 do piloto (r §4.1).**

| Dia | Lição | Eixos · Regime | Missão | Bloco opcional | Flags | Revisores |
|---|---|---|---|---|---|---|
| 16 | **Perdão: o que é e o que não é**: distinções, processo interno, limite; pedir desculpas sem "mas" (substitui "Dar nome ao próprio erro") | E · `ethos`, Protocolo P | `d16.carta`: escrever, **sem enviar**, sobre uma mágoa pequena ("ainda não" vale) **ou** um pedido de desculpas sem "mas"; se a pessoa for perigosa, ou se há medida protetiva, só escrever | **História: José e os irmãos** (Gn 42:6-24; 44:18-34; 45:1-15); chave: **Ef 4:32**, com a cláusula "como Deus perdoou em Cristo" | `perdao_violencia`, `abuso_poder`, `content_warning` | PSI + EVG juntos (mesmo `block_hash`); JUD se houver leitura judaica; LS |

Pré-requisitos no currículo: Dia 5 (onde fica a ajuda), Dia 12 (limite e assertividade antes de perdão) e Dia 15 (medo e evitação). A História de Jacó sai do Dia 16; seu destino é parte de E-01.

---

## 10. Plano de implementação

Etapas pequenas e ordenadas. Cada etapa termina com CI verde e um PR revisado. O engenheiro não pula etapas. Onde uma etapa depende de pessoa (revisor, fundador), o código fica pronto e o conteúdo entra como `status: draft`, que o build de produção nunca publica (o preview mostra, com faixa, RF-37).

**Telas que a fase 0 deve mudar.** Nomes, onboarding, Árvore visual e textos de tela são os itens mais prováveis de mudar com a fase 0 (E-11). O engenheiro os implementa funcionais e acessíveis, mas não investe em acabamento visual antes da primeira rodada de protótipo. Eles levam o rótulo `fase0-instavel` no backlog.

### E0 · Documentos de base

- **Objetivo:** tirar do repositório as instruções que mandam construir o produto errado.
- **Entregáveis:** novo `AGENTS.md` (missão em 5 linhas, invariantes Nível 0 com o nome do teste de cada um, comandos, "o que não construir": §11, e a regra de nomes "coluna de ordem chama `position`", I33); `docs/product/prd.md` = este documento; `docs/foundation/manifesto.md` com as três camadas, a teoria de mudança de três vetores, a nova promessa, a identidade judaico-cristã (§2.1) e a regra fundamental "O sábio é aquele que aprende com todos" no texto de missão (I34); `docs/foundation/constitution.md` com os 9 itens originais + os 8 acréscimos de m §8; `docs/foundation/politica-de-fontes.md`; `docs/foundation/decisoes-do-fundador.md` (as decisões de 29/11/2026 de §12.1, para assinatura); `docs/foundation/declaracao-de-fe.md` (modelo de "declaração de fé mínima" pedido por D2 §11, item 6, para o fundador assinar, ligado a F-01 e F-13) **[D2]**; arquivos de origem movidos para `docs/history/` com o cabeçalho "Substituído por docs/product/prd.md em 29/11/2026".
- **Arquivos:** `AGENTS.md`, `docs/**`.
- **Testes:** nenhum de código. Revisão humana do texto.
- **Pronto quando:** nenhum documento ativo menciona carteira, loja, Seeds, níveis nomeados, dois apps ou Zustand obrigatório (revisão humana). Documentos podem nomear as Sefirot: o `AGENTS.md` contém I6. Onde "Sefirot" pode aparecer na interface é regra do lint RN-94 (E4), não de `grep` (R2-I7).

### E1 · Monorepo e CI

- **Objetivo:** esqueleto que compila, testa e publica.
- **Entregáveis:** Turborepo + pnpm; `apps/web` (Next.js, TS strict); `packages/{db,core,ui}`; ESLint; `dependency-cruiser` com as regras de §8.5; lint que proíbe SDKs de LLM, `Math.random` em `core`, replay de sessão do Sentry e dependências da lista "excluídos"; lint que proíbe `cookies()`/`headers()` e módulos de sessão em `(learn)` (§8.5, regra 7); Vitest e Playwright configurados; GitHub Actions com lint, typecheck, test, build; teste de arquitetura I33 (nomes exatos por fronteira de palavra, ver I33) e, no mesmo molde, o de RN-84 (nada de `sefir`, `sefirot` ou nome de nó no servidor); regras 8 e 9 de §8.5; integração do Neon com branch-pai `preview-base` (só seed); ADR de stack com o plano B do Serwist.
- **Arquivos:** raiz, `apps/web/`, `packages/*/`, `.github/workflows/ci.yml`, `docs/adr/stack.md`.
- **Testes:** um teste de exemplo em cada package; o teste I33, com casos que devem passar (`app_event`, `sequence`, `restore`, `position`) e casos que devem falhar (`product`, `order_item`, `wallet`, `sort_order`); o teste de RN-84 com casos que devem falhar (`sefirot_link`, `chesed_gevurah`); no deploy de preview, `identity.user` sem linhas fora do seed (RF-37 CA1, ativo a partir de E2).
- **Pronto quando:** `pnpm i && pnpm build && pnpm test` passa numa máquina limpa e no CI; preview da Vercel abre uma página "Evolum em construção".

### E2 · Banco, schemas e papéis

- **Objetivo:** cinco schemas e o ledger protegido pelo banco.
- **Entregáveis:** Drizzle com `pgSchema` para `identity`, `content`, `learning`, `economy`, `insights`; migrations das tabelas de §7.1 (inclusive `lesson_slot`, `mission` + `mission_version`, `graduation`, `rate_limit_bucket`, `cohort_weekly_snapshot`); `roles.sql` com `evolum_app` (sem UPDATE/DELETE em `ledger_entry`, `consent`) e `evolum_privacy` (DELETE para exclusão); Docker Compose com Postgres para dev e CI; seed determinístico de dev (também usado em `preview-base`); ADR de driver e transações; ADR do tipo de `user.id` do Better Auth (§7.1); `identity.profile.local_started_at` (RN-76); cascata de `cohort` (RN-78).
- **Arquivos:** `packages/db/schema/*.ts`, `packages/db/migrations/`, `packages/db/roles.sql`, `docker-compose.yml`.
- **Testes (Postgres real):** UPDATE e DELETE em `ledger_entry` com `evolum_app` falham; `xp_balance` negativo falha; `reward_grant` duplicado falha; `reward_rule` com `allowed_regimes` contendo `estudo_fe` falha (`CHECK`); `lesson_version` `rest` com regime falha; `daily_xp` acima de 50 falha; `answer.seed = 4294967295` grava e lê igual; segunda `mission_version` da mesma Missão importa sem erro; apagar o `user` de um Facilitador apaga a Turma, os vínculos, as presenças e os retratos (RN-78); `review.domain = 'jewish'` grava.
- **Pronto quando:** `pnpm db:migrate && pnpm db:test` passa no CI com Postgres em container.

### E3 · Motor de Itens

- **Objetivo:** gerar e corrigir Itens de matemática sem rede e de forma reproduzível.
- **Entregáveis:** `core/items`: `mulberry32`, `fnv1a32`, normalização BR (RN-31), interface `Template { code, version, level, generate(seed) → {prompt, answer, distractors[], explanations} , check(response, instance) → {correct, errorCode} }`; os 9 Templates da fatia; registro imutável `(code, version) → Template` e `content/templates/lock.json` (RN-34a); ADR "gabarito no pack e recorreção no servidor".
- **Arquivos:** `packages/core/items/**`.
- **Testes:** fast-check com 10.000 Sementes de geração por Template: resposta confere com implementação independente; distratores distintos entre si e da resposta; números dentro das restrições de nível (RN-33); determinismo (mesma Semente de geração, mesma instância); normalização ("R$ 6,50", "6,5", "6.50" iguais); Semente acima de 2^31; teste que falha se o hash do código de uma versão publicada mudar.
- **Pronto quando:** cobertura ≥ 90% em `core/items`; os 9 Templates reproduzem os exemplos de p §10 com Sementes de geração fixas.

### E4 · Conteúdo como código

- **Objetivo:** o CI decide o que pode ser publicado.
- **Entregáveis:** schemas Zod de `day` (com `kind`), `lesson` (com `short_slots`), `item` (com `item_type`), `mission` (código estável), `story`, `practice`, `close_day`, `circle`, `source`, `books`, `care/contacts`, `care/flags`, `template_meta`, `reviewers`, `topics`; regras de publicação RN-50 a RN-59, I12, I21, I22; regras de Cabala RN-80 a RN-83, RN-86 a RN-89 (com a exceção por bloco de RN-88), RN-93 e RN-94 (com o escopo exato de texto de interface, que substitui o `grep` de E0, R2-I7); lint do Protocolo P (RN-101, as 14 regras, e remoção do lint antigo que recusava `topic: perdao`); `forgiveness_enabled` e flag `sefirot_map` em `review-config.yaml`; domínios `biblical_evangelical` e `jewish` ligados, `biblical_catholic` e `biblical_pentecostal` desligados (RN-54); check `review-approvals` por domínio e por bloco, com Veto (RN-59, N4); `key_verse` obrigatório em História (RF-17 CA7); referência bíblica estruturada (RN-51); lint de termos por `content/lint/terms.yaml` sobre conteúdo e UI (RN-58a); validade da assinatura por `block_hash` (RN-59); cálculo de `reviewable` (RN-29) e marcação de Competência sem Folha; regra de validade de `contacts.yaml` (falha só se `content/` mudou; RF-23 CA2); job agendado que abre issue 30 dias antes do vencimento dos contatos; `scripts/content-check.ts`, `content-build.ts` (gera `apps/web/public/packs/{hash}.json` + `manifest.json`; com `--include-draft` só no preview), `content-import.ts` (idempotente por hash; grava `lesson_version.sensitive_topic`); conteúdo de exemplo do Dia 1 marcado `draft`.
- **Arquivos:** `packages/core/content/**`, `scripts/content-*.ts`, `content/**`.
- **Testes:** um arquivo de fixture inválido para **cada** regra (falta assinatura, assinatura com `block_hash` diferente do bloco, falta `promise_disclaimer`, Rm 12:2 sem 12:1, código de livro desconhecido, texto bíblico sem licença, Missão sem Variante sem custo, campo de texto livre não permitido, termo proibido em conteúdo e em string de UI, `topics` com `esforco` sem as quatro respostas de RN-55, Lição com 2 `discernment`, uma fixture para cada uma das 14 regras de RN-101, `sefirot_link` com `gevurah`, `keter` e `equivale_a`, `sefirot_link` em `techne` e em História, Lição com `sefirot_link` sem Bloco da tradição judaica, `chesed_gevurah` sem `mental_health`, Nome divino em string de UI, caractere hebraico em UI, "sua Sefirá", referência do NT em `content/jewish/**`, nome de nó em `content/circles/**`, `show_faith` em UI, História sem `key_verse`; "Sefirot" em texto JSX fora de `sefirot-map/` e `tree-origin/` recusado, e em `AGENTS.md`, `docs/adr/**` e na chave `sefirot_map` aceito (RN-94); "abrir" junto de nome de nó em `content/jewish/**` sem exceção recusado e com exceção assinada aceito, "pontos" sempre recusado (RN-88)); check `review-approvals`: PR aprovado só pelo EVG num Dia que exige PSI reprova; pedido de mudança do Revisor judeu num bloco `jewish` reprova mesmo com as demais aprovações; assinatura com `revoked_at` despublica o bloco; Revisor de F-19 com evidência em `content/approvals/` aprova; o hash do pack não depende de preferência; importar duas vezes não duplica; build de produção sem `draft` e build de preview com `draft` (RF-37 CA2); contatos vencidos falham com mudança em `content/` e só avisam sem ela.
- **Pronto quando:** `pnpm content:check` passa com o Dia 1 `draft` e falha com cada fixture inválida com mensagem em português; o check `review-approvals` roda em todo PR que toca `content/`.

### E5 · App shell, navegação e Cuidado

- **Objetivo:** o app instalável, com ajuda sempre disponível.
- **Pré-requisito:** as decisões de §8.6 (renderização) e §8.9 (Sentry) registradas em ADR (`docs/adr/renderizacao-do-aprendiz.md`, `docs/adr/observabilidade.md`).
- **Entregáveis:** tokens e componentes base em `packages/ui` (Botão, Opção, Barra de passos, Feedback, Card, Botão Ouvir, Barra inferior, Diálogo, Sobreposição sem histórico); as quatro abas como páginas estáticas (§8.6); tela de entrada (RF-01); tela de ajuda como sobreposição, com `section: violencia` (RF-23 CA6), "Sair agora", check-in (RF-23 a RF-25); rotas estáticas `/dia/1` a `/dia/21` com "Em breve" sem pack (RF-09 CA3, N8); `middleware.ts` com `matcher` que exclui `(learn)`, `/packs/*` e `/audio/*` (§8.6 item 7, N1); service worker com app shell e ajuda em pré-cache; Sentry configurado por §8.9.
- **Arquivos:** `packages/ui/**`, `apps/web/app/(public)/**`, `apps/web/app/(learn)/**` (esqueletos estáticos), `apps/web/lib/screens/**`, `apps/web/sw.ts`, `apps/web/sentry.*.config.ts`.
- **Testes:** E2E I10 (modo avião, sem Conta, sem pack: a ajuda abre); E2E check-in → ajuda; "Sair agora" + Voltar não volta à crise (RF-25 CA1); abrir a ajuda não muda a URL nem o tamanho do histórico; teste de §8.9 (nenhum evento do Sentry contém o texto do check-in); teste de build: nenhuma página de `(learn)` é dinâmica; `/dia/5` e `/dia/21` respondem 200 com "Em breve"; requisições a `(learn)`, `/packs/*` e `/audio/*` não executam o middleware; a ajuda com `section: violencia` mostra 190, 180 e 100 acima de 188 sem mudar a URL (P2); axe sem violações nas telas criadas.
- **Pronto quando:** os E2E passam no CI e o app instala como PWA num Android real.

### E6 · Player de Lição local (Visitante)

- **Objetivo:** fazer o Dia 1 inteiro sem conta e sem rede.
- **Entregáveis:** download e pré-cache de **todos** os packs publicados pelo manifesto (RF-30); declaração 18+ na entrada (RF-04); player (RF-10 a RF-14) com Itens gerados e autorais, "Não sei", feedback, "Tentar de novo" local, TTS, versão de 3 min (`short_slots`), retomada; registro só da primeira resposta por slot (RN-28); Dia de pausa com "Seguir" e store `days_done` (RN-27); `sync_queue` no IndexedDB; bancos `evolum-meta` e `evolum-profile-{id}` (§7.2); Perfis do aparelho (RF-06 sem cifragem); onboarding na ordem de RF-03; Revisão espaçada local (RN-21, RN-29) e Praticar (RN-29a) para Visitante, usando as funções puras de `core/*/domain` (§8.8); pedido de `navigator.storage.persist()` depois da primeira Lição e aviso na oferta "Guardar minha árvore" se negado (RF-30, N6); regra de sugestão da tela Hoje com a exceção de `content_warning` (RN-26, R2-I2); seletor de voz que só aceita `localService === true` (RF-10 CA2, R2-I4).
- **Arquivos:** `apps/web/app/(learn)/dia/[n]/page.tsx` (estático), `apps/web/lib/screens/lesson/**`, `apps/web/lib/local/**`.
- **Testes:** E2E RF-02 CA1 e CA2 (nenhum POST); declaração 18+ na entrada (RF-04 CA3); retomada no Item 3; cronômetro ausente (I27); Itens `discernment` fora da fila; "Tentar de novo" não altera a resposta gravada; versão de 3 min registra `variant: short`; Dia 7 conclui com "Seguir" e a tela Hoje passa a sugerir o Dia 8; Revisão de Competência revisável do Dia 3 funciona offline no Dia 8 (com a fixture de 6 Itens autorais); Competência não revisável não aparece em Praticar e não tem lugar de Folha (RN-29, N5); Praticar numa Competência não devida não muda `next_review_on`; `persist()` é pedido uma vez e o resultado fica só em `evolum-meta`; com fixture de Dia com `content_warning` pulado e Dia seguinte concluído, a tela Hoje sugere o Dia depois desse (RN-26); seletor de voz (unidade): só vozes locais são escolhidas; sem voz local e sem áudio humano, "Ouvir" fica indisponível com a frase de RF-10 CA2; nenhuma voz com `localService === false` é usada.
- **Pronto quando:** um Visitante conclui o Dia 1 em modo avião e vê "+10 XP guardado neste celular".

### E7 · Conta, idade e consentimento

- **Objetivo:** guardar a Árvore com segurança mínima.
- **Pré-requisito:** a decisão de §8.7 registrada em `docs/adr/perfis-e-sessao.md`; ADR do provedor de e-mail (§8.1).
- **Entregáveis:** Better Auth (Google, código de 6 dígitos por e-mail, link como alternativa); declaração 18+ no registro (RF-04); consentimento versionado com as finalidades de RN-77; tela "Guardar minha árvore" e pergunta "Juntar?" (RF-05); ligação Perfil ↔ Conta e logout na troca de Perfil (§8.7), com `pending_logout`, guarda `lib/api/authed.ts` e recusa da mesma Conta em segundo Perfil (§8.7 itens 7 a 9, N2), inclusive a guarda da área `facilitador/` (RF-32 CA8, R2-M4); validade de 10 min e 5 tentativas do código (RF-05 CA7, N11); `identity.profile` espelhando preferências por `PUT /api/me/profile` (RNF-06, N10); rate limit em Postgres (RNF-07); headers e CSP.
- **Arquivos:** `apps/web/app/api/auth/**`, `packages/core/identity/**`, `apps/web/lib/local/profiles.ts`.
- **Testes:** registro sem 18+ → 403; consentimento gravado com versão e finalidade; pessoa A não lê perfil de B; login sem CAPTCHA; testes de §8.7 (Perfil 2 nunca autenticado como Perfil 1; "Não juntar" não envia nada; Perfil já ligado recusa outra Conta; troca em modo avião e volta da rede sem resposta autenticada ao Perfil 2; mesma Conta recusada em segundo Perfil); 6ª tentativa de código recusada e código invalidado; rate limit devolve 429 na 31ª requisição do minuto.
- **Pronto quando:** criar Conta, sair, entrar de novo e ver o mesmo perfil; o código por e-mail funciona no PWA instalado num Android real com Gmail (RF-05 CA5); o login com Google volta ao PWA instalado (RF-05 CA8, N14).

### E8 · Aprendizagem no servidor

- **Objetivo:** receber a fila, recorrigir e atualizar Domínio e Revisão.
- **Entregáveis:** `POST /api/sync` (§8.4, com `path_code`, `profile_started_at` e 413 antes de tudo); `PUT /api/me/profile`; `GET /api/me/cohort`; `core/learning` (registrar tentativa, recorreção RN-23/RN-24, `competency_state`, `mission_log`, `learning_event` na mesma transação); conteúdo importado no deploy.
- **Arquivos:** `packages/core/learning/**`, `apps/web/app/api/sync/route.ts`.
- **Testes (Postgres real):** mesma tentativa enviada 50 vezes em paralelo → 1 `attempt`; Semente de geração adulterada → rejeitada; "correto" do cliente ignorado; `assessment_role` enviado pelo cliente é ignorado e derivado de `lesson_slot`; variante `short` sem todos os `short_slots` → Lição não concluída; Lição com slot `review` gera dois `learning_event`; fila de Visitante com 120 dias sincroniza inteira depois da Conta (RN-76, N3); "Juntar" com fila de 120 dias de um Perfil mais antigo que a Conta sincroniza inteira, e `local_started_at` desce para o início desse Perfil (R2-I3); segundo aparelho com Perfil mais antigo idem; `profile_started_at` maior que o gravado não muda `local_started_at`; com `local_started_at` nulo, evento antigo é aceito e `origin` registrado (R2-M5); evento anterior a `local_started_at` → `rejected: stale`; lote de 101 eventos → 413 sem nenhum item processado; slot 99 com `assessment_role = none` e fora da cobertura (N13); Praticar com Competência não devida não avança a agenda, e o servidor ignora o que o cliente disser (RN-29a); `path_code` desconhecido → `rejected`; preferências chegam por `PUT /api/me/profile` e nenhum outro campo (N10); Domínio só com acertos em 2 Dias do calendário; agenda de Revisão; rota de cada Dia publicado acessível (I1).
- **Pronto quando:** a fila do Visitante sincroniza depois da Conta e o servidor mostra o mesmo estado de Competências que o aparelho.

### E9 · Economia de XP

- **Objetivo:** XP correto, uma vez, com gates.
- **Entregáveis:** `reward_rule` inicial (RN-02, RN-03); `applyRewards` com gates (RN-05), teto (RN-04), idempotência (RN-08); reconciliação diária via Vercel Cron (RN-10); ADR "quatro regimes e gates".
- **Arquivos:** `packages/core/economy/**`, `apps/web/app/api/cron/reconcile/route.ts`.
- **Testes:** **Nível 0 I3, I7, I16 e RN-05**: nenhuma regra aceita `discernment`, `contemplative_practice`, `estudo_fe`, `pratica_fe`, `confessional`, `mission`; toda regra tem valor fixo; 50 grants paralelos do mesmo grant → 1 lançamento; **duas sincronizações paralelas da mesma pessoa, no mesmo dia, com grants diferentes, partindo de `daily_xp = 40` → só um lançamento de 10** (RN-04); teto de 50 XP; nova versão de conteúdo do mesmo Dia não gera XP de novo (RN-02); reconciliação detecta divergência forçada; teste de propriedade de §8.8 (aparelho e servidor chegam ao mesmo estado).
- **Pronto quando:** recarregar a página mostra o XP certo depois de offline, retry e duas abas.

### E10 · Missões e Árvore

- **Objetivo:** a ação fora da tela aparece como Raiz.
- **Entregáveis:** UI da Missão (RF-15); `core/economy/domain/tree.ts` (RN-12 a RN-18); `GET /api/me/tree`; tela Minha Árvore com lista acessível e Jardim sempre presente (RF-16); ilustrações SVG (Água, Raízes, 6 Galhos, Folhas, Jardim); página "De onde vem a imagem da árvore" e componente `sefirot-map` com lista acessível, atrás da flag (RF-40, RN-90, RN-93).
- **Arquivos:** `packages/core/economy/domain/tree.ts`, `apps/web/app/(learn)/arvore/**`, `packages/ui/tree/**`.
- **Testes:** **I5**: teste de propriedade de não regressão com 1.000 sequências aleatórias de eventos (inclusive `fiz` → `nao_deu`, nova `mission_version` da mesma Missão, e zero eventos → Água presente); **RN-85**: remover `sefirot_link` de todos os packs não muda `tree_state`; **RN-90**: Mapa com DOM idêntico para 0 e 21 Dias concluídos; **RN-93**: com a flag desligada, a página mostra só "Na Bíblia"; **RF-40 CA5**: flag desligada e só EVG assinado → página com "Na Bíblia"; nenhum bloco assinado → o link não aparece na Árvore (R2-I5); Missão não gera XP; payload de Missão sem texto; TalkBack lê a lista na ordem.
- **Pronto quando:** marcar "Tentei" no Dia 1 faz uma Raiz aparecer, e nada a remove.

### E11 · Camada de fé local

- **Objetivo:** oferecer a Escritura sem que o servidor saiba.
- **Entregáveis:** player de História (RF-17) com Texto recontado, Versículo-chave "(adaptado)", Compreensão local e o nome da coleção "Gente que voltou"; Prática de fé (RF-18); botão "Pular" em todo bloco de fé, sem interruptor de ocultar (RF-19, F-05); blocos de `sensitive_flags`, `promise_disclaimer`, rodapé, tela "O que perdão não é" e cabeçalho de fonte judaica (RF-20); Bloco da tradição judaica (RN-82); download de áudio por grupo completo do Dia, sem cookie (§8.6 item 6, N1); telas do Protocolo P com fixtures (RF-41, RN-100, RN-106), com o Portão no lugar do check-in (R2-M1) e o botão [Ler "o que perdão não é"] na ajuda aberta pelo Portão (RF-23 CA7, R2-M2); fixture do substituto de `techne` do Dia 16 para P13 (R2-M9); `faith_seen` e Jardim.
- **Arquivos:** `apps/web/lib/screens/story/**`, `apps/web/lib/screens/practice/**`, `apps/web/lib/screens/forgiveness/**`, `apps/web/lib/audio/**`, `packages/ui/blocks/**` (estados de tela, sem rota própria, §8.6).
- **Testes:** **I11**: E2E com Playwright interceptando toda requisição durante os Dias 1 a 8, o Mapa e a fixture da Lição de perdão (abrindo e pulando cada Bloco opcional; com e sem sessão) e falhando se **corpo, URL, query ou cabeçalho** contiver item da lista de ids sensíveis de §8.6 (que exclui `lesson_day`, `lesson_hash`, `item_ref`, `competency_code` e `mission_code` do Núcleo, R2-I1), ou se uma URL de áudio de bloco sensível for pedida fora do grupo do Dia ou com cookie; a fixture do Dia 16 não faz nenhum pedido de áudio; em conteúdo com `topic: perdao` o check-in não aparece; a ajuda aberta pelo Portão mostra [Ler "o que perdão não é"] e, aberta de outro lugar, não mostra; abrir uma História não muda a URL; "Ler na sua Bíblia" não faz requisição; **I23**: Agar mostra 180 e 100 antes do Contexto; cabeçalho de fonte judaica gerado (RN-92); **RN-91**: abrir o Mapa não grava nada, nem em `faith_seen`; **RF-19**: não existe interruptor de ocultar fé; XP, Constância e Árvore iguais abrindo ou pulando o Bloco; Prática de fé não grava nada; **P1 a P14** (RN-103) com a fixture do Dia 16.
- **Pronto quando:** os testes passam e uma pessoa que pula todos os Blocos opcionais conclui a fatia com o mesmo XP e a mesma Árvore, salvo o Jardim, de quem abre todos.

### E12 · Espaço pessoal

- **Objetivo:** reflexão sem exposição.
- **Entregáveis:** Fechar o dia (RF-21); caderno; carta não enviada com padrão "não salvar" (RN-106); exportação local e "Apagar tudo" (RF-22); PIN; **spike de cifragem** (RN-71) com medição no aparelho de referência e ADR com o resultado e com o modelo de ameaça de RN-71.
- **Arquivos:** `apps/web/lib/local/personal*.ts`, `apps/web/app/(learn)/eu/espaco/**`.
- **Testes:** nenhuma requisição ao salvar ou exportar; troca de Perfil não vaza dados; lint de §8.5 item 4.
- **Pronto quando:** o ADR de cifragem registra a decisão (implementar no piloto ou manter só o aviso do RF-06 CA2).

### E13 · Constância, retorno e Modo calmo

- **Objetivo:** ritmo sem cobrança.
- **Entregáveis:** meta semanal, descanso e hora preferida (RF-26); saudação de retorno (RF-27); Modo calmo (RF-28); preferências de acesso (RF-29).
- **Testes:** **I4**: E2E dos 30 dias **[D2]** com relógio simulado; descanso conta como praticado; zera na segunda; **I28**: Dia 1 em Modo calmo sem "XP"; **P1** com relógio simulado: "Pular sem perda" na fixture do Dia 16 não muda a Constância da semana (RN-103, R2-M6).
- **Pronto quando:** os E2E passam.

### E14 · Turma e Facilitador

- **Objetivo:** apoiar o encontro, que é o centro do piloto (g §3.4).
- **Entregáveis:** entrar e sair de Turma (RF-31) com consentimento `participacao_turma`; mensagem "Sua turma foi encerrada." (RN-78, N12); Semana da Turma (RF-31a); papel `facilitator` por CLI; área do Facilitador com criação de Turma, código, Semana da Turma, roteiro imprimível da Semana 1, contagem de presença e painel (RF-32); cron semanal que grava `insights.cohort_weekly_snapshot` com faixas, supressão de RN-70 (inclusive 0 e complemento 0), sem Dias `rest` (N7) e sem Dias com `sensitive_topic` (RF-32 CA7, R2-I6); frase fixa para Turmas de 5 a 9 (R2-M7); `revoked_at` em `participacao_turma` ao sair da Turma e na exclusão do Facilitador (RN-78, R2-M8); guarda da página `facilitador/` (RF-32 CA8); flag `COHORT_CODE_REQUIRED`.
- **Arquivos:** `apps/web/app/facilitador/**`, `apps/web/app/api/cohort/**`, `apps/web/app/api/cron/cohort-snapshot/route.ts`, `packages/core/insights/domain/k-anon.ts`, `scripts/cli.ts`, `content/circles/semana-1.yaml`.
- **Testes:** turma com 4 membros não mostra números; célula com valor 0 a 4 suprimida; célula com complemento 0 a 4 suprimida (ex.: 5 de 6 concluíram → "—"; 10 de 10 concluíram → "—"); números em faixas a partir de "5 a 9", sem "menos de 5"; o Dia 7 não aparece no painel; com o seed do Dia 16, o painel não tem linha do Dia 16 nem de `d16.carta`; Turma de 7 membros mostra a frase "Com menos de 10 pessoas..."; membro de Turma de Facilitador excluído vê "Sua turma foi encerrada." e o seu `participacao_turma` tem `revoked_at`; sair da Turma grava `revoked_at`; Perfil 2 depois de troca sem rede não vê dados do Facilitador do Perfil 1; o painel não muda entre dois snapshots; resposta da API do painel não contém `user_id`, nome ou e-mail; não Facilitador recebe 403; teste de propriedade de RN-70.
- **Pronto quando:** um Facilitador de teste cria Turma, 10 contas entram, e o painel mostra as faixas corretas no snapshot seguinte.

### E15 · Métricas, observabilidade e contador de ajuda

- **Objetivo:** medir o que importa sem invadir.
- **Entregáveis:** views de `insights` (RF-38) e `docs/product/metricas.md` com a definição SQL de cada métrica; `insights.app_event` sem `user_id` e sem `cohort_id`; `POST /api/care/shown` (RF-39); scrubbing do servidor no Sentry (o cliente já foi configurado em E5); logs JSON; alertas de gasto.
- **Testes:** views não referenciam tabelas de fé (não existem no servidor) nem tempo de tela; `care/shown` sem cookie; Sentry não recebe corpo de `/api/sync`; `app_event` rejeita `payload` com chave `user_id` ou `cohort_id`; com o seed do Dia 16, `mission_rates` não tem linha de `d16.carta` e `lessons_by_day` tem o Dia 16 (RF-38 CA4, R2-I6); cada métrica de `metricas.md` roda sobre o seed e devolve o valor esperado.
- **Pronto quando:** uma consulta `select * from insights.weekly_practitioners` devolve números corretos sobre dados de seed.

### E16 · Privacidade da Conta

- **Objetivo:** cumprir LGPD na prática.
- **Entregáveis:** termos e política em linguagem simples (texto revisado por jurídico **[V]**), com o texto sobre backups e logs de RF-33 CA2; exportar (RF-33 CA1); excluir com `evolum_privacy` (RN-74); ADR de LGPD com fornecedores, regiões e a tabela de §8.10 com prazos conferidos; o ADR registra que, com Conta, a conclusão do Dia 16 e o Status de `d16.carta` ficam no servidor, quem pode lê-los e que nenhum outro dado do perdão sai do aparelho (RN-102, R2-I1).
- **Testes:** exportação completa; depois da exclusão, nenhuma linha com o `user_id` em nenhum dos cinco schemas nem nas tabelas de autenticação; sessão encerrada; linhas de rate limit da pessoa apagadas; exclusão de Facilitador apaga suas Turmas (RF-33 CA4).
- **Pronto quando:** o teste de exclusão passa contra Postgres real.

### E17 · Desempenho e aparelho real

- **Objetivo:** funcionar no celular do público.
- **Entregáveis:** orçamento de bundle no CI (RNF-01); Lighthouse com throttling 3G no CI para entrada e Dia 1; modo economia de dados; relatório de teste manual em 3 aparelhos de entrada com TalkBack, incluindo o Mapa (RN-95) e o resultado de `navigator.storage.persist()` com o PWA instalado e não instalado (RF-30 CA5, N6); vozes disponíveis e valor de `localService` em cada aparelho, e se "Ouvir" funciona só com voz local (RF-10 CA2, E-05, R2-I4).
- **Testes:** CI falha acima do orçamento.
- **Pronto quando:** o relatório de aparelhos está em `docs/architecture/device-report.md` e as metas passam ou têm ADR de exceção.

### E18 · Conteúdo da fatia

- **Objetivo:** os 7 Dias com assinaturas reais.
- **Entregáveis:** `content/days/{01,02,03,04,06,07,08}.yaml` com Lições, Itens, Missões e Blocos opcionais de §9.2; Templates com assinatura MAT; `contacts.yaml` (com 180, 100, 188 e 190), `flags.yaml` e `forgiveness.yaml` com assinatura PSI; Histórias em Texto recontado + Versículo-chave, assinadas por EVG (F-09); texto de entrada assinado por EVG e JUD (RF-01 CA5); Mapa e cabeçalho de fonte judaica assinados por JUD, se houver Revisor judeu (senão, flag desligada); áudio humano do Núcleo quando houver orçamento.
- **Dependências humanas:** os Revisores de §9.3 (MAT, FIN, PSI, EVG, JUD e LS), nomeados em F-10.
- **Testes:** `content:check` verde sem nenhum `draft` nos Dias da fatia; todas as assinaturas com `block_hash` atual e aprovação válida (RN-59).
- **Pronto quando:** cada Dia publicado tem todas as assinaturas exigidas e foi lido no preview pelo Revisor no celular.

### E19 · Prontidão para uso real

- **Objetivo:** entregar a fatia a um primeiro grupo mediado.
- **Entregáveis:** deploy de produção na Vercel (Pro) com Neon de produção; checklist de E0 a E18; checklist Nível 1 revisado; termo de parceria assinado com o primeiro parceiro (§12.1, F-08); respostas do jurídico a E-09, E-17 e E-22 aplicadas; texto de entrada com as assinaturas EVG e JUD (RF-01 CA5); teste manual de login Google e de código por e-mail no PWA instalado (RF-05 CA5 e CA8); código de conduta do Facilitador com as cláusulas "Sefirot só a partir do roteiro revisado" e "perdão não é tema de Círculo" (F-08, RN-94, RN-108); data do primeiro uso real cumprida.
- **Pronto quando:** um Facilitador real conduz o Círculo da Semana 1 com uma Turma real, e nenhum invariante Nível 0 está vermelho.

**Ordem e paralelismo.** E0 → E1 → E2 → E3 e E4 em paralelo → E5 → E6 → E7 → E8 → E9 → E10 → E11 → E12, E13 e E14 em paralelo → E15 → E16 → E17 → E18 → E19. E18 começa como trabalho editorial logo depois de E4, porque depende de pessoas, não de código.

**Estimativa e cortes.** Estimativa grosseira para um engenheiro experiente, só código: E0 a E17 em 10 a 16 semanas **[H, do parecer o]**, mais 1 a 2 semanas pela Revisão 2 (Mapa, Protocolo P, check `review-approvals`) **[H]**. O caminho crítico real é E18 (revisores e licença). Se a data do primeiro uso real (F-12) não couber, corta-se nesta ordem: (1) cifragem com PIN de E12 (já é P); (2) Lighthouse no CI de E17 (fica o orçamento de bundle); (3) views de E15 além de `weekly_practitioners` e `lessons_by_day`; (4) roteiro em áudio de E14. Nenhum invariante Nível 0 entra na lista de cortes.

---

## 11. Fora de escopo do MVP

O engenheiro **não** constrói nada desta lista, mesmo que pareça fácil. Se precisar, abre ADR e pergunta.

1. Moeda (Seeds ou qualquer nome), carteira, loja, produtos, pedidos, "oportunidades" compráveis, certificados de ato moral (m C-b, X7).
2. Níveis nomeados, conquistas por tempo de uso, ranking, ligas, streak.
3. `apps/admin`, RBAC editorial, edição de conteúdo pela web.
4. Qualquer IA generativa: mentor, geração de Itens, geração ou busca de versículos, resumo, tradução.
5. Unidade completa de perdão: ofensas graves, autoperdão, luto, Mt 18:21-22 e Mt 6:14-15 (fase 2, com revisão conjunta). No MVP entra só a Lição de perdão do Dia 16, com o Protocolo P (F-06).
6. Trilha bíblica com XP (fase 2, com consentimento e análise LGPD; e só se a fase 0 mostrar que o usuário distingue "pontos pela compreensão" de "pontos pela fé", m §6).
7. "Outras vozes" judaicas na fatia; trilha judaica; `concept` e `concept_relation`. Cabala fora, **exceto** o Mapa das Sefirot e os Blocos da tradição judaica de §6.10 (F-03). Continuam fora: Sefirot no progresso ou na Árvore, práticas meditativas sobre as Sefirot, os 22 caminhos, gematria, Nomes divinos na interface, Nefesh/Ruach/Neshamah como corpo, mente e espírito, "desafio" do Ômer.
8. Escalas clínicas, check-in com escala numérica, detecção de risco em texto livre.
9. Diário no servidor; qualquer texto livre no servidor.
10. Notificações push (fase 1 só se a fase 0 pedir), SMS, WhatsApp API, login por telefone.
11. Comunidade digital, chat, fórum, comentários, Floresta, benefícios reais.
12. Menores de 18 anos.
13. Internacionalização (`next-intl`), app nativo, TWA, contador de passos, câmera, geolocalização.
14. Trilhas de corpo e comida completas (Dias 5, 10, 11, 13 e 19 entram no piloto só com médico, CREF e nutricionista assinando).
15. Elo por competência; teste adaptativo de diagnóstico além do pré-teste do Dia 1.
16. Plano de 90 dias e cálculo mental avançado (Soroban, Trachtenberg) como conteúdo.
17. Analytics de terceiros, pixels, SDKs de publicidade.
18. Ocultar a Camada de fé (F-05: sempre visível).
19. Botão de compartilhar conteúdo (um print do versículo sem a tela "O que perdão não é" pode circular fora de contexto, RN-107).

---

## 12. Pendências e decisões do fundador

### 12.1 Decisões do fundador [F]

Respostas do fundador de 29/11/2026 (`decisoes-fundador.md`). **São definitivas** e não se reabrem nesta especificação. Onde o fundador divergiu do conselho, a coluna "Salvaguardas" diz como a decisão se implementa com integridade. As quatro decisões abertas têm padrão de implementação que custa pouco a reverter.

**Regra fundamental:** "O sábio é aquele que aprende com todos" (§2.1, I34).

| # | Tema | Situação | Decisão | Divergiu do conselho? | Onde está na especificação · salvaguardas |
|---|---|---|---|---|---|
| **F-01** | Identidade | **Decidida** | Cristão declarado, aberto a todos (hospitalidade radical); raiz judaico-cristã (ver F-03) | Não | §2.1; RF-01 e CA5 (texto assinado por EVG e JUD) |
| **F-02** | Fontes | **Decidida** | Bíblia como norma; tradição judaica como raiz; budismo, confucionismo e outras religiões fora | Não | RN-57; enum `tradition`; I34 (aprender com todos não é adorar com todos) |
| **F-03** | Cabala | **Decidida** | Manter. O app é judaico-cristão | **Sim** | §6.10 (RN-80 a RN-95), RF-40, I6 em Nível 0, §1, §11 item 7. Salvaguardas d1: Mapa estático e igual para todos; só pares e nós da coluna do meio; sem pontuação por Sefirá; sem Nome divino; sem `equivale_a`; tabela corrigida com Da'at; Veto `jewish`; sem Revisor judeu, flag desligada |
| **F-04 / F-07** | Moeda e gamificação | **Decidida** | Piloto sem moeda, sem streak e sem níveis; moeda reavaliada com dados depois do piloto | Não | I33, RN-01, §11 itens 1 e 2 |
| **F-05** | Fé na tela | **Decidida** | Visível sempre, sem opção de ocultar | **Sim** | RF-19 reescrito; §1 Camada de fé; RF-08; RF-16; RN-16; §7.2 sem `show_faith`; §11 item 18. Salvaguardas: cada bloco de fé tem "Pular" sem custo; fé não é condição de acesso, não gera XP e não é registrada no servidor (I7, I11); risco em §12.3 item 6 |
| **F-06** | Perdão | **Decidida** | Entra no MVP, com protocolo | **Sim** | I22 reescrito; RF-41; §6.11 (RN-100 a RN-108); RN-37; RN-52; §9.4 Dia 16. Salvaguardas r: Protocolo P; 180, 188, 100 e 190 na Lição; psicólogo com CRP assina antes de publicar; interruptor e suspensão em 48 h |
| **F-08** | Termo de parceria e código de conduta do Facilitador | **Segue o conselho** até nova ordem | Nenhuma ajuda condicionada à fé, presença ou desempenho; nenhum uso do painel para fins religiosos ou comerciais; dever de encaminhar crises; canal de denúncia independente; cláusulas novas: Sefirot só a partir do roteiro revisado; perdão não é tema de Círculo | — | Roteiro do Círculo (§9.2); RN-94; RN-108; bloqueia **E19** |
| **F-09** | Texto bíblico | **Decidida** | Recontar + Versículo-chave com referência; sem licença no piloto | Não | RN-53; RF-17 CA7; §1 Texto recontado e Versículo-chave; N15 |
| **F-10** | Nomes dos Revisores: evangélico, judeu, psicólogo com CRP, saúde, educação (e MAT, FIN, LS) | **Aberta** | — | — | Padrão: conteúdo fica `draft`; sem Revisor judeu, flag `sefirot_map` desligada; sem psicólogo com CRP, Dias 3 e 6, Cuidado e Dia 16 não saem. Bloqueia **E18** |
| **F-11** | Repositório e licença do currículo | **Segue o conselho** até nova ordem | Repositório privado; licença aberta do currículo a decidir | — | §8.1; cabeçalho de licença `TBD` nos arquivos de `content/` |
| **F-12** | Orçamento mínimo da fatia e data do primeiro uso real | **Aberta** | — | — | Padrão: ordem de cortes de §10. Estimativa de código **[H]**: 10 a 16 semanas, mais 1 a 2 pela Revisão 2 |
| **F-13** | Revisão teológica | **Decidida** | Comitê: evangélico tradicional e judeu (com Veto sobre conteúdo judaico, incluindo a Cabala) | Parcial: católico e pentecostal desligados | RN-54; RN-59; §7.1 `review.domain`; §9.2 e §9.3 (EVG, JUD). O credo de base fica na declaração de fé mínima de E0 **[D2]**. Risco do público católico em §12.3 item 7 |
| **F-14** | Nome da coleção de Histórias | **Decidida** | "Gente que voltou" | Não | Glossário (História); RF-17; §9.1 item 3. O nome do produto continua em `APP_NAME` até registro (INPI e domínio) |
| **F-15** | Go/no-go e pivô do piloto | **Segue o conselho** até nova ordem | Fixados antes do piloto: 5 Missões distintas Fiz/Tentei para "formatura com ação relatada"; Visitantes não contados, viés declarado | — | RF-38; views com N = 5 |
| **F-16** | Estrutura jurídica e política de financiamento | **Aberta** | — | — | Padrão: nada a construir; I18 vale. Bloqueia captação |
| **F-17** | Cofundador ou responsável por conteúdo e comunidade | **Aberta** | — | — | Padrão: nada a construir. Risco de capacidade em §12.3 item 1 |
| **F-18** | Decisões pós-piloto | **Segue o conselho** até nova ordem | Depois do piloto, com dados: moeda; XP no estudo bíblico; núcleo laico para parceiros públicos; trilha judaica e consulta rabínica; Ubuntu | — | §11 itens 1 e 6 |
| **F-19** | Aprovação dos Revisores | **Segue o conselho** até nova ordem | Revisores aprovam pelo GitHub; formulário só se algum recusar | — | RN-59 (check `review-approvals` e evidência em `content/approvals/`) |

### 12.2 Pendências editoriais e de verificação (não são do fundador)

| # | Pendência | Responsável | Prazo |
|---|---|---|---|
| E-01 | Quantas Histórias entram no piloto de 21 dias (m X4: 7 de hb + Jr 17 × 13 de f); destino da História de Jacó, que saiu do Dia 16; coerência de cada História com o nome "Gente que voltou" (Amós cabe mal); **substituto de `techne` do Dia 16** (nome do Dia e Revisores), exigido por RF-41 CA3, RN-104, RN-105 e P13; na fatia ele existe só como fixture (R2-M9) | Editor + EVG (+ MAT e FIN para o substituto) | Antes de escrever os Dias 9 a 21 |
| E-02 | Revalidar números, horários e canais de 188, 192, 190, 180 e 100 (inclusive os usados no bloco de `perdao_violencia`) | PSI + editor | Antes de E18 e a cada 180 dias |
| E-03 | Conferir o texto sobre Rm 12:2 (m C-d) e numeração de Avot (m C-e) | EVG (Rm 12:2); JUD (Avot) | Antes de publicar o Dia 1 |
| E-04 | Planilha única com todas as marcas [V] dos pareceres | Editor | Fase 0 |
| E-05 | Teste de TTS pt-BR em 3 aparelhos, inclusive se há voz com `localService === true` (RF-10 CA2) **[V]** | Engenharia + fase 0 | E17 |
| E-06 | Viabilidade da cifragem com PIN em aparelho de entrada (m L5) | Engenharia | E12 |
| E-07 | Better Auth em schema não padrão, tipo de `user.id` e plugin de OTP por e-mail; driver Neon com transação; Serwist com a versão do Next e o empacotador padrão (plano B em §8.1); regiões `gru1` e `sa-east-1`; limite de corpo e tempo das funções (RNF-17) | Engenharia | E1–E2 (ADR) |
| E-08 | Termos da Vercel para projeto sem fins pessoais (Hobby × Pro) e preços atuais | Engenharia | E19 |
| E-09 | Jurídico: LGPD (fé e emoção locais; transferência internacional; provedor de e-mail como operador), Marco Civil (guarda de logs), Lei 15.211/2025 (inclusive: a declaração 18+ na entrada basta para o Visitante? RF-04 CA4), CFP 11/2018, finalidades de consentimento (RN-77) | Jurídico | E7 (idade e consentimento) e E16 |
| E-10 | Comitê de ética em pesquisa para o piloto avaliativo (Res. CNS 466/2012 e 510/2016 **[V]**) | Fundador + universidade parceira | Antes da fase 2 |
| E-11 | Roteiro da fase 0: 15 a 30 entrevistas, 2 rodadas de protótipo, com as perguntas "isso parece igreja? parece golpe?", "a prática te deixou mais em paz ou mais cobrado?", "o que faz a sua árvore crescer?", e com pessoas sem religião e de religiões de matriz africana na amostra. A fase 0 tem poder formal de derrubar decisões deste documento (m acordo 27) | Produto | Em paralelo a E1–E10 |
| E-12 | Ilustrações e nomes que reflitam um público majoritariamente preto e pardo; personagens bíblicos sem embranquecimento (m B2) **[H]** | Design | Antes de E10 |
| E-13 | Banco de Itens autorais: escrever 6 Itens por Competência revisável nos Dias 2, 3, 4 e 6, ou aceitar que essas Competências fiquem fora da Revisão e sem Folha na fatia (RN-29) | Editor + PSI/FIN | Antes de E18 |
| E-14 | Provedor de e-mail transacional: escolha, domínio com SPF/DKIM, região, preço, DPA | Engenharia + fundador (custo, F-12) | E7 (ADR) |
| E-15 | Semana da Turma (RF-31a): validar com Facilitadores se a sugestão "esta semana: Dias 1 a 7" ajuda ou pressiona | Produto (fase 0) | Antes de E19 |
| E-16 | Viabilidade de impedir que a miniatura de "apps recentes" do Android mostre a tela de crise (RF-25 CA3) | Engenharia | E5 |
| E-17 | Valor de k e granularidade do painel (k = 5 com supressão por complemento e faixas; k = 10 para contagens por Dia?); frase para Turmas de 5 a 9 (RF-32 CA1) | PSI + jurídico | Antes de E19 |
| E-24 | Confirmar com PSI os padrões da Revisão 2.1 sobre o Dia 16, já implementados: (a) a tela Hoje não volta a sugerir um Dia com `content_warning` depois que um Dia posterior foi concluído (RN-26); (b) o painel do Facilitador não mostra nenhuma linha do Dia 16, nem conclusão nem Missão (RF-32 CA7); (c) o Dia 16 não tem áudio humano no MVP (RN-101 regra 14). Mudar qualquer um é configuração ou conteúdo, não arquitetura | PSI | Antes do Dia 16 do piloto |
| E-18 | Prazos de retenção de backups, Sentry e provedor de e-mail (§8.10) | Engenharia + jurídico | E16 |
| E-19 | Quais Lições de `ethos` do piloto recebem `sefirot_link` e com qual nó; texto curto de "por quê" ("a Bíblia é a norma; a Cabala entra como raiz judaica, não como norma"), assinado por EVG e JUD (d1 §6 item 8) | Editor + JUD + EVG | Antes de escrever os Dias 9 a 21 |
| E-20 | Versículo-chave de cada História da fatia e do piloto (§9.2: "a definir") e redação própria "(adaptado)" | Editor + EVG | Antes de E18 |
| E-21 | Fase 0: (a) leitura esotérica do Mapa pelo público evangélico ("o que você entende quando vê esta tela?"); (b) teste da Lição de perdão com 5 a 8 adultos e um profissional que atende violência (RN-104); (c) reação de pessoas sem religião e de outras religiões à fé sempre visível | Produto + PSI | Antes do piloto |
| E-22 | Jurídico: redação sobre medida protetiva na Missão de perdão (RN-37); citação de versículo literal sem licença, caso o editorial queira (RN-53); licença que permita pack público, se houver (N15) | Jurídico | Antes do Dia 16 do piloto |
| E-23 | Escopo do que se pode ensinar a não judeus sobre Cabala nesse formato (d1 §5), antes de qualquer texto do Mapa | JUD | Antes de escrever o Mapa |

### 12.3 Riscos que este documento não resolve

1. **Capacidade de execução.** O plano tem 20 etapas e 6 papéis de Revisor a nomear (MAT, FIN, PSI, EVG, JUD, LS). Estimativa de código: 10 a 16 semanas para uma pessoa experiente, mais 1 a 2 pela Revisão 2 **[H]**. Sem F-10, F-12 e F-17, a fatia não chega a pessoas reais, por melhor que seja o código.
2. **Validade do conselho.** Este documento organiza hipóteses de mais de 20 pareceres escritos por agentes de IA, sem nenhuma pessoa do público ouvida (g §1). A fase 0 pode derrubar qualquer decisão aqui, e deve ter esse poder.
3. **Retenção baixa.** Sem mecânicas compulsivas, a retenção do "modo sozinho" tende a ser baixa **[H]**. A resposta do desenho é o Círculo, não a gamificação.
4. **Anonimato do painel.** A supressão por célula (inclusive 0 e complemento 0), as faixas e o retrato semanal reduzem o risco de reidentificação, mas não o eliminam numa Turma em que todos se conhecem. O teste de propriedade cobre casos gerados; não é prova (E-17).
5. **Cabala (F-03).** (a) Parte do público evangélico pode ler "Cabala" como ocultismo **[H]**; mitigação: nome em português, lugar secundário, framing "tradição judaica", teste na fase 0 (E-21). (b) Parte do público judeu pode ler apropriação, herdeira da "Cabala cristã" do Renascimento; o Veto reduz o risco, não o zera. (c) Pode não haver Revisor judeu disposto a assinar Cabala para público não judeu e iniciante; nesse caso o Mapa não sai e a decisão fica sem efeito prático. O fundador deve saber disso desde já (F-10). (d) Deriva futura (moeda, temas, avatares, Mentor IA) é o caminho mais provável para as Sefirot virarem medida; RN-84, RN-88 e RN-94 continuam valendo depois do MVP, e exceção exige ADR e Veto. (e) A apresentação é parcial por natureza: leitura de escola, em app de cinco minutos; a tela diz isso.
6. **Fé sempre visível (F-05).** Quem não tem religião, tem outra religião ou foi ferido por discurso religioso vai ver a Camada de fé sem poder ocultá-la. Mitigação: cada bloco é pulável sem custo, nada é medido, o Núcleo nunca depende da fé, I31 proíbe demonizar outra religião. A fase 0 mede a reação (E-21). Não há dado novo exposto no celular compartilhado, porque a Camada de fé não registra nada.
7. **Sem revisor católico (F-13).** Parte do público é católica (P2). Sem revisor católico, o risco de tom anticatólico depende do checklist de I31 e da fase 0 com pessoas católicas. Ligar `biblical_catholic` é uma linha de configuração.
8. **Perdão (F-06).** O app não sabe, por desenho, se alguém foi ferido pela Lição (I11). A única fonte é qualitativa: Facilitadores e parceiros (RN-108). O critério de suspensão (RN-105) é a resposta.
9. **Validade da Revisão 2.** Os pareceres d1 e r são simulações de especialistas. Eles não substituem o Revisor judeu e o psicólogo com CRP reais (F-10).

---

## 13. Síntese

O Evolum do MVP é pequeno de propósito. Um app web, três packages, cinco schemas, nove Templates, sete Dias. Ele mede só o que se ensina e corrige (technē e os conceitos de ēthos), dá XP igual a quem conclui e a quem revisa, transforma a ação fora da tela em Raiz sem pagar por ela, dá a Água a todos no primeiro dia, oferece a Escritura no aparelho sem que o servidor saiba quem a lê e não registra a oração. A ajuda funciona sem rede e sem conta. O Facilitador vê números da Turma, nunca pessoas. Não há moeda, loja, níveis, IA nem admin. Tudo o que é íntimo fica no celular de quem o escreveu.

Na Revisão 2, o Evolum assume a identidade judaico-cristã decidida pelo fundador: a Árvore da pessoa continua bíblica, e um Mapa das Sefirot estático, igual para todos e sob Veto judeu, mostra a raiz judaica sem medir ninguém. A fé fica sempre visível e sempre opcional. O perdão entra numa só Lição, com um protocolo que faz o texto defender a vítima.

O código disso é simples e está descrito aqui sem lacunas de decisão técnica. O que ainda falta não é código: quatro decisões do fundador (F-10, F-12, F-16, F-17), os Revisores com nome (inclusive o judeu e o psicólogo com CRP) e a data do primeiro uso real. O primeiro passo concreto é E0: tirar do repositório as instruções que mandam construir outro produto.

---

## 14. Registro de revisão

Revisão 1, 29/11/2026, a partir de `o-engenheiro-verificacao.md`. Numeração dos itens igual à do parecer. "Resolvido" = decidido e escrito nesta especificação. "Movido" = depende de fundador, jurídico, especialista ou fase 0, com padrão de implementação definido.

### 14.1 Bloqueantes

| # | Item do engenheiro | Tratamento | Onde |
|---|---|---|---|
| 1 (B1) | Rota da História vaza para o servidor; offline frágil | **Resolvido.** Área `(learn)` como shell estático renderizado no cliente; blocos sensíveis como estados de tela, sem URL; teste de I11 inspeciona corpo, URL, query e cabeçalhos, com e sem sessão; lint proíbe sessão em `(learn)`. Aceito: sem Server Components com dado de usuário na área do aprendiz | §8.6, I11, RF-17 CA5, §8.2, §8.5 regra 7, E5, E11 |
| 2 (B2) | Perfis × sessão de Conta; junção de fila | **Resolvido.** Perfil ↔ no máximo uma Conta; trocar de Perfil encerra a sessão; pergunta "Juntar?" com padrão "Não juntar"; E2E de isolamento. Aceito o custo de novo login | §8.7, RF-05, RF-06 CA5 e CA6, §7.2, E7 |
| 3 (B3) | Modelo de tentativa incompleto | **Resolvido.** Só a primeira resposta é gravada; "Tentar de novo" é local; `short_slots` no pack e `attempt.variant`; `kind ∈ {lesson, review}`; `assessment_role` derivado de `lesson_slot`; pré-teste do Dia 1 pode ficar parcial e é analisado por Item; Revisão dentro da Lição como slot `purpose: review` com dois `learning_event` | RN-02, RN-03, RN-28, RF-10, RF-11 CA2, RF-34, §7.1, §8.4 |
| 4 (B4) | `subject_id` da Lição; Dia 7 sem Lição | **Resolvido.** `subject_id = '{path_code}:{day_number}'`; `lesson_version.kind ∈ {lesson, rest}` com `CHECK`; Dia de pausa conclui com "Seguir", só no aparelho, sem XP | Glossário, RN-02, RN-08, RN-26, RN-27, §7.1, §9.1 item 7 |

### 14.2 Importantes

| # | Item | Tratamento | Onde |
|---|---|---|---|
| 5 | I33 × `product_event`; Item "ordenar" | **Resolvido.** Teste por nome exato e fronteira de palavra; `insights.app_event`; tipo `sequence` | I33, RF-11, §7.1, E1 |
| 6 | Sentry vaza o que I11 protege | **Resolvido.** Configuração obrigatória desde E5; teste com o check-in | §8.9, RNF-10, RF-24 CA3, I11, E5 |
| 7 | k-anonimato só pelo tamanho da Turma | **Resolvido** no desenho (supressão por célula e por complemento, faixas, retrato semanal). **Movido** o valor de k e o risco aceitável para PSI e jurídico | RN-70, RF-32, E14, E-17, §12.3 item 4 |
| 8 | Link mágico abre no navegador errado | **Resolvido.** Código de 6 dígitos digitado no app; link como alternativa; teste em Android com Gmail. Plugin a conferir **[V]** | Glossário, RF-05 CA5, §8.1, E7, E-07 |
| 9 | Visitante menor de idade | **Resolvido** com padrão: declaração 18+ na entrada, antes da primeira Lição. **Movido** ao jurídico se isso basta | RF-02, RF-04, I17, RN-72, E6, E-09 |
| 10 | Exclusão não alcança backups e logs | **Resolvido.** Texto reescrito; inventário de dado pessoal com prazos. **Movido** a conferência dos prazos dos fornecedores | RF-33 CA2, RN-74, RN-75, §8.10, E16, E-18 |
| 11 | Corrida no teto diário | **Resolvido.** UPDATE condicional atômico; teste com grants diferentes em paralelo | RN-04, §7.1 `daily_xp`, §8.4, E9 |
| 12 | `mission.code` único × versões | **Resolvido.** `mission` estável + `mission_version` | RN-39, §7.1, E2, E10 |
| 13 | Revisão de Itens autorais precisa do pack antigo; banco de Itens esgota | **Resolvido.** Todos os packs publicados em cache e nunca apagados; Competência revisável exige Template ou 6 Itens autorais **[H]**. **Movido** ao editor se escreve os 6 Itens | RF-30, RN-29, §9.1 item 8, E6, E-13 |
| 14 | A mesma regra roda em dois lugares | **Resolvido.** Funções puras em `core/*/domain` usadas pelos dois; servidor vence; teste de propriedade | §8.8, §8.5 regra 6, RF-30 CA4, E9 |
| 15 | Versões de Template no bundle para sempre | **Resolvido.** Registro imutável e `lock.json` com teste de hash | RN-34a, RNF-16, E3 |
| 16 | Assinatura de revisor não prova nada | **Resolvido** o mecanismo (`block_hash` + `CODEOWNERS`). **Movido** ao fundador se os Revisores terão conta no GitHub (F-19), com padrão provisório | Glossário, RN-59, §7.1 `review`, E4, F-19 |
| 17 | Preview × `draft` | **Resolvido.** Preview inclui `draft` com faixa; produção exclui; teste nos dois sentidos | RF-37, §10 intro, E4 |
| 18 | Banco de preview copia produção | **Resolvido.** Branch-pai `preview-base` só com seed; teste de contagem | RF-37 CA1, §8.1, E1, E2 |
| 19 | Rate limit sem estado | **Resolvido.** Tabela no Postgres com janela fixa | RNF-07, §7.1 `rate_limit_bucket`, §8.1, E7 |
| 20 | Provedor de e-mail oculto | **Resolvido** como dependência explícita (critérios e ADR em E7). **Movido** a escolha e o custo | §8.1, RNF-11, §8.10, E-14, F-12 |
| 21 | Métricas do piloto não fecham | **Resolvido:** `learning.graduation` com `user_id`; definição de "retorno por escolha" e de "ação relatada"; `app_event` sem `user_id` e sem `cohort_id`; `metricas.md` com SQL; viés do Visitante declarado. **Movido** ao fundador o N de "ação relatada" e a contagem anônima de Visitantes (F-15) | RF-35, RF-38, §7.1, E15, F-15 |
| 22 | Dia da Trilha × semana do Círculo | **Resolvido** com padrão: Semana da Turma marcada pelo Facilitador, só como sugestão; roteiro por semana. **Movido** a validação para a fase 0 | Glossário, RF-31a, §9.2 (Círculo), E14, E19, E-15 |
| 23 | "Sair agora" e o botão Voltar | **Resolvido.** Ajuda e crise como sobreposição sem histórico; `location.replace`; testes no navegador e no PWA. **Movido** a viabilidade da miniatura de apps recentes | RF-23 CA5, RF-25, E5, E-16 |
| 24 | Capacidade sem estimativa | **Resolvido** com estimativa **[H]** e ordem de cortes. **Movido** a data ao fundador (F-12) | §10 (fim), F-12, §12.3 item 1 |

### 14.3 Menores

| # | Item | Tratamento | Onde |
|---|---|---|---|
| 25 | Semente não cabe em `integer` | Resolvido: `bigint` e teste acima de 2^31 | Glossário, RN-24, §7.1, E2, E3 |
| 26 | Datas do cliente no passado | Resolvido: rejeição acima de 90 dias **[H]** | RN-76, §8.4, E8 |
| 27 | Lote sem limite | Resolvido: 100 eventos, 413 | RNF-17, §8.4, E8 |
| 28 | Cache dos próximos 3 Dias | Resolvido: todos os packs publicados | RF-30 |
| 29 | Rota do Dia 5 | Resolvido: "Em breve" com 200 | RF-09 CA2 |
| 30 | `discernment` em `techne` | Resolvido: no máximo 1 | RF-12, RN-25, §9.2 Dia 2 |
| 31 | Contagem do Dia 3 | Resolvido: 4 `knowledge` + 1 `discernment` (Dia 6 igual) | §9.2 |
| 32 | Ordem do onboarding | Resolvido: tela 1 antes do Dia 1; telas 2, 3 e pergunta aberta depois da primeira Lição **[H]** | RF-02, RF-03, RF-05 |
| 33 | Dia de descanso | Resolvido: conta a partir do próprio dia; no máximo um por semana. Criado o termo "Dia de pausa" para o Dia 7, para não colidir | RN-41, RF-26, Glossário |
| 34 | Regras de conteúdo não verificáveis | Resolvido: `topics[]` com lista fechada; classificação é Nível 1 | RN-50, RN-55, RN-56, E4 |
| 35 | Lint de termos sem regras exatas | Resolvido: `terms.yaml` com padrão, escopo e exceções; varre conteúdo e UI | RN-58a, §1, E4 |
| 36 | Referências bíblicas sem formato | Resolvido: referência estruturada e `books.yaml`. Versificação entre tradições fica com o biblista | RN-51, E4, E-03 |
| 37 | Contatos vencidos travam deploy | Resolvido: falha só com mudança em `content/`; issue 30 dias antes | RF-23 CA2, E4 |
| 38 | Modelo de ameaça do PIN | Resolvido: escrito | RN-71, RF-06 CA2, E12 |
| 39 | "O servidor não sabe que o Visitante existe" | Resolvido: frase reescrita | Glossário |
| 40 | Store `profiles` dentro do banco do Perfil | Resolvido: banco `evolum-meta` | §7.2 |
| 41 | Repositório público ou privado | Resolvido com padrão: privado; texto licenciado fora do repositório. Movido a abertura ao fundador | §8.1, F-11 |
| 42 | IDs do Better Auth | Resolvido: tipo de `user.id` único em `types.ts`; ADR em E2 **[V]** | §7.1, E2, E-07 |
| 43 | "Ler na sua Bíblia" sem destino | Resolvido: só mostra a referência; sem link externo | RF-17 CA6, RN-53, E11 |
| 44 | Orçamento de bundle e custo | Mantido como **[H]**/**[V]**; custo do e-mail incluído | RNF-01, RNF-11 |
| 45 | Serwist e o empacotador | Resolvido: plano B no ADR de stack | §8.1, E1, E-07 |
| 46 | Consentimento sem finalidades | Resolvido com proposta **[V jurídico]** | RN-77, §7.1, E7, E-09 |
| 47 | Fase 0 em paralelo | Resolvido: rótulo `fase0-instavel` e sem acabamento antes do protótipo | §10 (intro) |

### 14.4 Recomendações do D2 (teólogo cristão), §3 do parecer

| Ponto | Tratamento | Onde |
|---|---|---|
| Água no teste de propriedade de I5 | Resolvido: caso "zero eventos → Água" | RN-13, E10 |
| Teste dos 30 dias | Resolvido: lista ampliada ("sentimos sua falta", "você sumiu"); roda com Modo calmo ligado e desligado | RF-27 CA1 |
| Nenhum evento de fé chega ao servidor | Resolvido via B1: teste inspeciona URL e cabeçalhos | I11, §8.6, E11 |
| Gates de regime | Resolvido: `CHECK` no banco | RN-05, §7.1, E2 |
| I25 / RN-55 | Mantido Nível 1; consequência verificada por `topics[]` | RN-55 |
| Revisor pentecostal | Resolvido: `biblical_pentecostal` no enum, desligado por configuração | RN-54, F-13 |
| Declaração de fé mínima | Resolvido: documento-modelo em E0 | E0 |
| XP no estudo bíblico | Mantido o adiamento para depois do piloto (concordância do engenheiro) | §11 item 6, F-18 |

### 14.5 O que não mudou

Os pontos do §4 do parecer (Visitante primeiro, ledger imposto pelo banco, Árvore como projeção, motor determinístico, conteúdo como código, ajuda no app shell, fronteiras de import, padrões para decisões pendentes) ficaram como estavam.

**Consequência para o plano.** Com B1 a B4 decididos no texto, E5 em diante pode começar assim que os ADRs de E5 e E7 registrarem §8.6, §8.7 e §8.9. E0 a E4 podem começar já.


---

## 15. Registro da Revisão 2

Revisão 2, 29/11/2026. Fontes: `decisoes-fundador.md` (prevalece), `rodadas/2026-11-29-revisao-2/d1-cabala-na-estrutura.md`, `rodadas/2026-11-29-revisao-2/r-protocolo-perdao.md` e `o-engenheiro-verificacao.md` §6. As decisões do fundador não foram reabertas; esta revisão só as torna implementáveis e registra as salvaguardas. O registro da Revisão 1 (§14) fica como estava, como história.

### 15.1 Decisões do fundador

| Decisão | Mudança | Onde |
|---|---|---|
| Regra fundamental "O sábio é aquele que aprende com todos" | Entrou na visão, como princípio I34 (Nível 1) e no texto de missão do manifesto | §2.1, I34, E0, §12.1 |
| F-01 e F-03: identidade judaico-cristã | Visão reescrita ("projeto cristão que reconhece e honra a raiz judaica"); texto de entrada com identidade e assinatura EVG + JUD | §2.1, RF-01 e CA5, §9.3, E18, E19 |
| F-02: fontes | RN-57 reescrita: Bíblia como norma, tradição judaica como raiz; a Cabala entra como tradição judaica, nunca como norma | RN-57 |
| F-03: Cabala na estrutura | Mapa das Sefirot estático e igual para todos; página "De onde vem a imagem da árvore"; Bloco da tradição judaica; tabela de nós corrigida (com Da'at e pares); K-01 a K-16 do d1 viraram RN-80 a RN-95; I6 passou a Nível 0; termos proibidos reescritos; §11 item 7 reescrito; nenhum Dia da fatia tem `sefirot_link` (E-19) | Glossário (Árvore, Bloco da tradição judaica, Mapa das Sefirot, Nó sefirótico, Veto), §1 termos proibidos, I6, RF-16 CA6, RF-17 CA8, RF-40, §6.10, §7.1, §7.3, §8.2, §8.5 regra 8, §9.1 item 9, E0, E1, E4, E10, E11, E17, §11, §12.3 item 5 |
| F-03: nome do bloco | O "Raiz judaica" do d1 virou **Bloco da tradição judaica**, porque Raiz já é elemento da Árvore (um termo, um sentido) | Glossário, §6.10 |
| F-04 / F-07: sem moeda, streak e níveis | Sem mudança de texto; confirmado | I33, RN-01, §12.1 |
| F-05: fé sempre visível | RF-19 reescrito ("sempre visível e sempre opcional"); interruptor e `show_faith` removidos; Jardim sempre presente; "Pular" em todo bloco de fé; fé continua sem XP e sem registro no servidor | Glossário (Camada de fé, Espaço pessoal, Jardim), I7, P3, RF-08, RF-16, RF-19, RN-16, §7.1, §7.2, §9.1 item 3, E7, E11, §11 item 18, §12.3 item 6 |
| F-06: perdão no MVP | I22 reescrito; Lição de perdão no Dia 16 (fora da fatia); Protocolo P com 9 regras (RN-100 a RN-108), 13 regras de lint e testes P1 a P14; `perdao_violencia` com 180, 100, 188 e 190; ajuda com `section: violencia`; "Sair agora" em todas as telas; carta não enviada não salva por padrão; interruptor `forgiveness_enabled`; lint antigo removido | Glossário (Lição de perdão, Portão de segurança, Protocolo P), I10, I11, I22, I23, RF-20, RF-23 CA6, RF-25 CA4, RF-38 CA4, RF-41, RN-37, RN-52, RN-56, §6.11, §7.2, §9.1 item 10, §9.4, E4, E11, E12, §11 itens 5 e 19, §12.3 item 8 |
| F-09: recontar + Versículo-chave | RN-53 reescrita; termos Texto recontado e Versículo-chave; `key_verse` obrigatório em História; marca "(adaptado)"; Versículo-chave por Dia na grade (E-20) | Glossário, RF-17 e CA7, RN-53, RNF-15, §9.2, E11, E18 |
| F-13: revisores evangélico tradicional + judeu com Veto | RN-54 reescrita (domínios ligados e desligados, o que exige `jewish`, como o Veto funciona); legenda BIB virou EVG e JUD; tabela de quem revisa; `review.domain` com enum | Glossário (Revisor, Veto), I14, I29, P5, RN-54, RN-59, §7.1, §9.2, §9.3, §12.3 item 7 |
| F-14: "Gente que voltou" | Nome da coleção na interface | Glossário (História), RF-17, §9.1 item 3, E11, E-01 |
| F-08, F-11, F-15, F-18, F-19 | Marcadas "segue o conselho até nova ordem"; F-08 ganhou as cláusulas de Sefirot e perdão no Círculo | §12.1, RF-38, E19 |
| F-10, F-12, F-16, F-17 | Continuam abertas, com padrão de implementação | §12.1 |

### 15.2 Itens parciais da segunda verificação

| # | Item | Tratamento | Onde |
|---|---|---|---|
| 7 | Faixa "menos de 5" degenerada | Resolvido por N7: 0 e complemento 0 suprimidos; faixas começam em "5 a 9" | RN-70, RF-32 CA1, E14 |
| 13 | Domínio de Competência só autoral | Resolvido por N5: Competência não revisável não atinge Domínio nem gera Folha, e a Árvore não promete Folha para ela | RN-20, RN-29, RF-16 CA5, §9.1 item 8, E-13 |
| 16 | `CODEOWNERS` não impõe aprovação por domínio | Resolvido por N4: check `review-approvals` por bloco e por domínio, com Veto | RN-59, §8.2, E4 |
| 26 | Limite de 90 dias colide com o Visitante | Resolvido por N3: limite do passado = início do Perfil (`local_started_at`) | RN-76, §7.1, §7.2, §8.4, E8 |

### 15.3 Novos problemas N1 a N17

| # | Tratamento | Onde |
|---|---|---|
| N1 | Áudio do Dia baixado só como grupo completo, sem cookie, nomeado por posição; `matcher` do middleware exclui `(learn)`, `/packs/*` e `/audio/*`; teste de I11 recebe as URLs de áudio | I11, RF-10 CA2, RF-17 CA4, RF-29 CA2, §7.3, §8.2, §8.6 itens 6 e 7, E5, E11 |
| N2 | `pending_logout`; guarda `lib/api/authed.ts` em toda chamada autenticada; mesma Conta recusada em segundo Perfil; E2E em modo avião | RF-05 CA9, RF-06 CA7, §7.2, §8.5 regra 9, §8.7 itens 7 a 9, E7 |
| N3 | Ver item 26 | RN-76 |
| N4 | Ver item 16 | RN-59 |
| N5 | Ver item 13; Praticar definido (só revisáveis; XP pela RN-03; agenda só se devida; servidor confere `next_review_on`) | RF-13 CA3, RF-16, RN-29a, §8.4, E6, E8 |
| N6 | `navigator.storage.persist()` depois da primeira Lição; aviso se negado; RF-30 diz "o app não apaga"; medição em E17 | RF-30 e CA5, §7.2, E6, E17 |
| N7 | Ver item 7; o painel não lista Dias `rest` | RF-32 CA5, RN-70, §7.1, E14 |
| N8 | Rotas estáticas para os Dias 1 a 21, "Em breve" sem pack | RF-09 CA2 e CA3, §8.6 item 1, E5 |
| N9 | `path_code` no `SyncBatch` | §8.4, E8 |
| N10 | Preferências espelhadas incluídas em RNF-06, com a rota `PUT /api/me/profile` | RNF-06, §7.1, §7.2, E7, E8 |
| N11 | Código vale 10 minutos, 5 tentativas | RF-05 CA7, RNF-07, E7 |
| N12 | Exclusão de Facilitador apaga a Turma; membros veem "Sua turma foi encerrada." | RF-32 CA6, RF-33 CA4, RN-78, §7.1, E2, E14, E16 |
| N13 | Slot 99 para Revisão; `assessment_role = none`; fora da cobertura | RN-03, RF-13, §7.1 `answer`, E8 |
| N14 | Teste manual do login Google no PWA instalado | RF-05 CA8, E7, E19 |
| N15 | Sem texto licenciado no piloto (F-09); licença futura precisa permitir pack público; proteção de deploy nos previews | RN-53, RNF-15, §8.1, E-22 |
| N16 | Coluna de ordem chama `position`; regra no `AGENTS.md` e caso no teste I33 | I33, E0, E1 |
| N17 | Critérios de aceite em ordem em RF-06, RF-10, RF-25, RF-32 e RF-38; o 413 acontece antes do passo 1 | RF-06, RF-10, RF-25, RF-32, RF-38, RNF-17, §8.4 |

### 15.4 "Agente 2"

A Revisão 1 lia "agente 2" como D2. Nas conversas do fundador, "agente 2" era o agente contemplativo cristão (parecer u). O cabeçalho foi corrigido, a convenção [D2] passou a dizer "recomendação do teólogo cristão (d2)" e §14.4 foi renomeada para "Recomendações do D2 (teólogo cristão)". As marcas [D2] continuam, porque o conteúdo delas vem do d2. Não há seção própria de "voz do agente 2". A verificação `o-engenheiro-verificacao.md` §6.4 ainda usa a leitura antiga; ela não é editada aqui.

### 15.5 Novas pendências e consequência para o plano

- Pendências editoriais novas: E-19 (Lições com `sefirot_link` e texto de "por quê"), E-20 (Versículos-chave), E-21 (fase 0: Mapa, Lição de perdão, fé sempre visível), E-22 (jurídico: medida protetiva, citação literal, pack público), E-23 (o que ensinar a não judeus). E-01, E-02, E-03 e E-13 foram atualizadas.
- Riscos novos em §12.3, itens 5 a 9.
- Fatia: não muda de Dias. Ganha o código do Mapa (com flag) e a infraestrutura do Protocolo P com fixtures.
- **Consequência.** E0 a E4 podem começar já. E5 em diante começa quando os ADRs de E5 e E7 registrarem §8.6 (com os itens 6 e 7), §8.7 (com os itens 7 a 9) e §8.9. N3 a N7 já estão no texto, como a segunda verificação pediu antes de E6.

---

## 16. Registro da Revisão 2.1

Revisão 2.1, 29/11/2026. Fonte: `rodadas/2026-11-29-revisao-2/o-verificacao-revisao-2.md` (terceira verificação: nenhum bloqueante, 7 importantes, 10 menores). Base para R2-I1, R2-I2, R2-I6 e R2-M1: `rodadas/2026-11-29-revisao-2/r-protocolo-perdao.md` §2.1 a §2.9. As decisões do fundador não foram reabertas. Critério de escolha: entre soluções válidas, a mais simples e a mais protetora da privacidade. Nenhum item exigiu decisão nova do fundador; os padrões que dependem do psicólogo ficaram em E-24. Os registros de §14 e §15 ficam como estavam, como história.

### 16.1 Importantes

| # | Problema | Solução | Onde |
|---|---|---|---|
| R2-I1 | I11 e I22 prometiam que nada do perdão sai do aparelho, mas a RN-102 manda a tentativa e o Status de `d16.carta`; o teste de I11 falharia | Fica a RN-102, que é o protocolo do psicólogo (r §2.1 item 2): ao servidor vai só o que vai de qualquer Lição, conceito aprendido e ação marcada. Fé e emoção (escolha do Portão, carta, Bloco, check-in) continuam só no aparelho. I11 ganhou "limite declarado" e passou a proteger as telas do Protocolo P e o Bloco do Dia 16; I22 diz "além do que sai de qualquer Lição". A lista de ids sensíveis do teste foi definida: exclui `lesson_day`, `lesson_hash`, `item_ref`, `competency_code` e `mission_code` do Núcleo; a regra 11 de RN-101 proíbe "perdao" nesses identificadores, então o teste de I11 e P10 passam juntos. Pedido de áudio: o Dia 16 **não tem áudio humano** no MVP (regra 14 nova), o que fecha o único pedido do Visitante sobre o Dia. §8.10 e o ADR de LGPD declaram quem lê a conclusão do Dia 16. Descartada a alternativa de não sincronizar o Dia 16: cria exceção no motor e tira o Dia das métricas sem ganho de privacidade sobre conceito | I11, I22, RF-10 CA2, RN-100 (sem áudio humano), RN-101 regras 11 e 14, RN-102, §8.6 item 4 e "Testes", §8.10, E4, E11, E16 |
| R2-I2 | "Pular sem perda" fazia a tela Hoje sugerir o Dia 16 para sempre | Opção (a) do engenheiro, refinada: um Dia com `content_warning` não é sugerido se algum Dia de número maior já está concluído. Não grava nada novo (RN-102); quem chega em ordem vê o Dia uma vez | RN-26, RN-103 P1, E6, E11; confirmação em E-24 |
| R2-I3 | `local_started_at` gravado uma vez rejeitava a fila de "Juntar" e de segundo aparelho | `profile_started_at` vai depois de qualquer ligação que envia fila (criação ou "Juntar"); o servidor guarda `LEAST(...)`, que só desce | RN-76, §7.1 `profile`, §7.2, §8.4, E8 |
| R2-I4 | TTS do navegador podia mandar o texto a um terceiro | "Ouvir" usa só voz com `localService === true`; senão, áudio humano do Dia; senão, botão indisponível com frase fixa | RF-10 CA2, E6, E17, E-05 |
| R2-I5 | A página de RF-40 exigia `jewish` mesmo só com "Na Bíblia" | Assinatura por bloco: "Na Bíblia" com EVG + LS; "Na tradição judaica" e a frase de origem com JUD + EVG, só com a flag ligada; sem bloco publicado, o link some | RF-16, RF-40 CA5, RN-54, E10 |
| R2-I6 | O Dia 16 aparecia no painel do Facilitador e em `mission_rates` | Coluna `lesson_version.sensitive_topic` (nome neutro). O painel não mostra nenhuma linha do Dia 16 (nem conclusão, nem Missão: o padrão mais protetor); `mission_rates` exclui a Missão; `lessons_by_day` mantém o Dia (métrica de conteúdo, sem Turma). RF-38 CA4 reescrito com a lista exata | RF-32 CA7, RF-38 CA4, RN-70 (f), §7.1, E4, E14, E15; confirmação em E-24 |
| R2-I7 | O `grep` de E0 quebrava com o próprio `AGENTS.md` (I6 contém "Sefirot") | O `grep` foi apagado. Uma regra só: o lint RN-94, com escopo de **texto de interface** (JSX e atributos de texto) e de campos de texto de conteúdo; documentos, schemas, fixtures, `.github/**` e identificadores como `sefirot_map` ficam fora; servidor coberto pela RN-84 | RN-94, E0, E1, E4 |

### 16.2 Menores

| # | Solução | Onde |
|---|---|---|
| R2-M1 | Em conteúdo com `topic: perdao`, o Portão substitui o check-in | RF-24, RN-100, E11 |
| R2-M2 | Botão [Ler "o que perdão não é"] na ajuda só quando aberta pelo Portão (`from: safety_gate`, em memória) | RF-23 CA7, RN-100 item 2, E11 |
| R2-M3 | Exceção por bloco, assinada por `jewish`, para "abrir" e "meta" em `content/jewish/**`; demais coocorrências sem exceção | RN-88, E4 |
| R2-M4 | Link do Facilitador só sem `pending_logout` e com Perfil ligado; página confere a guarda no cliente | RF-32 CA8, §8.7 item 8, E7, E14 |
| R2-M5 | `local_started_at` nulo: sem limite inferior, `origin` registrado | RN-76, §8.4, E8 |
| R2-M6 | RN-103 diz quais P rodam em E5, E11 e E13; P1 com relógio simulado em E13 | RN-103, E13 |
| R2-M7 | Frase fixa para Turmas de 5 a 9 membros; levada a E-17 | RF-32 CA1, RN-70 (g), E14, E-17 |
| R2-M8 | `revoked_at` em `participacao_turma` na exclusão do Facilitador e ao sair da Turma | RN-78, E14 |
| R2-M9 | Substituto de `techne` do Dia 16 em E-01; fixture para P13 na fatia | RF-41 CA5, E11, E-01 |
| R2-M10 | `estudo_fe` = "estudo da Escritura e da tradição judaica", com a tradição judaica como raiz, nunca norma | Glossário (Regime) |

### 16.3 Consequência para o plano

- **E0 a E5 começam já**, como a verificação disse; R2-I7 já está no texto de E0, E1 e E4.
- R2-I2 e R2-I4 (antes de E6), R2-I3 e R2-M5 (antes de E8), R2-I5 (antes de E10), R2-I1, R2-M1, R2-M2 e R2-M9 (antes de E11) e R2-I6, R2-M7 e R2-M8 (antes de E14) estão no texto. Nenhuma etapa espera por esta revisão.
- Nenhuma decisão nova do fundador. E18 e E19 continuam travadas por F-10 e F-12.
