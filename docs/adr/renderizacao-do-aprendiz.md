# Renderização do aprendiz e privacidade de rota

## Contexto

Se uma tela sensível (História, Prática de fé, check-in, ajuda) fosse um segmento de rota, cada navegação pediria ao servidor aquele caminho, com o cookie de sessão. O servidor e os logs da plataforma saberiam que a Conta X abriu a ajuda ou a História do Dia 3. Isso quebra I11. A especificação resolve o problema em §8.6 (B1, N1, N8); este ADR registra como o código o implementa a partir de E5.

## Decisão

1. **Shell estático.** A área `apps/web/app/(learn)/` é gerada no build e renderizada no cliente. Rotas (nomes em inglês, ver [Idioma do código](idioma-do-codigo.md)): `/today` (Hoje), `/learn` (Aprender; vira o Mapa em J6), `/tree` (Minha Árvore), `/me` (Eu) e `/day/[n]`. `/day/1` a `/day/30` (`MAX_DAY_NUMBER`, `apps/web/lib/path/days.ts`) saem de `generateStaticParams`, com `dynamicParams = false`; fora de 1 a 30, 404. `/day/[n]` abre o Dia `n` da **Trilha ativa**, que é estado do Perfil (`prefs.active_path`) e nunca segmento de rota, query ou cabeçalho; a Faixa etária também não (RN-111, ver [Trilhas e catálogo](trilhas-e-catalogo.md)). Um Dia sem pack mostra "Em breve" (RF-09 CA2 e CA3); um `n` acima do `day_count` da Trilha ativa mostra "Este caminho tem {k} Paradas." com o link "Ver Aprender" e responde 200 (MJ-3).
2. **Sem sessão no servidor.** Toda página de `(learn)` declara `export const dynamic = "error"`: se alguém ler `cookies()`, `headers()` ou outro dado de requisição, o build falha. O ESLint e o `dependency-cruiser` proíbem módulos de sessão em `(learn)` (§8.5 regra 7). Os dados do aprendiz virão do IndexedDB e do pack (E6).
3. **Telas sensíveis são estados de tela.** Ajuda, check-in, História, Prática de fé, Fechar o dia, Espaço pessoal e as telas do Protocolo P vivem dentro da rota em que a pessoa está. Também são estados de tela, sem URL própria, o que vem com o jogo: Mapa, Guardião, Tesouro, Caderno de descobertas, Mochila, criação de Perfil de menor e visão do Responsável (Revisão 3, §9.2). Elas não mudam URL, query string nem fragmento e não criam entrada no histórico.
4. **Sobreposição sem histórico.** A ajuda abre com `HistorylessOverlay` (`@evolum/ui/historyless-overlay`), que usa o `<dialog>` nativo em modo modal: o navegador prende o foco, deixa o fundo inerte e fecha com Esc e com o gesto de voltar do Android. O componente nunca chama a History API. O parâmetro `section: violencia` (RF-23 CA6) fica só no estado do `CareProvider` (`apps/web/lib/care/care-provider.tsx`).
5. **Ajuda no app shell.** Os contatos ficam em `apps/web/lib/care/contacts.ts` (RN-60), embutidos no JavaScript do shell, nunca num pack. Quando E4 entregar `content/care/contacts.yaml` compilado, o módulo passa a ler esses dados, com os mesmos ids e números.
6. **"Sair agora".** `location.replace("/day/1")` (`apps/web/lib/care/leave-now.ts`). Como a ajuda nunca criou entrada no histórico, Voltar não a encontra (RF-25 CA1).
7. **Proxy.** No Next 16, `middleware.ts` chama-se `proxy.ts` (ver [Stack](stack.md)). O `matcher` de `apps/web/proxy.ts` exclui `/today`, `/learn`, `/tree`, `/me`, `/day/*`, `/packs/*`, `/audio/*`, `/_next/static/*`, `/_next/image`, `/serwist/*`, `/icons/*`, `/favicon.ico` e `/manifest.webmanifest`. Hoje o proxy não faz nada; a sessão entra em E7.
8. **Offline.** O service worker (Serwist, ver [Stack](stack.md)) põe em pré-cache, na instalação, os arquivos de `/_next/static`, os ícones e todas as páginas do shell (`/`, as quatro abas, `/day/1` a `/day/30` e `/offline`). Os packs e o manifesto (formato 2, um para todos, com todas as Trilhas) ficam num cache próprio (`evolum-packs-v1`, `apps/web/lib/packs/cache-name.ts`), fora do pré-cache do Serwist, para que uma atualização do app nunca apague um pack já guardado (RF-30 CA3); o worker guarda na instalação os packs de todas as Trilhas (RN-113) e o app os mantém (manifesto: rede primeiro; pack: aparelho primeiro; sempre `credentials: "omit"`). Documento que não está em cache cai em `/offline`. O registro do worker não recarrega a página ao voltar a rede (`reloadOnOnline={false}`), para não fechar uma ajuda aberta, e não pede ao worker para guardar a URL de cada navegação (`cacheOnNavigation={false}`).
9. **Áudio** (§8.6 item 6) chega em E6: grupo completo por Dia, `fetch` com `credentials: "omit"`.

## Regras e invariantes

- Nenhuma página de `(learn)` é dinâmica: `dynamic = "error"` em cada uma e o teste `apps/web/e2e/routes.spec.ts` confere que todas estão em `.next/prerender-manifest.json`.
- `/day/1` a `/day/30` estão no pré-render, `/day/31` é 404; `/day/5` e `/day/21` respondem 200 com "Em breve"; `/day/30` responde 200 com "Este caminho tem 21 Paradas." (`routes.spec.ts`).
- Nenhuma requisição do aprendiz leva o código de uma Trilha na URL, e trocar a Trilha ativa muda o Dia que `/day/[n]` abre sem mudar a URL (`apps/web/e2e/trilhas.spec.ts`).
- O proxy não roda em `(learn)`, `/packs/*` e `/audio/*`: `apps/web/lib/proxy-matcher.test.ts` usa `unstable_doesMiddlewareMatch` do próprio Next sobre o `config` exportado.
- Abrir a ajuda não muda a URL nem `history.length`; `section: violencia` mostra 190, 180 e 100 acima de 188 sem mudar a URL; "Sair agora" seguido de Voltar não volta à crise (`apps/web/e2e/care.spec.ts`).
- Em modo avião, sem Conta e sem pack, o shell abre e a ajuda funciona (`apps/web/e2e/offline.spec.ts`, I10).
- O check-in não guarda a resposta em lugar nenhum (nem `localStorage`, `sessionStorage`, cookie ou IndexedDB) e nenhuma requisição a leva (`care.spec.ts`).
- Uma tela nova de conteúdo sensível entra como estado de tela em `apps/web/lib/screens/**`, nunca como segmento de rota.

## Justificativa

A URL `/day/{n}` revela só o número do Dia, o que a especificação aceita (§8.6 item 4). Todo o resto acontece no aparelho. O `<dialog>` nativo dá acessibilidade e o gesto de voltar do Android sem tocar no histórico, sem biblioteca extra. O custo aceito é não usar Server Components com dado de usuário na área do aprendiz.
