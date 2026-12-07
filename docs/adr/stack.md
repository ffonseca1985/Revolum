# Stack

## Contexto

A especificação (§8.1) fixa a stack e manda registrar aqui as versões estáveis vigentes no dia da etapa E1. O fundador acrescentou três decisões que prevalecem sobre §8.1 e §8.2: o monorepo segue o padrão oficial do Turborepo (o que `create-turbo -m pnpm` gera), cada domínio é um pacote próprio ([Fronteiras de domínio](fronteiras-de-dominio.md), [Persistência](persistencia.md)) e o repositório adota as regras de cadeia de suprimentos do backoffice da empresa.

## Decisão

### Monorepo

Turborepo + pnpm workspaces, no formato do starter oficial do Turborepo:

- `apps/web`: o único app (Next.js App Router, TypeScript strict, Tailwind). Sem o app `docs` nem as demos do template.
- Pacotes internos **Just-in-Time**: o `exports` de cada `package.json` aponta para o `.ts` de `src/`; não há etapa de build nos pacotes. O Next compila os que exportam JSX por `transpilePackages`.
- Configuração compartilhada como pacotes: `@evolum/eslint-config` (flat config) e `@evolum/typescript-config` (`base.json`, `library.json`, `react-library.json`, `nextjs.json`), consumidos por `workspace:*`.
- Pacotes: `@evolum/identity`, `@evolum/content`, `@evolum/learning`, `@evolum/economy`, `@evolum/insights` (um schema PostgreSQL cada, camadas hexagonais), `@evolum/items` (biblioteca pura), `@evolum/db` (shared kernel), `@evolum/ui`, `@evolum/eslint-config`, `@evolum/typescript-config`. O `packages/core` de §8.2 não existe.

Tarefas do `turbo.json`: `build` (saída `.next/**`, sem `.next/cache/**`), `lint`, `typecheck`, `test` (unidade), `test:integration` (Postgres real, sem cache), `test:e2e` (depende de `build`), `dev` (persistente, sem cache) e três tarefas da raiz: `//#test:architecture` (I33, RN-84 e dependências proibidas), `//#lint:deps` (dependency-cruiser) e `//#typecheck:root`. Variáveis declaradas em `globalEnv`, `env` e `passThroughEnv` para o cache ficar correto local e remotamente.

Comandos da raiz: `pnpm dev`, `pnpm build`, `pnpm budget`, `pnpm test`, `pnpm test:integration`, `pnpm test:e2e`, `pnpm lint`, `pnpm typecheck`, `pnpm knip`, `pnpm db:up`, `pnpm db:migrate`, `pnpm db:seed` e `pnpm db:test` (o mesmo que `test:integration`).

### Versões instaladas (29/11/2026)

| Pacote | Versão | Observação |
|---|---|---|
| Node | 24 (`.nvmrc`, `engines >=24 <25`) | |
| pnpm | 10.34.7 (`packageManager`) | |
| turbo | 2.11.13 | |
| next / @next/eslint-plugin-next | 16.4.6 | Turbopack no build |
| react / react-dom | 19.3.1 | |
| @types/react / @types/react-dom | 19.3.0 / 19.3.0 | 19.3.1+ tem menos de 7 dias |
| typescript | 7.0.2 | o mesmo do template oficial |
| tailwindcss / @tailwindcss/postcss | 4.3.5 | |
| zod | 4.6.7 | em `@evolum/content`; usado a partir de E4 |
| drizzle-orm / drizzle-kit | 0.45.4 / 0.31.11 | linha estável; 1.0 ainda em RC |
| pg / @types/pg | 8.23.1 / 8.23.1 | único driver ([Driver e transações](driver-e-transacoes.md)) |
| vitest | 5.1.1 | 5.1.2 tem menos de 7 dias |
| @playwright/test | 1.65.1 | Chromium, perfil Pixel 7 |
| eslint | 10.15.0 | 10.16.0 tem menos de 7 dias |
| @eslint/js | 10.0.1 | |
| @babel/core / @babel/eslint-parser | 8.1.3 / 8.1.2 | parser do ESLint |
| eslint-plugin-react-hooks | 7.1.1 | |
| eslint-plugin-turbo | 2.11.13 | |
| globals | 17.14.0 | |
| dependency-cruiser | 18.9.0 | usa TypeScript 6 (ver abaixo) |
| knip | 6.48.0 | |
| @types/node | 24.19.2 | linha do Node 24 |
| gitleaks | 8.30.1 | imagem `ghcr.io/gitleaks/gitleaks` no CI |
| serwist / @serwist/turbopack | 9.6.0 / 9.6.0 | service worker (E5) |
| esbuild | 0.28.2 | empacota o service worker |
| @sentry/nextjs | 11.20.0 | desligado sem DSN ([Observabilidade](observabilidade.md)) |
| @axe-core/playwright | 4.14.1 | axe nos E2E |
| server-only | 0.0.1 | marca módulos de servidor (§8.5 regra 5) |
| PostgreSQL (Docker local) | 18 (`postgres:18-alpine`) | a especificação pede 16+ |

