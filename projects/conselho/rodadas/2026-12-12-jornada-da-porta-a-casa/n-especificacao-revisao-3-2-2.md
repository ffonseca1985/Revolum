# Parecer (n): Especificação, Revisão 3.2.2. Da porta à volta para Casa

> **Papel:** linguista da língua portuguesa e analista de sistemas (n), autor da especificação.
> **Data:** 12/12/2026. Rodada `2026-12-12-jornada-da-porta-a-casa`, etapa única de n (depois das decisões do fundador; antes da verificação de o).
> **Pergunta respondida:** como entram na especificação as dez decisões do fundador de 12/12/2026 sobre a jornada jogável (DF-9 a DF-18, em `00-pergunta-e-decisoes.md`), com RF, RN, invariantes e testes, sem reescrever o documento principal.
> **Estado do documento:** **Revisão 3.2.2, delta sobre a Revisão 3.2.1, para incorporar em J0** junto com a 3.2 e a 3.2.1. Substitui a 3.2.1 só onde diz que substitui. O que esta revisão não menciona fica como está na 3.2.1; o que a 3.2.1 não menciona fica como na proposta 3.2; o que a 3.2 não menciona fica como na Revisão 3.1.
> **Fontes lidas:**
> - Desta rodada: `00-pergunta-e-decisoes.md`; a proposta `projects/propostas/08-2026-12-12-jornada-da-porta-a-casa.md` (inteira; §2, §3, §4, §6 e §7 com atenção); o pedido `projects/propostas/07-2026-12-12-evolum-prompt-claude.md`.
> - Rodada anterior: `n-especificacao-revisao-3-2-1.md` (inteira); `n-especificacao-revisao-3-2.md` (glossário, I49 a I58, RF-54 a RF-63, RN-154, RN-158, RN-161); `00-pergunta-e-decisoes.md` e `01-decisoes-do-fundador.md`.
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 3.1), por trechos: glossário (Formatura, Parada, Região, Trecho), RF-01 a RF-06, RF-09, RF-34, RF-35, RF-38, RF-54, RF-58, §6.2 (RN-12 a RN-18), RN-114, §8.11, §9.2 a §9.4, §10.1, §11.
> - `f-arquiteto-sistemas.md` §4.2 (grade dos 21 dias), para a reserva de lugar das três casas.
> - Código em `master` com as mudanças **ainda sem commit** (só leitura): `lib/copy/entry.ts`, `start/start-button.tsx`, `lesson/lesson-end.tsx`, `boss/boss-player.tsx`, `map/learn-map.tsx`, `planet/planet-layer.tsx`, `region/region-view.tsx`, `world/world.tsx`, `day/day-world.tsx`, `content/paths/renovar-a-mente.yaml` e os E2E citados em §9. O que depende do código leva **[V código]**.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese; **[V]** conferir; **[F]** só o fundador; **[D2]** nasce do teólogo cristão (d2). "Deve" = obrigatório e testado; "pode" = permitido; "não deve" = proibido.

---

## 0. Como ler

1. **Hierarquia.** (1) As decisões do fundador: DF-1 a DF-8 (08/12) e DF-9 a DF-18 (12/12), todas ditas em conversa e **a assinar**. Valem como decisão para esta revisão. O código que **contraria** uma regra anterior só entra depois da assinatura em `docs/foundation/decisoes-do-fundador.md` (E-68 e E-72). (2) A Revisão 3.1. (3) Esta revisão. (4) A Revisão 3.2.1 e a proposta 3.2, onde esta não mexe. (5) m e o. A proposta `08-2026-12-12-jornada-da-porta-a-casa.md` é referência, não instrução de construção: vale só o que esta revisão transcreve.
2. **Limites que as decisões não movem.** O Veto do Revisor judeu (RN-54, F-13) e a assinatura por bloco (RN-59); I17 e FJ-01 (nenhum código de Perfil de menor antes da assinatura); I49 (a Abertura tem um botão); I50 (uma unidade de fé por Dia); I52; I55 (nada acende de longe); I48 (sem pontos).
3. **Numeração nova.** Invariante **I62**. **RF-69**. **RN-177 a RN-182**. Pendências **E-71 a E-80**. Decisões abertas **F-P1 a F-P6** ("P" de porta). Hipóteses **H-J1 a H-J5**. Achados de código **C-1 a C-9**. Decisões do fundador citadas como **DF-9 a DF-18**. A numeração anterior continua (I61, RF-68, RN-176, E-70).
4. **Colisões de código.** "D1 a D11" são as divergências da proposta (§6.2 dela); "D-1 a D-5" (com hífen) são os gatilhos de §10.1. Nunca abreviar um pelo outro. "R-1 a R-3" da proposta são DF-11 a DF-13 aqui.
5. **O documento principal ainda não tem a §18** (3.2 e 3.2.1). J0 incorpora as três revisões (3.2, 3.2.1, 3.2.2) num só PR.

---

## 1. O que muda (resumo)

1. **Entrada (DF-9).** O botão principal diz "Experimentar uma situação". Entra o link "Ver o Mapa primeiro". O título e a segunda linha dizem o que se pratica e como o jogo funciona. A declaração de 18+ continua antes de toda primeira Lição, por qualquer caminho.
2. **Volta (DF-10).** O Fim natural tem o título "Você voltou para Casa" e um botão, "Voltar para casa". "Voltar ao Mapa" sai de toda tela.
3. **Região = rua com portas (DF-11).** RF-61 ganha o desenho: praça, seta "Caminho sugerido", portas, Guardião no fim da fase. Uma porta é uma Parada. A placa nunca mostra fonte religiosa (I62 novo). "Entrar" no planeta abre a Região, nunca um Dia.
4. **Casa explica o ciclo (DF-16).** Sem tela nova: o cartão de lugar, em Casa e com zero fatos, ganha uma frase (RF-69 novo).
5. **Trechos com nome (DF-15).** Lugar, arco e destino por Trecho (RN-177). Fases por ordinal escrito, sem dígito.
6. **Três Dias novos em `draft` (DF-12, DF-13).** Escuta, Cuidado e Quem Vem Depois reservam lugar na grade 9–21 (RN-179). Choni fica sob duas leituras (RN-180).
7. **Levítico 19:35-36 (DF-14).** Vai para o Dia 2, se o Bloco de fé do Dia 2 o declarar como Versículo-chave; o Dia 1 mantém Rm 12:1-2 (RN-181).
8. **Divergências D1 a D11** com a menor resolução (§3). Formatura reconciliada (RF-62 × RF-35). A frase "sem pista" fica desligada até o (RN-182).
9. **Fora:** Cabalá no estudo, Bloco de fé na volta, Encontros na fatia da fase 0 (padrão, [F] aberto); minimapa registrado como atalho ([F] a confirmar).

---

## 2. Decisões do fundador incorporadas

| DF | Decisão | O que entra | O que sai |
|---|---|---|---|
| **DF-9** | Botão "Experimentar uma situação"; link "Ver o Mapa primeiro"; título e segunda linha | RF-01, RF-02, RF-04 item 1 (§5.2) | "Começar agora" em todo o documento |
| **DF-10** | "Entrar" no planeta abre a Região; "Voltar para casa"; título "Você voltou para Casa" | RF-54, RF-61 CA9, RN-164 confirmada | "Voltar ao Mapa", "Voltar ao mapa", "Lição concluída" como título |
| **DF-11** (R-1) | Rua com portas; placa sem fonte | RF-61 reescrito (§5.3); I62; RN-178; RF-56 (linhas novas) | O caminho em plano da 3.2.1 como desenho único da Região |
| **DF-12** (R-2) | Três casas como Dias `draft` de Renovar a Mente | RN-179; §7.1 | Casas como Regiões; casas em Trilha de menor |
| **DF-13** (R-3) | Choni sob duas leituras | RN-180 | — |
| **DF-14** | Lv 19:35-36 no Dia 1 ou 2, nunca no 8 | RN-181 (altera RN-154) | — |
| **DF-15** | Lugar, arco e destino dos Trechos; destino da Região | RN-177; texto de `world.destination` | `segment.title` como campo único |
| **DF-16** | Frase do ciclo no cartão de lugar | RF-69 | Tela "Chegada a Casa" (T2 da proposta) |
| **DF-17** | Fora por agora | §10 (fora de escopo); RF-65 CA9 (minimapa); RF-67 CA5 (Encontros no `fase0`) | Bloco de fé na tela de volta |
| **DF-18** | D7 a D11 com a menor resolução | §3 | — |

