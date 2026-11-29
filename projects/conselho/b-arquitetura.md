# EVOLUM — Parecer de Arquitetura (b)

> Papel: arquiteto de software sênior. Data: 29/11/2026.
> Fontes lidas: `log/01-evolum-historico-resumido.md`, `log/02-evolum-prompt-claude.md`, `log/arquitetura.md` e trechos relevantes de `log/TodaAConversa.txt` (seções de arquitetura tecnológica, ~linhas 2260–2300, 3290–3380, 5345–5820).
> Convenção: **[H]** = hipótese/estimativa a validar; **[V]** = verificar em documentação/preço atual antes de decidir. Não há nenhum número de custo aqui que deva ser usado sem conferir as páginas de preço vigentes.

---

## 0. Resumo executivo

1. **A direção está certa, o tamanho não.** Next.js + PostgreSQL + monólito modular em TypeScript na Vercel é uma escolha adequada para um time pequeno validar uma metodologia. Mas a especificação atual (2 apps, 8 packages, 10 domínios, 8 schemas, 17 bibliotecas "obrigatórias") é arquitetura de produto maduro aplicada a um piloto de 7 dias. Corte pela metade.
2. **O gargalo real não é técnico: é conteúdo revisado.** Um "Duolingo para a vida" com revisão teológica, médica e pedagógica gera um fluxo editorial caro. A arquitetura deve otimizar a vazão de conteúdo revisado e versionado, não a escala de usuários.
3. **Faltam três coisas críticas para o público-alvo:** (a) orçamento de desempenho e de dados móveis para celulares modestos; (b) estratégia offline real (que hoje contradiz a regra de "gabarito só no servidor"); (c) um fluxo de entrada sem atrito (modo convidado, login sem senha esquecível).
4. **Ledger de Seeds:** o desenho conceitual (append-only, inteiro, idempotente, compensatório) está correto. Proponho um desenho concreto em Postgres com garantias por constraint, não por disciplina de código, e alerto para uma armadilha concreta: o driver HTTP do Neon não suporta transações interativas.
5. **LGPD:** o risco maior não é o cadastro, é a **inferência**. Logs de "concluiu lição de Bíblia/Torá" e diários de sono/emoção são, na prática, dados sensíveis (convicção religiosa e saúde). Precisam de tratamento diferenciado desde o dia 1.
6. **Custos:** a infraestrutura de um MVP com até ~10 mil usuários ativos tende a ficar em dezenas a poucas centenas de dólares/mês **[H]**; o que pode explodir custo é IA generativa e SMS/WhatsApp para autenticação ou lembretes. Ambos devem ser opcionais e com teto.

---

## 1. Avaliação crítica da stack proposta

### 1.1 Manter

| Item | Por quê | Ressalva |
|---|---|---|
| **TypeScript strict, monólito modular** | Um time, uma linguagem, refatoração barata. Retirar .NET do MVP foi correto. | Monólito modular só funciona se as fronteiras forem impostas (lint de imports), não só desenhadas. |
| **Next.js App Router** | Server Components reduzem JS no cliente — importante para celulares fracos. CDN da Vercel serve conteúdo publicado barato. | App Router tem curva e armadilhas de cache; Server Actions não são API pública — para sincronização offline, use Route Handlers com contrato explícito. |
| **PostgreSQL** | Ledger exige ACID, constraints e transações. Também serve para grafo de conhecimento simples e busca textual em português. | — |
| **Drizzle ORM** | SQL explícito, leve, bom para constraints e SQL cru quando necessário (ledger). Suporta `pgSchema`. | Migrações geradas devem ser revisadas manualmente; constraints críticas (CHECK, UNIQUE parciais, revogação de UPDATE/DELETE) às vezes exigem SQL escrito à mão. |
| **Neon** | Postgres gerenciado, branches para preview, integração com Vercel, escala a zero. | (1) **Driver `neon-http` não suporta transações interativas** — o ledger precisa do driver WebSocket/Pool ou de operações em um único statement (ver §4). (2) Escala a zero causa latência de "acordar" a primeira requisição **[V]**. (3) Verificar disponibilidade de região em São Paulo e alinhar com a região das Functions **[V]**. |
| **Better Auth** | Roda dentro do seu banco, sem custo por usuário ativo (diferente de provedores SaaS que cobram por MAU). Tem plugins de login anônimo, magic link, OAuth e RBAC **[V: confirmar plugins na versão estável]**. | É biblioteca: segurança de sessão, rate limit e atualizações passam a ser responsabilidade de vocês. |
| **Tailwind + shadcn/ui** | Componentes copiados para o repo, sem runtime pesado, acessibilidade razoável via Radix. | Auditar o peso de cada componente; não importar a biblioteca inteira por hábito. |
| **Zod** | Validação única cliente/servidor, contratos de API e de conteúdo. | — |
| **Vitest + Playwright** | Necessários. Os testes de concorrência do ledger precisam rodar contra **Postgres real** (local em Docker ou branch Neon), nunca contra mock. | — |
| **Turborepo + pnpm** | Barato de manter e útil se houver 2 apps. | Só se justifica com ≥2 apps; com 1 app, um repositório simples basta. |
| **Sentry** | Erros em produção desde o piloto. | Configurar `beforeSend` para remover PII e conteúdo de diário/respostas abertas. |

