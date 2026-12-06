# Observabilidade

## Contexto

Erros precisam ser vistos desde o primeiro deploy, mas o Evolum lida com fé, emoção e crise. Um SDK de erros com a configuração padrão grava cliques, textos de botão, URLs com query, corpo de requisição, usuário e, com replay, a própria tela. Isso quebraria I11. A especificação fixa a configuração em §8.9 e RNF-10; este ADR registra a implementação de E5.

## Decisão

- **Sentry** (`@sentry/nextjs`) no cliente e no servidor, **desligado sem DSN**. A variável é uma só, `NEXT_PUBLIC_SENTRY_DSN`. Sem ela, nenhum código do Sentry vai ao aparelho: `apps/web/instrumentation-client.ts` só faz o `import()` dinâmico de `lib/observability/sentry-client.ts` quando há DSN. O servidor (`apps/web/instrumentation.ts`) segue a mesma regra.
- **Sem `withSentryConfig`.** Não há upload de source maps nem túnel no MVP; o build não depende de conta nem de token do Sentry. Se um dia houver upload de source maps, o token fica só nas variáveis da Vercel.
- **Cliente** (`sentry-client.ts` e `sentry-options.ts`):
  - integrações padrão removidas: `Breadcrumbs` (substituída por uma só de rede: `dom`, `history` e `sentry` desligados; `fetch` e `xhr` ligados), `Console`, `BrowserSession`, `BrowserTracing`, `Replay`, `ReplayCanvas`, `Feedback`;
  - `sendDefaultPii: false`, `tracesSampleRate: 0`; o cliente nunca chama `setUser`.
- **Limpeza comum** (`apps/web/lib/observability/scrub.ts`, funções puras), em `beforeSend` e `beforeBreadcrumb`, no cliente e no servidor:
  - remove `user`, `extra`, `message`, `logentry`, os `contexts` que não são `os`, `browser`, `runtime`, `device` ou `trace`, e as variáveis locais das linhas da pilha;
  - reduz `request` à URL sem query nem fragmento: corpo (inclusive o de `/api/sync`), cookies, query e **todos** os cabeçalhos (inclusive `authorization` e `cookie`) saem;
  - tira query e fragmento de toda URL (tags, `transaction`, arquivos da pilha);
  - só guarda breadcrumbs `fetch` e `xhr`, com método, URL sem query e status; nunca corpo.
- **Replay de sessão** é proibido: o ESLint barra o import e a chamada de `replayIntegration` e as opções `replays*SampleRate`; o `dependency-cruiser` barra os pacotes de replay ([Stack](stack.md)).
- **Logs JSON** com `request_id` e `user_id` pseudonimizado (RNF-10) entram com as primeiras rotas de API (E7/E8). O contador anônimo `help_shown` (RF-23 CA4) entra em E15.

## Regras e invariantes

- Sem `NEXT_PUBLIC_SENTRY_DSN`, o bundle do cliente não contém o SDK do Sentry e nenhuma requisição vai ao Sentry.
- Nenhum evento contém texto de opção do check-in, a palavra "ajuda", `user`, corpo, cookie ou cabeçalho: teste de unidade `apps/web/lib/observability/scrub.test.ts` (sempre) e teste E2E `apps/web/e2e/observability.spec.ts`, que toca cada opção do check-in, abre a ajuda, força um erro e inspeciona os envelopes interceptados. O E2E só roda num build com DSN; com um DSN falso local (por exemplo `http://e2e@127.0.0.1:9/1`) os envelopes são interceptados e nada sai da máquina.
- Toda integração nova do cliente passa por `keepAllowedIntegrations` e pela revisão deste ADR.

## Pendências

- Criar o projeto no Sentry (região UE ou EUA; registrar no ADR de LGPD) e cadastrar `NEXT_PUBLIC_SENTRY_DSN` na Vercel. Sem isso, a observabilidade fica desligada.
- Para o E2E de §8.9 rodar no CI, o job `e2e` precisa da variável `NEXT_PUBLIC_SENTRY_DSN` com o DSN falso local, e a tarefa `test:e2e` do `turbo.json` precisa repassá-la (`passThroughEnv`). Sem isso, o teste é pulado no CI e só a parte de unidade roda.
