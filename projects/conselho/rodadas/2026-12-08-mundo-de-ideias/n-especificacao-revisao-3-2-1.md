# Parecer (n): Especificação, Revisão 3.2.1. Mundo de ideias, Aberturas, Encontros e faixas paralelas

> **Papel:** linguista da língua portuguesa e analista de sistemas (n), autor da especificação.
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`, etapa 7 (depois das decisões do fundador e da verificação de o).
> **Pergunta respondida:** como fica a proposta de Revisão 3.2 depois de (1) aplicar a errata de o (BM-1 a BM-4, IM-1 a IM-16, MM-1 a MM-15), (2) incorporar as oito decisões do fundador de 08/12/2026, por volta das 21:40, e (3) especificar com RF, RN e critérios testáveis os pedidos 10 a 13, que estavam [H].
> **Estado do documento:** **Revisão 3.2.1, para incorporar em J0.** Substitui a proposta `n-especificacao-revisao-3-2.md` onde as duas divergem. As variantes que o fundador recusou foram cortadas. O que esta revisão não menciona fica como está na proposta 3.2; o que a proposta 3.2 não menciona fica como está na Revisão 3.1.
> **Fontes lidas:**
> - Desta rodada, inteiros: `01-decisoes-do-fundador.md`; `00-pergunta-e-decisoes.md` (pedidos 1 a 13; decisão 2); `o-engenheiro-verificacao.md` (§0 a §6); minha proposta `n-especificacao-revisao-3-2.md`.
> - Desta rodada, por trechos: `m-guru-verificacao.md` (§4 inteiro, §9, §10); `d1-cabalista.md` (§4, §5, AB-01 a AB-09, CM-01 a CM-07); `t-sabio-tora-talmud.md` (§3, §4, tabela de textos); `g-filosofo-aplicabilidade.md` (P-g1 a P-g6, V-g4, V-g5, D-g1 a D-g3).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 3.1), por `grep -n` e trechos: glossário (Caderno de descobertas, Adulto do público real, Modo calmo), I10, I28, I35, I37, I38, I41, I43, I46, I48, RN-59, RN-113, RN-118, RN-120, RN-121, RN-138, §7.2, §8.5 regra 13, §10.1 (J0 a J14, D-1 a D-5, E17), §11 inteiro.
> - Protótipos em `outputs/artifacts/781fa934-.../project/`: `Planeta.dc.html` (versão das 21:31: elenco, ruas, casas, `greetLater`, `type`, laço de animação), `Licao.dc.html` (versão das 21:25), `canvas.json`. `Construtor.dc.html` pelo que li na proposta 3.2 e pelo que o (MM-7) conferiu.
> - **Não disponíveis:** o código (`apps/`, `packages/`), `content/days/`, `content/subjects.yaml`, `content/templates/`. O que depende deles leva **[V código]**.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese; **[V]** conferir; **[F]** só o fundador; **[D2]** nasce do teólogo cristão (d2). "Deve" = obrigatório e testado; "pode" = permitido; "não deve" = proibido.

---

## 0. Como ler

1. **Hierarquia.** (1) As oito decisões do fundador de 08/12 (ditas em conversa; **a assinar**). Valem como decisão para esta revisão, como as FJ de 06/12 valeram para a 3.1; o código que **contraria** uma regra anterior só entra depois da assinatura em `docs/foundation/decisoes-do-fundador.md` (§13, E-68). (2) A Revisão 3.1. (3) Esta revisão. (4) A proposta 3.2, onde esta não mexe. (5) m e o.
2. **Um limite que a decisão do fundador não move.** O Veto do Revisor judeu sobre conteúdo judaico (RN-54, F-13) e a assinatura por bloco (RN-59) continuam valendo. A decisão 2 autoriza sábios judeus e figuras bíblicas na forma estreita **com** a assinatura dos Revisores; ela não dispensa a assinatura nem tira o Veto.
3. **Numeração nova desta revisão.** Invariantes I60 e I61. RF-67 e RF-68. RN-167 a RN-176. Pendências E-58 a E-70. Pendência condicionada PC-01 (Cabalá). Hipóteses H-L3 e H-L4. Decisões do fundador citadas como **DF-1 a DF-8** (a ordem de `01-decisoes-do-fundador.md`). A numeração da proposta 3.2 (I49 a I59, RF-59 a RF-66, RN-148 a RN-166, E-40 a E-57) continua.
4. **Prazo.** D-g1 (22/12/2026) perde o objeto: a 3.2.1 sai antes. J0 incorpora esta revisão.

---

## 1. O que muda em relação à proposta 3.2 (resumo)

1. **Jornada (DF-1 = F-M11 opção A).** Destino escrito como capacidade na vida, fases com nome de lugar, Guardião no fim de cada fase e "faltam N paradas" dentro da Região. Sem pontos. I58, RF-62 e RN-161 deixam de ser condicionais; a variante B sai.
2. **Sábios que falam (DF-2 = F-M18 forma estreita, com rabinos).** A Voz da fonte vale para figuras bíblicas **e** sábios judeus, só com o próprio dito ou a passagem, recontada, com a fonte, com as assinaturas `biblical_evangelical` e `jewish`. I54 e I59 reescritos. Vale na Abertura de fé e nos **Encontros** do planeta (pedido 13). A objeção de t fica registrada e protegida pelo Veto do Revisor judeu (§3.2).
3. **Cabalá (DF-3).** Vira a pendência condicionada **PC-01**: só Perfil adulto, depois de F-10, da resposta escrita do Revisor judeu e da mudança assinada do item 6 da constituição e de I6. Nunca para menor (I51 intacto). Nada entra no código agora.
4. **Mapa (DF-4 = F-M6 em camadas).** Base plana e lista primeiro (J6). O **planeta 3D** (pedidos 11 e 13) é uma **camada** desligável sobre a base, medida em Android de entrada. A variante A (céu em órbita) sai.
5. **Ajuda (DF-5 = F-M12 A).** Pílula branca com a palavra "Ajuda", 48 px, mesmo lugar em toda tela, sem animação. As variantes B e C saem.
6. **Roupa (DF-6 = F-M9 fora).** Depois de P9. I57 continua reservado.
7. **Escopo (DF-7 = tudo junto).** A guarda "uma entra, uma sai" (RN-166) sai. Entra a regra das **faixas paralelas** (RN-166 reescrita, §10): planeta 3D, Encontros, Lição dinâmica e construtor correm em paralelo à faixa crítica, atrás de flag, com corte datado, sem tirar pessoa, revisão ou data da fase 0. D-5 e D-2 continuam valendo sem mudança.
8. **Parceiros (DF-8 = os dois).** Um grupo não confessional e um de igreja de periferia. `FAITH_OPENINGS=on` no `fase0` (depois de F-10 evangélico). A comparação entre grupos entra no pré-registro de J14.
9. **Errata de o aplicada.** Os quatro bloqueantes corrigidos; os dezesseis importantes tratados (catorze corrigidos, um aceito com escolha de n, um aceito com pergunta a d2); os quinze menores tratados (§2).
10. **Pedidos 10 a 13 especificados** (RF-64 a RF-68, RN-163 a RN-176). Saem do estado [H] como requisito; as hipóteses que eles carregam continuam [H] no pré-registro (g). m ainda verifica antes do **merge no artefato `fase0`** (E-52 ampliada), não antes do desenvolvimento.

---

## 2. Decisões do fundador incorporadas

| DF | Código | Escolha | O que entra | O que sai |
|---|---|---|---|---|
| **DF-1** | F-M11 | A: destino, fases, Guardião, "faltam N", sem pontos | I5 (variante A vira texto), I58, RF-62 (sem CA4), RN-161, `world.destination` (E-41 bloqueia J11) | Variante B; RF-62 CA4; ADR de I48. "Pontos" continuam em §11 item 38 |
| **DF-2** | F-M18 (+ F-M4 em parte) | Sim, forma estreita, com rabinos do Talmud e personagens bíblicos; só o próprio dito ou a passagem, recontada, com a fonte; nunca fala inventada; assinatura dos Revisores judeu e evangélico | I54 e I59 reescritos; RF-63 ativo sob condição; RF-67 (Encontros); RN-152 deixa de recusar `judaica` em `draft`; §11 item 7 muda (§11 desta revisão) | "Sábios judeus, nunca" (m §4.3 item 10); o padrão "`source_voice` recusado pelo schema" |
| **DF-3** | F-M3 + F-M17 | Cabalá só para adulto, depois (Alternativa B de d1) | PC-01 (§9): texto da exceção, pré-condições, testes | Nada no código; I6 e I51 ficam como na proposta 3.2 |
| **DF-4** | F-M6 (+ F-M7, F-M8) | Em camadas: plano primeiro, planeta 3D desligável, medido em Android fraco | RF-42 reescrito (base + camada), RF-65 (camada planeta), RN-164, RN-170 (cenário), I61 | Variante A (céu em órbita), verbete "céu" |
| **DF-5** | F-M12 | Pílula branca "Ajuda" | RN-162 = variante A; teste de achar só com A | Variantes B e C de RN-162 |
| **DF-6** | F-M9 | Depois de P9 | Nada; §11 item 2 sem mudança | — |
| **DF-7** | F-M13 | Tudo junto | RN-166 reescrita (faixas paralelas), §10 | Guarda "uma entra, uma sai" |
| **DF-8** | F-M14 | Os dois grupos | RN-151 (valor do `fase0`), J14 (comparação no pré-registro) | Padrão "`false` sem parceiro não confessional" |

**O que não foi decidido e continua com o Padrão da proposta 3.2:** F-M1 + F-M2 (forma e frequência da Abertura: primeira tela, um botão; fonte religiosa só com encaixe honesto); F-M10 (Guia na chegada e em Abertura sem fé); F-M19 (frase de ordem; sem a guarda, ela vira só critério de PR, Nível 1); F-M5, F-M15, F-M16, F-M20 (ratificar em bloco; F-M20 agora com o título "Mapa", MM-4); F-10; FJ-01; E-27.

---

## 3. Errata de o: estado de cada item

### 3.1 Bloqueantes

| # | Estado | Onde |
|---|---|---|
| **BM-1** Toque na Região, "Parada sugerida" fora da Trilha ativa, posição do viajante | **Corrigido** como o propôs | RF-61 reescrito (§5.3); RN-158 com a frase do viajante (MM-1) |
| **BM-2** Três definições de `frame_off` | **Corrigido**: tabela única | RF-56 reescrito (§5.2); RN-159; RF-60; RF-42 CA12 |
| **BM-3** Abertura sem id, domínios nem hash | **Corrigido**: `opening` e `opening.fallback` são blocos de RN-59 | RN-148 e RN-151 reescritos (§6.1); §8.6 regra nova (RN-171) |
| **BM-4** Padrão recusa `world`, mas `kind` e `arrival` são decididos | **Corrigido**: schema `world` com `kind`, `arrival` e `destination` decidido; o construtor é outra coisa | RN-165 reescrita (§6.3); §7.3 |

### 3.2 Importantes

| # | Estado | Onde |
|---|---|---|
| IM-1 Campo atual de "para que serve" | **Corrigido**, com nome a conferir **[V código]** (E-64) | RN-148 item "Migração"; RF-59 CA5 |
| IM-2 Abertura marca a Parada "em andamento" | **Corrigido**: `lesson_resume` e `day_started` só depois de "Começar a lição" | RN-173 |
| IM-3 Áudio ao abrir | **Corrigido** nas condições; **aceito com pergunta a d2** no padrão da Abertura de fé (desligado) **[D2]** | RN-174; E-63 |
| IM-4 `faith_openings_enabled` | **Corrigido**: `FAITH_OPENINGS` no build; texto de fé fora do pack com `off`; frase sobre F-05 | RN-151 |
| IM-5 Abertura de fé sem EVG no `family` | **Corrigido**: a regra vale em todo artefato | RN-151 |
| IM-6 Abertura de fé em Trilha com Faixa de menor | **Corrigido**: recusada enquanto `child_faith_enabled` for falso; domínio `child_faith` depois | I53 reescrito; RN-151 |
| IM-7 Unidade de fé e remissão do Dia 1 | **Corrigido**: regra de contenção; Abraão mantém Rm 12:1-2; remissão autossuficiente | I50; RN-154 |
| IM-8 Região visível e Região "Sugerida" | **Corrigido** | I55; RF-42 CA10 e CA13 |
| IM-9 Arquivos pedidos por toque | **Corrigido**: regra nova de §8.6 | RN-171 |
| IM-10 RF-46 CA4 impossível | **Corrigido**: teste de renderização | RF-46 CA4 |
| IM-11 Lints que recusam texto legítimo | **Corrigido** | RN-172 |
| IM-12 Golpe sem proteção | **Corrigido** | RN-149 item novo |
| IM-13 Áudio obrigatório no schema | **Corrigido**: `audio?`, exigido só para publicar no `fase0` | RN-148 |
| IM-14 Cartão "Agora, fora da tela" duas vezes | **Corrigido**: só na tela de volta | RF-54, RF-60 |
| IM-15 "Faltam N" aumenta com Dia publicado | **Corrigido**: definição por catálogo | I58; RF-62 CA1 |
| IM-16 O que "Ler o contexto" mostra | **Aceito com escolha de n (opção 2, simplificada)**: o botão "Ler o contexto" sai; "Ler na sua Bíblia" (ou "Onde ler", na fonte judaica) mostra a referência ampliada, sem texto novo; `context_note` nunca no DOM | RF-59; RN-148 (`reference.context_range`) |

### 3.3 Menores

| # | Estado |
|---|---|
| MM-1 | Corrigido: a frase do viajante vai para RN-158 |
| MM-2 | Corrigido: RN-150 usa `opening.reference.book` |
| MM-3 | Corrigido: `audio.position` = `n` em `/audio/{content_hash}/{n}.{ext}` (§8.6 item 6) |
| MM-4 | Corrigido: Padrão de F-M20 = título "Mapa" |
| MM-5 | Corrigido: Dia de pausa (`kind: rest`) não tem Abertura |
| MM-6 | Corrigido: RN-88 e RN-94 alinhadas no mesmo PR, com fixture |
| MM-7 | Corrigido: retiro os achados desatualizados (§12) e acrescento `#8a5a00` |
| MM-8 | Corrigido: RNF-18 item novo, fonte da própria origem |
| MM-9 | Corrigido: contraste de componente ≥ 3:1 na pílula |
| MM-10 | Corrigido: a Abertura renderiza o texto sem esperar o chunk da Moldura |
| MM-11 | Corrigido: "Quem é este guia?" antes do primeiro balão; "já visto" em `prefs` |
| MM-12 | Corrigido: "mesma sessão" = memória da página |
| MM-13 | Corrigido: botão "Conferir" em RF-64 |
| MM-14 | Corrigido: teste de "Ler na sua Bíblia" sem `href` |
| MM-15 | Corrigido: E-48 mantida; cabeçalho de fontes ajustado |