### 1.2 Excesso para o MVP (adiar ou remover)

| Item | Recomendação | Motivo |
|---|---|---|
| **Zustand** | Remover. | Estado do servidor vem de RSC; estado local de uma lição cabe em `useState`/`useReducer`. Reintroduzir quando houver dor real. |
| **TanStack Query** | Remover no MVP. | Com RSC + Server Actions/Route Handlers, a maior parte do cache de dados some. Para o modo offline, a fila de sincronização é código específico (IndexedDB), não TanStack. |
| **Vercel AI SDK / `packages/ai`** | Não criar. | O fluxo essencial deve funcionar sem IA (regra do próprio projeto). Criar o package antes do caso de uso é abstração vazia, o que o próprio prompt proíbe. |
| **next-intl** | Adiar; manter strings em um dicionário `pt-BR` central. | O público inicial é Brasil. Isolar strings desde o dia 1 custa pouco; a biblioteca pode entrar quando houver segundo idioma. Se preferirem instalar agora, ok — é baixo risco, mas não é prioridade. |
| **Motion** | Usar CSS (transições, `prefers-reduced-motion`). | Biblioteca de animação pesa no bundle de aparelhos modestos. |
| **pgvector / GraphRAG** | Adiar (concordo com o documento). | Busca textual do Postgres (`tsvector` com dicionário `portuguese` + `unaccent`) resolve o MVP. |
| **8 packages** | Reduzir para 3: `db` (schema + migrações), `core` (domínio + casos de uso), `ui`. `config` pode ser arquivos na raiz. `auth`, `validation` e `i18n` vivem dentro de `core`/apps até haver reuso real. | Packages vazios aumentam atrito de build, versão e import sem ganho. |
| **10 domínios / 8 schemas Postgres** | Reduzir para **4 módulos** no MVP (ver §3). | Fronteiras demais antes de entender o domínio geram contratos errados e migrações cruzadas. |
| **2 apps Next.js desde o dia 1** | Ver §1.4. | Depende de quem vai editar conteúdo. |

### 1.3 O que falta (e é crítico para o público)

1. **Orçamento de desempenho explícito** (o requisito "celulares modestos e conexões lentas" não tem número em nenhum documento). Proposta de metas **[H — calibrar com teste em aparelho real Android de entrada]**:
   - JS inicial da rota de lição ≤ ~100–150 KB comprimidos.
   - Página de lição pronta para interação em ≤ 3–5 s em 3G lento simulado em aparelho de entrada.
   - Pacote de uma lição (texto + questões + explicações) em poucas dezenas de KB; imagens em SVG ou WebP pequenas; **sem fontes web customizadas** no MVP (fonte do sistema) ou uma única fonte subsetada.
   - Teste de regressão de bundle no CI (falha se ultrapassar o orçamento).
2. **Consumo de dados móveis como custo do usuário.** Para quem usa pré-pago com franquia, cada MB é dinheiro. Isso deve ser requisito de produto: "uma lição custa X KB" e um modo "economia de dados" (sem imagens/áudio).
3. **PWA de verdade.** Next.js não gera service worker sozinho. Usar Serwist (sucessor do `next-pwa`) ou service worker escrito à mão **[V: versão estável compatível com a versão do Next]**. Definir política de cache: conteúdo publicado e versionado = cache longo; dados do usuário = nunca em cache compartilhado; HTML autenticado = network-first.
4. **Estratégia offline coerente** — hoje há contradição (ver §5).
5. **Entrada sem atrito.** Público de baixa renda frequentemente não usa e-mail no dia a dia e esquece senhas. Proposta:
   - **Modo convidado**: começar a primeira lição sem cadastro (sessão anônima), vincular conta depois sem perder progresso.
   - Login com Google (a maioria dos Android já tem conta Google) + magic link/código por e-mail.
   - Login por telefone (SMS ou WhatsApp OTP) é o mais natural no Brasil, **mas tem custo por mensagem** e risco de fraude por bombeamento de SMS. Deixar para fase posterior, com teto de gasto e rate limit.
   - Recuperação de conta é um problema real para esse público; documentar o fluxo.
6. **Distribuição.** PWA não aparece em loja. Para descoberta e confiança, considerar publicar o próprio PWA na Play Store via TWA (Trusted Web Activity) numa fase posterior — custo baixo, sem app nativo. iOS tem limitações de PWA (push só com app instalado na tela inicial, armazenamento sujeito a limpeza) **[V]**.
7. **Canal de lembrete.** "Sem dependência digital" é princípio, mas algum lembrete gentil é necessário para retenção. Web Push é gratuito; WhatsApp é onde o público está, mas é pago e exige opt-in e cuidado com spam. Decisão de ADR.
8. **Rate limiting e anti-abuso** sem Redis: Vercel Firewall/WAF para limites por IP **[V: disponibilidade no plano]**, mais limites de domínio no Postgres (ex.: teto diário de Seeds por usuário).
9. **Backup e recuperação**: Neon tem point-in-time restore com janela que depende do plano **[V]**. Para um ledger, definir RPO/RTO e testar restauração uma vez antes do piloto.
10. **Métricas de produto próprias**, sem enviar comportamento religioso/saúde a terceiros (ver §7).