Versões compartilhadas ficam em `catalogs` do `pnpm-workspace.yaml` (`next`, `react`, `test`, `zod`, `drizzle`, `tooling`) e os pacotes as referenciam como `catalog:<nome>`.

### TypeScript 7 e as ferramentas que dependem da API JS

O TypeScript 7.0 não expõe a API JavaScript do compilador. Duas consequências:

- **ESLint** usa `@babel/eslint-parser`, como o starter oficial, em vez do `typescript-eslint` (que aceita TypeScript `<6.1`). O plugin de sintaxe `typescript` (e `jsx` só em `.tsx`) é ligado direto em `parserOpts`: no Babel 8, o `@babel/preset-typescript` passado por `babelOptions` não chega ao parser. O lint não tem regras com tipo; quem confere tipos é o `tsc`.
- **dependency-cruiser** precisa da API para ler TypeScript. O `pnpm-workspace.yaml` dá a ele, e só a ele, o pacote oficial `@typescript/typescript6` (por `packageExtensions`). Quando o TypeScript 7.1 trouxer a API, remova essa extensão.

### Excluídos e por quê

| Excluído | Por quê | Como é barrado |
|---|---|---|
| Qualquer SDK de LLM (`openai`, `@anthropic-ai/*`, `ai`, `@ai-sdk/*`, `langchain`, `@langchain/*`, `@google/genai`, `@mistralai/*`, `ollama` e outros) | I15: IA não gera versículo, não publica, não diagnostica; o fluxo funciona sem IA | ESLint, dependency-cruiser e teste que lê todo `package.json` |
| Vercel AI SDK | idem I15 | idem |
| Zustand, TanStack Query | o estado local vive no IndexedDB e no pack; a sincronização é um contrato próprio (§8.4) | idem |
| next-intl | o MVP é só pt-BR | idem |
| Motion / Framer Motion | animação não é necessária e pesa em aparelho de entrada | idem |
| Motor de jogo e biblioteca de animação: `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `pixi.js`, `three`, `phaser`, `gsap` | Revisão 3, §9.1 regra 14, RNF-18 e RN-139 item 4: movimento só com CSS, Web Animations API e View Transitions; pesam no aparelho de entrada e estouram o orçamento | idem; a lista fica em `ANIMATION_ENGINE_PACKAGES` (`packages/eslint-config/restrictions.js`) e o teste roda o dependency-cruiser sobre a fixture `tests/architecture/fixtures/forbidden-imports/animation-libraries.js` |
| Replay de sessão do Sentry (`replayIntegration`, `@sentry-internal/replay`, `replaysSessionSampleRate`) | §8.9: replay vazaria o que a pessoa vê e toca (I11) | ESLint (import, chamada e opção de config) e dependency-cruiser |
| Redis, pgvector, banco de grafo | §8.1 | revisão de PR |

### Orçamento de bundle e de arte (RNF-01, J4)

O CI mede o orçamento de RNF-01 antes da primeira peça de arte (Revisão 3, J4; antecipado de E17). Sem dependência nova: Node nativo (`zlib`) e o `esbuild` que o app já usa.

**Medida (Revisão 3.1 §10).** O JS inicial e a primeira visita são medidos em **brotli**, a codificação que a produção serve: a meta existe para limitar bytes na rede em 3G. O CI comprime com brotli qualidade 11 (`BROTLI_QUALITY`) **[V: conferir o nível que a plataforma serve]** e publica também o número em gzip, sem falhar por ele. O custo de interpretar o JS no aparelho não depende da compressão; por isso há uma guarda para o código próprio, e o portão real é LCP ≤ 2,5 s e INP ≤ 200 ms em Android de entrada com 3G simulado (E17). Se esse portão falhar, emagrecer o player passa a ser obrigatório.

**Unidades (padrão de IJ-16, verificação o-2).** Cada linha da tabela abaixo diz a sua medida, e a saída do `pnpm budget` repete a unidade em cada linha.
- **brotli:** JS inicial e primeira visita, com a qualidade 11 do `zlib` do Node.
- **gzip:** pack, Moldura e arte (nível 9), como na Revisão 3.
- **Código próprio:** também em gzip, mas é só uma **aproximação** do custo de interpretar o JS no aparelho, que não depende da compressão. A medida de verdade desse custo é o LCP e o INP em aparelho (E17).
- **Conferência pendente [V]:** fazer uma conferência única num preview, pelo `Content-Length` servido com `Accept-Encoding: br`, e registrar aqui a diferença para o número do CI. Se o servido passar da meta, vale o servido.

| O que | Limite | Medida | Fonte | Onde |
|---|---|---|---|---|
| JS inicial da rota de Lição (`/day/1`) | 150 KB | brotli | RNF-01, Revisão 3.1 | `pnpm budget` |
| JS inicial da rota de Lição (`/day/1`) | só informa | gzip | RNF-01, Revisão 3.1 | `pnpm budget` |
| Código próprio no JS inicial (fora de `next`, `react` e `react-dom`) | 40 KB | gzip | RNF-01, Revisão 3.1 | `pnpm budget` |
| Primeira visita da rota de Lição (HTML + JS + CSS) | 500 KB | brotli | RNF-01, Revisão 3.1 | `pnpm budget` |
| Pack de um Dia sem áudio (`public/packs/*.json`) | 100 KB | gzip | RNF-01 da 2.1 | `pnpm budget` |
| JS da Moldura (`apps/web/lib/screens/boss/boss-player.tsx`, o player do Guardião, carregado por `import()`) | 15 KB | gzip | RNF-01 da Revisão 3 | `pnpm budget` |
| Arte de uma Trilha (Guia, símbolos e fundo da Região) | 150 KB | gzip | RNF-01 da Revisão 3 | `pnpm content:build` |
| Uma pose de Guia | 12 KB | gzip | RNF-01 da Revisão 3 | `pnpm content:build` |

- **`pnpm budget`** (`turbo run budget`, depende de `build`; `apps/web/scripts/check-bundle-budget.ts`, números em `BUDGET` de `apps/web/scripts/bundle-budget.ts`). Lê o HTML pré-renderizado de cada rota em `.next/server/app/`: os `<script src>` (sem os `noModule`) e as folhas de estilo são o que o navegador baixa primeiro. **Código próprio** = JS inicial menos os `rootMainFiles` de `.next/build-manifest.json` (runtime do Next, React e React DOM, comuns a toda rota). É uma aproximação: componentes cliente do Next usados pelo app (como `Link`) contam como código próprio. A Moldura é empacotada sozinha com esbuild, sem React e Next. Enquanto a entrada da Moldura não existe, e enquanto o build não publica pack, a linha sai como "pendente" e não falha. No CI, o job `verify` roda `pnpm budget` depois de `pnpm build`.
- **Arte** (`checkArtBudget` em `@evolum/content/domain`, chamada por `scripts/content-build.ts`). Layout de `content/art/`: `paths/<trilha>/**` (símbolos e fundo da Região), `guides/<guia>/<pose>.<ext>` (uma pose por arquivo), `LICENSES.md` (J12). Formatos aceitos: `.svg`, `.webp`, `.png`, `.avif`; outro formato ou arquivo fora do layout é erro. A arte de uma Trilha soma a pasta dela e todas as poses do Guia dela (campo `guide` de `content/paths/*.yaml`, quando existir). `content/art/` não passa pelos schemas de Zod. **J7b (poses de Guia):** cada pose declarada em `content/guides/<guia>.yaml` tem o seu `guides/<guia>/<pose>.svg` e todo arquivo de `guides/` é pose declarada (RN-120); todo SVG é imagem parada, sem script, sem referência para fora e sem animação própria (RN-139, I11, I28), conferido por `content:check` e `content:build`. O `content:build` grava as poses dos Guias publicados como `/packs/{sha256}.svg` e lista `id → hash` em `manifest.art` (id `guides/<guia>/<pose>`); o pack do Guia traz o id em `poses[].art`. O aparelho busca a arte sem credenciais, guarda no mesmo Cache Storage dos packs (o service worker também) e mostra por object URL. O resto do pipeline de J12 (SVGO, arte de Trilha) se apoia neste layout.
- Todos os números são **[H]**: recalibrar na fase 0 e com a arte real (J12), mudando `BUDGET`, `ART_BUDGET` e esta tabela no mesmo PR.

**Medição de 06/12/2026 (Next 16.4.6, React 19.3.1, Turbopack), `/day/1`:** JS inicial 138,2 KB brotli (folga de cerca de 12 KB); 159,4 KB gzip; código próprio 30,6 KB gzip (folga de cerca de 9 KB); primeira visita 144,2 KB brotli. Next e React sozinhos ocupam cerca de 129 KB gzip.

### Offline (Serwist)

O service worker usa **`@serwist/turbopack`** (Serwist 9.6), a integração do Serwist para o Turbopack: o build continua em Turbopack, sem webpack. Arquivos:

- `apps/web/sw.ts`: o worker (`Serwist` com `precacheEntries`, `defaultCache` e fallback de documento para `/offline`). Fica fora do `tsconfig.json` do app e é conferido por `tsconfig.sw.json` (lib `webworker`).
- `apps/web/app/serwist/[path]/route.ts`: rota estática que empacota o worker com esbuild no build e serve `/serwist/sw.js`. O pré-cache leva `/_next/static/**`, `public/**` e as páginas do shell (lista em [Renderização do aprendiz](renderizacao-do-aprendiz.md)), com revisão = SHA do commit.
- `SerwistProvider` em `app/layout.tsx`, desligado fora de produção.
- Dependências: `serwist`, `@serwist/turbopack` e `esbuild` (binário nativo). `@serwist/turbopack` depende de `@swc/core`, cujo script de instalação fica desligado em `allowBuilds` (o binário vem pré-compilado).

Plano B, se uma versão futura do Serwist ou do Next quebrar a integração: (1) `next build --webpack` com `@serwist/next`; (2) worker escrito à mão (`sw.ts` compilado à parte), com pré-cache do shell. O comportamento exigido (I10, §8.6) está coberto pelo E2E `apps/web/e2e/offline.spec.ts`, que vale para qualquer das opções.

### Proxy (antigo middleware)

No Next 16 o arquivo `middleware.ts` foi renomeado para `proxy.ts` (o antigo nome ainda funciona, com aviso de depreciação). O Evolum usa `apps/web/proxy.ts`. A regra de §8.6 item 7 vale para ele: o `matcher` exclui as rotas de `(learn)`, `/packs/*` e `/audio/*` (detalhes e teste em [Renderização do aprendiz](renderizacao-do-aprendiz.md)).

### Arquivos gerados pelo Next

`agentRules: false` no `next.config.ts`: o `next dev` não gera nem reescreve o `AGENTS.md`, que é escrito à mão.

### Cadeia de suprimentos

- `minimumReleaseAge: 10080`: o pnpm só instala versões com pelo menos 7 dias. Exceção vai em `minimumReleaseAgeExclude`, com versão exata, motivo e data de remoção.
- `strictDepBuilds: true` com `allowBuilds` explícito: nenhum script de instalação de dependência roda sem estar listado. Hoje todos estão desligados (`esbuild`, `sharp`, `@tailwindcss/oxide`, `unrs-resolver`), porque os binários vêm pré-compilados.
- `strictPeerDependencies: true`.
- `catalogs` para as versões compartilhadas.
- **gitleaks** (`.gitleaks.toml`, regras padrão + allowlist comentada) no job `secrets` do CI, sobre todo o histórico. O repositório é público: segredo que entrou no histórico está vazado, mesmo se apagado depois.
- **knip** (`knip.jsonc`) no CI: dependências, arquivos e exports mortos. As duas exceções atuais (camada `application` ainda vazia e `zod` antes de E4) têm comentário com a condição de remoção.

### CI

`.github/workflows/ci.yml`, com actions fixadas por SHA:

- `secrets`: gitleaks.
- `verify`: `pnpm install --frozen-lockfile`, `lint`, `typecheck`, `test`, `build`, `budget` (RNF-01), `knip`.
- `e2e`: instala o Chromium do Playwright e roda `pnpm test:e2e` (a partir de E5: ajuda, offline, rotas, axe).
- `integration`: serviço `postgres:18-alpine` (mesmas credenciais locais do `docker-compose.yml`); roda `db:migrate` duas vezes (idempotência), `db:seed`, `db:test` e confere que `drizzle-kit generate` não encontra mudança pendente.

### Deploy na Vercel

- Projeto de monorepo: **Root Directory = `apps/web`**, framework Next.js, sem `vercel.json`. A Vercel detecta o Turborepo e roda o build só do app e das suas dependências.
- **Ignored Build Step**: `npx turbo-ignore`, para não gerar deploy quando o commit não afeta `apps/web` nem suas dependências.
- **Remote Cache**: `npx turbo login` e `npx turbo link` na máquina do fundador; no GitHub, segredo `TURBO_TOKEN` e variável `TURBO_TEAM` (o CI já os lê; vazios, o build só roda sem cache remoto).
- Região de funções `gru1`, plano Pro (§8.1).
- **Deployment Protection** ligada em todos os previews (N15).
- **Neon**: integração Neon–Vercel com branch de preview criado a partir de um branch-pai **`preview-base`** que contém só o seed determinístico, nunca o branch de produção (RF-37).

## Regras e invariantes

- Toda versão de dependência é exata ou vem de um catálogo; nada com menos de 7 dias sem exceção registrada.
- `pnpm i && pnpm build && pnpm test && pnpm lint && pnpm typecheck` passa numa máquina limpa e no CI.
- Nenhum pacote de domínio tem etapa de build; o código-fonte TypeScript é a API.
- Pacote excluído não aparece em nenhum `package.json` (teste `tests/architecture/forbidden-dependencies.test.ts`) nem em import (ESLint e dependency-cruiser).
- O build passa no orçamento de RNF-01 (`pnpm budget`) e a arte de `content/art/` passa no limite por Trilha e por pose (`pnpm content:build`). Mudar um limite exige mudar esta tabela no mesmo PR.
- Nenhum script de instalação roda sem estar em `allowBuilds`.

## Pendências do fundador (exigem credenciais)

Nada disto foi configurado na E1:

1. Criar o projeto na Vercel (Root Directory `apps/web`, região `gru1`, plano Pro), ligar a Deployment Protection dos previews e configurar `npx turbo-ignore` como Ignored Build Step.
2. Ligar o Remote Cache (`npx turbo login`, `npx turbo link`) e cadastrar `TURBO_TOKEN` e `TURBO_TEAM` no GitHub.
3. Criar o projeto no Neon (região São Paulo, se disponível), o branch-pai `preview-base` com o seed de E2 e a integração Neon–Vercel apontando os previews para ele.
4. Conferir na Vercel que o preview abre a página "Evolum em construção" (último critério de "pronto" de E1).

## Justificativa

O padrão oficial do Turborepo é o que a Vercel documenta e mantém: o Remote Cache, o `turbo-ignore` e o deploy de monorepo funcionam sem configuração extra. Pacotes Just-in-Time eliminam builds intermediários sem perder a fronteira física entre domínios. As regras de cadeia de suprimentos reduzem o risco de pacote comprometido recém-publicado e de script de instalação malicioso, e o gitleaks protege um repositório público.
