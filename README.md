# Evolum

O Evolum é uma escola da vida gratuita, de identidade judaico-cristã declarada e hospitalidade radical, para adultos que a escola deixou para trás. É um currículo de 21 dias ("Renovar a Mente"), levado a pequenos grupos por facilitadores, com um app leve de apoio que também funciona para quem estuda sozinho. Ensina contas do dia a dia, dinheiro, proteção contra golpes, direitos e cuidado com as emoções. Oferece a Escritura sem medir a fé de ninguém. Sucesso é a pessoa agir fora da tela e precisar cada vez menos do app.

**Regra fundamental: "O sábio é aquele que aprende com todos."** Aprender com todos não é adorar com todos.

## Status

- Especificação aprovada: [Revisão 2.1](projects/conselho/n-especificacao-implementacao.md) (29/11/2026).
- Implementação: etapas E0 (documentos de base) e E1 (monorepo e CI).

## Mapa das pastas

| Pasta | O que tem |
|---|---|
| [`AGENTS.md`](AGENTS.md) | **Leia primeiro.** Missão, invariantes, comandos, o que não construir |
| [`docs/product/`](docs/product/) | PRD (aponta para a especificação) |
| [`docs/foundation/`](docs/foundation/) | Manifesto, constituição, política de fontes, decisões do fundador, declaração de fé |
| [`docs/history/`](docs/history/) | Onde está o histórico de concepção e os pareceres |
| [`projects/conselho/`](projects/conselho/) | Pareceres do conselho e a especificação |
| [`projects/log/`](projects/log/) | Histórico de concepção (documentos de origem substituídos) |
| [`.claude/skills/`](.claude/skills/) | Skills do conselho consultivo (orquestradora: `evolum-conselho`) |
| `apps/web` | App (Next.js, PWA), a partir de E1 |
| `packages/` | `db`, `core`, `ui`, a partir de E1 |
| `content/` | Conteúdo como código, a partir de E4 |

## Repositório público

Este repositório é público. Nunca grave segredos nem texto bíblico licenciado aqui. Ver [`AGENTS.md`](AGENTS.md).