### 1.4 Um app ou dois?

- **Argumento para dois apps** (`web` e `admin`): superfície de ataque separada, bundle do estudante não carrega nada de admin, deploys independentes.
- **Argumento contra no MVP**: o dobro de configuração, auth compartilhada entre domínios (cookies/subdomínios), e o admin editorial com fluxo de revisão é um produto inteiro.

**Recomendação:**
- **Fase 0 (piloto de 7 dias):** conteúdo como arquivos versionados no repositório (YAML/MDX validados por Zod), revisados por pull request e importados para o banco no deploy por um script idempotente. Isso dá versionamento, histórico, diff e revisão "de graça". O fundador escreve; revisores externos comentam em documento compartilhado e alguém aplica.
- **Fase 1 (quando revisores não técnicos precisarem editar diretamente):** `apps/admin` separado, com RBAC, fluxo draft → review → published → archived e trilha de auditoria. Aí o Turborepo passa a pagar o custo.
- Se o fundador insistir em admin desde já, o mínimo viável é uma tela de "publicar/arquivar" e visualização de pré-visualização — não um CMS completo.

---

## 2. Visão de arquitetura

```mermaid
flowchart TB
  subgraph Cliente["Celular (PWA)"]
    UI["Next.js RSC + ilhas cliente mínimas"]
    SW["Service Worker (Serwist)<br/>cache de pacotes de lição versionados"]
    IDB["IndexedDB<br/>fila de tentativas offline (idempotency key)"]
    UI --- SW
    UI --- IDB
  end

  subgraph Vercel["Vercel (região próxima de SP) [V]"]
    CDN["CDN / cache de conteúdo publicado<br/>(imutável por versão)"]
    WEB["apps/web<br/>Route Handlers + Server Actions"]
    ADM["apps/admin (Fase 1)<br/>RBAC editorial"]
    CRON["Vercel Cron<br/>reconciliação do ledger, retenção LGPD"]
  end

  subgraph Core["packages/core (monólito modular)"]
    ID["Identity & Consent"]
    CT["Content & Knowledge<br/>(fontes, conceitos, trilhas, versões)"]
    LP["Learning Progress<br/>(tentativas, domínio por competência)"]
    EC["Economy<br/>(ledger XP/Seeds, loja, direitos)"]
  end

  subgraph Dados["Neon PostgreSQL"]
    PG[("schemas: identity · content · learning · economy")]
  end

  EXT1["Sentry (sem PII)"]
  EXT2["E-mail transacional (login)"]
  EXT3["IA (Fase 2+, opcional, com teto)"]

  UI -->|HTML/JSON| CDN
  CDN --> WEB
  IDB -->|POST /sync (lote idempotente)| WEB
  WEB --> Core
  ADM --> Core
  CRON --> Core
  Core -->|driver Pool/WebSocket p/ transações| PG
  WEB -.-> EXT1
  ID -.-> EXT2
  CT -.->|rascunhos apenas, nunca publica| EXT3
```

Regras de dependência (impostas por lint, ex.: `eslint-plugin-boundaries` ou `dependency-cruiser` **[V]**):
- `core/<módulo>/domain` não importa Next, Drizzle nem outro módulo.
- Um módulo fala com outro apenas por função pública do módulo (ou evento de domínio em tabela outbox), nunca lendo tabelas alheias.
- `economy` não conhece regras pedagógicas; recebe fatos ("lição X concluída com domínio por usuário Y") e aplica regras de recompensa.
- Arquivos server-only marcados com `import "server-only"`.

---

## 3. Domínios e entidades

### 3.1 Consolidação: de 10 domínios para 4 módulos no MVP

| Módulo MVP | Absorve (da proposta original) | Por quê |
|---|---|---|
| **identity** | Identity + consentimentos + papéis | Better Auth gera suas tabelas aqui; consentimento LGPD é parte da identidade. |
| **content** | Knowledge + Learning (estrutura) + Assessment (questões) | Tudo é conteúdo editorial versionado com o mesmo ciclo de revisão. Separar agora triplica o workflow editorial. |
| **learning** | Assessment (tentativas) + HumanGrowth (domínio por competência, árvore) | Estado do aprendiz. A Árvore da Vida é uma **projeção** do domínio por competência, não um domínio próprio. |
| **economy** | Gamification (XP, níveis, conquistas) + Rewards (Seeds) + Marketplace (loja) | Mesmo ledger, mesmas regras de idempotência e concorrência. |

Adiados: Habits, AI Mentor, SocialImpact (Floresta), Community, Spirituality como módulo separado. Missões práticas do MVP podem ser um tipo de atividade em `content` com autodeclaração em `learning`.

### 3.2 Entidades principais (MVP)