---

## 3. Divergências da proposta (D1 a D11): estado de cada uma

| # | Divergência | Resolução nesta revisão |
|---|---|---|
| **D1** | Porta e chegada a Casa × RF-01 e RF-02 | **Resolvida por DF-9 e DF-16.** O texto do botão muda; o fluxo, não. A tela "Chegada a Casa" não existe: a frase vai para o cartão de lugar (RF-69). o confere o alvo de 2 minutos (RF-02 CA3) no PR de J6d |
| **D2** | Feira como Região × Região = Trilha | **Resolvida por DF-15.** "A feira" é o lugar do Trecho 1 de Renovar a Mente (RN-177). Não existe Região "Feira" |
| **D3** | "Parada de exemplo" sem Dia | **Resolvida por DF-11.** Porta sem Dia não existe (RF-61 CA7). A primeira escolha é um Item de um Dia que existe |
| **D4** | Minimapa no código e não na especificação | **Registrado com padrão (DF-17), [F] F-P2 a confirmar.** RF-65 CA9 |
| **D5** | Encontros na fase 0 | **Padrão: fora da fatia (DF-17), [F] F-P1 aberto.** RF-67 CA5 alterado |
| **D6** | "Bairro que se acende" × I55 e RN-170 | **Não incorporada.** Nada muda na vista de longe nem no planeta. Dentro da Região, as portas já mostram "feita" (RN-114) e o caminho iluminado (I56). Qualquer coisa a mais é [F] F-P3 depois do conselho |
| **D7** | Formatura: RF-35 (Dia 21, Conta) × RF-62 (Trilha, local) | **Reconciliada.** RF-62 é a tela. RF-35 passa a ser o registro com Conta dessa mesma tela, pausado até P9 (§5.4) |
| **D8** | "Você resolveu um caso diferente sem pista" | **Padrão: desligada.** o decide se fere I3 ou I40 (E-71). Se puder, só descritiva, sem recompensa (RN-182) |
| **D9** | Trechos 2 e 3 sem Guardião e sem nome | **Em parte por DF-15.** Arcos escritos; nomes de lugar dos Trechos 2 e 3 em aberto ([F] F-P4); sem lugar, o cabeçalho usa o arco. Guardião do Trecho 2 só depois da grade 9–15 (E-73). Trecho 3 continua sem Guardião (Dia 16) |
| **D10** | DF-1 a DF-8 sem assinatura | **Regra:** a vista da Região pode ser construída; "faltam N" e o destino não vão a nenhum artefato (`family`, `fase0`) antes da assinatura de DF-1 (E-68). O preview pode mostrar |
| **D11** | Teste com a filha × I17 e FJ-01 | **Sem mudança.** Menor só no teste familiar, pelo Modo família, depois de FJ-01 assinada. A observação vira hipótese da fase 0 adulta (H-J1), nunca dado de menor (RN-134) |

---

## 4. Glossário (deltas)

### 4.1 Verbetes novos

| Termo | Definição |
|---|---|
| **rua** | Desenho da vista da Região (RF-61): a praça na entrada e, em seguida, as portas das Paradas na ordem dos Dias, agrupadas por fase. Não é Região nova, não é tela com URL própria (a Trilha nunca vai na URL, RN-111). Com `frame_off`, vira lista (RF-56). |
| **praça** | Ponto de entrada da rua, onde o viajante está ao entrar na Região. Rótulo: "Você está aqui". Não é Parada e não tem ação. |
| **porta** | Desenho de **uma** Parada na rua. Toda porta é um Dia da Trilha; nenhum desenho de porta existe sem Dia (RF-61 CA7). Não confundir com **Prova de porta** (RF-48), que é termo composto e nunca se abrevia para "porta"; nem com a tela de entrada (RF-01), que neste documento nunca se chama "porta". |
| **placa** | O texto de uma porta: o título do Dia, o estado em texto e forma e, na porta do Guardião, "Guardião" e o Tesouro anunciado. Nunca fonte religiosa (I62). |
| **Caminho sugerido** | Seta com esse rótulo, da praça até a porta da Parada `suggested` (RN-114). É a marca "Sugerida" desenhada dentro da Região; existe no máximo uma em todo o Mapa. |
| **cartão de lugar** | Cartão do Mapa (base plana e camada do planeta) que diz onde o viajante está: "Você está em Casa", "Você chegou" ou "Caminhando". Na lista acessível, a mesma informação vai na linha do item. RF-69. |
| **frase do ciclo** | "Daqui você sai para um lugar, pratica e volta com o que aprendeu." Aparece no cartão de lugar em Casa enquanto o Perfil tem zero fatos do Mapa (RF-69). |
| **lugar** (`segment.place`) | Nome de lugar de um Trecho ("A feira"). Na interface, segue "{Ordinal} fase ·". Opcional. |
| **arco** (`segment.arc`) | Nome do que se aprende num Trecho, em linguagem de vida ("Olhar com atenção"). Obrigatório. Aparece no cabeçalho da fase quando não há lugar, e na Formatura. |
| **destino do Trecho** (`segment.destination`) | Frase de capacidade do Trecho, com as regras de RN-161 ("Conferir se uma oferta vale a pena"). Opcional. |
| **minimapa** | Disco de atalhos da camada do planeta: a casa e um ponto por marco (RF-65 CA9). Na interface, nunca "minimapa"; o nome acessível é o de CA9. |
| **nome de trabalho** | Nome usado só em documentos para falar de um Dia antes do título final ("Casa da Escuta"). Nunca vai a `content/` nem à interface. |

### 4.2 Verbetes alterados

| Termo | Texto novo (só o que muda) |
|---|---|
| **casa** | Acrescentar: "Na interface, **'Casa'**, com maiúscula, como nome próprio do centro do Mapa ('Você está em Casa', 'Você voltou para Casa'). No botão, 'Voltar para casa' (decisão DF-10, texto exato) **[V `plain_language`]**: E-80 decide se o botão passa a 'Voltar para Casa'. 'Casa' nunca é nome de porta, de Trecho, de Região nem de Dia (RN-178)." |
| **Parada** | Acrescentar: "Na vista da Região, é desenhada como porta, com placa (RF-61)." |
| **Trecho** | Acrescentar: "Tem `arc` (obrigatório), `place` e `destination` (opcionais) (RN-177). Na interface, '{Ordinal} fase · {lugar ou arco}', com o ordinal por extenso ('Primeira', 'Segunda'), nunca algarismo (I5)." |
| **Formatura** | "Tela que aparece quando todos os Dias de 1 a `day_count` da Trilha estão no manifesto e feitos (RF-62). Oferece, com o mesmo peso e nesta ordem, 'Seguir sem o app', 'Escolher outro caminho' e 'Abrir o Caderno'. É local. **Formatura com ação relatada** (RF-38) é outra coisa: indicador com Conta, pausado até P9. RF-35 é o registro com Conta da escolha feita na Formatura de Renovar a Mente (§5.4)." |
| **Fim natural** | Título "Você voltou para Casa" (DF-10); em `replay`, "Você jogou de novo". |
| **tela de entrada** | Acrescentar: "Tem um botão principal, 'Experimentar uma situação', e dois links: 'Ver o Mapa primeiro' e 'Já tenho conta' (RF-01)." |

### 4.3 Colisões resolvidas

