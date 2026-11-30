# PRD do Evolum

**O PRD do Evolum é a especificação definitiva do MVP:**
[`projects/conselho/n-especificacao-implementacao.md`](../../projects/conselho/n-especificacao-implementacao.md) (Revisão 2.1, 29/11/2026).

Este arquivo não copia a especificação. Ela fica onde está porque as skills do conselho (`.claude/skills/`) apontam para ela. Mudanças na especificação passam pela skill `evolum-linguista-especificacao` e pela verificação de `evolum-engenheiro-verificacao`.

As decisões do fundador ([`docs/foundation/decisoes-do-fundador.md`](../foundation/decisoes-do-fundador.md)) prevalecem sobre a especificação.

## Resumo

1. O Evolum é uma escola da vida gratuita, de identidade judaico-cristã declarada e hospitalidade radical, para adultos que a escola deixou para trás.
2. O produto é um currículo de 21 dias ("Renovar a Mente"), levado a pequenos grupos (Círculos) por Facilitadores, com um app leve de apoio que também funciona para quem estuda sozinho.
3. O MVP tem dois recortes com o mesmo código: a **fatia** de 7 dias (entregue primeiro) e o **piloto** de 21 dias.
4. Cada Dia tem um Núcleo de cerca de 5 minutos (Microlição + Prática), uma Missão fora da tela e no máximo um Bloco opcional. Há sempre uma versão de 3 minutos.
5. Quatro regimes de conteúdo: `techne` (medido), `ethos` (convidado), `estudo_fe` (oferecido) e `pratica_fe` (nada registrado).
6. XP mede só prática de habilidade. Não há moeda, níveis nomeados, streak nem ranking.
7. A Árvore (Água, Raízes, Galhos, Folhas, Jardim) é bíblica e nunca regride. O Mapa das Sefirot é um mapa de estudo estático, separado da Árvore, sob Veto do Revisor judeu.
8. A Camada de fé é sempre visível, cada bloco é pulável, nunca é condição de acesso e nada dela sai do aparelho.
9. A pessoa começa como Visitante, sem conta. Fé, emoção, saúde, perdão e reflexão ficam só no aparelho.
10. Cuidado ("Preciso de ajuda agora", "Sair agora") funciona offline e sem login.
11. Conteúdo é código: YAML/MDX no repositório, validado por Zod, publicado pelo CI só com assinatura do Revisor de cada domínio.
12. Stack: Turborepo + pnpm, um app (`apps/web`, Next.js PWA), três packages (`db`, `core`, `ui`), PostgreSQL com Drizzle, Better Auth, Serwist, Vercel.
13. Medida de sucesso: formaturas com ação relatada acima de praticantes semanais. Nunca tempo de tela nem dado de fé.
14. A implementação segue as etapas E0 a E19, em ordem.

## Índice da especificação

| § | Seção |
|---|---|
| 0 | Como ler este documento |
| 1 | Glossário (sentido único de cada termo; termos proibidos na interface) |
| 2 | Visão e princípios invioláveis (2.1 Visão; 2.2 Invariantes I1 a I34, Nível 0 e Nível 1) |
| 3 | Personas |
| 4 | Requisitos funcionais (4.1 Entrada e conta · 4.2 Navegação · 4.3 Lição · 4.4 Missão e Árvore · 4.5 Camada de fé e Espaço pessoal · 4.6 Cuidado · 4.7 Constância · 4.8 Offline · 4.9 Turma e Facilitador · 4.10 Privacidade · 4.11 Avaliação e formatura · 4.12 Conteúdo e métricas · 4.13 Mapa das Sefirot · 4.14 Perdão com protocolo) |
| 5 | Requisitos não funcionais |
| 6 | Regras de negócio (6.1 XP e ledger · 6.2 Árvore · 6.3 Aprendizagem · 6.4 Itens · 6.5 Missão · 6.6 Constância · 6.7 Conteúdo e publicação · 6.8 Cuidado · 6.9 Turma e dados · 6.10 Cabala · 6.11 Protocolo P) |
| 7 | Modelo de dados (7.1 Servidor · 7.2 Aparelho · 7.3 Pack de lição) |
| 8 | Arquitetura e stack (8.1 Decisões · 8.2 Pastas · 8.3 Fluxo · 8.4 Sincronização · 8.5 Fronteiras · 8.6 Privacidade de rota · 8.7 Perfis e sessão · 8.8 Mesma regra no aparelho e no servidor · 8.9 Observabilidade · 8.10 Dado pessoal) |
| 9 | Conteúdo do MVP: a fatia de 7 dias (regras do Dia, grade, revisores, piloto de 21 dias) |
| 10 | Plano de implementação (E0 a E19) |
| 11 | Fora de escopo do MVP |
| 12 | Pendências e decisões do fundador (12.1 Decisões [F] · 12.2 Pendências editoriais · 12.3 Riscos) |
| 13 | Síntese |
| 14–16 | Registros das Revisões 1, 2 e 2.1 |

## Nota sobre o repositório

A §8.1 e a F-11 da especificação dizem "repositório privado". O fundador decidiu em 29/11/2026 que o repositório é **público**. Vale a decisão do fundador. Ver [`docs/foundation/decisoes-do-fundador.md`](../foundation/decisoes-do-fundador.md).