**identity**
- `user` (Better Auth), `session`, `account` (provedores), `verification`.
- `profile` (apelido, faixa etária declarada ≥18, preferências: modo economia de dados, tema, conteúdo espiritual opt-in/opt-out).
- `role_assignment` (learner, author, reviewer:{theology|health|pedagogy|finance}, publisher, admin).
- `consent` (finalidade, versão do texto, concedido_em, revogado_em) — append-only.

**content** (tudo versionado e imutável após publicação)
- `source` (tipo: `scientific | philosophical | religious_jewish | religious_christian | institutional`, título, autor, edição, **licença**, url/identificador).
- `reference` (source_id + localizador preciso: livro/capítulo/versículo, página, DOI; tradução usada).
- `concept`, `concept_relation` (tipo: `inspires | supports_evidence | contrasts | prerequisite | related`; **`epistemic_basis`** obrigatório; nunca `equivalent_to` entre tradições).
- `competency` (habilidade observável) ↔ `dimension` (12 dimensões).
- `path` → `unit` → `lesson` → `activity` → `question` (hierarquia proposta mantida; `school` pode ser só um atributo de `path` no MVP).
- `content_version` (id, entity_type, entity_id, n_versão, payload JSONB validado por Zod, status `draft|in_review|published|archived`, autor, revisores, publicado_em, `evidence_level` quando aplicável, `review_due_at`).
- `review` (version_id, reviewer, domínio, decisão, comentário).
- `lesson_pack` (artefato publicado: JSON compacto de uma lição numa versão, hash de conteúdo, tamanho em bytes — é o que vai para CDN e cache offline).

**learning**
- `attempt` (id gerado **no cliente** como UUIDv7 = chave de idempotência, user_id, `lesson_version_id`, iniciado/concluído, origem `online|offline_sync`).
- `answer` (attempt_id, question_version_id, resposta, correta, latência).
- `competency_mastery` (user_id, competency_id, nível, evidências, próxima_revisão — base da revisão espaçada).
- `mission_log` (autodeclaração de missão prática; texto livre **opcional** e tratado como potencialmente sensível).
- `learning_event` (fato de domínio para a economia e métricas: `lesson_completed`, `mastery_reached`, `review_done`…), com outbox.

**economy**
- `ledger_entry`, `balance`, `reward_rule`, `reward_grant`, `product`, `order`, `entitlement` (detalhe em §4).
- `achievement`, `user_achievement`, `level` (níveis derivados do saldo de XP; tabela de configuração).

### 3.3 Decisão: schemas Postgres por módulo?

Sim, mas só os 4 acima (`identity`, `content`, `learning`, `economy`), via `pgSchema` do Drizzle. Better Auth pode precisar de configuração para usar schema não-padrão **[V]**; se der atrito, deixar auth em `public` e registrar em ADR. Não criar 8 schemas.

---

## 4. Ledger de Seeds e XP

### 4.1 Princípios (concordo com o documento, com precisões)

- Valores inteiros (`integer`/`bigint`), nunca float.
- Append-only **imposto pelo banco**, não só "na aplicação": o papel de banco usado pela app tem `INSERT, SELECT` em `ledger_entry` e **não** tem `UPDATE, DELETE` (`REVOKE`), ou um trigger rejeita alterações.
- Correção = lançamento compensatório com `reverses_entry_id`.
- Cliente nunca envia valor, preço nem quantidade de Seeds; envia apenas **fatos** (tentativa concluída, intenção de compra de `product_id`) e uma chave de idempotência.

### 4.2 Modelo

```sql
-- XP e Seeds no mesmo ledger, moedas distintas
create table economy.ledger_entry (
  id               uuid primary key,              -- UUIDv7
  user_id          uuid not null,
  currency         text not null check (currency in ('XP','SEED')),
  amount           integer not null check (amount <> 0),
  kind             text not null,                 -- 'reward','purchase','reversal','adjustment'
  reward_grant_id  uuid,                          -- origem quando recompensa
  order_id         uuid,                          -- origem quando compra
  reverses_entry_id uuid references economy.ledger_entry(id),
  created_at       timestamptz not null default now(),
  check (currency = 'SEED' or kind <> 'purchase') -- XP nunca é gasto
);

create table economy.balance (
  user_id  uuid not null,
  currency text not null,
  amount   integer not null default 0 check (amount >= 0),  -- última linha de defesa
  primary key (user_id, currency)
);

-- Anti-farming por construção: a mesma regra não paga duas vezes o mesmo sujeito no mesmo período
create table economy.reward_grant (
  id          uuid primary key,
  user_id     uuid not null,
  rule_code   text not null,          -- 'lesson_completed','mastery','review',...
  subject_id  uuid not null,          -- lesson_id / unit_id / competency_id
  period_key  text not null,          -- 'once' | '2026-11-29' | '2026-W48'
  source_event_id uuid not null unique, -- learning_event que originou
  rule_version int not null,
  created_at  timestamptz not null default now(),
  unique (user_id, rule_code, subject_id, period_key)
);

create table economy."order" (
  id               uuid primary key,
  user_id          uuid not null,
  product_id       uuid not null,
  price_seeds      integer not null check (price_seeds > 0),  -- lido do servidor
  idempotency_key  uuid not null,
  status           text not null,     -- 'completed','reversed'
  created_at       timestamptz not null default now(),
  unique (user_id, idempotency_key)
);

create table economy.entitlement (   -- item digital entregue
  user_id uuid not null, product_id uuid not null, order_id uuid not null,
  primary key (user_id, product_id)  -- impede comprar o mesmo cosmético duas vezes
);
```