- **"Casa da Escuta", "Casa do Cuidado", "Casa de Quem Vem Depois", "Escola da Feira".** São nomes de trabalho da proposta. "Casa" já é o centro do Mapa (3.2.1 §4.3). Na interface e em `content/`, a placa diz o título do Dia: "Perguntar antes de concluir", "Oferecer ajuda e ouvir a resposta", "Deixar pronto para quem chega". O lint recusa "Casa d…" no início de título (RN-178). "Escola da Feira" não é nome de nada: o lugar é "A feira" (RN-177).
- **"porta"** × **"Prova de porta"** × **"a porta" da proposta** (tela de entrada): ver o verbete **porta**.
- **"Pular" na Abertura.** A proposta (T5) e DF-14 dizem "Abertura pulável". Pela I49 e pelo Padrão de F-M1 (a), a Abertura tem um botão só, "Começar a lição", que passa adiante sem registro; "pulável" quer dizer isso. Não existe botão "Pular" na Abertura enquanto F-M1 não mudar.

### 4.4 Termos proibidos (acréscimos)

| Escopo | Termos |
|---|---|
| Título de Dia, `place`, `arc`, `destination`, título de Trilha, nome de Tesouro | Os de RN-178 (fonte, tradição, figura, referência, "Casa d…") |
| Interface | "Voltar ao Mapa", "Voltar ao mapa", "Começar agora", "Lição concluída" (como título do Fim natural) |

---

## 5. Invariante e requisitos funcionais

### 5.1 I62 · Placa sem fonte (novo) · Nível 0

"Nenhuma placa de porta, cabeçalho de fase, cartão de Região, cartão de lugar, cartão de Hoje, botão 'Continuar: {…}', linha da lista acessível do Mapa ou tela de Formatura mostra fonte religiosa (livro, capítulo, versículo, tratado ou nome de tradição), nome de figura de fé ou de sábio judeu, retrato ou dito. A fonte só aparece dentro do Dia: na Abertura (RF-59) ou no Bloco opcional. Vale para Perfil adulto e de menor, com a Moldura ligada ou desligada."

- **Teste (J6 base):** renderização da rua, do Mapa, de Hoje e da Formatura com uma fixture cujo Dia tem Abertura `biblia` e outra com Abertura `judaica`: o DOM não contém a `reference` (nem o padrão `\d+:\d+`), o nome do livro, o `figure`, o `retelling` nem o `context_line`.
- **Teste (J11):** lint de RN-178 sobre os campos de título.
- Reforça I44, I55, I59 item 3, F-05 e §8.5 regra 16 (Mapa sem `Opening`).

### 5.2 RF alterados: entrada e volta

**RF-01 · Tela de entrada (alterado, DF-9) · F**
A tela mostra, nesta ordem, no máximo **quatro blocos de texto**:
1. Título: "Aprenda coisas que ajudam na vida."
2. Segunda linha: "Contas, dinheiro, golpes, direitos e emoções, em minutos por dia. Você sai de Casa, pratica e volta com uma ferramenta."
3. Identidade (RF-01 CA5; texto de partida de d1).
4. Gratuidade e dados, numa linha: "Grátis para sempre. Não vendemos seus dados." **[V `plain_language`]**

Depois: o botão principal **"Experimentar uma situação"**; o link **"Ver o Mapa primeiro"**; o link "Já tenho conta"; e, como hoje, "Preciso de ajuda agora" (RN-162).
- CA2 (reescrito): nenhuma requisição de rede leva dado pessoal antes do toque em "Experimentar uma situação" ou em "Ver o Mapa primeiro".
- CA5 (ampliado): os blocos 1, 2 e 4 vêm de `content/ui/entrada.yaml`, com assinatura `plain_language`; o bloco 3, com `biblical_evangelical` e `jewish`, como já previsto. Até as assinaturas, `draft`: o preview mostra com a faixa; o build de produção falha (RN-59).
- CA6 (novo): um só botão com estilo principal. "Ver o Mapa primeiro" e "Já tenho conta" têm estilo de link e alvo ≥ 48 px. Teste de componente em J6d.
- CA7 (novo): os quatro blocos cabem sem rolagem num celular de 360 × 640, com a letra padrão; com letra grande, rolam **[H]**.

**RF-02 · Modo visitante (alterado, DF-9) · F**
"Experimentar uma situação" leva, nesta ordem, a: (1) declaração de idade (RF-04); (2) tela 1 do onboarding (RF-03); (3) Dia 1. Com a declaração já feita no Perfil ativo, leva a Hoje.
"Ver o Mapa primeiro" leva ao Mapa, com o viajante em Casa (RN-158). Não mostra a declaração nem o onboarding nessa hora. A declaração e a tela 1 aparecem antes da primeira Lição que a pessoa abrir, por qualquer caminho (porta da rua, "Continuar", Hoje, URL de Dia).
- CA1 a CA4: como estão.
- CA5 (novo): o Mapa aberto por "Ver o Mapa primeiro" não cria Perfil e não grava nada até a declaração **[V código]**; mostra o estado de zero fatos (com a frase do ciclo, RF-69).
- CA6 (novo): E2E de I17 pelo caminho do Mapa: entrada → "Ver o Mapa primeiro" → Região → porta → "Entrar" → a declaração aparece; [Tenho menos de 18] não chega a nenhuma Lição. Teste em J6d.

**RF-04 · Confirmação de idade (alterado) · F**
Item 1 passa a: "**Antes da primeira Lição**, por qualquer caminho (depois de 'Experimentar uma situação', ou ao abrir o primeiro Dia depois de 'Ver o Mapa primeiro'): …". O resto como está.

**RF-54 · Fim natural (alterado de novo, DF-10) · F**
Título **"Você voltou para Casa"**; em `replay` (RF-55), "Você jogou de novo". Depois: "Você praticou: {Competências}"; Folhas novas; Descoberta; Tesouro (no Dia do Guardião). Um botão: **"Voltar para casa"**, que abre a tela de volta (RF-60). Embaixo, a frase "Por hoje está bom? Até a próxima." (texto, não botão).
- CA5 (3.2.1, mantido): o Fim natural **não** contém o cartão "Agora, fora da tela". O cartão fica só na tela de volta (IM-14). O código atual diverge (C-2).
- CA6 (novo): nenhuma tela do app mostra "Voltar ao Mapa" nem "Voltar ao mapa". O link de voltar no topo do Dia, antes do Fim natural, também diz "Voltar para casa" e abre o Mapa em Casa (RN-158). Teste de texto em J6 base.
- CA7 (novo): o título e o botão juntos ("Você voltou para Casa" + "Voltar para casa") passam pelo teste de papel E-49. Se metade ou mais das pessoas ler os dois como contradição, E-80 propõe outro texto ao fundador **[H]**.
- Bloco de fé nesta tela: **não** (DF-17; §10).

### 5.3 RF-61 · Região por dentro: a rua (reescrito, DF-11)

**Entrar.** A pessoa entra numa Região: tocando na Região no Mapa plano; tocando no item da lista; ou tocando em **"Entrar"** no cartão "Você chegou" da camada do planeta. Os três caminhos abrem a vista da Região, **nunca** um Dia (DF-10). Entrar na Região não troca a Trilha ativa. Abrir a Região ao parar perto do marco, sem toque, não está decidido (C-3): o padrão é o toque em "Entrar".

**Topo.** "‹ Casa" (volta ao Mapa em Casa); símbolo, nome e cor da Região; o destino da Região como manchete; embaixo, "Faltam N paradas para o fim deste caminho." (`data-remaining`, I58). Se `remainingStops(path) = 0` e há Dia sem pack, a linha diz "Você fez todas as paradas abertas deste caminho. As outras estão sendo preparadas." **[V `plain_language`]**, sem algarismo. A fala de chegada do Guia, se houver, com a Moldura ligada (3.2.1).

