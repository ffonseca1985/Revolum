# Parecer (n): Especificação definitiva do MVP do Evolum e plano de implementação

> Papel: linguista da língua portuguesa (escrita clara, sem ambiguidade) e analista de sistemas. Data: 29/11/2026.
> Objetivo: dar a um engenheiro (humano ou agente de IA) tudo o que ele precisa para construir o MVP **sem adivinhar**. Onde uma decisão ainda cabe ao fundador, este documento diz qual comportamento o engenheiro implementa enquanto ela não sai.
> Base: acordos finais e pendências do guru (m), integração do arquiteto (f, v2), análise do filósofo (g) e os pareceres a, b, c, d1, d2, d3, e, h, i, j, l, p, q, r, t, u, hb, hb1 a hb4. Fontes de origem: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md`, `TodaAConversa.txt` (buscas por Duolingo, Seeds e trechos citados por m e g).
> **Marca [D2].** As recomendações do teólogo cristão (parecer d2) viram requisitos rastreáveis, marcados **[D2]**. Nota da Revisão 2: nas conversas do fundador, "agente 2" designava o agente contemplativo cristão (parecer u), não o D2. A leitura "agente 2 = D2" da Revisão 1 foi retirada. As marcas [D2] continuam, porque o conteúdo delas vem de fato do teólogo cristão.
> Convenções: **[H]** hipótese a testar; **[V]** conferir na fonte, com jurídico ou com especialista antes de uso público; **[F]** decisão do fundador (§12.1); **[D2]** requisito que nasce de recomendação do teólogo cristão (d2); **[d1]** salvaguarda do estudioso judeu da Cabala; **[r]** salvaguarda do psicólogo. **Padrão [F]** = comportamento que o engenheiro implementa enquanto a decisão do fundador não sai, escolhido para custar pouco a reverter (Revisão 3).
> **Revisão 3.1 (06/12/2026, incorporada em J0):** incorpora, num texto só, a Revisão 3 e a Revisão 3.1 da rodada `rodadas/2026-12-06-jogo-trilhas-criancas/` (`n-especificacao-revisao-3.md`, `n-especificacao-revisao-3-1.md`), com a errata da segunda verificação do engenheiro (`o-engenheiro-verificacao-2.md` §6: BJ-4, IJ-10 a IJ-19, MJ-12 a MJ-18) e o que J1, J2, J4, J5 e J6a já fizeram no código. Assuntos: um app só, com Perfil adulto e Perfil de menor (este só no aparelho, com Modo família, depois da assinatura de FJ-01); XP fora da tela e congelado; catálogo de Trilhas; Mapa, Guardião, Tesouro, Descoberta e Caderno de descobertas, sem perda e sem acaso; Guias com falas declaradas; Mochila; plano novo J0 a J14. Invariantes novos I35 a I48. As duas revisões de mudança continuam na pasta da rodada, como história; o texto que vale é este. A §17 lista cada item e onde ele está.
> **Revisão 2.1 (29/11/2026):** responde à terceira verificação do engenheiro (`rodadas/2026-11-29-revisao-2/o-verificacao-revisao-2.md`): os 7 importantes (R2-I1 a R2-I7) e os 10 menores (R2-M1 a R2-M10). Nenhuma decisão do fundador foi reaberta. Onde havia mais de uma solução, ficou a mais simples e mais protetora da privacidade. A §16 lista cada item e onde ele está.
> **Revisão 2 (29/11/2026):** incorpora as decisões do fundador (`decisoes-fundador.md`), a implementação da Cabala na estrutura (`rodadas/2026-11-29-revisao-2/d1-cabala-na-estrutura.md`), o protocolo de perdão (`rodadas/2026-11-29-revisao-2/r-protocolo-perdao.md`) e a segunda verificação do engenheiro (`o-engenheiro-verificacao.md` §6: N1 a N17 e os itens parciais 7, 13, 16 e 26). As decisões do fundador são definitivas; este documento só as torna implementáveis e diz as salvaguardas. A §15 lista cada mudança e onde ela está.
> **Revisão 1 (29/11/2026):** corrigida a partir do parecer do engenheiro de sistemas (`o-engenheiro-verificacao.md`). Os 4 bloqueantes (B1 a B4) e os 20 itens importantes foram resolvidos no texto ou movidos para §12. Os itens menores foram corrigidos. A §14 ("Registro de revisão") lista cada item e onde ele foi tratado. As decisões novas de arquitetura estão em §8.6 a §8.10.

---

## 0. Como ler este documento

1. **Este documento substitui `02-evolum-prompt-claude.md` e `arquitetura.md` como fonte de verdade técnica.** Os dois documentos de origem mandam construir outro produto: dois apps, admin no MVP, moeda, carteira, loja, níveis nomeados, árvore das Sefirot como progresso da pessoa, Zustand e AI SDK "obrigatórios", cadastro antes da lição. Onde houver conflito, vale este documento. A etapa E0 (§10) reescreve os dois arquivos a partir daqui.
2. **O MVP tem dois recortes com o mesmo código:**
   - **Fatia (build):** 7 dias de conteúdo (dias 1, 2, 3, 4, 6, 7 e 8 da grade de f). É o que o engenheiro entrega primeiro.
   - **Piloto (21 dias):** a fatia mais 14 dias de conteúdo. O código já está pronto; entram conteúdo e revisores. Cada requisito diz se pertence à fatia (**F**) ou só ao piloto (**P**).
   - **Desde a Revisão 3:** o **teste familiar** (bancada, com Modo família, crianças da família do fundador) e a **fase 0** com adultos do público real usam o mesmo commit, em dois artefatos de preview (§8.11). O que o teste familiar mostra não mede o Evolum (RN-134).
3. **O que o produto é, em uma frase:** um currículo de 21 dias, levado a pequenos grupos por facilitadores, com um app leve de apoio que também funciona para quem estuda sozinho. Desde a Revisão 3, o app tem cara de jogo (Mapa, Guardião, Tesouro, Descoberta), sem perda e sem acaso, e a Árvore é a única progressão visível.
4. **Palavras normativas:** "deve" = obrigatório e testado; "pode" = permitido; "não deve" = proibido e testado quando possível. Não uso "deveria".
5. Cada termo do glossário (§1) tem um único sentido. Se o texto precisar de outro sentido, usa outra palavra.
6. **Decisões do fundador.** As decisões de 29/11/2026 estão em §12.1 e prevalecem. Quatro continuam abertas (F-10, F-12, F-16, F-17), cada uma com padrão de implementação. As decisões de 06/12/2026 (FJ-01 a FJ-28) estão em §12.4. **FJ-01 ainda não está assinada:** sem ela, não se escreve código de Perfil de menor (J8 em diante).
7. **Hierarquia desde a Revisão 3.1.** (1) As palavras do fundador de 06/12/2026, nesta ordem: a confirmação do XP ("congelar, não remover"); as respostas a FJ-02, FJ-03, FJ-06, FJ-22; as respostas a FJ-21, FJ-23, FJ-15/FJ-10; a recusa do pixel. (2) Os acordos AJ de m (rodada de 06/12). (3) Este documento. Onde f ou g divergem do fundador (XP visível para jovem e adulto, estética "papel e luz", mapa em arquipélago), vale o fundador.
8. **Nomes do código.** Os pacotes por domínio (`@evolum/items`, `@evolum/content`, `@evolum/learning`, `@evolum/economy`, `@evolum/identity`, `@evolum/insights`, `@evolum/db`, `@evolum/ui`) e as rotas em inglês (`/today`, `/learn`, `/tree`, `/me`, `/day/[n]`) já construídos prevalecem sobre `packages/core/*` e `/dia/{n}` das revisões anteriores (ADRs `fronteiras-de-dominio.md` e `idioma-do-codigo.md`). Onde o texto antigo diz `core/<x>`, leia `@evolum/<x>`; onde diz `/dia/{n}`, leia `/day/[n]`.
9. **Estilo visual em aberto (FJ-20).** Pixel, 8-bit, 16-bit, voxel e blocos estão fora (fundador, 06/12). A direção futurista animada (vetor, luz, camadas, parallax, partículas) está em avaliação. Nenhuma linha deste documento decide estilo; RN-139 e RNF-18 valem para qualquer estilo.
10. **Numeração desde a Revisão 3.** Invariantes I35 a I48; RF-42 a RF-58; RN-110 a RN-147 (e RN-34b); RNF-18; pendências E-25 a E-37; decisões FJ-01 a FJ-28 (numeração de m); etapas novas J0 a J14 (§10.1), ao lado de E0 a E19. Marcas de bloqueio no plano: **[P]** bloqueia o protótipo jogável (build de bancada, usado por adultos, sem Perfil de menor); **[C]** bloqueia a primeira sessão com criança; **[Pub]** bloqueia o uso público. O protótipo de **papel** não depende de nada daqui (AJ-27).

---

## 1. Glossário

Termos em ordem alfabética. Entre parênteses, o identificador usado no código.

| Termo | Definição |
|---|---|
| **Adulto do público real** | Pessoa de 18 anos ou mais, recrutada por parceiro (EJA, CRAS, ONG ou igreja de periferia), que não é da família do fundador nem funcionária dele. Usada nos gatilhos D-1 e D-5 (§10.1). |
| **Água** (`water`) | Elemento da Árvore dado a toda pessoa no primeiro uso. Nunca diminui. Representa a graça que vem antes do esforço (Jr 17:7-8) **[D2]**. |
| **Aparelho** | O celular onde o app roda. Dado "só no aparelho" fica no IndexedDB e nunca vai ao servidor. |
| **Aquecimento** | Slots de um Dia com `boss_frame` que vêm antes de `boss_frame.starts_at_slot`: sem título da moldura, sem telas de abertura e sem Microlição antes deles. Todo slot `pre` ou `post` desse Dia fica no Aquecimento (RN-145). |
| **Árvore** (`tree`) | Visualização do caminho da pessoa. Tem Água, Raízes, Galhos, Folhas e Jardim. Nunca regride. Não tem percentuais. É uma **projeção** de dados de aprendizagem e de missões, não uma entidade com regras próprias. A imagem é bíblica (Jr 17:7-8; Sl 1:3). A Árvore **não** é o Mapa das Sefirot e nunca é desenhada sobre ele (RN-85). Desde a Revisão 3: (1) é a **única progressão visível** do Evolum; (2) é uma por Perfil e reúne todas as Trilhas do Perfil (um Galho por Eixo); (3) o Mapa é a mesma Árvore vista de longe. |
| **Assinatura de revisão** | Bloco `reviews` no arquivo de conteúdo com domínio, nome, registro profissional (quando houver), data e `block_hash` (hash do bloco revisado). Só vale se o hash atual do bloco for igual ao `block_hash` e se o check `review-approvals` encontrar a aprovação do Revisor daquele domínio (RN-59). Sem assinatura válida do domínio exigido, o CI recusa publicar. |
| **Bloco da tradição judaica** (`jewish_block`) | Bloco de regime `estudo_fe`, com `tradition: judaica` e `layer: tradicao_judaica`, que explica um nó ou um par do Mapa das Sefirot em 3 a 5 telas. Título na tela: "Na tradição judaica: {nome do nó ou do par}". Só existe em Dia cuja Lição de `ethos` tem `sefirot_link`, e ocupa o lugar do Bloco opcional daquele Dia. Exige assinatura `jewish` (RN-82). O parecer d1 o chamava "Raiz judaica"; o nome mudou porque **Raiz** já é elemento da Árvore. |
| **Bloco opcional** | No máximo um por Dia: uma História **ou** uma Prática de fé **ou** Fechar o dia **ou** um Bloco da tradição judaica. Vem depois do Núcleo e da Missão. Pular não custa nada. |
| **Caderno de descobertas** | Tela, só no aparelho, em "Eu", que mostra as páginas que o Perfil já achou: as Descobertas das Paradas feitas e as páginas de Tesouro dos Guardiões concluídos. É **derivado** do progresso local, sem store própria (RN-118). Não mostra contagem, lacuna, silhueta nem "X de Y" (I41). Escreve-se sempre por extenso: "caderno", sozinho, é o caderno de texto livre do Espaço pessoal. |
| **Camada de fé** | Conjunto dos blocos de regime `estudo_fe` e `pratica_fe`. **Sempre visível** para Perfil adulto; não há opção de ocultar (F-05). Cada bloco é opcional: a pessoa pode pulá-lo sem custo. Não é condição de acesso, não gera XP e tudo o que a pessoa faz nela fica só no aparelho. No Perfil de menor, segue RN-130 (duas chaves; a escolha é do Responsável, nunca do menor) **[D2]**. |
| **Caminho seguinte** | A Trilha visível ao Perfil com o mesmo `subject` e a Dificuldade imediatamente acima. **Caminho com passos mais curtos:** a mesma regra, com a Dificuldade imediatamente abaixo. Usados pela Prova de porta e por "Isso está fácil/difícil" (RF-48). |
| **Catálogo** | Conjunto das Trilhas publicadas, listado no manifesto v2 (§7.3). É igual para todos os aparelhos. |
| **Círculo** | Encontro presencial semanal de uma Turma, conduzido por um Facilitador com um roteiro impresso ou em áudio. |
| **Competência** (`competency`) | Habilidade observável e atômica, com código estável (ex.: `troco.completar`). Cada Item de `knowledge` pertence a uma Competência. |
| **Constância semanal** | Número de dias praticados na semana corrente, comparado com a meta que a pessoa escolheu (1 a 7). Zera toda segunda-feira sem mensagem. Substitui o streak. |
| **Conta** | Identidade no servidor, criada por Google ou por **código de e-mail** (6 dígitos digitados no próprio app; o link no mesmo e-mail é alternativa). Só existe depois de "Guardar minha árvore". Uma Conta liga-se a no máximo um Perfil do aparelho em cada aparelho (§8.7). Só Perfil adulto liga a Conta. |
| **Conteúdo como código** | Lições, missões e histórias escritas em arquivos YAML/MDX no repositório, validadas por Zod e publicadas pelo CI. Não há painel administrativo no MVP. |
| **Convite** (`invitation`) | Ação fora da tela proposta num Dia de Trilha cujo `audience` contém alguma Faixa etária de menor, no lugar da Missão. Não tem marcação (Fiz, Tentei, Não deu), registro nem cobrança. Não faz crescer Raiz (RN-129). |
| **Cuidado** | Módulo só no aparelho: tela "Preciso de ajuda agora", botão "Sair agora", check-in por botões, rodapés e blocos de proteção. Funciona sem rede e sem conta. |
| **Descoberta** (`discovery`) | Detalhe fixo do cenário e frase curta que uma Parada revela quando fica "feita". É declarada no conteúdo, igual para todos, sem sorteio (I40). A frase vai para o Caderno de descobertas. |
| **Dia** | Posição na sequência da Trilha (Dia 1, Dia 2…). **Não** é dia do calendário. A pessoa pode fazer o Dia 3 numa terça e o Dia 4 três semanas depois. Um Dia é de um de dois tipos (`kind`): `lesson` (tem Lição) ou `rest` (Dia de pausa). Identidade estável: `(path_code, day_number)`. |
| **Dia de descanso** | Dia da semana que a pessoa escolhe para descansar na Constância semanal (RN-41). Não confundir com Dia de pausa. |
| **Dia de pausa** (`rest`) | Dia da Trilha sem Lição nova (na fatia, o Dia 7). Tem Missão, Bloco opcional e, se houver Competência devida, Revisão espaçada. Conta como concluído quando a pessoa toca em "Seguir" na tela do Dia (RN-27). |
| **Dia do calendário** | Data local da pessoa, no fuso do perfil (padrão `America/Sao_Paulo`). Usado só para Revisão espaçada, Domínio e Constância semanal (e para os tetos de XP, congelados, I48). |
| **Dificuldade** (`difficulty`) | Atributo da Trilha, de 1 a 3, que serve só para recomendar e para rotular o caminho. Na interface: "Primeiros passos", "Caminhando", "Indo longe". Nunca é selo da pessoa, nunca abre nem fecha nada e nunca sobe por desempenho. Limita os Níveis matemáticos da Trilha (RN-136). Não confundir com Nível matemático. |
| **Domínio** (`mastery`) | Estado de uma Competência quando a pessoa acerta Itens dela em **dois Dias do calendário diferentes**, com instâncias diferentes. Gera uma Folha. Não gera XP extra. Nunca é perdido. |
| **Eixo** | Grande área prática: **M** mente e números, **$** dinheiro e proteção, **E** emoções e comunicação, **C** corpo e saúde, **A** comida acessível, **D** direitos e acessos. Cada Galho da Árvore é um Eixo. |
| **Espaço pessoal** | Área só no aparelho: caderno, Fechar o dia, mapa de apoio, resposta aberta do Dia 1, cartas não enviadas guardadas, histórias lidas, Jardim. |
| **Facilitador** | Adulto de igreja, ONG, CRAS ou escola que abre uma Turma e conduz o Círculo. Persona primária do piloto. |
| **Faixa etária** (`age_band`) | Valor de lista fechada: `child_6_9`, `child_10_12`, `teen_13_17`, `adult`. Escolhida pelo adulto ao criar o Perfil; nunca data de nascimento. Decide supervisão, ajuda, conteúdo permitido e o que o Responsável vê. Nunca vai a URL, evento, cabeçalho ou nome de pack (AJ-20). "Faixa de menor" = qualquer valor que não seja `adult`. |
| **Faixa pronta** | Faixa de menor cujo conteúdo de proteção está assinado, nenhum item em `draft` (RN-146). Só para Faixa pronta o Responsável cria Perfil de menor. Lista no manifesto: `minor_bands_ready`. |
| **Fala imaginada** | Fala de personagem escrita pelo Evolum (`speech_kind: imagined`). Aparece com o rótulo "fala imaginada" (I42). |
| **Fechar o dia** | Exercício local de três perguntas (o que aprendi, o que fiz, o que levo amanhã), com modo curto. Nada vai ao servidor. |
| **Fim natural** | Tela de encerramento de uma Parada ou de um Trecho, com tom leve e um convite para fora da tela. Não inicia a Parada seguinte sozinha (RF-54). |
| **Folha** (`leaf`) | Elemento da Árvore que aparece quando uma Competência atinge Domínio. |
| **Formatura** | Tela do Dia 21 (piloto). Oferece a próxima trilha **ou** seguir sem o app. As duas escolhas contam como sucesso. |
| **Galho** (`branch`) | Elemento da Árvore. Um Galho por Eixo, que aparece na primeira lição concluída daquele Eixo. |
| **Guardião** (`boss`) | O "chefe" de um Trecho: o último Dia do Trecho, de consolidação, com moldura de história e pista em três degraus. É **um problema ou uma armadilha**, nunca pessoa, povo, pecado, emoção, demônio ou figura bíblica. Na Região adulta pode ser **o golpe** (mecanismo), nunca o golpista (pessoa); para menor, é um enigma (FJ-22). Sem vidas, tempo, derrota ou perda; pode ser pulado (I39). No código, `boss`, `boss_day`, `boss_frame` (o inglês `guardian` é reservado ao Responsável). |
| **Guia** (`guide`) | Personagem que apresenta uma Região e conversa sobre o método. No teste familiar: Pitágoras (Raciocínio), Sócrates (Perguntar) e o Protagonista. Fala por `guide_lines`, sempre com camada declarada (I42). "Guia" é só o personagem; o documento de r para os adultos chama **Orientação ao Responsável**. |
| **História** | Bloco de `estudo_fe` com o formato de hb: contexto, texto recontado, Versículo-chave, virada, compreensão, outras vozes, reflexão, ponte. As Histórias formam a coleção **"Gente que voltou"**, nome usado na interface (F-14). |
| **Item** (`item`) | Uma pergunta da Prática. Tem tipo de atividade (`knowledge` ou `discernment`). Pode ser **gerado** (Template + Semente de geração) ou **autoral** (escrito à mão). |
| **Jardim** | Parte da Árvore ligada às Histórias e às Práticas de fé. Só no aparelho. Não tem números nem contadores. Não lê o Mapa das Sefirot nem os Blocos da tradição judaica (RN-16). No Mapa de Perfil adulto, o Jardim fica **junto da Árvore, no coração do Mapa**, e não num canto; é o mesmo Jardim da Árvore (desenhado de `TreeState.garden`, RF-42). Não tem Parada, Trecho, Guardião, Tesouro, Descoberta, contagem nem objetivo, e não acende junto com as Paradas (I7, I44). Não é Região, e nenhuma Trilha é "região do Jardim" (AJ-08). Perfil de menor: RN-130. |
| **Ledger** (`ledger_entry`) | Livro-razão append-only de XP no servidor. Correção só por lançamento compensatório. **Congelado no MVP**: existe no schema, nenhum fluxo grava nele, nenhuma consulta o lê (I48). |
| **Lição** | O conteúdo do Núcleo de um Dia: Microlição + Prática. |
| **Lição de perdão** | A Lição do Dia 16 do piloto, "Perdão: o que é e o que não é" (`topic: perdao`). Só é publicada com o Protocolo P completo (I22, §6.11). |
| **Mapa** (`map`) | Visão de longe da Árvore do Perfil e do terreno ao redor dela. No centro, a Árvore; junto dela, o Jardim (Perfil adulto; Perfil de menor só com RN-130); em volta, uma Região por Trilha visível, em disposição orgânica e assimétrica (RN-140). É **projeção pura** (`projectMap`) dos mesmos fatos que a Árvore lê, sem estado próprio de progresso (I38). "Mapa", sozinho, é sempre este; "Mapa das Sefirot" e "mapa de apoio" são outros termos e se escrevem por extenso. No código: `projectMap`/`map` × `sefirot_map`. |
| **Mapa das Sefirot** (`sefirot_map`) | Mapa de estudo **estático e igual para todos**, da tradição judaica, que organiza o currículo de `ethos` por pares em equilíbrio (F-03). Não mostra nada sobre a pessoa: nem progresso, nem marca, nem contagem. Abre só pelo link "De onde vem a imagem da árvore" e pelos Blocos da tradição judaica (RF-40). |
| **Microlição** | Explicação de um conceito, uma ideia por tela, com áudio. Dura 2 a 3 minutos. |
| **Missão** (`mission`) | Ação fora da tela, proposta em cada Dia, sempre com uma Variante sem custo, sem sair de casa e sem contato obrigatório. Nunca gera XP. Faz crescer uma Raiz. Só existe em Trilha cujo `audience` é só `[adult]`; nas demais, o Dia tem Convite (RN-129). |
| **Mochila** (`intake`) | Conjunto local de respostas que serve para "conhecer a pessoa": interesses e objetivos de listas fechadas, e o ponto de partida escolhido. A Faixa etária fica no Perfil. Nunca vai ao servidor, também com Conta (I45, RN-123). |
| **Modo calmo** | Preferência do Perfil que desliga sons, animações e o brilho das Paradas no Mapa. Na página, vira o atributo `html[data-calm="true"]`, recalculado a cada troca de Perfil (RNF-18, MJ-17). (O XP saiu de todas as telas; o Modo calmo não precisa mais escondê-lo.) |
| **Modo família** (`family_mode`) | Capacidade do build, ligada pela variável `NEXT_PUBLIC_FAMILY_MODE`, que permite criar Perfis de menor. Desligada no build de produção e no artefato `fase0` (I17, §8.11). |
| **Moldura** (`frame`) | Conjunto das mecânicas de jogo em volta do conteúdo: Mapa que acende, moldura de história do Guardião, anúncio e revelação do Tesouro, Descoberta animada. Pode ser desligada por Perfil para o teste da moldura (RF-56). O conteúdo (Itens, Microlição, falas) é o mesmo com e sem Moldura. |
| **Nível matemático** (`level`) | Nível do Template: **N−** (no código, `Nm`; pré-numeracia) e N0 a N6 (p §2.2). Interno: nunca aparece na interface. |
| **Nó sefirótico** (`sefirot_node`) | Valor da lista fechada de RN-80: `chochmah_binah`, `daat`, `chesed_gevurah`, `tiferet`, `netzach_hod`, `yesod`, `malchut`. Não existe nó para uma Sefirá lateral sozinha nem para `keter`. Um Nó sefirótico **nunca** é Competência, nunca gera Folha e nunca tem Domínio. |
| **Núcleo** | Microlição + Prática de um Dia. Cerca de 5 minutos. Há sempre uma versão de 3 minutos. |
| **Pack de lição** (`lesson_pack`) | Arquivo JSON imutável, nomeado pelo hash do conteúdo, com tudo o que o aparelho precisa para um Dia, inclusive a Camada de fé. É **idêntico para todas as pessoas**. O aparelho guarda todos os packs publicados (RF-30). |
| **Parada** | Representação de um Dia no Mapa. Toda Parada é um Dia; todo Dia de uma Trilha é uma Parada. Estados: "nova", "em andamento", "feita". Não existe Parada bloqueada (I38). |
| **Perfil adulto** (`kind: "adult"`) | Perfil do aparelho de pessoa com 18 anos ou mais. É o Perfil das revisões anteriores. Pode ligar-se a uma Conta. |
| **Perfil de menor** (`kind: "minor"`) | Perfil do aparelho de pessoa com menos de 18 anos, criado por um Responsável de dentro de um Perfil adulto do mesmo aparelho, só com Modo família. Nunca liga a Conta; nada dele sai do aparelho (I35). Na fala do fundador, "Perfil criança"; neste documento, sempre "Perfil de menor" (inclui 13–17). |
| **Perfil do aparelho** | Separação local entre pessoas que dividem o mesmo celular. Cada Perfil tem seu Espaço pessoal, PIN e no máximo uma Conta ligada. É de um de dois tipos: Perfil adulto ou Perfil de menor. PIN opcional, exceto com Modo família, em que todo Perfil adulto tem PIN (I47). Trocar de Perfil encerra a sessão da Conta (§8.7). |
| **Portão de segurança** (`safety_gate`) | Tela de três botões no início da Lição de perdão: [Isso acontece comigo] [Quero continuar] [Hoje não]. A escolha não é guardada em lugar nenhum (RN-102). |
| **Prática** | Os 3 a 5 Itens do Núcleo, mais 1 Item de Revisão espaçada quando houver. |
| **Prática de fé** | Bloco de regime `pratica_fe` (ex.: "Parar e ouvir", "Descanso possível"). Sempre ao lado de uma versão reflexiva sem invocação. Nada é registrado, nem no aparelho como contagem. |
| **Praticar** | Botão da Árvore que abre uma Revisão espaçada avulsa (`kind: review`) de uma Competência revisável já praticada (RN-29a). |
| **Protagonista** (`companion`) | Personagem fictícia, brasileira, de hoje, que atravessa as Regiões ao lado de quem joga e traz o problema dela para o Guia. É ela quem pergunta e decide, não ajudante dos mestres (AJ-17). Pode ser uma menina, um menino ou os dois (FJ-06). Arco "da escuridão à luz": estar perdido ou sem saber, e se encontrar pelo que aprende e faz, sob os cuidados de RN-142. Só fala `imagined`. Nome, idade e aparência: E-27. Na fala do fundador e de x, "companheira"; neste documento, sempre "Protagonista". |
| **Protocolo P** | Conjunto de salvaguardas obrigatórias para todo conteúdo com `topic: perdao`: aviso com "Pular sem perda", Portão de segurança, primeira tela fixa "O que perdão não é", bloco de ajuda com 180, 100, 188 e 190, "Sair agora" em todas as telas e carta não enviada que, por padrão, não é salva (§6.11) **[r]**. |
| **Prova de porta** (`starting_check`) | Desafio opcional de até 3 Itens, oferecido na Mochila ou ao entrar numa Região, que só sugere por onde começar. Para no segundo erro, não mostra nota e não é pré-teste (RN-125). |
| **Raiz** (`root`) | Elemento da Árvore que cresce quando a pessoa marca uma Missão como "Fiz" ou "Tentei" pela primeira vez. Nunca é removida. |
| **Região** | Área do Mapa que corresponde a uma Trilha visível ao Perfil. Tem símbolo, nome e cor da Trilha. Não tem estado "concluída" (I38, I41). Na interface pode aparecer como "mundo" **[H, fase 0]**; neste documento, sempre "Região". |
| **Regime** (`regime`) | Classificação de cada bloco de conteúdo: `techne` (habilidade verificável), `ethos` (caráter, emoção, comunicação), `estudo_fe` (estudo da Escritura e da tradição judaica; a tradição judaica é raiz, nunca norma, RN-57), `pratica_fe` (oração, silêncio, descanso). Decide onde o dado mora e o que a projeção pode contar (I7); os gates de XP (RN-05) continuam no código congelado (I48). |
| **Responsável** (`guardian`) | Adulto que cria um Perfil de menor, guarda o PIN e aceita o termo local. No código, `guardian_profile_id`. |
| **Revisão espaçada** | Item de uma Competência já praticada, apresentado em intervalos crescentes (1, 3, 7, 16, 35 Dias do calendário). |
| **Revisor** | Pessoa com nome, papel e, quando couber, registro profissional, que assina o conteúdo do seu domínio (`review_domain`). O Revisor judeu tem Veto (RN-54). |
| **Semana da Turma** | Semana do calendário que o Facilitador marca como Semana 1, 2 ou 3 da Turma. Serve só para sugerir os Dias da semana (Semana 1 = Dias 1 a 7) e escolher o roteiro do Círculo. Nunca bloqueia Dias (RF-31a). |
| **Semente de geração** (`seed`) | Inteiro sem sinal de 32 bits (0 a 4.294.967.295; no banco, `bigint`) que, com um Template, produz uma instância determinística de Item. **Não confundir** com a antiga moeda "Seeds", que não existe no MVP. Na interface, a palavra "semente" só aparece na linguagem da Árvore e do manifesto. |
| **Status de missão** | `fiz`, `tentei` ou `nao_deu`. Único dado de Missão que vai ao servidor. |
| **Template** (`item_template`) | Gerador determinístico de Itens, escrito em TypeScript puro, revisado por um educador matemático, identificado por `(code, version)`. Uma versão publicada nunca é apagada nem editada (RN-34a). |
| **Tentativa** (`attempt`) | Registro de uma passagem pelo Núcleo de um Dia (`kind: lesson`) ou por uma Revisão espaçada avulsa (`kind: review`). Guarda só a **primeira** resposta de cada posição (RN-28). |
| **Tesouro** (`treasure`) | Página fixa do Caderno de descobertas e uma ação fora da tela, anunciadas no Mapa e no início do Guardião, entregues quando o Guardião é **concluído**, com qualquer número de erros. Igual para todos. Não é moeda, não se acumula como número, não se troca e não abre nada (I40). |
| **Teste familiar** | Uso do Modo família pela família do fundador, com data de fim, pré-registro e segundo observador. É **bancada**: gera hipóteses e corrige defeitos; não confirma nada sobre o público real, não conta para F-15 e nunca vai para material de captação (AJ-22, RN-134). |
| **Texto recontado** | Narração própria, em linguagem simples, de um texto bíblico, escrita pelo editor e assinada pelo revisor evangélico. Não é tradução de terceiros. É o modo padrão do piloto (F-09, RN-53). |
| **Tipo de atividade** (`activity_kind`) | `knowledge` (tem gabarito, é corrigido), `discernment` (sem gabarito; mostra posições e razões; a resposta nunca sai do aparelho) e `contemplative_practice` (Prática de fé). |
| **Trecho** (`segment`) | Sequência de Dias consecutivos de uma Trilha, de 5 a 8 Paradas **[H]**, que pode terminar num Guardião. Os Trechos de uma Trilha cobrem todos os seus Dias, sem buraco nem repetição (RN-115). |
| **Trilha** (`path`) | Sequência ordenada de Dias com código próprio e estes atributos: assunto (`subject`), público (`audience`, lista de Faixas etárias), Dificuldade, símbolo, cor, Guia (opcional) e Trechos. Cada célula da matriz idade × assunto × dificuldade que existe é uma Trilha. O piloto de adultos tem **"Renovar a Mente"**; o catálogo do teste familiar está em §9.5. |
| **Trilha ativa** (`active_path`) | Trilha que o Perfil está seguindo agora. É estado do Perfil no aparelho (`prefs.active_path`), nunca segmento de URL (RN-111). |
| **Turma** (`cohort`) | Grupo de pessoas ligadas a um Facilitador por um código de 6 caracteres. |
| **Usou uma Lição** | Concluiu uma Lição (RN-02) na frente do observador do parceiro. Usado nos gatilhos D-1 e D-5 (§10.1). |
| **Variante sem custo** | Versão da Missão que não custa dinheiro, não exige sair de casa e não exige falar com ninguém. Obrigatória em toda Missão. |
| **Versão de 3 minutos** (`short`) | Variante curta do Núcleo: Microlição resumida e os Itens que o pack lista em `short_slots`. A versão completa é `full`. As duas contam como Lição concluída (RN-02). |
| **Versão retirada** | Versão de Template que continua registrada e carregável, para reproduzir e recorrigir tentativas já feitas, mas da qual nenhum Item novo é gerado (RN-34b). |
| **Versículo-chave** (`key_verse`) | Um único versículo, ou trecho curto, destacado na História com referência estruturada (RN-51). Sem licença, aparece em redação própria fiel, com a marca "(adaptado)" e a referência (F-09, RN-53). |
| **Veto** | Poder do Revisor judeu sobre conteúdo judaico, incluindo a Cabala: sem a assinatura `jewish`, o bloco não é publicado; um pedido de mudança dele num PR reprova o check `review-approvals`; uma assinatura retirada despublica o bloco no build seguinte (RN-54, RN-59). |
| **Visitante** | Pessoa que usa o app sem Conta. Tudo fica no aparelho até "Guardar minha árvore". O servidor não recebe nenhum dado de aprendizagem, fé ou reflexão do Visitante. (A plataforma registra o download do app e dos packs, com IP e horário, como em qualquer site; ver RN-75.) |
| **XP** | Pontos de prática. Inteiros, não gastáveis, sem níveis nomeados. Medem prática feita, não valor pessoal. **Congelados no MVP** (decisão do fundador, 06/12/2026: "congelar, não remover"): não aparecem em nenhuma tela, não são calculados no aparelho e não são gravados no servidor (I48). O código e o schema ficam no repositório até decisão escrita do fundador. |

**Termos proibidos na interface** (lista verificada por lint, etapa E4; a fonte executável é `content/lint/terms.yaml`, com expressão exata, escopo e exceções, RN-58a): "Seeds", "Sementes" como moeda, "streak", "sequência perdida", "nível" com nome (Semente, Aprendiz, Explorador, Construtor, Transformador, Mentor, Legado), "Duolingo", "PNL", "neuroplasticidade", "reprogramar a mente", "treino cerebral", "QI", "domine seus medos", "combater a raiva", "mindfulness cristão", "fariseu" como sinônimo de hipócrita, "Deus promete" ligado aos textos da RN-50, as frases de pressão sobre perdão marcadas **L** em RN-101.
**Acréscimos da Revisão 3** (mesmo lint, mesmo arquivo): em toda a interface e em todo conteúdo, "XP" (I48), "vidas", "game over", "derrota", "você perdeu", "bloqueado", "trancado", "moeda", "moedinha", "gema", "ouro", "baú", "raro", "sorte", "surpresa!" como anúncio de prêmio, "nível" seguido de número ou nome, "gênio", "melhor amigo", "senti sua falta", "segredo", "só entre nós", "número da sorte", "seu número", "número sagrado", "vibração"; "você está no", "você é do" e "seu nível" seguidos de rótulo de Dificuldade ("Primeiros passos", "Caminhando", "Indo longe"), porque os rótulos são da Trilha, não da pessoa (MJ-6). O escopo exato e as exceções (ex.: "segredo" numa Microlição de golpe adulto que ensina "golpista pede segredo") ficam em `content/lint/terms.yaml`. Nomes proibidos de Região, Trecho, Guardião e Dia: RN-141. Termos proibidos nas falas de Guia: RN-121.

**Colisões de nome resolvidas (Revisão 3).** "caderno" (texto livre do Espaço pessoal) × "Caderno de descobertas" (sempre por extenso). "Mapa" × "Mapa das Sefirot" × "mapa de apoio" (os dois últimos sempre por extenso). "Guardião" (chefe; código `boss`) × "Responsável" (código `guardian_profile_id`). "Guia" (personagem) × "Orientação ao Responsável" (documento de r). "mundo" (fala do fundador, f, c) = "Região" ou "Trecho" neste documento; "mundo" pode ser palavra de interface **[H]**. "Perfil criança" (fundador, x) = "Perfil de menor". "Jardim" é termo de sentido único (o lugar da fé): não nomeia Região, Trecho, Guardião nem Dia (RN-141, MJ-13) **[D2]**.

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

**Medida de sucesso:** a pessoa age fora da tela e precisa cada vez menos do app. Desde a Revisão 3, o app também pode ser prazer (decisão 6 do fundador, 06/12/2026). A leitura é "querer, sim; precisar, não", com a regra "prazer dentro, nenhum anzol fora" (I46), que vale para todo desenho. A frase "O Evolum pode ser uma alegria, nunca uma dependência" é FJ-04. **Padrão [F]:** a frase não entra em nenhum texto de interface nem no manifesto até a assinatura; I46 vale desde já.

### 2.2 Princípios invioláveis

Os princípios abaixo valem para todo código e todo conteúdo. Eles se dividem em dois níveis (m X1):

- **Nível 0:** bloqueia o build. Cada um tem pelo menos um teste automatizado nomeado na etapa indicada (§10).
- **Nível 1:** checklist obrigatório de PR e de editorial. Não tem teste automatizado completo.

| Código | Princípio | Nível | Teste ou verificação |
|---|---|---|---|
| **I1** | Nenhum conteúdo é bloqueado por dinheiro, moeda ou desempenho. Todos os Dias da Trilha ficam abertos. Filtrar Trilhas pela Faixa etária do Perfil é **proteção, não bloqueio**: não fere I1. Entre as Trilhas visíveis a um Perfil, todo Dia publicado abre, sem depender de Dia anterior, de Guardião ou de Prova de porta. | 0 | E4: schema não aceita campo de bloqueio; J3: teste de rota (todo `/day/[n]` publicado da Trilha ativa responde e abre); J6: nenhuma Parada tem estado bloqueado; J8: o filtro só usa `audience`; E8 (quando retomada): teste de rota no servidor |
| **I2** | Sem streak punitivo, vidas, ligas, ranking, escassez falsa, autoplay, confirmshaming. | 1 | Checklist de PR (lista de c §10.2) |
| **I3** | Sem recompensa variável ou aleatória. | 0 | J6: `content:check` recusa campo de acaso (I40); J5 e J6: teste de propriedade de `projectTree` e `projectMap` (mesma sequência de fatos, mesmo resultado); o teste de valores fixos de `rewards.ts` continua verde, congelado (I48) |
| **I4** | Retorno sem perda e sem culpa. Descanso escolhido conta como dia praticado. | 0 | E13: teste E2E dos 30 dias **[D2]** |
| **I5** | A Árvore nunca regride, murcha, seca nem mostra desequilíbrio. Nenhum número é renderizado na Árvore nem no Mapa, fora da lista acessível. O teste de propriedade é **um só** para a Árvore e o Mapa (com I38). | 0 | J5 (Árvore, feito) e J6 (Mapa): 1.000 sequências aleatórias de fatos; zero fatos → Água presente; teste de componente sem dígito no SVG |
| **I6** | As Sefirot aparecem só no Mapa das Sefirot e nos Blocos da tradição judaica assinados por `jewish`. Nunca entram no progresso, na Árvore, no servidor, em métricas, em XP ou em notificações. Nenhum conteúdo se liga a uma Sefirá lateral sozinha nem a Keter. Nomes divinos, escrita hebraica decorativa, ritos e práticas sobre as Sefirot ficam fora. Nenhuma leitura cristológica das Sefirot **[F-03, d1]**. | 0 | RN-80 a RN-95, com os testes de E1, E4, E10, E11 e E17; o resto (qualidade do texto, dois polos na mesma unidade, desenho) é checklist editorial sob Veto `jewish` |
| **I7** | Nenhuma recompensa, métrica individual, notificação de cobrança ou KPI ligado à fé. A Camada de fé é sempre visível (F-05), nunca é condição de acesso e nunca gera XP. Na projeção, fato de bloco `confessional`, `estudo_fe` ou `pratica_fe` nunca faz nascer Galho, Folha, Parada feita, Descoberta nem Tesouro; abrir um Bloco de fé nunca gera fato do Mapa. "Sempre visível" vale para Perfil adulto. No Perfil de menor, a Camada de fé segue RN-130 (duas chaves; a escolha é do Responsável, nunca do menor) **[D2]**. | 0 | J5 e J6: teste de propriedade com fatos de fé; teste de unidade do montador de fatos do Mapa em `apps/web`; o gate de RN-05 continua no código congelado; E15 (quando retomada): nenhum evento de `estudo_fe`/`pratica_fe` chega ao servidor **[D2]** |
| **I8** | Sem peso, IMC, calorias, dieta, jejum alimentar, meta de água, recompensa por corpo ou ingestão. | 1 | Lint de termos + checklist editorial |
| **I9** | Sem promessa de cura, prosperidade, inteligência, QI, "neuroplasticidade" ou "frequências". | 1 | Lint de termos + `promise_disclaimer` (RN-51) |
| **I10** | "Preciso de ajuda agora" sempre visível, sem login e offline. "Sair agora" nas telas de crise e violência e em todas as telas da Lição de perdão. | 0 | E5: teste E2E offline sem conta; E11: P6 (RN-103); J6: durante uma troca de tela animada, um clique em "Preciso de ajuda agora" abre a ajuda (Playwright clica no meio da transição; RNF-18 item 7, IJ-11); J10: versão por faixa (I36) |
| **I11** | Fé, emoção, saúde, perdão e reflexão ficam só no aparelho: o que a pessoa sente, escolhe, escreve, ora ou lê na Camada de fé nunca sai dele. O pack é idêntico para todos. Nenhuma URL, query string, cabeçalho, pedido de áudio, passagem pelo middleware ou evento de observabilidade revela que a pessoa abriu um bloco de fé, de emoção, de cuidado, o Mapa das Sefirot, as telas do Protocolo P (Aviso, Portão de segurança, tela 2, carta não enviada) ou o Bloco opcional do Dia 16, nem qual botão tocou nelas (§8.6, §8.9). **Limite declarado:** com Conta, o servidor conhece, em **todo** Dia, inclusive o 16, o número do Dia, a tentativa dos Itens `knowledge` do Núcleo e o Status de missão (§8.6 item 4, RNF-06, RN-102). Isso é conceito aprendido e ação marcada, não emoção nem fé. | 0 | E11: teste E2E que inspeciona **corpo, URL, query e cabeçalhos** de toda requisição, com e sem sessão (lista de ids sensíveis definida em §8.6, "Testes"); E5: `matcher` do middleware e teste de que o check-in não gera evento no Sentry; E4: hash do pack não varia por preferência; E4: RN-101 regra 14 (Dia 16 sem áudio humano) |
| **I12** | Se o app pergunta, precisa saber responder: nenhuma pergunta aberta que provoque revelação de risco; nenhuma escala clínica. | 0 | E4: lint que rejeita campo de texto livre fora da lista permitida (RN-63) |
| **I13** | Todo bloco factual ou bíblico tem `reference`, `tradition`, `layer`; relações entre tradições nunca são `equivale_a`. | 1 | Schema Zod (E4) cobre a parte automatizável |
| **I14** | Conteúdo de domínio sensível só é publicado com assinatura do Revisor daquele domínio. Conteúdo judaico, incluindo a Cabala, só com assinatura `jewish`, sob Veto (F-13). | 1 (vira 0 no CI de conteúdo) | E4: CI recusa publicação sem assinatura; check `review-approvals` por domínio (RN-59) |
| **I15** | IA não gera versículo nem citação, não publica, não diagnostica. O fluxo funciona sem IA. A correção de matemática é código determinístico. | 0 | E1: lint de dependências proíbe SDKs de LLM; E3: testes do motor |
| **I16** | O cliente nunca envia valor de XP. O ledger é append-only imposto pelo banco, congelado (I48). Idempotência por constraint. O cliente nunca envia estado de progresso (Árvore, Domínio, Folha, Parada, Tesouro): envia fatos, e o servidor recorrige. | 0 | E2: testes contra Postgres real (continuam verdes); E8 (quando retomada): payload de sync sem campo de estado |
| **I17** | Conta e produto público só para 18+. Perfil de menor só existe no aparelho, criado de dentro de um Perfil adulto do mesmo aparelho, protegido por PIN (I47), e só com o Modo família ligado. O build de produção tem o Modo família desligado. A declaração 18+ é pedida na entrada, antes da primeira Lição, e de novo ao criar Conta (RF-04). Na entrada, "Tenho menos de 18" nunca leva a uma Lição: sem Modo família, mostra "O Evolum ainda não atende menores de 18 anos."; com Modo família, mostra "Peça a um adulto deste celular para criar o seu Perfil." Nas duas, "Preciso de ajuda agora" continua a um toque. **Nenhum código de Perfil de menor antes da assinatura de FJ-01.** | 0 | E6: teste E2E da declaração na entrada (ajustado em J8); J8: E2E sem a flag, nenhum caminho cria Perfil de menor; o build de produção falha se `NEXT_PUBLIC_FAMILY_MODE` for verdadeiro; teste de tipo `linked_user_id: null` em Perfil de menor; E7 (quando retomada): registro sem 18+ → 403 |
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
| **I28** | Modo calmo disponível. O Modo calmo também desliga as animações do Mapa e do Guardião (RNF-18). | 0 | E13: teste E2E; J6: com Modo calmo e com `reducedMotion: "reduce"`, `document.getAnimations().length === 0` e zero chamadas a `requestAnimationFrame` no Mapa e no Guardião |
| **I29** | A fonte judaica fala por si; sem supersessionismo; sem "fariseu" pejorativo; nenhuma frase do tipo "e Jesus completou isso" depois de uma fonte judaica. | 1 (parte automatizável é Nível 0 em RN-89) | Checklist + Veto do Revisor judeu (F-13) |
| **I30** | Tempo de tela nunca é métrica de sucesso. | 1 | Revisão das views de métricas (E15) |
| **I31** | Nenhum conteúdo demoniza outra religião, incluindo as de matriz africana (m B1). | 1 | Checklist editorial |
| **I32** | Nada, dentro ou fora do app, é condicionado à fé, à presença em culto ou ao desempenho, inclusive nos parceiros (m L2). | 1 | Termo de parceria (§12) |
| **I33** | Não existe moeda no MVP. Não há carteira, loja, produto nem pedido no código (m acordo 14). | 0 | E1: teste de arquitetura que falha se algum **nome exato** de tabela, coluna de tipo, segmento de rota ou rota de API, comparado por fronteira de palavra (`snake_case` e `kebab-case` separados em palavras), for um destes: `wallet`, `shop`, `store`, `product`, `order`, `purchase`, `coin`, `seed_balance`. Por isso a tabela de eventos chama `app_event` e o tipo de Item "ordenar" chama `sequence`. Coluna de ordem chama `position` (nunca `sort_order` nem `display_order`), regra escrita no `AGENTS.md` |
| **I34** | Aprender com todos (regra fundamental, §2.1): nenhum texto trata o aprendiz como inferior; o conteúdo valoriza aprender com o outro e a escuta; aprender com todos não é adorar com todos (F-02 continua valendo). | 1 | Checklist editorial e de conselho; texto de missão no manifesto (E0) |
| **I35 · Menor fora do servidor** | Perfil de menor não gera nenhuma requisição com dado do Perfil: sem Conta, sem `sync_queue`, sem `learning_event`, sem `app_event`, sem Sentry, sem contador de ajuda (RF-39). `lib/api/authed.ts` recusa qualquer chamada com Perfil de menor ativo. Vale também quando outro Perfil do mesmo aparelho tem Conta ligada: a sincronização do adulto nunca leva nada do menor (AJ-03). | 0 | J8: E2E no molde de I11 com Perfil de menor (Lição, Mapa, Guardião, Caderno de descobertas, ajuda, Mochila), inspecionando corpo, URL, query e cabeçalhos de toda requisição; teste de unidade: `sync_queue` nunca recebe escrita com Perfil de menor ativo. E7 (quando retomada): o mesmo E2E com um Perfil adulto com Conta no mesmo aparelho |
| **I36 · Ajuda por faixa** | "Preciso de ajuda agora" continua sempre visível, offline e sem login para todas as idades (I10 sem exceção). A versão (6–12, 13–17, adulto) é escolhida no aparelho pela Faixa etária do Perfil ativo, na mesma URL e sem parâmetro. A versão de menor é **uma tela só**: a frase do adulto de confiança, com exemplos de adultos de fora de casa, e os números na mesma tela, nunca um passo antes dos números (AJ-05, FJ-25). Nenhum personagem aparece nela. Nada é registrado na abertura, nem para o Responsável. Nenhuma trava de Perfil (RF-50) e nenhum PIN se aplicam ao botão. | 0 | J10: E2E offline com um Perfil de cada faixa; teste de renderização sem componente de Guia; abrir a ajuda não grava nada no IndexedDB e não faz requisição com Perfil de menor; a trava de saída (RF-50) não intercepta o botão |
| **I37 · Conteúdo por faixa** | Dia de Trilha cujo `audience` contém alguma Faixa de menor não pode ter: `topics` `perdao`, `emocao`, `relacao`, `luto`, `corpo`; `topics` `golpe` se o `audience` contém `child_6_9`; `topics` `golpe` em `child_10_12` fora do escopo "desconfie de quem pede senha ou foto" (`scam_scope: password_or_photo`); nenhuma `sensitive_flag`; `content_warning`; Protocolo P; `safety_gate`; campo de texto livre; check-in; Bloco opcional de fé enquanto `child_faith_enabled` for falso (RN-128). Filtrar por idade é proteção, não bloqueio (I1). | 0 | J11: `content:check` com uma fixture por regra; o player não abre Dia de outra faixa por URL direta com Perfil de menor ativo |
| **I38 · Mapa sem tranca, sem progresso próprio e sem regressão** | O Mapa é projeção pura (`projectMap`) dos mesmos fatos que a Árvore lê e não guarda estado. O tipo não tem estado bloqueado: toda Região e toda Parada abrem desde o primeiro dia. Parada feita nunca volta a nova; Tesouro guardado nunca some; página do Caderno de descobertas nunca some. Nenhuma névoa esconde conteúdo; a Descoberta é só visual. Nenhum "Região concluída" como selo, medalha ou contador. | 0 | J6a (feito): `NodeState` sem `locked`, propriedade de `projectMap`; J6: o mesmo teste de propriedade de I5 (Árvore e Mapa juntos); nenhuma Parada renderiza cadeado |
| **I39 · Guardião sem perda** | O Guardião não tem vidas, energia, cronômetro, derrota, *game over* nem bônus. Pode ser pulado, repetido e retomado. Conta como qualquer Lição para Galho e Domínio; nada a mais. É problema ou armadilha, nunca pessoa, povo, pecado, emoção, demônio ou figura bíblica; na Região adulta pode representar um golpe como mecanismo, nunca o golpista como pessoa (AJ-10, AJ-11, FJ-22). Não existe Guardião em Dia de fé, de emoção, de cuidado ou com `sensitive_flags`. | 0 (schema e componente) + 1 (texto) | J6: schema do Guardião sem campos de vida, tempo ou pontuação; componente sem contador; `content:check` recusa `boss_day` em Dia `confessional`, de `ethos` ou com `sensitive_flags`; checklist editorial D2-J1 |
| **I40 · Tesouro e Descoberta fixos** | Tesouro e Descoberta são ids fixos declarados no conteúdo, iguais para todos, anunciados antes (o Tesouro, no Mapa e no início do Guardião) e entregues por **conclusão**, nunca por acerto. Nenhum campo `chance`, `probability`, `random`, `weight`, `rarity` em arquivo de conteúdo. O Tesouro não é moeda, não se acumula como número, não se troca e não abre nada. | 0 | J6: `content:check` recusa campos de acaso; Guardião concluído só com "Não sei" guarda o Tesouro; I33 inalterado |
| **I41 · Sem coleção com lacuna e sem comparação** | O Caderno de descobertas mostra só o que foi achado: nenhum "X de Y", porcentagem, silhueta nem espaço vazio. O que cada Trecho guarda é anunciado no Mapa, não como buraco no Caderno. Nenhuma tela, **inclusive o seletor de Perfil**, põe o progresso de dois Perfis lado a lado ou mostra progresso de outro Perfil (exceto a visão do Responsável, RF-51, de um Perfil só). Nenhum *autoplay* da Parada seguinte. | 1; 0 onde há teste | J6: Caderno de descobertas sem contador; J8: seletor de Perfil só com apelido e cor; checklist de UI e de arte |
| **I42 · Falas declaradas** | Toda fala de personagem declara a camada: `source` (paráfrase com `reference`), `biographical` (fato com `fact_ref`) ou `imagined` (com o rótulo "fala imaginada"). Texto entre aspas atribuído a pessoa real só com `reference`. Lint de termos proibidos nas falas (RN-121). Nenhuma fala gerada por IA (I15). | 0 (schema e lint) + 1 (fidelidade) | J7: schema exige `speech_kind`; lint sobre `guide_lines`, com fixture por termo; checklist do Revisor `history` |
| **I43 · Personagem fora do sensível** | Guia não aparece nas telas de ajuda, crise, violência, perdão, check-in, Camada de fé, Mapa das Sefirot nem Protocolo P. Não fala de Deus, alma, destino ou culto; não pergunta sobre a vida, a casa, a família, a escola ou os sentimentos de quem joga; não fala de quem vale mais. | 0 (renderização) + 1 (texto) | J7: teste de renderização; regra 12 de §8.5; checklist D2-G1, D2-G5 |
| **I44 · Fé fora do jogo** | A Camada de fé não é Região nem Trecho e não tem Guardião, Tesouro, Descoberta, humor de cena, efeito sonoro, contagem, selo ou progresso. A decisão 6 do fundador (entretenimento) não se aplica a ela. No Mapa, o Jardim fica junto da Árvore, no coração do Mapa, sem objetivo, sem número e sem acender com as Paradas (glossário "Jardim"). A visão do Responsável não mostra nada de fé, emoção, Espaço pessoal, Caderno de descobertas nem ajuda. | 0 (schema e visão do Responsável) + 1 (desenho) | J6: schema recusa `boss_day`, `treasure` e `discovery` em Dia ou bloco `confessional`; RF-42 CA8; J8: teste da visão do Responsável |
| **I45 · Conhecer sem revelar** | A Mochila só pergunta interesses e objetivos de listas fechadas e oferece a Prova de porta opcional sem nota. A Faixa etária é escolhida pelo adulto, nunca por data de nascimento. Nunca pergunta humor, família, casa, escola difícil, diagnóstico, fé, renda ou saúde. Nenhuma opção de objetivo sinaliza risco. Tudo fica no aparelho, também com Conta. | 0 | J9: lint das listas fechadas (`content/subjects.yaml`, `content/goals.yaml`) contra termos proibidos; teste de rede igual ao de I11 durante a Mochila |
| **I46 · Prazer dentro, nenhum anzol fora** | Nenhuma recompensa, texto ou estado depende de dias consecutivos, de ausência, de tempo de uso ou de abrir o app. Nenhum evento por tempo limitado, conteúdo que some ou prêmio por entrar. Toda sessão tem Fim natural; toda Trilha é finita. Tempo de sessão, aberturas e retenção (D1, D7, D30) nunca são meta, KPI ou critério de sucesso, em nenhum relatório (reforça I30). | 0 (partes) + 1 | J5 e J6: `projectTree` e `projectMap` dão o mesmo resultado para a mesma sequência de fatos com qualquer intervalo de datas entre eles; E15 (quando retomada): nenhuma view de `insights` tem coluna de duração de sessão; checklist de PR e de arte: "se a pessoa fechar o app e só voltar daqui a um mês, ela perdeu algo ou sente que deve algo?" |
| **I47 · PIN no Modo família** | Com o Modo família ligado, todo Perfil adulto do aparelho tem bloqueio por PIN. O mesmo PIN protege criar, sair, ver e apagar Perfil de menor. Modelo de ameaça e "Esqueci o PIN": RN-147. (Antecipa a parte de bloqueio de RN-71; a cifragem continua P.) | 0 | J8: E2E: Perfil de menor não abre Perfil adulto sem PIN; criar Perfil de menor exige PIN definido |
| **I48 · XP congelado, sem leitor** | XP não aparece em nenhuma tela, para nenhum Perfil, com ou sem Modo calmo. Nenhum fluxo grava XP: nenhuma rota, cron ou job grava em `reward_grant`, `ledger_entry`, `xp_balance` ou `daily_xp`, e o aparelho não calcula XP. Nenhuma view, painel ou relatório lê essas tabelas. O schema de XP, as migrations e `rewards.ts` ficam no repositório, sem uso fora do próprio pacote e dos seus testes. Descongelar exige decisão escrita do fundador e ADR; "métrica interna" nunca é motivo (AJ-06). | 0 | J2 (feito): E2E que percorre todas as telas (com e sem Modo calmo) e falha se encontrar o texto "XP"; regra `xp-frozen` do `dependency-cruiser` (§8.5 regra 10) com `tests/architecture/i48-xp-frozen.test.ts`; teste de arquitetura: nenhuma referência às quatro tabelas fora de `packages/economy/src/infra` e de `packages/db/migrations`; não existe rota `api/cron/reconcile` |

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

Fora do recorte da missão: menores de 18 anos; o próprio fundador como usuário-alvo (a §2, g §2.1). Menores só usam o Evolum no teste familiar, pelo Modo família (I17); o que eles fazem não mede o Evolum (RN-134).

**Personas do teste familiar (Revisão 3; fora do recorte da missão).**

| Código | Persona | O que precisa | Barreiras que o produto trata |
|---|---|---|---|
| **P7** | Criança leitora, `child_6_9` (no teste, 8 e 9 anos) e `child_10_12` | Sentir que está numa aventura; entender sem pedir ajuda a cada tela | Frase curta, áudio, alvo grande, "Não sei" sem vergonha, Guardião que não pune |
| **P8** | Jovem, `teen_13_17` | Ser tratado como capaz; desafio de verdade | Trilha jovem e adulta (`raciocinio-caminhos`); nada infantilizado |
| **P9** | Responsável | Confiar no que a criança vê; saber se ajudou, sem vigiar | Nada sai do aparelho; visão de leitura do caminho (RF-51) |
| **P10** | Família testando (o fundador como operador) | Aprender o que funciona antes do público | Pré-registro, segundo observador, leitura por alguém de fora (J14) |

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
- CA4 (Revisão 3): o Visitante adulto começa com `active_path = renovar-a-mente`; a Mochila vem depois da primeira Lição (RF-47). Teste em J3 e J9.

**RF-03 · Onboarding em três telas · F**
**Revisão 3:** a tela 1 fica (leitura e letra), antes do Dia 1. As telas 2 e 3 são substituídas pela Mochila (RF-47), depois da primeira Lição. A pergunta aberta "O que você gostaria que mudasse na sua vida?" continua, opcional, como última tela da Mochila do adulto (só no aparelho, CA2). `Prefs.focus` deixa de existir; `daily_minutes` fica. CA1 a CA3 continuam; CA4 sai. Etapa: J9. O texto abaixo vale até J9.
A tela 1 aparece antes do Dia 1, porque muda a forma de ler a Lição. As telas 2 e 3 e a pergunta aberta aparecem **depois** do fim da primeira Lição e antes da oferta "Guardar minha árvore". Motivo: proteger a meta de 2 minutos até o primeiro Item (RF-02 CA3) **[H, validar na fase 0]**.
Telas: (1) "Como prefere aprender?" [Ouvir e ler] [Só ler] + tamanho de letra A / A+ / A++ com prévia; (2) "O que você quer melhorar primeiro?" (uma escolha, mudável depois: Contas do dia a dia, Dinheiro e golpes, Lidar com emoções, Conhecer a Bíblia, Ainda não sei); (3) "Quanto tempo por dia?" (3 min, 5 min, 10 min, Varia). Depois, uma pergunta aberta opcional: "O que você gostaria que mudasse na sua vida?".
- CA1: Não há pergunta sobre religião, renda, saúde, humor, sono ou estresse.
- CA2: A resposta aberta fica só no aparelho e reaparece no Dia 21 (P).
- CA3: Cada tela tem "Pular".
- CA4: A escolha da tela 2 não muda a ordem da Trilha no MVP. Ela só personaliza a frase de abertura da tela Hoje **[H]**.

**RF-04 · Confirmação de idade · F**
A declaração acontece em dois momentos:
1. **Na entrada**, depois de "Começar agora" e antes da primeira Lição: "O Evolum é para pessoas com 18 anos ou mais." Botões [Tenho 18 anos ou mais] e [Tenho menos de 18]. A segunda opção mostra, sem Modo família, "O Evolum ainda não atende menores de 18 anos."; com Modo família, "Peça a um adulto deste celular para criar o seu Perfil." Nas duas, o botão "Preciso de ajuda agora" (I17). A declaração fica só no aparelho, no Perfil.
2. **Ao criar Conta**, a pessoa marca "Tenho 18 anos ou mais". Sem a marca, a Conta não é criada.
- CA1: Teste E2E: sem a marca, o botão "Criar conta" fica desativado e o endpoint de registro recusa com 403.
- CA2: Não se pede data de nascimento.
- CA3: Teste E2E: quem toca em [Tenho menos de 18] não chega a nenhuma Lição; a tela de ajuda continua acessível.
- CA4: Se a declaração na entrada é suficiente para o Visitante é pergunta do jurídico (E-09 **[V]**). Até a resposta, implementa-se como descrito acima.
- CA5 (Revisão 3): com Modo família, a tela mostra o botão de ajuda e nenhum botão que crie Perfil sem PIN de adulto. Teste em J8.

**RF-05 · Guardar minha árvore (criar Conta) · F**
Depois do fim da primeira Lição (e das telas 2 e 3 do onboarding), o app oferece "Quer guardar sua árvore? Crie sua conta." Opções: Google e código por e-mail (a pessoa digita no app o código de 6 dígitos que recebeu; o mesmo e-mail traz um link como alternativa). Ao **criar** uma Conta nova, a fila local do Perfil sincroniza (RF-30). Ao **entrar** numa Conta que já existe ("Já tenho conta") com fila de Visitante pendente, o app pergunta "Juntar o que você fez neste celular à sua conta?" [Juntar] [Não juntar]. O botão em destaque é "Não juntar". "Não juntar" descarta a fila de tentativas e status de missão pendentes e mantém o Espaço pessoal do Perfil (§8.7).
- CA1: Depois de criar a Conta, recarregar a página mostra a mesma Árvore (Revisão 3: sai "o mesmo XP", I48).
- CA2: A sincronização da fila do Visitante gera um único `attempt` por tentativa (teste de integração com retry duplicado). (Revisão 3: sai "gera XP exatamente uma vez".)
- CA3: Dados do Espaço pessoal e da Camada de fé **não** sincronizam (teste de rede).
- CA4: A tela de login não tem CAPTCHA cognitivo e aceita colar e gerenciador de senhas (WCAG 3.3.8).
- CA5: Teste E2E: o código de 6 dígitos, digitado no PWA instalado, cria a sessão no próprio PWA (não no navegador do app de e-mail). Teste manual em Android com Gmail antes de E19.
- CA6: Teste E2E: "Já tenho conta" com fila pendente e escolha "Não juntar" não envia nenhuma tentativa ao servidor.
- CA7: O código de 6 dígitos vale 10 minutos e aceita no máximo 5 tentativas de verificação. Na 6ª, o código é invalidado e a pessoa pede outro. Teste de integração (N11) **[V opção do plugin, E-07]**.
- CA8: O login com Google no PWA instalado volta ao próprio PWA com sessão criada. Teste manual em Android real antes de E19 (N14).
- CA9: Antes de ligar uma Conta a um Perfil, o app procura o `user_id` nos outros Perfis de `evolum-meta`. Se achar, recusa com "Esta conta já está em outro perfil deste celular." e encerra a sessão (§8.7, N2).
- CA10 (Revisão 3): com Perfil de menor ativo, a oferta não aparece (I35, RN-127). Teste em J8.

**RF-06 · Perfis do aparelho e PIN · F (PIN cifrado: P)**
O aparelho pode ter vários Perfis. Cada Perfil tem apelido, Espaço pessoal próprio e PIN opcional de 4 a 6 dígitos.
- CA1: Trocar de Perfil não mostra nenhum dado do Perfil anterior.
- CA2: A tela de PIN explica, em uma frase, o que o PIN protege e o que não protege (m L5). Texto de partida: "O PIN impede que outra pessoa abra seu espaço neste app. Ele não protege contra quem copia os dados do celular com ferramentas técnicas." (modelo de ameaça em RN-71).
- CA3 (P): com PIN ativo, o Espaço pessoal fica cifrado (RN-71). Se a etapa E12 provar inviabilidade no aparelho de referência, o CA3 cai e o CA2 continua valendo.
- CA4 (reescrito na Revisão 3): não existe tela que mostre dados de dois Perfis lado a lado; o seletor de Perfil mostra só apelido e cor (I41). A visão do Responsável (RF-51) mostra um Perfil de menor só, em leitura.
- CA5: Trocar de Perfil encerra a sessão da Conta no servidor e apaga o cookie (§8.7). Teste E2E: depois de trocar do Perfil 1 (com Conta) para o Perfil 2, nenhuma requisição do Perfil 2 recebe resposta autenticada da Conta do Perfil 1.
- CA6: Um Perfil liga-se a no máximo uma Conta. Entrar com outra Conta num Perfil já ligado é recusado com a mensagem "Este perfil já está ligado a outra conta. Crie outro perfil."
- CA7: Troca de Perfil sem rede: o app grava `pending_logout` em `evolum-meta`. Enquanto ele existir, o cliente não faz nenhuma chamada autenticada, só o logout, que tenta de novo quando a rede volta (§8.7 item 7). Teste E2E: trocar de Perfil em modo avião, voltar a rede, e o Perfil 2 não recebe resposta autenticada (N2).
- CA8 (Revisão 3): com Modo família, todo Perfil adulto tem PIN (I47); um Perfil adulto sem PIN é levado a criar o PIN antes de criar Perfil de menor. Teste em J8.

### 4.2 Navegação e telas principais

**RF-07 · Navegação · F**
Barra inferior com quatro abas, ícone e rótulo sempre visíveis: **Hoje**, **Aprender**, **Minha Árvore**, **Eu**. O botão "Preciso de ajuda agora" fica fixo no mesmo lugar em todas as telas.
- CA1: Alvos de toque de no mínimo 48 × 48 px.
- CA2: A barra não cobre o foco do teclado (WCAG 2.4.11).
- CA3 (Revisão 3): com Perfil de menor ativo, a barra e o botão de ajuda continuam iguais.
- **Revisão 3:** a aba Aprender mostra o Mapa (RF-42). Rótulo na interface: "Mapa" **[H, fase 0]**, trocado em J6; a rota `/learn` não muda. Teste em J6.

**RF-08 · Tela Hoje · F**
Mostra, nesta ordem: saudação neutra; um botão grande para a próxima Parada sugerida da Trilha ativa (RN-26); a Missão em andamento, se houver; a Constância semanal (RF-26); o Bloco opcional do Dia, se houver, com o rótulo "Opcional" (a Camada de fé é sempre visível para Perfil adulto, F-05).
- CA1 (reescrito na Revisão 3): nenhuma tela mostra XP (I48).
- CA2: A tela Hoje nunca mostra dias perdidos, atraso ou contagem regressiva.
- CA3 (Revisão 3): a Constância semanal não aparece em Perfil de menor **[H; r: menos placar para criança]**. Teste em J8.

**RF-09 · Aprender · F**
**Revisão 3:** substituído pelo Mapa (RF-42) em J6. A lista abaixo vira a **lista acessível** do Mapa. CA1 a CA3 valem por Trilha: `/day/[n]` é estático para `n` de 1 a `MAX_DAY_NUMBER` (30); o Dia aberto é o da Trilha ativa; sem pack, "Em breve". Com `n` acima do `day_count` da Trilha ativa, a página responde 200 e mostra "Este caminho tem {k} Paradas." com o link "Ver o Mapa" (até J6: "Ver Aprender") (MJ-3, J3).
Lista todos os Dias da Trilha em ordem, com título, Eixos e estado (não iniciado, em andamento, concluído). Todos os Dias abrem.
- CA1: Um teste confirma que a rota de cada Dia **publicado** responde 200 para Visitante e para Conta, sem depender de Dias anteriores (I1).
- CA2: Um Dia ainda não publicado (na fatia, o Dia 5 e os Dias 9 a 21) aparece como "Em breve", responde 200 e não tem conteúdo. Ele não é "bloqueado": não existe.
- CA3: As rotas `/day/[n]` são estáticas, geradas no build para `n` de 1 a `MAX_DAY_NUMBER` (30, desde J3), publicados ou não. Sem pack, a página mostra "Em breve" (§8.6, N8).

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
- CA2: **Suspenso (Revisão 3, I48).** Era: "Fazer uma Revisão gera XP pela RN-03". A Revisão avança agenda e Domínio como antes, sem XP.
- CA3: Praticar só oferece Competências revisáveis que a pessoa já praticou. Ele avança a agenda só se a Competência estava devida (`next_review_on <= hoje`); o servidor confere (RN-29a, N5).

**RF-14 · Fim da Lição · F**
**Substituído por RF-54 (Fim natural) na Revisão 3; feito em J2.** O texto antigo ("+{n} XP por concluir a lição", "Por que ganhei isso?", "Por hoje está ótimo.", XP "guardado neste celular") não vale mais (I48).

### 4.4 Missão e Árvore

**RF-15 · Missão · F**
Depois do Núcleo, o app mostra a Missão em até 2 linhas (o quê, quando, quanto tempo) e a Variante sem custo logo abaixo, com o mesmo destaque. A pessoa marca depois **[Fiz] [Tentei] [Não deu desta vez]**. Vale para Trilha cujo `audience` é só `[adult]`. Trilha cujo `audience` contém alguma Faixa de menor usa Convite, sem marcação (RN-129).
- CA1: O payload de status contém só `mission_code`, `status`, `client_event_id` e `occurred_at`. Nenhum texto (teste de schema e de rede).
- CA2: As três respostas mostram mensagens sem culpa. "Não deu desta vez" mostra "Tudo bem. A missão continua aqui quando quiser."
- CA3 (reescrito na Revisão 3): marcar a Missão não grava nada além do Status de missão (I48).
- CA4: A primeira marcação "Fiz" ou "Tentei" faz crescer uma Raiz (RN-12).

**RF-16 · Minha Árvore · F**
Mostra Água (desde o primeiro uso), Raízes, Galhos, Folhas e o Jardim. Toque num Galho mostra as Competências do Eixo, o que já foi praticado e o botão Praticar. Há uma **lista acessível equivalente**, com o mesmo conteúdo em texto. No pé da tela, um link discreto: "De onde vem a imagem da árvore" (RF-40), só quando a página tem pelo menos um bloco publicado (RF-40 CA5).
- CA1: Nenhum percentual, nota ou ranking.
- CA2: Nenhum estado visual de murcha, seca ou desequilíbrio (I5).
- CA3: O Jardim não mostra números nem contadores.
- CA4: A lista acessível é lida por TalkBack na ordem: Água, Raízes, Galhos, Folhas, Jardim.
- CA5: Uma Competência não revisável (RN-29) aparece no Galho como "praticada", sem lugar de Folha. A Árvore não promete Folha que a fatia não permite alcançar (N5).
- CA6: Nenhum nome de Sefirá nem Nó sefirótico aparece na Árvore (RN-94).
- **Revisão 3:** uma Árvore por Perfil, com todas as Trilhas do Perfil. Perfil de menor: RN-130. Feita no aparelho em J5 (`projectTree`, tela `/tree` com SVG provisório e lista acessível).
- CA7 (Revisão 3): nenhum número no desenho da Árvore fora da lista acessível (I5).
- CA8 (Revisão 3): tocar em "Ver de longe" leva ao Mapa (a mesma Árvore). Teste em J6.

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
- CA2: A Constância, a Árvore (sem contar o Jardim) e o Mapa são iguais para quem abre e para quem pula o Bloco opcional (teste E2E, E11). (Revisão 3: sai "o XP", I48.)
- CA6 (Revisão 3): "sempre visível" vale para Perfil adulto. No Perfil de menor, a Camada de fé segue RN-130 (duas chaves). A chave por Perfil só existe na tela do Responsável, atrás do PIN; o Perfil de menor não a vê. Ela não é a "opção de ocultar" proibida em CA1 e em §11 item 18 (IJ-14) **[D2]**.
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
- CA4: Cada exibição incrementa o contador anônimo `help_shown` (RF-39) quando houver rede, sem identificador de pessoa. Com Perfil de menor ativo, o contador não é enviado (I35; Revisão 3).
- **Revisão 3:** a versão da tela é escolhida pela Faixa etária do Perfil ativo (RF-52, I36). Sem Perfil (primeira visita), a ajuda mostra a versão adulta (MJ-10).
- CA5: A tela de ajuda abre como sobreposição, sem criar entrada no histórico do navegador e sem mudar a URL.
- CA6: A sobreposição aceita o parâmetro interno `section: violencia`, guardado só em memória (nunca na URL). Com ele, a ordem é: frase "O que acontece com você não é culpa sua. Você não precisa perdoar ninguém para pedir ajuda."; 190; Ligue 180; Disque 100; CVV 188; orientação (Delegacia da Mulher, CREAS, Defensoria Pública); o restante da tela; "Sair agora" (RN-100, **[r]**).
- CA7: Quando a sobreposição é aberta pelo botão "Isso acontece comigo" do Portão de segurança, ela recebe também o parâmetro interno `from: safety_gate`, só em memória, e mostra, depois da frase inicial, o botão [Ler "o que perdão não é"]. Esse botão mostra só a tela 2 e encerra a Lição sem Itens, sem Missão e sem efeito em Constância, XP ou Árvore (RN-100 item 2, P3). Aberta de qualquer outro lugar, a sobreposição não mostra esse botão.

**RF-24 · Check-in por botões · F**
Opcional, em "Eu" e no início das Lições de `ethos`, exceto em conteúdo com `topic: perdao`, onde o Portão de segurança ocupa esse lugar e o check-in não aparece (RN-100): "Como você está hoje?" com opções fixas: Bem · Mais ou menos · Mal · Estou pensando em me machucar ou não quero mais viver. A última leva direto à tela RF-23.
- CA1: Teste E2E do fluxo check-in → tela de ajuda roda no CI (r).
- CA2: A resposta não é armazenada em lugar nenhum.
- CA3: Nenhum evento de observabilidade (Sentry, logs) contém o texto do botão tocado (§8.9). Teste: tocar em cada opção e verificar que nenhum evento capturado contém o texto.
- CA4 (Revisão 3): com Perfil de menor ativo, nenhuma tela mostra check-in (r §2.2). Teste em J8.

**RF-25 · Sair agora, avisos e rodapé · F**
"Sair agora" leva imediatamente a uma tela neutra (uma Lição de números do Dia 1) com `location.replace`. Como as telas de crise e de ajuda são sobreposições que não criam entradas no histórico (RF-23 CA5), Voltar não as encontra. O navegador não permite apagar o histórico; o desenho evita criá-lo. Lições com `content_warning` mostram aviso antes, com "Pular sem perda".
- CA1: Depois de "Sair agora", o botão Voltar do navegador e o gesto de voltar do Android não retornam à tela de crise (teste E2E no navegador; teste manual no PWA instalado).
- CA2 (reescrito na Revisão 3): pular uma Lição avisada não altera Constância nem Árvore negativamente.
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
Interruptor em Preferências. Desliga sons, animações e o brilho das Paradas no Mapa em todo o app (Revisão 3: o XP já não aparece em tela nenhuma). Aplica-se por `html[data-calm="true"]` e tem o mesmo efeito de `prefers-reduced-motion: reduce` (RNF-18).
- CA1 (reescrito na Revisão 3): o texto "XP" não aparece em nenhuma tela, com ou sem Modo calmo (teste global de I48, J2, feito).
- CA2 (Revisão 3): com Modo calmo, nenhum elemento do Mapa e do Guardião tem animação ativa e nenhum laço de `requestAnimationFrame` roda. Teste em J6.
- CA3 (Revisão 3): `calm_mode` é do Perfil; `data-calm` é da página. Trocar de Perfil recalcula o atributo. Teste em J8: Perfil A com Modo calmo, troca para B sem, e o atributo some (MJ-17).

**RF-29 · Preferências de acesso · F**
Tamanho de letra, áudio ligado/desligado, alto contraste, economia de dados (sem áudio humano automático, sem imagens decorativas; respeita o cabeçalho `Save-Data`).
- CA1: Com economia de dados, nenhum arquivo de áudio é baixado sem toque explícito.
- CA2: O áudio de um Dia é baixado sempre como grupo completo (Núcleo, Missão e Bloco opcional), nunca por bloco (§8.6 item 6).
- **Revisão 3:** acréscimo "Efeitos de som", desligado por padrão em todos os Perfis (RN-133). CA3: sem toque explícito, nenhum som toca. Teste em J6.

### 4.8 Offline

**RF-30 · Offline e sincronização · F**
O service worker guarda o app shell, a tela de ajuda e **todos os packs publicados** (sem áudio; a fatia inteira cabe no orçamento de RNF-01). **O app não apaga** packs já abertos enquanto o Perfil existir, porque a Revisão espaçada de Itens autorais precisa do pack do Dia de origem. O navegador pode apagá-los quando falta espaço; por isso, depois da primeira Lição concluída, o app pede `navigator.storage.persist()` e grava o resultado só em `evolum-meta` (N6). Se o pedido for negado, a oferta "Guardar minha árvore" diz: "Este celular pode apagar o que está guardado aqui quando faltar espaço. Com uma conta, sua árvore fica guardada." Áudio é baixado sob demanda (RF-29). Tentativas e status de missão entram numa fila no IndexedDB, cada um com `client_event_id` (UUIDv7). A fila sincroniza quando há rede e Conta, em lotes de no máximo 100 eventos (§8.4).
- **Revisão 3:** manifesto v2 e todos os packs de todas as Trilhas publicadas, para todos os Perfis (RN-113). Perfil de menor não tem fila (RN-127).
- CA1 (reescrito na Revisão 3): uma tentativa feita offline, sincronizada duas vezes (retry simulado), gera um único `attempt`. (Sai "um único lançamento de XP", I48.)
- CA2: A interface mostra "Sem internet. Você pode continuar; vamos salvar quando voltar."
- CA3: O cache de packs é por hash; um pack novo não apaga o antigo.
- CA4: Depois de cada sincronização, o aparelho substitui `progress_cache` pelo estado que o servidor devolveu. O servidor sempre vence. Uma diferença para menos é mostrada sem animação de perda e sem mensagem (§8.8).
- CA5: O app pede armazenamento persistente uma vez, depois da primeira Lição concluída, e não pede de novo se negado. Medição do resultado nos 3 aparelhos de E17 (instalado e não instalado) **[V]**.
- CA4 (acréscimo da Revisão 3): `progress_cache` não guarda XP novo.
- CA6 (Revisão 3): a lista de packs baixados é a mesma para qualquer Perfil e qualquer Faixa etária. Teste em J3.

### 4.9 Turma e Facilitador

**RF-31 · Entrar numa Turma · F**
Em "Eu > Minha turma", a pessoa digita o código de 6 caracteres (alfabeto sem 0, O, 1, I, L). Pode sair da Turma a qualquer momento. Com o flag de ambiente `COHORT_CODE_REQUIRED=true` (piloto de usabilidade), o código é pedido ao criar a Conta, mas continua sendo possível usar como Visitante.
- CA1: Sair da Turma remove o vínculo no servidor.
- CA2 (Revisão 3): entrar ou sair não muda a Árvore nem o acesso ao conteúdo. Perfil de menor nunca entra em Turma.

**RF-31a · Semana da Turma · F**
O Facilitador marca em que Semana da Turma o grupo está (1, 2 ou 3). Para quem está na Turma, a tela Hoje mostra uma linha a mais: "Sua turma está na semana {s}: Dias {a} a {b}." A linha é sugestão. Ela não bloqueia Dias, não compara pessoas e não mostra atraso. O roteiro do Círculo baixado é o da Semana da Turma. **[H, validar na fase 0]**
- CA1: A linha não contém "atrasado", "atraso", "faltam" nem número de Dias que faltam.
- CA2 (Revisão 3): mudar a Semana da Turma não muda a Árvore nem o acesso.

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
- CA1: A exportação contém perfil, consentimentos, tentativas, status de missões, lançamentos de XP, formatura (P) e vínculo de Turma, isto é, todas as linhas ligadas ao `user_id` nos cinco schemas e nas tabelas de autenticação. Enquanto o XP estiver congelado (I48), as linhas de XP exportadas são vazias.
- CA2: A exclusão apaga todas as linhas da pessoa nos cinco schemas e nas tabelas de autenticação (`user`, `session`, `account`, `verification`) em até 24 horas e encerra as sessões. Cópias em backup do provedor de banco expiram no prazo de retenção do provedor; logs da plataforma e eventos de erro seguem a RN-75. O texto da política diz isso com essas palavras (RN-74).
- CA3: Um teste confirma que a pessoa A não lê nem exclui dados da pessoa B.
- CA4: A exclusão da Conta de um Facilitador segue a RN-78. Teste em E16: depois da exclusão, não há `cohort`, `cohort_member`, `circle_attendance` nem `cohort_weekly_snapshot` daquela Turma.

### 4.11 Avaliação e formatura

**RF-34 · Pré-teste e pós-teste · F (pré) / P (pós)**
O Dia 1 usa as questões 1 a 5 de p como aquecimento e pré-teste, sem nota exibida e com "Não sei". As questões 8, 9, 6 e 7 entram nos Dias 2, 4 e 8; a 10, no Dia 9. O Dia 21 aplica formas paralelas das 10 questões (mesmos Templates, outras Sementes de geração).
- CA1: O pack marca as posições de pré e pós (`assessment_role` por slot). O servidor deriva `answer.assessment_role` do conteúdo importado, nunca de um campo do cliente.
- CA2: A pessoa nunca vê pontuação de pré ou pós.
- CA3: O pré-teste pode ficar parcial (versão de 3 minutos, "Não sei", Dia não feito). A análise compara pré e pós por Item, só entre pessoas que responderam o mesmo Item nos dois momentos. A análise relata o *n* por Item (o Dia 8 tende a ser feito por quem persistiu; Revisão 3.1).
- CA4 (Revisão 3): o pré-teste continua só em `renovar-a-mente` (nenhum slot `pre` ou `post` em outra Trilha). A Prova de porta não é pré-teste: nenhuma resposta dela vira `answer` nem entra na fila (RN-125). Teste em J9.
- CA5 (Revisão 3.1): em slot com `assessment_role ≠ none`, a pista só aparece depois da primeira resposta (RN-144); no Dia 8, os slots `pre` ficam no Aquecimento, antes da moldura do Guardião (RN-145).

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

### 4.15 Jogo, Trilhas e Perfis de menor (Revisão 3 e 3.1)

Recorte: **F** (fatia) quando entra no protótipo jogável; os RF "só com Modo família" entram só depois de FJ-01 assinada.

**RF-42 · Mapa · F**
A aba Aprender mostra o Mapa. No Perfil adulto, a Árvore fica no centro e o Jardim junto dela, no coração do Mapa. Em volta, o terreno, com uma Região por Trilha visível ao Perfil (RN-110). De qualquer Região, a Árvore e o Jardim estão à vista ou a um toque, pelo botão "Voltar ao centro". Cada Região mostra símbolo, nome e cor da Trilha, seus Trechos e Paradas num caminho sinuoso, o Guardião no fim de cada Trecho que o tiver e o Tesouro anunciado ao lado do Guardião. Tocar numa Parada torna a Trilha da Região a Trilha ativa e abre o Dia. Há lista acessível equivalente.
**Dados do desenho (IJ-10).** A tela do Mapa recebe por props o `MapState` (de `projectMap`) e o `TreeState` (de `projectTree`), da mesma leitura que serve a `/tree`. O Jardim do Mapa é desenhado de `TreeState.garden`, igual ao da Árvore e sem número (I5, I44): é o mesmo Jardim, visto de longe. `projectMap` continua sem fato de fé. A tela do Mapa não importa nada de `lib/local/**` (§8.5 regra 13). **[D2]** d2 confirma que o Jardim do Mapa muda com a fé aberta, como o da Árvore. Se d2 preferir um Jardim fixo no Mapa, o Mapa desenha um Jardim sem estado, e o glossário deixa de dizer "o mesmo Jardim da Árvore".
- CA1: Nenhuma Parada tem estado bloqueado, cadeado ou névoa; todas abrem (I1, I38).
- CA2: Estados sempre em texto e forma, nunca só cor: "nova", "em andamento", "feita". Uma única Parada tem a marca "Sugerida" (RN-26), como brilho suave.
- CA3: Nenhum número, porcentagem ou "X de Y" no Mapa (I41, I5). A lista acessível lista Paradas feitas por nome, sem contagem.
- CA4: A Trilha e a Faixa etária não aparecem em nenhuma URL (RN-111).
- CA5: Trocar de Região não apaga nada (I4, I5).
- CA6: TalkBack lê a lista nesta ordem: Árvore; Jardim, quando desenhado (Perfil adulto, ou Perfil de menor com as duas chaves de RN-130); Regiões na ordem do catálogo; Trechos; Paradas.
- CA7: Em cada Região, a Árvore e o Jardim estão no DOM visível ou o botão "Voltar ao centro" está visível.
- CA8: Concluir uma Parada não muda o desenho do Jardim (teste de componente: o SVG do Jardim é igual antes e depois).
- CA9 (IJ-10): abrir um Bloco de fé muda o Jardim na Árvore e no Mapa do mesmo jeito (teste de componente com o mesmo `TreeState`).
- Testes em J6.

**RF-43 · Parada feita e Descoberta · F**
Uma Parada fica "feita" quando o Dia está concluído (Lição concluída pela RN-02, ou Dia de pausa pela RN-27). Ao ficar feita, a Parada acende e revela a Descoberta do Dia, se houver, com a frase que vai ao Caderno de descobertas. Só esses dois fatos geram `day_done` no Mapa: abrir um Bloco de fé, rejogar (RF-55) ou descansar num Dia de lição nunca geram (J6a).
- CA1: A mesma Parada revela sempre a mesma Descoberta para todo Perfil (I40).
- CA2: Com a Moldura desligada (RF-56) ou com Modo calmo, a Descoberta aparece sem animação.
- CA3: Uma Parada feita nunca volta a "nova" nem a "em andamento", mesmo que sobre um ponto de retomada antigo (I38; J6a, feito).

**RF-44 · Guardião · F**
O último Dia de um Trecho pode ser um Guardião (RN-115). O player é o mesmo da Lição, com a moldura de história (`boss_frame`): título, 1 a 3 telas de abertura, o Tesouro anunciado ("Ao concluir, você guarda: {nome}"), os Itens e a pista em três degraus por Item ("Me dá uma pista"). "Não sei" está sempre disponível. O botão "Pular o Guardião" leva de volta ao Mapa. Se o Dia tem Aquecimento (RN-145), ele vem antes do título da moldura e do anúncio do Tesouro.
- CA1: Sem cronômetro, vidas, barra de energia, pontuação nem tela de derrota (I39, I27).
- CA2: Erro mostra "Ainda não. Quer uma pista?" e a explicação, como RF-11 CA2.
- CA3: Sair no meio guarda o ponto e mostra "O Guardião espera sem pressa. Seu caminho até aqui está guardado." Nada se perde (I4).
- CA4: Pular o Guardião não muda nenhuma Parada nem a Árvore.
- CA5: Concluir o Guardião com todas as respostas "Não sei" guarda o Tesouro (I40).
- CA6: Nenhum personagem histórico é o Guardião; o Guia pode apresentar o Guardião, que é figura de cenário ou armadilha (I39).
- CA7: Em slot com `assessment_role ≠ none`, o botão "Me dá uma pista" não existe no DOM antes da primeira resposta (RN-144).
- CA8: Pular o Guardião depois do Aquecimento mantém as respostas do Aquecimento gravadas como as de qualquer Lição.
- Testes em J6.

**RF-45 · Tesouro e Caderno de descobertas · F**
Ao concluir o Guardião, a tela mostra o Tesouro anunciado: a página do Caderno de descobertas e a ação fora da tela ("Para levar lá para fora: …"). O Caderno de descobertas fica em "Eu" e mostra só as páginas achadas, na ordem em que foram achadas (RN-118).
- CA1: Sem contagem, lacuna, silhueta, "X de Y" nem porcentagem (I41).
- CA2: O anúncio do Tesouro usa o nome fixo do conteúdo; sem baú, rufar, brilho crescente nem "Surpresa!" (I40, RN-139).
- CA3: Em Trilha cujo `audience` contém alguma Faixa de menor, a ação fora da tela do Tesouro é um Convite, sem marcação. Em Trilha cujo `audience` é só `[adult]`, é a Missão do Dia do Guardião (RN-116).
- CA4: O Caderno de descobertas não aparece na visão do Responsável (I44).

**RF-46 · Guias e falas · F**
Na primeira aparição de cada Guia, uma tela "Quem é este guia?" diz se a pessoa existiu, quando, e que o desenho e as falas imaginadas são do Evolum (texto de partida de r §5: "Pitágoras viveu de verdade, há muito tempo, na Grécia. Este é um desenho dele, que inventamos para contar o que ele descobriu."). As falas aparecem em balão com o nome do Guia; fala `imagined` tem o rótulo "fala imaginada"; fala `source` aparece com aspas e a referência embaixo.
- CA1: Toda fala tem `speech_kind` (I42).
- CA2: Nenhum Guia nas telas de I43 (teste de renderização).
- CA3: "Ouvir" nas falas usa a mesma regra de voz de RF-10 CA2, identificada como "leitura do celular".
- Testes em J7.

**RF-47 · Mochila · F**
Até 4 telas, todas com "Pular": (1) "Quem vai jogar?", só na criação de Perfil de menor, com a Faixa etária escolhida pelo adulto por botão; (2) "Do que você gosta?" (até 3 cartões de `content/subjects.yaml`); (3) "O que quer conseguir?" (até 2 de `content/goals.yaml`); (4) Prova de porta opcional (RF-48). Saída: "Sugerimos começar por {Região}, {Dificuldade}, porque você escolheu {interesse} e {objetivo}." com [Começar] e [Escolher outra]. Ordem: o adulto faz a Mochila **depois** da primeira Lição (RF-03); o Perfil de menor faz a Mochila na criação, com o Responsável, e entra direto numa Parada. A última tela da Mochila do adulto é a pergunta aberta opcional de RF-03.
- CA1: Nenhuma pergunta fora das listas fechadas; nenhuma sobre fé, renda, saúde, humor, família ou escola (I45).
- CA2: Nenhuma requisição leva resposta da Mochila (teste de rede, I45).
- CA3: Refazer a Mochila não apaga nada (I4, I5).
- CA4: A sugestão nunca escolhe sozinha; todas as Trilhas visíveis continuam abertas (I1).
- Testes em J9.

**RF-48 · Prova de porta · F**
"Quer experimentar um desafio antes de entrar? São até 3 perguntas, sem nota." Itens gerados pelos Templates da Trilha com Sementes próprias (RN-125), sem cronômetro, com "Não sei". Para no segundo erro. Resultado: 3 acertos → "Você já sabe isso. Quer começar pelo caminho seguinte?"; 1 ou 2 → começa aqui; 0, "Não sei" ou parada no segundo erro → "Quer começar por um caminho com passos mais curtos?". A pessoa decide sempre. Os botões "Isso está fácil" e "Isso está difícil", em cada Região, usam as mesmas definições de "Caminho seguinte" e "Caminho com passos mais curtos" (glossário).
**Textos de reserva.** Sem Caminho seguinte visível: "Por enquanto este é o caminho mais longo daqui. Você pode refazer qualquer Parada.", sem botão de troca. Sem Caminho com passos mais curtos: "Este já é o caminho com passos mais curtos. Você pode começar pela primeira Parada.", sem botão de troca.
- CA1: Nunca mais de 3 Itens; nunca nota, porcentagem ou "nível".
- CA2: Nenhuma resposta é gravada; só a escolha final de por onde começar (RN-125).
- CA3: Não existe em Trilha de assunto `filosofia` (d3).
- CA4: Com catálogo de uma Trilha só, 3 acertos mostram o texto de reserva e nenhum botão de troca.
- Testes em J9.

**RF-49 · Criar Perfil de menor · F (só com Modo família)**
Em "Eu > Perfis", um Perfil adulto com PIN vê "Criar Perfil para uma criança ou um jovem". Fluxo: PIN do adulto → Faixa etária (botões, sem data; só as Faixas prontas, RN-146) → apelido e cor → termo local do Responsável (texto versionado, uma tela, com "Concordo"; inclui a linha "Fé no app: sim / não", RN-130) → Mochila com o Responsável → primeira Parada sugerida.
- CA1: Sem Modo família, o botão não existe (I17).
- CA2: O Perfil criado tem `kind: "minor"`, `guardian_profile_id`, `guardian_consent_at`, `consent_text_version` e `linked_user_id: null` (RN-126).
- CA3: Ao criar, o app pede `navigator.storage.persist()` e grava o resultado só em `evolum-meta`.
- CA4: Nenhuma requisição leva dado do novo Perfil (I35).
- CA5: O botão de uma Faixa que não está pronta não aparece; no lugar, o adulto lê "Perfis para esta idade ainda não podem ser criados: falta a revisão de {itens}." (RN-146).
- CA6: A tela de Faixa etária não oferece idade abaixo de 8 anos; o botão de `child_6_9` diz "De 8 a 9 anos" (RN-126).
- Testes em J8.

**RF-50 · Trava de saída do Perfil de menor · F (só com Modo família)**
"Trocar de perfil", com Perfil de menor ativo, pede "Segure o botão por 3 segundos" e depois o PIN de um Perfil adulto do aparelho.
- CA1: Sem o PIN, o Perfil de menor não abre nenhum Perfil adulto (I47).
- CA2: A trava nunca se aplica ao botão "Preciso de ajuda agora" nem à tela de ajuda (I36, I10).
- CA3 (IJ-15): a trava de saída não mostra "Esqueci o PIN". Com Perfil de menor ativo, nenhum caminho de tela mostra "Esqueci o PIN" (RN-147). Teste em J8.

**RF-51 · Visão do Responsável · F (só com Modo família)**
De dentro do Perfil adulto que é o Responsável, com PIN, "Ver o caminho de {apelido}" mostra, em leitura: para `child_6_9` e `child_10_12`, o Mapa e a Árvore do menor; para `teen_13_17`, só as Trilhas e os Trechos concluídos, e o jovem vê no próprio Perfil, em "Eu", a frase "Seu Responsável vê: Trilhas e trechos concluídos."
- CA1: Nunca mostra respostas, Caderno de descobertas, Espaço pessoal, Camada de fé, Jardim, Mochila nem se a ajuda foi aberta (I44).
- CA2: Não existe painel remoto nem visão de dois Perfis lado a lado (I41).

**RF-52 · Ajuda por faixa · F**
A sobreposição de RF-23 escolhe a versão pela Faixa etária do Perfil ativo, em memória. Versão 6–12: texto de r §3.2 (tela única: frase do adulto de confiança com exemplos de fora de casa; botões 190, Disque 100 e 192; orientação sobre o Conselho Tutelar). Versão 13–17: texto de r §3.3 (CVV 188 **[V atende menores]**, 190, Disque 100, 192, Conselho Tutelar, CAPSi, canal de ajuda para violência online **[V]**; plano de duas linhas não salvo). Adulto: RF-23 inalterado. "Sair agora" em todas. Sem Perfil (primeira visita), a versão adulta. Na versão de menor, **Padrão** até r responder (E-35): não há link "Sou adulto: ver a ajuda para adultos".
- CA1: Mesma URL e mesmo comportamento offline nas três versões (I36).
- CA2: Para 6–9, áudio gravado no app shell, sem pedido de rede, quando houver gravação; sem gravação, "Ouvir" segue RF-10 CA2.
- CA3: Os textos de menor vêm de `content/care/help-child.yaml` e `content/care/help-teen.yaml`, com assinatura `mental_health` de Revisor com `child_specialist: true` (RN-128). Sem assinatura, ficam `draft`: o preview mostra, a produção não publica, e o build do teste familiar recusa sessão com criança exatamente pela regra de Faixa pronta (RN-146).
- CA4: Frases de até 10 palavras na versão 6–12; nenhuma pergunta; sem "suicídio"; sem descrição de violência (r §3.2).
- Testes em J10.

**RF-53 · Sugestão de pausa para menor · F (só com Modo família)**
Para Perfil de menor, o Responsável define um tempo sugerido de sessão, só no aparelho. Padrão **[H, r §4.4]**: 10 minutos para `child_6_9`, 15 para `child_10_12`, 20 para `teen_13_17`. Ao passar o tempo, no próximo Fim natural, a tela diz "Por hoje chega. Que tal brincar lá fora?". Para `child_6_9`, o Fim natural vem depois de **uma** Parada por sessão. O botão de continuar existe, menor (FJ-12, Padrão [F]: sugestão, não trava). A sessão começa ao abrir o Perfil de menor e termina ao trocar de Perfil ou depois de 30 minutos com o app em segundo plano (MJ-9).
- CA1: O tempo de sessão é medido só no aparelho e nunca é guardado além da sessão nem enviado.
- CA2: Nenhum texto de culpa ou de perda.

**RF-54 · Fim natural (substitui RF-14) · F**
Título "Lição concluída"; "Você praticou: {nomes das Competências}"; Folhas novas, se houver; Descoberta, se houver; cartão "Agora, fora da tela" com a Missão (botão [Ver a missão]) ou o Convite (texto, sem botão de marcação); botão de volta; a frase "Por hoje está bom? Até a próxima." Para Perfil de menor, a frase é "Por hoje acabou. Vá brincar." O botão de volta diz "Voltar para {rótulo da aba Aprender}": hoje "Voltar para Aprender" (J2, feito); quando J6 trocar o rótulo para "Mapa", vira "Voltar ao Mapa", sem outra mudança.
- CA1: Nenhum número de XP, nenhum teto diário visível (I48).
- CA2: Sem *autoplay* da Parada seguinte (I41, RF-10 CA3).
- CA3: O Fim do último Dia de um Trecho com Guardião mostra o Tesouro (RF-45).

**RF-55 · Rejogar · F**
Uma Parada feita pode ser jogada de novo pelo prazer. O player abre em modo `replay`.
- CA1: Em `replay`, nada é gravado: nem tentativa, nem fila, nem `lesson_resume` (RN-119).
- CA2: A Árvore, o Mapa e o Caderno de descobertas não mudam depois de um `replay` (AJ-14).
- CA3: Praticar (RN-29a) continua sendo o caminho de Revisão avulsa e de Domínio.

**RF-56 · Moldura desligável (teste da moldura) · F**
Preferência local por Perfil, `frame_off`, que o Responsável ou o observador do teste liga em "Eu > Preferências > Para o teste" (visível só nos artefatos `family` e `fase0`, §8.11). Com `frame_off`: a aba Aprender mostra a lista acessível em vez do desenho do Mapa; o Guardião abre como Parada comum, sem moldura de história nem anúncio do Tesouro; a Descoberta e a página do Tesouro entram no Caderno de descobertas sem revelação animada.
- CA1: Os Itens, a Microlição e as falas são os mesmos com e sem Moldura (teste de DOM do conteúdo do Item).
- CA2: Ligar e desligar não muda nenhum fato gravado.
- CA3: No build de produção a preferência não aparece (até FJ-28, que pode reaproveitá-la como "modo sem moldura" antes do público).

**RF-57 · Apagar Perfil de menor · F (só com Modo família)**
O Responsável, com PIN, apaga o Perfil de menor: o app apaga o banco `evolum-profile-{id}` e a entrada em `evolum-meta`.
- CA1: Depois de apagar, nenhum dado do Perfil existe no IndexedDB nem no Cache Storage (teste E2E).
- CA2: Uma frase avisa antes: "Isso apaga tudo o que {apelido} fez neste celular. Não dá para desfazer."

**RF-58 · Trilha ativa · F**
O Perfil tem uma Trilha ativa. A tela Hoje sugere Paradas da Trilha ativa. Tocar numa Parada de outra Região troca a Trilha ativa.
- CA1: A Trilha ativa fica em `prefs.active_path`, no aparelho; nenhuma URL, query ou cabeçalho a contém (RN-111).
- CA2: Trocar a Trilha ativa não apaga nem esconde nada.
- CA3 (MJ-4): se `prefs.active_path` estiver fora das Trilhas visíveis ao Perfil (fixture, troca de Faixa, Trilha despublicada), o app usa a primeira Trilha visível na ordem do catálogo e regrava `active_path`. Teste em J8.

---

## 5. Requisitos não funcionais

| Código | Requisito | Meta e verificação |
|---|---|---|
| **RNF-01** | Desempenho da rota de Lição e da arte | Cada linha diz a sua medida (IJ-16). **Em brotli, qualidade 11 do `zlib` do Node:** JS inicial da rota de Lição ≤ 150 KB; primeira visita (HTML + JS + CSS) ≤ 500 KB. O CI publica também o JS inicial em gzip, só para informar, sem falhar por ele. **Em gzip, nível 9:** código próprio no JS inicial ≤ 40 KB, onde código próprio é o JS inicial menos os `rootMainFiles` de `.next/build-manifest.json` (aproximação do custo de interpretar o JS; a medida de verdade é LCP e INP em aparelho); pack de um Dia sem áudio ≤ 100 KB; JS da Moldura ≤ 15 KB, carregado por `import()` só em `/learn` e no Guardião, fora do JS inicial de `/day/[n]`; arte de uma Trilha (Guia, símbolos e fundo da Região) ≤ 150 KB; uma pose de Guia ≤ 12 KB. O player de Lição não carrega código do Mapa. **Portão real:** LCP ≤ 2,5 s e INP ≤ 200 ms em Android de entrada com 3G simulado (E17); se falhar, emagrecer o player passa a ser obrigatório. **[V]** Uma conferência única num preview, pelo `Content-Length` servido com `Accept-Encoding: br`, registrada no ADR `stack.md`; se o servido passar da meta, vale o servido. O CI falha se um limite estourar (`pnpm budget` e `pnpm content:build`, J4, feito). Todos os números **[H, calibrar na fase 0 e com a arte real]**. Medição de 06/12/2026 e tabela completa: ADR `stack.md`. |
| **RNF-02** | Aparelho de referência | Android de entrada com 2 a 3 GB de RAM e Chrome atualizado; teste manual em 3 aparelhos físicos antes do piloto **[H: modelos escolhidos na fase 0]**. iOS Safari funciona, mas não é alvo de otimização no MVP. |
| **RNF-03** | Offline | Núcleo, Missão, Camada de fé, Espaço pessoal, Cuidado, Mapa, Guardião, Caderno de descobertas, Mochila e Perfil de menor funcionam sem rede depois do primeiro carregamento. Só sincronização, Conta e área do Facilitador exigem rede. |
| **RNF-04** | Acessibilidade | WCAG 2.2 AA. Alvos de 48 px. Nada de arrastar obrigatório. Zoom de 200% sem rolagem horizontal. Teste automatizado com axe em todas as rotas e teste manual com TalkBack antes do piloto. O Mapa tem lista acessível equivalente (RF-42). Cor de Trilha com contraste ≥ 4,5:1 para texto e ≥ 3:1 para UI, verificado no `content:check` (RN-138). Toda Trilha tem símbolo, nome e cor, para não depender de cor. |
| **RNF-05** | Linguagem | Português do Brasil, frases curtas, voz ativa, "você", gênero neutro quando possível. Áudio para todo texto essencial. Revisão de linguagem simples por pessoa com experiência em EJA. |
| **RNF-06** | Privacidade por arquitetura | O servidor só recebe: Conta, consentimentos, as preferências espelhadas em `identity.profile` (fuso, letra, áudio, contraste, economia de dados, Modo calmo, meta semanal, dia de descanso, hora preferida), por `PUT /api/me/profile`, tentativas de `knowledge` em `techne` e `ethos`, status de Missão, vínculo de Turma, contagens do Facilitador, formatura (P), eventos de app sem conteúdo e sem identificador (`insights.app_event`), o contador anônimo de ajuda e `profile_started_at` no primeiro lote (RN-76). Um teste E2E com inspeção de rede falha se qualquer outro dado sair (E11, N10). Revisão 3: o servidor não recebe nada novo. Nada de Perfil de menor, nada da Mochila, nenhuma Faixa etária, nenhuma Trilha ativa, nenhum dado de Mapa, Tesouro, Descoberta ou Caderno de descobertas. |
| **RNF-07** | Segurança | Autorização no servidor em todo caso de uso (o `user_id` vem da sessão, nunca do cliente). Rate limit em login, envio de código por e-mail, sincronização e criação de Turma (a verificação do código tem o limite próprio de RF-05 CA7), com janela fixa numa tabela do Postgres (`identity.rate_limit_bucket`, §7.1); sem Redis e sem serviço novo. Headers de segurança e CSP. Segredos só em variáveis de ambiente; `.env.example` sem valores. |
| **RNF-08** | Integridade do ledger | Append-only imposto pelo banco (`REVOKE UPDATE, DELETE`). Saldo com `CHECK (amount >= 0)`. Idempotência por `UNIQUE`. Testes de concorrência contra Postgres real. Vale para o ledger congelado (I48). |
| **RNF-09** | Disponibilidade | Sem SLA formal no MVP. A falha do servidor não pode impedir Lição, Cuidado nem Espaço pessoal (decorre de RNF-03). |
| **RNF-10** | Observabilidade | Sentry no cliente e no servidor com a configuração de §8.9 (sem breadcrumbs de clique e de navegação no cliente, sem `user` enviado pelo cliente, sem replay de sessão, URL sem query). Scrubbing de corpo de requisição e de PII no servidor. Logs JSON com `request_id`, módulo e `user_id` pseudonimizado (hash com sal). Nenhum rastreador de terceiros de comportamento. |
| **RNF-11** | Custo | Infraestrutura do piloto ≤ US$ 50/mês **[H, conferir preços]**, incluindo o provedor de e-mail transacional (§8.1). Alerta de gasto na Vercel e no Neon. Nenhum serviço pago por mensagem (SMS, WhatsApp API) no MVP. |
| **RNF-12** | Manutenibilidade | Fronteiras de import impostas por lint (`dependency-cruiser`, §8.5). `packages/*/src/domain` não importa Next nem Drizzle. Cobertura de testes ≥ 90% em `@evolum/items` e nas projeções de `@evolum/economy/domain` (`tree.ts`, `map.ts`) **[H]**; sem meta de cobertura no resto. |
| **RNF-13** | Fuso e datas | Timestamps em UTC no banco. Dia do calendário calculado no fuso do perfil (padrão `America/Sao_Paulo`, lido de `Intl` no aparelho na criação da Conta). |
| **RNF-14** | Residência de dados | Preferir regiões no Brasil (Vercel `gru1`, Neon `aws-sa-east-1`) **[V disponibilidade]**. Documentar fornecedores e regiões no ADR de LGPD. |
| **RNF-15** | Licenças | Código de terceiros com licença compatível, registrada no `package.json`. Texto bíblico literal só com licença registrada em `content/sources/*.yaml` que permita distribuição em pack público (RN-53). No piloto não há licença: Texto recontado + Versículo-chave (F-09). |
| **RNF-16** | Reprodutibilidade | Toda tentativa pode ser reproduzida a partir de `(template_code, template_version, seed)`. Mudar um Template cria versão nova; tentativas antigas apontam para a versão usada. O bundle do app e o servidor carregam **todas** as versões publicadas de cada Template, para sempre (RN-34a). |
| **RNF-17** | Limites de entrada | `POST /api/sync` aceita no máximo 100 eventos por lote e 256 KB de corpo **[H, conferir limite da plataforma]**. Acima disso, responde 413 com `{ max_events: 100 }`, antes de qualquer outro processamento, e o cliente fatia a fila. |
| **RNF-18** | Movimento (Revisão 3.1, com IJ-11) | (1) Só CSS (transitions, keyframes), SVG, Canvas 2D e Web Animations API. **A View Transitions API não é usada** (IJ-11): ela congela a página inteira durante a transição, inclusive o botão "Preciso de ajuda agora". Nenhuma biblioteca de animação ou de jogo (§8.5 regra 14). (2) Animar só `transform` e `opacity`, ou desenhar em Canvas, e só dentro do contêiner de conteúdo; o botão "Preciso de ajuda agora" fica fora dele e nunca recebe animação. Exceção: `stroke-dashoffset` em animação de uma vez, um caminho por vez, nunca em laço; em laço, máscara com `transform`. (3) No máximo um laço de `requestAnimationFrame` por tela; ele pausa com `visibilitychange` e quando sai de vista (`IntersectionObserver`). (4) No máximo 12 partículas e 3 camadas de parallax por tela. (5) Filtros SVG pesados (`feTurbulence`, `feDisplacementMap`, `blur`) só "assados" em imagem estática. (6) Nada pisca mais de 3 vezes por segundo (WCAG 2.3.1); sem flash de tela inteira. (7) As telas de ajuda, crise e "Sair agora" não têm animação nenhuma. O botão "Preciso de ajuda agora" nunca se mexe e nunca espera transição. (8) Texto de leitura sempre sobre cartão sólido, com contraste AA. (9) Modo calmo (`html[data-calm="true"]`; o atributo só existe com o Modo calmo ligado) e `prefers-reduced-motion: reduce` têm o mesmo efeito: nenhuma animação, nenhum laço de Canvas, estado final mostrado direto, nenhuma informação perdida. **Testes:** J6: com Modo calmo e com `reducedMotion: "reduce"` no Playwright, `document.getAnimations().length === 0` e zero chamadas a `requestAnimationFrame` no Mapa e no Guardião; na tela de ajuda, zero animações ativas, com e sem Modo calmo; o botão de ajuda responde ao toque no meio de uma transição de tela (IJ-11). J4: `dependency-cruiser` com a lista completa da regra 14. Itens 4, 5, 6 e 8: checklist de PR de arte (Nível 1), medidos em E17. |

---

## 6. Regras de negócio

### 6.1 XP e ledger

> **Revisão 3 · XP congelado (I48).** RN-01 e RN-11 valem com texto novo. Em RN-02, o critério de conclusão fica ativo e inalterado; a parte de XP fica congelada. RN-03 a RN-10 ficam **suspensas com E9**: o texto é preservado para a retomada e marcado "congelado (I48)". Exceção ativa: a convenção do slot 99 de RN-03 (posição de Revisão, `purpose: review`, `assessment_role = none`), que o aprendizado usa. Descongelar só por decisão escrita do fundador **[F]**, depois do piloto (ADR `xp-congelado.md`).

- **RN-01 · Não existe moeda.** O MVP não tem Seeds, carteira, loja, produto nem pedido (I33). O ledger tem uma só unidade: XP. Nenhum fluxo grava XP no MVP (I48, RN-135).
- **RN-02 · Lição concluída (ativa); XP por Lição (congelado, I48).** Uma Lição está concluída quando a tentativa `kind: lesson` tem a primeira resposta (RN-28) de todos os Itens `knowledge` da variante declarada: todos os slots `knowledge` em `full`, ou todos os de `short_slots` em `short`. "Não sei" conta como resposta. Acertar não é exigido. O servidor confere a cobertura a partir do conteúdo importado. Valor inicial: **10 XP**, uma vez por Dia por pessoa, para sempre (`period_key = 'once'`). O sujeito do XP é o **Dia**, não a versão do conteúdo: `subject_id = '{path_code}:{day_number}'` (ex.: `renovar-a-mente:3`). Uma correção de conteúdo (hash novo) não gera XP de novo. Dias de pausa não geram XP de conclusão (RN-27). **Revisão 3:** o critério de conclusão (primeira resposta de todos os Itens `knowledge` da variante; "Não sei" conta; acerto não é exigido; o servidor confere a cobertura) fica ativo e alimenta Galho (RN-14), Parada feita (RF-43), Guardião concluído (RN-116) e Domínio. Os 10 XP, o `period_key` e o `subject_id` ficam congelados (I48).
- **RN-03 · XP por Revisão (congelado, I48; o slot 99 continua ativo).** Responder um Item de Revisão espaçada gera **10 XP**, no máximo uma vez por Competência por Dia do calendário (`subject_id = competency.code`, `period_key = 'AAAA-MM-DD'`). Vale para a posição de Revisão dentro de uma Lição (`purpose: review`) e para a tentativa avulsa (`kind: review`). Quando uma Lição tem posição de Revisão, o servidor gera dois `learning_event`: `lesson_completed` e `review_done`. **Convenção do slot de Revisão (N13):** a posição de Revisão usa sempre `slot = 99`, com `purpose: review`. Ela não existe em `lesson_slot`; para ela, `assessment_role = none`, e a cobertura de RN-02 não a conta. Numa tentativa avulsa (`kind: review`), o único slot também é 99. Revisão e Lição valem o mesmo (Avot 5:23, t).
- **RN-04 · Teto diário (congelado, I48).** No máximo **50 XP** por pessoa por Dia do calendário. Acima do teto, nada é lançado e o fim da Lição mostra "Por hoje está ótimo." O conteúdo continua aberto (I1). O teto é aplicado de forma atômica, na mesma transação do grant: `INSERT INTO economy.daily_xp (user_id, day, amount) VALUES (:u, :d, 0) ON CONFLICT DO NOTHING`; depois `UPDATE economy.daily_xp SET amount = amount + :xp WHERE user_id = :u AND day = :d AND amount + :xp <= 50 RETURNING amount`. Só se o UPDATE devolver linha, o `ledger_entry` é inserido. Se não devolver, o `reward_grant` fica gravado com `capped = true` e sem lançamento; ele não é reprocessado em outro dia.
- **RN-05 · Gates de regime (Nível 0; congelado com o ledger, I48; volta a valer se o XP for descongelado).** Uma `reward_rule` só pode aceitar fatos com `regime ∈ {techne, ethos}` e `activity_kind = knowledge`. Nenhuma regra aceita: `discernment`, `contemplative_practice`, `estudo_fe`, `pratica_fe`, conteúdo com `confessional = true`, nem eventos de origem `mission`. Nenhuma regra lê `mission.religious_component`. Testes falham se alguma regra violar isso **[D2]**. O banco reforça a regra: `CHECK (allowed_regimes <@ ARRAY['techne','ethos']::text[])` e `CHECK (allowed_activity_kinds <@ ARRAY['knowledge']::text[])` em `reward_rule`.
- **RN-06 · Valores fixos (congelado, I48).** Os valores ficam em `reward_rule` versionada, não em constantes. Nenhuma regra tem valor aleatório, multiplicador, bônus surpresa ou evento "em dobro" (I3).
- **RN-07 · Cliente não envia valores (congelado, I48; I16 continua: o cliente nunca envia XP).** O cliente envia fatos (tentativa com respostas) e `client_event_id`. O servidor recorrige e decide o XP (I16).
- **RN-08 · Idempotência (congelado, I48).** `UNIQUE (user_id, rule_code, subject_id, period_key)` em `reward_grant` e `UNIQUE (source_event_id)`. Repetição, retry e sincronização duplicada convergem para um único lançamento. `subject_id` é `text`: `'{path_code}:{day_number}'` para `lesson_completed` e `competency.code` para `review_done`.
- **RN-09 · Correção (congelado, I48).** Um lançamento errado é corrigido por lançamento compensatório com `reverses_entry_id`. Nunca por UPDATE ou DELETE.
- **RN-10 · Saldo (congelado, I48).** `xp_balance` é cache do ledger. Um job diário compara `balance` com a soma do ledger e alerta divergência por e-mail. Enquanto o XP estiver congelado, o job não é criado (RN-135 item 2).
- **RN-11 · XP fora da tela (texto da Revisão 3).** O XP não aparece em nenhuma tela, para nenhum Perfil (I48). Se um dia for descongelado, continua sem níveis, faixas nem títulos.

### 6.2 Árvore

- **RN-12 · Raiz.** A primeira marcação `fiz` ou `tentei` de uma Missão gera uma Raiz. Marcações posteriores da mesma Missão não geram outra Raiz. Mudar depois para `nao_deu` não remove a Raiz. "Tentei" vale o mesmo que "Fiz".
- **RN-13 · Água.** Todo Perfil e toda Conta têm Água desde o primeiro uso. A Água não depende de nenhuma ação e nunca muda **[D2]**. O teste de propriedade de I5 inclui o caso "zero eventos → Água presente".
- **RN-14 · Galho.** Um Galho aparece para um Eixo quando a pessoa conclui a primeira Lição daquele Eixo. Uma Lição com vários Eixos faz aparecer todos. Conta a conclusão pela RN-02 de qualquer Trilha do Perfil, inclusive de um Guardião.
- **RN-15 · Folha.** Uma Folha aparece quando uma Competência atinge Domínio (RN-20). Nunca é removida, mesmo que a pessoa erre depois.
- **RN-16 · Jardim.** O Jardim é desenhado no aparelho a partir das Histórias abertas e Práticas de fé vistas (sem contagem guardada; o desenho usa só "alguma vez abriu" por bloco). A Camada de fé é sempre visível (F-05), e o Jardim sempre aparece. O Jardim não lê o Mapa das Sefirot nem os Blocos da tradição judaica, que não gravam nada (RN-91). **Revisão 3.1 (MJ-15):** no Mapa de Perfil adulto, o Jardim fica junto da Árvore, no coração do Mapa; não tem Parada, Trecho, Guardião, Tesouro, Descoberta, contagem nem objetivo, e não acende junto com as Paradas (I7, I44). O Mapa desenha o Jardim de `TreeState.garden`, o mesmo da Árvore (RF-42, IJ-10). Perfil de menor: RN-130.
- **RN-17 · Sem regressão.** A projeção `tree_state(t2) ⊇ tree_state(t1)` para todo `t2 > t1`. Teste de propriedade com sequências aleatórias de eventos (E10).
- **RN-18 · Visualização.** Raízes e Folhas aparecem como elementos desenhados, sem número. A lista acessível descreve em texto ("Raízes: 4 missões feitas ou tentadas"; "Folhas: Troco, Desconto de 10%"). Na lista, números absolutos de missões são permitidos; percentuais não.

### 6.3 Aprendizagem

- **RN-20 · Domínio.** Uma Competência atinge Domínio quando a pessoa acerta Itens dela em **dois Dias do calendário diferentes**, com instâncias diferentes (Sementes de geração diferentes ou Itens autorais diferentes). Só Competências revisáveis (RN-29) atingem Domínio. O Elo por competência fica para a fase 2.
- **RN-21 · Agenda de Revisão.** Depois do primeiro acerto, a próxima Revisão da Competência fica para +1 Dia do calendário. A cada acerto, o intervalo avança na sequência 1, 3, 7, 16, 35 dias. Um erro volta o intervalo para 1. "Não sei" conta como erro para a agenda e não conta para mais nada.
- **RN-22 · Recuo.** Dois erros seguidos na mesma Competência, na mesma Lição, fazem o app mostrar um exemplo resolvido antes do próximo Item. Nunca aparece "você regrediu".
- **RN-23 · Recorreção no servidor.** O servidor recalcula a correção de todo Item gerado a partir de `(template_code, template_version, seed)` e de todo Item autoral a partir da versão do conteúdo. O campo "correto" enviado pelo cliente é ignorado.
- **RN-24 · Semente de geração determinada.** A Semente de geração do Item na posição `slot` de uma tentativa é `fnv1a32(attempt_id + ":" + slot)`, um inteiro sem sinal de 0 a 4.294.967.295, guardado como `bigint`. O servidor recalcula e recusa a tentativa se a Semente de geração enviada for diferente. Há teste com Semente acima de 2^31.
- **RN-25 · Discernimento.** Itens `discernment` nunca entram no cálculo de conclusão, Domínio ou XP. Uma Lição de `techne` ou de `ethos` tem pelo menos 3 Itens `knowledge` e no máximo 1 `discernment`. O schema de conteúdo impõe os dois limites.
- **RN-26 · Ordem dos Dias.** **Revisão 3:** a regra vale **por Trilha ativa** (RF-58): a tela Hoje sugere o menor Dia publicado não concluído da Trilha ativa, com a mesma exceção de `content_warning`. O Guardião é sugerido como qualquer Dia e nunca é condição para o Trecho seguinte. Todos os Dias ficam abertos. A tela Hoje sugere o menor Dia publicado não concluído (um Dia de pausa conta como concluído pela RN-27). **Exceção (R2-I2):** um Dia com `content_warning` não é sugerido se algum Dia de número maior já está concluído; nesse caso, a tela Hoje sugere o menor Dia não concluído entre os demais. O Dia com aviso continua aberto em Aprender, como "pode fazer quando quiser", sem marca de pendente. A regra usa só o estado de conclusão que já existe; não grava escolha nova no aparelho (RN-102). Quem chega ao Dia 16 em ordem o vê sugerido uma vez como qualquer Dia; quem o pulou e seguiu adiante não o vê de novo na tela Hoje. Não há limite de Dias por Dia do calendário. Teste em E6 (com fixture de `content_warning`) e em E11 (P1): depois de "Pular sem perda" no Dia 16 e conclusão do Dia 17, a tela Hoje sugere o Dia 18, e o IndexedDB não tem registro novo além da conclusão do Dia 17.
- **RN-27 · Dia de pausa.** Um Dia `kind: rest` conta como concluído quando a pessoa abre a tela do Dia e toca em "Seguir". É um fato só do aparelho (store `days_done`), sem tentativa, sem XP e sem Galho. Ele não é sobrescrito pela resposta da sincronização. Revisões feitas nele são tentativas `kind: review` e seguem a RN-03. No banco, `lesson_version.kind = 'rest'` exige `regime IS NULL` e `knowledge_item_count = 0`; `kind = 'lesson'` exige `regime IN ('techne','ethos')` e `knowledge_item_count >= 3` (`CHECK`).
- **RN-28 · Primeira resposta.** Cada posição (`slot`) de uma tentativa guarda só a primeira resposta. "Tentar de novo" é só local (RF-11 CA2). A primeira resposta é a que conta para conclusão, Domínio, agenda de Revisão e pré/pós-teste.
- **RN-29 · Competência revisável.** Uma Competência entra na Revisão espaçada só se tiver pelo menos um Template **ou** pelo menos 6 Itens autorais publicados **[H]**. O CI calcula o campo `reviewable` na importação. Uma Competência não revisável não entra na Revisão, **não atinge Domínio e não gera Folha**: os Itens autorais de uma Lição são fixos por slot, e refazer o Dia mostra os mesmos Itens. A Árvore não mostra lugar de Folha para ela (RF-16 CA5). O editor decide se escreve 6 Itens por Competência (E-13); nos Dias 3 e 6, só autorais, sem os 6 Itens as Competências de emoção não geram Folha na fatia (N5).
- **RN-29a · Praticar.** Praticar (RF-16) só oferece Competências revisáveis com `competency_state` da pessoa (no aparelho, para o Visitante). Gera uma tentativa `kind: review` com um Item da Competência, slot 99. (Revisão 3: sai "Dá XP pela RN-03"; o XP está congelado, I48.) Avança a agenda (RN-21) só se a Competência estava devida (`next_review_on <= hoje`); senão, a resposta conta para Domínio (RN-20) e não muda a agenda. O servidor confere `next_review_on` e ignora o que o cliente disser sobre isso. Testes em E6 (aparelho) e E8 (servidor).

### 6.4 Itens e motor

- **RN-30 · PRNG.** O motor usa `mulberry32(seed)`. `Math.random()` é proibido em `packages/core` (regra de lint).
- **RN-31 · Normalização numérica.** Remove "R$", espaços e pontos de milhar; troca vírgula por ponto; aceita frações equivalentes quando o Template declara; tolerância só quando o Template declara.
- **RN-32 · Distratores.** Cada distrator vem de uma regra de erro nomeada (ex.: `subtraiu_em_vez_de_somar`) e é deduplicado. Distrator igual à resposta é erro de geração e falha nos testes de propriedade.
- **RN-33 · Restrições de nível (texto da Revisão 3.1).** Em `Nm`, `N0` e `N1`, os resultados são inteiros ou têm centavos múltiplos de R$ 0,50. Valores monetários sempre com duas casas. Vale para toda versão não retirada, sem lista de exceções (J1, feito). O teto por Faixa (RN-143) pode ser mais estrito; nunca mais frouxo.
- **RN-34 · Revisão do Template.** Todo Template publicado tem assinatura do educador matemático. Mudar o código do gerador exige nova versão e nova assinatura.
- **RN-34a · Registro imutável de Templates.** `packages/items/src/registry.ts` (era `packages/core/items/registry.ts`) exporta um mapa `(code, version) → Template`. Uma versão publicada nunca é apagada nem editada. `content/templates/lock.json` guarda o hash do código de cada versão publicada; um teste falha se o hash de uma versão publicada mudar.
- **RN-34b · Versão retirada (Revisão 3.1, com IJ-12).** Uma versão retirada continua registrada e carregável, para reproduzir e recorrigir tentativas já feitas (RNF-16). Nenhum Item novo é gerado dela: nem em Dia, nem em Revisão, nem em Praticar, nem em Prova de porta. O `content:check` recusa Dia que aponte para versão retirada. A lista de retiradas fica em `packages/items/src/registry.ts` (`isRetired(code, version)`); retirar uma versão não altera o arquivo nem o hash dela. O servidor não ganha coluna de retirada. **No aparelho (IJ-12):** ao planejar Revisão ou Praticar, uma fonte guardada (`review_sources`) cuja versão está retirada é trocada pela versão que o Dia publicado usa hoje para o mesmo slot. Se o Dia não tiver mais esse slot, a fonte é ignorada. A troca é feita na leitura, sem migração. Teste em J3: a Revisão de uma Competência cuja fonte guardada é `mult_decomposicao@1` gera o Item da `@2`, nunca da `@1`.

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
- **RN-72 · Idade (texto da Revisão 3).** Sem declaração 18+ na entrada, um Perfil adulto não é criado e não há Lição. Perfil de menor só se cria por RF-49, com Modo família, no teste familiar e só depois de FJ-01 assinada. Sem declaração 18+ no registro, não há Conta (RF-04).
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

### 6.12 Catálogo, Mapa, Guias, Mochila, Perfil de menor e arte (Revisão 3 e 3.1)

**Catálogo e Trilhas**

- **RN-110 · Filtro por faixa.** Um Perfil vê as Trilhas publicadas cujo `audience` contém a sua Faixa etária. Perfil adulto tem Faixa `adult`. O filtro só usa `audience`; interesses, objetivos e Dificuldade **ordenam** e nunca escondem. Filtrar por faixa é proteção, não bloqueio (I1). Teste em J8.
- **RN-111 · Trilha e idade fora da URL.** A Trilha ativa é estado do Perfil; as rotas continuam `/today`, `/learn`, `/tree`, `/me`, `/day/[n]`. O `code` de uma Trilha não contém número de idade nem as palavras "criança", "crianca", "infantil", "jovem", "teen", "kid", "child", "adulto", "adult" (`content:check`). Teste em J3.
- **RN-112 · Chaves locais por Trilha (com IJ-19).** `days_done`, `lesson_resume` e `progress_cache.lessons` usam a chave `"{path_code}:{day_number}"`. `openProfileDb` vai para a versão 2 e copia os registros v1 para `renovar-a-mente:{n}`; `openDatabase` recebe `oldVersion` e a transação de `versionchange` (MJ-2). O registro v2 de `days_done` ganha `done_at` (instante ISO, só no aparelho, nunca enviado); a migração v1 → v2 usa o início de `done_on`. Testes em J3: com fixture v1, nada some (I4, I5); a mesma fixture, antes e depois da migração, dá o mesmo `TreeState` (A-5).
- **RN-113 · Um manifesto para todos.** O manifesto v2 é único e igual para todo aparelho; o aparelho baixa todos os packs de todas as Trilhas publicadas e a arte listada, depois da primeira Lição e fora do modo economia de dados. Quando o total passar de 2 MB **[H]**, abre-se ADR antes de mudar. Teste em J3: a lista de packs pedidos é a mesma para dois Perfis de faixas diferentes.

**Mapa, Guardião, Tesouro e Descoberta**

- **RN-114 · Projeção do Mapa (J6a, feito).** `projectMap(catalog, facts) → MapState` é função pura em `packages/economy/src/domain/map.ts`, ao lado de `tree.ts`, exportada pelo índice `@evolum/economy/domain` sem levar `rewards.ts`. Recebe o catálogo pelo tipo estrutural `MapCatalog` declarado em `map.ts` (Trilhas com `code`, `audience`, Trechos com faixa de Dias, `boss_day`, `treasure`); `apps/web` monta `MapCatalog` a partir do manifesto v2, e `@evolum/economy` continua sem importar `@evolum/content` (IJ-7). Fatos (`MapFact`): `day_done` e `day_started`, por Trilha e Dia. Estados de Parada (`NodeState`): `new`, `in_progress`, `done`; marca `suggested` numa só Parada, nunca numa feita (RN-26). Não existe `locked`. Um `day_started` depois de `day_done` não rebaixa a Parada (I38). Tesouro `kept` quando o Dia do Guardião está feito. Nada do Mapa é gravado. `projectMap` não recebe fato de fé; o desenho do Jardim vem de `TreeState.garden` (RF-42, IJ-10).
  **Quem monta os fatos (`apps/web`, J6):** (1) `MapFact` não carrega regime; por isso só a conclusão pela RN-02 ou o Dia de pausa pela RN-27 geram `day_done`; (2) abrir Bloco de fé nunca gera fato do Mapa; (3) o Dia do Guardião é sempre `kind: lesson` (RN-115), e um descanso escolhido (I4) nunca gera `day_done` num Dia de lição, então nunca guarda Tesouro; (4) os fatos vão ordenados por (`done_at`, ordem do catálogo, número do Dia), desempate determinístico (IJ-19). Teste de unidade no montador de fatos.
- **RN-115 · Trechos e Guardião.** No arquivo da Trilha, `segments: [{ id, title, days: [a..b], boss_day?, treasure? }]`. Os `days` dos Trechos cobrem `1..day_count` sem buraco nem repetição. `boss_day` é opcional; se existir, é o último Dia do Trecho, e `treasure` é obrigatório. O Dia do Guardião é `kind: lesson`, regime `techne`, `confessional: false`, sem `sensitive_flags`, sem `content_warning`, e tem `boss_frame` (título, 1 a 3 telas, `starts_at_slot`, `hints` com três degraus por slot). Para Item gerado, os degraus 2 e 3 podem vir da explicação do Template; se a interface do Template não expuser passos, o degrau 3 mostra a explicação inteira. Teste em J6 (fixtures do `content:check`).
- **RN-116 · Guardião concluído e Tesouro.** O Guardião está concluído quando a Lição do Dia está concluída pela RN-02. Nesse momento o Tesouro é guardado. Em Trilha cujo `audience` é só `[adult]`, a ação fora da tela do Tesouro é a Missão do Dia do Guardião, que segue RF-15 e RN-12. Em Trilha cujo `audience` contém alguma Faixa de menor, é um Convite (RN-129). Sem Guardião concluído, o Tesouro continua anunciado no Mapa, sem lacuna no Caderno de descobertas.
- **RN-117 · Descoberta.** No arquivo do Dia, `discovery: { id, caption, art? }` opcional. Dia `confessional`, Bloco de fé e Dia com `sensitive_flags` não têm Descoberta (I44).
- **RN-118 · Caderno de descobertas derivado.** As páginas mostradas são calculadas do progresso local (Descobertas de Paradas feitas e Tesouros guardados), sem store própria. Ordem: a ordem em que os fatos aconteceram, obtida de `done_at` (RN-112) com o desempate de RN-114. A independência de ordem de I46 vale para Paradas e Tesouros; o Caderno é igual como conjunto e segue a ordem dos fatos (J6a). Teste em J6: dois Dias feitos na ordem 2 → 1 aparecem no Caderno como 2, 1; a fixture v1 migrada dá uma ordem estável.
- **RN-119 · Rejogar sem efeito.** O modo `replay` (RF-55) não grava tentativa, fila, `lesson_resume` nem estado. Teste em J6: IndexedDB idêntico antes e depois.
- **RN-141 · Nomes de Região, Trecho, Guardião e Dia.** Proibidos: "céu", "paraíso", "Éden", "Nova Jerusalém" e qualquer nome de lugar bíblico de destino final; nomes de Sefirá (RN-94); e, desde a 3.1 (MJ-13), a palavra "jardim" em título de Região, Trecho, Guardião ou Dia, porque Jardim é termo de sentido único (o lugar da fé). Nenhum Trecho final "alcançado" por desempenho. Lint em J6 e J11 **[D2]**.
- **RN-144 · Pista depois da primeira resposta.** Em todo slot com `assessment_role ≠ none`, em qualquer Dia, "Me dá uma pista" só aparece depois de gravada a primeira resposta, inclusive "Não sei". Depois disso, pista, explicação e "Tentar de novo" seguem normais e locais. Teste em J6: no slot `pre`, o botão de pista não existe no DOM antes da primeira resposta.
- **RN-145 · Aquecimento antes da moldura.** `boss_frame.starts_at_slot` é o primeiro slot dentro da moldura. Num Dia com `boss_frame`, todo slot `pre` ou `post` fica antes de `starts_at_slot`. Os slots antes da moldura formam o Aquecimento: sem título da moldura, sem telas de abertura e sem Microlição antes deles. Teste em J6: fixture com slot `pre` em posição ≥ `starts_at_slot` falha no `content:check` com mensagem em português.

**Guias e falas**

- **RN-120 · Camadas de fala.** `content/guides/<code>.yaml`: `code`, `name`, `period`, `existed` (bool), `intro` (texto de "Quem é este guia?"), `imagined_allowed` (bool, falso por padrão; verdadeiro só para Pitágoras, Sócrates e o Protagonista no teste familiar), `poses` (id e texto alternativo). No Dia, `guide_lines: [{ guide, speech_kind, text, reference?, fact_ref? }]`. `source` exige `reference`; `biographical` exige `fact_ref`; `imagined` exige `imagined_allowed: true` no Guia. Texto entre aspas em fala de pessoa real exige `reference`. Teste em J7.
- **RN-121 · Lint das falas.** `content/lint/guide-terms.yaml` proíbe: "segredo", "só entre nós", "não conta pra ninguém", "senti sua falta", "estava te esperando", "fiquei triste", "melhor amigo", "gosto mais de você", "você é um gênio", "você é um filósofo", "número da sorte", "seu número", "número sagrado", "vibração", "tudo é número", "harmonia das esferas", "transmigração", "tetraktys", e a lista de citações falsas famosas de d3 (entra no arquivo no PR de J7; a lista é de d3 e p) **[r, D2]**. Fixture por termo em J7.
- **RN-122 · Onde o Guia não está.** Componentes de Guia não são renderizados nem importados nas telas de I43 (§8.5 regra 12). Uma fala de Guia pode dizer, numa Lição comum: "Se algo está difícil, toque em Ajuda." Figuras bíblicas nunca são Guias; Jesus, Deus e anjos nunca são personagens. Pitágoras e Sócrates seguem o checklist de f (Nível 1) **[D2]**.
- **RN-142 · Arco do Protagonista "da escuridão à luz"** (FJ-06; cuidados 1 a 5 em **[H]** até d2, r e c confirmarem). (1) A "escuridão" é estar perdido ou sem saber; nunca é pecado, depressão, doença, pobreza nem falta de fé (I24, I34). (2) A luz cresce com o que o Protagonista aprende e faz, mas já existe antes de qualquer acerto, como a Água (RN-13): nenhuma cena mostra o Protagonista sem luz nenhuma. (3) O arco não é de conversão e não insinua que quem não crê está nas trevas (I7, I32). (4) A imagem da luz pode encontrar Jo 8:12 ou Sl 119:105 só num Bloco opcional da Camada de fé, pulável, com Texto recontado (RN-53), sem o personagem em cena (I43), e só em Trilha cujo `audience` é só `[adult]` enquanto a fé do menor não estiver ligada (RN-130; MJ-15) **[D2]**. (5) A luz do Protagonista nunca é mecanismo de progresso: não é medida, não cresce por acerto na tela, não aparece no Mapa como estado e não substitui a Árvore (I38, I48). Lint em J7: para falas do Protagonista, `content/lint/guide-terms.yaml` recusa só as palavras "trevas", "pecado", "perdido sem Deus" e "depressão"; "ligadas a quem joga" é checklist Nível 1 (MJ-7).

**Mochila, recomendação e Prova de porta**

- **RN-123 · Mochila local.** Store `intake` do Perfil: `interests` (até 3 códigos de `content/subjects.yaml`), `goals` (até 2 códigos de `content/goals.yaml`), `start_choice` (código da Trilha e Dificuldade escolhidas) e `updated_at`. Nunca vai ao servidor, também com Conta (I45). As listas não têm opção que sinalize risco nem que revele fé ou saúde; "Conhecer a Bíblia" fica como interesse de Trilha só quando houver Trilha de fé publicada.
- **RN-124 · Recomendação.** `recommendPaths(intake, ageBand, catalog) → PathCode[]`, pura, em `@evolum/learning/domain`, recebendo o catálogo como dado simples. Filtra só por `audience` (RN-110); ordena por interesse, depois objetivo, depois Dificuldade crescente. Determinística (teste de propriedade em J9). "Caminho seguinte" e "Caminho com passos mais curtos" seguem o glossário: mesmo `subject`, Dificuldade imediatamente acima ou abaixo.
- **RN-125 · Prova de porta.** Até 3 Itens de Templates da Trilha, com Sementes `fnv1a32("starting_check:" + profile_id + ":" + n)`; regra fixa de RF-48; não cria `attempt`, não entra na fila, não toca `competency_state`, não gera Folha nem Descoberta. Só `start_choice` é gravado. A regra é fixa, não estima habilidade nem escolhe Item pelo acerto anterior; por isso não é o "teste adaptativo" de §11 item 15 (FJ-13, Padrão [F]: confirmado). Nunca usa versão retirada (RN-34b).

**Perfil de menor e Modo família** (só entram no código depois de FJ-01 assinada)

- **RN-126 · Perfil de menor.** `DeviceProfile` é união discriminada: `{ kind: "adult", …, adult_declared_at, linked_user_id: string | null, pin_hash, pin_salt }` e `{ kind: "minor", …, age_band: "child_6_9" | "child_10_12" | "teen_13_17", guardian_profile_id, guardian_consent_at, consent_text_version, linked_user_id: null, pin_hash?: never }`. Só RF-49 cria Perfil de menor. Só o Responsável (com PIN) o apaga. Idade mínima no teste familiar: **8 anos** (FJ-02, Padrão [F], decidida a assinar). O código da faixa continua `child_6_9`, para a taxonomia não mudar, mas o botão diz "De 8 a 9 anos". Não há botão abaixo de 8 nem modo "junto, com áudio" para 6 e 7 anos; esse modo só volta com nova decisão do fundador. Teste em J8.
- **RN-127 · Perfil de menor sem rede.** Com Perfil de menor ativo: nenhuma escrita em `sync_queue`; `lib/api/authed.ts` recusa toda chamada; a oferta "Guardar minha árvore" não aparece; RF-39 não envia; nenhum áudio é pedido pela rede fora do grupo do Dia sem credenciais, como para qualquer Perfil (§8.6 item 6). O artefato `family` não tem `NEXT_PUBLIC_SENTRY_DSN` (§8.11). Depois do teste, o Sentry só carrega se `evolum-meta` não tiver nenhum Perfil de menor **[H]**. Testes em J8.
- **RN-128 · Conteúdo por faixa.** Regras do `content:check` para Dia de Trilha com `audience` contendo Faixa de menor:

  | Regra | `child_6_9` | `child_10_12` | `teen_13_17` |
  |---|---|---|---|
  | `topics`: `perdao`, `luto`, `corpo`, `relacao`, `emocao` | Recusado | Recusado | Recusado (reabrir `emocao` exige FJ-24 e CRP) |
  | `topics`: `golpe` | Recusado | Só com `scam_scope: password_or_photo` (a mensagem "desconfie de quem pede senha ou foto"), assinatura `finance` + `mental_health` com `child_specialist`; sem caso narrado de vítima | Golpes comuns, com assinatura `finance` + `mental_health`; sem sextorsão nem aliciamento |
  | Qualquer `sensitive_flag`, `content_warning`, Protocolo P, `safety_gate` | Recusado | Recusado | Recusado |
  | Campo de texto livre | Recusado | Recusado | Recusado |
  | Bloco opcional de fé | Recusado enquanto `child_faith_enabled: false` em `review-config.yaml` (Padrão [F] de FJ-05) | idem | idem |
  | Fala de Guia | Assinatura `mental_health` de Revisor com `child_specialist: true` | idem | idem |
  | Template (texto da 3.1) | Para cada slot, o `audience` da versão do Template contém **todas** as Faixas do `audience` da Trilha (⊇). A Faixa do Perfil ativo nunca escolhe Template, versão nem Semente. Quando uma Faixa precisa de outro conteúdo, isso é outra Trilha, nunca um Dia por Faixa. Vale também para `adult` | idem | idem |

  `topics` ganha os códigos `luto` e `corpo` em `content/topics.yaml`. O player também recusa abrir, com Perfil de menor ativo, Dia de Trilha fora da faixa, mesmo por URL direta. Testes em J11: fixture com Template de `audience` menor que o da Trilha falha.
- **RN-129 · Convite (texto da 3.1).** Dia de Trilha cujo `audience` contém **alguma** Faixa de menor não tem `mission`; tem `invitation: { text, costs_money: false, leaves_home: false }` (até 2 linhas). Assim a Trilha não varia por Perfil. Contato com a família é permitido. O Convite não tem botões de marcação e não grava nada. Consequência: o adulto em `raciocinio-caminhos` não ganha Raiz por ela; ganha em Renovar a Mente. Teste em J11: Dia de `raciocinio-caminhos` com `mission` falha.
- **RN-130 · Árvore e fé do Perfil de menor (texto da 3.1).** Água desde o primeiro uso; Galhos e Folhas pelas regras de sempre; sem Raízes, porque não há Missão marcada (RN-129), e sem lugar vazio de Raiz (I41). A Camada de fé e o Jardim aparecem para o menor só com **duas chaves** verdadeiras: `child_faith_enabled` em `review-config.yaml` (condição editorial: existe conteúdo de fé para menor assinado por educador cristão de crianças, FJ-08, e Revisor `theology`) e `prefs.faith_for_minor` do Perfil (escolha do Responsável, em RF-49 e em "Eu > Perfis", com PIN; o Perfil de menor não vê a chave; fica só no aparelho e nunca é enviada). Sem as duas, o Mapa do menor tem a Árvore no centro, sem Jardim e sem lugar vazio dele (I41). O pack continua igual para todos; o filtro é local (I11). Para as sobrinhas, quem liga é o Responsável que os pais delas indicarem no termo local (E-30), que tem a linha "Fé no app: sim / não". F-05 continua intacta para Perfil adulto; esta regra é a única exceção a I7 e a §11 item 18 (IJ-14) **[D2]**. Testes: J5 (caso padrão, feito: `garden: null` para menor) e J8 (com uma chave falsa, nada de Camada de fé nem Jardim; com as duas verdadeiras, renderiza; nenhuma requisição leva `faith_for_minor`).
- **RN-131 · Visão do Responsável.** Regras de RF-51. Construída como leitura da projeção do Perfil de menor, aberta em memória com o PIN do Responsável; nada é copiado para o Perfil adulto. Teste em J8.
- **RN-132 · Sessão de menor.** Regras de RF-53. O contador de tempo vive em memória durante a sessão.
- **RN-133 · Som.** Efeitos curtos desligados por padrão em todos os Perfis; o adulto pode ligá-los no próprio Perfil e no Perfil de menor de que é Responsável. Sem música no MVP. Nenhum som de moeda, caixa registradora, caça-níquel ou fanfarra de prêmio (RN-139).
- **RN-146 · Faixa pronta (com IJ-13).** Uma Faixa de menor está pronta quando estes conteúdos estão assinados, nenhum em `draft`:
  - `child_6_9` e `child_10_12`: `content/care/help-child.yaml`, `content/ui/family-consent.yaml` e as `guide_lines` de toda Trilha **presente no manifesto do artefato** cujo `audience` contém a Faixa;
  - `teen_13_17`: `content/care/help-teen.yaml`, `content/ui/family-consent.yaml` e as `guide_lines` de toda Trilha presente no manifesto do artefato cujo `audience` contém a Faixa.
  "Presente no manifesto" inclui Trilha em `draft` no artefato `family` (IJ-13). O `content:build` calcula a lista e grava `minor_bands_ready: AgeBand[]` no manifesto v2, igual para todos os aparelhos (I11). Em RF-49, o botão de uma Faixa que não está pronta não aparece; no lugar, o adulto lê "Perfis para esta idade ainda não podem ser criados: falta a revisão de {itens}." Testes em J8 e J10: com qualquer item da lista em `draft`, o botão daquela Faixa não aparece e a mensagem lista o item; fixture com Trilha `draft` e `guide_lines` sem assinatura `child_specialist` deixa a Faixa fora de `minor_bands_ready`.
- **RN-147 · Modelo do PIN (com IJ-15).** O PIN protege contra a criança, não contra quem tem o aparelho e sabe usar as ferramentas do navegador. PIN de 4 a 6 dígitos, guardado como hash PBKDF2-SHA-256 do WebCrypto, com sal por Perfil e número de iterações fixado no ADR `perfis-de-menores.md` **[H, medir em aparelho de entrada, E-34]**. Depois de 5 erros seguidos, espera crescente (30 s, 1 min, 5 min, 15 min), com o contador em `evolum-meta`. A ajuda nunca passa pelo PIN (I36).
  **"Esqueci o PIN" (IJ-15).** O botão aparece só na tela de PIN aberta com um Perfil adulto ativo, ou no seletor de Perfis quando nenhum Perfil de menor está ativo. Nunca na trava de saída de um Perfil de menor (RF-50) nem em outra tela com Perfil de menor ativo. Ao tocar, o app mostra: "Para criar um PIN novo, o app apaga todos os Perfis de criança e de jovem deste celular. Não dá para desfazer. Quem criar o PIN novo vai ver o que está guardado neste Perfil, inclusive o Espaço pessoal." Com [Apagar e criar PIN novo] (segurar 3 segundos) e [Voltar]. Depois, o app apaga todos os Perfis de menor do aparelho (como RF-57) e pede o PIN novo. Nunca há recuperação por servidor. **Padrão [H]** até b e r decidirem se o reset também apaga o Espaço pessoal do Perfil adulto: não apaga, e o aviso diz isso.
  **Risco aceito [H]:** uma criança que alcance a tela de PIN do adulto e aceite apagar **todos os Perfis de criança e de jovem deste celular** consegue entrar no Perfil adulto, inclusive no Espaço pessoal, sem cifragem até E12. A Orientação ao Responsável (E-31, J14) diz isso em uma frase.
  Testes em J8: 5 PINs errados ativam a espera; "Esqueci o PIN" apaga todos os Perfis de menor e nenhum Perfil adulto; com Perfil de menor ativo, nenhum caminho de tela mostra "Esqueci o PIN".

**Teste familiar e medição**

- **RN-134 · Dado do teste familiar (Nível 1).** Nada do teste familiar conta para F-15, para RF-38 ou para material de captação. Todo relato abre com: "Amostra de uma família, observada pelo autor; não representa o público do Evolum." O que se aprende vem do caderno de observação do adulto, fora do app. Uso público de imagem, relato ou dado do teste dispara o gatilho D-3 (§10.1).

**XP congelado**

- **RN-135 · Congelamento.** (1) Só arquivos de `packages/economy/src/**` alcançam `packages/economy/src/domain/rewards.ts` e `packages/economy/src/infra/schema.ts`, por qualquer caminho (regra `xp-frozen`, §8.5 regra 10; teste `tests/architecture/i48-xp-frozen.test.ts`); (2) nenhuma rota, cron ou job grava em `reward_grant`, `ledger_entry`, `xp_balance` ou `daily_xp`, e o cron de reconciliação (RN-10) não é criado; (3) nenhuma view de `insights`, painel ou relatório lê essas tabelas; (4) o texto "XP" não aparece em nenhuma tela; (5) ADR `docs/adr/xp-congelado.md` com o que está congelado, por quê, o que o piloto precisa mostrar para descongelar e a proibição de "métrica interna"; (6) o XP local já gravado no aparelho fica onde está, no campo `xp?: unknown`, tipo local de `apps/web`, sem leitura, sem import do pacote e sem migração. J2, feito.

**Itens e motor**

- **RN-136 · Níveis e coerência (com BJ-4 e IJ-20).** `Level` aceita `Nm` (N−) e `N0` a `N6` (J1, feito). O `content:check` falha quando o `level` de `content/templates/meta.yaml` difere do `level` do Template registrado com o mesmo `code@version`. A Dificuldade da Trilha limita os níveis usados: Dificuldade 1 usa só `Nm` a `N1`; 2 usa `N0` a `N3`; 3 usa `N2` a `N6` **[H, rever em P9; faixas no ADR `trilhas-e-catalogo.md`]**. A Faixa etária nunca rebaixa nem eleva a matemática: decide só o contexto. **Renovar a Mente tem Dificuldade 2** (BJ-4): usa N0 a N3 (Dia 1 com `mult_decomposicao@2` N2; Dia 8 com N2; Dia 9 com N3). A Dificuldade só recomenda e rotula; a Região adulta não mostra rótulo, então nada muda na tela. `content/paths/renovar-a-mente.yaml` ganha `difficulty: 2` no PR de J3. Testes em J11: fixture de Trilha de Dificuldade 1 com slot N2 falha; fixture com `level` fora da faixa da Dificuldade falha; o catálogo real passa.
  **Slots de medida fora da faixa (IJ-20, decidido por p em `rodadas/2026-12-06-jogo-trilhas-criancas/p-matematico-adendo-2.md` §4.4).** A faixa de níveis da Dificuldade vale para os slots com `assessment_role: none`. Slots com `assessment_role` `pre` ou `post` (RF-34) ficam fora dela: são o instrumento fixo de medida, de N0 a N4. Esses slots continuam sob a regra ⊇ de `audience` (RN-128, RN-137), RN-33 e RN-143. Por isso Renovar a Mente **fica em Dificuldade 2** e `condicional_reciproca@1` (N4) **fica no Dia 4**, como q9 `pre`. O piso da faixa continua. Item de ensino gerado por Template no Dia 4 precisaria de Template N3 ou menor. Testes (J11b): slot N4 `pre` em Trilha de Dificuldade 2 passa; o mesmo slot com `assessment_role: none` falha; slot `pre` fora de `renovar-a-mente` falha (RF-34 CA4); slot `pre` com Template cujo `audience` não contém a Faixa da Trilha falha (⊇).
- **RN-137 · Público do Template (texto da 3.1).** Cada versão em `content/templates/meta.yaml` declara `audience`: as Faixas cujo contexto e cuja faixa numérica a versão serve. Os valores de partida estão em §9.5. Mudar `audience` não muda código nem `lock.json`. Um `audience` com Faixa de menor exige que a versão passe no teto numérico daquela Faixa (RN-143). Teste em J11.
- **RN-143 · Teto numérico por Faixa [H, calibrar no teste; V professora dos anos iniciais e BNCC].** Uma versão com a Faixa no `audience` passa, em 10.000 Sementes, por:
  - `child_6_9` (8 e 9 anos): inteiros até 1.000; dinheiro só em reais inteiros (`,00`); no máximo um fator de dois algarismos numa multiplicação; 10 e 100 não contam (multiplicar por 10 ou por 100 é valor posicional; p, `rodadas/2026-12-06-jogo-trilhas-criancas/p-matematico-adendo-2.md` §1.1). Passar no teto é necessário, não suficiente: o `audience` também é juízo de p;
  - `child_10_12`: até 10.000; centavos permitidos; porcentagem só 10%, 25%, 50%;
  - `teen_13_17`, `adult`: sem teto além de RN-33;
  - contexto proibido em versão com Faixa de menor: boleto, multa, crédito, parcelamento, golpe.
  Teste de propriedade em `@evolum/items`, J11: fixture de `child_6_9` com centavos diferentes de `,00` falha.

**Desenho e arte (valem para qualquer estilo; FJ-20 em aberto)**

- **RN-138 · Cor e símbolo de Trilha.** Toda Trilha tem símbolo (id do catálogo de símbolos), nome e cor. Cor com contraste ≥ 4,5:1 contra a superfície para texto e ≥ 3:1 para UI, e texto sobre ela ≥ 4,5:1, em cada tema existente. Vermelho e laranja reservados à ajuda: o `content:check` recusa cor de Trilha com matiz entre 0° e 40° e saturação acima de 40% **[H; o limiar exato vai no ADR `arte-e-movimento.md`]**.
- **RN-139 · Regras de arte para qualquer estilo.** Toda proposta de estilo e toda peça de arte cumprem: (1) uma metáfora só: o Mapa desenha a Árvore e o terreno; nenhum segundo mapa de progresso; (2) orçamento de RNF-01 medido no CI antes da primeira peça (J4, feito); (3) portão da direção A: a Lição é legível ao sol em tela barata; tema escuro com traço fino de luz é a hipótese de maior risco **[H]**; o teste do item 11 decide; a Moldura pode ter estilo; (4) sem motor de jogo nem biblioteca de animação (RNF-18, §8.5 regra 14); (5) sem brilho de cassino: confete, moeda, baú com "?", som de caça-níquel, partículas de prêmio; (6) sem cadeado, névoa que esconde e silhueta de coleção; (7) símbolo + nome + cor; vermelho e laranja só na ajuda; (8) sem geometria das Sefirot (RN-140); (9) arte original, com licença escrita em `content/art/LICENSES.md`; *Castle of Illusion* e *World of Illusion* só como sensação, nunca personagem, cenário, música, fase, vidas ou *game over* **[V jurídico antes do público]**; (10) funciona para 13–17 e para adulto sem infantilizar; (11) antes da escolha, cada proposta é vista num Android de entrada, ao sol, com letra grande, por pelo menos um adulto do público real e uma criança da família **[H]**; (12) movimento de vida, nunca de recompensa: o que se mexe é o mundo (vento, luz, respiração do Guia); o acerto não explode, não treme, não sorteia. Pixel, 8/16-bit, voxel e blocos estão fora (§0 item 9). A Parada feita acende e fica acesa porque o estado vem da projeção; nada é gravado para isso, e a Região não tem estado "concluída" (I38, I41). Itens 1 a 10 e 12 são checklist de PR de arte (Nível 1); os itens 2, 4 e 7 têm teste (J4, J12).
- **RN-140 · Mapa e Sefirot.** Disposição orgânica e assimétrica; número de Regiões diferente de 10; nada de três colunas nem 22 ligações; a Árvore do Mapa nunca é desenhada sobre o Mapa das Sefirot (RN-85). Com o Jardim no centro, continua valendo. Checklist de arte; o Revisor `jewish` confere o desenho antes da arte final pública **[V `jewish`]**.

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
| `item_template` | `id`, `code`, `version`, `competency_id`, `level` (`Nm`, N0–N6; migration `0002_item_template_level_nm`, J1), `generator_key`, `code_hash` | `UNIQUE (code, version)`; linha nunca apagada (RN-34a) |
| `path` | `id`, `code` (`renovar-a-mente`), `title` | Sem coluna nova na Revisão 3: o `import-plan` importa `paths: [...]`. `subject`, `audience`, `difficulty`, `segments`, `boss_frame`, `treasure`, `discovery` e `guide_lines` **não** vão ao servidor |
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

**Revisão 3: o schema `economy` está congelado (I48).** As cinco tabelas, os `CHECK`, os papéis e os testes de E2 ficam. Nenhuma linha é gravada fora dos testes (RN-135).

A Árvore não tem tabela, e o Mapa também não: `map.ts` fica ao lado de `tree.ts`. A função pura `packages/economy/src/domain/tree.ts` (a mesma no aparelho e no servidor, §8.8) projeta Água, Raízes, Galhos e Folhas a partir de `learning.competency_state`, `learning.mission_log` e `learning.attempt` (RN-12 a RN-17). A rota `GET /api/me/tree` devolve a projeção.

**Schema `insights`**

| Objeto | Conteúdo |
|---|---|
| `app_event` (tabela) | `id`, `type ∈ {sync_batch, offline_used}`, `day`, `payload` (jsonb com contagens; sem texto livre, sem `user_id`, sem `cohort_id`) |
| `care_counter` (tabela) | `day`, `count` |
| `cohort_weekly_snapshot` (tabela) | `cohort_id`, `week_start`, `payload` (jsonb já em faixas, com supressão de RN-70, sem Dias `rest` e sem Dias com `sensitive_topic`) | `PK (cohort_id, week_start)`; o painel lê só daqui |
| Views | `weekly_practitioners`, `lessons_by_day`, `mission_rates` (sem Missão de Dia com `sensitive_topic`, RF-38 CA4), `return_by_choice` (P), `pre_post_gain` (P, por Item), `graduations` (P), `graduations_with_action` (P) |

**Migrations da Revisão 3** (imutáveis depois de aplicadas). Menor não gera linha no banco; nada muda no servidor por causa de menores, Trilhas, Mapa ou Mochila.

| Migration | Mudança | Etapa |
|---|---|---|
| `0002_item_template_level_nm` | `CHECK` de `content.item_template.level` aceita `Nm` além de `N0` a `N6` | J1 (feito) |
| `review_domain_history` | `CHECK` de `content.review.domain` aceita `history` e `early_education` (pedagogo dos anos iniciais; só exigido no Degrau B) | J7 |

### 7.2 Aparelho (IndexedDB)

Há um banco `evolum-meta`, com a lista de Perfis, e um banco `evolum-profile-{profile_id}` para cada Perfil, com as demais stores.

| Banco · Store | Conteúdo | Vai ao servidor? |
|---|---|---|
| `evolum-meta` · `profiles` | `profile_id`, apelido, hash do PIN, sal, `adult_declared_at`, `linked_user_id` (Conta ligada, ou null). **Revisão 3:** `DeviceProfile` é união `adult | minor` (RN-126); o Perfil de menor não tem `adult_declared_at`, nem PIN, e tem `linked_user_id: null` no tipo. O contador de erros do PIN fica aqui (RN-147) | Perfil de menor: **nunca**. Perfil adulto: só `adult_declared_at`, como `profile_started_at`, no primeiro lote depois de cada ligação Perfil ↔ Conta que envia fila (criação ou "Juntar", RN-76) |
| `evolum-meta` · `session_state` | `pending_logout` (bool, §8.7 item 7), `storage_persisted` (resultado de `navigator.storage.persist()`, RF-30) | Não |
| `evolum-meta` · `packs` | hashes dos packs guardados | Não |
| Perfil · `days_done` | Dias concluídos no aparelho (Dias de pausa, RN-27, e conclusões locais), com chave `"{path_code}:{day_number}"` e `done_on` e `done_at` (RN-112, IJ-19) | Não |
| Perfil · `prefs` | tamanho de letra, áudio, contraste, economia de dados, Modo calmo, meta semanal, dia de descanso, hora preferida, fuso. **Revisão 3:** sai `focus`; entram `active_path` (RF-58), `sound_effects` (bool, falso; RN-133), `frame_off` (bool, falso; RF-56), `session_hint_minutes` (só menor; RF-53) e `faith_for_minor` (só menor; bool, falso; RN-130) | Sim, só os campos já espelhados em `identity.profile`, por `PUT /api/me/profile` (RNF-06); os novos **nunca** |
| Perfil · `sync_queue` | tentativas e status de missão pendentes, com `client_event_id`. Nunca recebe escrita com Perfil de menor ativo (RN-127) | Sim, por RF-30; só Perfil adulto com Conta |
| Perfil · `progress_cache` | última projeção da Árvore, estado de Lições (`lessons`, com a chave nova de RN-112). O campo de XP existente (`xp?: unknown`) fica, sem escrita nova e sem leitura (RN-135 item 6). **Antes de E8 (IJ-18):** ganha o conjunto "missões com Fiz ou Tentei alguma vez", e a montagem dos fatos da Árvore (`treeFacts`) lê dele, não da `sync_queue` | Não (cópia local) |
| Perfil · `lesson_resume` | ponto de retomada por Dia, com a chave de RN-112. Nunca gravado em `replay` (RN-119) | Não |
| Perfil · `intake` (nova) | Mochila (RN-123) | **Nunca** |
| Perfil · `personal` | resposta aberta do Dia 1, Fechar o dia, caderno, mapa de apoio, cartas não enviadas que a pessoa escolheu guardar (RN-106) | **Nunca** |
| Perfil · `faith_seen` | ids de Histórias e Práticas já abertas (só booleano), para o Jardim. Nunca ids do Mapa nem de Blocos da tradição judaica (RN-91) | **Nunca** |

Não existe store para a escolha do Portão de segurança nem para o check-in (RN-102, RF-24 CA2). Não existe store de Mapa, Tesouro, Descoberta ou Caderno de descobertas: tudo é derivado (RN-114, RN-118).

**Raiz e envio da fila (IJ-18).** Hoje (J5) a montagem dos fatos da Árvore lê o histórico de Missões da `sync_queue` para manter a Raiz depois de um "Não deu" (RN-12). Quando E8 enviar e esvaziar a fila, esse histórico some e a Árvore regrediria (I5). Por isso, antes de retomar E8, o `progress_cache` guarda o conjunto de RN-12 e a montagem lê dele. Teste: fixture com a fila vazia e o conjunto preenchido mantém a Raiz. Registro também em E8 ("Ao retomar", §10.1) e no ADR de E10.

### 7.3 Pack de lição (CDN)

Caminho: `/packs/{content_hash}.json`. Cache `public, max-age=31536000, immutable`. Um manifesto `/packs/manifest.json` (cache curto, 5 min) lista `day_number → content_hash` e, à parte, o hash do pack do Mapa das Sefirot (`sefirot_map → content_hash`), que é igual para todos e baixado com os demais. Com a flag `sefirot_map` desligada (RN-93), o manifesto não lista o Mapa. Áudio: `/audio/{content_hash}/{n}.{ext}`, nomes por posição, nunca por id de bloco (§8.6 item 6).

Conteúdo do pack de um Dia: metadados (`day_number`, `kind`, `regime`, `axes`, `confessional`), Microlição (telas, versão resumida, áudio opcional), Itens por slot (`item_type`, `activity_kind`, `competency`, `assessment_role`; para gerados: `template_code`, `template_version`, `level`; para autorais: enunciado, opções, gabarito, explicações), `short_slots`, Missão (`mission_code`, `main`, `variants`, `unsent_only`), Bloco opcional (História com `key_verse`, Prática de fé, Fechar o dia ou Bloco da tradição judaica), `sefirot_link` (quando houver), campos do Protocolo P (quando houver), `sensitive_flags`, `promise_disclaimer`, referências e assinaturas resumidas. O código dos Templates não vai no pack: ele está no bundle do app (`packages/core/items`).


**Revisão 3 · manifesto v2 e conteúdo multi-Trilha.** O manifesto v2 substitui o mapa `day_number → content_hash` e é igual para todos os aparelhos (RN-113, I11). `PACK_FORMAT = 2`.

```ts
interface PackManifest {
  format: 2;
  draft: boolean;
  paths: Record<string, {           // chave: path code
    title: string; subject: string; audience: AgeBand[]; difficulty: 1 | 2 | 3;
    symbol: string; color: string; guide: string | null; day_count: number;
    segments: { id: string; title: string; days: [number, number]; boss_day: number | null; treasure: string | null }[];
    days: Record<number, string>;   // day_number → content_hash
  }>;
  treasures: Record<string, string>; // id → content_hash
  guides: Record<string, string>;    // code → content_hash
  art: Record<string, string>;       // id → content_hash
  sefirot_map?: string;              // inalterado (RN-93)
  minor_bands_ready?: AgeBand[];     // RN-146; opcional, entra em J8 sem mudar PACK_FORMAT (MJ-18)
}
```

O pack de um Dia ganha `boss_frame` (com `starts_at_slot`, RN-145), `discovery`, `guide_lines` e `invitation` quando existirem.

**Arquivos de `content/`:**

| Caminho | Conteúdo |
|---|---|
| `content/paths/<code>.yaml` | `code`, `title`, `subject`, `audience` (lista de Faixas), `difficulty` (1..3), `symbol`, `color`, `guide` (opcional), `day_count`, `segments` (RN-115). `renovar-a-mente` tem `difficulty: 2` (BJ-4). As duas Trilhas de Raciocínio têm o mesmo `subject`; Renovar a Mente tem outro (MJ-14) |
| `content/days/<path_code>/NN.yaml` | Dia, como hoje, mais `boss_frame` (só no Dia do Guardião), `discovery` (opcional), `guide_lines` (opcional), `scam_scope` (opcional; valor `password_or_photo`, RN-128) e `invitation` (em Trilha cujo `audience` contém alguma Faixa de menor, no lugar de `mission`, RN-129; MJ-15) |
| `content/treasures/<id>.yaml` | `id`, `name`, `page` (título, 1 a 3 frases, arte opcional), `outside_action` (texto); assinaturas como qualquer bloco |
| `content/guides/<code>.yaml` | RN-120 |
| `content/subjects.yaml`, `content/goals.yaml` | Listas fechadas da Mochila (RN-123) |
| `content/care/help-child.yaml`, `content/care/help-teen.yaml` | Textos de RF-52 |
| `content/ui/family-consent.yaml` | Termo local do Responsável, versionado, com a linha "Fé no app: sim / não" |
| `content/lint/guide-terms.yaml` | RN-121, RN-142 |
| `content/art/**`, `content/art/LICENSES.md` | Arte por hash (J12); layout e orçamento no ADR `stack.md` |
| `content/templates/meta.yaml` | `audience` por versão (RN-137, §9.5); `troco_completar@1` com `level: N0`; `mult_decomposicao@2` (J1) |
| `content/review-config.yaml` | `child_faith_enabled: false` e os domínios `history`, `early_education` |
| `content/reviewers.yaml` | `child_specialist` (bool) por Revisor |

O Dia 1 muda de `content/days/01.yaml` para `content/days/renovar-a-mente/01.yaml` (J3).

**O que muda em cada pacote:**

| Pacote | Mudança | Etapa |
|---|---|---|
| `@evolum/items` | `Level` com `Nm`; `mult_decomposicao@2` (N2); `mult_decomposicao@1` retirada (RN-34b); Templates novos (RN-137, §9.5) | J1 (feito), J11 |
| `@evolum/content` | Modelo multi-Trilha; manifesto v2; regras novas do `content:check` (RN-111, RN-115 a RN-117, RN-120, RN-121, RN-128, RN-129, RN-136 a RN-138, RN-141, RN-145; I39, I40, I44); importação de `paths`; `checkArtBudget` (J4, feito) | J3, J6, J7, J11 |
| `@evolum/learning/domain` | `recommendPaths` (RN-124); `suggestNextDay` recebe os Dias da Trilha ativa | J3, J9 |
| `@evolum/economy/domain` | `tree.ts` (J5, feito) e `map.ts` (J6a, feito); `rewards.ts` congelado e fora do índice | J5, J6 |
| `@evolum/db` | As duas migrations de §7.1 | J1, J7 |
| `@evolum/ui` | Componentes de Mapa (com lista acessível), Parada, Guardião, Tesouro, Caderno de descobertas, balão de fala; tokens de cor por Trilha | J5, J6, J7, J12 |
| `apps/web` | Telas novas e alteradas de §4.15; `lib/local` com Perfil de menor, `intake`, chaves v2 e `done_at`; `lib/api/authed.ts` recusa Perfil de menor; XP fora das telas (J2, feito) | J2 a J10 |
---

## 8. Arquitetura e stack decidida

### 8.1 Decisões

| Tema | Decisão | Fora do MVP |
|---|---|---|
| Repositório | Turborepo + pnpm workspaces | — |
| Apps | **Um** app: `apps/web` (Next.js App Router, TypeScript strict, PWA) | `apps/admin` (fase 2) |
| Packages | Um pacote por domínio, cada um com o seu schema no mesmo PostgreSQL (decisão do fundador; ADRs `fronteiras-de-dominio.md` e `persistencia.md`): `@evolum/items`, `@evolum/content`, `@evolum/learning`, `@evolum/economy`, `@evolum/identity`, `@evolum/insights`, mais `@evolum/db` (só infraestrutura) e `@evolum/ui`. Substitui os três pacotes da 2.1 (`packages/core` único) | `ai`, `i18n`, `validation` separado, `config` separado |
| Conteúdo | Pasta `content/` na raiz (YAML/MDX), compilada por `scripts/content-*.ts` usando `packages/core/content` | Admin editorial |
| Banco | PostgreSQL 16+ (Neon em nuvem; Docker local e no CI) **[V versão]** | Redis, pgvector, grafo |
| ORM | Drizzle; driver `neon-serverless` (Pool/WebSocket) ou `node-postgres` nas rotas transacionais; `neon-http` só em leitura **[V]** | — |
| Auth | Better Auth: Google + código de 6 dígitos por e-mail (plugin de OTP por e-mail **[V versão]**), com link no mesmo e-mail como alternativa | SMS, WhatsApp OTP, plugin anônimo |
| E-mail transacional | Um provedor com API, escolhido no ADR de E7 pelos critérios: preço no volume do piloto, região, DPA para LGPD, SPF/DKIM no domínio próprio **[V preço e região]**. Usado para código de acesso e alertas de operação | Marketing por e-mail |
| Rate limit | Tabela `identity.rate_limit_bucket` no Postgres, janela fixa (RNF-07) | Redis, chave-valor gerenciado |
| UI | Tailwind CSS + shadcn/ui (só os componentes usados). Movimento só com CSS, SVG, Canvas 2D e Web Animations API (RNF-18); sem View Transitions API (IJ-11) | Motion/Framer, View Transitions API, motor de jogo |
| Validação | Zod (conteúdo, API, formulários) | — |
| Offline | Serwist (service worker) + IndexedDB (wrapper `idb`) **[V compatibilidade com a versão do Next e com o empacotador padrão]**. Plano B, registrado no ADR de stack: build com webpack ou service worker escrito à mão (o app shell é pequeno) | — |
| Renderização do aprendiz | Área `(learn)` como shell estático renderizado no cliente; sem Server Components com dado de usuário; blocos sensíveis como estado de tela (§8.6) | SSR com sessão na área do aprendiz |
| Testes | Vitest (unidade e integração com Postgres real), fast-check (propriedades), Playwright (E2E, com emulação de rede e relógio), axe | — |
| Lint | ESLint + `dependency-cruiser` (fronteiras) + lint de conteúdo próprio | — |
| Observabilidade | Sentry com a configuração de §8.9; logs JSON; Vercel Cron para reconciliação, retrato semanal do painel e limpeza de rate limit | Analytics de terceiros, replay de sessão |
| Deploy | Vercel (plano Pro; Hobby não serve para uso não pessoal **[V termos]**), região `gru1` **[V]** | Docker em produção |
| Banco de preview | Branch do Neon criado a partir de um branch-pai `preview-base` com só o seed determinístico, nunca do branch de produção (RF-37) | Cópia de produção em preview |
| Repositório | **Público** por decisão do fundador de 29/11/2026 (substitui "privado" de F-11; ver `AGENTS.md`). Nunca entra segredo, dado pessoal nem texto bíblico licenciado. No piloto não há texto bíblico licenciado (F-09). Se houver no futuro, ele nunca entra no repositório, fica num armazenamento privado e só entra no pack se a licença permitir distribuição em pack público (RN-53, N15) | — |
| Proteção de preview | Deployment Protection da Vercel ligada em todos os previews, porque o preview contém `draft` e, no futuro, texto licenciado (N15) **[V plano]** | Preview público |
| Excluídos | Zustand, TanStack Query, Vercel AI SDK, next-intl, qualquer SDK de LLM; e, desde a Revisão 3 (§8.5 regra 14), `motion`, `framer-motion`, `gsap`, `pixi.js`, `three`, `phaser`, `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `animejs` (lint proíbe) | — |

As versões exatas são as estáveis vigentes no dia da etapa E1, registradas no ADR de stack.

### 8.2 Estrutura de pastas

> **Nota (Revisão 3).** A árvore abaixo é a da 2.1. O código usa pacotes por domínio (`packages/<domínio>/src/{domain,ports,application,infra}`) e rotas em inglês (`(learn)/today`, `learn`, `day/[n]`, `tree`, `me`); vale §0 item 8 e o `AGENTS.md`.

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
10. **XP congelado (BJ-1; J2, feito).** Só arquivos de `packages/economy/src/**` alcançam `packages/economy/src/domain/rewards.ts` e `packages/economy/src/infra/schema.ts`, por qualquer caminho, direto ou por reexportação (regra `xp-frozen`, `reachable: true`). O índice `@evolum/economy/domain` exporta só as projeções (`tree`, `map`). Teste: `tests/architecture/i48-xp-frozen.test.ts`. Qualquer import de `@evolum/economy/composition` alcança `infra/schema.ts` e dispara a regra, de propósito; quem retomar E10 decide a exceção por ADR. **Tarefa de código (MJ-16, J0):** acrescentar `scripts` ao `lint:deps` (hoje `depcruise apps packages`), para a regra também cobrir `scripts/`.
11. **Projeções.** `projectMap` e `projectTree` ficam em `@evolum/economy/domain`; `recommendPaths` em `@evolum/learning/domain`. É proibido reimplementá-los em `apps/web` (amplia a regra 6).
12. **Guia fora do sensível (MJ-5).** Não importam componentes de Guia: `apps/web/lib/screens/{help,check-in,practice}/**`, `apps/web/lib/screens/day/story-view.tsx` e, quando existirem, `forgiveness/**`, `sefirot-map/**`, `tree-origin/**` (I43). Se J7 mover a História para `lib/screens/story/`, a regra passa a citar a pasta.
13. **Mapa sem dado local (IJ-10).** `apps/web/lib/screens/map/**` não importa nada de `apps/web/lib/local/**`. Recebe `MapState` e `TreeState` por props, da mesma leitura que serve a `/tree`. Isso também protege `personal*` e `faith_seen`.
14. **Dependências proibidas crescem:** `motion`, `framer-motion`, `gsap`, `pixi.js`, `three`, `phaser`, `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `animejs`, além das de §8.1 (J4, feito; lista em `ANIMATION_ENGINE_PACKAGES`). A View Transitions API não é dependência, mas também está proibida por RNF-18 (revisão de PR e teste de J6).


### 8.6 Renderização do aprendiz e privacidade de rota (resolve B1)

**Problema.** Se a História fosse um segmento de rota (`dia/[n]/historia`), cada navegação pediria ao servidor o payload daquela rota, com o caminho e o cookie de sessão. O servidor e os logs da plataforma saberiam que a Conta X abriu a História do Dia 3. Isso quebra I11.

**Decisão.**
0. **Revisão 3.** `/learn` é o Mapa; `/day/[n]` aceita `n` de 1 a `MAX_DAY_NUMBER` (30) e a Trilha vem do estado (Trilha ativa); Trilha e Faixa etária nunca aparecem em URL (RN-111). Mapa, Guardião, Tesouro, Caderno de descobertas, Mochila, criação de Perfil de menor e visão do Responsável são estados de tela sem URL própria, como a História. Com `n` acima do `day_count` da Trilha ativa, a rota responde 200 e mostra "Este caminho tem {k} Paradas." (MJ-3).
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
7. **Perfil de menor (Revisão 3, RN-127).** O artefato `family` não tem DSN. Depois do teste familiar, o Sentry só carrega se `evolum-meta` não tiver nenhum Perfil de menor **[H]**. O artefato `fase0` segue estas regras da produção, sem exceção (IJ-17).

### 8.10 Onde há dado pessoal (base do ADR de LGPD)

| Lugar | Dado | Prazo | Apagado na exclusão? |
|---|---|---|---|
| Postgres (cinco schemas + autenticação) | Conta, perfil, consentimentos, tentativas, missões, XP, Turma, formatura. Inclui a conclusão do Dia 16 e o Status de `d16.carta` de quem tem Conta (RN-102); quem lê: a própria pessoa, pela exportação, e quem opera o banco, nos limites do ADR de LGPD | Enquanto a Conta existir | Sim, em até 24 h (RN-74) |
| Backups e restauração a um ponto no tempo do provedor de banco | Cópia do anterior | Prazo do provedor **[V]** | Expira sozinho |
| Logs da plataforma de deploy | IP, caminho, horário | 6 meses **[V jurídico]** (RN-75) | Não; expira |
| Sentry | Erros sem `user` e sem corpo | Prazo mínimo do plano **[V]** | Não; expira |
| Provedor de e-mail | Endereço de e-mail, código enviado | Prazo do provedor **[V]** | Pedido ao provedor, se a API permitir **[V]** |
| `identity.rate_limit_bucket` | Hash com sal de rota + `user_id` ou IP | 24 h | Sim |


### 8.11 Build do teste familiar e da fase 0 (Revisão 3.1, com IJ-3 e IJ-17)

O teste familiar e a fase 0 usam o **mesmo commit**, em dois artefatos de preview:
- **`family`:** `NEXT_PUBLIC_FAMILY_MODE=true`, conteúdo `draft` permitido, sem DSN do Sentry, acesso restrito aos aparelhos da família pela proteção de deploy da plataforma **[V: a proteção usa cookie da plataforma, que não carrega dado de Perfil]**. Aceitável só porque o público é a família, com adulto presente e sem tema sensível. Não vira hábito. Só existe depois de FJ-01 assinada.
- **`fase0`:** `NEXT_PUBLIC_FAMILY_MODE=false`, sem caminho para criar Perfil de menor.
  - **Acesso (IJ-17):** sem conta do participante na plataforma nem login. J13 escolhe o meio (link com segredo de uso único, ou equivalente) e o registra em ADR, conferindo que o service worker e a instalação do PWA funcionam com ele. **[V]** O custo do meio fecha antes de J13.
  - **Sentry:** as regras de produção de §8.9, sem exceção.
  - **Trilhas:** **Padrão** até o checklist de falas do Degrau A estar feito: o manifesto de `fase0` tem só `renovar-a-mente`. `raciocinio-caminhos` (que tem `adult` no `audience`) entra depois desse checklist e da assinatura `history` exigida antes do público (Degrau C).
  - **Dias:** conteúdo `draft` entra só se o Dia não tiver `sensitive_flags`, `content_warning` nem `topics` em `golpe`, `emocao`, `relacao`, `perdao`, `luto` ou `corpo`; esses Dias entram só com a assinatura do Revisor do domínio (I14). Sem a assinatura, a Parada do Dia mostra "Em breve", como Dia sem pack (RF-09). O Dia 8 tem `topics: [dinheiro]` (a moldura é armadilha comercial, com revisão FIN pela 2.1), e não `golpe`.
  - **Caminho crítico:** sem Revisores adultos `mental_health` e `finance` nomeados (F-10), a fase 0 roda sem os Dias 3, 4 e 6 e não testa a fatia. Eles entram no caminho crítico ao lado do psicólogo com CRP de infância (§12.3).
- **Produção:** o build falha com `NEXT_PUBLIC_FAMILY_MODE` verdadeiro ou com `draft`.
- **Testes em J13:** o artefato `fase0` não tem caminho para criar Perfil de menor; um Dia sensível em `draft` não está no manifesto do `fase0`; o build de produção falha com a flag ou com `draft`.

**ADRs da Revisão 3:**

| ADR | Quando | Conteúdo |
|---|---|---|
| `xp-congelado.md` | J2 (feito) | RN-135 |
| `trilhas-e-catalogo.md` | J3 | Matriz como metadado; uma Trilha por célula; layout de `content/`; manifesto v2; Trilha ativa fora da URL; chaves locais e `done_at`; RN-136 (faixas de Dificuldade × nível, regra ⊇, BJ-4) |
| `stack.md` (atualização) | J4 (feito) | Dependências proibidas novas; RNF-01 com medida por linha (IJ-16) |
| `perfis-de-menores.md` | J8 (antes da primeira sessão com criança) | RN-126, RN-127, RN-130, RN-131, RN-146, RN-147 (iterações do PBKDF2, E-34; "Esqueci o PIN", IJ-15); I17 reescrito; I35; I47 |
| `ponto-de-partida.md` | J9 | RN-125; por que não é o teste adaptativo de §11 item 15 |
| `arte-e-movimento.md` | J12 | RN-138, RN-139, RNF-18 (sem View Transitions API, IJ-11); política sobre ferramentas de IA no ateliê (FJ-16) |
| Acesso ao `fase0` | J13 | Meio de acesso sem conta (IJ-17) |
| `mapa-de-jogo.md` | Depois do teste da moldura | Até lá, as regras vivem nesta especificação (RN-114 a RN-119) |
| ADR de E10 (na retomada) | Antes de E8 | Conjunto de Raízes no `progress_cache` (IJ-18) |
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

**Revisão 3.** O Dia 8 é o Guardião do Trecho 1 de Renovar a Mente, com Aquecimento e moldura (§9.5). A Trilha tem Dificuldade 2 (BJ-4); o Dia 4 com `condicional_reciproca` (N4) segue IJ-20 (RN-136).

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

### 9.5 Conteúdo do teste familiar (Revisão 3 e 3.1)

O teste familiar só usa Perfil de menor depois de FJ-01 assinada e do portão de J14 (§10.1). A faixa adulta não depende dele.

**Regiões**

| Região (Trilha) | `audience` | Dificuldade | Rótulo na interface | Símbolo e cor de partida | Trechos e Guardião | Guia | Situação |
|---|---|---|---|---|---|---|---|
| **Renovar a Mente** (`renovar-a-mente`) | `[adult]` | **2** (BJ-4; IJ-20 pode levá-la a 3, RN-136) | — (a Região adulta não mostra rótulo) | broto de três folhas, `#1f5f3f` | Trecho 1 = Dias 1 a 8, Guardião no Dia 8 (FJ-22); Trechos 2 e 3 = Dias 9 a 15 e 16 a 21, sem Guardião até haver conteúdo; o Trecho com o Dia 16 nunca tem Guardião | Nenhum (narrador "vizinho sábio") | Fatia de §9.2; Dia 1 em `draft`; Dias 2 a 8 em escrita (E18) |
| **Raciocínio** (`raciocinio-pedrinhas`) | `[child_6_9, child_10_12]` | 1 | "Raciocínio · Primeiros passos" | triângulo de três pontos, `#2f45a3` | 5 Paradas + Guardião-enigma no Dia 6 | Pitágoras + Protagonista | A escrever (J11, E-26) |
| **Raciocínio** (`raciocinio-caminhos`) | `[child_10_12, teen_13_17, adult]` | 2 | "Raciocínio · Caminhando" | idem; J12 pode variar o tom dentro de RN-138 | 5 Paradas + Guardião-enigma "A feira dos números" no Dia 6 | Pitágoras + Protagonista | A escrever (J11, E-26) |
| **Perguntar** (código neutro) | `[child_10_12, teen_13_17]` no teste; `[child_6_9]` só com perguntas sobre o mundo | 1 | — | lamparina, `#6b3e91` | 5 Paradas + Guardião-afirmação ("Coragem é nunca ter medo") | Sócrates + Protagonista | **Regra de corte:** entra só se estiver escrito e revisado em 3 semanas a partir da verificação da Revisão 3; senão o teste começa sem ele |

- As duas Trilhas de Raciocínio têm o mesmo `title` ("Raciocínio"), o mesmo Guia e o mesmo `subject` (MJ-14); Renovar a Mente tem outro `subject`. A Região mostra o título e o rótulo da Dificuldade.
- Quem vê o quê: filha de 8 → `raciocinio-pedrinhas`; sobrinha de 10 → as duas; sobrinha de 13 → `raciocinio-caminhos`; adulto → `renovar-a-mente` e `raciocinio-caminhos`.
- Os Dias de Raciocínio e Perguntar são `techne`, com no mínimo 3 Itens `knowledge` (RN-25). Raciocínio usa o Eixo M; Perguntar, M e E **[H]**. Nenhum slot `pre` ou `post` nas Trilhas de Raciocínio (RF-34).
- Todo Dia das duas Trilhas de Raciocínio tem Convite, não Missão (RN-129). O Guardião das duas é enigma, nunca golpe (FJ-22); `topics: [dinheiro]` é permitido, `golpe` não.
- As cores são de partida; a cor final depende de FJ-20 e passa por RN-138.

**Slots (p, adendo §4.2 e §4.3).** Cada Dia tem 3 Itens `knowledge`; o Guardião tem 4.

| Dia | `raciocinio-pedrinhas` | `raciocinio-caminhos` |
|---|---|---|
| 1 | "Pedrinhas que contam": `numeros_figurados` ×2, `adicao_compensacao` ×1 | "O lugar de cada algarismo": `valor_posicional` ×2, `troco_completar` ×1 |
| 2 | **"Dobrar a horta"** (era "Dobrar o jardim", MJ-13): `dobro_metade` ×2, `numeros_figurados` ×1 | "Arredondar e devolver": `adicao_compensacao` ×2, `troco_completar` ×1 |
| 3 | "A regra que cresce": `padrao_regra_dada` ×2, `dobro_metade` ×1 | "Quebrar para multiplicar": `mult_decomposicao_inteiros` ×2, `adicao_compensacao` ×1 |
| 4 | "Partes iguais": `repartir_igual` ×2, `padrao_regra_dada` ×1 | "Pedrinhas e regras": `numeros_figurados` ×2, `padrao_regra_dada` ×1 |
| 5 | "Voltar pelo caminho": `raciocinio_inverso` ×2, `estimativa_inteiros` ×1 | "Partes de um todo": `porcentagem_ancora` ×1, `preco_por_unidade` ×1, `raciocinio_inverso` ×1 |
| 6 · Guardião-enigma | **"A horta que não fecha a conta"** (era "O jardim que não fecha a conta", MJ-13): `estimativa_inteiros`, `numeros_figurados`, `repartir_igual`, `raciocinio_inverso` | "A feira dos números": `estimativa_decimais`, `mult_decomposicao@2`, `preco_por_unidade`, `raciocinio_inverso` |

Os nomes "Dobrar a horta" e "A horta que não fecha a conta" são **Padrão**: p ou o editor podem trocar por outro sem "jardim" (ex.: "o pomar"); o lint de RN-141 recusa "jardim" **[D2]**. Substitutos sem Template novo: p, adendo §4.2 e §4.3 (a versão barata de Caminhos roda primeiro).

**Guardião da Região adulta (FJ-22, decidida).** O Guardião do Trecho 1 de Renovar a Mente é o **Dia 8**, com o Núcleo de §9.2 (porcentagem, desconto e preço por quilo) e a moldura "**A promoção que engana**": um folheto com um "leve 3, pague 2" que sai mais caro por quilo e um desconto calculado sobre o preço inflado. É o golpe como mecanismo, sem rosto, sem nome de pessoa, sem grupo social reconhecível, e quem já caiu nunca é tratado como tolo (I34, I24). O Dia 8 tem `topics: [dinheiro]`, não `golpe` (IJ-17). O Dia abre com o **Aquecimento** "Duas contas antes do Guardião": os dois slots `pre` (`preco_por_unidade` q6 e `porcentagem_ancora` q7), sem título nem telas da moldura e sem Microlição antes (RN-145). Depois abre o `boss_frame` (`starts_at_slot` = o primeiro slot depois do Aquecimento), com Itens novos dos mesmos Templates (`assessment_role: none`) e os 2 de revisão (troco e decomposição), com dica em três degraus. Versão curta, se faltar tempo: os 2 `pre` + 2 Itens da moldura. Tesouro de partida: página "Como ler uma promoção" + a Missão do Dia 8 (comparar o preço por quilo de dois itens). Revisores: MAT, FIN, LS (E-25). O Dia 8 continua com o mesmo número, Missão e Bloco opcional (História de Isaque). **Limite registrado [H]:** o nome do Tesouro aparece no Mapa antes do Dia 8; é um nome, não um método; a análise de RF-34 CA3 relata o *n* por Item. Para criança e jovem, o Guardião é sempre enigma, nunca golpe (FJ-22).

**Templates** (legenda: ● serve; — não serve; mudanças nos 9 existentes são só de `meta.yaml`, RN-137)

| Template | Nível | 8–9 | 10–12 | 13–17 | Adulto | Uso no teste |
|---|---|---|---|---|---|---|
| `valor_posicional@1` | N0 | — | ● | ● | ● | Caminhos D1 |
| `troco_completar@1` | N0 | — | ● | ● | ● | Caminhos D1, D2 |
| `adicao_compensacao@1` | N1 | ● | ● | ● | ● | Pedrinhas D1; Caminhos D2, D3 |
| `mult_decomposicao@1` | N1 | — | — | — | — | Retirada (RN-34b) |
| `mult_decomposicao@2` | N2 | — | ● | ● | ● | Renovar a Mente D1; Caminhos Guardião |
| `padrao_regra_dada@1` | N1 | ● | ● | ● | ● | Pedrinhas D3, D4; Caminhos D4 |
| `raciocinio_inverso@1` | N1 | ● | ● | ● | ● | Pedrinhas D5, D6; Caminhos D5, D6 |
| `condicional_reciproca@1` | N4 | — | — | ● | ● | Fora do teste (Renovar a Mente D4: IJ-20, RN-136) |
| `preco_por_unidade@1` | N2 | — | ● | ● | ● | Renovar a Mente D8; Caminhos D5, D6 |
| `porcentagem_ancora@1` | N2 | — | ● | ● | ● | Renovar a Mente D8; Caminhos D5 |
| `numeros_figurados` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D1, D2, D6; Caminhos D4 |
| `dobro_metade` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D2, D3 |
| `repartir_igual` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D4, D6 |
| `estimativa_inteiros` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D5, D6 |
| `estimativa_decimais` (novo) | N2 | — | ● | ● | ● | Caminhos D6 |
| `mult_decomposicao_inteiros` (novo) | N1 | — | ● | ● | ● | Caminhos D3 |
| `amigos_do_dez`, `agrupar_dezenas` (novos) | Nm | ● | — | — | — | Fase 2 |
| `area_quadradinhos`, `perimetro_cerca`, `tabuada_arranjo`, `ler_grafico_barras` (novos) | N1 | ● | ● | ● | ● | Fase 2 |
| `parcelado_diferenca` | N3 | — | — | ● | ● | Renovar a Mente D9 |

- `estimativa_faz_sentido` sai; entram `estimativa_inteiros` (N1) e `estimativa_decimais` (N2), com núcleo puro compartilhado. Cada versão tem um só `level`.
- `numeros_figurados`: quadrado e triângulo, lados 2 a 6, regra dada ou escolhida, três distratores nomeados; pedrinhas em SVG a partir dos `params`; sem "número perfeito", "sagrado", "seu número".
- `estimativa_*`: metade das Sementes com conta certa; distratores `aceitou_sem_conferir`, `recusou_conta_certa`, `razao_errada`; Competência `estimativa.ordem_de_grandeza`.
- Cada Template segue E3: parâmetros com restrição explícita, distrator por regra de erro nomeada (RN-32), explicação passo a passo, oráculo independente nos testes de propriedade, teto por Faixa (RN-143), assinatura MAT e revisão de microcopy com alguém de EJA e, para criança, com professora dos anos iniciais (FJ-08).
- **Ordem de autoria em J11:** (1) `estimativa_inteiros`, (2) `numeros_figurados`, (3) `dobro_metade`, (4) `repartir_igual`, (5) `mult_decomposicao_inteiros`, (6) `estimativa_decimais`.

**Quem revisa no teste familiar**

| Papel | O quê | Sem a assinatura |
|---|---|---|
| Psicólogo com CRP **e experiência em infância** (`mental_health`, `child_specialist: true`) | `help-child.yaml`, `help-teen.yaml`, falas de Guia para menor, termo local, Orientação ao Responsável | **Nenhuma sessão com criança** (portão de J14, sem exceção; RN-146) |
| Educador matemático (MAT) | Templates novos e `mult_decomposicao@2` | Template fica `draft`; no artefato `family`, `draft` é aceito (§8.11) |
| Filosofia antiga ou letras clássicas (`history`) | Falas `source` e `biographical` de Pitágoras e Sócrates | No teste: checklist à mão contra d2, d3 e r (Degrau A). Antes do público: assinatura obrigatória |
| Linguagem simples (LS) | Tudo | Igual à fatia |
| Professora dos anos iniciais (`early_education`) | Registro 8–9 | Recomendado antes de C; obrigatório antes do público (Degrau B) |
| Revisores adultos `mental_health` e `finance` (F-10) | Dias 3, 4 e 6 da fatia no artefato `fase0` | Os Dias ficam fora do `fase0` (§8.11, IJ-17) |

---

## 10. Plano de implementação

Etapas pequenas e ordenadas. Cada etapa termina com CI verde e um PR revisado. O engenheiro não pula etapas. Onde uma etapa depende de pessoa (revisor, fundador), o código fica pronto e o conteúdo entra como `status: draft`, que o build de produção nunca publica (o preview mostra, com faixa, RF-37).

**Telas que a fase 0 deve mudar.** Nomes, onboarding, Árvore visual e textos de tela são os itens mais prováveis de mudar com a fase 0 (E-11). O engenheiro os implementa funcionais e acessíveis, mas não investe em acabamento visual antes da primeira rodada de protótipo. Eles levam o rótulo `fase0-instavel` no backlog.

> **Revisão 3.** E0 a E6 estão feitas. Desde 06/12/2026 o plano segue as etapas J0 a J14 de §10.1, com a faixa adulta em paralelo. E7, E8 e E9 estão pausadas por decisão; E10 (resto), E14, E15, E16 e E19 estão paradas por dependência; E17 não pausa. A situação de cada etapa está em §10.1, "Pausas e retomada". Onde E1 a E19 dizem `core/<x>` ou `/dia/{n}`, vale §0 item 8.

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

> **Revisão 3:** feita. O "Pronto quando" passa a ser o de J2: um Visitante conclui o Dia 1 em modo avião e vê "Você praticou: …" sem número (I48). J3 troca as chaves locais (RN-112).

- **Objetivo:** fazer o Dia 1 inteiro sem conta e sem rede.
- **Entregáveis:** download e pré-cache de **todos** os packs publicados pelo manifesto (RF-30); declaração 18+ na entrada (RF-04); player (RF-10 a RF-14) com Itens gerados e autorais, "Não sei", feedback, "Tentar de novo" local, TTS, versão de 3 min (`short_slots`), retomada; registro só da primeira resposta por slot (RN-28); Dia de pausa com "Seguir" e store `days_done` (RN-27); `sync_queue` no IndexedDB; bancos `evolum-meta` e `evolum-profile-{id}` (§7.2); Perfis do aparelho (RF-06 sem cifragem); onboarding na ordem de RF-03; Revisão espaçada local (RN-21, RN-29) e Praticar (RN-29a) para Visitante, usando as funções puras de `core/*/domain` (§8.8); pedido de `navigator.storage.persist()` depois da primeira Lição e aviso na oferta "Guardar minha árvore" se negado (RF-30, N6); regra de sugestão da tela Hoje com a exceção de `content_warning` (RN-26, R2-I2); seletor de voz que só aceita `localService === true` (RF-10 CA2, R2-I4).
- **Arquivos:** `apps/web/app/(learn)/dia/[n]/page.tsx` (estático), `apps/web/lib/screens/lesson/**`, `apps/web/lib/local/**`.
- **Testes:** E2E RF-02 CA1 e CA2 (nenhum POST); declaração 18+ na entrada (RF-04 CA3); retomada no Item 3; cronômetro ausente (I27); Itens `discernment` fora da fila; "Tentar de novo" não altera a resposta gravada; versão de 3 min registra `variant: short`; Dia 7 conclui com "Seguir" e a tela Hoje passa a sugerir o Dia 8; Revisão de Competência revisável do Dia 3 funciona offline no Dia 8 (com a fixture de 6 Itens autorais); Competência não revisável não aparece em Praticar e não tem lugar de Folha (RN-29, N5); Praticar numa Competência não devida não muda `next_review_on`; `persist()` é pedido uma vez e o resultado fica só em `evolum-meta`; com fixture de Dia com `content_warning` pulado e Dia seguinte concluído, a tela Hoje sugere o Dia depois desse (RN-26); seletor de voz (unidade): só vozes locais são escolhidas; sem voz local e sem áudio humano, "Ouvir" fica indisponível com a frase de RF-10 CA2; nenhuma voz com `localService === false` é usada.
- **Pronto quando:** um Visitante conclui o Dia 1 em modo avião e vê "+10 XP guardado neste celular".

### E7 · Conta, idade e consentimento

> **Revisão 3:** pausada até P9 (FJ-15/FJ-10, a assinar). Ao retomar: ver §10.1.

- **Objetivo:** guardar a Árvore com segurança mínima.
- **Pré-requisito:** a decisão de §8.7 registrada em `docs/adr/perfis-e-sessao.md`; ADR do provedor de e-mail (§8.1).
- **Entregáveis:** Better Auth (Google, código de 6 dígitos por e-mail, link como alternativa); declaração 18+ no registro (RF-04); consentimento versionado com as finalidades de RN-77; tela "Guardar minha árvore" e pergunta "Juntar?" (RF-05); ligação Perfil ↔ Conta e logout na troca de Perfil (§8.7), com `pending_logout`, guarda `lib/api/authed.ts` e recusa da mesma Conta em segundo Perfil (§8.7 itens 7 a 9, N2), inclusive a guarda da área `facilitador/` (RF-32 CA8, R2-M4); validade de 10 min e 5 tentativas do código (RF-05 CA7, N11); `identity.profile` espelhando preferências por `PUT /api/me/profile` (RNF-06, N10); rate limit em Postgres (RNF-07); headers e CSP.
- **Arquivos:** `apps/web/app/api/auth/**`, `packages/core/identity/**`, `apps/web/lib/local/profiles.ts`.
- **Testes:** registro sem 18+ → 403; consentimento gravado com versão e finalidade; pessoa A não lê perfil de B; login sem CAPTCHA; testes de §8.7 (Perfil 2 nunca autenticado como Perfil 1; "Não juntar" não envia nada; Perfil já ligado recusa outra Conta; troca em modo avião e volta da rede sem resposta autenticada ao Perfil 2; mesma Conta recusada em segundo Perfil); 6ª tentativa de código recusada e código invalidado; rate limit devolve 429 na 31ª requisição do minuto.
- **Pronto quando:** criar Conta, sair, entrar de novo e ver o mesmo perfil; o código por e-mail funciona no PWA instalado num Android real com Gmail (RF-05 CA5); o login com Google volta ao PWA instalado (RF-05 CA8, N14).

### E8 · Aprendizagem no servidor

> **Revisão 3:** pausada até P9. **Ao retomar:** `path_code` de qualquer Trilha com `audience` adulto; payload sem estado de progresso (I16); **antes de enviar e esvaziar a fila**, o `progress_cache` guarda o conjunto "missões com Fiz ou Tentei alguma vez", e a Árvore lê dele (IJ-18, §7.2), com o teste da fila vazia.

- **Objetivo:** receber a fila, recorrigir e atualizar Domínio e Revisão.
- **Entregáveis:** `POST /api/sync` (§8.4, com `path_code`, `profile_started_at` e 413 antes de tudo); `PUT /api/me/profile`; `GET /api/me/cohort`; `core/learning` (registrar tentativa, recorreção RN-23/RN-24, `competency_state`, `mission_log`, `learning_event` na mesma transação); conteúdo importado no deploy.
- **Arquivos:** `packages/core/learning/**`, `apps/web/app/api/sync/route.ts`.
- **Testes (Postgres real):** mesma tentativa enviada 50 vezes em paralelo → 1 `attempt`; Semente de geração adulterada → rejeitada; "correto" do cliente ignorado; `assessment_role` enviado pelo cliente é ignorado e derivado de `lesson_slot`; variante `short` sem todos os `short_slots` → Lição não concluída; Lição com slot `review` gera dois `learning_event`; fila de Visitante com 120 dias sincroniza inteira depois da Conta (RN-76, N3); "Juntar" com fila de 120 dias de um Perfil mais antigo que a Conta sincroniza inteira, e `local_started_at` desce para o início desse Perfil (R2-I3); segundo aparelho com Perfil mais antigo idem; `profile_started_at` maior que o gravado não muda `local_started_at`; com `local_started_at` nulo, evento antigo é aceito e `origin` registrado (R2-M5); evento anterior a `local_started_at` → `rejected: stale`; lote de 101 eventos → 413 sem nenhum item processado; slot 99 com `assessment_role = none` e fora da cobertura (N13); Praticar com Competência não devida não avança a agenda, e o servidor ignora o que o cliente disser (RN-29a); `path_code` desconhecido → `rejected`; preferências chegam por `PUT /api/me/profile` e nenhum outro campo (N10); Domínio só com acertos em 2 Dias do calendário; agenda de Revisão; rota de cada Dia publicado acessível (I1).
- **Pronto quando:** a fila do Visitante sincroniza depois da Conta e o servidor mostra o mesmo estado de Competências que o aparelho.

### E9 · Economia de XP

> **Revisão 3: suspensa, não apagada (I48).** Só volta por decisão escrita do fundador e ADR. Os testes de I3, I7 e I16 que ela tinha estão em J2, J5, J6 e E2. O texto abaixo fica para a retomada.

- **Objetivo:** XP correto, uma vez, com gates.
- **Entregáveis:** `reward_rule` inicial (RN-02, RN-03); `applyRewards` com gates (RN-05), teto (RN-04), idempotência (RN-08); reconciliação diária via Vercel Cron (RN-10); ADR "quatro regimes e gates".
- **Arquivos:** `packages/core/economy/**`, `apps/web/app/api/cron/reconcile/route.ts`.
- **Testes:** **Nível 0 I3, I7, I16 e RN-05**: nenhuma regra aceita `discernment`, `contemplative_practice`, `estudo_fe`, `pratica_fe`, `confessional`, `mission`; toda regra tem valor fixo; 50 grants paralelos do mesmo grant → 1 lançamento; **duas sincronizações paralelas da mesma pessoa, no mesmo dia, com grants diferentes, partindo de `daily_xp = 40` → só um lançamento de 10** (RN-04); teto de 50 XP; nova versão de conteúdo do mesmo Dia não gera XP de novo (RN-02); reconciliação detecta divergência forçada; teste de propriedade de §8.8 (aparelho e servidor chegam ao mesmo estado).
- **Pronto quando:** recarregar a página mostra o XP certo depois de offline, retry e duas abas.

### E10 · Missões e Árvore

> **Revisão 3:** a parte de aparelho foi antecipada em J5 (`projectTree`, tela `/tree`, feita). O resto (`GET /api/me/tree`, página "De onde vem a imagem da árvore", componente `sefirot-map`) está parado até P9. "Missão não gera XP" passa a "Missão não grava nada além do Status". O ADR de E10 registra IJ-18.

- **Objetivo:** a ação fora da tela aparece como Raiz.
- **Entregáveis:** UI da Missão (RF-15); `core/economy/domain/tree.ts` (RN-12 a RN-18); `GET /api/me/tree`; tela Minha Árvore com lista acessível e Jardim sempre presente (RF-16); ilustrações SVG (Água, Raízes, 6 Galhos, Folhas, Jardim); página "De onde vem a imagem da árvore" e componente `sefirot-map` com lista acessível, atrás da flag (RF-40, RN-90, RN-93).
- **Arquivos:** `packages/core/economy/domain/tree.ts`, `apps/web/app/(learn)/arvore/**`, `packages/ui/tree/**`.
- **Testes:** **I5**: teste de propriedade de não regressão com 1.000 sequências aleatórias de eventos (inclusive `fiz` → `nao_deu`, nova `mission_version` da mesma Missão, e zero eventos → Água presente); **RN-85**: remover `sefirot_link` de todos os packs não muda `tree_state`; **RN-90**: Mapa com DOM idêntico para 0 e 21 Dias concluídos; **RN-93**: com a flag desligada, a página mostra só "Na Bíblia"; **RF-40 CA5**: flag desligada e só EVG assinado → página com "Na Bíblia"; nenhum bloco assinado → o link não aparece na Árvore (R2-I5); Missão não gera XP; payload de Missão sem texto; TalkBack lê a lista na ordem.
- **Pronto quando:** marcar "Tentei" no Dia 1 faz uma Raiz aparecer, e nada a remove.

### E11 · Camada de fé local

> **Revisão 3:** faixa adulta, não para. O "Pronto quando" passa a: "quem pula todos os Blocos opcionais conclui a fatia com a mesma Árvore, salvo o Jardim" (sai "mesmo XP"); nenhuma Descoberta nem Tesouro em bloco de fé (I44).

- **Objetivo:** oferecer a Escritura sem que o servidor saiba.
- **Entregáveis:** player de História (RF-17) com Texto recontado, Versículo-chave "(adaptado)", Compreensão local e o nome da coleção "Gente que voltou"; Prática de fé (RF-18); botão "Pular" em todo bloco de fé, sem interruptor de ocultar (RF-19, F-05); blocos de `sensitive_flags`, `promise_disclaimer`, rodapé, tela "O que perdão não é" e cabeçalho de fonte judaica (RF-20); Bloco da tradição judaica (RN-82); download de áudio por grupo completo do Dia, sem cookie (§8.6 item 6, N1); telas do Protocolo P com fixtures (RF-41, RN-100, RN-106), com o Portão no lugar do check-in (R2-M1) e o botão [Ler "o que perdão não é"] na ajuda aberta pelo Portão (RF-23 CA7, R2-M2); fixture do substituto de `techne` do Dia 16 para P13 (R2-M9); `faith_seen` e Jardim.
- **Arquivos:** `apps/web/lib/screens/story/**`, `apps/web/lib/screens/practice/**`, `apps/web/lib/screens/forgiveness/**`, `apps/web/lib/audio/**`, `packages/ui/blocks/**` (estados de tela, sem rota própria, §8.6).
- **Testes:** **I11**: E2E com Playwright interceptando toda requisição durante os Dias 1 a 8, o Mapa e a fixture da Lição de perdão (abrindo e pulando cada Bloco opcional; com e sem sessão) e falhando se **corpo, URL, query ou cabeçalho** contiver item da lista de ids sensíveis de §8.6 (que exclui `lesson_day`, `lesson_hash`, `item_ref`, `competency_code` e `mission_code` do Núcleo, R2-I1), ou se uma URL de áudio de bloco sensível for pedida fora do grupo do Dia ou com cookie; a fixture do Dia 16 não faz nenhum pedido de áudio; em conteúdo com `topic: perdao` o check-in não aparece; a ajuda aberta pelo Portão mostra [Ler "o que perdão não é"] e, aberta de outro lugar, não mostra; abrir uma História não muda a URL; "Ler na sua Bíblia" não faz requisição; **I23**: Agar mostra 180 e 100 antes do Contexto; cabeçalho de fonte judaica gerado (RN-92); **RN-91**: abrir o Mapa não grava nada, nem em `faith_seen`; **RF-19**: não existe interruptor de ocultar fé; XP, Constância e Árvore iguais abrindo ou pulando o Bloco; Prática de fé não grava nada; **P1 a P14** (RN-103) com a fixture do Dia 16.
- **Pronto quando:** os testes passam e uma pessoa que pula todos os Blocos opcionais conclui a fatia com o mesmo XP e a mesma Árvore, salvo o Jardim, de quem abre todos.

### E12 · Espaço pessoal

> **Revisão 3:** faixa adulta, não para. O bloqueio por PIN foi para J8.

- **Objetivo:** reflexão sem exposição.
- **Entregáveis:** Fechar o dia (RF-21); caderno; carta não enviada com padrão "não salvar" (RN-106); exportação local e "Apagar tudo" (RF-22); PIN; **spike de cifragem** (RN-71) com medição no aparelho de referência e ADR com o resultado e com o modelo de ameaça de RN-71.
- **Arquivos:** `apps/web/lib/local/personal*.ts`, `apps/web/app/(learn)/eu/espaco/**`.
- **Testes:** nenhuma requisição ao salvar ou exportar; troca de Perfil não vaza dados; lint de §8.5 item 4.
- **Pronto quando:** o ADR de cifragem registra a decisão (implementar no piloto ou manter só o aviso do RF-06 CA2).

### E13 · Constância, retorno e Modo calmo

> **Revisão 3:** faixa adulta, não para. O teste global de "XP" fica em J2; aqui, o Dia 1 e o Mapa em Modo calmo sem animação (RNF-18).

- **Objetivo:** ritmo sem cobrança.
- **Entregáveis:** meta semanal, descanso e hora preferida (RF-26); saudação de retorno (RF-27); Modo calmo (RF-28); preferências de acesso (RF-29).
- **Testes:** **I4**: E2E dos 30 dias **[D2]** com relógio simulado; descanso conta como praticado; zera na segunda; **I28**: Dia 1 em Modo calmo sem "XP"; **P1** com relógio simulado: "Pular sem perda" na fixture do Dia 16 não muda a Constância da semana (RN-103, R2-M6).
- **Pronto quando:** os E2E passam.

### E14 · Turma e Facilitador

> **Revisão 3:** parada até P9 (depende de E7). Perfil de menor nunca entra em Turma.

- **Objetivo:** apoiar o encontro, que é o centro do piloto (g §3.4).
- **Entregáveis:** entrar e sair de Turma (RF-31) com consentimento `participacao_turma`; mensagem "Sua turma foi encerrada." (RN-78, N12); Semana da Turma (RF-31a); papel `facilitator` por CLI; área do Facilitador com criação de Turma, código, Semana da Turma, roteiro imprimível da Semana 1, contagem de presença e painel (RF-32); cron semanal que grava `insights.cohort_weekly_snapshot` com faixas, supressão de RN-70 (inclusive 0 e complemento 0), sem Dias `rest` (N7) e sem Dias com `sensitive_topic` (RF-32 CA7, R2-I6); frase fixa para Turmas de 5 a 9 (R2-M7); `revoked_at` em `participacao_turma` ao sair da Turma e na exclusão do Facilitador (RN-78, R2-M8); guarda da página `facilitador/` (RF-32 CA8); flag `COHORT_CODE_REQUIRED`.
- **Arquivos:** `apps/web/app/facilitador/**`, `apps/web/app/api/cohort/**`, `apps/web/app/api/cron/cohort-snapshot/route.ts`, `packages/core/insights/domain/k-anon.ts`, `scripts/cli.ts`, `content/circles/semana-1.yaml`.
- **Testes:** turma com 4 membros não mostra números; célula com valor 0 a 4 suprimida; célula com complemento 0 a 4 suprimida (ex.: 5 de 6 concluíram → "—"; 10 de 10 concluíram → "—"); números em faixas a partir de "5 a 9", sem "menos de 5"; o Dia 7 não aparece no painel; com o seed do Dia 16, o painel não tem linha do Dia 16 nem de `d16.carta`; Turma de 7 membros mostra a frase "Com menos de 10 pessoas..."; membro de Turma de Facilitador excluído vê "Sua turma foi encerrada." e o seu `participacao_turma` tem `revoked_at`; sair da Turma grava `revoked_at`; Perfil 2 depois de troca sem rede não vê dados do Facilitador do Perfil 1; o painel não muda entre dois snapshots; resposta da API do painel não contém `user_id`, nome ou e-mail; não Facilitador recebe 403; teste de propriedade de RN-70.
- **Pronto quando:** um Facilitador de teste cria Turma, 10 contas entram, e o painel mostra as faixas corretas no snapshot seguinte.

### E15 · Métricas, observabilidade e contador de ajuda

> **Revisão 3:** parada até P9 (depende de E8). Teste novo de I46: nenhuma view com duração de sessão; nenhuma view lê tabela de XP (I48).

- **Objetivo:** medir o que importa sem invadir.
- **Entregáveis:** views de `insights` (RF-38) e `docs/product/metricas.md` com a definição SQL de cada métrica; `insights.app_event` sem `user_id` e sem `cohort_id`; `POST /api/care/shown` (RF-39); scrubbing do servidor no Sentry (o cliente já foi configurado em E5); logs JSON; alertas de gasto.
- **Testes:** views não referenciam tabelas de fé (não existem no servidor) nem tempo de tela; `care/shown` sem cookie; Sentry não recebe corpo de `/api/sync`; `app_event` rejeita `payload` com chave `user_id` ou `cohort_id`; com o seed do Dia 16, `mission_rates` não tem linha de `d16.carta` e `lessons_by_day` tem o Dia 16 (RF-38 CA4, R2-I6); cada métrica de `metricas.md` roda sobre o seed e devolve o valor esperado.
- **Pronto quando:** uma consulta `select * from insights.weekly_practitioners` devolve números corretos sobre dados de seed.

### E16 · Privacidade da Conta

> **Revisão 3:** parada até P9 (depende de E7).

- **Objetivo:** cumprir LGPD na prática.
- **Entregáveis:** termos e política em linguagem simples (texto revisado por jurídico **[V]**), com o texto sobre backups e logs de RF-33 CA2; exportar (RF-33 CA1); excluir com `evolum_privacy` (RN-74); ADR de LGPD com fornecedores, regiões e a tabela de §8.10 com prazos conferidos; o ADR registra que, com Conta, a conclusão do Dia 16 e o Status de `d16.carta` ficam no servidor, quem pode lê-los e que nenhum outro dado do perdão sai do aparelho (RN-102, R2-I1).
- **Testes:** exportação completa; depois da exclusão, nenhuma linha com o `user_id` em nenhum dos cinco schemas nem nas tabelas de autenticação; sessão encerrada; linhas de rate limit da pessoa apagadas; exclusão de Facilitador apaga suas Turmas (RF-33 CA4).
- **Pronto quando:** o teste de exclusão passa contra Postgres real.

### E17 · Desempenho e aparelho real

> **Revisão 3.1: não pausa.** O orçamento de bundle já está no CI (J4, RNF-01). O relatório em Android de entrada inclui a Lição ao sol, o Mapa e o Guardião (RN-139 itens 3 e 11), e LCP e INP da rota de Lição, que são o portão real de RNF-01.

- **Objetivo:** funcionar no celular do público.
- **Entregáveis:** orçamento de bundle no CI (RNF-01); Lighthouse com throttling 3G no CI para entrada e Dia 1; modo economia de dados; relatório de teste manual em 3 aparelhos de entrada com TalkBack, incluindo o Mapa (RN-95) e o resultado de `navigator.storage.persist()` com o PWA instalado e não instalado (RF-30 CA5, N6); vozes disponíveis e valor de `localService` em cada aparelho, e se "Ouvir" funciona só com voz local (RF-10 CA2, E-05, R2-I4).
- **Testes:** CI falha acima do orçamento.
- **Pronto quando:** o relatório de aparelhos está em `docs/architecture/device-report.md` e as metas passam ou têm ADR de exceção.

### E18 · Conteúdo da fatia

> **Revisão 3:** faixa adulta, não para. O Dia 8 ganha Aquecimento e moldura de Guardião (§9.5, E-25), com `topics: [dinheiro]`.

- **Objetivo:** os 7 Dias com assinaturas reais.
- **Entregáveis:** `content/days/{01,02,03,04,06,07,08}.yaml` com Lições, Itens, Missões e Blocos opcionais de §9.2; Templates com assinatura MAT; `contacts.yaml` (com 180, 100, 188 e 190), `flags.yaml` e `forgiveness.yaml` com assinatura PSI; Histórias em Texto recontado + Versículo-chave, assinadas por EVG (F-09); texto de entrada assinado por EVG e JUD (RF-01 CA5); Mapa e cabeçalho de fonte judaica assinados por JUD, se houver Revisor judeu (senão, flag desligada); áudio humano do Núcleo quando houver orçamento.
- **Dependências humanas:** os Revisores de §9.3 (MAT, FIN, PSI, EVG, JUD e LS), nomeados em F-10.
- **Testes:** `content:check` verde sem nenhum `draft` nos Dias da fatia; todas as assinaturas com `block_hash` atual e aprovação válida (RN-59).
- **Pronto quando:** cada Dia publicado tem todas as assinaturas exigidas e foi lido no preview pelo Revisor no celular.

### E19 · Prontidão para uso real

> **Revisão 3:** parada até P9. Inclui o Degrau C (§10.1).

- **Objetivo:** entregar a fatia a um primeiro grupo mediado.
- **Entregáveis:** deploy de produção na Vercel (Pro) com Neon de produção; checklist de E0 a E18; checklist Nível 1 revisado; termo de parceria assinado com o primeiro parceiro (§12.1, F-08); respostas do jurídico a E-09, E-17 e E-22 aplicadas; texto de entrada com as assinaturas EVG e JUD (RF-01 CA5); teste manual de login Google e de código por e-mail no PWA instalado (RF-05 CA5 e CA8); código de conduta do Facilitador com as cláusulas "Sefirot só a partir do roteiro revisado" e "perdão não é tema de Círculo" (F-08, RN-94, RN-108); data do primeiro uso real cumprida.
- **Pronto quando:** um Facilitador real conduz o Círculo da Semana 1 com uma Turma real, e nenhum invariante Nível 0 está vermelho.

**Ordem e paralelismo.** E0 → E1 → E2 → E3 e E4 em paralelo → E5 → E6 → E7 → E8 → E9 → E10 → E11 → E12, E13 e E14 em paralelo → E15 → E16 → E17 → E18 → E19. E18 começa como trabalho editorial logo depois de E4, porque depende de pessoas, não de código.

**Estimativa e cortes.** Estimativa grosseira para um engenheiro experiente, só código: E0 a E17 em 10 a 16 semanas **[H, do parecer o]**, mais 1 a 2 semanas pela Revisão 2 (Mapa, Protocolo P, check `review-approvals`) **[H]**. O caminho crítico real é E18 (revisores e licença). Se a data do primeiro uso real (F-12) não couber, corta-se nesta ordem: (1) cifragem com PIN de E12 (já é P); (2) Lighthouse no CI de E17 (fica o orçamento de bundle); (3) views de E15 além de `weekly_practitioners` e `lessons_by_day`; (4) roteiro em áudio de E14. Nenhum invariante Nível 0 entra na lista de cortes.

### 10.1 Etapas J0 a J14 (Revisão 3 e 3.1)

Cada etapa termina com CI verde e PR revisado. Estimativas grosseiras, para um engenheiro experiente **[H]**. Marcas: **[P]** protótipo jogável; **[C]** primeira sessão com criança; **[Pub]** antes do público.

**Ponto de partida.** E0 a E6 feitas. E1: regras novas de `dependency-cruiser` entram em J2, J4, J6, J7. E2: ledger congelado (I48); migrations novas em J1 (feita) e J7. E3: J1 corrigiu `mult_decomposicao` e `troco_completar`; J11 acrescenta Templates. E4: J3 torna multi-Trilha; J6, J7, J11 acrescentam regras. E5: J10 acrescenta a ajuda por faixa. E6: J2 tirou o XP; J3 troca as chaves locais.

| Etapa | Objetivo e entregáveis | Testes principais | Estado e condição |
|---|---|---|---|
| **J0** · Documentos · [C] | Incorporar Revisão 3 + 3.1 neste documento, com a errata da segunda verificação de o (§17); `docs/product/prd.md`; `AGENTS.md` (invariantes, regras 10 a 14, nomes, fora de escopo); `decisoes-do-fundador.md` com as FJ a assinar (pelo fundador, não por agente) | Revisão humana | Incorporação feita nesta revisão. **Pronto quando** o fundador assinar FJ-01 e o engenheiro conferir o PR contra a errata. Tarefa de código pendente: MJ-16 (`scripts` no `lint:deps`) |
| **J1** · Correções de p · [C], [Pub] | `mult_decomposicao@2` (N2); `@1` retirada (RN-34b); `CENT_STEP` removido; `Level` com `Nm`; migration `0002_item_template_level_nm`; `meta.level = registry.level` | RN-33 sem exceção; fixtures de nível e de versão retirada; `Nm` contra Postgres real | **Feita.** O teste de RN-34b em Revisão e Praticar vai no PR de J3 (IJ-12) |
| **J2** · XP fora da tela e congelado · [P] | XP fora de todas as telas; regra `xp-frozen`; ADR `xp-congelado.md`; Fim natural (RF-54) | E2E sem "XP" em nenhuma tela, com e sem Modo calmo; fixture que importa `applyReward` falha | **Feita** |
| **J3** · Multi-Trilha com uma Trilha só · [P] | `paths` no modelo de conteúdo; manifesto v2; `content/days/<path>/NN.yaml`; `MAX_DAY_NUMBER = 30`; `prefs.active_path`; `openProfileDb` v2 com `oldVersion` (MJ-2) e `done_at` (IJ-19); RN-111; `renovar-a-mente.yaml` com `difficulty: 2` (BJ-4); fatos da Árvore pelas chaves v2 (A-5); troca de fonte retirada na leitura (IJ-12); `/day/n` acima do `day_count` (MJ-3); `subject` das Trilhas (MJ-14); ADR `trilhas-e-catalogo.md` | Duas Trilhas de fixture sem colisão; manifesto idêntico para quaisquer preferências; `segments` inválidos falham; código "infantil" falha; migração v1 → v2: nada some, mesmo `TreeState`; `/day/1` a `/day/30` estáticas, 200; Revisão de fonte `@1` gera `@2` | **Em curso.** BJ-4 e IJ-12 vão neste PR |
| **J4** · Orçamento no CI e dependências proibidas · J12, [Pub] | `pnpm budget`; `checkArtBudget`; regra 14; ADR `stack.md` | CI falha com fixture acima de 150 KB brotli, de código próprio acima de 40 KB gzip, de arte acima de 150 KB; fixture com `lottie-web` falha | **Feita.** Brotli qualidade 11; unidades por linha (IJ-16, fechado). Falta só o [V] do `Content-Length` servido num preview |
| **J5** · Árvore local · [P] | `projectTree` puro; tela `/tree` com SVG provisório e lista acessível; `garden: null` para menor | I5 (1.000 sequências), I7, I46; nenhum dígito no SVG; TalkBack | **Feita** (antes de J3). J3 adapta as chaves; J8 adapta o Jardim do menor (RN-130) |
| **J6** · Mapa, Trechos, Guardião, Tesouro, Descoberta e Caderno · [P] | J6a (feito): `projectMap` em `map.ts`. Resto: tela do Mapa em `/learn` (RF-42) com Jardim de `TreeState.garden` (IJ-10); RF-43 a RF-45, RF-54, RF-55, RF-56; `boss_frame` com `starts_at_slot`, `discovery`, `content/treasures/`; RN-115 a RN-117, RN-141, RN-144, RN-145; montador de fatos com as quatro condições de RN-114 e a ordem de `done_at` (IJ-19); `boss_day: 8` em `renovar-a-mente`; `html[data-calm="true"]` recalculado por Perfil (MJ-17); regra 13; transições sem View Transitions API (IJ-11); rótulo da aba "Mapa" e "Voltar ao Mapa" | I38 com I5; `NodeState` sem `locked`; nenhum número no Mapa; Guardião sem cronômetro, vidas ou contador; só "Não sei" guarda o Tesouro; `replay` deixa o IndexedDB idêntico; `frame_off` não muda o DOM do Item; Modo calmo e `reducedMotion` sem animação nem `requestAnimationFrame`; clique na ajuda no meio de uma transição abre a ajuda (IJ-11); Jardim igual na Árvore e no Mapa (IJ-10); Caderno na ordem 2 → 1 (IJ-19); I11 verde | **Depois de J3.** Não precisa de FJ-01. **Pronto quando** um adulto percorre o Trecho 1 de Renovar a Mente no Mapa, enfrenta o Guardião do Dia 8 só com "Não sei", guarda o Tesouro, vê a página no Caderno, e nada sai do aparelho além do que já saía |
| **J7** · Guias e falas · [C], [Pub] | `content/guides/`; `guide_lines`; "Quem é este guia?" (RF-46); lint de RN-121 e RN-142 (MJ-7); regra 12 por arquivo (MJ-5); migration `review_domain_history`; `child_specialist` em `reviewers.yaml` | Fixture por regra de RN-120 e por termo de RN-121; nenhum Guia nas telas de I43; `history` contra Postgres real | Liberada |
| **J8** · Modo família e Perfis de menor · [C] | `NEXT_PUBLIC_FAMILY_MODE`; `DeviceProfile` união; PIN (RN-147, IJ-15); RF-49 a RF-51, RF-53, RF-57; RN-127; RN-110; RN-130 com as duas chaves; RN-146 com IJ-13 e `minor_bands_ready` (MJ-18); MJ-4; MJ-9; MJ-17; ADR `perfis-de-menores.md` (E-34) | I35 (rede, com Perfil de menor ativo em todas as telas); I17 (produção sem caminho para menor; falha com a flag); I47; "Esqueci o PIN" ausente com menor ativo; RF-57; visão do Responsável (I44); duas chaves de fé | **Só depois de FJ-01 assinada** e de J0 e J3 |
| **J9** · Mochila, recomendação e Prova de porta · [C] | Store `intake`; listas fechadas; RF-47, RF-48 com textos de reserva; `recommendPaths`; "Isso está fácil/difícil"; MJ-6; ADR `ponto-de-partida.md` | Lint das listas (I45); rede durante a Mochila; propriedade de `recommendPaths`; Prova de porta para no segundo erro e não grava `attempt`; catálogo de uma Trilha mostra o texto de reserva | Parte adulta liberada; parte de menor depois de J8 |
| **J10** · Ajuda por faixa · [C] sem exceção | RF-52; `help-child.yaml` e `help-teen.yaml` em `draft`; contatos novos com `verified_at` **[V]**; MJ-10 | E2E offline, sem Conta, com um Perfil de cada faixa; sem Guia; trava de RF-50 não intercepta; lint de palavras na versão 6–12 | Depois de FJ-01 e J8. Pronto só com os textos assinados pelo CRP de infância |
| **J11** · Conteúdo e Templates do teste familiar · [C], [P] (Dia 8) | Regras de RN-128, RN-129, RN-136, RN-137, RN-143; `luto` e `corpo`; Templates de §9.5 na ordem de autoria; duas Trilhas de Raciocínio em `draft` com nomes sem "jardim" (MJ-13); texto real do Dia 8 com Aquecimento (E-25); Perguntar sob a regra de corte | Fixture para cada linha de RN-128; `mission` em Trilha com menor falha; Dificuldade 1 com slot N2 falha (BJ-4); propriedade dos Templates novos com RN-33 e RN-143 | Templates e escrita liberados; regras de menor depois de J8. **Pronto quando** `content:check` passa com Raciocínio em `draft` e as falas foram conferidas à mão por dois adultos (Degrau A) |
| **J12** · Arte e movimento · [Pub]; [C] só com arte final | Depois de FJ-20: tokens por Trilha, RN-138, pipeline `content/art/`, `LICENSES.md`, RNF-18, ADR `arte-e-movimento.md`; skill de arte corrigida (MJ-12, E-36). Antes de FJ-20, formas simples | Contraste por tema; cor vermelha ou laranja falha; Modo calmo sem animação; orçamento verde com a arte real | Depois de FJ-20 e J4 |
| **J13** · Artefatos `family` e `fase0` · [C] | §8.11 (mesmo commit, dois artefatos; acesso sem conta no `fase0`, IJ-17); RF-56 só nesses artefatos; instruções de instalação do PWA **[V WebKit]** | Produção sem `draft`, flag falsa, sem Perfil de menor, sem `frame_off`; `family` sem DSN; `fase0` sem caminho para menor e sem Dia sensível em `draft` | Depois de J8; o [V] de custo do acesso fecha antes |
| **J14** · Portões do Degrau A (não é código) · [C] | (1) psicólogo com CRP de infância nomeado e textos de J10 assinados; (2) termo do Responsável de cada criança e assentimento colhido por outro adulto que não o fundador; (3) pré-registro de uma página: hipóteses, critérios de parada, pivôs, gatilhos **D-1 a D-5**, teste da moldura, data de fim (3 a 4 semanas, sem prorrogação), leitor de fora que lê os resultados antes do fundador; (4) Orientação ao Responsável de uma página, com o risco do "Esqueci o PIN" (IJ-15); (5) segundo observador em parte das sessões; (6) I37 conferido à mão por dois adultos, se o lint de J11 não estiver verde; (7) Degrau A′: conferência jurídica rápida antes de qualquer criança de outro Responsável (FJ-17) **[V]**; (8) registro do público real fora do app e fora do repositório, sem nome (IJ-4); (9) Revisores adultos `mental_health` e `finance` nomeados para a fase 0 (IJ-17) | Checklist assinado no repositório, sem dado pessoal e sem nome de criança | Em paralelo. Itens 1 a 6 antes da primeira sessão com criança; item 7 antes das sobrinhas |

**Faixa adulta, que não para.** Corre em paralelo a J0 a J14, sem prioridade entre ela e o teste familiar (FJ-23, a assinar). A guarda contra a deriva são D-1 a D-5 e o leitor de fora; não há freio de código. Etapas: E11, E12, E13, E18 e E17 (notas em cada etapa). **Fase 0 (E-11):** 5 a 8 adultos do público real (glossário), recrutados por parceiro procurado **já** (EJA, CRAS, ONG ou igreja de periferia), nunca funcionários do fundador, remunerados, no artefato `fase0` do mesmo commit (§8.11), versão "jornada sóbria" × "jogo". Usam o app como Visitantes; E7 e E8 não são necessárias. Condição de P9.

**Pausas e retomada.**

| Etapa | Situação | Motivo e retomada |
|---|---|---|
| **E7**, **E8** | Pausadas até P9 | Decisão (FJ-15/FJ-10, a assinar). E7 ao retomar: E2E de I35 com Perfil adulto com Conta e Perfil de menor no mesmo aparelho; "Guardar minha árvore" nunca em Perfil de menor. E8 ao retomar: nota de E8 (IJ-18) |
| **E9** | Suspensa, não apagada | Decisão (XP congelado, I48) |
| **E10** (resto), **E14**, **E15**, **E16**, **E19** | Paradas até P9 | Dependência de E7 ou E8: voltam junto com elas |
| **E17** | Não pausa | Roda no aparelho (nota de E17) |

**P9 · Rodada curta do conselho** depois do teste familiar e da fase 0: lê os resultados (lidos antes por alguém de fora), decide o teste da moldura, o ADR `mapa-de-jogo.md`, a fase 2 da matriz e **marca a data de retomada de E7**. Se D-1 disparar, P9 não decide nada sobre crianças.

**Ordem a partir de hoje.** J3 (em curso) → J6. Em paralelo: J0, J7, J9 adulto, J11 (Templates na ordem de p e escrita), J14 (documentos), faixa adulta (E11, E12, E13, E18) e E17. Depois de FJ-01 assinada: J8 → J10, J13, J9 menor, J11 regras de menor. Depois de FJ-20: J12. **[P]** = J2 + J3 + J5 + J6 (+ texto do Dia 8 de J11). **[C]** = [P] + J0 + J1 + J7 + J8 + J9 + J10 + J11 + J13 + J14 (+ J12 se houver arte final). Depois: teste familiar (3 a 4 semanas) em paralelo com a fase 0 → P9 → E7, E8, E10 (resto), E14, E15, E16, E19. Estimativa grosseira só de código: J1 a J13 em 5 a 7 semanas **[H]**. O caminho crítico não é código: é o psicólogo com CRP de infância, o conteúdo revisado de Raciocínio, o parceiro da fase 0 e os Revisores adultos `mental_health` e `finance`.

**Cortes, se o tempo faltar** (por custo e sem lado entre os dois propósitos, FJ-23; nenhum invariante Nível 0 entra; D-2 continua valendo): (1) Perguntar inteiro (regra de corte); (2) `estimativa_decimais` e `mult_decomposicao_inteiros` (Caminhos tem substitutos); (3) `repartir_igual` (Pedrinhas tem substituto); (4) RF-51 para 13–17; (5) arte final (J12): o teste roda com formas simples.

**Gatilhos datados** (Nível 1; "adulto do público real" e "usou uma Lição" pelas definições do glossário; verificador de D-1 e D-5: o leitor de fora):

| Gatilho | Consequência |
|---|---|
| **D-1** Fim do teste familiar sem nenhum adulto do público real tendo usado o app | P9 não decide fase 2 da matriz nem Região infantil nova; a próxima etapa é só a fase 0 |
| **D-2** Fim do teste familiar sem a fatia adulta pronta para teste | Congela qualquer feature infantil nova até ela estar |
| **D-3** Uso público de imagem, relato ou dado do teste familiar | O fundador declara por escrito e retira (RN-134) |
| **D-4** Métrica de uso aparece como sucesso em relatório ou conversa | Retira a métrica; revisão de I46 com alguém de fora |
| **D-5** **06/03/2027** sem nenhum adulto do público real tendo usado uma Lição | Pausa todo desenvolvimento novo até a fase 0 acontecer |

D-6 (indicador de deriva) saiu na 3.1; FJ-11 está fechada.

**Degraus de governança.** **A** = J14 (antes da primeira sessão com criança). **A′** = conferência jurídica rápida antes das sobrinhas. **B** (antes de qualquer criança de fora da família) = lint Nível 0 de I37, I40, I42 verdes, Revisor `history` nomeado, professora dos anos iniciais, rodada curta com r e h, parecer jurídico completo. **C** (antes do público) = todo o resto da Revisão 3, ADRs restantes, arte final no orçamento, política de IA no ateliê, modo "sem moldura" (FJ-28), Revisor `jewish` sobre o desenho do Mapa (RN-140), E7 a E19.

---

## 11. Fora de escopo do MVP

O engenheiro **não** constrói nada desta lista, mesmo que pareça fácil. Se precisar, abre ADR e pergunta.

1. Moeda (Seeds ou qualquer nome), carteira, loja, produtos, pedidos, "oportunidades" compráveis, certificados de ato moral (m C-b, X7).
2. Níveis nomeados, conquistas por tempo de uso, ranking, ligas, streak. Avatar personalizável, roupas, temas ou cosméticos desbloqueáveis.
3. `apps/admin`, RBAC editorial, edição de conteúdo pela web.
4. Qualquer IA generativa: mentor, geração de Itens, geração ou busca de versículos, resumo, tradução.
5. Unidade completa de perdão: ofensas graves, autoperdão, luto, Mt 18:21-22 e Mt 6:14-15 (fase 2, com revisão conjunta). No MVP entra só a Lição de perdão do Dia 16, com o Protocolo P (F-06).
6. Trilha bíblica com XP (fase 2, com consentimento e análise LGPD; e só se a fase 0 mostrar que o usuário distingue "pontos pela compreensão" de "pontos pela fé", m §6).
7. "Outras vozes" judaicas na fatia; trilha judaica; `concept` e `concept_relation`. Cabala fora, **exceto** o Mapa das Sefirot e os Blocos da tradição judaica de §6.10 (F-03). Continuam fora: Sefirot no progresso ou na Árvore, práticas meditativas sobre as Sefirot, os 22 caminhos, gematria, Nomes divinos na interface, Nefesh/Ruach/Neshamah como corpo, mente e espírito, "desafio" do Ômer.
8. Escalas clínicas, check-in com escala numérica, detecção de risco em texto livre.
9. Diário no servidor; qualquer texto livre no servidor.
10. Notificações push (fase 1 só se a fase 0 pedir), SMS, WhatsApp API, login por telefone.
11. Comunidade digital, chat, fórum, comentários, Floresta, benefícios reais.
12. Menores de 18 anos no produto público e em Conta. No MVP, menores só usam o Evolum pelo Modo família, só no aparelho, no teste familiar (I17), e **só depois de FJ-01 assinada**. Até lá, nenhum código de menor (J8 em diante).
13. Internacionalização (`next-intl`), app nativo, TWA, contador de passos, câmera, geolocalização.
14. Trilhas de corpo e comida completas (Dias 5, 10, 11, 13 e 19 entram no piloto só com médico, CREF e nutricionista assinando).
15. Elo por competência; teste adaptativo de diagnóstico além do pré-teste do Dia 1. A Prova de porta (RN-125) não é teste adaptativo (FJ-13).
16. Plano de 90 dias e cálculo mental avançado (Soroban, Trachtenberg) como conteúdo.
17. Analytics de terceiros, pixels, SDKs de publicidade.
18. Ocultar a Camada de fé (F-05: sempre visível). Vale para Perfil adulto. No Perfil de menor, a Camada de fé segue RN-130 (duas chaves; a escolha é do Responsável, com PIN, nunca do menor) (IJ-14) **[D2]**.
19. Botão de compartilhar conteúdo (um print do versículo sem a tela "O que perdão não é" pode circular fora de contexto, RN-107).
20. Qualquer tela de XP, qualquer fluxo que grave XP e qualquer relatório, painel ou view que o leia (I48).
21. Brincar, Explorar e enigmas livres fora dos Dias, até o teste da moldura.
22. Template composto para o Guardião, até ADR depois do teste familiar.
23. Motores de jogo e bibliotecas de animação: Motion, Framer Motion, Lottie, Rive, Pixi, Three, Phaser, GSAP, anime.js (§8.5 regra 14); e a View Transitions API (RNF-18, IJ-11).
24. Painel remoto do Responsável, sincronização entre aparelhos da família, backup em arquivo de Perfil de menor.
25. Música.
26. Figuras bíblicas como Guias ou mascotes; Jesus, Deus ou anjos como personagem, avatar ou voz **[D2]**.
27. Guardião que seja pessoa, povo, pecado, emoção, demônio ou figura bíblica; Guardião em Dia de fé, emoção ou cuidado (I39).
28. Guias além de Pitágoras, Sócrates e o Protagonista; visitantes brasileiros reais; Hipátia, Pascal, Fibonacci (fase 2, FJ-06).
29. Camada de fé em Trilha de menor, até FJ-05, consulta a pais de outra fé e sem religião, e revisão com educador cristão de crianças **[D2]**. Enquanto isso, `child_faith_enabled` é falso (RN-130).
30. Para Perfil de menor: emoção, crise, violência, proteção do corpo, perdão, luto, corpo e comida; golpes para 8–9; para 10–12, qualquer golpe além de "desconfie de quem pede senha ou foto" (I37, RN-128).
31. O Círculo como jogo de mesa, até a fase do Facilitador.
32. Diretor de jogo com palavra final (FJ-27), até depois do teste da moldura.
33. Morte de Sócrates para menores (FJ-14).
34. Prêmio por abrir o app, evento por tempo limitado, conteúdo que some, contagem de dias seguidos (I46).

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
| **F-04 / F-07** | Moeda e gamificação | **Decidida** | Piloto sem moeda, sem streak e sem níveis; moeda reavaliada com dados depois do piloto. **XP congelado no MVP** (decisão de 06/12, FJ-19): o código fica, nada grava nem mostra XP | Não | I33, I48, RN-01, RN-135, §11 itens 1, 2 e 20 |
| **F-05** | Fé na tela | **Decidida** | Visível sempre, sem opção de ocultar | **Sim** | RF-19 reescrito; §1 Camada de fé; RF-08; RF-16; RN-16; §7.2 sem `show_faith`; §11 item 18. Salvaguardas: cada bloco de fé tem "Pular" sem custo; fé não é condição de acesso, não gera XP e não é registrada no servidor (I7, I11); risco em §12.3 item 6 |
| **F-06** | Perdão | **Decidida** | Entra no MVP, com protocolo | **Sim** | I22 reescrito; RF-41; §6.11 (RN-100 a RN-108); RN-37; RN-52; §9.4 Dia 16. Salvaguardas r: Protocolo P; 180, 188, 100 e 190 na Lição; psicólogo com CRP assina antes de publicar; interruptor e suspensão em 48 h |
| **F-08** | Termo de parceria e código de conduta do Facilitador | **Segue o conselho** até nova ordem | Nenhuma ajuda condicionada à fé, presença ou desempenho; nenhum uso do painel para fins religiosos ou comerciais; dever de encaminhar crises; canal de denúncia independente; cláusulas novas: Sefirot só a partir do roteiro revisado; perdão não é tema de Círculo | — | Roteiro do Círculo (§9.2); RN-94; RN-108; bloqueia **E19** |
| **F-09** | Texto bíblico | **Decidida** | Recontar + Versículo-chave com referência; sem licença no piloto | Não | RN-53; RF-17 CA7; §1 Texto recontado e Versículo-chave; N15 |
| **F-10** | Nomes dos Revisores: evangélico, judeu, psicólogo com CRP, saúde, educação (e MAT, FIN, LS) | **Aberta** | — | — | Padrão: conteúdo fica `draft`; sem Revisor judeu, flag `sefirot_map` desligada; sem psicólogo com CRP, Dias 3 e 6, Cuidado e Dia 16 não saem. Bloqueia **E18** |
| **F-11** | Repositório e licença do currículo | **Segue o conselho** até nova ordem | Repositório **público** por decisão do fundador de 29/11/2026; licença aberta do currículo a decidir | — | §8.1; `AGENTS.md`; cabeçalho de licença `TBD` nos arquivos de `content/` |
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
| **E-25** | Texto do Dia 8 como Guardião "A promoção que engana", com Aquecimento, e do Tesouro "Como ler uma promoção" | Editor; MAT, FIN, LS | [P] (fixture serve), E18 |
| **E-26** | As duas Trilhas de Raciocínio: Paradas, Guardião, Tesouro, Descobertas, falas; nomes sem "jardim" (MJ-13) | Editor; MAT, LS, CRP infância (falas), checklist `history` | [C] |
| **E-27** | Protagonista: menina, menino ou os dois; nome, idade, aparência e o texto do arco dentro de RN-142, com olhar de alguém de fora da família e confirmação de d2, r e c | Fundador (FJ-06) e editor | [C] |
| **E-28** | Contatos para menor: Disque 100, Conselho Tutelar, CVV para menores, canal de violência online, horários | PSI infância **[V]** | [C] |
| **E-29** | Lista de citações falsas famosas e de termos de numerologia para RN-121 | d3, p | J7 |
| **E-30** | Termo local do Responsável (com a linha "Fé no app: sim / não") e assentimento | r, jurídico **[V]** | [C] |
| **E-31** | Pré-registro e Orientação ao Responsável (com o risco do "Esqueci o PIN", IJ-15) | r, h, g | [C] |
| E-32 | **Fechada** com as faixas de RN-136 **[H, rever em P9]** | — | — |
| **E-33** | Perguntar: falas e Guardião-afirmação, no prazo da regra de corte | d3, editor | Perguntar |
| **E-34** | Número de iterações do PBKDF2 medido em Android de entrada (RN-147) | b | J8 |
| **E-35** | Link "Sou adulto: ver a ajuda para adultos" na versão de menor (Padrão: não há link) | r | J10 |
| **E-36** | Correções da skill de arte e da proposta A2 (MJ-12): apagar "O estado final 'acesa' é guardado" e trocar "Região acesa" por "Parada feita"; Jardim no coração do Mapa, junto da Árvore; remeter à RNF-01 deste documento; na A2, tirar `stroke-dashoffset` em laço e `data-calm="false"`; caminho do arquivo A2 (versionar `projects/propostas/visual-a2-futurista-animada.html` ou corrigir a skill) | Quem mantém a skill | J12 |
| **E-37** | IJ-20: Dia 4 com `condicional_reciproca` (N4) × Dificuldade 2 de Renovar a Mente. Confirmar o Padrão de RN-136 (regra só de teto e Dificuldade 3 quando o Dia 4 entrar) ou tirar o Template do Dia 4 | p, b | E18 (Dia 4), J11 |
| **E-38** | IJ-15: o reset de "Esqueci o PIN" também apaga o Espaço pessoal do Perfil adulto? (Padrão: não apaga, e o aviso diz que quem criar o PIN novo vê o Espaço pessoal) | b, r | J8 |
| **E-39** | Confirmações do D2 pedidas nesta revisão: IJ-9 (duas chaves), IJ-10 (Jardim do Mapa muda com a fé aberta), IJ-14 (exceção a I7 e a §11 item 18 para menor), MJ-13 ("jardim" fora de nome de jogo), leitura de FJ-21, cuidados de RN-142 | d2 | J6 (IJ-10), J8, J11 |

**[V] da Revisão 3 e 3.1:** `Content-Length` servido em brotli num preview (RNF-01); meio de acesso ao `fase0` sem conta e seu custo (IJ-17); proteção de deploy da plataforma para o artefato `family`; regra atual do WebKit para dados de PWA não instalado; CVV para menores; Lei 15.211/2025, LGPD art. 14, ECA art. 13 e enunciado da ANPD; uso particular e LGPD art. 4º, I; teto de 8–9 contra a BNCC (professora dos anos iniciais); View Transitions saiu de RNF-18, então seu suporte no aparelho deixou de ser [V].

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
10. **Deriva de missão (Revisão 3.1).** O jogo infantil pode tomar a hora da escola de adultos. Freios: D-1 a D-5, faixa adulta em paralelo, leitor de fora. Não há freio de código.
11. **Viés do autor** no teste familiar (pai, tio, autor e juiz). Freios: pré-registro, segundo observador, leitor de fora. Não há freio de código.
12. **Perda do progresso local do menor.** `persist()` e PWA instalado reduzem; não eliminam **[V]**.
13. **Árvore como único placar.** Sem XP, qualquer contagem na Árvore vira o placar. RN-18 e I5 (nenhum número fora da lista acessível) ficam mais importantes.
14. **Caminho crítico de pessoas.** O psicólogo com CRP de infância, o conteúdo revisado de Raciocínio, o parceiro da fase 0 e os Revisores adultos `mental_health` e `finance` (IJ-17). Sem os últimos, a fase 0 roda sem os Dias de emoção e de golpe, e P9 decide com menos do que precisa.

### 12.4 Decisões do fundador da Revisão 3 (FJ)

Numeração de m. **Padrão [F]** é o que o engenheiro implementa até a decisão; todos custam pouco a reverter. "A assinar" quer dizer que a decisão foi dada em 06/12/2026, mas ainda não está assinada em `docs/foundation/decisoes-do-fundador.md`; só o fundador a assina. Colunas: o que a decisão bloqueia ([P], [C], [Pub]).

| # | Decisão | Situação e Padrão [F] | Onde | P | C | Pub |
|---|---|---|---|---|---|---|
| **FJ-01** | Assinar as decisões de 06/12 e a leitura de I17 | **Não assinada.** Padrão: nenhum código de menor até a assinatura; I17 reescrito só em texto | I17, J0, J8 | | ● | ● |
| **FJ-19** | XP | **Fechada pelo fundador (06/12):** congelar, não remover | I48, RN-135, J2 | | | |
| **FJ-21** | Jardim no Mapa | **Decidida (06/12, a assinar):** Árvore no centro e Jardim junto dela, no coração do Mapa adulto; fé visível de toda Região; a fé não vira mecânica (I7, I44). Leitura a confirmar por d2 **[D2]** | RF-42, RN-16, RN-130 | ● | ● | ● |
| **FJ-03** | Trilhas iniciais e primeira fatia | **Decidida (06/12, a assinar):** duas portas no mesmo Mapa: Renovar a Mente (adultos, Guardião-golpe) e Raciocínio com Pitágoras (crianças e jovens, em duas Trilhas); Perguntar sob regra de corte | §9.5 | | | |
| **FJ-02** | Idades, participantes, idade mínima | **Decidida (06/12, a assinar):** três crianças, uma em cada faixa de menor; ninguém abaixo de 8; sem modo "junto, com áudio"; as sobrinhas puxam o Degrau A′ | RN-126, RN-128, J14 | | | |
| **FJ-23** | Propósito quando faltar tempo | **Decidida (06/12, a assinar):** os dois propósitos andam juntos, sem prioridade; cortes por custo | §10.1 | ● | | |
| **FJ-15 / FJ-10** | Ordem, prazo, controle com público real, gatilhos | **Decididas (06/12, a assinar; delegadas ao assistente):** pausar E7 a E9 até P9; construir antes o que roda no aparelho; 5 a 8 adultos do público real; parceiro procurado já; nunca funcionários; D-5 em 06/03/2027; D-1 a D-5 valem; D-6 não vale | §10.1 | ● | | |
| **FJ-11** | Indicador de deriva | **Fechada:** sem indicador com gatilho (D-6 não vale) | §10.1 | | | |
| **FJ-20** | Estilo visual | **Aberta.** Pixel, 8/16-bit, voxel e blocos fora; direção A futurista animada em avaliação. Padrão: formas simples que cumprem RN-139 | RN-139, J12 | | ● (só com arte) | ● |
| **FJ-22** | Chefe-golpista | **Decidida (06/12, a assinar):** o golpe, não o golpista, só na Região adulta (Dia 8, "A promoção que engana"); para menor, Guardião-enigma | I39, §9.5 | | | |
| **FJ-24** | Emoção no Perfil de menor | Fora; reabrir só com CRP | I37, RN-128 | | ● | ● |
| **FJ-25** | Leitura de "a ajuda leva a um adulto" | Tela única: frase do adulto de confiança e os números juntos | I36, RF-52 | | ● | ● |
| **FJ-08** | Revisores novos | `child_specialist` (portão de C); `history` e `early_education` (portões B e Pub); educador cristão de crianças (antes de fé infantil). Nomes: **[F]** | §9.5 | | ● (CRP) | ● |
| **FJ-09** | Teste familiar: datas, limiares, observador, leitor de fora | 3 a 4 semanas sem prorrogação; pré-registro; segundo observador; leitor de fora; artefato `family`. Datas: **[F]** | J13, J14 | | ● | |
| **FJ-17** | Jurídico | Conferência rápida antes da primeira sessão das sobrinhas; completa antes de qualquer criança de fora. Quem faz: **[F]** | J14 item 7 | | ● | ● |
| **FJ-12** | Tempo de sessão de menor | Sugestão ajustável pelo Responsável, só no aparelho; 8–9: uma Parada por sessão | RF-53 | | ● | |
| **FJ-26** | Governança em degraus | A, A′, B, C (§10.1) | §10.1 | | ● | |
| **FJ-04** | Frase da missão | Não entra em texto até a assinatura; I46 vale já | §2.1 | | | ● |
| **FJ-06** | Elenco | **Decidida (06/12, a assinar):** Pitágoras, Sócrates e o Protagonista, com arco "da escuridão à luz". Menina, menino ou os dois, e nome: **[F]** (E-27). Cuidados de RN-142 em [H] até d2, r e c. Até o nome: código `companion` | RN-120, RN-142 | | ● | ● |
| **FJ-18** | Quem escreve o conteúdo | O fundador, com convite a alguém da família ou a um editor | J11 | | | ● |
| **FJ-13** | Prova de porta × §11 item 15 | Confirmado: não é teste adaptativo | RN-125 | | ● | |
| **FJ-14** | Morte de Sócrates | Fora no teste familiar | §11 item 33 | | ● (se Perguntar entrar) | |
| **FJ-05** [D2] | Fé para menor | **Em parte respondida:** o Responsável escolhe por Perfil (`faith_for_minor`); para as sobrinhas, os pais decidem pelo termo. A condição editorial (`child_faith_enabled`) continua falsa até haver conteúdo assinado; ligá-la é **[F]** | RN-128, RN-130 | | | ● |
| **FJ-07** [D2] | Figuras bíblicas e rosto da fé | Nunca como Guias; contadora de histórias fictícia depois do teste | RN-122 | | | ● |
| **FJ-16** | Arte e orçamento | Arte original com licença escrita; política de IA no ateliê antes da primeira encomenda | RN-139, J12 | | | ● |
| **FJ-27** | Diretor de jogo | Adiado até depois do teste da moldura; se vier, sem poder sobre métricas nem invariantes | §11 item 32 | | | ● |
| **FJ-28** | Modo "sem moldura" ao concluir um Trecho | Sim, antes do público, oferecido e nunca imposto; reaproveita RF-56 | RF-56 | | | ● |

**Resumo de bloqueio.** O protótipo jogável [P] precisa de J2, J3, J5, J6 e do texto do Dia 8, e não espera assinatura. A primeira sessão com criança [C] precisa de FJ-01 assinada, do CRP de infância (FJ-08), de J7 a J11, J13 e J14; a das sobrinhas, também de FJ-17 (Degrau A′). O público precisa de todas as FJ e de E7 a E19.

**Decisões [F] pendentes, em ordem:**
1. **FJ-01:** assinar as decisões de 06/12 (I17 reescrito). Sem isso, nenhum código de menor.
2. **Assinar** FJ-21, FJ-23, FJ-15/FJ-10, e também FJ-02, FJ-03, FJ-06 e FJ-22, como registradas aqui.
3. **FJ-20:** o estilo visual, entre as propostas de `projects/propostas/`.
4. **E-27 / FJ-06:** Protagonista menina, menino ou os dois; nome.
5. **FJ-08 e J14:** nomear o psicólogo com CRP de infância, o leitor de fora e o segundo observador; e, com F-10, os Revisores adultos `mental_health` e `finance` (IJ-17).
6. **FJ-17:** quem faz a conferência jurídica rápida antes das sobrinhas.
7. **FJ-09:** data de início e de fim do teste familiar.
8. **FJ-05, parte que resta:** ligar `child_faith_enabled` quando houver conteúdo de fé para menor assinado.
9. **FJ-04:** a frase da missão.
10. **Descongelar o XP:** só por decisão escrita e ADR (I48). Nenhuma ação pedida agora.

Não são [F]: RNF-01, a cobertura ⊇, as duas Trilhas de Raciocínio, o Aquecimento do Dia 8, o modelo do PIN, os dois artefatos e as respostas às erratas da segunda verificação. Se o fundador discordar de algum, ele decide e n reescreve.

---

## 13. Síntese

O Evolum do MVP é pequeno de propósito. Um app web, três packages, cinco schemas, nove Templates, sete Dias. Ele mede só o que se ensina e corrige (technē e os conceitos de ēthos), dá XP igual a quem conclui e a quem revisa, transforma a ação fora da tela em Raiz sem pagar por ela, dá a Água a todos no primeiro dia, oferece a Escritura no aparelho sem que o servidor saiba quem a lê e não registra a oração. A ajuda funciona sem rede e sem conta. O Facilitador vê números da Turma, nunca pessoas. Não há moeda, loja, níveis, IA nem admin. Tudo o que é íntimo fica no celular de quem o escreveu.

Na Revisão 2, o Evolum assume a identidade judaico-cristã decidida pelo fundador: a Árvore da pessoa continua bíblica, e um Mapa das Sefirot estático, igual para todos e sob Veto judeu, mostra a raiz judaica sem medir ninguém. A fé fica sempre visível e sempre opcional. O perdão entra numa só Lição, com um protocolo que faz o texto defender a vítima.

O código disso é simples e está descrito aqui sem lacunas de decisão técnica. O que ainda falta não é código: quatro decisões do fundador (F-10, F-12, F-16, F-17), os Revisores com nome (inclusive o judeu e o psicólogo com CRP) e a data do primeiro uso real. O primeiro passo concreto é E0: tirar do repositório as instruções que mandam construir outro produto.


**Na Revisão 3.1**, o Evolum ganha cara de jogo sem perder a missão. A aba Aprender vira um Mapa com a Árvore e o Jardim no centro, Regiões por Trilha, Guardiões que esperam sem pressa e Tesouros que ninguém perde. Nada se tranca, nada se sorteia, nada conta pontos: o XP está congelado e fora de toda tela. Crianças e jovens da família podem jogar num Perfil de menor que nunca sai do aparelho, mas só depois de o fundador assinar FJ-01 e de um psicólogo com CRP de infância assinar a ajuda e as falas. A escola de adultos corre em paralelo, e o caminho crítico continua sendo de pessoas, não de código.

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

---

## 17. Registro da Revisão 3 e 3.1 (incorporação em J0)

As Revisões 3 e 3.1 estão em `rodadas/2026-12-06-jogo-trilhas-criancas/` (`n-especificacao-revisao-3.md` e `n-especificacao-revisao-3-1.md`). A segunda verificação de o (`o-engenheiro-verificacao-2.md`) aprovou a incorporação sem Revisão 3.2, com uma errata aplicada aqui. Os registros detalhados de BJ-1 a BJ-3, IJ-1 a IJ-9 e MJ-1 a MJ-11 continuam nos dois arquivos; este documento já traz os textos resultantes.

### 17.1 Onde cada parte foi incorporada

| Parte | Onde |
|---|---|
| Glossário, termos proibidos, colisões de nome | §1 |
| Invariantes I1, I3, I5, I7, I16, I17 reescritos; I28 com acréscimo; I35 a I48 novos (14 novos, 7 alterados) | §2.2 |
| Personas P7 a P10 | §3 |
| RF alterados; RF-42 a RF-58 | §4, §4.15 |
| RNF-01, 03, 04, 06, 08, 12; RNF-18 | §5 |
| RN-01 a RN-11 (XP congelado), RN-14, 16, 26, 29a, 33, 34a, 34b, 72; RN-110 a RN-147 | §6.1 a §6.7, §6.9, §6.12 |
| Migrations, IndexedDB, manifesto v2, `content/`, pacotes | §7 |
| Pacotes por domínio, excluídos, regras 10 a 14, rotas, Sentry, artefatos `family` e `fase0`, ADRs | §8.1, §8.5, §8.6, §8.9, §8.11 |
| Conteúdo do teste familiar | §9.5 |
| Etapas J0 a J14, faixa adulta, pausas, ordem, cortes, gatilhos, degraus; notas em E6 a E19 | §10, §10.1 |
| Fora de escopo 2, 12, 15, 18 e 20 a 34 | §11 |
| FJ, E-25 a E-39, [V], riscos | §12.2, §12.3, §12.4 |

### 17.2 Errata da segunda verificação (o, §6 e §7)

| Item | Resposta normativa | Onde |
|---|---|---|
| **BJ-4** | `renovar-a-mente` com Dificuldade 2; teste de fixture em J11; `difficulty: 2` no PR de J3 | RN-136, §7.3, §9.5, §10.1 (J3, J11) |
| **IJ-10** | O Mapa recebe `MapState` e `TreeState` por props e desenha o Jardim de `TreeState.garden`; `projectMap` sem fato de fé; regra 13 reescrita; CA9 nova **[D2]** | RF-42, RN-114, RN-16, §8.5 regra 13 |
| **IJ-11** | View Transitions API fora de RNF-18 (item 1; item 10 removido); transição só no contêiner de conteúdo; botão de ajuda fora dele; teste de clique no meio da transição | RNF-18, §8.1, §8.5 regra 14, §11 item 23, J6 |
| **IJ-12** | Fonte retirada trocada, na leitura, pela versão do Dia publicado; slot ausente → ignorada; teste em J3 | RN-34b, J3 |
| **IJ-13** | "Toda Trilha presente no manifesto do artefato"; teste com Trilha `draft` | RN-146, J8 |
| **IJ-14** | Exceção explícita para Perfil de menor (duas chaves; escolha do Responsável) **[D2]** | I7, §11 item 18, RN-130, `AGENTS.md` |
| **IJ-15** | "Esqueci o PIN" nunca com Perfil de menor ativo; texto "todos os Perfis de criança e de jovem deste celular"; aviso do Espaço pessoal [H]; E-38 para b e r | RN-147, RF-50 CA3, J14 item 4 |
| **IJ-16** | Brotli qualidade 11 para JS inicial e primeira visita; gzip nível 9 para pack, Moldura, arte e código próprio (aproximação, definida pelos `rootMainFiles`); conferência única [V] por `Content-Length`; vale o servido. Fechado em J4 | RNF-01, ADR `stack.md` |
| **IJ-17** | `fase0` sem conta do participante (ADR em J13; [V] custo antes); Sentry de produção; só `renovar-a-mente` até o checklist do Degrau A; Dia 8 `topics: [dinheiro]`; Revisores adultos no caminho crítico | §8.11, §9.5, §10.1 (J13, J14), §12.3 |
| **IJ-18** | Conjunto "missões com Fiz ou Tentei" no `progress_cache` antes de E8; teste da fila vazia | §7.2, E8, E10, ADRs |
| **IJ-19** | `done_at` no registro v2 de `days_done`; migração pelo início de `done_on`; ordem (`done_at`, catálogo, Dia); teste 2 → 1 | RN-112, RN-114, RN-118, J3, J6 |
| **J6a** | `projectMap` feito; quatro condições para o montador de fatos | RN-114, RF-43 |
| **MJ-12** | Correções da skill e da A2 | E-36, J12 |
| **MJ-13** | Pedrinhas sem "jardim" ("Dobrar a horta", "A horta que não fecha a conta", Padrão); lint de RN-141 **[D2]** | RN-141, §9.5, glossário |
| **MJ-14** | Mesmo `subject` nas duas Trilhas de Raciocínio; outro em Renovar a Mente | §7.3, §9.5 |
| **MJ-15** | `invitation`, RN-142 item 4, RF-42 CA6, RN-16 e I44 com o texto novo; diagrama de cortes pela ordem da 3.1 | §7.3, RN-142, RF-42, RN-16, §2.2, §10.1 |
| **MJ-16** | `scripts` no `lint:deps`: **tarefa de código, não feita nesta incorporação** (J0 não mexe em código) | §8.5 regra 10 |
| **MJ-17** | `data-calm` recalculado ao trocar de Perfil; teste em J8 | RF-28 CA3, glossário (Modo calmo), J6, J8 |
| **MJ-18** | `minor_bands_ready?` opcional, sem mudar `PACK_FORMAT` | §7.3, J8 |
| **MJ-19** | Sem ação | — |

### 17.3 Achado novo na incorporação

| Item | Problema | Resposta | Onde |
|---|---|---|---|
| **IJ-20** | A grade da fatia usa `condicional_reciproca` (N4) no Dia 4. Com BJ-4, Renovar a Mente tem Dificuldade 2 (`N0`–`N3`), e N4 a viola. A Dificuldade 3 (`N2`–`N6`) recusaria o N0 do Dia 1. O `content:check` com RN-136 fica vermelho quando o Dia 4 entrar | **Padrão** até p e b confirmarem: RN-136 vira regra só de teto quando o Dia 4 entrar, e Renovar a Mente passa a Dificuldade 3; alternativa: tirar o Template do Dia 4. Não bloqueia J3 nem J6, porque o Dia 4 ainda não está no catálogo | RN-136, §9.2, §9.5, E-37 |

### 17.4 Fatos de código registrados

- J1, J2, J4 e J5 feitos; J6a (`projectMap`) feito; J3 em curso, com BJ-4 e IJ-12 no PR.
- A skill de arte já proíbe a View Transitions API (IJ-11).
- RNF-01 medido em 06/12/2026: JS inicial de `/day/1` com 138,2 KB brotli, 159,4 KB gzip; código próprio 30,6 KB gzip (ADR `stack.md`).

### 17.5 O que d2 precisa confirmar **[D2]**

IJ-9 (duas chaves de fé do menor), IJ-10 (o Jardim do Mapa muda com a fé aberta), IJ-14 (exceção a I7 e a §11 item 18 para menor), MJ-13 ("jardim" fora de nome de jogo), a leitura de FJ-21 e os cuidados de RN-142 (E-39).

### 17.6 O que não mudou

A missão; os invariantes I1 a I48 no sentido; o servidor (só as duas migrations da Revisão 3); o XP congelado; a proteção do menor; o portão J14 sem exceção; `docs/foundation/decisoes-do-fundador.md`, que só o fundador assina. FJ-01 continua **não assinada**.