---

## 4. Glossário (deltas sobre a proposta 3.2)

### 4.1 Verbetes novos

| Termo | Definição |
|---|---|
| **camada do planeta** (`planet_layer`) | Desenho do Mapa em esfera 3D, feito com CSS e SVG, **sobre** a base plana de RF-42: a casa e um marco por Região na superfície, o cenário e as figuras dos Encontros. É Moldura. Desliga-se pela pessoa ("Mapa simples", em "Eu > Preferências"), pelo Modo calmo, por `prefers-reduced-motion`, por `frame_off` e pela flag de build `PLANET_LAYER`. Desligada, o Mapa é a base plana, sem perda de informação (I61). |
| **cenário** | Ruas, construções, árvores e postes desenhados na camada do planeta. Não é tocável, não tem rótulo, não representa Região nem pessoa e não muda com o progresso (RN-170). As construções do cenário **não** se chamam "casa" em lugar nenhum: "casa" é só o centro do Mapa. |
| **Encontro** (`encounter`) | Figura parada no planeta que, quando o viajante para perto dela, diz uma frase curta num balão já aberto, com "Para levar" (uma ação fora da tela) e "Levar comigo" (RF-67). Há três tipos: **Encontro de filósofo** (`filosofia`), **Encontro bíblico** (`biblia`) e **Encontro da tradição judaica** (`judaica`). Os dois últimos são **Encontros de fé** e seguem a Voz da fonte (I59). Encontro não é Parada, não é Lição, não é condição de nada. |
| **figura** | O desenho de quem fala num Encontro ou na Voz da fonte. Arquivo em `content/figures/<id>.yaml` (RN-168). Uma pessoa, uma figura: a mesma pessoa não aparece duas vezes no planeta. |
| **dito** | A frase de um Encontro (`saying`): na Voz da fonte, o próprio dito do sábio ou a passagem, recontada, com fonte; no Encontro de filósofo, frase da obra com referência (`source`) ou, só para Guia que a permite, fala imaginada rotulada (RN-120). |
| **Frases guardadas** | Lista, só no aparelho e só do Perfil, dos ditos que a pessoa guardou com "Levar comigo". Fica em "Eu", sem contagem. Não é o Caderno de descobertas (que é derivado e sem store) nem o caderno do Espaço pessoal. Store `kept_sayings` (RF-68). |
| **Para levar** (`saying.take`) | Uma frase de ação fora da tela, ligada ao dito ("na próxima conversa, ouça até o fim antes de responder"). Não se marca, não se confere. |
| **fala automática** | O balão do Encontro abre sozinho, com o texto inteiro, quando o viajante para perto da figura (RN-169). Só o texto abre sozinho; o áudio nunca. |
| **faixa crítica** | O conjunto de etapas e pessoas sem o qual a fase 0 não acontece antes de 06/03/2027 (D-5): J0, J3, J6 base, J7, J11 (Aberturas e regras), J13, J14, E17, F-10, parceiros (§10). |
| **faixa paralela** | Trabalho autorizado por DF-7 que corre ao lado da faixa crítica, atrás de flag, com corte datado: P1 planeta 3D, P2 Encontros, P3 Lição dinâmica, P4 construtor (§10). |
| **corte da fase 0** | **25/01/2027** **[H]**: data depois da qual nada de faixa paralela entra no artefato `fase0` (RN-166). |
| **modo de entrada** (`input_mode`) | Agora decidido (RF-64): `keypad`, `number_line` ou `money`, num Item `numeric`, com "Conferir". |
| **construtor de mundos** | Agora decidido (RF-66): o comando `pnpm content:new-path` e, se a equipe quiser, a página visual fora do repositório. Nenhum dos dois publica nada. |

### 4.2 Verbetes alterados

| Termo | Texto novo (só o que muda) |
|---|---|
| **Mapa** | "A casa (a Árvore e o Jardim) e uma Região por Trilha visível, desenhadas em plano (base); com a camada do planeta ligada, a mesma coisa sobre uma esfera, com cenário e Encontros. Projeção pura (I38)." Sai a referência às variantes A e B. |
| **planeta** | "Desenho em esfera da camada do planeta. É o Mapa inteiro, nunca o interior de uma Região. Na interface, 'planeta'; nunca 'esfera' (CM-05)." |
| **céu** | **Retirado** como termo. O fundo da camada do planeta pode ser céu de dia ou de noite (arte); "céu" não é nome de vista, de tela nem de código (`sky` sai). |
| **Voz da fonte** | "Figura (retrato estático) do **autor humano** de uma passagem bíblica **ou do sábio judeu** a quem a tradição atribui um dito, que diz, num quadro sóbrio (não nuvem), só o Texto recontado ou a tradução assinada do próprio dito, com referência e rótulo. Aparece na Abertura de fé e nos Encontros de fé (I59)." |
| **Formatura** | O texto condicional da proposta 3.2 passa a valer sem condição (DF-1). |
| **Trecho** | "Na interface, 'fase', com nome de lugar" passa a valer sem condição (DF-1). |
| **destino** | Sem a marca "condicional" (DF-1). |
| **Abertura mínima** | "Ponte, com gancho se houver" (IM-1). |
| **Guia** | Acrescentar: "Pitágoras e Sócrates podem ser também figuras de Encontro de filósofo, com as mesmas regras de fala (RN-120)." |
| **Moldura** | Acrescentar: camada do planeta, cenário, Encontros (posição, figura e fala automática). **Não** são Moldura: o texto do dito de fé (conteúdo da Camada de fé), a Abertura, o destino escrito. |

### 4.3 Colisões resolvidas

- **"sábio"** (fala do fundador) continua fora do glossário. No documento: **figura** (o desenho), **Encontro** (o lugar e a fala), **Voz da fonte** (a forma de fé). Na interface, o rótulo de tipo é gerado: "Filósofo", "Na Bíblia", "Sábio da tradição judaica" (nunca "Sábio do Talmud" para dito da Mishná, RN-152).
- **"casa"** × construções do cenário: "casa" é só o centro do Mapa.
- **"Caderno"** × Frases guardadas: o protótipo põe "Caderno (n)" na barra; no app, "Frases guardadas" fica em "Eu", sem número (I41).

### 4.4 Termos proibidos (acréscimos)

| Escopo | Termos |
|---|---|
| Rótulos de Encontro | "Sábio do Talmud" para dito da Mishná; "profeta diz" sem a referência; "mensagem para você", "palavra do dia", "Deus te diz" |
| Ditos de fé | Os de §2.4 linha 2 da proposta 3.2, com o escopo de RN-172 |

---

## 5. Invariantes e requisitos funcionais

### 5.1 Invariantes (novos, reescritos e ativados)