**Rua.** Uma rua contínua, nesta ordem:
1. **Praça**, com "Você está aqui". O viajante está na praça ao entrar.
2. **Fases**, na ordem dos Trechos. Cabeçalho: "{Ordinal} fase · {lugar, ou arco se não há lugar}", com o ordinal por extenso; embaixo, o destino do Trecho, se houver (RN-177).
3. **Portas**, na ordem dos Dias dentro de cada fase. Numa fase com pelo menos um Dia no manifesto, todo Dia da fase é uma porta; o Dia sem pack mostra "Em breve" e não tem "Entrar" (RF-09). Numa fase sem nenhum Dia no manifesto, o cabeçalho e uma linha, "Esta fase ainda está sendo preparada.", sem portas **[V c]**.
4. **Porta do Guardião**, a última da sua fase: "Guardião · {título}" e "Ao concluir, você guarda: {Tesouro}" (RF-44, I40).
5. **Caminho sugerido:** seta com esse rótulo, da praça até a porta da Parada `suggested` de `projectMap`. Só na Região da Trilha ativa e só se existe Parada `suggested`. Nas outras Regiões, nenhuma seta (a marca "Sugerida" é única, RN-114); "Continuar" continua (item 3 de "Toque e ação").

**Placa.** O título do Dia; o estado em texto e forma ("feita" ✓, "em andamento" ◐, "nova" ○; "Em breve" sem forma); nunca só cor. Nunca número do Dia (I5) nem fonte (I62).

**Toque e ação** (3.2.1, com os nomes novos).
1. Tocar numa porta leva o viajante até ela e mostra **"Entrar"**. "Entrar" torna a Trilha da Região a Trilha ativa (RF-58) e abre o Dia.
2. Setas levam o viajante à porta anterior ou seguinte, sem abrir nada.
3. "Continuar: {título da Parada}" fica embaixo da rua, como na 3.2.1 (na Região ativa, a `suggested`; nas outras, a de `suggestNextDay` calculada sem gravar).
4. "Voltar para casa" fica sempre visível.
5. Posição do viajante: só em memória da tela.

**Critérios** (CA1 a CA6 da 3.2.1 continuam; "Parada" se lê "porta").
- CA7 (novo): o conjunto de portas no DOM é igual ao conjunto de Dias das fases com pelo menos um Dia no manifesto; cada porta tem `data-day`; nenhum elemento com papel de porta existe sem Dia. Propriedade em J6 base, com catálogos gerados.
- CA8 (novo): no máximo uma seta "Caminho sugerido" em todo o Mapa; ela aponta para a Parada `suggested`; não há seta em Região de Trilha não ativa nem quando não há `suggested`. Teste em J6 base.
- CA9 (novo, DF-10): tocar em "Entrar" no planeta e tocar na Região no Mapa plano mostram a vista da Região e não navegam para `/day/*`. E2E em J6 base (plano) e J12a (planeta).
- CA10 (novo): nenhum dígito fora de `data-remaining` na vista da Região (I5): ordinais por extenso, porta sem número do Dia. Teste em J6 base.
- CA11 (novo): I62 (placa sem fonte). Teste em J6 base.
- CA12 (novo): com Modo calmo ou `prefers-reduced-motion`, a mesma rua, a seta parada, zero `requestAnimationFrame` (I28). Teste em J6 base.
- CA13 (novo): com `frame_off`, a lista de RF-56. Teste em J6 base.
- CA14 (novo): o estado de cada porta é o de `projectMap`; a rua não lê `lib/local/**` (§8.5 regra 13). Teste de fronteira em J6 base.

### 5.4 RF-62 e RF-35 · Formatura (D7)

**RF-62 · Destino, fases e Formatura da Trilha (alterado)**
- A Formatura aparece quando **todos os Dias de 1 a `day_count`** da Trilha estão no manifesto do artefato e feitos. Com Dia sem pack, não há Formatura: a Região mostra a linha de "paradas abertas" (§5.3).
- Texto: "Você terminou {Região}. Estas ferramentas ficam com você:", a lista dos Tesouros guardados da Trilha, e a linha dos arcos dos Trechos ligados por "→" ("Olhar com atenção → Escolher como agir → Cuidar na prática").
- Três botões, com o mesmo peso e nesta ordem: "Seguir sem o app", "Escolher outro caminho", "Abrir o Caderno". Sem selo, porcentagem, "100%" ou brilho de prêmio (RN-175). Nenhuma escolha é gravada nem enviada enquanto não houver Conta.
- CA5 (novo): fixture com manifesto parcial (Dias 1 a 8) e os oito feitos: sem Formatura; linha de "paradas abertas". Fixture com todos os Dias no manifesto e feitos: Formatura. Teste em J6 base.
- CA6 (novo): a Formatura não mostra fonte (I62) nem número (I5).

**RF-35 · Formatura (alterado) · P**
RF-35 deixa de ser outra tela. Passa a ser: "Quando houver Conta (depois de P9, com E7 e E8), a escolha feita na Formatura de Renovar a Mente (RF-62) é gravada em `learning.graduation` (`user_id`, `choice`, `graduated_on`), sem texto. Os elementos do Dia 21 do piloto (releitura local da resposta aberta do Dia 1; 'o que mudou fora do app?', local, não enviada; mapa de apoio) entram na tela de RF-62 dessa Trilha, antes dos três botões." Pausado até P9. RF-38 ("formatura com ação relatada") fica como está.

### 5.5 RF-69 · Cartão de lugar (novo, DF-16) · F

O Mapa mostra um cartão de lugar, na base plana e na camada do planeta:
- Em Casa: "Você está em Casa" e "Sua Árvore" (ou "Sua Árvore e o Jardim", quando o Jardim aparece). **Com zero fatos do Mapa** no Perfil (nenhum `day_started` nem `day_done` em nenhuma Trilha), ou sem Perfil, acrescenta a frase do ciclo: **"Daqui você sai para um lugar, pratica e volta com o que aprendeu."** **[V `plain_language`]**
- Perto de uma Região (planeta): "Você chegou", o nome e o destino da Região, e "Entrar" (RF-61).
- Andando (planeta): "Caminhando" e "Toque num lugar para ir até ele".
- Na lista acessível (`frame_off`), a frase do ciclo vai na linha de Casa, nas mesmas condições.

Critérios:
- CA1: a frase é derivada dos fatos; nada é gravado para mostrá-la ou escondê-la (nem "já viu"). Teste em J6 base: com fatos vazios, a frase aparece; com um `day_started`, não aparece; IndexedDB idêntico antes e depois.
- CA2: o cartão de lugar não mostra número, contagem, "X de Y", pontos nem marcas de progresso (I5, I55, I58). O cartão "Sua jornada" do código atual sai (C-1).
- CA3: a frase não aparece em Hoje, na Árvore nem na Região.
- CA4: o cartão não cobre a pílula de ajuda (I10) e tem `aria-live="polite"`.

### 5.6 Outros RF alterados

**RF-56 · Moldura desligável (linhas novas na tabela da 3.2.1)**

| Elemento | Moldura ligada (braço "jogo") | `frame_off` (braço "jornada sóbria") |
|---|---|---|
| Rua da Região | Praça, fases, portas, seta "Caminho sugerido" | Lista por fase, na ordem dos Dias; primeira linha "Caminho sugerido: {título}" em texto; sem praça desenhada |
| Cartão de lugar e frase do ciclo | No Mapa | Na linha de Casa da lista |
| Minimapa | Só com a camada do planeta | Não aparece |
| Destino do Trecho e arco | Na rua | Na lista, sob o cabeçalho da fase (é conteúdo) |

**RF-65 · Camada do planeta (acréscimo, DF-17, D4)**
- CA9 (novo; padrão até F-P2): **minimapa.** Disco pequeno no canto, com a casa, um ponto por marco de Região e, se houver Encontros, um por figura. Tocar num ponto leva o viajante até lá, como tocar no marco. Sem estado de Parada, sem "Sugerida", sem número, sem nome de figura de fé em texto visível. Nome acessível: "Atalhos do planeta: toque num lugar para ir até ele" **[V c]**. Existe só com a camada do planeta; na base plana e na lista, não. Não cobre a pílula (I10). Não grava nada. Teste em J12a: DOM do minimapa igual com 0 e N fatos; IndexedDB idêntico depois de tocar.

**RF-67 · Encontros (alterado, DF-17, D5)**
- CA5 (alterado; padrão até F-P1): no artefato `fase0`, `ENCOUNTERS=off` e `ENCOUNTERS_FAITH=off` nos dois braços, para testar a jornada sem ruído. Se o fundador decidir o contrário, volta o CA5 da 3.2.1 (filósofos só no braço "jogo").

