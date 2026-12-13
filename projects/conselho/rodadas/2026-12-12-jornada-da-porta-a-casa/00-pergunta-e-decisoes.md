# Rodada 2026-12-12: jornada da porta à volta para Casa

## Pergunta da rodada

Como a especificação incorpora a jornada jogável que o fundador pediu em 12/12/2026, sem quebrar o que é inviolável?

O pedido nasceu de um teste: uma pessoa entrou, andou pelo Mapa e não entendeu para que o jogo servia nem o que fazer. A pessoa precisa entender a proposta, saber para onde ir, sentir que evolui e ver um fim claro.

A pergunta tem três partes:

1. **Entrada.** Como a tela de entrada diz como o jogo funciona, e qual é a primeira ação (RF-01, RF-02, RF-04, I17)?
2. **Região.** Como a vista da Região (RF-61 da Revisão 3.2.1) vira um lugar legível: uma rua com portas, destino, fases e Guardião, sem fonte religiosa na placa (I44, I54, F-05)?
3. **Conteúdo novo.** Onde entram as três casas dos sábios (Escuta, Cuidado, Quem Vem Depois) e o texto de Levítico 19:35-36, sem ferir I50, I52, RN-152 e o Veto do Revisor judeu?

## Fontes

- Pedido do fundador: [`projects/propostas/07-2026-12-12-evolum-prompt-claude.md`](../../../propostas/07-2026-12-12-evolum-prompt-claude.md).
- Proposta: [`projects/propostas/08-2026-12-12-jornada-da-porta-a-casa.md`](../../../propostas/08-2026-12-12-jornada-da-porta-a-casa.md) (diagnóstico §1; telas §3; mapas §4; fatia §5; divergências D1 a D11 em §6.2; revisão de 12/12 em §7).
- Storyboard: [`projects/propostas/09-2026-12-12-storyboard-jornada.html`](../../../propostas/09-2026-12-12-storyboard-jornada.html).
- Base: Revisão 3.2.1 (`../2026-12-08-mundo-de-ideias/n-especificacao-revisao-3-2-1.md`) e Revisão 3.1 (`../../n-especificacao-implementacao.md`).

## Decisões do fundador (12/12/2026, ditas em conversa; a assinar)

Numeração contínua com DF-1 a DF-8 da rodada de 08/12. O mapeamento para a proposta está na última coluna.