### 4.3 Fluxos

**Conceder recompensa (idempotente):**
1. `learning` registra `attempt` (chave = id do cliente; `ON CONFLICT DO NOTHING`) e emite `learning_event` na mesma transação.
2. `economy` consome o evento (no mesmo request no MVP; outbox/cron se precisar desacoplar): para cada regra aplicável, `INSERT INTO reward_grant ... ON CONFLICT DO NOTHING RETURNING id`. Se nada retornou, já foi pago — fim.
3. Se inseriu: insere `ledger_entry` (XP e SEED) e faz `UPDATE balance SET amount = amount + $n` (upsert). Tudo numa transação.

Repetição de requisição, retry de rede, sincronização offline duplicada ou duas abas abertas convergem para um único pagamento por causa das constraints `UNIQUE`, não por lock na aplicação.

**Comprar item:**
```sql
-- em uma transação (READ COMMITTED é suficiente)
insert into economy."order"(id,user_id,product_id,price_seeds,idempotency_key,status)
values ($id,$user,$product,(select price from economy.product where id=$product and active),$key,'completed')
on conflict (user_id, idempotency_key) do nothing returning id;
-- se não retornou: devolver o pedido existente (retry) e sair

update economy.balance set amount = amount - $price
 where user_id=$user and currency='SEED' and amount >= $price
returning amount;
-- 0 linhas => saldo insuficiente => ROLLBACK

insert into economy.ledger_entry(...) values (..., -$price, 'purchase', order_id);
insert into economy.entitlement(...) ...;   -- conflito => já possui => ROLLBACK
```
- O `UPDATE ... WHERE amount >= $price` é atômico por linha: duas compras concorrentes serializam no lock da linha de `balance`; a segunda reavalia a condição e falha se não houver saldo. Não precisa de `SERIALIZABLE` nem de Redis.
- `CHECK (amount >= 0)` garante que, mesmo com bug, o banco recusa saldo negativo.
- Como a entrega do item digital é uma linha de `entitlement` **na mesma transação**, débito e entrega são atômicos. Quando houver itens físicos ou de parceiros (efeito externo), usar outbox + estado `pending_fulfillment` + estorno compensatório em falha.

**Armadilha técnica (importante):** o driver `neon-http` do Drizzle não suporta transações interativas **[V: confirmar na versão atual]**. Opções: (a) usar o driver `neon-serverless` (WebSocket, `Pool`) ou `node-postgres` via pooler nas funções que tocam o ledger; (b) escrever cada operação como um único statement com CTEs encadeadas. Recomendo (a) para clareza e testes, registrado em ADR.

**Reconciliação:** cron diário verifica `balance.amount = sum(ledger_entry.amount)` por usuário/moeda e alerta divergências. Saldo é cache; ledger é verdade.

**Testes obrigatórios (contra Postgres real):** 50 requisições paralelas de conceder a mesma recompensa → 1 pagamento; 20 compras paralelas com saldo para 1 → 1 sucesso, saldo ≥ 0; retry com mesma chave → mesmo pedido; falha no meio da transação → nada persistido; reversão → saldo correto e trilha preservada.

### 4.4 Regras de recompensa

- `reward_rule` versionada (código, valores XP/Seeds, `period` — `once`, `daily`, `weekly` — e teto diário). Os valores da tabela do histórico (lição 20/5, domínio 50/10 etc.) entram como **configuração inicial**, não como constantes em código.
- Revisão espaçada paga no máximo uma vez por competência por dia (`period_key` = data). Repetir a mesma lição não paga de novo (`once`).
- **Teto diário de Seeds por usuário** (ex.: soma de grants do dia) como proteção adicional contra automação **[H: valor a calibrar no piloto]**.
- Regra constitucional implementada como teste: nenhuma `reward_rule` pode referenciar conteúdo com `tag = devotional/prayer/profession_of_faith`. O sistema pode registrar que uma lição de leitura bíblica foi concluída **como aprendizagem** (compreensão de texto), mas o projeto precisa decidir em ADR se isso paga Seeds — há tensão real com "sem recompensa por prática religiosa".

---

## 5. Contradições e premissas fracas encontradas