| Código | Texto | Nível e teste |
|---|---|---|
| **I5** (DF-1) | "Nenhum número na Árvore. No Mapa, nenhum número na casa, na vista de longe nem na camada do planeta; dentro de uma Região, só a contagem de Paradas que faltam (I58), nunca porcentagem, 'X de Y', tempo ou dias." | 0. J6: o teste "sem dígito" vale para a casa, a Árvore, a base plana e a camada do planeta; dentro da Região, o único dígito permitido está em `data-remaining` |
| **I50** (IM-7) | Acrescentar: "**Contenção:** a `reference` da Abertura de fé tem o mesmo livro e um intervalo contido num intervalo de `references` do Bloco de fé do mesmo Dia (Rm 12:1-2 ⊂ Rm 12:1-8: aceita; Rm 12:1-2 contra Rm 13:1: recusa)." | 0. J11: fixture por caso (igual, contido, sobreposto, outro livro) |
| **I53** (IM-6) | "Enquanto `child_faith_enabled` for falso, nenhuma Abertura de fé existe em Dia de Trilha cujo `audience` contém Faixa de menor (extensão literal de I37); o adulto dessa Trilha vê a Abertura sem fé. Quando FJ-05 e FJ-08 abrirem: Abertura de fé em Trilha com menor exige `fallback` assinado por `plain_language` e `mental_health` com `child_specialist`, e a aprovação do domínio `child_faith` (educador cristão de crianças); RN-151 ganha o passo 3(c). Em nenhum caso o `fallback` é texto religioso com a fonte apagada (Nível 1)." | 0 no schema; 1 na origem. J11: fixture `biblia` em Trilha com `child_10_12` falha com `child_faith_enabled: false` |
| **I54** (DF-2) | "Nenhum sábio judeu nem figura bíblica é Guia, avatar, mascote, Protagonista, personagem de Região ou autor de fala `imagined`. Jesus, Deus e anjos nunca têm rosto, voz nem balão. Sábio judeu ou figura bíblica **só** aparece como Voz da fonte (I59), na Abertura de fé ou num Encontro de fé, dizendo só o próprio dito ou a passagem, recontada, com fonte. O Revisor judeu pode vetar a figura de um sábio, ou de todos; com Veto, o dito aparece no quadro com o nome de quem disse e **sem** figura (a forma de t). O mesmo vale para figura da Bíblia hebraica." | 0 no schema e no lint (RN-168, RN-172a); 1 na arte. J7: fixture de `guide_lines` com `guide: hillel` falha; fixture de dito `judaica` com `speech_kind: imagined` falha; fixture com Veto registrado em `content/figures/hillel.yaml` renderiza sem retrato |
| **I58** (DF-1, IM-15) | Texto da proposta 3.2, sem a condição, com a definição: "`remainingStops` conta as Paradas **no manifesto deste artefato** ainda não feitas; o Dia de pausa conta; Parada 'Em breve' não conta. Propriedade: **para o mesmo catálogo**, a contagem nunca aumenta com fatos novos. Publicar Dia novo pode aumentar o número; o texto nunca diz 'voltou'." | 0. J6: propriedade com catálogo fixo; fixture de manifesto com um Dia a mais |
| **I59** (DF-2) | Reescrito em §5.4 | 0 no schema e no lint; 1 na arte |
| **I60 · Encontro é porta, não isca** (novo) | Parar perto de uma figura, ler, ouvir, fechar, tocar em "Para levar" ou andar entre figuras não gera requisição, evento, registro local, Item, XP, fato da Árvore nem do Mapa. A única escrita é "Levar comigo", que grava um registro em `kept_sayings`, só no aparelho, nunca enviado, nunca lido por `projectTree`, `projectMap`, `recommendPaths`, `suggestNextDay` ou pela visão do Responsável. Nenhum Encontro dá ou anuncia prêmio, conta Encontros, mostra "X de Y", "você ainda não ouviu", silhueta de figura não encontrada, nem depende de data, de dia seguido ou de ausência (I41, I46). | 0. J7b: E2E de rede (parar perto de três figuras, ouvir, fechar); IndexedDB idêntico salvo `kept_sayings`; propriedade: `projectTree` e `projectMap` iguais com e sem `kept_sayings` |
| **I61 · Camada desligável e sem conteúdo exclusivo** (novo) | A camada do planeta é Moldura: com ela desligada, o Mapa mostra a mesma casa, as mesmas Regiões, os mesmos estados e a mesma "Sugerida" (base plana ou lista). Nenhuma Lição, Parada, Missão, Tesouro, Descoberta ou Abertura depende da camada. O cenário não cresce, não muda e não ganha construção com o progresso; com 0 e com N Paradas feitas, o DOM do cenário é o mesmo. A camada não cobre a pílula de ajuda (I10). | 0. J12a: DOM do cenário igual com 0 e N fatos; teste de equivalência base × camada (mesmo conjunto de Regiões, mesma "Sugerida"); `elementFromPoint` da ajuda durante o giro |

### 5.2 RF alterados

**RF-42 · Mapa (reescrito, DF-4) · F**
**Base (J6).** Como a base da proposta 3.2, com:
- CA10 (IM-8): uma Região aparece se a Trilha é visível pela RN-110 **e** tem pelo menos um Dia no manifesto **deste artefato**. "Em breve" vale para Parada (RF-09, §8.11), nunca para Região. Fixtures: Trilha sem Dia no manifesto não desenha; artefato `family` com tudo `draft` desenha.
- CA11: a vista de longe de uma Região tem o mesmo DOM com 0 e com N Paradas feitas, salvo a marca "Sugerida".
- CA12 (BM-2): com Modo calmo, `prefers-reduced-motion` ou preferência "Mapa simples", a base plana; com `frame_off`, a lista (tabela de RF-56).
- CA13 (IM-8, novo): leva a marca "Sugerida" uma só Região: a da Trilha ativa, que contém a Parada `suggested` (RN-114). Teste em J6.
- CA14 (novo): o Mapa abre com a vista na casa e o viajante nela (RN-158).

**Camada do planeta (J12a, faixa P1).** Ver RF-65. A variante A (céu em órbita) sai do documento.

**RF-46 · Guias e falas (alterado)**
- CA4 (IM-10): na tela de uma Abertura `biblia` ou `judaica`, e no quadro de um Encontro de fé aberto, nenhum nó com `data-guide`. Teste de renderização em J7. A proibição de **import** fica só na regra 15 (§8.1).
- CA5 (MM-11, novo): na primeira aparição de um Guia, seja numa Lição, na fala de chegada ou num Encontro de filósofo, "Quem é este guia?" aparece antes do primeiro balão. O "já visto" fica em `prefs.guides_seen` (só no aparelho). Teste em J7.

**RF-54 · Fim natural (alterado, IM-14)**
O Fim natural mostra título, Competências, Folhas, Descoberta e Tesouro e um botão, "Voltar para casa". **O cartão da Missão ou do Convite sai do Fim natural** e fica só na tela de volta (RF-60). Para Perfil de menor, "Por hoje acabou. Vá brincar." passa para a tela de volta.
- CA4: o Fim natural não mostra botão para outra Parada.
- CA5 (novo): o Fim natural não contém o cartão "Agora, fora da tela". Teste em J6 (substitui o teste da 3.1 que conferia o cartão no Fim natural).

**RF-56 · Moldura desligável (reescrito, BM-2)**
Tabela única. Vale para `frame_off` (artefatos `family` e `fase0`, braço "jornada sóbria"). Cada linha tem um teste de DOM em J6 e vai, igual, ao pré-registro de J14.

| Elemento | Moldura ligada (braço "jogo") | `frame_off` (braço "jornada sóbria") |
|---|---|---|
| Aba Mapa | Base plana; camada do planeta se `PLANET_LAYER` e as preferências permitirem | **Lista acessível**, com a casa primeiro (como na 3.1) |
| Fala de chegada do Guia | Balão já aberto (RF-61) | Não aparece |
| Falas do conteúdo do Dia (`guide_lines`) | Com Guia | **As mesmas**, sem retrato (RF-56 CA1 da 3.1 passa a dizer "as falas **do conteúdo do Dia**") |
| Abertura com `voice: guide` | Guia diz | O mesmo texto, por narrador |
| Abertura de fé, Voz da fonte na Abertura | Iguais | Iguais (são conteúdo) |
| Tela de volta (RF-60) | Casa no Mapa, viajante chegando, cartão "Agora, fora da tela" | O cartão sobre a lista, sem viajante |
| Destino escrito | Na Região | Na lista, sob o nome da Trilha |
| "Faltam N" e fases desenhadas | Dentro da Região | Não aparecem |
| Camada do planeta, cenário, Encontros | Se a flag e as preferências permitirem | Não aparecem |
| Lição dinâmica (`input_mode`) | Igual | Igual (é conteúdo do Item) |

**RF-59 · Abertura (alterado)**
- A primeira tela mostra: gancho (se houver); se de fé, o cabeçalho de fonte gerado, a linha de contexto e o recontado, e **um** botão secundário: "Ler na sua Bíblia" (`biblia`) ou "Onde ler" (`judaica`), que mostra só a referência ampliada (`reference.context_range`, por exemplo "Romanos 12:1-8"), em letra grande, sem texto novo e sem link para outra origem (IM-16, MM-14); a ponte; "Ouvir"; e "Começar a lição". O botão "Ler o contexto" da proposta 3.2 sai.
- CA5 (IM-1): Dia sem `opening` mostra a Abertura mínima gerada no build a partir do campo atual de "para que serve" (RN-148, Migração); Dia sem os dois vai direto à Microlição. Teste: o pack de J3 do Dia 1 mostra a mesma frase de hoje na primeira tela.
- CA8 (MM-10, novo): o texto da Abertura renderiza sem esperar o chunk de JS da Moldura; o retrato do Guia (`voice: guide`) ou da Voz da fonte aparece depois, se estiver no aparelho (RN-171). Teste: com o chunk da Moldura bloqueado na rede de teste, o texto aparece.
- CA9 (MM-14, novo): "Ler na sua Bíblia" e "Onde ler" não têm `href` e não abrem outra origem. Teste de componente.
- CA10 (IM-16, novo): `context_note` nunca está no DOM. Teste de componente.
- CA11 (MM-5, novo): Dia com `kind: rest` não tem Abertura.

**RF-60 · Volta para casa (alterado)**
O cartão "Agora, fora da tela" fica **só** aqui (IM-14). Com `frame_off`, sobre a lista (RF-56). O resto como na proposta 3.2. Teste de papel E-49 antes de J6.

### 5.3 RF-61 · Região por dentro (reescrito, BM-1)

Entrar numa Região mostra o cartão da Região (símbolo, nome, cor, destino escrito, "faltam N paradas para o fim deste caminho"; a fala de chegada do Guia, se houver, com a Moldura ligada), o caminho em plano com os Trechos (fases, com nome de lugar) e as Paradas, o caminho iluminado até as Paradas feitas, o Guardião e o Tesouro anunciado.

**Toque e ação.**
1. **Tocar no nome de uma Parada** leva o viajante até ela e mostra o cartão da Parada com **"Entrar"**. "Entrar" torna a Trilha da Região a Trilha ativa (RF-58) e abre o Dia. A frase da 3.1 "tocar numa Parada torna a Trilha ativa e abre o Dia" sai.
2. **Setas** levam o viajante à Parada anterior ou seguinte, sem abrir nada.
3. **"Continuar: {Parada}"** aparece no cartão da Região quando o viajante não está numa Parada. Na Região da Trilha ativa, a Parada é a `suggested` de `projectMap`. Nas outras Regiões, é a Parada que `suggestNextDay` daria se aquela Trilha fosse a ativa, calculada sem gravar nada. Tocar leva direto ao Dia e troca a Trilha ativa. A marca "Sugerida" do Mapa continua única (RF-42 CA13).
4. **Posição do viajante:** só em memória da tela. Ao abrir o Mapa ou recarregar, o viajante está na casa. "Perto" quer dizer "na Parada".

**Fala de chegada:** balão já aberto, nome do Guia, rótulo "fala imaginada" (ou "frase da obra", com a referência, se `source`), "Ouvir", fechar. Não reaparece na mesma **memória da página** (MM-12).

- CA1: da casa ao Dia, no máximo dois toques, pela Região ativa e por uma não ativa (Região → "Continuar"). Teste em J6.
- CA2: andar com toque e setas deixa o IndexedDB idêntico. Teste em J6.
- CA3: a Trilha ativa só muda em "Entrar" ou "Continuar". Teste em J6.
- CA4: rótulos em pé, ≥ 14 px.
- CA5: a fala de chegada passa no lint de RN-121, de §2.4 e de RN-172 e termina em "?" ou em convite (o "?" é lint; o convite é Nível 1).
- CA6: com `frame_off`, sem balão (RF-56).

### 5.4 Voz da fonte (DF-2)