| # | Decisão | Origem na proposta |
|---|---|---|
| **DF-9** | O botão principal da tela de entrada diz **"Experimentar uma situação"** (substitui "Começar agora"). O fluxo não muda: declaração de 18+ → tela 1 do onboarding → Dia 1. Entra um link secundário, **"Ver o Mapa primeiro"**, que leva ao Mapa; todo Dia continua passando pela declaração de 18+ (I17). Título "Aprenda coisas que ajudam na vida." e segunda linha "Contas, dinheiro, golpes, direitos e emoções, em minutos por dia. Você sai de Casa, pratica e volta com uma ferramenta." (rascunho até as assinaturas de RF-01 CA5) | D1, §2.1, §2.2 |
| **DF-10** | "Entrar" no planeta abre a vista da Região (RF-61), nunca um Dia direto. "Voltar para casa" substitui "Voltar ao Mapa" no Fim natural. O título do Fim natural é **"Você voltou para Casa"**. | §1 itens 4 e 7; §6.1 item 1 |
| **DF-11** (R-1) | A vista da Região é desenhada como **rua com portas**: praça "Você está aqui", seta "Caminho sugerido" (é a marca "Sugerida", única, RN-114) até a porta sugerida, porta do Guardião no fim da sua fase, outras portas visitáveis em qualquer ordem. Cada porta é uma Parada (um Dia) da Trilha; porta sem Dia não existe. A placa mostra a capacidade ou o título, **nunca** a fonte religiosa, o retrato ou o dito de um sábio (I44, F-05, DF-2). A fonte fica dentro, como Abertura ou bloco opcional. | §7.1 R-1, §7.2; D2, D3 |
| **DF-12** (R-2) | As três casas novas entram **agora**, como Dias em `draft` de Renovar a Mente (adulto), não como Regiões novas: Escuta ("Perguntar antes de concluir", Trecho 2, Ben Zoma, Pirkei Avot 4:1); Cuidado ("Oferecer ajuda e ouvir a resposta", Trecho 3, Lc 10:25-37); Quem Vem Depois ("Deixar pronto para quem chega", Trecho 3, Choni e a alfarrobeira, Taanit 23a). Reservam lugar na grade dos Dias 9 a 21 (que n ainda escreve com a, p e q). Revisores conforme a tabela da proposta. Uma unidade de fé por Dia (I50); sem Abertura de fé em Dia de Guardião ou de emoção (I52). | §7.1 R-2, §7.3 |
| **DF-13** (R-3) | Choni fica como fonte de Quem Vem Depois, sob duas leituras: o Revisor judeu (Veto `jewish`, com t e d1) aceita o recorte (só a primeira metade: plantar para quem vem depois), e o psicólogo (r) aprova o tratamento do final (Choni pede para morrer; "ou companhia, ou morte"). Até lá, `draft`. | §7.1 R-3, §7.4 |
| **DF-14** | Levítico 19:35-36 entra como Abertura de fé no Dia 1 ou 2 de Renovar a Mente, nunca no Dia 8 (I52). A Abertura do Dia 8 continua `evolum`. | §7.2 |
| **DF-15** | Os Trechos de Renovar a Mente ganham nome de lugar e destino: Trecho 1 "A feira" (arco "Olhar com atenção"), destino "Conferir se uma oferta vale a pena"; Trecho 2, arco "Escolher como agir"; Trecho 3, arco "Cuidar na prática". Destino da Região: "Cuidar do dinheiro e da cabeça com calma" (limites de RN-161). Textos [V `plain_language`]. | §2.3; D9 |
| **DF-16** | Chegada a Casa sem tela nova: no Mapa, em Casa, com zero fatos, o cartão de lugar ganha uma frase que explica o ciclo: "Daqui você sai para um lugar, pratica e volta com o que aprendeu." Nada é gravado. | §3 T2 (substituída) |
| **DF-17** | Fora por agora: espaço de estudo da Cabalá (bloqueado até F-10 e a mudança do item 6 da constituição e de I6); Bloco de fé na tela de volta para Casa (RF-54, um botão; I50); Encontros fora da fatia da fase 0 (recomendação de D5; [F] continua aberto); minimapa registrado como atalho equivalente aos marcos, sem estado, sem número, oculto no Mapa plano (D4; [F] a confirmar). | §7.5; D4, D5 |
| **DF-18** | As divergências D7 (Formatura: RF-35 × RF-62), D8 ("Você resolveu um caso diferente sem pista"), D9, D10 (assinatura de DF-1) e D11 (menor só no teste familiar, depois de FJ-01) entram na especificação com a menor resolução. | §6.2 |
| **DF-19** (F-03a) | **Registrada pelo fundador em `docs/foundation/decisoes-do-fundador.md` ("Atualização de 12/12/2026") e em `docs/foundation/constitution.md` (item 6, "Emenda F-03a"), 12/12/2026.** "O app é judaico-cristão; as Sefirot têm de ficar explícitas na Árvore." As dez Sefirot (sem Da'at) nos três pilares, com os 22 caminhos, nome e sentido em português na tela Minha Árvore, e só as esferas no Mapa; inteiras desde o primeiro dia, iguais para todos, nunca acesas por progresso nem perdidas. RN-88 a RN-90 continuam. Textos aguardam o Revisor judeu (F-10). Emenda F-03, RN-85 e RN-94. Aviso: d1 e d2 recomendavam o contrário; a decisão os supera. Incorporada na Revisão 3.2.3. | Fora da proposta (decisão posterior) |

## O que fica de fora desta rodada

Não foram decididos e não entram na Revisão 3.2.2: tela "Chegada a Casa" (T2), ação de lugar da feira (§4.3, [H]), evolução do viajante (§6.1 item 6), dupla no Círculo (§6.1 item 7), "bairro que se acende" (D6), Árvore desenhada que muda (§6.1 item 4, já coberta por RN-18 e J5).

## Convocados

Etapa de n: Revisão 3.2.2 (DF-9 a DF-18) e Revisão 3.2.3 (DF-19, Sefirot na Árvore). Depois: o (verificação, E-71). Leituras pedidas pela revisão: d2, hb, t, `jewish` (F-10), r, q, c, `plain_language`.