1. **Offline vs. "separe gabaritos do payload público e avalie no servidor".** Se o gabarito não está no cliente, não há feedback imediato offline — e feedback imediato é o coração do método. Para múltipla escolha, esconder o gabarito tem pouco valor: basta testar as alternativas. O que se protege, de fato, é a **emissão de Seeds**, e isso se protege com idempotência, tetos e regras server-side, não com segredo de gabarito.
   **Proposta:** o `lesson_pack` inclui gabarito e explicações (permite feedback instantâneo, offline e com uma única requisição em rede lenta). O servidor **recalcula** a correção ao receber a tentativa (não confia no "correto" enviado pelo cliente) e aplica tetos. Reavaliar quando Seeds tiverem valor real (benefícios patrocinados) — ADR obrigatório. Avaliações de certificação (se existirem) ficam online e com banco de questões não exposto.
2. **"Sem dependência digital / não otimizar tempo de tela" vs. modelo Duolingo.** Arquiteturalmente, isso significa: não instrumentar metas de engajamento como KPI principal, não implementar streak punitivo, e projetar notificações com teto. Vale registrar como invariante no `AGENTS.md`.
3. **Vercel Hobby "se elegível".** O plano Hobby é restrito a uso pessoal/não comercial **[V nos termos atuais]**. Um projeto público que recebe patrocínio/doação provavelmente não se enquadra. Planejar Pro (anunciado a partir de US$ 20/mês por membro, segundo a própria conversa) desde o lançamento público.
4. **"Docker em produção" proibido, mas testes de concorrência exigem Postgres real.** Não é contradição de fato: Docker em desenvolvimento/CI é ok e recomendado. Deixar explícito.
5. **"Público inicial adulto"** sem verificação de idade, com missão declarada de alcançar crianças ("não queremos que a ignorância determine o futuro de uma criança"). Se menores usarem, o art. 14 da LGPD (melhor interesse, consentimento parental para crianças) passa a valer. MVP: autodeclaração ≥18 no cadastro e termos claros; menores exigem ADR e revisão jurídica.
6. **Licença das traduções bíblicas.** Várias traduções modernas em português são protegidas por direitos autorais **[V caso a caso]**. O `source.license` não é burocracia: sem ele, o conteúdo pode ter de ser retirado. Escolher tradução de domínio público ou obter licença antes de publicar.
7. **"Monólito modular com DDD"** com um único desenvolvedor e conteúdo ainda inexistente. O risco é gastar semanas em fronteiras. Comece com 4 módulos e fronteiras impostas por lint; divida quando o código pedir.

---

## 6. Knowledge Engine

**Objetivo arquitetural:** rastrear de onde vem cada afirmação, separar tipos de conhecimento e permitir revisão/atualização sem quebrar o histórico de quem já estudou.

Decisões:
- **Imutabilidade por versão.** `content_version` publicado nunca é editado; edição gera nova versão. `attempt` referencia a versão exata estudada (exigido no prompt e correto).
- **Toda afirmação factual em uma lição aponta para `reference`.** Payload da lição tem blocos (`text`, `scripture`, `evidence`, `reflection`, `question`), e blocos `evidence`/`scripture` exigem `reference_id` (validação Zod falha sem isso).
- **`epistemic_basis` obrigatório** nas relações e nos blocos: `empirical | philosophical | jewish_tradition | christian_tradition | institutional | pedagogical_adaptation`. A UI mostra o rótulo ("Tradição judaica — adaptação pedagógica, não interpretação oficial"). Isso materializa a regra de "não apresentar equivalências como fatos".
- **Revisão por domínio:** conteúdo marcado `health`, `nutrition`, `mental_health`, `theology` exige aprovação de revisor daquele domínio + publisher (regra de dois pares). Implementar como checagem no caso de uso `publish`, não na UI.
- **`review_due_at`** para conteúdo de saúde/ciência (evidência envelhece). Cron lista conteúdos vencidos.
- **Grafo em Postgres:** `concept` + `concept_relation` com consultas recursivas (`WITH RECURSIVE`) para pré-requisitos. Suficiente para milhares de conceitos.
- **Busca:** `tsvector` em português com `unaccent`. pgvector só quando houver mentor IA com RAG e avaliação de qualidade.
- **IA no Knowledge Engine (fase 2+):** só gera **rascunhos** com estado `draft` e marcação `ai_assisted=true`; nunca publica; registra modelo/prompt usados para auditoria; limite de custo por mês.
- **Publicação gera `lesson_pack`** (JSON compacto, hash, tamanho). Esse artefato é o que vai para CDN e cache offline. URL contém o hash ⇒ cache imutável e barato.

---

## 7. Segurança e LGPD

**Dados sensíveis (art. 5º, II e art. 11 da LGPD):** convicção religiosa e dados de saúde.

Riscos específicos do Evolum:
1. **Inferência religiosa:** "usuário X concluiu 12 lições de Torá" pode revelar convicção religiosa. Tratar `attempt`/`learning_event` de trilhas espirituais como potencialmente sensíveis: não enviar a ferramentas de analytics de terceiros com identificador; métricas agregadas internas; acesso restrito.
2. **Diário (sono, energia, emoções, reflexões) e missões com texto livre:** dados de saúde e, potencialmente, religiosos. Opções, em ordem de preferência para o MVP:
   (a) diário **local-first** (só no aparelho, IndexedDB), com exportação manual; servidor recebe no máximo agregados que o usuário aceitar compartilhar;
   (b) se no servidor: consentimento específico e destacado, criptografia de coluna com chave fora do banco **[H: avaliar custo de gestão de chave]**, exclusão fácil.
   Recomendo (a) no piloto.