**I59 · Voz da fonte (reescrito; ativo quando cada condição de item 9 estiver cumprida) · Nível 0 no schema e no lint; 1 na arte**
1. **Quem.** (a) O **autor humano** a quem o próprio texto bíblico atribui as palavras: Paulo nas cartas com o nome dele; Tiago em Tiago; Salomão só nos trechos de Provérbios que o texto lhe atribui (Pv 1:1, 10:1, 25:1; não Pv 22:17 a 24:34, nem 30, nem 31) **[V hb]**; a pessoa que fala no próprio texto (Rute em Rt 1:16). (b) O **sábio judeu** a quem a Mishná ou o Talmud atribuem o dito (Hillel em Avot 1:14; Rabi Tarfon em Avot 2:16; Hillel em Shabat 31a). Nunca Jesus, Deus, anjos; nunca texto em que Deus fala em primeira pessoa; nunca o profeta no "assim diz o SENHOR"; nunca o narrador bíblico atribuído a personagem. A lista de quem pode dizer cada livro ou tratado fica em `content/figures/<id>.yaml` (`may_speak`).
2. **O quê.** Só o Texto recontado assinado (RN-53) ou, na fonte judaica, a tradução própria assinada com "(tradução livre)" e "(trecho)" quando cortada (AB-09). `speech_kind: source`; referência visível; rótulo "texto recontado" ou "tradução livre". Nenhuma fala `imagined`, reação, saudação ou frase de ligação ("Oi, eu sou Paulo"). Na Bíblia, "Ler na sua Bíblia" na mesma tela; na fonte judaica, "Onde ler".
3. **Onde.** Na Abertura de fé (RF-63) e no Encontro de fé (RF-67). Nunca no cartão de Região, em Hoje, no Caderno de descobertas, no Guardião, em notificação, na ajuda, em "Eu".
4. **Sem mascote.** Nenhuma Região tem "sua" figura de fé; uma figura de fé não fica a menos de 15° de arco de um marco de Região no planeta **[H no número]** e nenhum texto a liga a uma Trilha; a mesma figura não diz a Abertura de dois Dias seguidos da mesma Trilha **[H]**; sem nome de Guia, "Quem é este guia?", pose, expressão que reage, animação de fala, letra a letra.
5. **Sem Guia na mesma tela** (I43). Quadro sóbrio, sobre cartão sólido, **não** nuvem.
6. **Arte.** Retrato estático por pessoa com licença escrita, sem IA (FJ-16, E-51); traços do antigo Oriente Médio, nunca europeizados; sem coroa, ouro, púrpura real ou sinal de riqueza. **Vestuário ritual judaico** (talit, tefilin) **não** é desenhado sem aprovação escrita `jewish`; o padrão é roupa comum da época, sem objeto ritual **[V `jewish`]**. Revisão: `biblical_evangelical`, c, h; e `jewish` sob Veto para figura da Bíblia hebraica e para todo sábio judeu.
7. **Voz.** Áudio humano, leitura sóbria. Sem gravação, sem "Ouvir" (a voz local não lê texto de fé de figura).
8. **Quem não vê.** Perfil de menor enquanto `child_faith_enabled` for falso. Depois, só com as duas chaves de RN-130 e aprovação `child_faith`.
9. **Condições para ativar** (cada uma libera o que lhe toca): (a) **figuras do Novo Testamento**: F-10 evangélico nomeado, confirmação escrita de d2 e do Revisor evangélico (E-42), arte aprovada (E-51); (b) **figuras da Bíblia hebraica**: (a) mais F-10 judeu nomeado e assinando; (c) **sábios judeus**: F-10 judeu nomeado, a resposta escrita dele sobre apresentar sábios como figura a não judeus num app cristão (E-59), §11 item 7 mudado (§11), assinatura `jewish` por dito e por figura. Até cada condição, o schema recusa `voice: source_voice` (Abertura) e `kind: biblia | judaica` (Encontro) para as figuras afetadas.
10. **Objeção de t, registrada.** t pediu que nenhum sábio judeu virasse personagem (t §3). O fundador decidiu de outro modo (DF-2). A especificação protege o que t protegia por três travas: só o próprio dito, nunca fala inventada (item 2); figura nunca é Guia nem personagem de jogo (I54); Veto do Revisor judeu por figura, com a forma de t como saída (I54).

Testes em J7 e J7b: fixture por item 1 (Deus em primeira pessoa recusado; Salomão em Pv 30 recusado), item 2 (`imagined` recusado), item 4 (figura de fé perto de marco recusada pelo layout), item 9 (cada condição), I54 (Veto sem retrato).

**RF-63 · Voz da fonte na Abertura (ativo sob I59)**
Como na proposta 3.2, com: CA1 (sem `data-guide`); CA2 (figura não repete em Dias seguidos); CA3 (menor: `fallback`, sem retrato); CA4 (novo): sem o arquivo de retrato no aparelho, o quadro aparece sem retrato (RN-171).

---

## 6. Regras de negócio

### 6.1 Aberturas (alteradas)

**RN-148 · Schema da Abertura (reescrito, BM-3, IM-1, IM-13, MM-3)**

```ts
interface OpeningBlock {               // bloco de RN-59
  id: string;                          // "{path}:{day}:opening"
  review_domains: ReviewDomain[];      // mínimos abaixo
  block_hash: string;                  // calculado pelo content:build
  tradition: "biblia" | "judaica" | "evolum" | "ciencia" | "filosofia";
  hook?: string;                       // ≤ 20 palavras [H]
  reference?: SourceRef;               // obrigatório em biblia | judaica
  context_line?: string;               // idem; na tela; ≤ 20 palavras
  context_note?: string;               // idem; nunca no DOM
  retelling?: string;                  // idem; ≤ 35 palavras
  bridge: string;                      // ≤ 25 palavras
  voice: "narrator" | "guide" | "source_voice";
  figure?: string;                     // id de content/figures; só com source_voice
  audio?: { position: number };        // n de /audio/{content_hash}/{n}.{ext} (§8.6 item 6)
  fallback?: FallbackBlock;            // id "{path}:{day}:opening-fallback"; mesmo formato, sem fé
}
```

- `SourceRef` ganha `context_range?` (intervalo ampliado mostrado por "Ler na sua Bíblia" ou "Onde ler").
- **Domínios mínimos.** Abertura de fé `biblia`: `{biblical_evangelical, plain_language}`. `judaica`: `{jewish, plain_language}`. Sem fé: `{plain_language}`. Dia com `topics` `golpe`: mais `mental_health` (IM-12). Substituta em Trilha com Faixa de menor: `{plain_language, mental_health}`, com `child_specialist`.
- **Assinatura:** pelo mecanismo de RN-59 (aprovação por domínio e por bloco, `block_hash`, `content/approvals/`). O campo `reviews` da proposta 3.2 sai.
- **Áudio (IM-13):** opcional no schema; o `content:build` do artefato `fase0` falha se uma Abertura publicada não tem `audio`; em `draft`, só aviso.
- **Migração (IM-1):** o campo que hoje guarda a frase de RF-10 (nome a conferir no código, E-64 **[V código]**) vira, no `content:build`, `opening: { tradition: evolum, bridge: <frase> }`, com `hook` ausente; o bloco gerado herda a aprovação `plain_language` que a frase já tinha, se o hash do texto for o mesmo.
- **Abertura mínima:** gerada no build a partir de `hook` (se houver) e `bridge` só se o bloco tem aprovação `plain_language` válida para o hash atual. Sem ela, não há Abertura.
- **Lista sensível (BM-3):** o id de toda Abertura de fé entra na lista de ids sensíveis de §8.6 (gerada dos packs), e o E2E de I49 a usa.
- Testes em J11: fixture por campo obrigatório e por limite; "Abertura de fé sem EVG" → o pack não contém `retelling` e contém o `fallback`; "EVG com `block_hash` antigo" → idem; "mínima sem `plain_language`" → sem Abertura.

**RN-149 · Encaixe honesto (acréscimo, IM-12)** **[D2]**
Item novo: "Dia com `topics` `golpe`: a Abertura de fé exige ponte que tire a culpa da vítima (Nível 1, checklist do EVG e de `mental_health`), exige `mental_health` em `review_domains` (Nível 0) e não pode estar a menos de dois Dias de outra Abertura de fé de `golpe` na mesma Trilha (Nível 0)." Fixtures em J11.

**RN-150 (MM-2):** "`opening.reference.book` não pertence à lista `kabbalah`..." O resto como na proposta 3.2.

**RN-151 · Qual Abertura aparece (reescrita, IM-4, IM-5, IM-6, DF-8)**
- **No build** (por artefato, molde de `forgiveness_enabled`, RN-105): a variável `FAITH_OPENINGS=on|off`, com padrão em `content/review-config.yaml`. Com `off`, o build troca toda Abertura de fé pela `fallback` ou pela mínima, e **nenhum texto de fé de Abertura vai ao pack**. Com `on`, a Abertura de fé sem aprovação válida do domínio de fé também é trocada. A regra vale em **todo** artefato, inclusive o `family` (IM-5).
- **Valores (DF-8):** `family`: `on`. `fase0`: `on` a partir de F-10 evangélico nomeado; antes disso o build já publica só a substituta. Igual para os dois grupos de parceiros.
- **No aparelho**, sem gravar nada: (1) Dia sem `opening` → mínima, se houver; senão, nenhuma. (2) Abertura sem fé → ela. (3) Abertura de fé e (a) Perfil de menor sem as duas chaves, ou (b) Perfil de menor sem aprovação `child_faith` no bloco (quando I53 permitir) → `fallback`, se houver; senão, mínima. (4) Senão → a Abertura de fé.
- **F-05:** `FAITH_OPENINGS` é interruptor editorial de artefato, igual para todos os aparelhos do artefato; não é ocultação da Camada de fé pela pessoa e não está em nenhuma preferência.
- Testes: J11 (build: com `off`, o pack do `fase0` não contém `retelling` de nenhuma Abertura; fixture no `family` sem EVG cai para a substituta); J6 (componente, passos 1 a 4); J13 (valor por artefato).

**RN-152 · Fonte judaica (alterada, DF-2)**
"Enquanto §11 item 7 não muda" sai. Agora: `tradition: judaica` é aceita em `draft` (para que o editor possa escrever) e **nunca** vai a pack de nenhum artefato sem aprovação `jewish` válida, sob Veto (o build troca pela substituta). Rótulo gerado pela obra: "Mishná, Pirkei Avot 1:14" (nunca "Talmud" para Avot), "Talmud Babilônico, Shabat 31a". O resto como na proposta 3.2 (sem Novo Testamento nem termos de RN-89 no mesmo Dia; sem "cumprida"). Teste em J11: fixture `judaica` em `draft` passa no `content:check` e não aparece no pack do `family`.

**RN-154 · Textos da fase 0 (alterada, IM-7)**
O Bloco de fé de Abraão do Dia 1 mantém `Rm 12:1-2` em `references`. O Contexto da História não depende da Abertura: diz por si ("Paulo, em Romanos 12:1-2, fala de...", com a referência visível), porque a Abertura de fé pode não aparecer (substituta, mínima). O lint "Rm 12:2 sem 12:1" da 3.1 vale para os dois textos. E-40 escreve a Abertura e o Contexto juntos. **[D2]**

### 6.2 Mundo de ideias (alteradas)

- **RN-155 · Geometria** (DF-4): o texto das variantes passa a valer só para a camada do planeta. "Na variante A" sai. Acrescentar: "Nenhuma rua do cenário passa a menos de 10° de arco de dois marcos de Região; cada marco tem um caminho próprio até a casa, desenhado diferente das ruas (CM-02 aplicado ao cenário) **[H no número]**." Checklist de arte em J12a **[V `jewish`]**.
- **RN-158 · Viajante** (MM-1): acrescentar "O viajante está na casa ao abrir o Mapa; a posição dele vive só em memória da tela (RF-61)."
- **RN-159 · Balão do Guia** (BM-2): tirar a frase "a mesma usada quando a Moldura está desligada". O áudio da chegada é gravação em voz de narrador, no download geral (RN-171). O balão de nuvem é do Guia e do Encontro de filósofo; nunca de Encontro de fé.
- **RN-161 · Destino escrito** (DF-1): sem condição. E-41 (destino de Renovar a Mente) bloqueia J11.
- **RN-162 · Ajuda** (DF-5): "Pílula com ícone e a palavra 'Ajuda', fundo branco sólido, texto e ícone `#b42318`, borda ou sombra sólida com contraste de componente ≥ 3:1 contra o fundo de cada tela (MM-9), 48 px de altura, canto superior direito em toda tela, fora do contêiner animado, sem animação; na tela de entrada, 'Preciso de ajuda agora'." As variantes B e C saem. O teste de achar da fase 0 continua, só com esta forma (alarme: alguém não acha em 5 s) **[H]**. Teste em J6: contraste de texto e de componente medido em cada tela, inclusive sobre a camada do planeta.

