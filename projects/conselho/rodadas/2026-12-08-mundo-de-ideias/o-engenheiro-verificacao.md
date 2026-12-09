# Parecer (o): Engenheiro de sistemas. Verificação da proposta de Revisão 3.2 (mundo de ideias e Aberturas)

> **Papel:** engenheiro de sistemas sênior que vai construir a partir de `n` (parecer o).
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`, etapa 6 (depois de n). Não substitui as verificações anteriores; numeração nova desta rodada: **BM** (bloqueante), **IM** (importante), **MM** (menor).
> **Pergunta respondida:** a proposta `n-especificacao-revisao-3-2.md` está coerente com a Revisão 3.1, com `m-guru-verificacao.md` (acordos AM-01 a AM-28, decisões [F] de §9) e com o briefing `00-pergunta-e-decisoes.md`? Que ambiguidades, contradições, lacunas não testáveis e riscos de privacidade ela tem? Quais etapas J começam já com os comportamentos padrão, quais esperam o fundador? Veredito.
> **Fontes lidas:**
> - Desta rodada: `n-especificacao-revisao-3-2.md` inteiro (§0 a §17); `m-guru-verificacao.md` inteiro (§0 a §12); `00-pergunta-e-decisoes.md` inteiro; `f-arquiteto-sistemas.md` (índice e §3.15, por busca); `r-psicologo.md` e `d2-cristao.md` (D2-A1 a A13, por busca).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 3.1), por `grep -n` e trechos: I1 a I48 (§2.2 inteiro), RF-07 a RF-11, RF-42 a RF-58 (§4.15 inteiro), RF-27 (preferências), RNF-01, RNF-10, RNF-18, RN-26, RN-53, RN-59, RN-82, RN-88, RN-91, RN-92, RN-94, RN-103, RN-105, RN-110 a RN-114, RN-119, RN-120, RN-130, RN-138, RN-139, RN-141, RN-142, §7.2 (`prefs`, `faith_seen`, `lesson_resume`), §7.3, §8.5, §8.6, §8.11, §9.1, §10.1 (J0 a J14), §11 inteiro.
> - Formato: `rodadas/2026-12-06-jogo-trilhas-criancas/o-engenheiro-verificacao-2.md`.
> - Protótipos `outputs/artifacts/781fa934-.../project/*.dc.html` e `canvas.json`, por busca dirigida (URLs externas, `setState`, `requestAnimationFrame`, tamanhos de letra, cores, "typed", pontos, Missão/Convite, Jardim, Construtor). Não li os nove arquivos linha a linha.
> - `content/paths/*.yaml` (cabeçalhos das seis Trilhas); `AGENTS.md` §11; `docs/foundation/decisoes-do-fundador.md` (por busca: nenhuma FJ assinada).
> - **Não disponíveis neste contêiner:** `projects/log/` inteiro; o código (`apps/`, `packages/`, `tests/`); `content/days/`, `content/subjects.yaml`, `content/templates/`. Por isso **não conferi nada contra o código**, ao contrário da verificação de 06/12, e os pontos que dependem do código estão marcados **[V código]**. `docs/product/prd.md` existe aqui (n diz que não estava disponível).
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H], [V], [F], [D2]. Classificação: **bloqueante** (impede a etapa indicada), **importante** (muda regra ou teste), **menor** (texto, forma).

---

## 0. Veredito em uma página

1. **A proposta é boa e quase toda construível.** O desenho certo está lá: a Abertura é a primeira tela que a Lição já tinha, não grava nada, tem um mecanismo único de substituta e não toca o servidor. O Mapa vira casa + Regiões sem dado novo. Cada decisão [F] tem um **Padrão** barato de reverter. Os pedidos 10 a 12 foram contidos na forma mais estreita. Nada disso pede rodada nova do conselho.
2. **Achei quatro bloqueantes, todos baratos (errata de n, sem rodada):**
   - **BM-1:** o toque dentro da Região contradiz a 3.1 (tocar numa Parada abre o Dia × leva o viajante até ela), e "Continuar: {Parada sugerida}" não está definido fora da Trilha ativa. Bloqueia RF-61 em J6.
   - **BM-2:** `frame_off` ficou com três definições incompatíveis (lista × Mapa plano; falas iguais × sem fala de chegada; áudio "da Moldura desligada" de uma fala que não aparece). É a definição dos dois braços do teste da moldura. Bloqueia os testes de J6 e o pré-registro de J14.
   - **BM-3:** a Abertura não é "bloco" no sentido de RN-59: não tem id, `review_domains` nem `block_hash`, e `reviews: Review[]` não existe no mecanismo de aprovação. Sem isso, não há como o build decidir "assinada ou não" (RN-151) nem como o E2E de I49 listar o id sensível (§8.6). Bloqueia J11 e o teste de I49 em J6.
   - **BM-4:** o Padrão de §6.4 manda o `content:check` recusar a chave `world`, mas RF-61 (decidido) precisa de `world.arrival` e RN-160 de `world.kind`. Bloqueia a fala de chegada em J7 e `kind` em J11.
3. **Dezesseis importantes.** Os mais sérios:
   - **IM-2:** se abrir o Dia já grava `day_started` ou `lesson_resume`, ver a Abertura marca a Parada como "em andamento", e isso fere I49.
   - **IM-3:** o áudio que toca ao abrir contraria a economia de dados (RF-27 CA1) e "Só ler". Ele fala texto de fé em voz alta. Em Trilha só de menor, obriga um pedido de rede que revela o Perfil de menor (I35).
   - **IM-6:** I53 deixa ter Abertura de fé em Trilha com Faixa de menor; §11 item 29 e I37 proíbem fé nessas Trilhas enquanto `child_faith_enabled` for falso.
   - **IM-9:** áudio e retrato pedidos sob demanda vazam a Trilha (RN-111), ferem I35 e, no caso da Voz da fonte, ferem I49.
   - **IM-11:** três lints de Nível 0 vão recusar texto legítimo: nomes bíblicos comuns no Brasil, "sozinho" em Itens e o verbo "poder".
4. **Achados de n sobre os protótipos estão em parte desatualizados.** `Licao.dc.html` já usa Convite ("nada para marcar"). `Planeta.dc.html` já põe a Árvore e o Jardim juntos como "CASA". E `vida_pratica` é o `subject` real de `renovar-a-mente.yaml`. Os demais achados conferem (MM-7). Falta um que n não viu: os nove protótipos carregam Lexend do Google Fonts (MM-8).
5. **Veredito:** **aprovada para implementar a parte decidida e os Padrões**, com a errata de §6 aplicada pelo próprio n (BM-1 a BM-4 e os IM). **Não aprovo nenhuma variante** antes da decisão do fundador, e **nada dos pedidos 10 a 12** antes de m (E-52). Não peço Revisão 3.3: confiro o PR de J0 contra a errata.
6. **Etapas:**
   - **Já (Padrões):** J0 (parte decidida), J7 (com BM-4, IM-10, IM-11), J11 (com BM-3, BM-4, IM-6, IM-7, IM-11), J14 documentos (com BM-2) e E17.
   - **Depois de J3:** J6 base (RF-59, casa, pílula, RF-61 com BM-1, RF-60 depois do teste de papel E-49).
   - **Esperam o fundador:** F-M11 (I58, RF-62, RN-161), F-M6 com PM-11 e m (3D em J12), F-M18 com E-42 (I59, RF-63), F-M14 (valor de `faith_openings_enabled` no `fase0`, J13), F-10 (publicar Abertura de fé) e FJ-01 (J8: I51, I53 em Perfil real).

---

## 1. Meu entendimento (o que vou construir com a 3.2)

**No player (`/day/[n]`).** A sequência fica assim:
1. check-in, Portão ou Aquecimento, quando houver;
2. **Abertura**, na primeira tela;
3. Microlição, Prática, Revisão e Fim natural.

**A Abertura.** Tem gancho, fonte (só se for de fé), ponte, "Ouvir" e um botão, "Começar a lição".
- **Qual aparece.** A Abertura do Dia; ou a **substituta**, quando falta assinatura, quando o Perfil de menor não tem as duas chaves ou quando o artefato desliga a fé; ou a **mínima**, que é gancho + ponte. A escolha é feita no aparelho, sem gravar nada.
- **Abertura de fé.** É dita por narrador, sem Guia na tela. O texto é recontado, com cabeçalho gerado pelo sistema, linha de contexto à vista e "Ler na sua Bíblia" só com a referência.
- **Nada é gravado.** Nem requisição, nem evento, nem IndexedDB, nem `faith_seen`.
- **Onde não entra.** Fonte judaica, recusada pelo schema até F-M4. Cabalá, nunca. Abertura de fé em Dia sensível ou de Guardião, recusada pelo `content:check`.

**No Mapa (`/learn`).**
- **Centro e Regiões.** A casa (a Árvore e o Jardim do mesmo `TreeState`) fica no centro. Em volta, uma Região por Trilha visível, com só dois estados de longe: normal e "Sugerida".
- **Dentro da Região.** Mostra o cartão da Região, o caminho plano com os Trechos e as Paradas e o caminho iluminado até as Paradas feitas. Com Guia, a fala de chegada aparece no balão.
- **Sempre visíveis.** "Voltar para casa" e "Ver como lista".
- **O viajante.** É uma silhueta com lamparina acesa e constante.
- **Fim natural.** Leva à tela de volta: a casa e o cartão "Agora, fora da tela".
- **Ajuda.** A pílula "Ajuda" fica no canto superior direito, fora do contêiner animado.
- **Sem 3D no Padrão.** O 3D vem em J12, como Moldura, depois de F-M6, de PM-11 e de m.

**No conteúdo.**
- Campo novo `opening` no Dia, com `fallback`.
- Listas novas: `books.yaml` com testamento e lista `kabbalah`, `kabbalah-terms.yaml`, `persons.yaml`, `invite-verbs.yaml` e os termos novos de §2.4.
- `faith_openings_enabled` por artefato.
- `boss_frame.screens` com o nome novo.
- `PACK_FORMAT` continua 2.

**No servidor.** Nada muda.

**O que não construo agora:**
- pontos, "faltam N", fases desenhadas e destino;
- Voz da fonte (o schema recusa `source_voice`);
- avatar com roupa;
- 3D;
- arrastar no Mapa;
- `input_mode` além de `keypad`;
- chave `world` (com a ressalva de BM-4);
- `content:new-path`;
- qualquer fonte judaica.

---

## 2. Problemas

### 2.1 Bloqueantes

**BM-1 · Toque dentro da Região: contradição com a 3.1 e "Parada sugerida" indefinida** (bloqueia RF-61 em J6)
- **Onde:** 3.1 RF-42 ("Tocar numa Parada torna a Trilha da Região a Trilha ativa e abre o Dia"); 3.2 RF-61 ("Tocar no nome de uma Parada leva o viajante até ela"; CA1: "longe de uma Parada, 'Continuar: {Parada sugerida}'; perto, 'Entrar'"); RN-26 (a sugestão existe **só** para a Trilha ativa); RN-114 (`suggested` numa só Parada do Mapa inteiro); §6.1 da 3.2 ("nenhuma store nova").
- **Problema:** há três lacunas.
  - O mesmo toque tem dois efeitos, conforme o documento que se lê.
  - Numa Região que não é a da Trilha ativa, `projectMap` não marca Parada sugerida. "Continuar: {Parada sugerida}" fica sem valor.
  - "Perto" e "longe" dependem da posição do viajante, que a proposta não diz se é gravada. Se for gravada, é estado novo, contra I38 e §6.1. Se não for, falta dizer onde vive.
- **Proposta:**
  - **Toque no nome de uma Parada:** leva o viajante até ela e mostra o cartão com "Entrar". "Entrar" troca a Trilha ativa (RF-58) e abre o Dia. A frase de RF-42 da 3.1 sai.
  - **"Continuar":** na Região da Trilha ativa, usa a Parada `suggested`. Nas outras, a Parada que `suggestNextDay` daria se aquela Trilha fosse a ativa, calculada sem gravar nada. A marca "Sugerida" do Mapa continua única.
  - **Posição do viajante:** fica só em memória da tela. Ao abrir o Mapa, ele volta à casa, o que dá sentido à remissão errada de MM-1. "Perto" significa que o viajante está na Parada.
  - **Testes de J6:**
    - dois toques da casa ao Dia, pela Região ativa e por uma não ativa;
    - IndexedDB idêntico depois de andar;
    - a Trilha ativa só muda em "Entrar".
- **Etapa:** J0 (texto); J6.

**BM-2 · `frame_off` com três definições: os braços do teste da moldura ficam indefinidos** (bloqueia os testes de `frame_off` em J6, J13 e o pré-registro de J14)
- **Onde e problema:**
  - **Mapa:** a 3.1 RF-56 diz "com `frame_off`, a aba Aprender mostra a **lista acessível** em vez do desenho do Mapa"; a 3.2 RF-42 CA12 diz "com `frame_off`, o Mapa é **plano (base)**".
  - **Falas:** a 3.1 RF-56 CA1 diz "os Itens, a Microlição **e as falas** são os mesmos com e sem Moldura"; a 3.2 RF-56 e RF-61 CA4 dizem "com `frame_off`: **sem** fala de chegada".
  - **Áudio da chegada:** a 3.2 RN-159 diz que o áudio da chegada é "a mesma usada quando a Moldura está desligada". Isso supõe que o texto aparece sem Moldura, e o resto da proposta o tira.
  - **Volta para casa:** RF-60 abre "o Mapa com a vista na casa, o viajante chegando". Com `frame_off`, pela 3.1, não há desenho de Mapa.
  - **Consequência:** o braço "jornada sóbria" muda de forma conforme a linha lida. O teste da moldura compara exatamente esses dois braços. Sem uma definição, o pré-registro de J14 não diz o que foi testado.
- **Proposta:** uma tabela única em RF-56, que substitui as frases soltas. Sugestão:
  - **Aba Mapa:** lista acessível com a casa primeiro, como na 3.1. O desenho plano é a base do braço "jogo" sem 3D.
  - **Fala de chegada:** não aparece. RF-56 CA1 passa a dizer "as falas **do conteúdo do Dia**". RN-159 tira a frase do áudio "da Moldura desligada".
  - **Abertura com `voice: guide`:** o mesmo texto, por narrador (I49, já está).
  - **Tela de volta:** o cartão "Agora, fora da tela" sobre a lista, sem viajante.
  - **"Faltam N" e fases:** não aparecem. O destino escrito aparece (já está).
  - **Testes:** um de DOM por linha da tabela, em J6. A mesma tabela vai ao pré-registro de J14.
- **Etapa:** J0; J6; J13; J14.

**BM-3 · A Abertura não é bloco de RN-59: sem id, sem domínios, sem hash; o build não sabe se ela está assinada** (bloqueia o schema e o build de J11; bloqueia o E2E de I49 em J6)
- **Onde:** 3.2 RN-148 (`reviews: Review[]`, sem `id`, `review_domains` nem `block_hash`); RN-151 ("Abertura de fé sem a assinatura do domínio não é publicada"); I50; RN-152 (fala em `review_domains`, que o schema não tem). 3.1 RN-59 (assinatura por **bloco**, por `block_hash`, conferida pelo check `review-approvals` a partir das aprovações do PR ou de `content/approvals/`); §8.6 "Testes" (lista de ids sensíveis gerada dos packs).
- **Problema:**
  - **Assinatura:** o mecanismo da 3.1 não lê assinatura de dentro do arquivo; lê aprovações por bloco e por hash. A Abertura e a substituta não são blocos, e o build de RN-151 não tem o que consultar.
  - **Abertura mínima:** se a Abertura de fé não está assinada, a mínima usa o gancho e a ponte dela. Não se sabe qual assinatura (`plain_language`?) cobre esses dois campos.
  - **Teste de I49:** "no molde de I11" exige o id da Abertura de fé na lista de ids sensíveis, e ela não tem id.
- **Proposta:**
  - **Dois blocos:** `opening` e `opening.fallback` passam a ser **blocos** no sentido de RN-59, com `id` (`{path}:{day}:opening` e `...:opening-fallback`), `review_domains` e `block_hash`. O campo `reviews` sai.
  - **Domínios mínimos:** Abertura de fé: `{biblical_evangelical, plain_language}`, mais `jewish` para `judaica`. Abertura sem fé: `{plain_language}`. Substituta em Trilha com Faixa de menor: `{plain_language, mental_health}`, com `child_specialist`.
  - **Abertura mínima:** é gerada no build a partir de `hook` e `bridge` só se o bloco tiver aprovação `plain_language` válida para o hash atual. Sem ela, não há Abertura (RF-59 CA5).
  - **Ids sensíveis:** o id da Abertura de fé entra na lista de §8.6.
  - **Testes:** fixture "Abertura de fé sem EVG": o pack não contém o texto e contém a substituta. Fixture "EVG com `block_hash` antigo": idem. E2E de I49 com o id na lista.
- **Etapa:** J0; J11 (schema, build); J6 (E2E de I49).

**BM-4 · O Padrão recusa a chave `world`, mas regras decididas dependem dela** (bloqueia a fala de chegada em J7 e `world.kind` em J11)
- **Onde:** 3.2 §6.4 ("**Padrão:** [...] `content:check` recusa a chave `world`") e §9.3 (Padrão de PM-12: "sem chave `world` no schema") × RF-61 (fala de chegada `world.arrival`, decidida, J6 e J7), RN-160 (`world.kind` validado, decidido), §6.2 (manifesto com `world.arrival`), RN-146 (passa a listar `world.arrival`).
- **Problema:** com o Padrão, nenhuma Trilha pode ter fala de chegada, e RF-61 não pode ser testado com conteúdo real. A proposta misturou duas coisas: o **schema** do bloco `world`, que serve às regras decididas, e o **Construtor**, que é PM-12 e espera m.
- **Proposta:**
  - **Separar.** O schema de `world` com `kind` e `arrival` é decidido e entra já. `destination` só entra com F-M11.
  - **PM-12** passa a cobrir só `content:new-path` e a ferramenta visual, que esperam m.
  - **`landmark` e `opening_ref`** continuam recusados (concordo com §6.4).
- **Etapa:** J0; J7; J11.

### 2.2 Importantes

**IM-1 · O campo que hoje guarda "para que serve" não tem nome nem migração** (J6, J11)
- **Onde:** 3.1 RF-10 (a frase já é a primeira tela; E6 feito); §7.3 não nomeia o campo. 3.2 RF-59 CA5 e RN-151 passo 1 ("Dia sem `opening` → Abertura mínima de `bridge`"), mas `bridge` só existe **dentro** de `opening`. §10 item 11 ("só a Abertura mínima (a ponte)") × RN-148 (`hook` obrigatório; mínima = gancho + ponte).
- **Problema:** não dá para escrever a compatibilidade com os packs de J3 sem saber onde está hoje a frase **[V código]**.
- **Proposta:**
  - n nomeia o campo atual e diz a migração: no `content:build`, o campo antigo vira `opening: { tradition: evolum, bridge }`, com `hook` opcional só nesse caso.
  - A Abertura mínima passa a ser "ponte, com gancho se houver".
  - Teste em J6: o pack de J3 do Dia 1 mostra a mesma frase de hoje na primeira tela.
- **Etapa:** J0; J6; J11.

**IM-2 · Ver a Abertura não pode marcar a Parada "em andamento"** (J6)
- **Onde:** 3.2 I49 ("nenhum [...] fato da Árvore nem do Mapa"; "IndexedDB idêntico antes e depois de abrir a Abertura"); 3.1 RN-114 (`day_started` → `in_progress`); §7.2 (`lesson_resume`).
- **Problema:** a especificação não diz **quando** se grava `lesson_resume` e quando nasce `day_started`. Se for ao abrir `/day/[n]`, quem só viu a Abertura e saiu deixa a Parada "em andamento". Isso é um fato do Mapa causado pela Abertura **[V código]**. O teste "IndexedDB idêntico" também não tem ponto de partida definido.
- **Proposta:**
  - **Regra escrita:** `lesson_resume` e o fato `day_started` só nascem depois de "Começar a lição", ou seja, na primeira tela da Microlição. Sair na Abertura não deixa rastro. Voltar ao Dia mostra a Abertura de novo, o que é coerente com "não reaparece na retomada": sem retomada gravada, não há retomada.
  - **Teste:** snapshot do IndexedDB com a Abertura já renderizada; tocar "Ouvir", "Ler o contexto", sair; snapshot igual. A Parada continua "nova" no Mapa.
- **Etapa:** J0; J6.

**IM-3 · Áudio que toca ao abrir: economia de dados, "Só ler", exposição da fé e Perfil de menor** (J6, J8)
- **Onde:** 3.2 RF-10 CA2 e `opening_audio_autoplay` (padrão ligado), AM-20. 3.1:
  - RF-27 CA1 ("com economia de dados, nenhum arquivo de áudio é baixado sem toque explícito");
  - onboarding "Ouvir e ler" / "Só ler" (RF-03);
  - §8.6 item 6 (o grupo do Dia é baixado no primeiro toque em "Ouvir");
  - P11 e RN-100 (no perdão, áudio nunca começa sem toque, com aviso de fone);
  - I35 (Perfil de menor sem requisição com dado do Perfil).
- **Problema:**
  - **Contradições:** o padrão ligado contradiz RF-27 CA1 e "Só ler". Também antecipa o download do grupo inteiro do Dia em toda abertura de Dia, o que custa dados ao público que mais paga por eles.
  - **Exposição da fé:** uma Abertura de fé falada em voz alta, sem aviso, expõe a fé da pessoa a quem está perto (casa de outra religião, trabalho). Isso não é vazamento de rede, mas é o mesmo dano que I11 quer evitar. A especificação já reconheceu esse risco no perdão (aviso de fone).
  - **TalkBack:** o áudio que toca sozinho sobrepõe-se ao leitor de tela.
  - **Perfil de menor:** em Trilha só de menor (Conviver, Perguntar, Antes de clicar), o pedido do grupo de áudio do Dia identifica a Trilha e, por ela, que há um Perfil de menor no aparelho. O risco já existia na 3.1 com "Ouvir"; o autoplay o torna automático.
- **Proposta:**
  - **Condições do padrão:** "Tocar ao abrir" só vale com "Ouvir e ler", nunca com economia de dados ou `Save-Data`, nunca com leitor de tela ativo quando der para detectar **[V]**, e nunca em Perfil de menor.
  - **Abertura de fé:** padrão **desligado** até a fase 0 dizer o contrário **[H]**; a de Abertura sem fé fica ligada. A pessoa liga em "Eu > Preferências". Isso mantém a hipótese de g sem expor a fé por padrão **[D2: pedir a d2]**.
  - **Perfil de menor:** o áudio das Trilhas com Faixa de menor vai no download geral de RN-113, igual para todos, e nunca é pedido sob demanda. Ou não há áudio humano nessas Trilhas no teste familiar (regra RF-52 CA2 estendida).
  - **Testes:**
    - E2E com economia de dados: nenhum `/audio/*` antes do toque;
    - E2E de I35 com Perfil de menor numa Trilha só de menor: nenhuma requisição de `/audio/*`;
    - teste de componente: a Abertura de fé não toca sozinha com o padrão.
- **Etapa:** J0; J6; J8; E-56.

**IM-4 · `faith_openings_enabled`: onde mora, como vale "por artefato" e por que não fere F-05** (J11, J13)
- **Onde:** 3.2 §6.2 (em `content/review-config.yaml`, "por artefato"); §7.2 (o player lê o valor "do manifesto"); RN-151.
- **Problema:**
  - **Onde mora:** o manifesto não ganhou o campo, e um arquivo de conteúdo único não tem valor "por artefato" sem um mecanismo.
  - **Pack:** com o valor falso em tempo de execução, o texto de fé vai no pack do `fase0` mesmo assim.
  - **F-05:** diz "sempre visível" e não há uma linha dizendo por que esse interruptor não fere essa regra.
- **Proposta:** seguir o molde de `forgiveness_enabled` (RN-105, P13).
  - **Tempo de build:** o interruptor vale no build, por variável do artefato (`FAITH_OPENINGS=on|off`), com o padrão do `review-config.yaml`.
  - **Pack:** com `off`, o build troca a Abertura de fé pela substituta ou pela mínima, e **nenhum texto de fé de Abertura vai ao pack**. O player não lê nada.
  - **F-05:** uma frase dizendo que é interruptor editorial de artefato, igual para todos os aparelhos, e não ocultação pela pessoa.
  - **Teste em J13:** o pack do `fase0` com `off` não contém o `retelling` de nenhuma Abertura.
- **Etapa:** J0; J11; J13.

**IM-5 · No artefato `family` (que aceita `draft`), a Abertura de fé sem EVG aparece?** (J11, J13)
- **Onde:** 3.1 §8.11 (`family`: "conteúdo `draft` permitido"); 3.2 RN-151 ("Abertura de fé sem assinatura não é publicada"); §8 linha F-10 ("sem EVG, nenhuma Abertura de fé publicada"); Padrão `faith_openings_enabled: true` no `family`.
- **Problema:** "publicada" em artefato que aceita `draft` é ambíguo. Na leitura permissiva, os adultos da família veem texto de fé que nenhum Revisor leu. F-10 ainda está aberta.
- **Proposta:** a regra de RN-151 vale **em todo artefato, inclusive o `family`**, como RN-152 já faz para fonte judaica. No `family`, a Abertura de fé sem EVG cai para a substituta. Fixture em J11.
- **Etapa:** J0; J11.

**IM-6 · Abertura de fé em Trilha com Faixa de menor: I53 × §11 item 29 e I37; e o "conjunto do FJ-08" sem dado** (J11, J8)
- **Onde:** 3.2 I53 (Abertura de fé permitida com `fallback`; "com as duas chaves, só textos do conjunto aprovado pelo educador cristão de crianças (FJ-08)"); RN-151 (decide só por chaves). 3.1:
  - §11 item 29 ("Camada de fé em Trilha de menor, até FJ-05 [...] `child_faith_enabled` é falso");
  - I37 (Dia de Trilha com Faixa de menor não pode ter Bloco opcional de fé enquanto `child_faith_enabled` for falso).
- **Problema:**
  - **Contradição:** a Abertura de fé é Camada de fé (glossário da 3.2). A 3.2 abre por I53 o que §11 item 29 e I37 fecham.
  - **Algoritmo:** RN-151 não tem o caso "menor com as duas chaves e texto fora do conjunto FJ-08" e mostraria a Abertura de fé.
  - **Teste:** "conjunto aprovado" não tem representação no conteúdo e não é testável.
  - **Protótipo:** dá Abertura de fé a Conviver e a Antes de clicar, que são só de menor.
- **Proposta:**
  - **Padrão:** enquanto `child_faith_enabled` for falso, o `content:check` recusa `opening.tradition ∈ {biblia, judaica}` em Dia de Trilha cujo `audience` contém Faixa de menor. É a extensão literal de I37. O adulto de `raciocinio-caminhos` fica com a Abertura sem fé.
  - **Quando FJ-05 e FJ-08 abrirem:** o conjunto vira um domínio de revisão (`child_faith`), exigido no bloco. RN-151 ganha o passo "menor com as duas chaves e sem aprovação `child_faith` → substituta".
  - **Fixtures em J11:** uma por caso.
- **Etapa:** J0; J11; J8.

**IM-7 · Unidade de fé (I50): comparação indefinida, e o Dia 1 remete a uma Abertura que pode não aparecer** (J11, E-40)
- **Onde:** 3.2 I50 ("a Abertura de fé usa uma fonte que o Bloco de fé do mesmo Dia declara em `references`"); RN-154 e §10 item 6 (o Contexto da História de Abraão "remete à Abertura em vez de repetir Rm 12:1-2").
- **Problema:**
  - **Comparação:** "usa uma fonte que o Bloco declara" não diz se é igualdade, contenção ou sobreposição de intervalo (Rm 12:1-2 contra Rm 12:1-8; Gn 41:35-36 contra Gn 41). O lint não tem como ser escrito sem adivinhar.
  - **Dia 1:** se o Contexto deixa de citar Rm 12, o Bloco de Abraão precisa **manter** Rm 12:1-2 em `references`, senão a regra falha no próprio Dia 1.
  - **Remissão sem destino:** sempre que a Abertura de fé não aparecer, a remissão do Contexto aponta para nada. Acontece com a substituta no `fase0` sem parceiro, com a substituta por falta de EVG ou com a mínima. A 3.1 tinha uma regra de lint "Rm 12:2 sem 12:1"; a remissão pode reabrir esse risco.
- **Proposta:**
  - **Regra de comparação:** mesmo livro, e o intervalo da Abertura contido num intervalo de `references` do Bloco. Fixture de cada caso.
  - **Bloco de Abraão:** mantém `Rm 12:1-2` em `references`.
  - **Texto do Contexto:** a remissão se sustenta sozinha (por exemplo, "Paulo, em Romanos 12:1-2, fala de...", com referência visível), sem pressupor que a pessoa viu a Abertura. E-40 escreve os dois textos juntos.
- **Etapa:** J0; J11; E-40.

**IM-8 · "Pack publicado para a Faixa" e "Região Sugerida" sem definição testável** (J6)
- **Onde:** 3.2 I55 e RF-42 CA10 ("uma Região só aparece se há pack publicado para a Faixa do Perfil"; "nada de 'em breve'"); 3.1 RN-110, RF-09 CA2 e §8.11 (Paradas "Em breve").
- **Problema:**
  - **Packs:** os packs não são por Faixa (regra ⊇; manifesto igual para todos).
  - **`family`:** tudo é `draft` (a mesma armadilha de IJ-13 em 06/12).
  - **"Em breve":** não está claro se a proibição vale só para Região ou também para Parada. A 3.1 mantém Paradas "Em breve" no `fase0`.
  - **"Sugerida":** não diz qual Região leva a marca.
- **Proposta:**
  - **Região visível:** Trilha visível pela RN-110 **e** com pelo menos um Dia no manifesto **deste artefato**.
  - **"Em breve":** continua valendo para Parada (RF-09, §8.11) e nunca para Região.
  - **Região "Sugerida":** a da Trilha ativa, que contém a Parada `suggested`. Uma só.
  - **Testes:** fixture de Trilha sem Dia no manifesto (não desenha); fixture `family` com tudo `draft` (desenha).
- **Etapa:** J0; J6.

**IM-9 · Arquivos pedidos sob demanda vazam Trilha, Perfil de menor e Abertura de fé** (J6, J7, J8, J12)
- **Onde:** 3.2 RF-61 ("Ouvir" na fala de chegada, "voz de narrador gravada"); RF-63 (retrato da Voz da fonte "de `content/art/`, por hash"); `voice: guide` (retrato do Guia na Abertura). 3.1 RN-111 (Trilha nunca em URL); RN-113 (arte baixada depois da primeira Lição e fora da economia de dados); I35; I49 da 3.2 ("nenhuma requisição").
- **Problema:**
  - **Chegada:** o áudio de chegada é por Trilha. Se for pedido ao tocar "Ouvir", a URL por hash identifica a Trilha (RN-111). Numa Trilha só de menor, identifica a existência de Perfil de menor (I35).
  - **Retrato:** um retrato pedido ao abrir a Abertura de fé é uma requisição causada pela Abertura (I49).
  - **Primeiro uso:** antes da primeira Lição, a arte ainda não foi baixada. O Dia 1 abre com uma Abertura de fé.
- **Proposta:**
  - **Regra nova em §8.6:** todo arquivo que a Abertura, a substituta, a fala de chegada ou a Voz da fonte usam está no grupo de áudio do Dia (para a Abertura) ou no download geral de RN-113, igual para todos (para a chegada e a arte). Nunca é pedido por toque.
  - **Fallback:** sem o arquivo no aparelho, a tela mostra o texto sem retrato e "Ouvir" usa a voz local (RF-10 CA2).
  - **Testes:**
    - E2E de I11 e I35 com Região de Trilha só de menor e "Ouvir" na chegada;
    - E2E de I49 com o Dia 1 no primeiro uso, sem cache de arte: nenhuma requisição de `/art/*`.
- **Etapa:** J0; J6; J7; J8; J12.

**IM-10 · RF-46 CA4 pede um teste impossível** (J7)
- **Onde:** 3.2 RF-46 CA4 ("nenhuma tela com Abertura de fé **importa** ou renderiza componente de Guia"); regra 15 de §7.4 (só `opening-source*`).
- **Problema:** a tela do Dia importa o componente de Guia por dois motivos legítimos: `guide_lines` na Lição (3.1 J7) e `voice: guide` na Abertura sem fé. "Não importa" é falso por construção e quebraria o teste no primeiro dia.
- **Proposta:**
  - CA4 vira teste **de renderização**: na tela de uma Abertura `biblia`, nenhum nó com `data-guide`.
  - A proibição de import fica só na regra 15, para `opening-source*`, que é onde ela é verdadeira.
- **Etapa:** J0; J7.

**IM-11 · Três lints de Nível 0 vão recusar texto legítimo** (J7, J11)
- **(a) `persons.yaml` (I54, E-57).** Muitos nomes bíblicos são nomes comuns no Brasil: Maria, José, João, Pedro, Ana, Davi, Daniel, Samuel, Lucas, Mateus, Tiago, Paulo, Sara, Gabriel, Miguel, Rafael. Um lint por nome em `guide_lines`, `world.arrival` e `content/guides/` recusa qualquer fala de Guia que cite "a Ana da padaria". A lista precisa de formas inequívocas ("rei Davi", "apóstolo Paulo", "Moisés", "Abraão", "Salomão", os sábios judeus pelo nome e pelo título "Rabi") e de uma regra de escopo. A identidade de personagem é melhor protegida por um campo que já existe (`guide` de RN-120: só Pitágoras, Sócrates e o Protagonista) do que por uma lista de nomes.
- **(b) §2.4, linha 5** ("escuro", "sozinho", "perdido" em "conteúdo de Trilha com Faixa de menor"). Alcança Itens e Microlições ("conte sozinho", "ela pagou sozinha"). Proposta: restringir aos campos narrativos (`guide_lines`, `world.arrival`, falas do Protagonista, `boss_frame.screens`, `discovery`, página do Tesouro), que é onde mora o risco apontado por r.
- **(c) §2.4, linha 2** ("poder", "código", "energia", "ativar" na Abertura). "Poder" é verbo frequente na ponte ("para poder decidir"). Proposta: casar por expressão ("o poder de", "poder secreto", "energia de", "código secreto"), por palavra inteira e sem acento-sensibilidade. "Poder" sozinho vai para o checklist Nível 1.
- **Junto:** RN-155 e §2.4, linha 4 proíbem "plano" em nome de Trecho. "Plano do mês" é nome natural em Renovar a Mente. Restringir a "plano espiritual", "plano superior" e "outro plano".
- **Testes:** uma fixture **aceita** por falso positivo, além das recusadas.
- **Etapa:** J7; J11.

**IM-12 · Abertura de fé em Dia de golpe sem a proteção que f e d2 pediram** (J11)
- **Onde:** f §3.15 (golpe "só com a ponte anti-vergonha obrigatória [...] nunca os dois em Dias vizinhos"); D2-A9 ("nunca chama de tolo quem caiu em golpe"); r §0 item 4. Na 3.2, só RN-154 (Pv 14:15 e 22:3 fora da fase 0) e I52 (lista de `topics` sem `golpe`).
- **Problema:** a regra que protege a vítima não está escrita. Uma Abertura de fé em Dia `golpe` passa pelo `content:check` sem nenhuma condição. O protótipo põe Pv 1:4 antes de um caso de Pix.
- **Proposta:**
  - RN-149 ganha o item "Dia com `topics` `golpe`": a Abertura de fé exige ponte que tire a culpa da vítima (checklist Nível 1 do EVG e de `mental_health`) e não pode estar em Dia vizinho de outra Abertura de fé sobre o mesmo tema.
  - `golpe` com Abertura de fé exige `mental_health` em `review_domains` (Nível 0, fixture).
- **Etapa:** J0; J11.

**IM-13 · Áudio obrigatório no schema × "sem áudio humano" em RF-10** (J11)
- **Onde:** RN-148 (`audio: { position }`, obrigatório; também na substituta) × RF-10 CA2 da 3.2 ("Sem áudio humano, vale a regra de voz da 3.1").
- **Problema:** com o schema estrito, nenhum Dia em `draft` passa sem gravação. Isso dobra o custo de estúdio (Abertura e substituta) antes de haver texto assinado.
- **Proposta:**
  - `audio?` opcional no schema.
  - Exigido só para o artefato `fase0` (ou no build de produção), em Abertura publicada (AM-20).
  - Em `draft`, só um aviso.
  - "Ouvir" sem gravação segue RF-10 CA2.
- **Etapa:** J0; J11.

**IM-14 · O cartão "Agora, fora da tela" aparece duas vezes seguidas** (J6)
- **Onde:** 3.1 RF-54 (Fim natural com o cartão da Missão ou do Convite); 3.2 RF-60 (tela de volta com o mesmo cartão).
- **Problema:** a pessoa vê o mesmo convite em duas telas consecutivas. Os testes de RF-54 e RF-60 conferem os dois.
- **Proposta:**
  - O cartão fica **só** na tela de volta.
  - O Fim natural mantém título, Competências, Folhas, Descoberta e Tesouro, e o botão "Voltar para casa".
  - Com `frame_off`, o cartão aparece sobre a lista (BM-2).
  - RF-54 perde o cartão e o teste correspondente muda.
  - Para Perfil de menor, "Por hoje acabou. Vá brincar." vai para a tela de volta.
- **Etapa:** J0; J6.

**IM-15 · I58 "a contagem nunca aumenta" é falso quando se publicam Dias** (J6, só se F-M11 = A ou B)
- **Onde:** I58; RF-62 CA1.
- **Problema:** a fatia publica 7 Dias de 21. Publicar o Dia 9 aumenta "faltam N". O Dia de pausa (`kind: rest`) e as Paradas "Em breve" também não têm regra.
- **Proposta:**
  - **Definição:** `remainingStops` conta os Dias **no manifesto do artefato**, não feitos. O Dia de pausa conta e as Paradas "Em breve" não contam.
  - **Propriedade:** "para o mesmo catálogo, nunca aumenta com fatos novos".
  - **Publicação de Dia novo:** pode aumentar o número. É conteúdo, não regressão, e o texto não diz "voltou".
- **Etapa:** J0, condicional.

**IM-16 · "Ler o contexto" não diz o que mostra** (J6, J11)
- **Onde:** RF-59 (o botão existe); I49 (tocar nele não grava nada); glossário (a linha de contexto já está na tela; a nota de contexto "nunca é mostrada"); D2-A5.
- **Problema:** não há campo para o conteúdo do botão. O risco é o implementador mostrar `context_note`, que é texto do editor para o Revisor.
- **Proposta:**
  - **Opção 1:** campo `context_more` (até 3 frases, assinado no mesmo bloco).
  - **Opção 2:** "Ler o contexto" mostra a referência ampliada (capítulo inteiro) em letra grande, como "Ler na sua Bíblia", sem texto novo.
  - **Escolha:** n escolhe. Recomendo a 2, que não cria texto para revisar.
  - **Teste:** `context_note` nunca está no DOM.
- **Etapa:** J0; J6.

### 2.3 Menores

- **MM-1** · RF-42 base diz "O viajante fica na casa ao abrir o Mapa (RN-158)". RN-158 não diz isso. A regra vai para RF-61 ou RN-158, com BM-1.
- **MM-2** · RN-150 usa `references[].book` para a Abertura, mas `Opening` tem `reference` (singular).
- **MM-3** · `audio: { position }` não está definido. É a posição `n` em `/audio/{content_hash}/{n}.{ext}` (§8.6 item 6); dizer isso.
- **MM-4** · O Padrão de F-M20 usa o título "Mundos de ideias" **[H]**, que d2 ainda não viu (E-43). O Padrão mais barato de reverter é o título "Mapa", igual à aba.
- **MM-5** · §10 item 11 ("os outros Dias da fatia têm só a Abertura mínima") não vale para o Dia 7 (`kind: rest`, sem Lição). Dizer que o Dia de pausa não tem Abertura.
- **MM-6** · I6 reescrito muda a isenção de RN-94 para `content/jewish/sefirot/**` e `jewish_block`. RN-88 (exceção R2-M3) também usa `content/jewish/**`. Alinhar as duas no mesmo PR, com fixture.
- **MM-7 · Achados de n sobre os protótipos:**
  - **Desatualizados:**
    - `Licao.dc.html` (versão das 21:07) já usa "VOLTA PARA CASA · CONVITE" e "É só um convite: nada para marcar". O item (1) de §9.1 não vale mais.
    - `Planeta.dc.html` (21:05) já põe "Sua Árvore e o Jardim" juntos como "CASA", sem rótulo "DESCANSO". O "Jardim separado" de §9.2 não vale mais; RN-164 continua válida como regra.
    - `vida_pratica` é o `subject` de `content/paths/renovar-a-mente.yaml`. O item (5) de §9.3 precisa de **[V]** contra `content/subjects.yaml`, que não está no contêiner. O valor inventado é, no máximo, `convivencia`.
  - **Confirmados:**
    - cores `#b45f06` e `#8a3a12` no Construtor;
    - notas de 40 px de altura em `Licao`;
    - texto letra a letra (`typed`) em `Jornada` e em `Planeta`;
    - "pontos" e "Faltam {{ptsLeft}} para a formatura" em `Jornada`;
    - `#b42318` fora da pílula em `Jornada` e `Licao`.
  - **Novo:** `#8a5a00` (laranja, matiz ≈ 39°) é a cor de "Antes de clicar" em `Jornada` e a cor do rótulo do Convite em `Licao`. Fere RN-138 e RN-139 item 7. A cor real da Trilha (`#1d6a72`) está certa.
- **MM-8 · Fonte de terceiros.** Os nove protótipos carregam Lexend de `fonts.googleapis.com`. No app, isso seria um pedido a terceiro em toda tela, inclusive na Abertura de fé (RNF-10: "nenhum rastreador de terceiros"; §11 item 17). A 3.2 não diz nada. Acrescentar a RNF-18 ou §8.1: "fonte do sistema ou servida pela própria origem; nenhum pedido a domínio de fontes". Teste: o E2E de rede falha com host de terceiro.
- **MM-9** · Pílula branca sobre tela clara: I10 fala só do contraste de texto. Acrescentar contraste de componente ≥ 3:1 (WCAG 1.4.11): borda ou sombra sólida.
- **MM-10 · RNF-01 e Moldura na primeira tela do Dia.** Uma Abertura com `voice: guide` traz Moldura para a primeira tela de `/day/[n]`, onde o JS da Moldura não pode estar. Dizer que a Abertura renderiza o texto sem esperar o chunk da Moldura, com o retrato do Guia depois. A arte da Voz da fonte entra na linha de orçamento de arte de RNF-01.
- **MM-11** · RF-46: "Quem é este guia?" aparece na primeira aparição do Guia, que agora pode ser a fala de chegada no Mapa. Dizer a ordem (a apresentação antes do balão) e onde fica o "já visto" (`prefs`, só no aparelho).
- **MM-12** · RF-61 diz que a fala de chegada "não reaparece na mesma sessão", mas sessão de adulto não está definida (RF-53 define só para menor). Dizer: estado em memória da página.
- **MM-13** · RF-64 (pendente de m): `money` e `number_line` precisam de um botão "Conferir". Sem ele, não se sabe qual toque é a "primeira resposta" de RN-28.
- **MM-14** · Teste explícito de RN-53 na Abertura: "Ler na sua Bíblia" não tem `href` nem abre outra origem.
- **MM-15** · `AGENTS.md` linha 103 confirma a deriva ("Avatar, roupas [...]" × "Avatar personalizável"); E-48 está certo. `docs/product/prd.md` está no contêiner; o cabeçalho de n diz que não.

---

## 3. A voz do D2 na proposta

**Implementável e testável (Nível 0):**
- D2-A1: nenhum Item ou Microlição cita `opening` (lint de J11).
- D2-A2: um botão (teste de componente).
- D2-A3: nada sai, com BM-3 e IM-2.
- D2-A6: rótulo gerado.
- D2-A7: narrador, com IM-10 reescrito como teste de renderização.
- D2-A10: sem fé em Dia de Guardião (fixture).
- D2-M1: lamparina com o mesmo DOM.
- D2-M3: o Jardim não muda na volta (mesmo teste de RF-42 CA8).
- D2-B1/B3, na parte de schema: `source_voice` recusado, lista por livro.

**Implementável só como checklist (Nível 1), e a proposta já marca assim:**
- D2-A4: encaixe honesto e `context_note`.
- D2-A5: não cortar a frase de modo a mudar o sentido.
- D2-A8: sem complemento cristão; a parte automatizável é RN-89 + RN-152.
- D2-A9: só em parte por lint (E-46), com IM-12.
- D2-A11: "o pai sem religião reconheceria catequese?".
- D2-A12: não há como detectar IA num texto. É processo: E-40 escrito por pessoa, PR com declaração.
- D2-A13: proporção AT/NT, checklist editorial.
- D2-M5 a M8: arte.

**Faltam na proposta:**
- **D2-A9 aplicado a golpe** (IM-12).
- **A pergunta a d2 sobre o áudio de fé que toca sozinho** (IM-3). É a primeira vez que o app **fala** Escritura sem a pessoa pedir.
- **A remissão do Dia 1** (IM-7), que mexe num texto que d2 leu com cuidado (Rm 12:1 antes de 12:2).

**Pendências de d2 que seguram código:** só E-42, que segura I59 e RF-63. E-43 e E-55 não seguram nada do Padrão.

---

## 4. O que está bom e não deve mudar

- **Nada no servidor e nenhum dado novo.** `PACK_FORMAT` 2 com campos opcionais, no molde de MJ-18.
- **I49 com testes nomeados** (rede, IndexedDB, `frame_off`, lint de citação), sem "só para o teste". Com IM-2, fica completo.
- **A substituta como mecanismo único** para três casos: falta de assinatura, menor sem chaves e artefato sem parceiro. Reaproveita RN-82 e simplifica três regras em uma.
- **"Telas da moldura"**: o nome novo tira a colisão antes de existir código.
- **I10 reescrito com `elementFromPoint`** durante o movimento do Mapa e "ícone sem palavra não cumpre". É testável e protege o que o fundador quis sem perder a palavra.
- **I55 partido**: o que protege pessoa e tradição fica em Nível 0; a geometria fica em checklist até P9 (RN-155). É a régua certa de m.
- **RN-152 recusa `tradition: judaica`** até F-M4 e `jewish`, também em `draft` e no `family`.
- **I6 fecha a brecha de pasta de d1** (fixture de termo em `content/jewish/aberturas/`).
- **Rejeição de `landmark` e `opening_ref`.** Uma referência bíblica por Trilha levaria fé ao manifesto e ao Mapa.
- **`input_mode` como modo de entrada**, não como tipo de Item novo, e nunca em slot de medida (RF-64 CA2). Protege o pré-teste do Dia 1.
- **Regras 16 e 17:** o Mapa sem `Opening`, e nenhum `setState` por quadro.
- **Padrões escolhidos pelo custo de reverter**, com AM-27 (22/12) como saída se o fundador demorar.
- **Avatar fora pelo texto da especificação** (§11 item 2) e a deriva do `AGENTS.md` registrada (E-48).

---

## 5. Veredito e etapas

**Veredito: a proposta de Revisão 3.2 está aprovada para implementar a parte decidida e os Padrões, com a errata de §6 aplicada por n.**
- Não aprovo variantes (dependem de [F]).
- Não aprovo nada dos pedidos 10 a 12 antes de m (E-52).
- Não peço Revisão 3.3: os quatro bloqueantes são de texto e baratos. Confiro o PR de J0 contra a errata.

| Quando | Etapas | Condição |
|---|---|---|
| **Já** | **J0** | Incorporar a parte decidida (§2 glossário, I49 a I56, I6, I10, I43, RF-59 a RF-61, RN-148 a RN-160, RN-162 Padrão, RN-166) e os Padrões marcados, com a errata. As variantes ficam em anexo até a decisão; ao decidir, corta-se a recusada. Prazo de AM-27: 22/12 |
| **Já** | **J7** | Lints de I54 com IM-11a; §2.4 com IM-11b e IM-11c; RN-121 e RN-159 sobre `world.arrival` (BM-4); regra 15; RF-46 CA4 como teste de renderização (IM-10) |
| **Já** | **J11** | `books.yaml`, listas `kabbalah` (com a de d1 até E-45); I6, RN-150, RN-152 (recusa `judaica`); schema `opening` com BM-3, IM-1, IM-13; I50 com IM-7; I52 com IM-12; I53 com IM-6; RN-151 com IM-4 e IM-5; `world.kind` e `world.arrival` (BM-4). A escrita de E-40 pode começar; **publicar** Abertura de fé espera F-10 |
| **Já** | **J14** (documentos), **E17** | Pré-registro com a tabela de `frame_off` (BM-2) e as hipóteses novas |
| **Depois de J3** | **J6 base** | RF-59 com IM-1, IM-2 e IM-3; RF-42 base com IM-8; RF-61 com BM-1; pílula no Padrão A (trocar de variante custa CSS); I49, I52 (ordem), I55, I56; testes de `frame_off` com BM-2; IM-9 e IM-14. **RF-60 só depois do teste de papel E-49** |
| **Depois de FJ-01** | **J8** | I51; RN-151 caso (a) com Perfil real; IM-3 e IM-9 no E2E de I35 |
| **Depois de F-M11** | Parte de J6 e J11 | I58, RF-62, RN-161, `world.destination`, com IM-15. `remainingStops` pode ser escrita e testada já, sem leitor na tela |
| **Depois de F-M6 + PM-11 (m) + FJ-20** | **J12** (3D) | RF-65, RN-164, regra 17 medida; nunca antes da base plana de J6 |
| **Depois de F-M18 + E-42** | I59, RF-63 | Também IM-9 (retrato no download geral). Não recomendo antes da fase 0 |
| **Depois de F-M14** | Valor de `FAITH_OPENINGS` no `fase0` (J13) | O mecanismo (IM-4) entra já; só o valor espera |
| **Depois de F-10** | Publicar Aberturas de fé dos Dias 1 e 2 | Até lá, o build publica a substituta (RN-151) |
| **Depois de m (E-52)** | PM-10, PM-11, PM-12 | Com MM-13 em PM-10 |

**O que não depende do fundador e não deve esperar por ele:**
- F-M13 (guarda "uma entra, uma sai") vale já.
- F-M1 + F-M2, F-M3 + F-M17 e F-M12 têm Padrão que só aperta regra existente ou custa CSS para trocar. J6 e J11 seguem com eles.
- F-M9 é "fora" e não tem código.

**Caminho crítico:** continua de pessoas, não de código:
- Revisores evangélico e judeu (F-10);
- parceiro da fase 0 (F-M14);
- CRP de infância;
- Revisores `mental_health` e `finance`;
- um adulto do público real usando uma Lição antes de 06/03/2027 (D-5).

Esta rodada acrescenta o ilustrador com política de IA (FJ-16), só se F-M18 ou J12 vierem antes disso.

---

## 6. Errata para n (incorporação em J0)

| # | Onde | O que muda |
|---|---|---|
| BM-1 | RF-42 (3.1), RF-61, RN-158 | Toque → viajante; "Entrar" abre e troca a Trilha ativa; "Continuar" fora da Trilha ativa; viajante só em memória |
| BM-2 | RF-56, RF-42 CA12, RF-60, RF-61 CA4, RN-159 | Tabela única de `frame_off`; RF-56 CA1 "falas do conteúdo do Dia" |
| BM-3 | RN-148, RN-151, RN-152, I50, §8.6 | `opening` e `fallback` como blocos de RN-59 (`id`, `review_domains`, `block_hash`); sai `reviews`; mínima só com `plain_language`; id na lista sensível |
| BM-4 | §6.4, §9.3, RN-160, RF-61 | `world.kind` e `world.arrival` decididos; PM-12 só para a ferramenta e o comando |
| IM-1 | RF-59 CA5, RN-151 passo 1, §10 item 11 | Nome do campo atual e migração para `opening.bridge` |
| IM-2 | I49, RN-114, §7.2 | `lesson_resume` e `day_started` só depois de "Começar a lição" |
| IM-3 | RF-10 CA2, §6.1, §8.6 | Autoplay só com "Ouvir e ler", nunca com economia de dados nem em menor; Abertura de fé desligada por padrão **[H]**; áudio de Trilha de menor no download geral |
| IM-4 | §6.2, §7.2, RN-151 | `FAITH_OPENINGS` no build; texto de fé fora do pack com `off`; frase sobre F-05 |
| IM-5 | RN-151, §8.11 | A regra vale também no `family` |
| IM-6 | I53, RN-151, I37, §11 item 29 | Recusa de Abertura de fé em Trilha com Faixa de menor enquanto `child_faith_enabled` for falso; domínio `child_faith` depois |
| IM-7 | I50, RN-154, §10 item 6 | Regra de contenção; Abraão mantém Rm 12:1-2 em `references`; remissão autossuficiente |
| IM-8 | I55, RF-42 CA10 | Região visível = RN-110 + Dia no manifesto do artefato; "Em breve" só em Parada; Região "Sugerida" = Trilha ativa |
| IM-9 | §8.6 (regra nova), RF-61, RF-63 | Nenhum arquivo da Abertura, da chegada ou da Voz da fonte pedido por toque |
| IM-10 | RF-46 CA4 | Teste de renderização, não de import |
| IM-11 | §2.4 linhas 2, 4 e 5; I54; RN-155; E-57 | Escopo e forma dos lints; fixtures aceitas |
| IM-12 | RN-149, I52 | `golpe` com ponte anti-vergonha e `mental_health` |
| IM-13 | RN-148 | `audio?`; exigido só para publicar |
| IM-14 | RF-54, RF-60 | Cartão só na tela de volta |
| IM-15 | I58, RF-62 | Definição de `remainingStops` e propriedade "mesmo catálogo" |
| IM-16 | RF-59, glossário | O que "Ler o contexto" mostra; `context_note` nunca no DOM |
| MM-1 a MM-15 | Indicados em cada item | Texto e forma; MM-7 corrige §9 de n |