**RN-164 · Camada do planeta (confirmada, DF-10):** "'Entrar' abre a Região (RF-61, em plano)" fica sem mudança e ganha o teste de RF-61 CA9.

---

## 6. Regras de negócio

**RN-177 · Trechos: lugar, arco e destino (nova, DF-15)**

```yaml
segments:
  - id: primeiro-trecho
    days: [1, 8]
    boss_day: 8
    treasure: como-ler-uma-promocao
    place: "A feira"                                   # opcional; ≤ 4 palavras [H]
    arc: "Olhar com atenção"                           # obrigatório; ≤ 5 palavras [H]
    destination: "Conferir se uma oferta vale a pena"  # opcional; regras de RN-161
  - { id: segundo-trecho, days: [9, 15], arc: "Escolher como agir" }
  - { id: terceiro-trecho, days: [16, 21], arc: "Cuidar na prática" }
world:
  kind: como_eu_penso
  destination: "Cuidar do dinheiro e da cabeça com calma"
```

- **Migração:** o campo atual `title` do Trecho sai. `"A feira: olhar com atenção"` vira `place` + `arc` **[V código]**.
- **Manifesto:** `paths[code].segments[].{place?, arc?, destination?}`. `arc` é opcional no manifesto (compatibilidade); obrigatório no `content:check`. `PACK_FORMAT` continua 2.
- **Assinatura:** `plain_language` para `place`, `arc`, `destination` e `world.destination`, pelo mesmo mecanismo de RN-161. Os textos de DF-15 entram como `draft` **[V `plain_language`]**.
- **Lints:** RN-141, RN-161 (para `destination`), RN-178, §2.4.
- **Leituras pedidas (E-74):** "Conferir se uma oferta vale a pena" fala só de compra, e o Trecho 1 tem os Dias 3 e 6 (emoção) e 7 (pausa): c confere no teste de papel se isso confunde **[H]**. "da cabeça", no destino da Região, pode soar como promessa de saúde mental: r lê **[V r]**.
- Testes em J11: fixture sem `arc` falha; fixture com `place` de 5 palavras falha; fixture com "vencer" em `destination` falha; manifesto leva os três campos.

**RN-178 · Placa sem fonte: lint (nova, I62, DF-11)**
O `content:check` recusa, nos campos `title` de Dia, `segments[].place`, `arc`, `destination`, `world.destination`, `title` de Trilha e `title` de Tesouro:
(a) nome ou abreviação de livro de `content/lint/books.yaml`;
(b) o padrão de referência `\d+:\d+`;
(c) as formas de `content/lint/persons.yaml` (RN-168);
(d) os termos de tradição, por palavra inteira e sem distinção de acento: "Torá", "Talmud", "Mishná", "Midrash", "Bíblia", "Evangelho", "Escritura", "Cabala", "Cabalá", "Avot", "Pirkei", "rabino", "Rabi", "profeta", "apóstolo", "salmo";
(e) "Casa da", "Casa de", "Casa do", "Casa das", "Casa dos" no início do texto.
- Fixtures **aceitas**: "Contas de cabeça", "A promoção que engana", "Perguntar antes de concluir", "Deixar pronto para quem chega". Fixtures **recusadas**: "Casa da Escuta", "Ben Zoma e a escuta", "A feira de Levítico", "Lucas 10 na prática".
- O componente da porta renderiza só `title`, estado, rótulo de Guardião e título do Tesouro (CA11 de RF-61).
- Testes em J11 (lint) e J6 base (componente).

**RN-179 · Três Dias reservados em Renovar a Mente (nova, DF-12)**

| Nome de trabalho | Título (placa) | Trecho | Lugar provisório **[H]** | Fonte, dentro do Dia | `tradition`, voz | `review_domains` mínimos | Leituras do conselho |
|---|---|---|---|---|---|---|---|
| Casa da Escuta | "Perguntar antes de concluir" | 2 | Dia 13 (sai "Movimento seguro", que espera CREF e médico) | Ben Zoma, Pirkei Avot 4:1, em tradução livre escrita por pessoa e assinada (I15: este documento não traz tradução) | Abertura `judaica`, `narrator`, sem figura | `jewish` (Veto), `plain_language` | q (comunicação), t |
| Casa do Cuidado | "Oferecer ajuda e ouvir a resposta" | 3 | Dia 19 (sai "Feijão da semana", que espera nutricionista) | O bom samaritano, Lc 10:25-37 | Bloco opcional (História); Abertura `biblia` só com referência contida (ex.: Lc 10:30-37), `narrator` | `biblical_evangelical`, `plain_language` | d2, hb, r, q |
| Casa de Quem Vem Depois | "Deixar pronto para quem chega" | 3 | Dia 20 (junta com a Missão "ensinar alguém"; o caso de `discernment` e a História de Pedro vão para outro Dia em E-73) | Choni e a alfarrobeira, Taanit 23a, só a primeira metade (RN-180) | Abertura `judaica`, `narrator`, sem figura | `jewish` (Veto), `plain_language`, `mental_health` | t, d1, r |

Regras:
1. **Agora:** os três Dias entram em `content/days/renovar-a-mente/NN.yaml` com o número provisório acima, `status: draft`, Núcleo, Missão e Abertura escritos por pessoa, olhando a fonte (I15). O build de produção não os publica; os artefatos `family` e `fase0` também não, sem as assinaturas. Na fatia da fase 0, a porta aparece "Em breve" (RF-09).
2. **Grade:** os números são reserva, não decisão. A grade dos Dias 9 a 21 é de n, com a, p e q (E-73), a partir de f §4.2. Os Dias 5, 12, 15 e 16 não saem (pré-requisitos de perdão, §9.4). O total continua 21 Dias. Trocar um número de Dia `draft` não exige migração (não há fato de Dia `draft` fora do preview).
3. **Uma unidade de fé por Dia (I50).** No Dia de Escuta e no Dia de Quem Vem Depois, a unidade de fé é a Abertura `judaica`; o Dia não tem Bloco opcional com texto do Novo Testamento nem termos de RN-89 (RN-152). No Dia do Cuidado, a unidade é a História de Lc 10 no Bloco opcional; a Abertura de fé, se houver, tem referência contida na do Bloco.
4. **I52.** Os três Dias não levam `topics` `perdao`, `emocao`, `relacao`, `luto` nem `corpo`, nem `sensitive_flags`, enquanto tiverem Abertura de fé. Se q ou r classificarem um deles como `relacao` (E-77, E-78), a Abertura vira `evolum`; a fonte judaica sai daquele Dia (não há Bloco judaico fora de §6.10); a fonte bíblica do Cuidado fica só no Bloco opcional.
5. **Missões (I21, RN-36).** Cada Missão tem Variante sem custo, sem sair de casa e sem contato obrigatório. Na do Cuidado, "ouvir a resposta" inclui aceitar um "não" sem insistir **[V r, q]**.
6. **Nenhum dos três é Guardião** (§11 item 27: Guardião nunca em Dia de cuidado). Nenhum é Região nova. Nenhum entra em Trilha com Faixa de menor (FJ-01, I37).
7. Ben Zoma e Choni nunca aparecem como figura nem como Voz da fonte nestes Dias (t, DF-2, I59 item 1: a história de Choni é narrada, não é dito dele).
- Testes em J11: os três passam no `content:check` como `draft`; nenhum vai ao pack de `family` ou `fase0` sem as assinaturas; fixture com Abertura `judaica` e História do Novo Testamento no mesmo Dia falha (RN-152); fixture com Abertura de fé e `topics: [relacao]` falha (I52).