### 6.3 Pedidos 10 a 13 e faixas (novas e reescritas)

**RN-163 · Modo de entrada (decidida)**
`input_mode` é aceito só nos Templates com `input_modes` declarado em `content/templates/meta.yaml` (de partida, `troco_completar` e `adicao_compensacao` **[V código]**); o `content:check` recusa `input_mode` em slot com `assessment_role ≠ none` e em Template sem a declaração. Teste em J11b.

**RN-164 · Camada do planeta (reescrita, DF-4)**
A casa (Árvore e Jardim **num só lugar**, FJ-21) fica num ponto da superfície que não é o topo fixo sob o viajante (CM-04); um marco por Região na superfície, ligado só à casa (CM-02); o Jardim não é marco separado nem tem rótulo "descanso"; "esfera" nunca na interface (CM-05); geometria de RN-155. Tocar num marco leva o viajante até ele; "Entrar" abre a Região (RF-61, em plano).

**RN-165 · Bloco `world` (reescrita, BM-4)**
Decidido e no schema já (J7, J11):

```yaml
world:
  kind: como_eu_penso               # RN-160; não vai ao manifesto
  destination: "Fazer as contas da feira sem medo"   # RN-161; vai ao manifesto
  arrival:                          # só se a Trilha tem guide; vai ao manifesto
    - { guide: pitagoras, speech_kind: imagined, text: "Quanto custa um quilo, se meio quilo custa 7 reais?" }
```

`landmark` e `opening_ref` continuam recusados (proposta 3.2, §6.4). RN-146 passa a listar `world.arrival` das Trilhas com Faixa de menor. O construtor (RF-66) é outra coisa e gera este bloco.

**RN-166 · Faixas paralelas (reescrita, DF-7)** — §10.

**RN-167 · Schema dos Encontros (nova)**

```yaml
# content/encounters/<figure>.yaml
figure: socrates                   # id em content/figures/
kind: filosofia | biblia | judaica
audience: [adult]                  # Faixas; biblia | judaica só [adult] enquanto child_faith_enabled = false
sayings:                           # 1 a 5 [H]; cada dito é um bloco de RN-59
  - id: socrates-01                # "{figure}:{n}"
    review_domains: [plain_language]          # mínimos abaixo
    speech_kind: source            # imagined só em filosofia e só se a figura é Guia com imagined_allowed (RN-120)
    text: "Uma vida sem exame não vale a pena ser vivida."   # ≤ 25 palavras [H]
    reference: { work: "Platão, Apologia", locus: "38a" }   # obrigatório se source
    context_line: "..."            # obrigatório em biblia | judaica; ≤ 20 palavras
    take: "hoje à noite, pergunte-se: o que eu fiz hoje que faria de novo?"   # ≤ 15 palavras; ação fora da tela
    audio?: { position: 1 }
```

- **Domínios mínimos:** `filosofia`: `{plain_language}`, mais `history` para frase atribuída **[V `history`]**; `biblia`: `{biblical_evangelical, plain_language}`; `judaica`: `{jewish, plain_language}`, sob Veto; com Faixa de menor: `child_specialist` (RN-146).
- **Lints:** RN-121 e §2.4 em todo dito; I15 (nenhum dito redigido por IA; declaração no PR, Nível 1); RN-150 (nenhum livro ou termo da lista `kabbalah`); RN-89 e AB-04 nos ditos `judaica`; `take` sem verbo de marcar, contar ou voltar ao app ("marque", "registre", "volte amanhã") **[H, lista em `content/lint/take-terms.yaml`]**.
- **Pack:** um arquivo `encounters` no manifesto (`encounters: { hash }`), igual para todos os aparelhos, baixado no download geral de RN-113. Dito sem aprovação válida não entra no pack. `PACK_FORMAT` continua 2 (campo opcional).
- Testes em J7b: fixture por campo, por lint e por domínio; dito `judaica` sem `jewish` fora do pack.

**RN-168 · Figuras (nova)**

```yaml
# content/figures/<id>.yaml
id: tiago
name: "Tiago"
tradition: filosofia | biblia | judaica
guide: null                        # filósofo que também é Guia: id de content/guides/
may_speak: [{ book: "Tiago" }]     # I59 item 1; Salomão: [{ book: "Provérbios", ranges: ["1:1-9:18", "10:1-22:16", "25:1-29:27"] }] [V hb]
testament: nt | at | null
portrait: art-id | null            # null até E-51
attire_ritual: false               # I59 item 6; true só com aprovação jewish
jewish_veto_figure: false          # I54: true → dito sem retrato
review_domains: [...]
```

- **Elenco do MVP.** Filósofos: só Pitágoras e Sócrates (§11 item 28; Aristóteles, Sêneca e Epicteto continuam fase 2, FJ-06, como o protótipo já marca). Figuras de fé: as que E-60 propuser e os Revisores assinarem.
- **Lint de identidade (IM-11a):** a lista `content/lint/persons.yaml` guarda só **formas inequívocas** ("rei Davi", "apóstolo Paulo", "Moisés", "Abraão", "Salomão", "Rabi" + nome, "Hillel", "Shamai", "Ben Zomá", "Rabi Akiva") e vale em `guide_lines`, `world.arrival`, `content/guides/` e ditos de filósofo. Nomes comuns (Maria, José, Pedro, Ana, Davi, Tiago, Paulo) não estão na lista. A identidade de quem fala é garantida pelos campos `guide` (RN-120) e `figure` (aqui), não pelo nome no texto.
- Testes em J7b.

**RN-169 · Fala automática (nova)**
1. O balão abre sozinho quando o viajante **para** (nenhum passo, arrasto ou giro por 500 ms **[H]**) a até 9° de arco da figura **[H]**. Abre só um balão por vez: a figura mais próxima.
2. O texto aparece **inteiro**, de uma vez (§11 item 36). Com Modo calmo, sem animação de entrada.
3. **Áudio nunca automático**, em nenhum Encontro e em nenhum Perfil. "Ouvir" só com toque e só se o arquivo já está no aparelho (RN-171).
4. Andar fecha o balão. O mesmo Encontro não reabre sozinho na mesma memória da página; reabre se a pessoa tocar na figura.
5. **Qual dito:** a cada abertura, o próximo dito da lista da figura, na ordem do arquivo, contado só em memória da página; ao recarregar, recomeça do primeiro. Nada depende de data, dia seguido ou ausência (I46).
6. **Encontro de filósofo:** balão de nuvem, com o rótulo "Filósofo", o nome, "fala imaginada" ou a referência da obra. **Encontro de fé:** quadro sóbrio sobre cartão sólido que cobre a parte de baixo da tela, com o rótulo gerado ("Na Bíblia" ou "Sábio da tradição judaica"), o nome, a linha de contexto, o dito, a referência, "texto recontado" ou "tradução livre", "Ler na sua Bíblia" ou "Onde ler" (só a referência), sem nenhum Guia aberto ao mesmo tempo (I43).
7. Embaixo do dito: "Para levar: {take}", "Levar comigo" e fechar. Nenhum botão para Parada, Região ou "próximo sábio".
8. O balão não cobre a pílula de ajuda; o foco do teclado vai para o balão ao abrir e volta ao viajante ao fechar; o texto tem `aria-live="polite"`.
- Testes em J7b: componente (abre ao parar, não abre andando, um por vez, texto inteiro no primeiro quadro, sem áudio automático com qualquer preferência, rotação em memória); E2E de I60 e I10.

**RN-170 · Cenário (nova)**
Ruas, construções, árvores e postes são gerados de forma determinística a partir da versão da arte (mesmo cenário para todos os Perfis e todos os aparelhos), não são tocáveis, não têm rótulo nem texto alternativo próprio (o planeta tem um só: "Planeta com a sua casa e os mundos") e não mudam com fatos (I61). Construções sem porta "para entrar", sem número e sem placa. Cores do cenário fora da faixa reservada (RN-138): o protótipo usa telhado `#b45f06` e rótulo `#8a5a00` (matizes ≈ 32° e 39°), que saem. Checklist de arte em J12a; teste de DOM em J12a.

**RN-171 · Arquivos nunca pedidos por toque (§8.6, regra nova, IM-9)**
Todo arquivo que a Abertura, a substituta, a fala de chegada, a Voz da fonte, os Encontros e a camada do planeta usam está: (a) no grupo de áudio do Dia (Abertura e substituta); ou (b) no download geral de RN-113, igual para todos (chegada, Encontros, retratos, arte do planeta). Nunca é pedido por toque nem ao abrir uma tela. Sem o arquivo no aparelho: texto sem retrato; "Ouvir" com voz local só para texto sem fé; texto de fé sem gravação fica sem "Ouvir". Áudio de Trilha com Faixa de menor vai sempre no download geral. Testes: E2E de I11 e I35 com Região de Trilha só de menor e "Ouvir" na chegada (nenhum `/audio/*` sob demanda); E2E de I49 no Dia 1 no primeiro uso, sem cache de arte (nenhum `/art/*`).

**RN-172 · Escopo dos lints (IM-11)**
(a) `persons.yaml`: RN-168. (b) §2.4 linha 5 ("escuro", "sozinho", "perdido"): só em campos narrativos (`guide_lines`, `world.arrival`, falas do Protagonista, `boss_frame.screens`, `discovery`, página do Tesouro, ditos de Encontro), nunca em Itens e Microlição. (c) §2.4 linha 2: por expressão ("o poder de", "poder secreto", "energia de", "código secreto", "ativar a", "desbloquear o"), por palavra inteira, sem distinção de acento; "poder" sozinho vai ao checklist Nível 1. (d) RN-155 e §2.4 linha 4: "plano" só em "plano espiritual", "plano superior", "outro plano". Cada regra tem uma fixture **aceita** por falso positivo ("para poder decidir"; "conte sozinho"; "Plano do mês"; "a Ana da padaria"). Testes em J7 e J11.

**RN-173 · Quando nasce "em andamento" (IM-2)**
`lesson_resume` e o fato `day_started` só nascem na primeira tela da Microlição, depois de "Começar a lição". Sair na Abertura não deixa rastro, e voltar ao Dia mostra a Abertura de novo (sem retomada gravada, não há retomada). Teste em J6: snapshot do IndexedDB com a Abertura já renderizada; tocar "Ouvir" e "Ler na sua Bíblia"; sair; snapshot igual; a Parada continua "nova" no Mapa.

**RN-174 · Áudio ao abrir (IM-3)** **[D2]**
`prefs.opening_audio_autoplay` só tem efeito quando, ao mesmo tempo: o Perfil escolheu "Ouvir e ler" (RF-03); economia de dados está desligada e `Save-Data` ausente; o Perfil é adulto; nenhum leitor de tela ativo foi detectado **[V]**. Padrões: Abertura **sem** fé, ligado; Abertura **de fé**, **desligado** até a fase 0 dizer outra coisa **[H]** e até d2 responder (E-63), porque falar Escritura em voz alta sem pedido expõe a fé de quem está perto. Encontros: nunca (RN-169). Testes: E2E com economia de dados (nenhum `/audio/*` antes do toque); componente (Abertura de fé não toca sozinha com os padrões); E2E de I35.

**RN-175 · Contagem nas fases (DF-1)**
Para Perfil `child_6_9`, "faltam N" é desenhado como pedrinhas, sem algarismo **[H]**. Nenhuma fase tem estado "concluída" desenhado. A Formatura da Trilha oferece "seguir sem o app" primeiro, com o mesmo peso da próxima Trilha. Gatilho P-g2 no pré-registro. Testes em J6.

