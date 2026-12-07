# PRD do Evolum

**O PRD do Evolum é a especificação definitiva do MVP:**
[`projects/conselho/n-especificacao-implementacao.md`](../../projects/conselho/n-especificacao-implementacao.md) (Revisão 3.1, 06/12/2026, incorporada em J0).

Este arquivo não copia a especificação. Ela fica onde está porque as skills do conselho (`.claude/skills/`) apontam para ela. Mudanças na especificação passam pela skill `evolum-linguista-especificacao` e pela verificação de `evolum-engenheiro-verificacao`.

As decisões do fundador ([`docs/foundation/decisoes-do-fundador.md`](../foundation/decisoes-do-fundador.md)) prevalecem sobre a especificação. As decisões de 06/12/2026 (FJ) estão registradas na §12.4 da especificação; **FJ-01 ainda não está assinada**, e só o fundador a assina.

## Resumo

1. O Evolum é uma escola da vida gratuita, de identidade judaico-cristã declarada e hospitalidade radical, para adultos que a escola deixou para trás.
2. O produto é um currículo de 21 dias ("Renovar a Mente"), levado a pequenos grupos (Círculos) por Facilitadores, com um app leve de apoio que também funciona para quem estuda sozinho.
3. O MVP tem dois recortes com o mesmo código: a **fatia** de 7 dias (entregue primeiro) e o **piloto** de 21 dias. Desde a Revisão 3, há também o **teste familiar** e a **fase 0**, no mesmo commit, em dois artefatos de preview (`family` e `fase0`).
4. Cada Dia tem um Núcleo de cerca de 5 minutos (Microlição + Prática), uma Missão fora da tela (ou um Convite, em Trilha com menor) e no máximo um Bloco opcional. Há sempre uma versão de 3 minutos.
5. Quatro regimes de conteúdo: `techne` (medido), `ethos` (convidado), `estudo_fe` (oferecido) e `pratica_fe` (nada registrado).
6. **XP congelado (I48):** o código fica, mas nada grava nem mostra XP. Não há moeda, níveis nomeados, streak nem ranking.
7. A aba Aprender é um **Mapa** com cara de jogo: a Árvore e o Jardim no centro, uma Região por Trilha, Trechos, Paradas, Guardiões e Tesouros. Nada se tranca, nada se sorteia, nada se perde, nada tem número. O Mapa é projeção pura dos mesmos fatos da Árvore.
8. A Árvore (Água, Raízes, Galhos, Folhas, Jardim) é bíblica e nunca regride. O Mapa das Sefirot é um mapa de estudo estático, separado da Árvore e do Mapa, sob Veto do Revisor judeu.
9. A Camada de fé é sempre visível no Perfil adulto, cada bloco é pulável, nunca é condição de acesso, nunca vira mecânica de jogo e nada dela sai do aparelho. No Perfil de menor, segue duas chaves (editorial e do Responsável).
10. A pessoa começa como Visitante, sem conta. Fé, emoção, saúde, perdão, reflexão, Mochila e tudo do Perfil de menor ficam só no aparelho.
11. **Menores** só no teste familiar, pelo Modo família, só no aparelho, e **só depois de FJ-01 assinada**. Até lá, nenhum código de menor.
12. Cuidado ("Preciso de ajuda agora", "Sair agora") funciona offline e sem login, com versão por faixa etária, e nunca espera animação.
13. Conteúdo é código: YAML/MDX no repositório, validado por Zod, publicado pelo CI só com assinatura do Revisor de cada domínio.
14. Stack: Turborepo + pnpm, um app (`apps/web`, Next.js PWA), um pacote por domínio (`@evolum/items`, `content`, `learning`, `economy`, `identity`, `insights`) mais `@evolum/db` e `@evolum/ui`, PostgreSQL com Drizzle (um schema por domínio), Better Auth, Serwist, Vercel. Movimento só com CSS, SVG, Canvas 2D e Web Animations API; sem View Transitions API nem biblioteca de animação.
15. Medida de sucesso: formaturas com ação relatada acima de praticantes semanais. Nunca tempo de tela nem dado de fé.
16. A implementação seguiu E0 a E6 e agora segue J0 a J14 (§10.1), com a faixa adulta (E11, E12, E13, E17, E18) em paralelo. E7 a E9 estão pausadas até P9.