**RN-180 · Choni (nova, DF-13)**
1. **Forma:** Abertura `tradition: judaica`, `voice: narrator`, sem `figure`. Rótulo gerado: "Talmud Babilônico, Taanit 23a". `retelling` em tradução livre, com "(trecho)" (AB-09). `context_note` (nunca no DOM) registra o recorte.
2. **Recorte:** só a primeira metade. O texto termina no neto do velho colhendo as alfarrobas. Nenhum campo do Dia (Abertura, Núcleo, Missão, pistas, Descoberta) fala do sono como castigo, da solidão de Choni, do pedido de morte nem do ditado "ou companhia, ou morte".
3. **Lint (Nível 0):** no Dia com `opening.reference` em Taanit 23a, o `content:check` recusa "morte", "morrer", "morreu", "pediu para morrer" e "companhia, ou" em `retelling`, `context_line`, `bridge` e `hook`. Fixture em J11.
4. **"Onde ler"** mostra a referência ampliada, e quem lê o texto inteiro encontra o final. r lê esse risco junto com o recorte (E-76) **[V r]**.
5. **Condições, todas:** (a) F-10: Revisor judeu nomeado; (b) aprovação escrita `jewish` do recorte, sob Veto, depois de ouvir t e d1; (c) aprovação `mental_health` (r) do tratamento do final. Até as três, `draft`. Se o Revisor judeu vetar ou r recusar, o Dia fica com a capacidade e Abertura `evolum`; Choni sai. Outra fonte no lugar dele exige decisão nova.

**RN-181 · Levítico 19:35-36 (nova, DF-14; altera RN-154)**
1. **Onde:** Dia 2 de Renovar a Mente (padrão de n). O Dia 1 mantém Rm 12:1-2 **[D2]**, que dá nome à Trilha (RN-154). O Dia 8 nunca (I52); a Abertura do Dia 8 continua `evolum`.
2. **Unidade de fé (I50):** o Bloco opcional do Dia 2 (História de José, Gn 41:33-36; "chave a definir", E-20) passa a declarar Lv 19:35-36 como Versículo-chave em `references` **[V código: a chave está em `references`]**. Só se o EVG e hb aceitarem o encaixe como honesto (RN-149): medida justa com o próprio dinheiro, ao anotar os gastos (E-75).
3. **Se aceitarem:** a Abertura de fé do Dia 2 passa a ser Lv 19:35-36 (`tradition: biblia`, `voice: narrator`, `review_domains: {biblical_evangelical, plain_language}`). Gn 41:35-36 sai da Abertura e fica na História. **Se recusarem:** o Dia 2 fica como em RN-154; Lv 19:35-36 fica `draft`, sem Dia, e a escolha volta ao fundador (Dia 1 exigiria trocar Rm 12:1-2) **[F] F-P5**.
4. **Forma:** sem Voz da fonte (no texto, Deus fala em primeira pessoa, I59 item 1). O rótulo é o gerado de `biblia` ("Na Bíblia", "Levítico 19:35-36"). "Torá" não entra no rótulo sem leitura `jewish` **[V hb, `jewish`]**. O `retelling` pode cortar o v. 36b, com "(trecho)".
5. **"Pulável":** um botão, "Começar a lição" (I49; §4.3).
- Testes em J11: fixture do Dia 2 com Abertura Lv 19:35-36 e Bloco sem Lv em `references` falha (I50); com a chave, passa; fixture com Lv 19 no Dia 8 falha (I52).

**RN-182 · Frase "sem pista" no Guardião (nova, D8) · desligada**
- **Padrão:** a frase não existe no código até o responder (E-71).
- **Se o aprovar:** "Você resolveu este caso sem pista." aparece no Fim natural do Guardião quando, na tentativa atual, nenhuma pista foi aberta e a primeira resposta de cada slot da moldura está certa. Calculada em memória da tela; nada gravado. Mesmo tamanho e cor do resto do texto; sem som, sem animação, sem ícone. Não muda Tesouro, Árvore, Caderno, Parada nem Formatura (I3, I40). Quem usou pista ou "Não sei" não vê frase de falta. Nunca em Perfil de menor **[H]**.
- **Pergunta para o:** uma frase que só aparece com acerto e sem pista é retorno descritivo (como o retorno de RF-11) ou recompensa por desempenho (I40, I3)? n lê como retorno, mas não decide.

---

## 7. Conteúdo

### 7.1 Renovar a Mente depois desta revisão

| Trecho | Interface | Dias | Guardião | Novos `draft` |
|---|---|---|---|---|
| 1 | "Primeira fase · A feira"; destino "Conferir se uma oferta vale a pena" | 1–8 | Dia 8, "A promoção que engana" → Tesouro "Como ler uma promoção" | Dia 2: Abertura Lv 19:35-36, se E-75 aceitar (RN-181) |
| 2 | "Segunda fase · Escolher como agir" (até haver lugar, F-P4) | 9–15 | Nenhum até a grade (E-73) | Dia 13 **[H]**: "Perguntar antes de concluir" |
| 3 | "Terceira fase · Cuidar na prática" (até haver lugar, F-P4) | 16–21 | Nunca (Dia 16, perdão) | Dia 19 **[H]**: "Oferecer ajuda e ouvir a resposta"; Dia 20 **[H]**: "Deixar pronto para quem chega" |

Destino da Região: "Cuidar do dinheiro e da cabeça com calma" (`draft`, E-74).

### 7.2 Fila dos Revisores (acrescenta a §10.2 item 1 da 3.2.1)

Depois de E-40 e E-41, nesta ordem: texto da entrada (E-79); destinos, lugar e arcos (E-74); frase do ciclo (E-80); Lv 19:35-36 no Dia 2 (E-75); só depois os três Dias novos (E-76 a E-78), que não estão na fatia.

---

## 8. Dados e arquitetura

- **Servidor:** nada muda. Nenhuma migration.
- **Aparelho:** nenhuma store nova. Nenhuma preferência nova (a frase do ciclo vem dos fatos; a posição na praça vive em memória).
- **Manifesto:** `paths[code].segments[].{place?, arc?, destination?}` (RN-177). `PACK_FORMAT` continua 2.
- **Conteúdo:** `content/ui/entrada.yaml` ganha `title`, `second_line` e `free_and_data` (RF-01 CA5). `content/lint/tradition-terms.yaml` (RN-178 d). `content/paths/renovar-a-mente.yaml` com RN-177.
- **Rota:** nenhuma. A vista da Região continua estado de `/learn`, sem a Trilha na URL (RN-111, 3.2.1).
- **Flags:** `ENCOUNTERS` passa a `off` no `fase0` (padrão de F-P1), em `content/review-config.yaml`.
- **Fronteiras:** §8.5 regra 13 vale para `apps/web/lib/screens/region/**` (a rua não importa `lib/local/**`; recebe `MapState` por props). Regra 16 (sem `Opening` no Mapa) vale para `region/**`.

---

## 9. Testes e etapas

### 9.1 Mudanças de teste