**RN-176 · Fonte tipográfica (MM-8, RNF-18 item novo)**
Fonte do sistema ou servida pela própria origem; nenhum pedido a domínio de fontes. Os protótipos carregam Lexend de `fonts.googleapis.com`; no app, isso é proibido (RNF-10, §11 item 17). Teste: o E2E de rede falha com qualquer host de terceiro.

### 6.4 Alinhamentos menores

- RN-88 e RN-94 (MM-6): a isenção de pasta passa, nas duas, para `content/jewish/sefirot/**` e Blocos `jewish_block`, no mesmo PR, com fixture de termo em `content/jewish/aberturas/`.
- RN-122: "Ver I54 e I59. Figura de Encontro de fé não é Guia."
- RN-139 item 7: acrescentar "nem no cenário".

---

## 7. Pedidos 10 a 13 (requisitos)

### 7.1 RF-64 · Lição dinâmica (pedido 10) · F

Um slot com Item `numeric` pode declarar `input_mode: keypad | number_line | money` (RN-163).
- `number_line`: uma reta do preço ao valor pago; a pessoa toca em pulos (0,50; 1; 5; 10 conforme o Template); um pulo que passaria do valor pago não é aceito, com frase neutra de posição ("Esse pulo passa de 20"); o valor acumulado aparece em texto.
- `money`: a pessoa toca em cédulas e moedas para montar o valor; tocar no que já está na mão devolve; o total aparece em texto.
- **Conferir (MM-13):** um botão "Conferir" envia o valor atual. A primeira resposta de RN-28 é o valor no primeiro "Conferir". Os toques anteriores não são gravados.

Critérios:
- CA1: a resposta gravada é o número no "Conferir", como no `keypad`; a correção é a do Template.
- CA2: nunca em slot com `assessment_role ≠ none` (o pré-teste do Dia 1, `troco_completar` em q2, fica em `keypad`).
- CA3: só toque; nunca arrastar nem segurar; alvos ≥ 48 × 48 px (o protótipo tem notas de 40 px); "Não sei" sempre; pista segue RN-144; sem cronômetro, sem contagem de acertos, sem som de moeda ou caixa (RN-133).
- CA4: antes de "Conferir", as frases dizem só a posição ou o total ("Agora você está em R$ 14"), nunca "certo" ou "errado".
- CA5: "Não sei, me mostra" é o "Não sei" de sempre, seguido da explicação passo a passo do Template; sem animação com Modo calmo.
- CA6: o mesmo slot tem o mesmo `input_mode` para todos; com `frame_off` também (é conteúdo).
- CA7: cédulas e moedas como formas simples, com o valor escrito, sem imagem de cédula real **[V jurídico, E-50]**; para `child_6_9`, só reais inteiros (RN-143).
- CA8: leitor de tela anuncia cada pulo ou cada valor tocado e o total.
- Testes: J11b (schema e `content:check`), J6c (componente; propriedade "a resposta gravada é igual à do `keypad` com o mesmo número"; nenhuma escrita antes de "Conferir").
- **Achados do protótipo `Licao.dc.html` (21:25):** "Voltar ao Mapa" vira "Voltar para casa"; letras de 12 e 13 px sobem para 16 px; a fala de Pitágoras "Os caixas antigos não subtraíam" é afirmação histórica dentro de fala `imagined` **[V `history`, E-54]**; o Convite já está certo ("nada para marcar").
- **Hipótese H-L1** (proposta 3.2) no pré-registro.

### 7.2 RF-65 · Camada do planeta (pedidos 11 e 13) · F

Desenho em esfera com CSS (`perspective`, transformações) e SVG, sem WebGL nem biblioteca (§11 item 23).
- CA1 · **Andar.** Toque nas setas: um passo fixo de 6° por toque **[H]**; teclado: setas do teclado. Tocar num marco ou numa figura leva o viajante até ela. **Arrastar** a esfera: permitido como alternativa, nunca como único modo (WCAG 2.5.7) **[H, medir]**. **Segurar** para andar contínuo: não (c item 17). Sem rotação automática; o planeta parado é o padrão.
- CA2 · **Desligar.** Preferência "Mapa simples" em "Eu > Preferências" (padrão: desligada, ou seja, camada ligada quando a flag existe); Modo calmo, `prefers-reduced-motion` e `frame_off` desligam a camada (I61). Desligada, base plana ou lista, sem perda.
- CA3 · **Laço.** Um laço de `requestAnimationFrame` só enquanto há movimento, que escreve `transform` direto no elemento; nenhum `setState` por quadro (regra 17; o protótipo faz `setState` a cada quadro); pausa com `visibilitychange` e `IntersectionObserver`. Teste: renders do componente durante um giro de 1 s ≤ 2.
- CA4 · **Sem laço infinito** além do que RNF-18 permite; texto letra a letra, nunca (o protótipo usa `typed`).
- CA5 · **Orçamento e medição (DF-4).** JS da camada dentro dos 15 KB da Moldura **[H]**; no relatório de E17, em pelo menos um dos três aparelhos de entrada: INP ≤ 200 ms ao tocar nas setas e ≥ 90% dos quadros abaixo de 33 ms durante um giro de 5 s **[H]**. Se falhar, `PLANET_LAYER` fica `off` no artefato e a base plana segue (I61). Gatilho P-g5 (tontura ou Região não achada em 10 s) também desliga.
- CA6 · Ajuda: `elementFromPoint` no centro da pílula devolve a pílula durante o giro (I10).
- CA7 · Rótulos sempre em pé; "Ver como lista" e "Voltar para casa" visíveis.
- CA8 · Sem estado gravado: a posição e a rotação vivem em memória da tela (RF-61).
- Regras: RN-155, RN-164, RN-170, I61. Testes em J12a e E17.
- **Achados do protótipo `Planeta.dc.html` (21:31):** `setState` por quadro; texto letra a letra; segurar para andar; ruas em anel que passam por dois marcos (RN-155); telhado `#b45f06` e rótulo `#8a5a00` (RN-138); "Caderno ({{kept}})" com número na barra (I41); Lexend de terceiro (RN-176). Árvore e Jardim juntos como "CASA": certo.
- **Hipótese H-L4 [H]:** a camada ajuda a pessoa a se orientar sem virar passeio. Confirma: acha uma Região em ≤ 10 s e diz "aqui é minha casa, ali os mundos". Derruba: tontura; passa a sessão girando o planeta sem entrar numa Região; pede a camada "para passear" e não para escolher.

### 7.3 RF-66 · Construtor de mundos (pedido 12) · ferramenta da equipe

Comando `pnpm content:new-path <code>` que gera `content/paths/<code>.yaml` (com o bloco `world` de RN-165) e `content/days/<code>/01.yaml` em `draft`, com campos obrigatórios vazios, e roda o `content:check`. A página visual do protótipo pode ficar como ferramenta da equipe, fora do repositório e de todo artefato.
- CA1: tudo nasce `draft`, com "# Licença: TBD (F-11)"; nada é publicado.
- CA2: o comando recusa código com idade, cor de Trilha entre 0° e 40° de matiz com saturação acima de 40% (o protótipo oferece `#b45f06` e `#8a3a12`), nome proibido (RN-141, RN-156) e `subject` fora de `content/subjects.yaml` **[V]** (`vida_pratica` é real; MM-7).
- CA3: nenhum texto de fé, Abertura, `arrival`, `destination` ou dito é gerado pela ferramenta nem por IA (I15); os campos de texto nascem vazios.
- CA4: o comando não gera `landmark` nem `opening_ref`; a referência bíblica por Trilha do protótipo ("Provérbios 6:6-8") não existe (I55).
- Teste em J11c: o arquivo gerado passa no `content:check` como `draft` e falha como `published` até os campos estarem preenchidos e assinados.
- **Hipótese H-L2** (proposta 3.2).

### 7.4 RF-67 · Encontros no planeta (pedido 13, DF-2) · F

Na camada do planeta, figuras paradas no cenário (RN-168): Pitágoras e Sócrates; figuras de fé conforme I59 item 9. Quando o viajante para perto, a figura diz um dito (RN-169), com "Para levar" e "Levar comigo".
- CA1: quem vê o quê. Perfil adulto: Encontros de filósofo e de fé ativos. Perfil de menor: só Encontros de filósofo com `audience` da sua Faixa e assinatura `child_specialist`; nenhum Encontro de fé enquanto `child_faith_enabled` for falso (I53, §11 item 29). Filtro local; pack igual para todos (I11).
- CA2: no máximo 8 figuras no planeta **[H]**; uma pessoa, uma figura; figura de fé longe dos marcos (I59 item 4).
- CA3: I60 (nada gravado salvo "Levar comigo"); I43 (nenhum Guia aberto com Encontro de fé); I10 (pílula alcançável com balão aberto).
- CA4: sem camada do planeta, não há Encontros (I61). Nenhum conteúdo de Lição depende deles.
- CA5: **no artefato `fase0`**, Encontros de fé ficam desligados nos dois braços (flag `ENCOUNTERS_FAITH=off`), para que a moldura não mude a exposição à fé entre os braços e para não pôr no caminho crítico os Revisores; Encontros de filósofo só no braço "jogo", declarados no pré-registro como parte da Moldura.
- CA6: o rótulo de tipo é gerado ("Filósofo", "Na Bíblia", "Sábio da tradição judaica") a partir de `tradition` e da obra; nunca digitado.
- Testes em J7b (conteúdo e componente) e J12a (posição no planeta).
- **Achados do protótipo (21:31):** "Sábio do Talmud" como rótulo de Hillel em Avot 1:14 (é Mishná; RN-152); "Hillel, de novo" (uma pessoa, uma figura: os dois ditos vão para a mesma figura); talit desenhado (I59 item 6); Aristóteles e Epicteto (fase 2); Salomão em Pv 15:1 cabe em I59 item 1 (Pv 10:1-22:16), mas é figura da Bíblia hebraica e espera `jewish`; Rute, Miqueias, Hillel e Rabi Tarfon esperam `jewish`; Tiago (Tg 1:19) é o único que pode vir com só o EVG; Miqueias 6:8 é fala do profeta e não "assim diz o SENHOR": cabe, com `jewish` **[V hb]**; texto letra a letra; balão de nuvem para figura de fé (sai: quadro sóbrio); rótulo `#8a5a00`. Todos os ditos do protótipo são rascunho e são reescritos por pessoa, olhando a fonte (I15, E-60).
- **Hipótese H-L3 [H]:** o Encontro ajuda a pessoa a guardar uma frase e a pôr em prática uma ação, sem virar caça. Confirma: reconta um dito com o nome de quem disse e conta que fez o "Para levar". Derruba: anda pelo planeta procurando figuras em vez de fazer a Lição; diz "o Paulo do app falou" algo que não está no texto; trata o dito de fé como mensagem pessoal ("o app me mandou um recado de Deus"); relato de "parece culto" (P-g1).

### 7.5 RF-68 · Frases guardadas · F

"Levar comigo" grava `{ saying_id, kept_at }` em `kept_sayings`, no banco do Perfil, só no aparelho. "Eu > Frases guardadas" lista os ditos guardados, do mais recente ao mais antigo, com nome de quem disse e referência, sem contagem, sem "X de Y", sem lacuna.
- CA1: nunca enviado; nunca na `sync_queue`; nunca lido por `projectTree`, `projectMap`, `recommendPaths`, `suggestNextDay`, visão do Responsável ou observabilidade (I60, I35, I44).
- CA2: a pessoa remove cada frase; "Apagar este Perfil" apaga a store.
- CA3: o botão diz "Guardado" depois do toque; tocar de novo não duplica.
- CA4: dito retirado de um pack novo some da lista sem erro (a lista mostra só ditos presentes no pack atual) **[H]**.
- CA5: nenhum número na barra nem na aba (o protótipo mostra "Caderno (3)").
- Testes em J7b: E2E de rede; propriedade de I60; apagar Perfil.