## Índice da especificação

| § | Seção |
|---|---|
| 0 | Como ler este documento (inclui hierarquia de fontes, nomes do código e marcas [P], [C], [Pub]) |
| 1 | Glossário (sentido único de cada termo; termos proibidos na interface; colisões de nome) |
| 2 | Visão e princípios invioláveis (2.1 Visão; 2.2 Invariantes I1 a I48, Nível 0 e Nível 1) |
| 3 | Personas (P1 a P10) |
| 4 | Requisitos funcionais (4.1 Entrada e conta · 4.2 Navegação · 4.3 Lição · 4.4 Missão e Árvore · 4.5 Camada de fé e Espaço pessoal · 4.6 Cuidado · 4.7 Constância · 4.8 Offline · 4.9 Turma e Facilitador · 4.10 Privacidade · 4.11 Avaliação e formatura · 4.12 Conteúdo e métricas · 4.13 Mapa das Sefirot · 4.14 Perdão com protocolo · 4.15 Jogo, Trilhas e Perfis de menor, RF-42 a RF-58) |
| 5 | Requisitos não funcionais (RNF-01 a RNF-18; RNF-01 com a medida de cada linha; RNF-18 Movimento) |
| 6 | Regras de negócio (6.1 XP e ledger, congelado · 6.2 Árvore · 6.3 Aprendizagem · 6.4 Itens · 6.5 Missão · 6.6 Constância · 6.7 Conteúdo e publicação · 6.8 Cuidado · 6.9 Turma e dados · 6.10 Cabala · 6.11 Protocolo P · 6.12 Catálogo, Mapa, Guias, Mochila, Perfil de menor e arte, RN-110 a RN-147) |
| 7 | Modelo de dados (7.1 Servidor e migrations · 7.2 Aparelho · 7.3 Pack de lição e manifesto v2) |
| 8 | Arquitetura e stack (8.1 Decisões · 8.2 Pastas · 8.3 Fluxo · 8.4 Sincronização · 8.5 Fronteiras, regras 1 a 14 · 8.6 Privacidade de rota · 8.7 Perfis e sessão · 8.8 Mesma regra no aparelho e no servidor · 8.9 Observabilidade · 8.10 Dado pessoal · 8.11 Artefatos `family` e `fase0` e ADRs da Revisão 3) |
| 9 | Conteúdo do MVP (9.1 Regras do Dia · 9.2 Grade da fatia · 9.3 Revisores · 9.4 Piloto de 21 dias · 9.5 Conteúdo do teste familiar) |
| 10 | Plano de implementação (E0 a E19, com notas da Revisão 3; 10.1 Etapas J0 a J14, faixa adulta, pausas, ordem, cortes, gatilhos D-1 a D-5, degraus de governança) |
| 11 | Fora de escopo do MVP (itens 1 a 34) |
| 12 | Pendências e decisões do fundador (12.1 Decisões [F] · 12.2 Pendências editoriais, E-01 a E-39 · 12.3 Riscos · 12.4 Decisões do fundador da Revisão 3, FJ) |
| 13 | Síntese |
| 14–16 | Registros das Revisões 1, 2 e 2.1 |
| 17 | Registro da Revisão 3 e 3.1 (incorporação, errata da segunda verificação, achado IJ-20, pontos para d2) |

## Nota sobre o repositório

A F-11 original dizia "repositório privado". O fundador decidiu em 29/11/2026 que o repositório é **público**, e a §8.1 da especificação já diz isso desde a Revisão 3.1. Ver [`docs/foundation/decisoes-do-fundador.md`](../foundation/decisoes-do-fundador.md).
