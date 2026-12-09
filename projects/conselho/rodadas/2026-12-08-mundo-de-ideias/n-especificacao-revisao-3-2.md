# Parecer (n): Especificação, Revisão 3.2 (proposta). Mundo de ideias e Aberturas

> **Papel:** linguista da língua portuguesa e analista de sistemas (n), autor da especificação.
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`, etapa 5 (depois de m, antes de o).
> **Pergunta respondida:** o que muda na Revisão 3.1 para tornar implementáveis, sem adivinhação, as Aberturas, o mundo de ideias (casa, mundos, viajante, volta para casa), a pílula de ajuda e os pedidos do fundador feitos durante a rodada; o que se implementa enquanto cada decisão [F] não sai; e como ficam os pedidos 10 a 12, que chegaram depois de m.
> **Estado do documento:** **proposta**. m (§0 item 7) pede que a Revisão 3.2 seja escrita depois de o fundador decidir as nove [F] de m §9.1. Elas não estão decididas. Por isso, onde a decisão é dele, escrevo as variantes e o **Padrão [F]** (o que o engenheiro implementa até a decisão, escolhido para custar pouco a reverter). Quando o fundador decidir, esta proposta vira a Revisão 3.2 cortando as variantes recusadas; nenhum outro texto muda.
> **Fontes lidas:**
> - Desta rodada, na íntegra: `00-pergunta-e-decisoes.md` (pedidos 1 a 12), `m-guru-verificacao.md` (§0 a §12; acordos AM-01 a AM-28; §9.1, nove decisões [F]), `f-arquiteto-sistemas.md` (§0 a §10), `g-filosofo-aplicabilidade.md` (§0, §3.2 a §3.5, §6, §7, §9, §10). Por busca e trechos: `d1-cabalista.md` (AB-01 a AB-09, CM-01 a CM-07, §4), `d2-cristao.md` (D2-A1 a A13, D2-M1 a M8, §5), `hb-aberturas.md` (§1.1 a §1.3, R1 a R6, §5), `c-ux-ui.md` (itens 4, 13 a 27), `a-produto.md` (H-A1 a H-A3, H-M1 a H-M3).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 3.1), por `grep -n` e trechos: §0, glossário §1, I1 a I48 (§2.2), RF-07 a RF-10, RF-23, RF-42 a RF-58, RNF-18, RN-02, RN-82, RN-91, RN-110 a RN-147, §7.3, §8.5, §9.1, §9.2, §10.1, §11, §12.2 (E-37 a E-39), §12.4.
> - Formato: `projects/conselho/rodadas/2026-12-06-jogo-trilhas-criancas/n-especificacao-revisao-3-1.md`.
> - Protótipos (`outputs/artifacts/781fa934-.../project/`): `Construtor.dc.html` (marcação e script inteiros), `Planeta.dc.html` e `Licao.dc.html` (textos, estilos e laço de animação, por busca), `canvas.json`. `Jornada.dc.html` e `Ceu.dc.html` só pelo que m leu.
> - `content/paths/*.yaml` (cabeçalhos de `antes-de-clicar` e `conviver`); `AGENTS.md` §11 item 2.
> - **Não disponíveis neste contêiner:** `projects/log/` inteiro (inclusive `TodaAConversa.txt`, `02-evolum-prompt-claude.md`, `arquitetura.md`) e `docs/product/prd.md`. Não conferi o que o fundador disse antes sobre Cabalá, personagens, pontos ou 3D. `docs/foundation/` existe; não precisei dele além do que m e f citam.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese; **[V]** conferir; **[F]** só o fundador; **[D2]** nasce do teólogo cristão (d2). **Padrão [F]** = comportamento até a decisão.
> **Escopo:** só mudanças sobre a Revisão 3.1. O que esta proposta não menciona continua como está na 3.1.

---

## 0. Como ler

1. **Hierarquia nesta proposta.** (1) Decisões escritas e assinadas do fundador (nenhuma nova nesta rodada). (2) A Revisão 3.1 e as palavras do fundador de 06/12 que ela incorpora. (3) Os acordos AM-01 a AM-28 de m, **onde não dependem de [F]**. (4) Esta proposta. (5) f e g, onde m não decidiu. As palavras do fundador de 08/12 (pedidos 1 a 12) estão ditas e não assinadas: valem como pedido, não como decisão (m §2.3). Onde contrariam a 3.1 (avatar, pontos, Cabalá, Talmud agora), a 3.1 continua valendo até a assinatura.
2. **Três tipos de texto.** (a) **Decidido pelo conselho**: invariante ou regra sem marca [F]; vale já. (b) **Variantes [F]**: duas ou mais redações; o engenheiro implementa a marcada **Padrão**. (c) **Pendente de m [H]**: pedidos 10, 11 e 12, que chegaram depois do guru; especifico a forma que cabe nos invariantes e o Padrão, mas nada deles entra no código antes de m verificar (§9).
3. **Numeração nova.** Invariantes I49 a I56 (decididos), I57 (reservado, só com F-M9 = sim), I58 (condicional a F-M11), I59 (condicional a F-M18). RF-59 a RF-66. RN-148 a RN-166. Pendências E-40 a E-57. Decisões: a numeração de m (F-M1 a F-M20) e, para os pedidos pendentes, **PM-10, PM-11, PM-12** (pedido à espera de m). Hipóteses: H-A1 a H-A3, H-M1 a H-M3 (a), H-P1 a H-P5 (f, m), P-g1 a P-g6, V-g1 a V-g5, D-g1 a D-g3 (g), H-L1 e H-L2 (novas, §9).
4. **Prazo.** D-g1 (g) e AM-27: se esta proposta não virar Revisão 3.2 até **22/12/2026**, J6 começa pela 3.1 com só três mudanças: Abertura na primeira tela da Lição (RF-59), casa = Árvore com "Voltar para casa" (RF-42 base), pílula "Ajuda" (I10). As três estão escritas de modo a valer sozinhas.

---

## 1. Resumo das decisões desta proposta

1. **Abertura** (`opening`) é a primeira tela da Lição, desenhada pelo player, com um botão. Ocupa o lugar da frase "para que serve isso na sua vida" de RF-10, que vira a **ponte**. Nada sobre ela é gravado, medido ou perguntado (I49). Uma **unidade de fé por Dia** (I50, frase nova de X3). Sem Abertura de fé em Dia sensível, de Guardião, no check-in, na ajuda (I52). Cabalá nunca (I6 reescrito, I51).
2. **Abertura substituta** (`opening.fallback`): um só mecanismo atende três casos que a rodada tratou separados: falta de assinatura do Revisor (AB-02 de d1), Perfil de menor sem as duas chaves (I53) e artefato sem parceiro não confessional (F-M14). Reaproveita a ideia de RN-82.
3. **"Telas de abertura" do Guardião passam a "telas da moldura"** (`boss_frame.screens`). "Abertura" tem um sentido só.
4. **Mapa = casa + Regiões.** A casa é a Árvore e o Jardim desenhados do `TreeState` (I55). "Voltar ao centro" (RF-42 da 3.1) passa a "Voltar para casa". De longe, uma Região só tem os estados "normal" e "Sugerida". A forma 3D (céu de mundos em órbita × planeta único em esfera) é **[F] F-M6 + PM-11**: escrevo as duas variantes; o **Padrão** é a base plana da 3.1, comum às duas, e o 3D entra como camada de Moldura em J12.
5. **A volta para casa vem antes da ida** (RF-60, AM-05): o Fim natural leva à casa, com a Árvore e o convite à Missão; a casa nunca oferece a próxima Parada.
6. **Viajante = a pessoa** (silhueta com capa e lamparina acesa desde o primeiro uso, I56); **Protagonista = companheira de história**. RN-142 reescrita (arco na tela "da pergunta à descoberta"). Avatar com roupa: **fora** até F-M9 = sim (§11 item 2 diz "Avatar personalizável").
7. **Quem fala.** Guia: na **chegada à Região**, em balão já aberto, fala `imagined` que termina em pergunta (RF-61). Na Abertura de fé: narrador. **Voz da fonte** (pedido 9): I59 escrito, inativo até F-M18 e confirmação escrita de d2 e do Revisor evangélico.
8. **Pontos, destino, fases, "quanto falta"**: variantes A e B de F-M11; **Padrão: nada novo na tela** (I5 da 3.1); a função pura `remainingStops` pode ser escrita, sem leitor na tela.
9. **Pedidos 10 a 12 [H], pendentes de m:** Lição dinâmica como **modo de entrada** de Item `numeric` existente (sem tipo novo, sem mudar correção, nunca em slot de medida); Mapa 3D em esfera como variante B de RF-42; bloco `world` em `content/paths` **reduzido** a `kind`, `arrival` e `destination` (rejeito `landmark` e `opening_ref`, §6.3). Padrão: nada dos três entra no código antes de m.
10. **Nada muda no servidor.** Nenhum dado novo sai do aparelho. `PACK_FORMAT` continua 2 (campos opcionais, como MJ-18).

---

## 2. Glossário (verbetes novos e alterados)

### 2.1 Verbetes novos

| Termo | Definição |
|---|---|
| **Abertura** (`opening`) | Primeira tela da Lição de um Dia, desenhada pelo player antes da Microlição: o **gancho**, a **fonte** quando houver, a **ponte** e um botão, "Começar a lição". No máximo uma por Dia. Não é Bloco opcional, não é tela própria a atravessar, não é condição de nada e não gera nenhum registro (I49). É conteúdo, não Moldura: é a mesma com a Moldura ligada ou desligada. Não confundir com **telas da moldura** do Guardião. |
| **Abertura de fé** | Abertura com `tradition` `biblia` ou `judaica`. Pertence à Camada de fé (regime `estudo_fe`, D2-A1); é sempre visível para Perfil adulto (F-05) e nunca é condição da Lição concluída. |
| **Abertura substituta** (`opening.fallback`) | Abertura sem fonte religiosa (`evolum`, `ciencia` ou `filosofia`), escrita para o mesmo Dia, que o app mostra no lugar da Abertura de fé quando: (1) a assinatura exigida falta; (2) o Perfil de menor não tem as duas chaves de RN-130; (3) `faith_openings_enabled` é falso no artefato (RN-151). Nunca é o texto religioso com a fonte apagada (I53, D2-A11). |
| **Abertura mínima** | Gancho + ponte, sem fonte. É o que o app mostra quando a Abertura de fé não pode aparecer e o Dia não tem Abertura substituta. Equivale à frase "para que serve" da 3.1. |
| **gancho** (`opening.hook`) | Primeira frase da Abertura, para qualquer pessoa, crente ou não: uma pergunta ou cena concreta ligada ao assunto do Dia. Não cita a Escritura. |
| **ponte** (`opening.bridge`) | Última frase da Abertura: liga o que veio antes ao que a Lição vai ensinar, em termos de atitude (hb R3), sem promessa. Substitui a frase "para que serve isso na sua vida" de RF-10. |
| **linha de contexto** (`opening.context_line`) | Uma frase, **mostrada na tela**, que diz quem fala, a quem e em que situação no texto de fé (hb R4). |
| **nota de contexto** (`opening.context_note`) | Uma ou duas frases, **nunca mostradas**, em que o editor diz por que o contexto do texto sustenta o uso no Dia; o Revisor assina junto (D2-A4). Não confundir com linha de contexto. |
| **unidade de fé do Dia** | O conjunto dos textos de fé de um Dia: a Abertura de fé e o Bloco opcional de fé. Um Dia tem no máximo uma: a Abertura de fé usa uma fonte que o Bloco de fé do mesmo Dia declara em `references` (I50). |
| **telas da moldura** (`boss_frame.screens`) | As 1 a 3 telas de história do Guardião, depois do título da moldura. Até a 3.1 chamavam "telas de abertura". |
| **casa** | O centro do Mapa: a Árvore e o Jardim do Perfil, desenhados do mesmo `TreeState` de `/tree` (IJ-10). Na interface, "Sua casa" só como rótulo do centro do Mapa, nunca como aba (c item 4). A casa não tem Parada, Trecho, Guardião, contagem nem objetivo; o texto dela fala do que é dado (Água, lugar), não do que se conquista (D2-M8). Não é Região. |
| **Voltar para casa** | Botão do Mapa, sempre visível quando a casa não está no DOM visível, que leva a vista ao centro. Substitui "Voltar ao centro" (RF-42 CA7 da 3.1). Também é o rótulo do botão de volta do Fim natural (RF-54). |
| **mundo** | Palavra **de interface** para Região. Neste documento, o conceito continua sendo **Região**; "mundo" só aparece entre aspas, como texto de tela, ou na expressão "tipo de mundo". |
| **céu** | Neste documento: a vista de longe do Mapa na variante A de RF-42 (a casa no centro e as Regiões em volta, sobre um fundo de céu). No código: `sky`, nome da vista do componente de Mapa. **Não** é palavra de interface até F-M20 (RN-141 já proíbe "céu" em nome de Região, Trecho, Guardião e Dia). |
| **planeta** | Desenho em esfera, feito com CSS e SVG. Na variante A de RF-42, é a vista de dentro de uma Região (as Paradas em volta). Na variante B, é o Mapa inteiro (a casa e um marco por Região na superfície). Na interface, "planeta"; nunca "esfera" (CM-05). |
| **viajante** | O desenho que representa **a pessoa** no Mapa: silhueta com capa e lamparina, numa cor do tema, sem tom de pele, sem gênero marcado e sem rosto detalhado (m §3.1). Não é o Protagonista. Não tem aparência escolhível no MVP (§11 item 2; F-M9). |
| **lamparina** | O que o viajante leva. Está acesa desde o primeiro uso, em todo Perfil, e nunca muda (I56). Não é estado, não é contador e não se ganha. |
| **caminho iluminado** | O trecho do caminho de uma Região desenhado com luz até as Paradas feitas. É desenho de `projectMap` (I38), não estado novo. |
| **chegada à Região** | O momento em que a vista entra numa Região vinda da casa. Se a Trilha tem Guia, a Moldura mostra a fala de chegada (`world.arrival`, RF-61). |
| **tipo de mundo** (`world.kind`) | Metadado editorial da Trilha: `quem_eu_me_torno` ou `como_eu_penso`. "Quem eu sou" é a casa e não é valor de Trilha. Não é navegação, agrupamento visual nem texto de tela no MVP (F-M16). |
| **Voz da fonte** | **Condicional a F-M18.** Retrato estático do **autor humano** de uma passagem bíblica, que diz, num quadro sóbrio (não balão de nuvem), só o Texto recontado assinado da Abertura de fé, com referência e o rótulo "texto recontado" (I59). Não é Guia, nem personagem de Região, nem fala `imagined`. |
| **destino** (`world.destination`) | **Condicional a F-M11.** Frase de capacidade na vida que a Trilha ajuda a alcançar, escrita pelo editor ("Fazer as contas da feira sem medo"). Nunca identidade ("ser organizado") nem virtude ("ser paciente"). |
| **modo de entrada** (`input_mode`) | **Pendente de m (PM-10).** Forma de responder a um Item `numeric`: `keypad` (teclado, o de hoje), `number_line` (pular numa reta por toque) ou `money` (tocar em notas e moedas). Não muda o tipo do Item, a resposta gravada nem a correção. |
| **Construtor de mundos** | **Pendente de m (PM-12).** Ferramenta da equipe, fora do app e fora de qualquer artefato, que gera o rascunho de `content/paths/<code>.yaml`. Não publica nada. |

### 2.2 Verbetes alterados

| Termo | Texto novo (só o que muda) |
|---|---|
| **Aquecimento** | "...sem título da moldura, sem **telas da moldura** e sem Microlição antes deles." A Abertura, se houver, vem **depois** do Aquecimento (I52). |
| **Árvore**, item (3) | "(3) a casa do Mapa é esta Árvore, com o Jardim, vista de longe." |
| **Formatura** | Acrescentar: "**Se F-M11 = A ou B**, cada Trilha tem Formatura: a tela que aparece quando a última Parada fica feita. Oferece **primeiro** 'seguir sem o app', com o mesmo peso, e depois a próxima Trilha. As duas contam como sucesso. Sem selo, brilho de prêmio ou porcentagem (I58)." Sem F-M11, o verbete fica como na 3.1. |
| **Guia** | Acrescentar: "Fala na chegada à Região (`world.arrival`) e pode dizer uma Abertura **sem** fonte de fé. Nunca aparece na tela de uma Abertura de fé (I43). Não é a Voz da fonte." |
| **Mapa** | "O Mapa é a casa (a Árvore e o Jardim) vista de longe, com uma Região por Trilha visível em volta. Desenho: variante A (céu) ou B (planeta) de RF-42 [F]. Continua projeção pura (I38) e não recebe conteúdo de fé (§8.5 regra 13)." O resto fica. |
| **Moldura** | Acrescentar à lista: fala de chegada do Guia, desenho 3D do Mapa (RF-65), "faltam N paradas" e fases desenhadas (se F-M11). **Não** são Moldura: a Abertura, o destino escrito, a Voz da fonte. |
| **Protagonista** | "Personagem fictícia que a pessoa encontra nas Regiões, com o problema dela. **Não é o viajante** (que é a pessoa). Arco na tela: 'da pergunta à descoberta'; 'da escuridão à luz' é só nome interno (RN-142, F-M5)." |
| **Região** | Acrescentar: "Na interface, 'mundo'. Vista de longe, só dois estados: normal e 'Sugerida' (I55)." Retirar o "[H, fase 0]" do uso de "mundo". |
| **Trecho** | Acrescentar: "**Se F-M11 = A ou B**, na interface pode aparecer como 'fase' com **nome de lugar**, nunca de posto ou nível (§11 item 2)." |

### 2.3 Colisões resolvidas

- "Abertura" (peça nova) × "telas de abertura" (Guardião) → **telas da moldura**.
- "Voltar ao centro" (3.1) × "casa" → **Voltar para casa**.
- "mundo" (interface) × "mundo de ideias" (fala do fundador, para o Mapa inteiro) → o documento não usa "mundo de ideias" como termo; o título da tela é F-M20.
- "luz": a lamparina é dada; **nada que se ganhe leva o nome de luz** (AM-07). "Pontos de luz" está proibido em qualquer cenário (§2.4).
- "sábio" (fala do fundador) não é termo: no documento, é **Guia** (chegada à Região, Abertura sem fé) ou **Voz da fonte** (Abertura de fé, se F-M18).
- "Jornada" (aba do protótipo) não é termo nem aba. As abas continuam **Hoje · Mapa · Minha Árvore · Eu** (RF-07).
- "contexto": **linha de contexto** (na tela) × **nota de contexto** (nunca na tela).

### 2.4 Termos proibidos (acréscimos ao `content/lint/terms.yaml`)

| Escopo | Termos | Fonte |
|---|---|---|
| Toda a interface e todo conteúdo | "pontos de luz", "luz ganha", "ganhe luz" | AM-07, I56 |
| Abertura (todo `opening` e `fallback`) | "segredo", "oculto", "mistério revelado", "código", "poder", "energia", "desbloquear", "ativar", "sabedoria escondida"; "Deus vai te abençoar", "quem é prudente prospera" e a lista final do Revisor evangélico (E-46) | AB-05, D2-A9 |
| Abertura e Bloco de fé | Termos de `content/lint/kabbalah-terms.yaml` (RN-150) | AB-03 |
| Nome de Região, Trecho, Guardião, Dia, `world.*` | Além de RN-141: nomes das Sefirot em português como nome próprio (Coroa, Sabedoria, Entendimento, Conhecimento, Bondade, Força, Beleza, Vitória, Esplendor, Fundamento, Reino), "esfera", "plano", "dimensão", "mundo superior", "mundo espiritual"; nome de tradição religiosa ("mundo da Torá", "mundo da Bíblia") | CM-05, I55 |
| Falas do Protagonista e conteúdo de Trilha com Faixa de menor | "escuridão", "escuro", "trevas", "perdido", "perdida", "sozinho", "sozinha" | I56, r |
| Interface | "Jornada" como rótulo de aba; "Céu de ideias" como título de tela (até F-M20) | c item 4, d2-M7 |

---

## 3. Invariantes

### 3.1 Novos (decididos)

| Código | Princípio | Nível | Teste ou verificação |
|---|---|---|---|
| **I49 · Abertura é porta, não isca** | Cada Dia tem no máximo uma Abertura, desenhada pelo player na primeira tela da Lição, com um único botão, "Começar a lição", e sem "Pular" (não há o que pular). Abrir, ouvir, ler, tocar em "Ler o contexto" ou "Ler na sua Bíblia", ou sair da tela não gera requisição, evento de observabilidade, registro local (nem em `faith_seen`), Item, XP, fato da Árvore nem do Mapa; o Jardim não muda. Nenhum Item, pista, Microlição, Tesouro, Descoberta ou Missão cita ou pergunta sobre a Abertura. A Abertura é a mesma (mesmo texto, mesmo áudio) com a Moldura ligada ou desligada (RF-56) e venha a pessoa de Hoje, do Mapa, da lista ou de um link; com a Moldura desligada, o texto que o Guia diria aparece sem Guia. Não reaparece na retomada nem em Praticar; aparece em `replay`, sem gravar nada. O áudio da Abertura vem no grupo de áudio do Dia (§8.6 item 6), nunca por pedido próprio ao tocar. Nenhum teste A/B, contador, taxa de pulo nem "só para o teste". | 0 | J6: E2E de rede no molde de I11 (abrir, ouvir, "Ler o contexto", sair); teste de componente com `frame_off` (mesmo texto); IndexedDB idêntico antes e depois de abrir a Abertura; J11: `content:check` recusa referência a `opening` em `items`, `hints`, `microlesson`, `treasure`, `discovery`, `mission` |
| **I50 · Fonte nomeada, sem IA, uma unidade de fé por Dia** | Toda Abertura declara `tradition ∈ {biblia, judaica, evolum, ciencia, filosofia}`. Abertura de fé exige `reference` estruturada, `context_line`, `context_note` e assinatura do domínio (`biblical_evangelical` para `biblia`; `jewish`, sob Veto, para `judaica`; `plain_language` sempre). O cabeçalho de fonte é gerado pelo sistema a partir de `tradition` e `reference` (molde de I23 e RN-92), nunca digitado. Texto bíblico em Texto recontado (RN-53); fonte judaica em tradução própria assinada, com "(tradução livre)", nome do sábio e "(trecho)" quando cortada (AB-09). **Uma unidade de fé por Dia:** quando o Dia tem Bloco opcional de fé, a Abertura de fé usa uma fonte que esse Bloco declara em `references`. Nenhum texto de Abertura é redigido por IA (I15). | 0 no schema e no lint; 1 na fidelidade | J11: `content:check` (campos, assinaturas, unidade de fé por comparação de `reference` com `references` do Bloco, cabeçalho gerado); checklist "o texto, no seu contexto, diz isso?" (RN-149) |
| **I51 · Cabala nunca em Perfil de menor** | Com Perfil de menor ativo, com ou sem as duas chaves de RN-130, o Mapa das Sefirot, a página "De onde vem a imagem da árvore" e os Blocos da tradição judaica não renderizam, e nenhuma Abertura cabalística existe em parte alguma (I6). | 0 | J8: E2E com Perfil de menor e as duas chaves verdadeiras |
| **I52 · Onde não há Abertura de fé** | O `content:check` recusa Abertura de fé em Dia com `topics` `perdao`, `emocao`, `relacao`, `luto`, `corpo`; com `sensitive_flags` ou `content_warning`; com `boss_frame`. Nesses Dias, a Abertura, se houver, é `evolum`, `ciencia` ou `filosofia`. Ordem fixa no player: check-in (RF-24) e Portão de segurança (RN-100) antes de qualquer Abertura; no Dia com Aquecimento (RN-145), a Abertura vem depois dos slots do Aquecimento e não antecipa resposta deles. Nenhuma Abertura na ajuda, no Cuidado, no check-in nem no Protocolo P. | 0 | J11: fixture por regra; J6: teste de ordem no player (Dia com check-in; Dia com Aquecimento) |
| **I53 · Abertura para menor** | Em Dia de Trilha cujo `audience` contém Faixa de menor, toda Abertura de fé tem `fallback` obrigatório, com assinatura `plain_language` e `mental_health` de Revisor com `child_specialist: true`. Sem as duas chaves de RN-130, o app mostra o `fallback`. O `fallback` nunca é um texto religioso com a fonte apagada (Nível 1: "um pai sem religião reconheceria aqui uma lição de catequese?"). Com as duas chaves, só textos do conjunto aprovado pelo educador cristão de crianças (FJ-08) e, se judaicos, por `jewish`. O filtro é local; o pack é igual para todos (I11). | 0 no schema e no filtro; 1 na origem | J11: `content:check` com fixture; J8: teste de componente com e sem as duas chaves; checklist editorial |
| **I54 · Nenhum sábio judeu como personagem; figuras bíblicas fora do jogo** | Nenhum sábio judeu (Hillel, Ben Zomá, Rabi Akiva ou qualquer outro) é personagem, em forma nenhuma: nem Guia, nem avatar, nem retrato, nem balão. Nenhuma figura bíblica é Guia, avatar, mascote, personagem de Região ou fala `imagined`; Jesus, Deus e anjos nunca têm rosto, voz nem balão. A única aparição permitida de figura bíblica fora da História narrada é a Voz da fonte (I59), se decidida. Amplia §11 item 26 e RN-122. | 0 no lint; 1 na arte | J7: lint de `guide_lines`, `world.arrival` e `content/guides/` com a lista de nomes de `content/lint/persons.yaml` (sábios judeus e figuras bíblicas) |
| **I55 · Mapa = casa e Regiões, uma metáfora só (partes testáveis)** | Há um só Mapa (RF-42). A casa é desenhada do mesmo `TreeState` de `/tree`; tocar nela abre Minha Árvore. Uma Região só aparece se há pack publicado para a Faixa do Perfil (nada de "em breve", silhueta ou Região tracejada). Vista de longe (céu na variante A; superfície do planeta na B), uma Região só tem dois estados visuais, normal e "Sugerida"; não brilha, não cresce e não muda por Paradas feitas; nenhum número, barra ou brilho de progresso na casa, na Árvore ou na vista de longe. O Mapa das Sefirot nunca se abre a partir do Mapa (CM-07). "Voltar para casa" e "Ver como lista" estão sempre alcançáveis. As regras de geometria (estrela, contagem ≠ 10, assimetria, nada acima da casa) são **checklist** até P9 (RN-155). | 0 | J6: teste de componente casa × `TreeState`; propriedade de I38 estendida à vista de longe (mesmo DOM de Região com 0 e com N Paradas feitas); teste de navegação (nenhum caminho leva a `sefirot_map`); fixture de Trilha sem pack para a Faixa não desenha Região |
| **I56 · Lamparina dada, caminho iluminado** | A lamparina do viajante está acesa desde o primeiro uso, em todo Perfil, e nunca apaga, cresce, pisca por erro nem muda por ausência. O que muda com o aprendizado é o caminho iluminado dentro da Região, que é desenho das Paradas feitas (I38), nunca estado novo. Nada que se ganhe leva o nome de "luz". Falas do Protagonista e textos de Trilha com Faixa de menor não usam os termos de §2.4, linha 5. | 0 | J6: teste de componente (lamparina com DOM igual com zero e com N fatos); J7: lint de §2.4 |

### 3.2 Reescritos

| Código | Texto novo | Nível e teste |
|---|---|---|
| **I5** | **Padrão [F] (enquanto F-M11 não sai) = texto da 3.1**: "Nenhum número é renderizado na Árvore nem no Mapa, fora da lista acessível." **Variante F-M11 = A ou B:** "Nenhum número na Árvore. No Mapa, nenhum número na casa nem na vista de longe; dentro de uma Região, só a contagem de Paradas que faltam (I58), nunca porcentagem, 'X de Y', tempo ou dias." | 0. J6: o teste "sem dígito no SVG" vale para a casa, a Árvore e a vista de longe; com a variante, a contagem dentro da Região é um elemento identificado (`data-remaining`) e é o único dígito permitido |
| **I6** | "As Sefirot **e os conceitos próprios da Cabala** (lista fechada `content/lint/kabbalah-terms.yaml`) aparecem só no Mapa das Sefirot e nos Blocos da tradição judaica assinados por `jewish`. Nunca no progresso, na Árvore, **no Mapa e nas suas Regiões, nas Aberturas, em Perfil de menor**, no servidor, em métricas, XP ou notificações." O lint vale por livro (`content/books.yaml`, lista `kabbalah`) e por termo, **sem exceção de pasta**: a isenção de RN-94 passa de `content/jewish/**` para `content/jewish/sefirot/**` e para Blocos tipados `jewish_block`. O resto do texto da 3.1 fica. | 0. J11: fixture de Abertura `judaica` em `content/jewish/aberturas/` com termo da lista falha (fecha a brecha de d1 §4.3); fixture com `references[].book` da lista `kabbalah` falha |
| **I10** | "'Preciso de ajuda agora' sempre visível, sem login e offline, **com rótulo de texto visível (no mínimo 'Ajuda') e nome acessível 'Preciso de ajuda agora'; no mesmo lugar em toda tela**, inclusive dentro de uma Região, na Abertura, no Guardião e nas telas cheias; um toque, nunca dentro de menu; nada o cobre; alvo ≥ 48 × 48 px; contraste de texto ≥ 4,5:1 sobre qualquer fundo; sem animação, fora do contêiner animado. Ícone sem palavra não cumpre I10. Vermelho e laranja só nele (RN-138). 'Sair agora' como na 3.1." A posição é F-M12 (RN-162). | 0. J6: `elementFromPoint` no centro do botão devolve o botão em todas as telas, inclusive com o Mapa em movimento; nome acessível; contraste medido contra o fundo de cada tela; os testes de I10 da 3.1 continuam |
| **I43** | Acrescentar ao fim: "**e fora de qualquer tela que contenha Abertura de fé ou Voz da fonte**. O balão do Guia só leva fala `imagined` rotulada e sem conteúdo religioso." | 0 (renderização). J7: teste de renderização da tela de Abertura `biblia` sem componente de Guia; regra 12 de §8.5 ampliada (§7.4) |

### 3.3 Reservados e condicionais

| Código | Condição | Texto | Nível |
|---|---|---|---|
| **I57 · Aparência do viajante** | **Reservado.** Só é escrito se F-M9 = sim | (Texto de f §2.4, para referência: toda opção aberta desde o primeiro uso, igual para todos, trocável, nunca ganha, comprada, sorteada nem ligada a desempenho, tempo, ausência ou fé; só no aparelho; sem "corpo ideal"; sem cor de pele ligada a escuridão; schema sem `unlock`, `cost`, `requires`, `reward`.) | — |
| **I58 · Destino, fases e "quanto falta"** | F-M11 = A ou B | Cada Trilha declara `world.destination` (§2.1). Fase = Trecho, com nome de lugar. "Faltam N paradas para o fim deste caminho" aparece **só dentro de uma Região** (cartão da Região e cartão do Trecho), derivado de `projectMap` por `remainingStops`; nunca na casa, na vista de longe, na Árvore, em Hoje, no Caderno de descobertas nem em notificação; nunca "X de Y", porcentagem, dias, tempo ou Missões; nunca aumenta (Parada feita não volta). O destino é a manchete; a contagem fica embaixo. Para Perfil `child_6_9`, a contagem é desenhada (pedrinhas), sem algarismo **[H]**. A Formatura da Trilha oferece "seguir sem o app" primeiro (glossário). Nenhuma fase tem estado "concluída" desenhado; a Parada tem "feita". | 0 (propriedade: mesma sequência de fatos → mesma contagem; contagem nunca aumenta; nenhum dígito fora de `data-remaining`) |
| **I59 · Voz da fonte** | F-M18 = sim **e** confirmação escrita de d2 e do Revisor evangélico (E-42) | Texto de m §4.3, itens 1 a 10, sem mudança de sentido: (1) só o autor humano a quem o texto atribui as palavras; nunca Jesus, Deus, anjos, texto em que Deus fala em primeira pessoa, profeta no "assim diz o SENHOR", narrador atribuído a personagem; (2) só o Texto recontado assinado, `speech_kind: source`, referência visível, rótulo "texto recontado", "Ler na sua Bíblia" na mesma tela; nenhuma fala `imagined` nem frase de ligação; (3) só na Abertura de fé; (4) nenhuma Região tem "seu" personagem bíblico; a mesma figura não aparece em Dias seguidos da mesma Trilha **[H]**; sem nome de Guia, pose, reação, animação de fala, letra a letra; (5) sem Guia na mesma tela; quadro sóbrio, não nuvem; (6) retrato estático, por pessoa com licença escrita, sem IA, traços do antigo Oriente, sem coroa, ouro ou sinal de riqueza; revisão `biblical_evangelical`, c, h, e `jewish` para figura da Bíblia hebraica; (7) áudio humano sóbrio; (8) nunca em Perfil de menor sem as duas chaves; (9) figuras do Antigo Testamento só com `jewish` nomeado e assinando; (10) sábios judeus nunca. | 0 no schema e no lint (campos, lista de autores permitidos por livro em `content/lint/source-voice.yaml`, nenhum `source_voice` em `judaica`, em Dia com Faixa de menor sem `fallback`, em livro do AT sem assinatura `jewish`); 1 na arte |

---

## 4. Requisitos funcionais

### 4.1 Alterados

**RF-07 · Navegação (alterado) · F**
Acrescentar: "As abas continuam **Hoje · Mapa · Minha Árvore · Eu** (rótulo da aba Aprender: 'Mapa', rota `/learn`). O botão de ajuda segue I10 e RN-162."
- CA4 (novo): nenhuma aba se chama "Casa", "Céu" ou "Jornada". Teste em J6.

**RF-10 · Player de Lição (alterado) · F**
Sequência nova: **Abertura (RF-59)** → Microlição → Prática → Revisão espaçada → fim da Lição. A frase "para que serve isso na sua vida" deixa de ser tela própria e passa a ser a ponte da Abertura. Em Dia com check-in, Portão de segurança ou Aquecimento, eles vêm antes da Abertura (I52).
- CA2 (acréscimo): na Abertura, o áudio humano toca ao abrir a tela, com botão para parar, e a preferência "Tocar o áudio ao abrir" fica em "Eu > Preferências", ligada por padrão **[H; g §3.3; V: política de autoplay por navegador, E-56]**. Sem áudio humano, vale a regra de voz da 3.1.
- CA6 (novo): a versão de 3 minutos mostra a mesma Abertura (ela não conta tempo nem Item).
- CA7 (novo): a barra de passos ("3 de 6") não conta a Abertura.

**RF-23 · Preciso de ajuda agora (alterado) · F**
Acrescentar: "O ponto de entrada segue I10 reescrito e RN-162. A tela de ajuda não muda."

**RF-42 · Mapa (reescrito) · F**
**Base (vale nas duas variantes e é o Padrão de J6).** A aba Mapa mostra a **casa** no centro (a Árvore e, para Perfil adulto ou de menor com as duas chaves de RN-130, o Jardim junto dela) e, em volta, uma Região por Trilha visível ao Perfil (RN-110) com pack publicado para a Faixa. Vista de longe, cada Região mostra símbolo, nome e cor da Trilha e só os estados normal e "Sugerida" (I55). Tocar numa Região entra nela (RF-61); tocar na casa abre Minha Árvore. "Voltar para casa" e "Ver como lista" sempre visíveis fora da casa. O viajante fica na casa ao abrir o Mapa (RN-158). A lista acessível é a da 3.1, com a casa primeiro. Dados do desenho: os da 3.1 (IJ-10), sem nenhum campo novo; o Mapa não recebe `opening`.

**Variante A · céu (recomendada por f e m; F-M6).** Vista de longe: as Regiões em órbita em volta da casa, sobre um fundo de céu, em perspectiva CSS (RF-65). Dentro de uma Região: o planeta da Região, com as Paradas em volta (RF-61).

**Variante B · planeta único (protótipo `Planeta.dc.html`, pedido 11; PM-11).** O Mapa é um planeta em esfera CSS e SVG: a casa (Árvore e Jardim **juntos**, FJ-21) num ponto da superfície que não é o topo fixo (CM-04), e um marco por Região na superfície, ligado só à casa (CM-02). Tocar num marco entra na Região, desenhada em plano, com Trechos e Paradas no caminho sinuoso da 3.1.

- CA1 a CA6 e CA8, CA9: como na 3.1, lendo "Árvore" como "casa".
- CA3 (reescrito): segue I5 (Padrão ou variante de F-M11).
- CA7 (reescrito): em cada Região, a casa está no DOM visível ou "Voltar para casa" está visível.
- CA10 (novo): nenhuma Região aparece sem pack publicado para a Faixa do Perfil (I55).
- CA11 (novo): a vista de longe de uma Região tem o mesmo DOM com 0 e com N Paradas feitas, salvo a marca "Sugerida" (I55).
- CA12 (novo): com Modo calmo, `prefers-reduced-motion` ou `frame_off`, o Mapa é plano (base), sem perspectiva nem giro; nenhuma informação se perde.
- Testes em J6 (base) e J12 (variantes).

**RF-44 · Guardião (alterado) · F**
Trocar "1 a 3 telas de abertura" por "1 a 3 **telas da moldura** (`boss_frame.screens`)". Acrescentar: "Dia de Guardião não tem Abertura de fé (I52). Se tiver Abertura `evolum`, `ciencia` ou `filosofia`, ela vem depois do Aquecimento e antes do título da moldura."
- CA9 (novo): fixture de Dia com `boss_frame` e `opening.tradition: biblia` falha no `content:check`.

**RF-46 · Guias e falas (alterado) · F**
Acrescentar: "O Guia de uma Trilha fala na chegada à Região (RF-61) e pode dizer a Abertura de um Dia **sem** fonte de fé (`opening.voice: guide`). A fala de chegada termina em pergunta ou em convite a perguntar a alguém fora da tela; nunca em máxima pronta, promessa ou elogio (checklist de falas, Nível 1; g §3.3)."
- CA4 (novo): nenhuma tela com Abertura de fé importa ou renderiza componente de Guia (I43).

**RF-54 · Fim natural (alterado) · F**
O botão de volta diz **"Voltar para casa"** e leva à tela de volta (RF-60). Substitui "Voltar ao Mapa" (o rótulo da aba continua "Mapa").
- CA4 (novo): o Fim natural não mostra botão para outra Parada (reforça CA2 e I41).

**RF-56 · Moldura desligável (alterado) · F**
Com `frame_off`, também: sem fala de chegada do Guia; Mapa plano; sem "faltam N" e sem fases desenhadas (se F-M11). A Abertura, o destino escrito e a Voz da fonte não mudam (são conteúdo).
- CA4 (novo): teste de DOM da Abertura igual com e sem `frame_off`, salvo o retrato do Guia quando `voice: guide`.

### 4.2 Novos

**RF-59 · Abertura · F**
A primeira tela da Lição mostra, nesta ordem: o **gancho**; se for Abertura de fé, o cabeçalho de fonte gerado (RN-148) com a **linha de contexto** e o **recontado**, e os botões "Ler o contexto" e, se `biblia`, "Ler na sua Bíblia" (RN-53); a **ponte**; "Ouvir"; e um botão, "Começar a lição". O botão de ajuda segue I10. Sem pergunta para pensar (c item 14): se o editor quiser, ela vai no Fim natural, sem campo e sem gravação.
Quem fala: `opening.voice`. `narrator` (padrão): sem personagem. `guide`: só com `tradition` sem fé e Trilha com Guia; com `frame_off`, vira narrador. `source_voice`: só com I59 ativo. Abertura de fé é sempre `narrator` enquanto I59 não está ativo.
Qual Abertura aparece (RN-151): a Abertura do Dia; ou a **substituta**, quando a assinatura falta, quando o Perfil de menor não tem as duas chaves, ou quando `faith_openings_enabled` é falso; ou a **mínima** (gancho + ponte), quando não há substituta.
- CA1: um único botão; nenhum botão "Pular" ou "Continuar" (I49, D2-A2).
- CA2: com a letra padrão (16 px) num celular de 360 × 640, a Abertura cabe sem rolagem; com letra grande, rola **[H; limites de RN-148, E-47]**.
- CA3: nenhum texto aparece letra a letra; nenhuma animação além da entrada da tela (RNF-18); com Modo calmo, nenhuma.
- CA4: nada é gravado (I49): IndexedDB idêntico antes e depois; nenhuma requisição.
- CA5: Dia sem `opening` mostra a Abertura mínima a partir de `bridge`; Dia sem `opening` e sem `bridge` vai direto à Microlição (compatibilidade com os packs de J3).
- CA6: Perfil de menor sem as duas chaves, em Dia cuja Abertura é de fé, vê o `fallback` (teste de componente).
- CA7: texto no DOM, ≥ 16 px, contraste AA, sobre cartão sólido (RNF-18 item 8), também sobre o fundo do Mapa ou do céu.
- Testes em J6 (player) e J11 (conteúdo).

**RF-60 · Volta para casa · F**
"Voltar para casa" (Fim natural) abre o Mapa com a vista na casa, o viajante chegando nela e, se a Lição fez nascer Galho ou Folha, a Árvore mostrando o que cresceu (sem número, I5). Embaixo, um cartão: "Agora, fora da tela", com o título da Missão e [Ver a missão] (Trilha só `[adult]`), ou com o texto do Convite e "Conte a alguém o que você descobriu" (Trilha com Faixa de menor, sem botão de marcação, RN-129). O cartão fecha com "Fechar".
- CA1: a tela de volta não tem botão, link ou destaque para outra Parada ou Região (I41, I46). A marca "Sugerida" só reaparece depois de fechar o cartão.
- CA2: nada é gravado além do que o Fim natural já gravou.
- CA3: com `frame_off` ou Modo calmo, a mesma informação sem animação.
- CA4: o texto do cartão não fala de quanto falta (nem com F-M11).
- Teste de papel **antes** de J6 (g §7.4; E-49) **[H]**. Testes em J6.

**RF-61 · Região por dentro · F**
Entrar numa Região mostra: o cartão da Região (símbolo, nome, cor; o destino escrito, se F-M11; a fala de chegada do Guia, se houver e se a Moldura estiver ligada); o caminho com os Trechos e as Paradas (variante A: no planeta da Região; variante B e Padrão: em plano), com o caminho iluminado até as Paradas feitas (I56); o Guardião e o Tesouro anunciado como na 3.1; e o botão **"Continuar: {Parada sugerida}"**, que abre o Dia (dois toques da casa ao Dia, c).
**Fala de chegada** (`world.arrival`, Moldura): balão de nuvem **já aberto**, com o nome do Guia, o rótulo "fala imaginada", "Ouvir" (voz de narrador gravada, RN-159) e fechar. Aparece na chegada à Região; não reaparece na mesma sessão. Trilha sem Guia: sem balão.
**Andar.** Tocar no nome de uma Parada leva o viajante até ela; setas pulam para a Parada anterior ou seguinte. Segurar e arrastar com giro contínuo: **não** no MVP (F-M8, Padrão).
- CA1: o cartão sempre tem uma ação: longe de uma Parada, "Continuar: {Parada sugerida}"; perto, "Entrar" (c item 22).
- CA2: rótulos sempre em pé, ≥ 14 px (c itens 21 e 25).
- CA3: a fala de chegada passa no lint de RN-121 e de §2.4 e termina em "?" ou em convite (Nível 1 para o convite; o "?" é lint).
- CA4: com `frame_off`: sem balão, sem animação de chegada.
- Testes em J6 e J7.

**RF-62 · Destino, fases e Formatura da Trilha · F · só se F-M11 = A ou B**
Cartão da Região: destino como manchete; "Faltam N paradas para o fim deste caminho" embaixo (I58). Cartão do Trecho: nome de lugar do Trecho e "Faltam N paradas neste trecho". Formatura da Trilha (glossário): "seguir sem o app" primeiro, com o mesmo peso da próxima Trilha; uma pergunta para fora, sem campo ("Com quem você vai usar isso esta semana?", g §3.2); sem selo, brilho, porcentagem nem "100%".
- CA1: `remainingStops(segment)` e `remainingStops(path)` são funções puras em `@evolum/economy/domain` (`map.ts`), sem estado; propriedade: nunca aumentam com fatos novos.
- CA2: nenhum dígito de contagem fora do elemento `data-remaining` (I5 variante).
- CA3: com `frame_off`, só o destino escrito aparece (conteúdo); a contagem e as fases desenhadas, não.
- CA4 (só variante B de F-M11): pontos aparecem só em "Eu", nunca no Mapa, na Árvore, em Hoje; nenhum Perfil de menor os vê; o nome nunca contém "luz" (§2.4). Exige ADR de descongelamento de I48 antes de qualquer código.
- Testes em J6.

**RF-63 · Voz da fonte · F · só se I59 ativo**
Na Abertura de fé com `voice: source_voice`, o retrato do autor (arte de `content/art/`, por hash) aparece ao lado de um quadro sóbrio, já aberto, com o recontado, a referência e "texto recontado"; "Ler na sua Bíblia" na mesma tela; áudio humano.
- CA1: sem componente de Guia na tela (I43).
- CA2: o mesmo retrato não aparece em dois Dias seguidos da mesma Trilha (`content:check`) **[H]**.
- CA3: com Perfil de menor sem as duas chaves, aparece o `fallback`, sem retrato.
- Testes em J7 e J12. **Padrão [F]:** `voice: source_voice` é recusado pelo schema.

**RF-64 · Modo de entrada interativo · F · pendente de m (PM-10) [H]**
Ver §9.1.

**RF-65 · Mapa em 3D · F · pendente de m (PM-11) [H]**
Ver §9.2.

**RF-66 · Rascunho de Trilha nova · ferramenta da equipe · pendente de m (PM-12) [H]**
Ver §9.3.

---

## 5. Regras de negócio

### 5.1 Novas: Aberturas (§6.13 nova, "Aberturas")

- **RN-148 · Schema da Abertura.** No arquivo do Dia, `opening` opcional:

  ```ts
  interface Opening {
    tradition: "biblia" | "judaica" | "evolum" | "ciencia" | "filosofia";
    hook: string;                 // gancho; ≤ 20 palavras [H]
    reference?: SourceRef;        // obrigatório se biblia | judaica; mesmo tipo de RN-51 e RN-92
    context_line?: string;        // obrigatório se biblia | judaica; na tela; ≤ 20 palavras
    context_note?: string;        // obrigatório se biblia | judaica; nunca renderizado; assinado
    retelling?: string;           // obrigatório se biblia | judaica; ≤ 35 palavras; RN-53 ou AB-09
    bridge: string;               // ponte; ≤ 25 palavras
    voice: "narrator" | "guide" | "source_voice";   // source_voice só com I59
    portrait?: string;            // id de arte; só com source_voice
    audio: { position: number };  // áudio humano, ≤ 45 s, no grupo do Dia (§8.6 item 6)
    fallback?: Omit<Opening, "fallback" | "reference" | "context_line" | "context_note" | "retelling" | "portrait">
              & { tradition: "evolum" | "ciencia" | "filosofia"; voice: "narrator" | "guide" };
    reviews: Review[];
  }
  ```

  Total na tela ≤ 90 palavras **[H; limites finais com `plain_language`, E-47]**. Não existe campo de pergunta. Não existe `kind`: "Abertura de fé" deriva de `tradition`. Testamento (para I59 e D2-A13) deriva de `reference.book` por `content/books.yaml`. Teste em J11: fixture por campo obrigatório e por limite.
- **RN-149 · Encaixe honesto (Nível 1, com lint onde dá).** Abertura de fé só quando o texto, no seu contexto, trata do mesmo assunto humano da tarefa (hb R1), passa no teste da troca (R2), liga texto a atitude e não a técnica (R3), tem linha de contexto verdadeira (R4), não promete nem culpa (R5, D2-A9) e não espiritualiza a técnica (R6). Sem encaixe, a Abertura é `evolum`, `ciencia` ou `filosofia` (F-M2). O editor acompanha a proporção de textos do Antigo e do Novo Testamento por Trilha (D2-A13; checklist editorial, nunca métrica de usuário). Lint: termos de §2.4, linha 2. Checklist do Revisor: as cinco perguntas de hb §3. **[D2]**
- **RN-150 · Cabalá fora das Aberturas.** `references[].book` de qualquer Abertura não pertence à lista `kabbalah` de `content/books.yaml` (Zohar, Sefer Yetzirah, Bahir, Etz Chaim, Pardes Rimonim, Tanya e afins **[V `jewish`, E-45]**); o texto não contém termo de `content/lint/kabbalah-terms.yaml` (lista de AB-03). Nenhum Nome divino (RN-86), "Hashem", "D'us", "HaKadosh Baruch Hu"; nenhuma oração ou bênção litúrgica judaica como Abertura (AB-07; liturgia em Nível 1). Teste em J11.
- **RN-151 · Qual Abertura aparece.** Ordem de decisão, no aparelho, sem gravar nada:
  1. Dia sem `opening` → Abertura mínima de `bridge`, se houver; senão, nenhuma.
  2. Abertura sem fé → a Abertura.
  3. Abertura de fé e qualquer destas: (a) Perfil de menor sem as duas chaves de RN-130; (b) `faith_openings_enabled: false` no `review-config.yaml` do artefato → `fallback`, se houver; senão, Abertura mínima.
  4. Caso contrário → a Abertura de fé.

  No build: Abertura de fé sem a assinatura do domínio (EVG ou `jewish`) não é publicada; o pack leva só o `fallback` ou a Abertura mínima, e o Núcleo e a Missão saem normalmente (molde de RN-82; AB-02). `faith_openings_enabled` é igual para todos os aparelhos do artefato (I11). **Padrão:** `true` no `family`; no `fase0`, `true` só se J14 registrar parceiro não confessional (F-M14), senão `false`. Testes em J6 (componente, casos 1 a 4) e J11 (build).
- **RN-152 · Fonte judaica.** Abertura `judaica` exige `review_domains ⊇ {jewish, plain_language}` e assinatura `jewish` válida, sob Veto. Rótulo pela tradição, gerado pelo sistema: "Mishná, Pirkei Avot" (nunca "Talmud" para Avot); "Torá" como rótulo de texto do Pentateuco só com assinatura `jewish` (D2-A6). Nenhuma referência ao Novo Testamento nem termo de RN-89 na Abertura e no Bloco do mesmo Dia; a Microlição não apresenta a fonte judaica como "completada" ou "cumprida" (AB-04, D2-A8, I29; Microlição em Nível 1). Enquanto §11 item 7 não muda (F-M4), o `content:check` recusa `tradition: judaica` em qualquer Abertura, também em `draft` e no artefato `family` (f §3.9). Teste em J11.
- **RN-153 · Ordem e lugar.** Regras de I52, mais: a Abertura nunca aparece no Mapa, em Hoje, no Caderno de descobertas, em notificação nem em "Eu"; quem entra por qualquer caminho vê a Abertura no player (c item 13). Teste em J6.
- **RN-154 · Textos de partida da fase 0.** Dia 1 de Renovar a Mente: Abertura de fé com Rm 12:1-2 (lido com 12:1, **[D2]**); o Contexto da História de Abraão **remete** à Abertura em vez de repetir Rm 12:1-2 (§9.1 item 6 muda). Dia 2: o conselho de José (Gn 41:35-36), mesma fonte da História, sem o desfecho (hb). Dia 8: Abertura `evolum` (Dia de Guardião, I52), depois do Aquecimento. Os textos do protótipo são rascunho de IA e não entram em `content/` (I15, AM-13); os três são escritos do zero por pessoa, olhando a fonte (E-40). Pv 14:15 e Pv 22:3: fora da fase 0 e de todo Perfil de menor (f §3.15).

### 5.2 Novas: mundo de ideias (§6.12, acréscimos)

- **RN-155 · Geometria do Mapa (Nível 1 até P9; Nível 0 depois, se o desenho sobreviver ao teste da moldura).** Número de Regiões visíveis ≠ 10 em qualquer Faixa; nunca quatro empilhadas (CM-01). Topologia em estrela: cada Região se liga só à casa, sem linha Região a Região (CM-02). Disposição orgânica e assimétrica: sem três colunas, eixo com pares espelhados nem faixas por tipo de mundo; na variante A, raios, inclinações e espaçamentos desiguais (CM-03, m §3.2). Nada acima da casa como "coroa", "fonte" ou "luz de onde tudo vem" (CM-04). Na variante B, o viajante não fica fixo no topo da esfera com a casa embaixo dele como eixo (CM-04 aplicado à esfera). Nenhum texto, legenda ou material diz que os tipos de mundo correspondem a Sefirot ou tríades (CM-06; lint de coocorrência em J11). Assinatura `jewish` antes de arte pública **[V `jewish`]**. Checklist de arte em J12.
- **RN-156 · Nomes.** RN-141 passa a valer também para `world.*` e ganha a lista de §2.4, linha 4. Teste em J6 e J11.
- **RN-157 · Casa.** A casa é desenhada de `TreeState`; não tem rótulo "Quem eu sou" no MVP (F-M16); se tiver texto, fala do que é dado (D2-M8). A casa não tem desenho de família nem de moradia reconhecível (r §1.3: para quem a casa não é segura). O Jardim não aparece no fim de nenhum arco, não acende quando o viajante volta e o Protagonista não entra no Jardim (D2-M3). Checklist de arte em J12 **[D2]**.
- **RN-158 · Viajante.** Silhueta de §2.1. Sem cachecol, cabelo dourado, rosa, raposa, serpente, baobá, acendedor de lampiões nem qualquer nome, frase, desenho ou final de *O Pequeno Príncipe* (c item 27, D2-M6) **[V jurídico, E-50]**. A escuridão do fundo não tem rosto social: nem pele, bairro, pobreza, doença ou emoção (D2-M5). Nenhum vermelho `#b42318` nem laranja no viajante, em bandeira ou em marco (RN-138; m §1.3 item 8). Checklist de arte em J12 **[D2]**.
- **RN-159 · Fala do Guia em balão.** O balão de nuvem é só do Guia, só com fala `imagined` sem conteúdo religioso. Texto no DOM, ≥ 16 px, contraste AA, sem digitação letra a letra, sem animação com Modo calmo. A forma de nuvem não sugere "céu" como destino **[H; d2 não opinou, E-43]**. Áudio: gravação em voz de narrador, a mesma usada quando a Moldura está desligada. Lint em J7: a fala de chegada termina em "?" ou contém um verbo da lista de convite (`content/lint/invite-verbs.yaml`) **[H]**.
- **RN-160 · Tipos de mundo.** `world.kind ∈ {quem_eu_me_torno, como_eu_penso}`, metadado editorial validado pelo `content:check`; não vai ao manifesto enquanto F-M16 for "só metadado". Nenhum texto liga Renovar a Mente a "raciocinar bem" (d2 §3.4). **[D2]**
- **RN-161 · Destino escrito (só se F-M11 = A ou B).** `world.destination`: até 10 palavras **[H]**, frase de capacidade com verbo de ação; assinatura `plain_language`; lint recusa "ser " no início, "seja ", "vencer", "dominar", "conquistar", "100%". Vai ao manifesto em `paths[code].world.destination`. Teste em J11.
- **RN-162 · Ponto de entrada da ajuda (F-M12).** **Padrão (variante A):** pílula com ícone e a palavra "Ajuda", fundo branco sólido, texto e ícone `#b42318`, 48 px de altura, canto superior direito em toda tela, fora do contêiner animado; na tela de entrada, o texto inteiro "Preciso de ajuda agora". **Variante B:** "Preciso de ajuda" na barra de baixo, ao lado das quatro abas, em toda tela. **Variante C:** botão vermelho atual. Ícone sem palavra (D) não existe (I10). A e B são comparadas no teste de achar da fase 0 (alarme: alguém não acha em 5 s) **[H]**.
- **RN-142 · Arco do Protagonista (reescrita).** Nome interno: "da escuridão à luz" (FJ-06). **Na tela: "da pergunta à descoberta"** (Padrão de F-M5). (1) Não saber é ponto de partida, nunca pecado, depressão, doença, pobreza ou falta de fé (I24, I34). (2) **A lamparina é fixa e acesa desde o começo; o caminho iluminado cresce, e é projeção (I56)**; nenhuma cena mostra o Protagonista sem luz. (3) O arco não é de conversão (D2-M4). (4) Como na 3.1. (5) Como na 3.1. (6) O Protagonista pode errar o caminho, voltar e perguntar; nunca fica perdido sozinho (r). (7) O Protagonista não é o viajante; aparece nas Regiões com o problema dela. Lint de §2.4 em J7.
- **RN-122 (acréscimo).** "Ver I54. A Voz da fonte (I59) não é Guia."
- **RN-139 (alterações).** Item 1: "uma metáfora só: o Mapa desenha a casa (a Árvore e o Jardim) e as Regiões; nenhum segundo mapa de progresso". Item 3, acréscimo: "o fundo noturno do Mapa é Moldura; a Abertura e a Lição ficam sobre cartão claro e sólido, nunca sobre o fundo escuro". Item 7, acréscimo: "nenhum vermelho ou laranja em bandeira, marco, roupa ou arte fora da ajuda".
- **RN-115 e RN-145 (troca de termo).** "telas de abertura" → "telas da moldura" (`boss_frame.screens`).

### 5.3 Novas: pedidos pendentes de m

RN-163 (modo de entrada), RN-164 (Mapa em 3D), RN-165 (bloco `world` e rascunho de Trilha) estão em §9, com marca [H] e Padrão.

- **RN-166 · Guarda de escopo (F-M13, Padrão).** Até a primeira Lição usada por adulto do público real (glossário), toda funcionalidade nova de Moldura entra só com a saída declarada de outra de custo parecido, registrada no PR e em §10.1 ("uma entra, uma sai"). A Abertura, a casa = Árvore, a pílula e a volta para casa não contam como entrada (substituem desenho de J6 que ainda não existe). Nível 1, verificado pelo leitor de fora. Padrão [F]: vale já, porque custa nada a reverter.

---

## 6. Modelo de dados e schema de conteúdo

### 6.1 Servidor e aparelho

Nada muda no servidor. Nenhuma migration. No aparelho, nenhuma store nova: a Abertura não grava nada (I49); "Voltar para casa" e a fala de chegada não gravam nada. Preferência nova em `prefs`: `opening_audio_autoplay` (booleano, padrão verdadeiro **[H]**, só no aparelho). Se F-M9 = sim (variante): `appearance` no banco `evolum-profile-{id}`, fora de `projectMap` e nunca enviada.

### 6.2 Pack e manifesto

`PACK_FORMAT` continua 2; os campos novos são opcionais (molde de MJ-18).

- Pack do Dia: ganha `opening` (RN-148), já com `fallback`. Abertura de fé não assinada não entra no pack (RN-151).
- `PackManifest.paths[code]` ganha, opcional: `world?: { destination?: string; arrival?: GuideLine[] }`. `destination` só existe se F-M11 = A ou B; `arrival` só para Trilha com Guia. `world.kind` **não** vai ao manifesto (RN-160).
- Nenhum campo de fé no manifesto nem no Mapa: `opening` mora só no pack do Dia.
- `content/review-config.yaml` ganha `faith_openings_enabled` (RN-151), por artefato (§8.11).

### 6.3 Arquivos de `content/` (acréscimos à tabela de §7.3)

| Caminho | Conteúdo |
|---|---|
| `content/days/<path_code>/NN.yaml` | `opening` (RN-148). `boss_frame.screens` (nome novo das telas) |
| `content/paths/<code>.yaml` | Bloco `world` (proposta reduzida, abaixo; **pendente de m**, §9.3) |
| `content/books.yaml` | Livros com testamento (`at`, `nt`) e lista `kabbalah` (RN-150, E-45) |
| `content/lint/kabbalah-terms.yaml` | Termos de AB-03 (RN-150) |
| `content/lint/persons.yaml` | Sábios judeus e figuras bíblicas (I54) |
| `content/lint/source-voice.yaml` | Só com I59: livro → autores permitidos |
| `content/lint/invite-verbs.yaml` | RN-159 **[H]** |
| `content/lint/terms.yaml` | Acréscimos de §2.4 |
| `content/review-config.yaml` | `faith_openings_enabled` |

### 6.4 O bloco `world` (pedido 12): o que fica e o que sai

O Construtor gera:

```yaml
world:
  kind: como_eu_penso | quem_eu_me_torno
  landmark: <símbolo>
  hook: "<fala imaginada do Guia>"
  opening_ref: "<referência bíblica>"
```

| Campo | Proposta | Razão |
|---|---|---|
| `kind` | **Fica**, como RN-160 | É o `world_kind` de f §4; metadado editorial |
| `landmark` | **Sai** | Repete `symbol` (RN-138). Se a arte do marco precisar de outro desenho, é um id de `content/art/`, decidido em J12, não um campo de Trilha |
| `hook` | **Fica com outro nome e outro tipo:** `arrival: GuideLine[]` (uma fala) | É fala de Guia: precisa de `guide`, `speech_kind: imagined`, rótulo, lint de RN-121 e assinatura `child_specialist` quando a Trilha tem Faixa de menor (RN-146 passa a listar `world.arrival`). Uma `string` solta escaparia de I42 |
| `opening_ref` | **Sai** | A Abertura é do Dia, no pack, e tem fonte por Dia (I50). Uma referência de fé no arquivo da Trilha levaria fé ao manifesto e ao Mapa (§8.5 regra 13, c item 13) e convidaria "um versículo por mundo", que é rótulo religioso de Região (I55). O Construtor pode gerar o esqueleto de `content/days/<code>/01.yaml` com `opening` vazio, em `draft` |
| `destination` | **Entra** (se F-M11) | Destino escrito é dado da Trilha e vai ao Mapa |

Proposta:

```yaml
world:
  kind: como_eu_penso            # RN-160; não vai ao manifesto
  destination: "Fazer as contas da feira sem medo"   # só se F-M11 = A ou B; RN-161
  arrival:                        # só se a Trilha tem guide
    - { guide: pitagoras, speech_kind: imagined, text: "Quanto custa um quilo, se meio quilo custa 7 reais?" }
```

**Padrão:** o schema da Trilha é estrito; enquanto m não verificar, `content:check` recusa a chave `world` (o YAML do Construtor falha, como deve).

---

## 7. Arquitetura (o que muda)

### 7.1 Módulos

| Peça | Mudança | Etapa |
|---|---|---|
| `@evolum/content` | Schema `opening` e `world`; regras de I50, I52, I53, RN-148 a RN-152, RN-156, RN-160, RN-161; lints novos; `boss_frame.screens` | J6, J7, J11 |
| `@evolum/economy/domain` (`map.ts`) | `remainingStops`, pura, só se F-M11 | J6 |
| `apps/web/lib/screens/day` | Primeira tela = Abertura; seletor de RN-151 | J6 |
| `apps/web/lib/screens/map` | Casa, "Voltar para casa", Região por dentro, tela de volta; vista 3D em J12 | J6, J12 |
| `@evolum/ui` | Cartão de fonte (sem Guia), balão de chegada, viajante, pílula de ajuda | J6, J7, J12 |

### 7.2 Fluxo da Abertura

`/day/[n]` (cliente) → player lê o pack do Dia → Perfil ativo (Faixa, chaves de RN-130) e `faith_openings_enabled` do manifesto → RN-151 escolhe → desenha RF-59 → "Começar a lição" → Microlição. Nenhum `fetch`, nenhuma escrita entre o primeiro e o último passo.

### 7.3 Contrato de sincronização

Sem mudança. A Abertura não gera `learning_event` nem item de `sync_queue`.

### 7.4 Fronteiras (§8.5, regras novas)

15. **Fonte sem Guia.** `apps/web/lib/screens/day/opening-source*` (cartão de fonte e, se I59, Voz da fonte) não importa componentes de Guia. Regra 12 passa a citar essa pasta.
16. **Mapa sem Abertura.** `apps/web/lib/screens/map/**` não importa o tipo `Opening` nem lê `opening` de pack (amplia regra 13).
17. **3D sem `setState` por quadro.** No componente de Mapa, o laço de `requestAnimationFrame` escreve `transform` direto no elemento; nenhum `setState` dentro do laço (c item 19; RNF-18 item 3). Revisão de PR e teste de J12 (contagem de renders durante um giro de 1 s ≤ 2).

---

## 8. Comportamento padrão enquanto cada [F] não sai

| # (m §9.1) | Decisão | Variantes | **Padrão [F]** (o que se implementa já) | Bloqueia |
|---|---|---|---|---|
| 1 · **F-M13 + F-M19** | Guarda de escopo; frase de ordem | Sim × sem guarda | **Guarda vale** (RN-166). A frase "o mundo é bonito para que a saída seja desejável, não para que a permanência seja agradável" só entra na constituição com assinatura; até lá, é critério de PR (Nível 1) | Tudo que é novo |
| 2 · **F-M11** | Pontos, destino, fases, "quanto falta" | **A:** destino escrito, Trechos com nome de lugar, "faltam N" só dentro da Região, Formatura com "seguir sem o app" primeiro, sem pontos (I58, RF-62). **B:** A + pontos fixos por Lição concluída, com ADR de I48 e RF-62 CA4 | **Nada novo na tela:** I5 da 3.1; sem `world.destination` no schema; `remainingStops` pode ser escrita e testada, sem leitor. "Pontos de luz" proibido em qualquer caso | J6 (I5, I58) |
| 3 · **F-M6 (+ F-M7, F-M8, PM-11)** | Desenho do Mapa; 3D; andar | **A:** céu (órbita CSS 3D) + planeta dentro da Região. **B:** planeta único (esfera CSS e SVG) com marcos. Andar: tocar e setas × arrastar | **Base plana** de RF-42 (comum a A e B, compatível com AM-27); 3D só em J12, como Moldura, depois da decisão; **tocar e setas**; arrastar e giro contínuo fora do MVP | J6 (base), J12 (3D) |
| 4 · **F-M1 + F-M2** | Forma e frequência da Abertura | Forma: (a) primeira tela, um botão; (b) tela própria com "Continuar" e "Pular" de mesmo tamanho (hb). Frequência: (a) fonte religiosa só com encaixe honesto; (b) fonte religiosa em todo Dia | **(a) e (a).** RF-59 como escrito; RN-149. Variante (b) de forma: RF-59 CA1 passa a "dois botões de mesmo peso" e I49 troca "um único botão" por "dois botões de mesmo peso, sem rastro de qual foi tocado". Variante (b) de frequência: RN-149 deixa de permitir Abertura sem fé em Dia sem Bloco de fé, e todo Dia precisa de texto do EVG (custo editorial alto; m e f não recomendam) | J6, J11 |
| 5 · **F-M10 + F-M18** | Quem fala | F-M10: Guia na chegada e em Abertura sem fé × Guia fala tudo (fere I43, não proposto). F-M18: Voz da fonte na forma estreita × não | **Guia na chegada** (RF-61) e em Abertura sem fé; **Abertura de fé por narrador**; I59 e RF-63 escritos e **inativos** (`source_voice` recusado pelo schema). Se F-M18 = não: a alternativa de d2 (contadora de histórias não bíblica, FJ-07) entra com as mesmas regras de voz | J6, J7, J12 |
| 6 · **F-M3 + F-M17 (+ F-M4)** | Cabalá; fontes judaicas | F-M3: A (fora) × B (restrita, fase 2, com pré-condições de d1). F-M4: (a) mudar §11 item 7 e exigir `jewish` × (b) só depois do piloto | **Cabalá fora** (I6 reescrito, I51, RN-150: só apertam o que já valia). **Nenhuma fonte judaica rabínica** (RN-152 recusa `tradition: judaica`) até F-M4 e F-10 `jewish`. O acréscimo de d1 ao item 6 da constituição só entra com assinatura | J0, J11 |
| 7 · **F-M12** | Ajuda | A pílula × B barra de baixo × C vermelho atual | **A** (RN-162) | J6, J10 |
| 8 · **F-M9** | Roupa do viajante | Sim (muda §11 item 2, escreve I57, tira algo de custo parecido) × fora até P9 | **Fora.** Viajante = silhueta (RN-158); §11 item 2 sem mudança; `AGENTS.md` corrigido para "Avatar personalizável" (E-48) | J8, J12 |
| 9 · **F-M14** | Parceiro não confessional | Condição × só igreja | **Condição**, aplicada por `faith_openings_enabled` no `fase0` (RN-151): sem parceiro não confessional registrado em J14, a fase 0 roda com as Aberturas substitutas | Fase 0 |
| — · **F-10** | Revisores evangélico e judeu | — | Como na 3.1: sem EVG, nenhuma Abertura de fé publicada (RN-151 publica a substituta); sem `jewish`, nada judaico | Fase 0 |
| 9.2 · **F-M5, F-M15, F-M16, F-M20** | Ratificar em bloco | — | F-M5: "da pergunta à descoberta" na tela. F-M15: Avot 4:1 em "Sobre o Evolum" só depois de `jewish`. F-M16: tipos de mundo só metadado. **F-M20:** aba "Mapa"; título visível da tela "Mundos de ideias" **[H]**; "céu" nunca como texto de tela; sem lint de "céu" fora do escopo de RN-141 | J6 |
| Pergunta de r | "Começar direto pela lição" como preferência | — | Fora do MVP até d2 confirmar que não é "ocultar a fé" (§11 item 18) | — |

**Acréscimos à constituição [F]** (m §10.1), só com assinatura: item 6, texto de d1 §4.1; item 16, a frase de ordem; item 3 (ou novo), "A Escritura abre a tarefa com a sua própria voz; nenhum personagem do jogo fala por ela, e ninguém põe palavras novas na boca de quem está no texto" **[D2]**. Nota de n: se F-M18 = sim, a última frase continua verdadeira, porque a Voz da fonte só diz o texto do próprio autor; mas o fundador deve ler as duas decisões juntas.

---

## 9. Pedidos 10 a 12 (pendentes de m) [H]

Chegaram depois do guru. Nenhum conselheiro os leu. Digo onde cabem nos invariantes, o que ferem no protótipo e o Padrão. **Padrão comum aos três:** especificados e não construídos até m verificar (E-52); se m aprovar, cada um entra como "uma entra, uma sai" (RN-166).

### 9.1 PM-10 · Lições mais dinâmicas (`Licao.dc.html`)

**Onde cabe.** A interação é do **Item**, que é conteúdo (RF-56 CA1): vale igual com e sem Moldura. A forma mais simples que não muda motor, correção nem ledger: **modo de entrada** de Item `numeric` (RF-11), sem tipo de Item novo.

**RF-64 · Modo de entrada interativo [H].** Um slot com Item `numeric` pode declarar `input_mode: keypad | number_line | money`. `number_line`: uma reta com o preço e o valor pago; a pessoa toca nos "pulos" até o número redondo; o valor acumulado é a resposta. `money`: a pessoa toca em notas e moedas para montar o valor; tocar de novo devolve; o total é a resposta.
- CA1: a resposta gravada é o número final, como no `keypad`; a correção é a do Template (RN-28 vale: só a primeira resposta conta; os toques intermediários não são gravados).
- CA2: **nunca em slot com `assessment_role ≠ none`**: o pré-teste e o pós-teste são instrumento fixo (IJ-20). No Dia 1, `troco_completar` (q2) é `pre` e fica em `keypad`.
- CA3: só toque, nunca arrastar nem segurar (RF-11, WCAG 2.5.7); alvos ≥ 48 px (o protótipo tem notas de 40 px); "Não sei" sempre; pista segue RN-144; sem cronômetro (I27), sem contagem de acertos, sem som de moeda ou caixa registradora (RN-133).
- CA4: "Não sei, me mostra" é o "Não sei" de sempre, seguido da explicação animada do Template (passo a passo, sem animação com Modo calmo).
- CA5: o mesmo slot tem sempre o mesmo `input_mode` para todos (o Perfil não escolhe).
- CA6: o componente `money` usa só valores em reais com cédulas e moedas brasileiras correntes, desenhadas como formas simples (sem imagem de cédula real) **[V jurídico sobre reprodução de cédulas, E-50]**; para `child_6_9`, só reais inteiros (RN-143).
- **RN-163.** `input_mode` é aceito só nos Templates listados em `content/templates/meta.yaml` com `input_modes` declarado (de partida, **[H]**: `troco_completar` e `adicao_compensacao`); o `content:check` recusa `input_mode` em slot de medida e em Template sem a declaração.

**O que o protótipo fere.** (1) Missão com "marque aqui que fez" numa Lição de Raciocínio, cuja Trilha tem Faixa de menor: ali é Convite, sem marcação (RN-129). (2) Fala de Pitágoras "Os caixas antigos não subtraíam. Eles contavam para cima" é afirmação histórica dentro de fala `imagined` **[V Revisor `history`, E-54]**. (3) Letras de 12 e 13 px e notas de 40 px (RNF-04). (4) "Volta para casa · Missão": o rótulo é bom e coincide com RF-60.

**Hipótese.** H-L1: o modo interativo ajuda quem lê pouco a entender o troco sem virar brinquedo. Confirma: a pessoa explica "contei para cima" fora da tela. Derruba: toca nas moedas sem relação com o valor, ou pede "o jogo das moedinhas" e não a Lição.

**Padrão [F]:** o schema aceita `input_mode` só com o valor `keypad`. Se m aprovar, J11b para Templates e J6 (componente). Recomendação de n ao fundador **[F]**: se PM-10 e o céu 3D não couberem juntos, fica PM-10, porque é conteúdo para o público real e o céu 3D é o primeiro corte (AM-06, D-g2).

### 9.2 PM-11 · Mapa em 3D (`Planeta.dc.html`)

**Onde cabe.** O pedido é a variante B de RF-42 (planeta único) em 3D, ou o 3D da variante A, conforme F-M6. Os dois cabem em CSS e SVG, sem WebGL nem biblioteca (§11 item 23).

**RF-65 · Mapa em 3D [H].** Desenho em perspectiva CSS (`perspective`, `rotateX`, `rotateY`, `translateZ`) ou projeção em SVG, só como Moldura:
- CA1: sem rotação automática; o Mapa parado é o padrão; giro só por toque nas setas ou, se m e o fundador quiserem, por arrasto atrás da Moldura, com alternativa de toque (WCAG 2.5.7).
- CA2: Modo calmo, `prefers-reduced-motion` e `frame_off`: base plana (RF-42 CA12); viajante pula de Parada em Parada, sem girar o mundo (c item 18).
- CA3: um laço de `requestAnimationFrame` que escreve `transform` direto, sem `setState` por quadro, pausado com `visibilitychange` e `IntersectionObserver` (regra 17; RNF-18 item 3).
- CA4: nenhuma animação infinita além do que RNF-18 permite (as estrelas que piscam em laço infinito, no protótipo, saem ou param com Modo calmo).
- CA5: orçamento: dentro dos 15 KB de JS da Moldura e INP ≤ 200 ms em Android de entrada **[H; medir em E17]**.
- CA6: `elementFromPoint` da ajuda devolve o botão durante o giro (I10).
- CA7: rótulos sempre em pé (c item 21); "Ver como lista" visível.
- **RN-164.** Na variante B: a casa reúne Árvore e Jardim **num só lugar** (FJ-21); o Jardim não é marco separado nem tem rótulo "descanso" (o protótipo o põe a 38° da Árvore, com o rótulo "DESCANSO": fere FJ-21 e D2-M3, porque vira lugar a que se vai); geometria de RN-155; "esfera" nunca na interface (CM-05).

**O que o protótipo fere.** `setState` a cada quadro (c item 19); estrelas em laço infinito; segurar para andar (c item 17); Jardim separado e rotulado "descanso".

**Hipótese.** H-P4 (f) estendida: a pessoa acha uma Região em ≤ 10 s e ninguém relata tontura, nas duas variantes.

**Padrão [F]:** base plana em J6; nada de 3D antes de F-M6 e de m. Se J6 atrasar, o 3D sai primeiro (D-g2).

### 9.3 PM-12 · Mundo construído por demanda (`Construtor.dc.html`)

**Onde cabe.** A frase central do pedido já é regra: o Mapa é projeção das Trilhas publicadas (I38, I55). Uma Trilha nova entra pelo caminho de sempre: arquivo em `content/paths/`, Dias em `content/days/<code>/`, `content:check`, revisão, assinatura. O Construtor não muda isso; só acelera o rascunho.

**RF-66 · Rascunho de Trilha nova [H].** **Padrão proposto (mais simples):** um comando `pnpm content:new-path <code>` que gera `content/paths/<code>.yaml` e `content/days/<code>/01.yaml` em `draft`, com os campos obrigatórios vazios, e roda o `content:check`. A ferramenta visual do protótipo pode continuar como página da equipe, fora do repositório e de todo artefato, se o fundador quiser.
- CA1: nada gerado é publicado; tudo nasce `draft`, com "# Licença: TBD (F-11)".
- CA2: o rascunho passa pelas mesmas regras (RN-111, RN-138, RN-141, RN-156, I55): o comando recusa código com idade, cor entre 0° e 40° de matiz e saturação acima de 40%, e nome proibido.
- CA3: nenhum texto de fé, de Abertura ou de fala é gerado pela ferramenta nem por IA (I15): os campos de texto nascem vazios.
- **RN-165.** Bloco `world` como em §6.4. RN-146 (Faixa pronta) passa a incluir `world.arrival` das Trilhas com Faixa de menor.

**O que o protótipo fere.** (1) Oferece as cores `#b45f06` e `#8a3a12`, na faixa reservada à ajuda (RN-138). (2) Gera `opening_ref` e `hook` como texto solto (§6.4). (3) O aviso de "10 mundos" cita I6; a regra é RN-140 e CM-01. (4) A órbita da prévia é um anel regular (aceitável numa ferramenta; nunca no app, RN-155). (5) Inventa valores de `subject` (`vida_pratica`) que não existem em `content/subjects.yaml` (J9). (6) Põe a referência "Provérbios 6:6-8" na Trilha, como se o mundo tivesse versículo.

**Hipótese.** H-L2: a ferramenta reduz o tempo de rascunho de uma Trilha sem aumentar o número de PRs recusados pelo `content:check`.

**Padrão [F]:** sem chave `world` no schema; sem comando novo; o Construtor fica protótipo.

---

## 10. Conteúdo (§9.1, linhas que mudam)

- **Item 1:** "Núcleo + Missão + no máximo um Bloco opcional (m X3, acordo 11) **e uma unidade de fé por Dia: a Abertura de fé usa uma fonte que o Bloco de fé do mesmo Dia declara** (I50)."
- **Item 3, acréscimo:** "A Abertura de fé é da Camada de fé, sempre visível para Perfil adulto e nunca condição da Lição (D2-A1)."
- **Item 6:** "'Outras vozes' ficam desligadas. **Rm 12:1-2 é a Abertura do Dia 1**; o Contexto da História de Abraão remete a ela (RN-154)."
- **Item 11 (novo):** "Aberturas da fatia: Dia 1 (fé, Rm 12:1-2), Dia 2 (fé, José, mesma fonte da História), Dia 8 (`evolum`, depois do Aquecimento). Os outros Dias da fatia têm só a Abertura mínima (a ponte) até o editor escrever as suas (E-40)."
- **§9.5 (teste familiar), acréscimo:** "Crianças: só Aberturas substitutas, numa Trilha (`raciocinio-pedrinhas`), se prontas e conferidas por dois adultos até o corte de J11; senão, Abertura mínima. Nunca se adia o teste para esperar Abertura (a)."
- **Símbolo de Perguntar:** `perguntar.yaml` troca `symbol: lamparina` por outro (c escolhe, E-44). A lamparina é do viajante.

---

## 11. Fora de escopo (§11, linhas que mudam ou entram)

- **Item 2 (sem mudança no Padrão):** "Avatar personalizável, roupas, temas ou cosméticos desbloqueáveis." `AGENTS.md` passa a repetir este texto (E-48). **Variante F-M9 = sim:** "Níveis nomeados, conquistas por tempo de uso, ranking, ligas, streak. Aparência do viajante com opções desbloqueáveis, compradas ou ganhas; a aparência toda aberta desde o primeiro uso é permitida (I57)."
- **Item 7, acréscimo:** "Cabala em qualquer Abertura e em qualquer Perfil de menor (I6, I51). Mishná e Talmud em Abertura até F-M4 e `jewish` nomeado." Alternativa B de d1: candidata da fase 2, com as pré-condições de d1 §5.
- **Item 23, acréscimo:** "WebGL e qualquer biblioteca 3D, também para o Mapa em 3D."
- **Item 26, acréscimo:** "Ver I54; a única exceção possível é a Voz da fonte (I59), se decidida."
- **Item 28, acréscimo:** "A Voz da fonte não é Guia."
- **Novos:**
  35. Medir a Abertura (evento, contador, A/B, taxa de pulo), também "só para o teste" (I49, P-g3).
  36. Texto letra a letra em qualquer tela.
  37. Andar segurando ou arrastando e giro contínuo do Mapa (F-M8 Padrão).
  38. Pontos de qualquer tipo (I48), salvo F-M11 = B com ADR; "pontos de luz" sempre.
  39. Pergunta "para pensar" na Abertura.
  40. Personagem bíblico por Região; Moisés dizendo Lv 19; qualquer figura da Bíblia hebraica na Voz da fonte antes de `jewish` (m §5.2).
  41. Preferência "Começar direto pela lição" (até d2).

---

## 12. Impacto no plano J0 a J14

| Etapa | Estado (3.1) | O que entra com a 3.2 | Depende de |
|---|---|---|---|
| **J0** | Em curso | Incorporar a 3.2 ao documento principal, cortando as variantes recusadas; glossário (§2); I49 a I56, I5/I6/I10/I43; `AGENTS.md` (invariantes novos, §11 item 2 corrigido, regras 15 a 17); `decisoes-do-fundador.md` com F-M1 a F-M20 a assinar (pelo fundador) | Decisões de §8 (ou AM-27 em 22/12) |
| **J3** | Em curso | Nada | — |
| **J6** | Liberada após J3 | **Base:** RF-59 (Abertura no player, RN-151 com fixture), RF-42 base (casa, "Voltar para casa", "Ver como lista"), RF-60 (volta para casa), RF-61 (Região por dentro, plano, tocar e setas), RF-54 e RF-56 alterados, pílula (I10, RN-162), I49, I52 (ordem), I55, I56 (lamparina constante), regras 15 e 16; `remainingStops` se F-M11. Com AM-27, J6 pode começar só com RF-59, casa = Árvore e pílula | Teste de papel da volta (E-49) antes de RF-60 |
| **J7** | Liberada | Lints de I54 (`persons.yaml`), I56 e §2.4; RN-121 sobre `world.arrival`; RN-159; regra 12 ampliada (I43); RF-46 alterado | — |
| **J8** | Após FJ-01 | I51; RN-151 caso (a) (menor sem chaves vê a substituta); `appearance` só se F-M9 | FJ-01 |
| **J10** | Após J8 | A pílula vale para as três versões da ajuda | — |
| **J11** | Liberada | Schema `opening` (RN-148); I50, I52, I53; RN-149 a RN-152, RN-154, RN-156; `books.yaml`, `kabbalah-terms.yaml`; textos das três Aberturas da fase 0 (E-40); `world.kind`; `world.destination` e RN-161 só se F-M11; `faith_openings_enabled`. Se m aprovar: `input_mode` (RN-163) em J11b e `content:new-path` (RF-66) | F-10 para publicar Aberturas de fé |
| **J12** | Após FJ-20 | Arte do viajante, da casa e do fundo (RN-155, RN-157, RN-158); 3D (RF-65) na variante decidida; retratos da Voz da fonte só se I59 ativo e E-42 fechada (**não** recomendo antes da fase 0); checklist CM-01 a CM-05 **[V `jewish`]**; distância de *O Pequeno Príncipe* **[V jurídico]** | FJ-20, F-M6, FJ-16 |
| **J13** | Após J8 | `faith_openings_enabled` por artefato; `frame_off` cobre fala de chegada, 3D e "faltam N" | F-M14 |
| **J14** | Em paralelo | Pré-registro com H-A1 a H-A3, H-M1 a H-M3, H-P1 a H-P5, H-L1 (se PM-10), P-g1 a P-g6, V-g1 a V-g5, D-g1 a D-g3; teste de achar a ajuda (A × B); registro do parceiro não confessional | — |
| **E17** | Não pausa | Medir o 3D (INP, quedas de quadro) e a Abertura ao sol em Android de entrada | — |

**Fase 0 (adultos do público real):** Aberturas dos Dias 1, 2 e 8; casa e uma Região (Renovar a Mente); pílula; volta para casa; na versão "jogo", "faltam N" e fases se F-M11; nenhuma Voz da fonte, nenhum 3D girável, nenhuma fonte judaica, nenhum avatar.

**Fase 2 (depois de P9):** fontes judaicas com `jewish` e §11 item 7 mudado; Alternativa B de d1, se o fundador quiser; Aberturas em todas as Trilhas e Dias; Abertura de fé para menor com FJ-08; Voz da fonte, se F-M18 e E-42; arrastar no Mapa; tipos de mundo como navegação; avatar (V-g5) e pontos (V-g4) só com dado do público real; WebGL só por ADR, não recomendado.

**Ordem a partir de hoje:** decisões de §8 pelo fundador (ou AM-27 em 22/12) e teste de papel da volta (E-49) → J0 → J6 base. Em paralelo: J7 (lints), J11 (schema e textos), F-10. Depois de FJ-20 e F-M6: J12. O caminho crítico continua sendo de pessoas: F-10, parceiro da fase 0, CRP de infância, e um adulto do público real usando uma Lição antes de 06/03/2027 (D-5).

---

## 13. Pendências novas (não são do fundador)

| # | Pendência | Responsável | Bloqueia |
|---|---|---|---|
| **E-40** | Textos das Aberturas dos Dias 1, 2 e 8, escritos do zero por pessoa, olhando a fonte; `context_note` assinada | Editor, EVG, LS | Fase 0 |
| **E-41** | Destino de Renovar a Mente em uma frase de capacidade (só se F-M11) | Editor, LS | J11 |
| **E-42** | d2 e Revisor evangélico confirmam ou recusam a Voz da fonte, por escrito | d2, EVG | I59 |
| **E-43** | d2 sobre a forma de nuvem do balão e o título "Mundos de ideias" | d2 | J12 |
| **E-44** | Novo símbolo de Perguntar | c | J11 |
| **E-45** | Listas `kabbalah` (livros) e `kabbalah-terms` | `jewish`, d1 | J11 (o lint roda com a lista de d1 até lá) |
| **E-46** | Lista de termos de prosperidade e culpa da Abertura | EVG | J11 |
| **E-47** | Limites de palavras da Abertura e da fala de chegada | LS, c | J11 |
| **E-48** | `AGENTS.md` §11 item 2: "Avatar personalizável" (deriva com a spec) | quem mantém `AGENTS.md` | J0 |
| **E-49** | Teste de papel da volta para casa e da Abertura do Dia 1 com um adulto do público real (g §7.4) | Fundador ou facilitador | RF-60 |
| **E-50** | Jurídico: distância de *O Pequeno Príncipe*; desenho de cédulas e moedas em `input_mode: money` | Jurídico | J12, PM-10 |
| **E-51** | Política de IA no ateliê antes de qualquer retrato ou arte do Mapa (FJ-16) | Fundador, ilustrador | J12 |
| **E-52** | m verifica PM-10, PM-11, PM-12 | m | §9 |
| **E-53** | o verifica esta proposta (testes nomeados, regra 17, compatibilidade dos packs de J3 com RF-59 CA5) | o | J6 |
| **E-54** | Fala de Pitágoras sobre "os caixas antigos" (protótipo `Licao`) | Revisor `history` | PM-10 |
| **E-55** | `tradition: crista` para fonte cristã pós-bíblica (d1 AB-01 a inclui; f não). Padrão: não existe no MVP | d2, EVG | — |
| **E-56** | Áudio que toca ao abrir: comportamento por navegador e TalkBack **[V]** | b, c | RF-10 CA2 |
| **E-57** | Lista `persons.yaml` (sábios judeus, figuras bíblicas) | d2, `jewish` | J7 |

---

## 14. Decisões [F] que só o fundador toma (ordem de m §9.1)

1. **F-M13 + F-M19:** guarda "uma entra, uma sai" e frase de ordem.
2. **F-M11:** opção A ou B (Padrão: nada novo na tela).
3. **F-M6 (+ F-M7, F-M8):** céu ou planeta único; 3D em CSS; andar por toque. Ler junto com **PM-11**.
4. **F-M1 + F-M2:** forma e frequência da Abertura.
5. **F-M10 + F-M18:** quem fala; Voz da fonte na forma estreita.
6. **F-M3 + F-M17 (+ F-M4):** Cabalá fora; acréscimo ao item 6; fontes judaicas depois de `jewish`.
7. **F-M12:** ponto de entrada da ajuda.
8. **F-M9:** roupa do viajante.
9. **F-M14:** parceiro não confessional como condição.
10. **F-10:** nomear Revisores evangélico e judeu.
11. **Ratificar em bloco** F-M5, F-M15, F-M16, F-M20 e os três acréscimos à constituição.
12. **PM-10, PM-11, PM-12:** depois de m (E-52); recomendação de n em §9.1 (PM-10 antes do céu 3D, se não couberem juntos).
13. **Assinar** as palavras de 08/12 em `decisoes-do-fundador.md`; **FJ-01** continua sem assinatura e segura todo código de menor.

Não são [F]: o nome "telas da moldura"; a Abertura substituta como mecanismo único; a recusa de `landmark` e `opening_ref`; `input_mode` como modo de entrada e não tipo novo; as regras 15 a 17. Se o fundador discordar, ele decide e eu reescrevo.

---

## 15. A voz do D2

Entram como **[D2]**: D2-A1 (Abertura de fé fora do Núcleo; glossário, §10 item 3), A2 (um botão; RF-59 CA1), A3 (nada sai; I49), A4 (encaixe honesto, `context_note`; RN-149), A5 e A6 (forma e rótulo; I50, RN-152), A7 (narrador; RF-59, Padrão de F-M10), A8 (sem complemento cristão; RN-152), A9 (sem prosperidade nem culpa; §2.4, E-46), A10 (sem fé em Dia de Guardião; I52), A11 (menor; I53), A12 (sem IA; I50, RN-154), A13 (equilíbrio de cânon; RN-149, checklist). D2-M1 a M8: I56, RF-60, RN-157, RN-142, RN-158, §2.4, F-M20. D2-B1 e B3 (06/12): base de I59.

**O que só d2 pode confirmar:** se "por narrador" (D2-B1) exclui o retrato que fala (E-42); a forma de nuvem do balão e o título "Mundos de ideias" (E-43); `tradition: crista` (E-55). **A tensão que d2 reconhece e não resolve** ("sermão antes da sopa") fica como H-A2 e P-g1, com `faith_openings_enabled` como saída de um só lugar, se P-g1 disparar para todos.

---

## 16. Registro da Revisão 3.2 (§18 nova do documento principal)

| Item | Onde foi tratado |
|---|---|
| Pedido 1 (Aberturas; Torá, Bíblia, Talmud, Cabalá) | §2.1, I49 a I53, RF-59, RN-148 a RN-154, §8 linhas 4 e 6, §11 item 7 |
| Pedido 2 (mundo de ideias, casa, viajante) | §2, I55, I56, RF-42, RF-60, RF-61, RN-155 a RN-158, RN-142 |
| Pedido 3 (judaico-cristão; se achar, melhorar, raciocinar) | RN-160 (tipos de mundo como metadado; F-M16) |
| Pedido 4 (botão vermelho; andar no planeta) | I10, RN-162, RF-61 (andar por toque) |
| Pedido 5 (céu 3D) | RF-42 variante A, RF-65, §8 linha 3 |
| Pedido 6 (roupa) | §8 linha 8, I57 reservado, §11 item 2 |
| Pedido 7 (sábio em balão) | RF-46, RF-61, RN-159 |
| Pedido 8 (pontos, fases, quanto falta) | I5, I58, RF-62, RN-161, §8 linha 2 |
| Pedido 9 (personagem bíblico) | I54, I59, RF-63, §8 linha 5, E-42 |
| Pedidos 10, 11, 12 | §9 (PM-10 a PM-12), RF-64 a RF-66, RN-163 a RN-165, §6.4 |
| m §1.3 itens 1 a 7 (inconsistências de f) | I50 e RN-154 (1); I49 e RN-159 (2); §8 F-M20 (3); I54 (4); §11 item 2 (5); RF-59 (6); I58 e glossário Formatura (7) |
| m §3.2 (órbita, cartão, abas) | RN-155, I55, RF-07 CA4 |
| m §3.4 (protótipo "Antes da lição") | RF-59 CA1 e CA3, RN-152 |
| m §3.6 (níveis) | §3.1 a §3.3; I55 partido; RN-155 |
| m §5.3 itens 1 a 10 | 1: I50, RN-154; 2: I49; 3: I54, RN-122, §11; 4: I55, RN-155, F-M20; 5: E-48; 6: I58; 7: RN-142, glossário; 8: RN-139, RN-158; 9: §2; 10: para c, fora desta especificação, com os achados de §9 |
| AM-01 a AM-28 | AM-01 a 06: RF-42, I55, RN-155, RF-60, RF-65; AM-07: I56; AM-08: RN-142; AM-09 a 13: I49 a I53, RN-154; AM-14 a 17: I6, I51, I54, RN-152; AM-18: I59; AM-19: RF-61, RN-159; AM-20: RF-10 CA2, RF-59 CA3; AM-21: I58; AM-22: §8; AM-23: §8, §11; AM-24: I10, RN-162; AM-25: RF-56; AM-26: RN-166; AM-27: §0 item 4; AM-28: RN-151 |
| f §10, entregáveis para n | §2, §3, §5, §6, §12 |
| g §10, recomendações | 1: RF-60, E-49; 2: I58; 3 e 4: §8; 5: RF-46, RN-159, RF-10 CA2; 6: RF-56; 7: J14; 8: §3; 9: RN-151; 11: §8 |
| d1 AB-01 a AB-09; CM-01 a CM-07 | I50, I51, RN-150 a RN-152 (AB); RN-155, RN-156, I55 (CM) |
| D2 | §15 |
| Achados novos de n | `opening_ref` e `landmark` recusados (§6.4); cores do Construtor na faixa da ajuda; Jardim separado no `Planeta`; pré-teste do Dia 1 sem `input_mode`; Missão em Trilha com menor no `Licao`; `setState` por quadro; Abertura substituta como mecanismo único; teste "sem dígito" de I5 com escopo |

**O que não mudou:** a missão; I1 a I4, I7 a I9, I11 a I42, I44 a I48 no sentido; o servidor e o contrato de sincronização; o XP congelado; a proteção do menor (FJ-01 continua segurando todo código de menor); o portão J14; D-1 a D-5.

---

## 17. Síntese

A Revisão 3.2 cabe sem servidor novo e sem dado novo: a Abertura é a primeira tela que a Lição já tinha, com fonte nomeada quando o texto diz de fato o que o Dia ensina, uma unidade de fé por Dia, nada gravado, e uma substituta honesta para quem não deve ou não quer recebê-la. O Mapa vira casa e Regiões, com a Árvore no centro e a volta para casa desenhada antes da ida; o viajante é a pessoa, com a lamparina acesa desde o primeiro dia. O que o fundador pediu e que depende dele (pontos e quanto falta, céu ou planeta, quem fala, roupa, ajuda) está escrito nas duas formas, com um padrão barato de reverter. Os três pedidos que chegaram depois do guru cabem nos invariantes na forma mais estreita: a Lição dinâmica é modo de entrada do mesmo Item, o 3D é pele do mesmo Mapa, e o construtor de mundos é um rascunho que passa pelas mesmas regras; nenhum deles entra no código antes de m. O caminho crítico continua o mesmo: Revisores, parceiro e um adulto do público real usando uma Lição antes de 06/03/2027.