---

## 8. Dados e arquitetura

### 8.1 Aparelho e servidor

- **Servidor:** nada muda. Nenhuma migration.
- **Aparelho:** store nova `kept_sayings` em `evolum-profile-{id}` (RF-68), na próxima versão de `openProfileDb` com `oldVersion`. `prefs` ganha `opening_audio_autoplay` (RN-174), `guides_seen` (RF-46 CA5), `simple_map` (RF-65 CA2). Não existe store de Encontro visto, de posição do viajante nem de rotação do planeta.
- **Manifesto:** `paths[code].world?: { destination?, arrival? }` (RN-165); `encounters?: { hash }` (RN-167). `PACK_FORMAT` continua 2.
- **Flags de build** (por artefato, §8.11): `FAITH_OPENINGS`, `PLANET_LAYER`, `ENCOUNTERS`, `ENCOUNTERS_FAITH`. Nenhuma é preferência da pessoa.

### 8.2 Arquivos de `content/` (acréscimos à tabela da proposta 3.2)

| Caminho | Conteúdo |
|---|---|
| `content/encounters/<figure>.yaml` | RN-167 |
| `content/figures/<id>.yaml` | RN-168 (substitui `content/lint/source-voice.yaml` da proposta 3.2) |
| `content/lint/persons.yaml` | Formas inequívocas (RN-168) |
| `content/lint/take-terms.yaml` | RN-167 **[H]** |
| `content/review-config.yaml` | Padrões de `FAITH_OPENINGS`, `PLANET_LAYER`, `ENCOUNTERS`, `ENCOUNTERS_FAITH` por artefato |

### 8.3 Fronteiras (§8.5, regras novas e alteradas)

- **13 (alterada).** `apps/web/lib/screens/map/**` continua sem importar `lib/local/**`.
- **15 (alterada).** `apps/web/lib/screens/day/opening-source*` e `apps/web/lib/screens/encounter/faith*` não importam componentes de Guia.
- **16.** Como na proposta 3.2 (Mapa sem `Opening`).
- **17.** Como na proposta 3.2 (sem `setState` por quadro), agora também para `screens/planet/**`.
- **18 (nova).** `apps/web/lib/screens/encounter/**` só importa de `lib/local/**` o módulo `kept-sayings.ts`; nenhum outro módulo importa `kept-sayings.ts` além dele e da tela "Frases guardadas".
- **19 (nova).** Código de faixa paralela fica em pasta própria (`screens/planet/**`, `screens/encounter/**`, `components/input-modes/**`, `scripts/content-new-path.ts`) e só é alcançável atrás da flag do artefato; o build com a flag `off` não inclui o chunk (teste de bundle em J4).

---

## 9. PC-01 · Cabalá nas Aberturas para adulto (DF-3) · pendência condicionada

**Decisão do fundador:** "só para adulto, depois" (Alternativa B de d1). Contra a recomendação do conselho (DF-3, "Não").

**Estado agora:** nada no código, nada no conteúdo. I6 (como reescrito na proposta 3.2), I51 e RN-150 continuam valendo sem exceção. O schema não tem `tradition: cabala`.

**Pré-condições, todas, nesta ordem:**
1. F-10: Revisor judeu nomeado.
2. Resposta escrita dele sobre o que se pode ensinar a não judeus (Sanhedrin 59a; Chagigah 2:1) e se aceita assinar alguma Abertura de raiz cabalística, e qual (d1 §8 pergunta 5) **[V]**. Se ele recusar, PC-01 fecha sem efeito, por Veto (RN-54).
3. Mapa das Sefirot no ar por pelo menos um ciclo sem incidente.
4. Teste de fase 0 com evangélicos ("o que você entende quando vê esta tela?") **[H] [D2]**.
5. Mudança **assinada** pelo fundador do item 6 da constituição e de I6, com o texto abaixo.
6. ADR `cabala-em-aberturas.md`.

**Texto que entra em I6 e no item 6 quando as seis condições se cumprirem** (d1 §5):
"...só no Mapa das Sefirot, nos Blocos da tradição judaica e, **para Perfil adulto**, em Aberturas de Dias com vínculo ao Mapa (`sefirot_link`), nas condições de RN-150b. Nunca em Perfil de menor (I51)."

**RN-150b (rascunho, inativo):** Abertura `tradition: judaica`, `subtype: cabala`; só Perfil adulto; só em Dia com `sefirot_link` sobre o mesmo nó ou par (RN-80), apresentando os dois polos; no máximo uma por Trecho; nunca no Dia 1 nem na primeira tarefa de uma Trilha; ética e não cosmologia (lista AB-03 continua proibida no texto); cabeçalho gerado "Da Cabala, a tradição mística judaica. Apresentada para conhecer, não para praticar."; domínios `{jewish, biblical_evangelical, plain_language}`, mais `mental_health` com `chesed_gevurah` (RN-82); presa à flag `sefirot_map`; nenhuma Voz da fonte, nenhuma figura, nenhum Encontro de Cabalá.

**Testes quando ativar:** fixture com Perfil de menor e as duas chaves (não renderiza); fixture no Dia 1 (recusa); fixture com termo AB-03 (recusa); fixture sem `sefirot_link` (recusa).

---

## 10. Faixas paralelas (DF-7): como tudo corre junto sem furar D-5 e D-2

**RN-166 · Faixas paralelas (reescrita) · Nível 1, verificada pelo leitor de fora**

### 10.1 As faixas

| Faixa | O que entrega | Etapa | Depende de | Entra no `fase0` se |
|---|---|---|---|---|
| **C · crítica** | J0 (esta revisão), J3, J6 base (RF-42 base, RF-54, RF-56, RF-59, RF-60, RF-61, RF-62, I49 a I56, I58, pílula), J7 (Guias, lints, `world.arrival`), J11 (Aberturas dos Dias 1, 2 e 8, schema, regras), J13, J14, E17, F-10, parceiros | — | — | Sempre |
| **P1 · Planeta 3D** | RF-65, RN-164, RN-170, I61, regra 17 | **J12a** | J6 base (a camada fica sobre a base); arte provisória com formas simples até FJ-20 | Verde até o corte, medida em E17 (RF-65 CA5) e verificada por m (E-52) |
| **P2 · Encontros** | RF-67, RF-68, RN-167 a RN-169, I60, `content/figures/`, `content/encounters/` | **J7b** | J7; P1 para a posição no planeta | Só filósofos, só braço "jogo", verde até o corte; fé nunca no `fase0` (RF-67 CA5) |
| **P3 · Lição dinâmica** | RF-64, RN-163 | **J11b** (schema) + **J6c** (componente) | J6 player | Verde até o corte; entra nos dois braços (é conteúdo) |
| **P4 · Construtor** | RF-66 | **J11c** | J11 | Não vai a artefato (ferramenta) |

### 10.2 Regras

1. **Prioridade de pessoas e revisão.** Em conflito de tempo de engenheiro, de revisão de PR ou de Revisor, a faixa C vem primeiro. A fila dos Revisores (`biblical_evangelical`, `jewish`, `plain_language`, `mental_health`, `child_specialist`) atende nesta ordem: Aberturas dos Dias 1, 2 e 8 e Contexto do Dia 1 (E-40); textos de J10 e J11; destino de Renovar a Mente (E-41); só depois ditos de Encontro (E-60) e retratos.
2. **Isolamento.** Cada faixa P vive atrás da sua flag (§8.1), em pasta própria (regra 19), com flag `off` por padrão em todo artefato até cumprir a coluna "Entra no `fase0` se". Um PR de faixa P que quebra um teste da faixa C é **revertido** no mesmo dia, não consertado adiante.
3. **Corte da fase 0: 25/01/2027 [H].** O que de faixa P não estiver verde, medido e verificado até lá fica `off` no artefato `fase0` e continua em desenvolvimento, sem mudar nenhuma data da fase 0. O leitor de fora confere no dia do corte e registra.
4. **D-5 sem mudança.** Se em 06/03/2027 nenhum adulto do público real tiver usado uma Lição, todo desenvolvimento novo pausa, **inclusive as faixas P**. Alerta antecipado (Nível 1, não é gatilho novo): se no corte a fase 0 não tiver parceiro e datas marcadas, as faixas P pausam até haver; o leitor de fora registra.
5. **D-2 sem mudança, aplicado às faixas.** Nada de faixa P entra no artefato `family` nem em Perfil de menor antes de a fatia adulta estar pronta para teste (o mesmo marco que D-2 usa). Se D-2 disparar, P1 a P3 ficam congeladas para menor. Encontros de fé nunca para menor (I53).
6. **D-g2 continua.** Se J6 base atrasar em relação ao plano, P1 e P2 param antes de qualquer conteúdo da faixa C.
7. **Teste da moldura limpo.** O que de P1 e P2 entrar no `fase0` é declarado no pré-registro como parte do braço "jogo" (tabela de RF-56). P3 é conteúdo e vai aos dois braços. Encontros de fé, nunca no `fase0`.
8. **Hipóteses, não metas** (g). H-P4, H-L1, H-L3 e H-L4 entram no pré-registro como hipóteses com o que as confirma e derruba; nenhuma métrica de uso das faixas P é critério de sucesso (I46, D-4).
9. **Frase de ordem (F-M19, a assinar).** "O mundo é bonito para que a saída seja desejável, não para que a permanência seja agradável." Critério de revisão de todo PR de faixa P (Nível 1).

### 10.3 Plano J (linhas que mudam)

| Etapa | O que entra com a 3.2.1 | Condição |
|---|---|---|
| **J0** | Esta revisão incorporada ao documento principal (§18 nova); `AGENTS.md` (I49 a I61, regras 15 a 19, §11 item 2 corrigido, E-48); `decisoes-do-fundador.md` com DF-1 a DF-8 a assinar (pelo fundador) | Já |
| **J6 base** | RF-42 base (CA10 a CA14), RF-54, RF-56 (tabela), RF-59 (CA5, CA8 a CA11), RF-60, RF-61 (BM-1), RF-62, I5, I49, I52, I55, I56, I58, RN-162, RN-173, RN-174, RN-175, RN-176, RN-171 (Abertura) | Depois de J3; RF-60 depois de E-49 |
| **J6c** | Componentes de RF-64 | P3; depois do player de J6 |
| **J7** | Lints (RN-172), `world.arrival`, RF-46 CA4 e CA5, regra 15 | Já |
| **J7b** | RF-67, RF-68, RN-167 a RN-169, I60, regra 18; filósofos primeiro; figuras de fé atrás das condições de I59 item 9 | P2 |
| **J8** | I51; RN-151 passo 3; E2E de I35 com RN-171 e RN-174 | Depois de FJ-01 |
| **J11** | RN-148 (blocos), RN-149 (golpe), RN-150, RN-151 (build), RN-152, RN-154, I50, I53, RN-165, RN-161; textos E-40 e E-41 | Já; publicar Abertura de fé depois de F-10 |
| **J11b / J11c** | RN-163 / RF-66 | P3 / P4 |
| **J12a** | RF-65, RN-164, RN-170, I61, regra 17 medida, regra 19 | P1; depois de J6 base |
| **J12** | Arte final (viajante, casa, figuras, cenário) | Depois de FJ-20; retratos depois de E-51 |
| **J13** | Flags por artefato (§8.1); `FAITH_OPENINGS` | Depois de J8 |
| **J14** | Pré-registro com: tabela de RF-56; H-A1 a H-A3, H-M1 a H-M3, H-P1 a H-P5, H-L1 a H-L4; P-g1 a P-g6; V-g1 a V-g5; D-g2; **comparação entre os dois grupos de parceiros** (DF-8): o grupo de igreja de periferia não mede a hospitalidade radical (H-A2 é lida no grupo não confessional); o que de faixa P entrou no `fase0` no corte | Já (documentos) |
| **E17** | Medição da camada do planeta (RF-65 CA5) e da Abertura ao sol, em Android de entrada | Não pausa |

