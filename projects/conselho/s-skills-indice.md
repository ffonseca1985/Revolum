# Índice de skills do conselho Evolum

> Data: 29/11/2026. Skills de Claude Code que reconvocam cada profissional do conselho em qualquer sessão aberta dentro de `/Users/ffonseca/projects/EVOLUM`.
> Local: `/Users/ffonseca/projects/EVOLUM/.claude/skills/<nome>/SKILL.md` (skills de projeto; carregadas automaticamente pelo Claude Code neste diretório).
> **Agente 2:** a pedido do fundador ("sim, inclua o agente 2"), toda skill exige no fim do parecer a seção "A voz do agente 2 (D2)". O conselho leu "agente 2" como o D2, teólogo e pastor cristão **[H]**; se for outro agente, só essa seção muda (regra em `evolum-conselho/references/convencoes.md` §4).

## Como invocar

- **Pelo nome:** digite `/evolum-psicologo` (ou qualquer nome abaixo), seguido da pergunta. Ex.: `/evolum-herois-da-fe ensine a lição de Jacó`.
- **Por linguagem natural:** peça "o que o psicólogo do conselho diria sobre…" ou "inclua o agente 2"; a descrição de cada skill tem gatilhos para o Claude carregá-la sozinho.
- **Conselho inteiro ou parte dele:** `/evolum-conselho <pergunta da rodada>`. A skill escolhe quem convocar, roda a etapa 1 em paralelo (um subagente por conselheiro) e as etapas seguintes em sequência: **conselho → integração (f) → filosofia (g) → guru (m) → especificação (n) → verificação (o)**.
- Pareceres novos vão para `projects/conselho/rodadas/<AAAA-MM-DD>-<tema>/`, sem sobrescrever os atuais.

## Orquestração

| Skill | Para que serve |
|---|---|
| `evolum-conselho` | Orquestra rodadas: escolhe conselheiros, ordem, prompt dos subagentes, onde gravar, formato de entrega. Traz `references/convencoes.md` (regras comuns, hierarquia de verdade, voz do D2, estado consolidado) e `references/roster.md` (quem chamar para quê). |

## Etapa 1 — Conselho (especialistas de domínio)

| Skill | Parecer | Profissional | Para que serve |
|---|---|---|---|
| `evolum-produto` | a | Estrategista de produto | Escopo do MVP, MoSCoW, personas, métricas, sustentabilidade |
| `evolum-arquitetura` | b | Arquiteto de software | Stack, ledger, offline, LGPD técnica, custos, ADRs |
| `evolum-ux-ui` | c | Designer UX/UI inclusivo | Telas, fluxos, wireframes, acessibilidade, tom, gamificação ética |
| `evolum-cabalista` | d1 | Estudioso judeu da Cabala | Sefirot, Árvore da Vida, termos hebraicos, apropriação |
| `evolum-cristao` | d2 | Teólogo e pastor cristão (**agente 2**) | Graça × desempenho, versículos, "Seeds", identidade cristã, governança teológica |
| `evolum-filosofo-grego` | d3 | Filósofo grego | technē × ēthos, virtude × pontos, práticas filosóficas |
| `evolum-filosofo-mundo` | e | Filósofo dos problemas do mundo | Promessa pública, estrutural × individual, direitos, teste estrutural |
| `evolum-analista-social` | h | Sociólogo / avaliação de impacto | Público real, barreiras, piloto, indicadores, parcerias |
| `evolum-medico` | i | Médico | Conteúdo de saúde, limites regulatórios, crise, tela de ajuda |
| `evolum-educacao-fisica` | j | Educação física | Trilha Corpo, triagem, níveis, progressão, lesões |
| `evolum-nutricionista` | l | Nutricionista | Trilha Comida, Guia Alimentar, orçamento, o que nunca fazer |
| `evolum-matematico` | p | Matemático | Numeracia N0–N6, motor template+seed, mitos de QI, finanças |
| `evolum-comunicacao-pnl` | q | Comunicação (crítico de PNL) | Trilha Comunicação e Relações, PNL como mito, segurança em relações |
| `evolum-psicologo` | r | Psicólogo clínico | Emoções, protocolos de segurança, perdão, vulneráveis, menores |
| `evolum-sabio-tora-talmud` | t | Sábio da Torá e do Talmud | Lishmá, keva, chavruta, Avot, teshuvá, respeito à tradição judaica |
| `evolum-contemplativo-cristao` | u | Mestre contemplativo cristão | Práticas de oração e silêncio fora da economia, cuidados pastorais |
| `evolum-herois-da-fe` | hb (+hb1–hb4) | Ancião e biblista (guru bíblico) | Ensina a lição de cada herói; gera e revisa microlições "Gente que voltou". Referências: `curriculo.md`, `formato-licao.md` (com "o que mudou depois do hb"), `guardrails.md`, `personagens.md`, `gerar-microlicao.md` |

## Etapas 2 a 6 — Integração, filosofia, guru, especificação, verificação

| Etapa | Skill | Parecer | Para que serve |
|---|---|---|---|
| 2 | `evolum-arquiteto-sistemas` | f | Integra os pareceres: invariantes, conflitos, regimes, módulos, currículo, decisões [F] |
| 3 | `evolum-filosofo-aplicabilidade` | g | A ideia se sustenta? Meio × fim, condições de fracasso, critérios de parada |
| 4 | `evolum-guru` | m | Coerência total com a intenção do fundador; manter/cortar/corrigir; acordos e pendências |
| 5 | `evolum-linguista-especificacao` | n | Especificação sem ambiguidade: glossário, RF, RN, dados, plano E0–E19 |
| 6 | `evolum-engenheiro-verificacao` | o | Verifica a especificação; bloqueantes; quais etapas podem começar |

## Guias de construção (não são conselheiros)

| Skill | Para que serve |
|---|---|
| `evolum-avaliadores` | Painel simulado (criança de 8 a idosa de 62, responsável, TDAH) que joga o app no navegador, dá nota por rubrica e roda o ciclo avaliar → corrigir → reavaliar até gostar sem quebrar invariante |
| `evolum-arte-e-movimento` | Arte e animação do app com cara de jogo (pixel, sprites, parallax, transições), só com CSS, SVG, Canvas e Web Animations nativos; inegociáveis de acessibilidade, Modo calmo e anti-vício; checklist de PR visual |

## Atalhos úteis

- Revisar uma lição de fé: `evolum-herois-da-fe` + `evolum-cristao` + `evolum-sabio-tora-talmud` (voz judaica) + `evolum-psicologo` (se houver `sensitive_flags`).
- Revisar uma tela: `evolum-ux-ui` + `evolum-psicologo` (crise/emoção) + `evolum-analista-social`.
- "Posso construir X?": `evolum-engenheiro-verificacao` contra a spec; se X não estiver nela, `evolum-linguista-especificacao` antes.
- Decisão nova do fundador: conselheiros afetados → f → m → n (revisão) → o.

## Limites

As skills simulam especialistas a partir dos pareceres. Elas não substituem rabino, pastores e biblistas das tradições, médico, psicólogo com CRP, nutricionista com CRN, profissional com CREF, advogado nem, principalmente, o público real da fase 0.