| # | Mudança | Teste | Arquivo | Etapa |
|---|---|---|---|---|
| T1 | Nome do botão de entrada | `getByRole("link", { name: "Experimentar uma situação" })` no lugar de "Começar agora"; RF-01 CA2 com o nome novo | `e2e/smoke.spec.ts`, `lesson.spec.ts`, `tree.spec.ts`, `xp-frozen.spec.ts` | **J6d** |
| T2 | Link "Ver o Mapa primeiro" | E2E: entrada → link → `/learn` em Casa, sem declaração; frase do ciclo visível; abrir um Dia mostra a declaração; [Tenho menos de 18] não chega a Lição (RF-02 CA6, I17) | novo `e2e/entry.spec.ts` | **J6d** |
| T3 | Título, segunda linha, quatro blocos | Componente: texto e ordem; um só botão principal (RF-01 CA6); build de produção falha sem as assinaturas (RN-59) | `smoke.spec.ts`; teste do build | **J6d**; J13 (build) |
| T4 | "Você voltou para Casa" | Título do Fim natural de Lição e de Guardião; "Você jogou de novo" em `replay` | `e2e/helpers.ts`, `boss.spec.ts`, `lesson-fixtures.spec.ts`, `xp-frozen.spec.ts` | **J6 base** (RF-54) |
| T5 | "Voltar para casa" | Botão do Fim natural e link do topo do Dia; varredura de texto: nenhuma tela com "Voltar ao Mapa" ou "Voltar ao mapa" (RF-54 CA6) | `boss.spec.ts`, `map.spec.ts`, novo caso em `smoke.spec.ts` | **J6 base** |
| T6 | Fim natural sem cartão da Missão | O Fim natural não contém "Agora, fora da tela"; a tela de volta contém (RF-54 CA5, RF-60) | `lesson.spec.ts`, `boss.spec.ts` | **J6 base** (hoje falha: C-2) |
| T7 | Região ao "Entrar" | Plano: tocar na Região mostra a rua, URL continua `/learn`, nenhuma navegação a `/day/*`; planeta: "Entrar" idem (RF-61 CA9) | `map.spec.ts`; novo caso em `e2e/planet.spec.ts` | **J6 base** (plano); **J12a** (planeta) |
| T8 | Placa sem fonte | Componente com fixture de Abertura `biblia` e `judaica`: DOM da rua, do Mapa, de Hoje e da Formatura sem `reference`, livro, `figure`, `retelling` (I62); lint RN-178 com fixtures | testes de componente de `region/`; `content:check` | **J6 base**; **J11** (lint) |
| T9 | Portas = Paradas; uma seta; sem dígito | Propriedade (RF-61 CA7, CA8, CA10) | teste de `region-view` | **J6 base** |
| T10 | Frase do ciclo | Com zero fatos aparece; com um `day_started` some; IndexedDB idêntico (RF-69 CA1); sem "Sua jornada" nem pontos de progresso fora da Região (CA2) | `map.spec.ts`, componente | **J6 base** |
| T11 | Formatura | Manifesto parcial: sem Formatura, linha de "paradas abertas"; manifesto completo: Formatura com três botões de mesmo peso (RF-62 CA5, CA6) | componente | **J6 base** |
| T12 | Trechos | Fixtures de RN-177 | `content:check` | **J11** |
| T13 | Três Dias `draft` | Fixtures de RN-179 | `content:check` | **J11** |
| T14 | Choni | Lint de RN-180 item 3 | `content:check` | **J11** |
| T15 | Lv 19:35-36 | Fixtures de RN-181 | `content:check` | **J11** |
| T16 | Minimapa | DOM igual com 0 e N fatos; ausente na base plana e na lista; IndexedDB idêntico (RF-65 CA9) | `planet.spec.ts` | **J12a** |
| T17 | Encontros no `fase0` | Build do `fase0` sem o chunk de Encontros (RF-67 CA5) | teste de bundle | **J13** |

### 9.2 Plano J (linhas que mudam)

| Etapa | O que entra com a 3.2.2 | Condição |
|---|---|---|
| **J0** | 3.2, 3.2.1 e 3.2.2 incorporadas ao documento principal; `AGENTS.md` (I62; "Começar agora" e "Voltar ao Mapa" fora); `decisoes-do-fundador.md` com DF-9 a DF-18 a assinar (pelo fundador) | Já |
| **J6 base** | RF-54 (CA5 a CA7), RF-61 (rua, CA7 a CA14), RF-62 (CA5, CA6), RF-69, I62 (componente), RF-56 (linhas novas); T4 a T11 | Depois de J3. Merge de "faltam N" e destino em artefato só depois de DF-1 assinada (D10) |
| **J6d** (nova, faixa crítica) | Tela de entrada e caminho do Mapa: RF-01, RF-02, RF-04 item 1; T1 a T3 | Merge depois de DF-9 assinada (E-72) |
| **J11** | RN-177, RN-178, RN-179, RN-180, RN-181; textos E-74, E-75; T12 a T15 | Já; publicar só com as assinaturas |
| **J12a** | RF-61 CA9 no planeta; RF-65 CA9 (minimapa); T7 (planeta), T16 | P1; depois de J6 base |
| **J13** | `ENCOUNTERS=off` no `fase0`; T17 | Depois de J8 |
| **J14** | H-J1 a H-J5 no pré-registro (§9.3) | Já (documentos) |

### 9.3 Hipóteses para a fase 0 (proposta §5.5) **[H]**

Observação em papel, sem tempo de tela, sem fé e sem tamanho da Árvore (I46, I49).
- **H-J1 · Primeiro minuto.** Depois da entrada, a pessoa diz com as próprias palavras para que serve o app e toca no primeiro passo sem ajuda. *Derruba:* metade ou mais precisa de instrução do Facilitador.
- **H-J2 · Orientação.** Na rua, a pessoa aponta o destino e a próxima porta, e volta para Casa. *Derruba o planeta:* alguém não acha a Região em 10 s, ou relata tontura (P-g5).
- **H-J3 · Transferência.** No Guardião, a pessoa resolve o caso diferente e explica a escolha. *Revisar o Dia 8:* a maioria acerta o Aquecimento e não explica o Guardião.
- **H-J4 · Volta da Missão.** Quando houve ocasião, a pessoa fez ou tentou e contou. *Revisar a Missão:* ninguém lembra dela na semana seguinte.
- **H-J5 · Sóbria × jogo.** No braço "jogo", a pessoa acha o destino e volta para Casa pelo menos tão bem quanto no "jornada sóbria". *Derruba:* o jogo orienta pior; então para a expansão do Mapa e corrige a entrada.

---

## 10. Fora de escopo (§11, linhas que mudam)

- **Item 46** (3.2.1): "Cabalá em qualquer lugar fora de §6.10, até PC-01, **inclusive um espaço de estudo da Cabalá** no Mapa ou na Região."
- **Novos:**
  47. Bloco de fé, versículo ou dito na tela de volta para Casa e no Fim natural (RF-54, I50).
  48. Porta, placa ou construção com placa que não seja um Dia; Parada de exemplo (RF-61 CA7).
  49. Região, Trecho, Dia ou porta chamados "Casa …" (RN-178).
  50. Tela "Chegada a Casa" e qualquer tela de boas-vindas entre a declaração e o Dia 1 (DF-9, DF-16).
  51. Ação de lugar, evolução do viajante e dupla no Círculo, até decisão (proposta §4.3, §6.1 itens 5 a 7).

---

## 11. Achados no código (sem commit; para o e para o PR) **[V código]**

| # | Onde | O que diverge | O que fazer |
|---|---|---|---|
| **C-1** | `world/world.tsx` (`JourneyCard`), usado em `planet/planet-layer.tsx` | "Sua jornada" desenha pontos feito/total fora da Região, em Casa e no planeta. Fere I5, I55 e I58 ("faltam N" só dentro da Região; nunca "X de Y") | Sair do Mapa e do planeta. A contagem fica só em `data-remaining` na rua. **Bloqueia o merge de J6** |
| **C-2** | `lesson/lesson-end.tsx` | O Fim natural mostra o cartão "Agora, fora da tela" e "Ver a missão". Fere RF-54 CA5 (IM-14) | Mover o cartão para a tela de volta (RF-60), ou o fundador decide F-P6 |
| **C-3** | `planet/planet-layer.tsx` ("Entrar sem botão") | A Região abre ao parar na porta do marco, sem toque. Não está decidido | Padrão: só o toque em "Entrar" abre a Região. Abrir ao parar exige decisão e leitura de c |
| **C-4** | `day/day-world.tsx` | "Voltar ao mapa" no topo do Dia | "Voltar para casa" (RF-54 CA6) |
| **C-5** | `lib/copy/entry.ts` | Título + quatro linhas = cinco blocos; RF-01 permite quatro | Juntar gratuidade e dados numa linha |
| **C-6** | `planet/planet-layer.tsx` | "Você está em casa" (minúscula); sem a frase do ciclo | "Você está em Casa"; RF-69 |
| **C-7** | `content/paths/renovar-a-mente.yaml` | `title: "A feira: olhar com atenção"` | `place` + `arc` + `destination` (RN-177) |
| **C-8** | `region/region-view.tsx` | `next` cai para "primeira não feita" quando não há `suggested`; isso pode desenhar uma segunda sugestão | Seta só com `suggested` na Trilha ativa (RF-61 CA8) |
| **C-9** | `region/region-view.tsx` | A arte da rua sai de uma expressão regular sobre o código da Trilha (`/renovar|dinheiro|feira/`) | Ler de `world.kind` ou do `place` do Trecho; menor |