**Ordem a partir de hoje.** J0 (esta revisão) e teste de papel E-49 → J6 base. Em paralelo na faixa C: J7, J11, J14 documentos, F-10, parceiros. Em paralelo nas faixas P: J7b (filósofos), J11b, J11c já; J12a e J6c depois de J6 base. Corte da fase 0 em 25/01/2027. Fase 0 antes de 06/03/2027.

---

## 11. Fora de escopo (§11, linhas que mudam)

- **Item 2:** sem mudança (DF-6). "Avatar personalizável, roupas, temas ou cosméticos desbloqueáveis." Roupa do viajante: depois de P9, com I57 inteiro.
- **Item 7 (DF-2):** "'Outras vozes' judaicas na fatia" passa a: "Fontes judaicas (Mishná, Talmud, Midrash) fora das Aberturas e dos Encontros; nas Aberturas e nos Encontros, só com o Revisor judeu nomeado e assinando, sob Veto (RN-152, I59). Trilha judaica; `concept` e `concept_relation`. Cabala fora, exceto o Mapa das Sefirot e os Blocos da tradição judaica (F-03), e PC-01 quando suas condições se cumprirem." O resto do item continua.
- **Item 23:** "WebGL e qualquer biblioteca 3D, também para a camada do planeta."
- **Item 26:** "Figuras bíblicas como Guias ou mascotes; Jesus, Deus ou anjos como personagem, avatar ou voz. A única aparição de figura bíblica ou sábio judeu fora da História narrada é a Voz da fonte (I59)." **[D2]**
- **Item 28:** sem mudança; acrescentar "Também como figuras de Encontro."
- **Item 38 (proposta 3.2):** "Pontos de qualquer tipo (I48; DF-1)." A exceção "salvo F-M11 = B" sai.
- **Novos:**
  42. Áudio que toca sozinho em Encontro (RN-169) ou em Abertura de fé sem a preferência ligada pela pessoa (RN-174).
  43. Construções do cenário que crescem, se compram ou se ganham; "construir a cidade" como recompensa (I61).
  44. Encontros de fé no artefato `fase0` (RF-67 CA5) e em Perfil de menor enquanto `child_faith_enabled` for falso.
  45. Vestuário ritual judaico em figura sem aprovação `jewish` (I59 item 6).
  46. Cabalá em qualquer lugar fora de §6.10, até PC-01.
- **Itens 37 e 41 da proposta 3.2:** 37 passa a "Segurar para andar e giro contínuo do Mapa" (arrastar sai da lista: RF-65 CA1). 41 fica.

---

## 12. Achados de n sobre os protótipos: correção (MM-7)

- Retiro: "Missão com 'marque aqui' em `Licao`" (já é Convite); "Jardim separado e 'DESCANSO' em `Planeta`" (já é "CASA" com os dois); "`vida_pratica` inventado" (é o `subject` real de `renovar-a-mente.yaml`; o único suspeito é `convivencia`, **[V]** contra `content/subjects.yaml`).
- Mantenho: cores `#b45f06` e `#8a3a12` no Construtor; notas de 40 px; texto letra a letra; `#b42318` fora da pílula em `Jornada` e `Licao`.
- Acrescento: `#8a5a00` (≈ 39°) em `Jornada`, `Licao` e `Planeta`; os achados de RF-65, RF-67 e RF-68 desta revisão.

---

## 13. Pendências (não são do fundador)

Continuam da proposta 3.2: E-40 a E-51, E-53 a E-57 (E-41 agora bloqueia J11; E-42 segura só as figuras do Novo Testamento; E-52 ampliada abaixo).

| # | Pendência | Responsável | Bloqueia |
|---|---|---|---|
| **E-52** (ampliada) | m verifica RF-64 a RF-68, RN-163 a RN-176, I60, I61 e RN-166 (faixas) | m | Merge das faixas P no `fase0` (não o desenvolvimento) |
| **E-58** | o confere o PR de J0 contra esta revisão | o | J6 base |
| **E-59** | Revisor judeu: sábios como figura para não judeus num app cristão; quais sábios; vestuário; rótulos "Mishná" e "Talmud"; Avot 1:14, 2:16 e Shabat 31a como ditos (numeração por edição) **[V]** | `jewish` (F-10) | Figuras `judaica` |
| **E-60** | Lista inicial de figuras e ditos, escrita por pessoa olhando a fonte (os do protótipo são rascunho) | Editor, d2, hb, `jewish`, d3 | J7b |
| **E-61** | Relatório de E17 com a camada do planeta (RF-65 CA5) | b, quem roda E17 | Corte da fase 0 |
| **E-62** | d2 sobre Encontros de fé no Mapa e sobre "Mapa simples" não ser "ocultar a fé" (F-05) **[D2]** | d2 | Encontros de fé |
| **E-63** | d2 sobre áudio de Abertura de fé desligado por padrão (RN-174) **[D2]** | d2 | Padrão de RN-174 (o código já sai desligado) |
| **E-64** | Nome real do campo atual de "para que serve" e migração (RN-148) **[V código]** | Engenheiro | J6, J11 |
| **E-65** | Lista `take-terms.yaml` | LS, r | J7b |
| **E-66** | Arte das figuras: traços, sem riqueza, sem vestuário ritual; política de IA (com E-51) | Ilustrador, c, h, `jewish` | J12 |
| **E-67** | Pré-registro: comparação entre os dois grupos de parceiros (DF-8) e o que de faixa P entrou no corte | Fundador, leitor de fora | Fase 0 |
| **E-68** | Assinatura de DF-1 a DF-8 em `decisoes-do-fundador.md` | Fundador | Código que contraria regra anterior (DF-2, DF-7) |
| **E-69** | hb confere a lista de trechos de Provérbios por autor (RN-168) e Mq 6:8 como fala do profeta **[V]** | hb | Figuras de Provérbios e profetas |
| **E-70** | d3 confere a tradução e a atribuição dos ditos de Sócrates (Apologia 38a) **[V]** | d3 | Encontro de Sócrates |

---

## 14. Decisões [F] que continuam abertas

1. **F-M1 + F-M2** (forma e frequência da Abertura): Padrão da proposta 3.2.
2. **F-M10**: Guia na chegada (Padrão).
3. **F-M19**: assinar a frase de ordem (§10.2 item 9).
4. **F-M5, F-M15, F-M16, F-M20**: ratificar em bloco (F-M20 com o título "Mapa").
5. **Corte da fase 0 em 25/01/2027 [H]**: n propõe; o fundador pode mover a data **para antes**, nunca para depois do que permite a fase 0 antes de 06/03/2027.
6. **F-10** (Revisores evangélico e judeu), **FJ-01** (código de menor), **E-27** (nome do Protagonista).
7. **Assinar DF-1 a DF-8** (E-68).

Não são [F]: a tabela de `frame_off`; Abertura como bloco; "Ler o contexto" fundido em "Ler na sua Bíblia"; o áudio de fé desligado por padrão (até d2); as regras de fala automática; Encontros de fé fora do `fase0`; as flags; o corte como mecanismo. Se o fundador discordar, ele decide e eu reescrevo.

---

## 15. A voz do D2

- **Entram como [D2]:** RN-149 (golpe, D2-A9); RN-154 (Rm 12:1 antes de 12:2; Contexto autossuficiente); RN-174 (áudio de fé sem pedido); I54, I59 e §11 item 26 (figura bíblica fora do jogo; só o texto; sem riqueza); I53 (menor); RF-67 CA5 (fé fora do `fase0`).
- **O que só d2 pode confirmar:** E-42 (se "por narrador", D2-B1, exclui o retrato que fala); E-62 (Encontros de fé no Mapa; "Mapa simples" × F-05); E-63 (áudio de fé desligado por padrão); E-43 e E-55 como na proposta 3.2.
- **Tensão nova, que registro sem resolver:** a decisão 2 põe a Escritura na rua do planeta, fora da Lição. d2 pediu que a fé não vire cenário (D2-M5 a M8). As travas desta revisão (quadro sóbrio, sem figura por Região, sem riqueza, sem áudio automático, fora do `fase0`) reduzem o risco; não o eliminam. H-L3 e P-g1 são a medida.

---

## 16. Registro da Revisão 3.2.1 (§18 nova do documento principal, junto com a 3.2)

| Item | Onde foi tratado |
|---|---|
| BM-1 | RF-61 (§5.3); RN-158 |
| BM-2 | RF-56 (tabela, §5.2); RN-159; RF-42 CA12; RF-60 |
| BM-3 | RN-148, RN-151 (§6.1); lista sensível |
| BM-4 | RN-165 (§6.3); §8.1 |
| IM-1 a IM-16 | §3.2 (tabela com estado e lugar) |
| MM-1 a MM-15 | §3.3 |
| DF-1 (jornada A) | I5, I58, RF-62, RN-161, RN-175, §11 item 38 |
| DF-2 (sábios, forma estreita, com rabinos) | I54, I59, RF-63, RF-67, RN-152, RN-167, RN-168, §11 itens 7 e 26 |
| DF-3 (Cabalá adulto, depois) | PC-01 (§9) |
| DF-4 (Mapa em camadas) | RF-42, RF-65, RN-155, RN-164, RN-170, I61; "céu" retirado |
| DF-5 (pílula) | RN-162 |
| DF-6 (roupa depois de P9) | §11 item 2 |
| DF-7 (tudo junto) | RN-166 (§10), regras 18 e 19, flags |
| DF-8 (dois grupos) | RN-151, J14, E-67 |
| Pedido 10 (Lição dinâmica) | RF-64, RN-163 |
| Pedido 11 (Mapa 3D) | RF-65, I61 |
| Pedido 12 (construtor) | RF-66, RN-165 |
| Pedido 13 (ruas, casas, sábios, fala ao parar perto) | RF-65, RF-67, RF-68, RN-167 a RN-170, I60, I61 |
| Achados novos de n | Talit e "Sábio do Talmud" no protótipo; "Hillel, de novo"; "Caderno (n)" com número; ruas que ligam marcos; `#8a5a00` no `Planeta`; Encontros de fé fora do `fase0` para não confundir o teste da moldura; rotação de ditos só em memória (I46) |

**O que não mudou:** a missão; o servidor e o contrato de sincronização; XP congelado (I48); nenhum ponto; FJ-01 segura todo código de menor; o Veto do Revisor judeu; D-1 a D-5; o caminho crítico de pessoas.

---

## 17. Síntese

As oito decisões do fundador cabem sem servidor novo e sem dado novo fora do aparelho, salvo uma store local de frases guardadas. A jornada ganha destino, fases e "quanto falta", sem pontos. O Mapa fica em camadas: a base plana segura o teste, e o planeta 3D com ruas, casas e sábios é uma pele desligável, medida no celular do público. Os sábios falam na forma estreita: só o próprio dito ou a passagem, recontada, com a fonte, assinada, e com o Veto do Revisor judeu como saída para a objeção de t. A Cabalá vira uma pendência com seis condições, nunca para menor. "Tudo junto" virou quatro faixas paralelas atrás de flag, com corte em 25/01/2027 e a faixa crítica sempre na frente. Assim, nada delas move D-5 nem D-2. A errata de o está aplicada. O caminho crítico continua o mesmo: Revisores, parceiros e um adulto do público real usando uma Lição antes de 06/03/2027.