3. **Nunca** enviar diário, respostas abertas ou dados espirituais a LLM sem consentimento específico, e nunca para treinamento de terceiros.
4. **Logs e Sentry:** filtrar corpo de requisição; não logar respostas abertas.

Controles mínimos do MVP:
- Minimização: cadastro com apelido + e-mail/Google; sem CPF, sem data de nascimento completa (apenas autodeclaração ≥18), sem localização precisa.
- `consent` versionado; política de privacidade e termos em linguagem simples.
- Exportar e excluir conta (casos de uso reais no MVP; o ledger pode ser pseudonimizado em vez de apagado, se houver justificativa contábil — registrar em ADR).
- Retenção definida (ex.: logs de acesso por prazo curto; tentativas enquanto a conta existir) — o Marco Civil da Internet tem regra de guarda de registros de acesso para provedores de aplicação **[V com jurídico sobre aplicabilidade e prazo]**.
- Autorização server-side em todo caso de uso (checagem de `user_id` da sessão; nunca vindo do cliente). Testes automatizados "usuário A não lê dados de B".
- Admin: RBAC, 2FA obrigatório para papéis editoriais/admin, trilha de auditoria de publicação e ajustes de ledger.
- Rate limit em login, cadastro, sincronização e compra.
- Headers de segurança e CSP (Next middleware/config).
- Segredos só em variáveis da Vercel; `.env.example` sem valores; ambientes separados (dev/preview/prod) com bancos separados (branches Neon para preview **sem dados reais de produção**).
- **Transferência internacional:** se Vercel/Neon/Sentry processarem dados fora do Brasil, a LGPD exige base para transferência internacional (há regulamentação da ANPD sobre cláusulas-padrão **[V com jurídico]**). Preferir regiões no Brasil quando disponíveis; documentar fornecedores e regiões.
- Encarregado (DPO) e canal de titular — exigência a confirmar com jurídico para o porte/tipo de organização **[V]**.

---

## 8. Observabilidade

Mínimo suficiente, sem custo alto e sem vazar dados:
- **Erros:** Sentry (cliente e servidor), com scrubbing de PII, amostragem de performance baixa.
- **Logs:** logs estruturados (JSON) das Functions na Vercel com `request_id`, `user_id` pseudonimizado, módulo e caso de uso. Retenção de logs da Vercel depende do plano **[V]**; se precisar de mais, drenar para destino barato depois.
- **Métricas de negócio no próprio Postgres:** tabela de eventos de produto agregáveis (sem conteúdo), views para: lições concluídas, domínio por competência, retenção D1/D7/D30, revisões feitas, uso offline, Seeds emitidos vs. gastos. Isso atende às métricas do projeto (domínio, retenção, aplicação prática) sem ferramenta terceira.
- **Saúde do ledger:** job de reconciliação + alerta (e-mail) em divergência; métrica de grants rejeitados por idempotência (detecta bug ou abuso).
- **Performance real de campo:** Web Vitals (Vercel Speed Insights ou coleta própria) segmentada por tipo de conexão — é o único jeito de saber se o produto funciona em celular modesto.
- **Custo:** alerta de gasto na Vercel e no Neon; teto rígido para IA e mensageria.

---

## 9. Custos estimados por faixa de usuários

**Tudo aqui é hipótese [H] de ordem de grandeza**, assumindo: conteúdo publicado servido por CDN com cache longo; ~5–10 requisições dinâmicas por sessão; 1 sessão/dia por usuário ativo; sem IA generativa; sem SMS/WhatsApp; 1–2 membros no time Vercel. **Conferir preços atuais de Vercel, Neon, Sentry e e-mail antes de orçar.**

| Faixa (usuários ativos/mês) | Vercel | Neon | Sentry / e-mail / domínio | Total aproximado/mês [H] |
|---|---|---|---|---|
| Piloto (≤ 100) | Hobby só se elegível; senão Pro (US$ 20/membro) | Plano gratuito provável | Planos gratuitos | **US$ 0–50** |
| 1 mil | Pro | Gratuito ou plano pago de entrada | Gratuitos | **US$ 20–80** |
| 10 mil | Pro + algum excedente de uso | Plano pago (compute sempre ligado ou quase) | Pode exigir plano pago de e-mail/Sentry | **US$ 60–300** |
| 100 mil | Pro com uso relevante (Functions, banda, edge requests) | Plano pago com mais compute/armazenamento | Pagos | **US$ 400–2.000** |

**Multiplicadores que podem dominar o custo:**
- **IA generativa (mentor):** custo por usuário ativo pode superar toda a infraestrutura acima. Exigir: cache de respostas não personalizadas, modelo pequeno por padrão, teto mensal global e por usuário, e o fluxo essencial sem IA.
- **SMS/WhatsApp:** custo por mensagem; com 100 mil usuários e lembretes diários, vira a maior linha do orçamento. Preferir Web Push (gratuito) e e-mail.
- **Áudio/vídeo:** banda e armazenamento crescem rápido; e penalizam o usuário com plano de dados. Adiar.
- **Pessoas:** revisão teológica, médica e pedagógica custará mais que a infraestrutura em qualquer faixa. Isso precisa estar no orçamento de sustentabilidade.

