# Fronteiras de domínio

## Contexto

A especificação separa o sistema em cinco domínios (identity, content, learning, economy, insights), mas os colocava num único pacote `packages/core`, com a fronteira imposta só por convenção de pastas. O fundador usa no backoffice da empresa o padrão "um pacote por domínio, um schema por domínio, camadas hexagonais" e decidiu adotá-lo aqui (29/11/2026). Esta decisão prevalece sobre §8.1 e §8.2 da especificação.

## Decisão

Cada domínio (bounded context) é um pacote do workspace, `@evolum/<domínio>`, organizado em camadas hexagonais. Aplicações expõem as capacidades por rotas HTTP; a regra de negócio vive no pacote do domínio.

| Pacote | Schema PG | Responsabilidade |
|---|---|---|
| `@evolum/identity` | `identity` | Conta, Perfil, consentimento, idade, exclusão, exportação, rate limit |
| `@evolum/content` | `content` | Schemas de conteúdo, regras de publicação, compilação e importação de packs |
| `@evolum/learning` | `learning` | Tentativa, resposta, Domínio, Revisão espaçada, sincronização |
| `@evolum/economy` | `economy` | Regras de XP, gates por regime, ledger, projeção da Árvore |
| `@evolum/insights` | `insights` | Eventos e consultas agregadas |
| `@evolum/items` | — | Motor de Itens puro: PRNG, Templates, normalização, correção |
| `@evolum/db` | — | Shared kernel de persistência (ver [Persistência](persistencia.md)) |
| `@evolum/ui` | — | Tokens e componentes acessíveis |
| `@evolum/eslint-config`, `@evolum/typescript-config` | — | Configuração compartilhada |

Estrutura de um pacote de domínio:

```text
packages/<domain>/src/
  domain/          # regras puras: sem next, drizzle, I/O nem relógio implícito
  ports/           # interfaces de repositório e serviços externos
  application/     # casos de uso; dependem só de domain e ports
  infra/           # Drizzle: schema.ts (pgSchema('<domain>')) e repositórios
  composition.ts   # monta adapters e casos de uso sobre handles recebidos
  index.ts         # API pública raiz
```

O `package.json` exporta somente `.`, `./domain`, `./ports` e `./composition`.

## Regras e invariantes

- `domain` e `ports` dependem só dos contratos do próprio domínio. `application` depende de `domain` e `ports`, nunca de `infra`.
- Entre domínios, só `/ports` ou `/composition`. Aplicações usam a raiz, `/domain`, `/ports` e `/composition`; nunca `application` nem `infra` de um pacote. Import de caminho interno (`@evolum/x/src/...`) é proibido.
- Nenhum pacote importa o schema ou a infra de outro domínio.
- `@evolum/economy` não depende de `@evolum/content`: recebe `regime`, `activity_kind` e `confessional` carimbados no `learning_event`.
- As funções puras usadas no aparelho e no servidor (XP, teto, Domínio, agenda de Revisão, projeção da Árvore) saem de `@evolum/learning/domain` e `@evolum/economy/domain`. É proibido reimplementá-las em `apps/web`.
- Os portos não expõem tipos inferidos do Drizzle; usam tipos do domínio.
- A composição da aplicação expõe só os casos de uso que a rota precisa.
- `dependency-cruiser` e o ESLint impõem estas regras no CI (§8.5 da especificação, adaptada).

## Justificativa

Um dono por regra de negócio mantém o app do aprendiz, o painel do Facilitador e futuros canais consistentes. Pacotes separados tornam a fronteira física: cada domínio declara as próprias dependências, tem testes isolados, e o Turborepo só reconstrói o que mudou. Portos e composição deixam o domínio testável sem banco e permitem trocar a infra sem tocar a regra.