As mudanças já feitas que **seguem** esta revisão: botão "Experimentar uma situação"; título "Você voltou para Casa"; "Voltar para casa" no Fim natural e no planeta; "Entrar" no plano abre a Região (`learn-map.tsx`); `world.destination` de Renovar a Mente.

---

## 12. Pendências (não são do fundador)

| # | Pendência | Responsável | Bloqueia |
|---|---|---|---|
| **E-71** | o verifica esta revisão e responde RN-182 (frase "sem pista" × I3, I40) | o | J6d; RN-182 |
| **E-72** | Assinatura de DF-9 a DF-18 em `decisoes-do-fundador.md` | Fundador | Merge de J6d; código que contraria RF-01, RF-02 e RF-54 |
| **E-73** | Grade dos Dias 9 a 21 com os três lugares reservados (RN-179), a partir de f §4.2; destino de Pedro e do caso de `discernment` do Dia 20; Guardião do Trecho 2 | n, a, p, q (E-01) | Números finais dos três Dias |
| **E-74** | Textos de `place`, `arc`, `destination` e `world.destination`; leitura de "da cabeça" por r | `plain_language`, r, c | Publicar a rua com destino |
| **E-75** | Lv 19:35-36 como Versículo-chave do Bloco do Dia 2 (encaixe honesto) | EVG, hb, d2 | RN-181 |
| **E-76** | Choni: recorte (`jewish`, com t e d1) e final, inclusive o que "Onde ler" mostra (r) | `jewish` (F-10), t, d1, r | RN-180 |
| **E-77** | Ben Zoma (Avot 4:1): tradução livre; `topics` do Dia de Escuta | `jewish`, q, r | RN-179 linha 1 |
| **E-78** | Lc 10:25-37: forma (História e Abertura contida); `topics`; Missão sem contato e "ouvir um não" | EVG, d2, hb, r, q | RN-179 linha 2 |
| **E-79** | Texto da entrada: título, segunda linha, gratuidade (RF-01 CA5) | `plain_language`, EVG, `jewish` | E19; artefatos |
| **E-80** | Frase do ciclo; "Voltar para casa" × "Voltar para Casa"; leitura no teste de papel E-49 (RF-54 CA7) | `plain_language`, c | RF-69 em artefato |

Continuam: E-40 a E-70 (3.2.1). E-49 (teste de papel) ganha a rua e a entrada nova.

---

## 13. Decisões [F] abertas

1. **F-P1 · Encontros na fatia da fase 0 (D5).** Padrão: fora (`ENCOUNTERS=off` no `fase0`). Alternativa: filósofos no braço "jogo" (CA5 da 3.2.1).
2. **F-P2 · Minimapa (D4).** Padrão: atalho de RF-65 CA9. Alternativa: retirar.
3. **F-P3 · "Bairro que se acende" (D6).** Padrão: nada muda; só depois do conselho e só dentro da Região.
4. **F-P4 · Nomes de lugar dos Trechos 2 e 3 (D9).** Padrão: o cabeçalho usa o arco.
5. **F-P5 · Lv 19:35-36 se E-75 recusar o Dia 2.** Padrão: fica `draft`, sem Dia.
6. **F-P6 · Cartão da Missão no Fim natural (T8 da proposta, C-2).** Padrão: só na tela de volta (IM-14). Alternativa: juntar Fim natural e tela de volta numa tela só, o que reescreve RF-54 e RF-60.
7. **Continuam:** assinar DF-1 a DF-8 (E-68) e DF-9 a DF-18 (E-72); F-M1 + F-M2 (botão "Pular" na Abertura: hoje não existe); F-M10; F-M19; F-M5, F-M15, F-M16, F-M20; F-10; FJ-01; E-27.

Não são [F]: a placa sem fonte; o ordinal por extenso; a seta única; a regra da Formatura com manifesto completo; o lugar de Lv 19 no Dia 2 em vez do Dia 1; a reserva provisória dos Dias 13, 19 e 20. Se o fundador discordar, ele decide e eu reescrevo.

---

## 14. A voz do D2

- **Entram como [D2]:** RN-181 item 1 (Rm 12:1-2 fica no Dia 1, RN-154); RN-179 item 5 e E-78 (o bom samaritano sem moralismo e sem contato obrigatório; ajuda que ouve o "não").
- **O que só d2 pode confirmar:** E-75 (Lv 19:35-36 como chave do Bloco de José é encaixe honesto?); E-78 (forma do Lc 10 no Dia do Cuidado).
- **Tensão registrada:** dois dos três Dias novos têm fonte judaica (Ben Zoma, Choni) numa Trilha de identidade cristã declarada. Isso está dentro de DF-2 e de RN-152, sob Veto do Revisor judeu. d2 lê se o conjunto da Trilha mantém o equilíbrio de cânon (checklist de RN-149, D2-A13).

---

## 15. Registro da Revisão 3.2.2 (§18 do documento principal, junto com a 3.2 e a 3.2.1)

| Item | Onde foi tratado |
|---|---|
| DF-9 (entrada) | RF-01, RF-02, RF-04; glossário (tela de entrada); T1 a T3; J6d |
| DF-10 (volta; "Entrar" abre a Região) | RF-54, RF-61 CA9, RN-164; T4 a T7 |
| DF-11 (rua com portas; placa sem fonte) | RF-61 (§5.3), I62, RN-178, RF-56; glossário (rua, praça, porta, placa, Caminho sugerido); T8, T9 |
| DF-12 (três casas) | RN-179; §7.1; E-73, E-77, E-78 |
| DF-13 (Choni) | RN-180; E-76 |
| DF-14 (Lv 19:35-36) | RN-181 (altera RN-154); E-75; F-P5 |
| DF-15 (Trechos e destinos) | RN-177; glossário (lugar, arco, destino do Trecho); E-74 |
| DF-16 (frase do ciclo) | RF-69; E-80 |
| DF-17 (fora por agora) | §10 itens 46 a 51; RF-65 CA9; RF-67 CA5; F-P1, F-P2 |
| DF-18 (D7 a D11) | §3; RF-62, RF-35 (§5.4); RN-182; E-71 |
| D1 a D11 | §3 |
| Achados novos de n | Formatura falsa com manifesto parcial (RF-62 CA5); colisão "Casa d…" (RN-178); colisão "porta" × "Prova de porta"; "Fase 1" e número do Dia ferem I5 (ordinal por extenso); I50 impede Lv 19 no Dia 1 ou 2 sem mudar o Bloco (RN-181); Ben Zoma e Choni não cabem em Dia `relacao` (RN-179 item 4); "Onde ler" expõe o final de Choni (RN-180 item 4); "Sua jornada" fora da Região (C-1) |

**O que não mudou:** a missão; o servidor e o contrato de sincronização; XP congelado (I48); nenhum ponto; FJ-01 segura todo código de menor; o Veto do Revisor judeu; I49 (um botão na Abertura); D-1 a D-5; o caminho crítico de pessoas.

---

## 16. Síntese

A pessoa se perdia porque não havia lugar entre o planeta e a Lição. Esta revisão dá esse lugar: a Região vira uma rua com portas, e cada porta é um Dia. Uma seta mostra o caminho sugerido, o Guardião fecha a fase, e "faltam N" fica só ali dentro. A placa diz o que se aprende, nunca a fonte religiosa; a fonte fica dentro do Dia, pulável com o mesmo botão de sempre. A entrada diz como o jogo funciona e oferece "Experimentar uma situação" ou "Ver o Mapa primeiro", sem tirar a declaração de 18+ de antes da primeira Lição. Casa explica o ciclo numa frase, sem tela nova e sem gravar nada. As três casas dos sábios entram como Dias em rascunho de Renovar a Mente, presas a I50, I52, ao Veto do Revisor judeu e, no caso de Choni, à leitura do psicólogo. Nada muda no servidor. O código em andamento já segue boa parte disso; o cartão "Sua jornada" e o cartão da Missão no Fim natural precisam mudar antes do merge.