Alavancas para manter barato: lições como JSON estático versionado na CDN; RSC e pouco JS; poucos round-trips por lição (um GET do pack + um POST da tentativa); Neon com escala a zero no início; nada de polling.

---

## 10. Decisões que merecem ADR

1. **Stack do MVP e cortes** (sem Zustand, TanStack Query, AI SDK, Motion; next-intl adiado ou não).
2. **Estrutura do monorepo:** 3 packages (`db`, `core`, `ui`) e regras de fronteira impostas por lint.
3. **Um app vs. dois** e **conteúdo como código na Fase 0** (arquivos versionados + importação idempotente) vs. admin editorial.
4. **Módulos e schemas Postgres:** 4 módulos/schemas; onde ficam as tabelas do Better Auth.
5. **Driver de banco e transações:** `neon-serverless`/Pool para escrita transacional vs. `neon-http` para leituras; região do banco e das Functions.
6. **Ledger:** modelo único XP+Seeds, append-only imposto por permissões, saldo como cache, reconciliação.
7. **Regras de recompensa e anti-farming:** `reward_grant` com chave única por período; tetos diários; versão das regras.
8. **Recompensa e conteúdo religioso:** o que pode e o que não pode pagar Seeds (decisão de produto/teologia com efeito técnico).
9. **Offline e gabarito no cliente:** gabarito no `lesson_pack` + recorreção no servidor; quando revisitar.
10. **Autenticação e entrada:** modo convidado + Google + e-mail; telefone/WhatsApp adiado; 2FA para admin; recuperação de conta.
11. **PWA e cache:** Serwist, política de cache por tipo de recurso, orçamento de desempenho e de dados.
12. **LGPD:** dados sensíveis por inferência, diário local-first, retenção, exclusão vs. pseudonimização do ledger, fornecedores e transferência internacional.
13. **Versionamento de conteúdo e revisão por domínio** (dois pares para saúde/teologia; `review_due_at`).
14. **Taxonomia epistemológica** (`epistemic_basis`) e licenças de fontes (incluindo traduções bíblicas).
15. **Observabilidade e analytics próprios** (sem rastreadores de terceiros para comportamento).
16. **Política de IA** (quando entra, provedor, teto de custo, dados permitidos, IA nunca publica).
17. **Público menor de idade** (fora do MVP; o que muda quando entrar).

---

## 11. Sequência de implementação recomendada (fatia vertical)

1. Repositório: Turborepo + pnpm, `apps/web`, `packages/{db,core,ui}`, CI com lint, typecheck, testes, build e **orçamento de bundle**.
2. Postgres local (Docker) + Neon dev; Drizzle com 4 schemas; migrações revisadas; roles com `REVOKE UPDATE, DELETE` no ledger.
3. Better Auth: convidado + Google + e-mail; vinculação de convidado → conta.
4. Conteúdo como arquivos (1 trilha, 1 lição real revisada, estrutura para 7 dias) → script de importação idempotente → `lesson_pack` publicado.
5. Tela de lição com feedback local, `POST /attempts` idempotente, recorreção no servidor, `learning_event`.
6. Economy: regras de recompensa, ledger, saldo, carteira; testes de concorrência contra Postgres real.
7. Loja com 1–2 itens cosméticos; compra atômica com entitlement.
8. Dashboard + Árvore como projeção de `competency_mastery`.
9. Service worker: cache de packs e fila offline de tentativas; teste em aparelho Android de entrada com rede lenta.
10. Privacidade: termos, consentimento, exportar/excluir conta; Sentry com scrubbing; reconciliação via cron.
11. Só então: `apps/admin` com fluxo de revisão.

**Critério de pronto do piloto, além dos do prompt:** a lição abre e funciona num Android de entrada em rede lenta dentro do orçamento definido; uma tentativa feita offline sincroniza uma única vez e paga uma única vez; o banco recusa saldo negativo e alteração de ledger mesmo se o código tentar.

---

## 12. Riscos principais (ordem de prioridade)

1. **Vazão de conteúdo revisado** insuficiente para sustentar um "Duolingo para a vida" — risco de produto, mas a arquitetura editorial (versionamento, revisão por domínio, packs) é a mitigação técnica.
2. **Over-engineering** consumir o tempo do fundador antes de pessoas reais usarem a primeira lição.
3. **Desempenho real em celular modesto** não medido — o público-alvo pode simplesmente não conseguir usar.
4. **LGPD por inferência** (religião/saúde) tratada tarde.
5. **Custos variáveis** (IA, mensageria) sem teto.
6. **Seeds ganharem valor real** (benefícios patrocinados) sem endurecer antifraude — exige revisão do modelo de ameaça antes da "Floresta" e da loja com parceiros.
