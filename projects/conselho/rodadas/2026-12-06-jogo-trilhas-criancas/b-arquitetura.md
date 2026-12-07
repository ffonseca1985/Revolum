# Parecer b · Arquitetura: jogo, Trilhas em matriz, crianças e personagens

- **Papel:** arquiteto de software (b), conselho Evolum.
- **Data:** 06/12/2026.
- **Pergunta respondida:** o que muda na arquitetura já construída (E0 a E6, branch `implementacao/integracao`) para suportar as seis decisões do fundador de 06/12/2026: Trilhas múltiplas em matriz, perfil de entrada, menores no piloto familiar, mapa de jogo com chefe e tesouro, personagens-guia e estética futurista. O que reaproveitar, refatorar e descartar, e quais ADRs escrever.
- **Fontes lidas:**
  - `00-pergunta-e-decisoes.md` desta rodada.
  - Especificação `n` Rev. 2.1: §2.2 (I1, I3, I4, I5, I10, I11, I17, I28, I33), §6.2 (RN-12 a RN-18), §7.1 a §7.3, §8.6 a §8.10, RNF-01 a RNF-03, E6, E7, E17, §11.
  - `docs/adr/`: todos os dez arquivos (fronteiras, persistência, driver, identificador, idioma, stack, gabarito no pack, renderização do aprendiz, observabilidade, README).
  - Código: `packages/content/src/domain/{model,pack,schemas,rules,import-plan}.ts`, `packages/content/src/infra/schema.ts`, `packages/economy/src/domain/rewards.ts`, `packages/learning/src/domain/*`, `packages/ui/src/tokens.css`, `apps/web/lib/{packs,path,local,screens}/**`, `apps/web/app/**`, `apps/web/scripts/build-packs.ts`, `scripts/content-build.ts`, `tests/architecture/naming.ts`, `content/**`.
  - Meu parecer anterior: `projects/conselho/b-arquitetura.md` (ADR 17, menores; Motion substituído por CSS).
- **Convenções:** [H] hipótese; [V] conferir na fonte ou com jurídico; [F] decisão do fundador; [D2] recomendação do teólogo cristão.

---

## 1. Resumo

1. **A base aguenta, e boa parte já está pronta.** O banco já é multi-Trilha (`content.path`, `lesson_version.path_id`, `mission UNIQUE (path_id, day_number)`), o `subject_id` do XP já é `"{path}:{day}"`, o pack já carrega `path` e é por hash. O que é de uma Trilha só é o **modelo de conteúdo** (`ContentModel.path` no singular, `selectDays` agrupado só por `day_number`), o **manifesto** e três lugares do app (`lib/path/days.ts`, chaves do IndexedDB por `day_number`, lista do Aprender). Isso é refatoração de dias, não reescrita.
2. **Menores não tocam o servidor. Nunca.** Perfil de menor existe só no aparelho, criado por um Perfil adulto do mesmo aparelho, sem Conta, sem fila de sincronização, sem Sentry. Com isso, `identity`, `learning`, `economy` e `insights` não mudam por causa de menores, e I17 continua verdadeiro **para Conta** ("Conta só 18+"). A garantia é de tipo e de teste, não de disciplina.
3. **O piloto familiar não precisa de E7 a E9.** Ele roda inteiro como Visitante. Isso muda a ordem do plano: o caminho crítico passa a ser conteúdo multi-Trilha, Perfis de menor, mapa e arte, e não Conta e ledger no servidor.
4. **Mapa, chefe e tesouro são uma projeção pura**, irmã da Árvore: `projectMap(layout, progress) → MapState`, determinística e monotônica, sem estado "bloqueado" no tipo. Chefe é um Dia de consolidação que vale o XP de qualquer Lição. Tesouro é fixo por mundo e sai por **conclusão**, nunca por acerto.
5. **Personagens e estética cabem no orçamento se forem SVG e CSS.** Sem Lottie, Rive, Pixi, Three nem Phaser. Animação só com CSS, Web Animations API e View Transitions, todas nativas e de custo zero no bundle, desligadas em Modo calmo e em `prefers-reduced-motion`. O orçamento de bundle de E17 precisa vir **antes** da arte.
6. **Decisão 6 (entretenimento):** o prazer mora na atividade (Itens, descoberta, mapa, guia, modo livre curto), não no mecanismo de retorno. Nenhuma regra nova de XP; fim natural em toda sessão; nenhuma métrica de tempo de tela; nada depende de dias seguidos. A tensão com "precisar cada vez menos do app" é [F] e da integração (§8A).
7. **Quatro ADRs novos e três atualizações.** Lista em §12.

---

## 2. O que o código já tem e onde ele assume uma Trilha só

| Lugar | Estado hoje | Multi-Trilha? |
|---|---|---|
| `content.path`, `content.lesson_version (path_id, day_number, content_hash)`, `content.mission UNIQUE (path_id, day_number)` | Pronto | Sim |
| `economy` `LearningFact.subjectId = "{path_code}:{day_number}"` | Pronto | Sim |
| `learning.graduation PK (user_id, path_id)`, `attempt.lesson_version_id` | Pronto | Sim |
| `LessonPack.path`, nome do pack por `content_hash` | Pronto | Sim |
| `QueuedEvent.attempt.payload.path` | Pronto | Sim |
| `ContentModel.path?: Located<Path>` (singular); `loadModel` sobrescreve a cada arquivo de `content/paths/` | **Uma só** | Não |
| `selectDays` agrupa por `day_number`; dois Dias 1 de Trilhas diferentes colidem | **Uma só** | Não |
| `rules.ts`: `day_number > model.path.day_count`; `day1_open_answer` preso a `content/days/01.yaml` | **Uma só** | Não |
| `import-plan.ts`: `path: model.path` (uma) | **Uma só** | Não |
| `PackManifest { path, days }` | **Uma só** | Não |
| `apps/web/lib/path/days.ts` (`PATH_DAY_COUNT = 21`), `learn-list.tsx`, `day/[n]` e o precache do Serwist | **Uma só** | Não |
| IndexedDB do Perfil: `days_done` e `lesson_resume` com `keyPath: "day_number"`; `ProgressCache.lessons` por número do Dia | **Uma só** | Não |
| `DeviceProfile.adult_declared_at`; `age-declaration.tsx` com saída "menos de 18 → bloqueio" | Só adulto | Não |
| `tokens.css`: tema claro único, `prefers-reduced-motion` global | Sem tema por Trilha | Parcial |

Conclusão: **o servidor está à frente do cliente**. A refatoração fica em `@evolum/content` (modelo, regras, manifesto) e em `apps/web` (navegação e chaves locais).

---

## 3. Trilhas em matriz

### 3.1 Decisão recomendada

**A matriz é metadado de catálogo, não estrutura.** A unidade continua sendo a Trilha (`path`), uma sequência de Dias. Cada célula da matriz que existir de fato é uma Trilha própria, com código próprio. Idade, assunto e dificuldade são atributos da Trilha, usados para filtrar e recomendar.

```yaml
# content/paths/raciocinio-9-11.yaml
code: raciocinio-9-11
title: "Raciocínio"
subject: raciocinio          # lista fechada em content/subjects.yaml
audience: child_9_11         # lista fechada: child_6_8, child_9_11, teen_12_14, teen_15_17, adult  [F + psicólogo r]
difficulty: 1                # 1..3; atributo do conteúdo, nunca da pessoa
symbol: compass              # id de um SVG do catálogo de símbolos
color: "#1a6fb0"             # validado por contraste no content:check
guide: pitagoras             # content/guides/pitagoras.yaml
day_count: 10
worlds:                      # ver §6
  - { id: w1, title: "...", days: [1, 2, 3, 4, 5], boss_day: 5, treasure: t-w1 }
  - { id: w2, title: "...", days: [6, 7, 8, 9, 10], boss_day: 10, treasure: t-w2 }
```

Layout de arquivos: `content/paths/<code>.yaml` e `content/days/<code>/NN.yaml`. As Missões, Histórias e Templates continuam compartilháveis entre Trilhas (o `code` da Missão já é global e estável).

**Alternativas rejeitadas:**
- *Uma Trilha com variantes por idade e dificuldade dentro de cada Dia.* Multiplica a lógica do player, do pack e da revisão por célula. Cada Dia teria de ser assinado em várias variantes de uma vez. Rejeitado.
- *Gerar a matriz inteira (idade × assunto × dificuldade).* 5 × N × 3 Trilhas sem conteúdo revisado. O gargalo do Evolum é conteúdo revisado, não estrutura. Concordo com o orquestrador: 2 ou 3 Trilhas no piloto familiar.

**Dificuldade sem nível nomeado (§11 item 2).** `difficulty` serve para recomendar e para escolher a versão (`level`) dos Templates. Ele nunca aparece como selo da pessoa ("você é nível 2"), nunca é condição para abrir outra Trilha (I1) e nunca sobe por desempenho. A mesma Competência pode ser praticada em duas Trilhas com `level` diferente do mesmo Template: o motor de Itens (E3) já resolve isso sem mudança.

### 3.2 Mudanças no código

| Onde | Mudança |
|---|---|
| `packages/content/src/domain/model.ts` | `paths: Map<string, Located<Path>>`; `days` indexados por `(path, day_number)`; erro se `day.path` não existir. |
| `schemas.ts` | `pathSchema` ganha `subject`, `audience`, `difficulty`, `symbol`, `color`, `guide`, `worlds`; novo `subjectsSchema`, `guideSchema`. |
| `pack.ts` | `selectDays` agrupa por `path` e depois por `day_number`. `PACK_FORMAT = 2`. |
| `pack.ts` (manifesto) | `PackManifest { format: 2, draft, paths: Record<code, { title, subject, audience, difficulty, symbol, color, guide, day_count, worlds, days: Record<n, hash> }>, art: Record<id, hash> }`. Um manifesto só, igual para todos. |
| `rules.ts` | `day_count` por Trilha; `day1_open_answer` por regra de conteúdo (Trilha adulta, Dia 1), não por caminho de arquivo; regras novas de §5.4 e §6.3. |
| `import-plan.ts` | `paths: [...]` em vez de `path`. Nenhuma migration: as tabelas já servem. Só `subject`, `audience` e `difficulty` **não** vão ao servidor (o servidor não precisa deles; menos dado, menos inferência). |
| `apps/web/lib/path/days.ts` | Sai a constante 21. `MAX_DAY_NUMBER` (maior `day_count` aceito, ex.: 30) para as rotas estáticas; a lista de Dias vem do manifesto. |
| `apps/web/lib/packs/pack-client.ts` | Lê o manifesto v2; `loadPublishedDays(pathCode)`. |

### 3.3 A Trilha ativa não vai na URL

Hoje `/day/[n]` não diz a Trilha. Recomendo manter assim: **a Trilha ativa é estado do Perfil (IndexedDB), não segmento de rota.** Rotas continuam `/today`, `/learn` (vira o mapa), `/tree`, `/me` e `/day/[n]`, com `n` de 1 a `MAX_DAY_NUMBER`.

Motivo: uma rota `/path/raciocinio-9-11/day/3` gravaria nos logs da plataforma de deploy, com o IP, que há uma criança naquele endereço. É a mesma lógica do ADR de renderização (§8.6, I11) aplicada a um dado novo: idade. Custo: um link para um Dia de outra Trilha não existe. Aceitável; o Evolum não tem botão de compartilhar (§11 item 19).

### 3.4 Packs: baixar todos, enquanto couber

RF-30 já manda o aparelho guardar **todos os packs publicados**. Mantenha isso no piloto: se cada aparelho baixa os mesmos arquivos, a lista de hashes pedidos não revela que Trilha (nem que idade) o aparelho usa. Conta de ordem de grandeza: o pack do Dia 1 hoje tem cerca de 12 KB **[H: medir com conteúdo real]**; 3 Trilhas × 10 a 21 Dias × 15 KB ≈ 0,5 a 1 MB, baixados depois da primeira Lição e fora do modo economia de dados. Quando o catálogo passar do orçamento (ex.: 2 MB **[H]**), abre-se ADR: baixar por Trilha escolhida, aceitando a inferência, ou agrupar packs em lotes iguais para todos.

### 3.5 Chaves locais por Trilha

`days_done`, `lesson_resume` e `ProgressCache.lessons` passam a usar a chave `"{path}:{day_number}"`, a mesma do `subject_id` do XP. Isso exige `openProfileDb` na **versão 2** com `onupgradeneeded` que copia os registros antigos para `renovar-a-mente:n`. Teste obrigatório: abrir um banco v1 com dados de fixture, atualizar, conferir que nada sumiu (I4, I5). Mesmo que hoje só a família tenha dados, o caminho de migração local precisa existir antes do primeiro dado real: o Visitante não tem cópia no servidor.

---

## 4. Perfil de entrada ("conhecer a pessoa")

### 4.1 Decisão

**Só no aparelho, sem texto livre, sem data de nascimento.** Uma store nova no banco do Perfil, `intake`, marcada **Nunca** vai ao servidor em §7.2.

| Pergunta | Forma | Guardado como |
|---|---|---|
| Idade | Faixa (`audience`), escolhida pelo adulto que cria o Perfil | `age_band` no `DeviceProfile` |
| O que já sabe | Pré-teste curto com Itens `assessment_role: pre` (já existe no Dia 1) | Só o resultado agregado por Competência |
| Interesses | Escolha múltipla de lista fechada (`content/subjects.yaml`) | Códigos |
| Objetivos | Escolha de lista fechada | Códigos |

Nenhum campo de texto livre (I12, RN-63). Nenhuma escala de autoavaliação emocional.

### 4.2 Recomendação de Trilha

Função pura `recommendPaths(intake, catalog) → PathCode[]` em `@evolum/learning/domain`. Ela recebe o catálogo como dado simples (não importa `@evolum/content`, regra 1 de fronteiras). Regras verificáveis:

- Só filtra por `audience`; os outros critérios **ordenam**, não escondem. Todas as Trilhas da faixa continuam visíveis e abertas (I1).
- A pessoa (ou o responsável) escolhe; a sugestão nunca escolhe sozinha.
- Determinística: o mesmo `intake` e o mesmo catálogo dão a mesma lista (teste de propriedade).
- Refazer o perfil de entrada é permitido e não apaga progresso.

### 4.3 E o adulto com Conta?

O `intake` de um adulto também não vai ao servidor. O servidor só fica sabendo a Trilha pelo `path` das tentativas, como já é hoje (necessário para o XP). Interesses e objetivos podem revelar fé ou saúde por inferência (ex.: objetivo "ansiedade"); por isso ficam fora de `identity.profile`. O campo `Prefs.focus` (RF-03 tela 2) é substituído pelo `intake` (ver §8).

---

## 5. Menores: tudo local, sem Conta, sob o responsável

### 5.1 Base legal, com marcas

- LGPD art. 14: tratamento de dados de crianças no melhor interesse; para crianças, consentimento específico de pelo menos um dos pais ou responsável, com esforço razoável do controlador para verificar quem consentiu **[V jurídico]**. A ANPD publicou enunciado admitindo outras bases legais além do consentimento para dados de crianças, sempre no melhor interesse **[V: conferir texto e número do enunciado]**.
- ECA (Lei 8.069/1990): criança até 12 anos incompletos, adolescente de 12 a 18 **[V]**.
- Lei 15.211/2025 ("ECA Digital"): obrigações para produtos de tecnologia dirigidos a menores ou de acesso provável por eles, com proteção por padrão, ferramentas de supervisão parental e proibição de caixas de recompensa em jogos **[V: conferir artigos, vigência e se um PWA gratuito sem Conta e sem coleta está no escopo]**. Se a proibição de caixas de recompensa se confirmar, ela reforça I3 em lei: o tesouro **tem** de ser fixo.
- Pergunta aberta para o jurídico **[V]**: se nenhum dado do menor sai do aparelho, o Evolum é controlador do tratamento que o código faz no aparelho? A arquitetura abaixo reduz o risco ao mínimo técnico; não substitui o parecer.

### 5.2 Decisão

1. **Perfil de menor existe só no aparelho.** `DeviceProfile` vira união discriminada:

   ```ts
   type DeviceProfile =
     | { kind: "adult"; profile_id; nickname; adult_declared_at: string; linked_user_id: string | null; pin_hash; pin_salt; created_at }
     | { kind: "minor"; profile_id; nickname; age_band: MinorAgeBand; guardian_profile_id: string;
         guardian_consent_at: string; consent_text_version: string; linked_user_id: null; pin_hash; pin_salt; created_at };
   ```

   `linked_user_id: null` é literal no tipo: o compilador recusa ligar um menor a uma Conta.
2. **Só um adulto cria Perfil de menor**, de dentro de um Perfil adulto já criado no aparelho, com tela de consentimento versionada (texto revisado pelo jurídico e pelo psicólogo r). A resposta "Tenho menos de 18" na entrada deixa de ser um beco: vira "Peça a um adulto responsável para criar seu Perfil" com a ajuda à mão (I10).
3. **Sem fila, sem rede autenticada.** Para Perfil `minor`: nenhuma escrita em `sync_queue`; `lib/api/authed.ts` (E7) recusa qualquer chamada; a oferta "Guardar minha árvore" (Conta) não aparece.
4. **Sem Sentry com menor no aparelho.** No piloto familiar, sem `NEXT_PUBLIC_SENTRY_DSN` (o ADR de observabilidade já garante que, sem DSN, nenhum código do Sentry vai ao aparelho). Depois do piloto: `instrumentation-client.ts` só carrega o Sentry se `evolum-meta` não tiver nenhum Perfil `minor` **[H: custo de uma leitura de IndexedDB no início]**.
5. **Conteúdo por faixa, decidido no build.** O `content:check` recusa: Dia de Trilha com `audience` de menor que tenha `topic: perdao`, `sensitive_flags` de crise ou violência, `content_warning`, Protocolo P ou `safety_gate`. A Camada de fé numa Trilha infantil exige o Revisor bíblico do domínio e a revisão do psicólogo (r) **[F: quais domínios assinam conteúdo infantil]**.
6. **Ajuda para criança.** "Preciso de ajuda agora" continua em todas as telas (I10), com uma seção de contatos para criança e adolescente (ex.: Disque 100, Conselho Tutelar) em `content/care/contacts.yaml` **[V: números e horários; psicólogo r define o texto]**.
7. **PIN dos adultos antes do piloto.** Com crianças no mesmo celular, o Perfil adulto sem PIN expõe Espaço pessoal, fé e reflexões a quem tocar no nome. RN-71 está como "P" (depois); recomendo antecipar o **bloqueio por PIN** (sem a cifragem, que pode seguir como P) para antes do piloto familiar. O mesmo PIN protege a criação e a exclusão de Perfis de menor.
8. **O responsável vê o mapa e a Árvore do menor, nada mais.** No mesmo aparelho, o Perfil adulto pode abrir uma visão de leitura do progresso do menor (mapa, Árvore). Nunca o `personal` nem o `faith_seen`. Não há painel remoto.
9. **Exclusão.** "Apagar este Perfil" (pelo responsável, com PIN) apaga `evolum-profile-{id}` e a entrada em `evolum-meta`. Teste E2E.

### 5.3 O que **não** muda

`identity`, `learning`, `economy`, `insights`, migrations, papéis do banco e rotas de API. I17 é reescrito, não revogado: **"Conta só para 18+. Perfil de menor só no aparelho, criado por um adulto do aparelho."** O teste de E7 (registro sem 18+ → 403) continua igual.

### 5.4 Garantias e testes

| Garantia | Como se prova | Etapa |
|---|---|---|
| Menor nunca ligado a Conta | Tipo (`linked_user_id: null`) + teste de `linkProfile` | Perfis de menor |
| Nenhuma requisição com dado de menor | E2E: Perfil menor faz Lição, Missão e mapa; inspecionar **toda** requisição (corpo, URL, query, cabeçalhos), como o teste de I11 | Perfis de menor |
| `sync_queue` vazia para menor | Teste de unidade da camada local | Perfis de menor |
| Conteúdo proibido fora de Trilha infantil | Fixtures no `content:check` (uma por regra) | Multi-Trilha |
| Sem Sentry com menor | Teste de componente do `instrumentation-client` | Depois do piloto |
| Menor não cria Perfil sozinho | E2E: entrada → "menos de 18" → sem caminho para Lição | Perfis de menor |

---

## 6. Mapa de jogo, chefe, tesouro e descobertas

### 6.1 Decisão

**O mapa é uma projeção pura, irmã da Árvore**, em `@evolum/economy/domain/map.ts`, ao lado da futura `tree.ts` (E10). Entrada: o `layout` da Trilha (`worlds` do manifesto, dado simples) e o progresso local (`ProgressCache`). Saída:

```ts
type NodeState = "done" | "current" | "ahead";      // não existe "locked"
interface MapState {
  worlds: { id: string; nodes: { day: number; state: NodeState; boss: boolean }[]; treasure: { id: string; found: boolean } }[];
  discoveries: string[];                              // ids fixos, vindos do conteúdo
}
```

- **Sem estado bloqueado no tipo.** Todo Dia do mapa abre (I1). `ahead` é só desenho ("ainda não visitado").
- **Monotônica (I5, RN-17).** `map(t2) ⊇ map(t1)`: nó `done` nunca volta; tesouro achado nunca some. Teste de propriedade com sequências aleatórias, o mesmo desenho do teste da Árvore.
- **Chefe** é um Dia normal da Trilha (`boss_day`), de consolidação, com Itens de Revisão das Competências do mundo. Vale o XP de qualquer Lição (10, `lesson_completed`), sem bônus (I3, RN-06). Não tem barra de vida, vidas, tempo (I27) nem "perdeu". "Não sei" conclui como em qualquer Lição (I4).
- **Tesouro** é fixo por mundo, declarado no conteúdo, entregue quando o chefe é **concluído**, nunca por acerto. Se o tesouro dependesse de acerto, seria recompensa por desempenho; e se o tesouro for conteúdo (uma fala do guia, um cartão histórico), dependeria de desempenho para abrir, o que I1 proíbe. O conteúdo do tesouro também fica acessível em outro lugar (ex.: a página do guia) **[H: decisão de produto]**.
- **Tesouro não é moeda.** Nada de "moedas", "gemas", "baú de moedas" contáveis (I33). O teste de arquitetura de I33 já recusa `coin`; o lint de termos (RN-58a) recebe `moeda`, `moedinha`, `gema`, `vidas`, `game over`, `bloqueado`, `nível` para os textos da interface e do conteúdo infantil.
- **Descobertas** são ids fixos por Dia, declarados no conteúdo. Nenhum sorteio, nenhuma chance (I3). O schema do conteúdo não aceita campo de probabilidade (mesma técnica do campo de bloqueio de I1 em `rules.ts`).

### 6.2 Onde o mapa vive no app

O mapa substitui a lista de `/learn` (`learn-list.tsx`). É estado derivado, não guardado: nenhuma store nova de "mapa". `ProgressCache` ganha só `treasures_found` (ids), e mesmo esse é derivável; prefiro **não** guardar e recalcular, para não haver duas verdades **[H: medir custo no aparelho de referência]**.

### 6.3 Regras de conteúdo novas (`content:check`)

- `worlds[].days` cobre `1..day_count` sem buraco e sem repetição; `boss_day` pertence ao mundo e é o último dele.
- `treasure` e `discoveries` referenciam ids existentes e publicados.
- Nenhum campo `chance`, `probability`, `random`, `weight` em qualquer arquivo de conteúdo.

---

## 7. Personagens-guia

### 7.1 Formato dos assets

| Opção | Peso típico | Offline | Animação | Decisão |
|---|---|---|---|---|
| **SVG estático otimizado (SVGO), poucas poses** | ~5 a 20 KB gzip por pose **[H: medir com a arte real]** | Sim, imutável por hash | CSS sobre grupos do SVG | **Recomendado** |
| WebP raster | 15 a 60 KB por pose em 2x | Sim | Só troca de quadro | Para cenários de fundo, se o ilustrador exigir |
| Lottie (`lottie-web`) | Runtime de dezenas de KB + JSON | Sim | Rica | Rejeitado: runtime pesado; mesma razão de Motion |
| Rive | Runtime com WASM | Sim | Rica | Rejeitado: WASM e GPU em aparelho de 2 GB |
| Pixi, Three, Phaser (canvas/WebGL) | Centenas de KB | Sim | Rica | Rejeitado: fora do orçamento e da acessibilidade |

- Arte fora do pack: `/art/{content_hash}.svg`, `Cache-Control: immutable`, listada no manifesto (`art`). Um personagem aparece em muitos Dias; colocá-lo no pack o duplicaria.
- Baixada com os packs (§3.4), sem credenciais. Arte não é sensível.
- Cada pose tem texto alternativo no conteúdo; o personagem nunca é o único portador de informação (RNF-04).
- Licença da arte: original, por encomenda, com licença de uso escrita no repositório (`content/art/LICENSES.md`). Nenhuma semelhança com personagens, cenários ou fases da Sega (*Castle of Illusion*, *World of Illusion*) nem da Disney; inspiração de sensação **[V jurídico antes de publicar]**. Se a arte for feita com ferramenta de IA fora do produto, é decisão editorial e de licença **[F]**; I15 trata de IA no produto, não do ateliê, mas a política precisa estar escrita.

### 7.2 Falas

- `content/guides/<code>.yaml`: nome, período, uma linha de apresentação, poses, e as falas por Dia ficam no Dia (`guide_lines`), assinadas como qualquer bloco.
- **Nenhuma citação inventada.** Uma fala é "escrita pelo Evolum, no papel de Sócrates". Citação atribuída ao personagem real só com `references` verificável (mesma disciplina de RN-51 para versículos). Regra do `content:check`: texto entre aspas em `guide_lines` exige `quote_ref` **[H: a regra exata é do linguista n]**.
- Revisor: novo domínio de revisão `history` (fidelidade histórica) e, para Trilhas infantis, `child_development` **[F: quem são os revisores]**. Isso exige migration no `CHECK` de `content.review.domain` e entrada em `content/reviewers.yaml`.
- Voz: a mesma voz local do aparelho (`lib/speech`), sem voz sintética própria e sem IA (I15).

---

## 8. Estética futurista e animação

### 8.1 Decisão

- **Motion continua proibido**, e a lista se estende a `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `pixi.js`, `three`, `phaser`, `gsap` (`.dependency-cruiser.cjs` e `packages/eslint-config/restrictions.js`). Motivo: o mesmo de sempre (peso em Android de entrada), agora com mais tentação.
- **Ferramentas permitidas, todas nativas:** transições e `@keyframes` CSS; Web Animations API (`element.animate`); View Transitions entre estados da mesma página (troca de tela no player, abertura do mapa) **[V: suporte no Chrome Android do aparelho de referência; sem suporte, a tela troca sem animação]**.
- **Só `transform` e `opacity`.** Nada de `filter: blur`, `backdrop-filter`, sombras animadas ou animação de `width`/`top`. Nenhuma animação em laço contínuo fora da tela visível.
- **Modo calmo (I28) e `prefers-reduced-motion` desligam toda animação de jogo.** Hoje o `tokens.css` já zera durações com `prefers-reduced-motion`; o Modo calmo precisa do mesmo efeito por atributo (`html[data-calm]`). Teste de componente: com Modo calmo, nenhum elemento do mapa tem animação ativa (`getAnimations().length === 0`).
- **Tema por Trilha por variáveis CSS.** `--path-color`, `--path-color-strong`, `--path-on-color`, definidos a partir do manifesto. O `content:check` calcula o contraste de `color` contra `surface` e `on-color` e recusa abaixo de 4,5:1 (texto) e 3:1 (UI), como `tokens.css` promete hoje.
- **Tema escuro "futurista" é um conjunto de tokens, não outra folha de estilo.** Um `data-theme` no `<html>`, com a mesma verificação de contraste.
- **Fonte.** Sem fonte de exibição baixada, ou uma só, variável, com subconjunto latino ≤ 30 KB e `font-display: swap` **[H]**. Fonte de corpo continua a do sistema (RNF-01).

### 8.2 Orçamento (RNF-01), com números a medir

| Item | Orçamento | Situação |
|---|---|---|
| JS inicial da rota de Lição | ≤ 150 KB gzip (inalterado) | O mapa entra por `import()` só em `/learn`; o player não carrega código do mapa |
| Primeira visita | ≤ 500 KB (inalterado) | Arte do guia da Trilha ativa conta aqui; as demais vêm depois da primeira Lição |
| Pack de um Dia | ≤ 100 KB sem áudio (inalterado) | Arte fora do pack |
| Arte por Trilha (guia + símbolos + fundo do mapa) | ≤ 150 KB gzip **[H, novo]** | Verificado no `content:build` |

**O orçamento de bundle de E17 precisa entrar no CI antes da primeira peça de arte**, não no fim. Sem medição automática, a estética de jogo come o orçamento em silêncio.

---

## 8A. Decisão 6: "também é entretenimento"

Chegou durante a rodada (decisão 6 em `00-pergunta-e-decisoes.md`): a pessoa deve querer abrir o app pelo prazer de jogar, não só por dever. Leio a decisão como legítima e a resposta técnica é: **o prazer tem de morar na atividade, não no mecanismo de retorno.**

### 8A.1 O que muda nas minhas recomendações

1. **Peso maior para a qualidade do jogo dentro da Lição.** O que dá prazer sem viciar é competência e descoberta: Itens bem desenhados, feedback imediato e bonito, mapa que se revela, personagem com graça. Isso já cabe no motor de Itens (E3) e no player (E6). Recomendo um orçamento de engenharia explícito para "sentir bem" (resposta tátil, transição de acerto, revelação do mundo), dentro das regras de §8. Não é cosmético: é a forma permitida de cumprir a decisão 6.
2. **Modo livre ("brincar") fora da sequência.** Um espaço de prática sem Dia, com Templates já publicados, como o Praticar de RN-29a, mas com cara de jogo (ex.: desafios de Pitágoras com o motor de Itens). Fica no aparelho, conta XP como Revisão (dentro do teto diário de RN-04, sem regra nova) e nunca cria dívida de volta. Reaproveita `@evolum/items` e `pickDueCompetency`; nenhum código novo no servidor.
3. **Orçamento de desempenho fica mais importante, não menos.** Jogo que trava num Android de 2 GB não diverte. O CI de bundle (R2) e o teste em aparelho real (E17) sobem de prioridade.
4. **Nenhuma mudança em XP, teto, ledger ou Árvore.** A decisão 6 não pede valores novos. Se alguém propuser "mais XP para quem joga mais", é I3/RN-06 e não entra.

### 8A.2 Onde entra em tensão, e onde eu traço a linha

| Tensão | Risco | Linha técnica verificável |
|---|---|---|
| Missão "precisar cada vez menos do app" × "querer abrir pelo prazer" | O app vira fim em vez de meio; tempo de tela sobe, ação fora da tela não | O prazer não é medido por tempo de uso nem por aberturas. **Nenhuma métrica de engajamento** (sessões/dia, minutos, retenção D1/D7) entra em `insights` como KPI; o indicador continua Missão feita e retorno por escolha. Teste: as views de `insights` não têm coluna de duração de sessão. A Missão (ação fora da tela) continua sendo o fim de todo Dia e de todo mundo do mapa: o tesouro de um mundo pode ser **uma Missão especial**, não mais tela |
| Entretenimento × I3 (sem recompensa variável) | Baú, sorteio, "drop raro", roleta: o atalho clássico do prazer de jogo | Já coberto em §6: schema sem campo de chance, tesouro fixo por conclusão, lint de termos. Se o ECA Digital proibir caixas de recompensa [V], a linha é também legal |
| Entretenimento × sem streak | "Volte amanhã para não perder", contagem de dias seguidos, presente diário | Nenhuma recompensa ou texto depende de dias consecutivos ou de ausência. Teste de propriedade: `projectMap` e `rewards` dão o mesmo resultado para a mesma sequência de fatos com qualquer intervalo de datas entre eles (fora o teto diário). Nenhuma notificação existe (§11 item 10) |
| Entretenimento × tempo sem fim | Jogo infinito, sessões longas, criança sem parar | **Fim natural**: cada sessão tem um ponto de parada desenhado (fim do Dia, fim do chefe) com a tela "Por hoje está bom; agora, lá fora: [Missão]". O modo livre tem rodadas curtas (ex.: 5 Itens) e termina; não há "jogar mais um" automático. Para Perfil de menor, um limite diário de tempo configurável **pelo responsável**, só no aparelho **[H; psicólogo r define o padrão]** |
| Entretenimento × crianças | Gatilho de compulsão maior em menores | Perfil de menor com Modo calmo disponível desde o início, sem XP visível se o responsável escolher, e as mesmas proibições de comparação (sem ranking entre irmãs e primas no mesmo aparelho) |

### 8A.3 Resumo da posição

Divertir é permitido e desejável; **prender** não é. A diferença técnica: diversão que vem da atividade (resolver, descobrir, ver o mundo crescer) não exige nenhuma regra nova de recompensa; prender exige variabilidade, perda por ausência ou fim indefinido, e esses três continuam bloqueados por schema, teste e lint. A tensão com "precisar cada vez menos do app" não se resolve no código: é **[F]** e da integração (f, g, m). O que o código garante é que nada no sistema premia tempo de tela.

Entra no ADR `mapa-de-jogo.md` (fim natural, sem dependência de dias consecutivos) e no `perfis-de-menores.md` (limite de tempo do responsável).

---

## 9. Reaproveitar, refatorar, descartar

### 9.1 Reaproveitar sem mudança

- `@evolum/items` inteiro (Templates, `level`, PRNG, correção): serve a qualquer Trilha e faixa.
- Assinaturas, hash, `isPublishable`, regra de campo de bloqueio (I1), `references` e RN-51.
- `@evolum/economy/domain/rewards.ts`: XP fixo, teto, `subject_id` com Trilha. Chefe não muda nada aqui.
- `@evolum/learning/domain`: Revisão espaçada, conclusão de Lição, `suggestNextDay` (passa a receber os Dias da Trilha ativa).
- Banco inteiro: cinco schemas, migrations, papéis, ledger. **Nenhuma migration nova por causa de menores ou Trilhas.** Só a do domínio de revisão (§7.2) e, se o currículo infantil pedir, a dos Eixos (§10).
- Cuidado (`lib/care`), sobreposição sem histórico, "Sair agora", ADR de renderização.
- Observabilidade e a regra "sem DSN, sem Sentry".
- Pack client (sem credenciais, cache por hash, manifesto network-first) e Serwist.

### 9.2 Refatorar

| Item | Esforço **[H]** |
|---|---|
| `ContentModel`, `selectDays`, regras e `import-plan` para N Trilhas; manifesto v2; layout `content/days/<path>/` | 2 a 3 dias |
| `apps/web`: Trilha ativa no Perfil, `MAX_DAY_NUMBER`, `pack-client` v2, chaves locais com Trilha e migração `openProfileDb` v2 | 2 dias |
| `DeviceProfile` como união `adult | minor`, tela do responsável, consentimento local, exclusão, PIN de bloqueio | 3 a 4 dias |
| Entrada: `age-declaration.tsx` e `onboarding.tsx` (RF-03) viram fluxo de entrada com `intake` | 2 dias |
| Mapa: `projectMap` pura com teste de propriedade + tela que substitui `learn-list` | 3 dias |
| Tokens por Trilha, tema, Modo calmo por atributo, checagem de contraste no `content:check` | 1 a 2 dias |
| Pipeline de arte (`content/art/`, SVGO, hash, manifesto) e orçamento no CI | 2 dias |

### 9.3 Descartar

- A saída "Tenho menos de 18 → nenhuma Lição" como tela final (substituída pelo encaminhamento ao responsável).
- `Prefs.focus` (RF-03 tela 2), substituído pelo `intake`. `daily_minutes` fica.
- `learn-list.tsx` como tela principal do Aprender (o mapa a substitui; a lista vira a versão acessível do mapa, que de todo modo é obrigatória para leitor de tela).
- A constante `PATH_DAY_COUNT = 21`.

Pouca coisa vai fora. É sinal de que as fronteiras de E0 a E6 estavam certas.

---

## 10. Riscos e contradições

1. **Eixos fechados.** `lesson_version.axes` tem `CHECK` em `{M, $, E, C, A, D}` e os Galhos da Árvore nascem por Eixo (RN-14). "Filosofia" e "raciocínio" para crianças cabem em algum Eixo existente? Se não, é migration e decisão de currículo **[F, com f]**. Não confunda assunto da matriz com Eixo da Árvore.
2. **Perda de progresso do menor.** Sem Conta, o progresso vive só no navegador. O Chrome pode apagar sem `navigator.storage.persist()`; o Safari no iOS tende a apagar dados de sites não instalados depois de alguns dias sem uso **[V: regra atual do WebKit]**. Mitigação no piloto: instalar o PWA na tela inicial e pedir `persist()` na criação do Perfil de menor (não só depois da primeira Lição). Backup local em arquivo fica como **[H]** para depois; ele levaria dados de menor para fora do app, então precisa de ADR.
3. **Aparelho compartilhado.** Sem PIN, uma criança abre o Perfil do adulto e vê fé, reflexões e cartas. É o risco mais concreto do piloto familiar (§5.2 item 7).
4. **Logs da plataforma.** IP, caminho e horário de toda requisição ficam nos logs da Vercel (RN-75). Com Trilha fora da URL e todos os packs baixados por todos, o log não diz idade nem Trilha. Resíduo aceito **[V jurídico]**.
5. **Contradição com a especificação.** I17 (Nível 0), RF-04 e §11 item 12 dizem 18+. O fundador decidiu de outro modo, mas a decisão ainda não está assinada. **Nada de código de menor antes da assinatura e da atualização da spec pelo linguista (n)**; senão o CI de I17 quebra e o código passa a divergir da fonte de verdade (AGENTS.md: "se a especificação e o código divergirem, vale a especificação") **[F]**.
6. **Escopo da estética.** "Futurista" com mapa animado, personagens e temas é o tipo de trabalho que cresce sem fim. O orçamento no CI é o freio objetivo; o subjetivo é o fundador **[F]**.
7. **Tentação do servidor para crianças.** Painel do responsável à distância, sincronização entre celulares da família, ranking entre primas. Todos levam dado de menor ao servidor ou criam comparação (§11 item 2). Fora, até ADR próprio com parecer jurídico.

---

## 11. Custos

- **Infraestrutura:** sem mudança. Menores não geram linha no banco nem chamada de função. Packs e arte são estáticos na CDN. O volume extra de banda (≈ 1 a 2 MB por aparelho) é desprezível no piloto **[H]**. A ressalva antiga continua: Vercel Hobby não é para uso comercial e o repositório é público **[V]**.
- **Arte:** encomenda de ilustração original por personagem e por mundo. Valor **[V: orçamento com ilustrador]**. É o maior custo novo desta rodada, e é de conteúdo, não de infraestrutura.
- **Jurídico:** parecer sobre LGPD art. 14, ECA Digital e consentimento local **[V]**, antes de qualquer uso fora da família.

---

## 12. ADRs a escrever

Em `docs/adr/`, no formato do README (Contexto, Decisão, Regras e invariantes, Justificativa), um assunto por arquivo.

| ADR | Novo ou atualização | Regras verificáveis principais |
|---|---|---|
| `trilhas-e-catalogo.md` | Novo | Matriz como metadado; uma Trilha por célula; `content/days/<path>/`; manifesto v2 igual para todos; Trilha ativa fora da URL; todos os packs baixados enquanto couber no orçamento; chaves locais `"{path}:{day}"`; recomendação pura que ordena e não esconde |
| `perfis-de-menores.md` | Novo (pode ser seção do `perfis-e-sessao.md` previsto em E7) | `DeviceProfile` `adult | minor`; menor criado só por adulto do aparelho; `linked_user_id: null` no tipo; sem `sync_queue`; sem Sentry; conteúdo infantil sem perdão, crise, violência; PIN de bloqueio; exclusão pelo responsável; I17 reescrito para "Conta 18+" |
| `mapa-de-jogo.md` | Novo (ou junto com a projeção da Árvore de E10, como `progresso-visivel.md`) | `projectMap` pura e monotônica; sem estado bloqueado; chefe com XP comum; tesouro fixo por conclusão; sem moeda, vidas nem sorteio; nada guardado que possa ser derivado |
| `arte-e-movimento.md` | Novo | SVG por hash fora do pack; orçamento de arte por Trilha no build; só CSS, WAAPI e View Transitions; só `transform`/`opacity`; Modo calmo e `prefers-reduced-motion` zeram animação; contraste das cores de Trilha no `content:check`; licença da arte no repositório |
| `stack.md` | Atualização | Lista de dependências proibidas ganha Lottie, Rive, Pixi, Three, Phaser, GSAP |
| `renderizacao-do-aprendiz.md` | Atualização | `/learn` é o mapa; `/day/[n]` com `n ≤ MAX_DAY_NUMBER` e Trilha em estado; Trilha e idade nunca em URL |
| `observabilidade.md` | Atualização | Sem DSN no piloto familiar; depois, Sentry só sem Perfil de menor no aparelho |

ADR que **não** recomendo agora: perfil de entrada separado. Ele cabe em `trilhas-e-catalogo.md` (escolha de Trilha) e em `perfis-de-menores.md` (faixa de idade).

---

## 13. Ordem sugerida a partir do código atual

Esta ordem substitui, para o piloto familiar, a sequência E7 → E9 de §10 da spec. As etapas de Conta e servidor continuam necessárias para o piloto com adultos de fora da família.

| Passo | Conteúdo | Depende de |
|---|---|---|
| R0 | Assinar as decisões de 06/12 **[F]**; spec Revisão 3 pelo linguista (n); verificação (o) | — |
| R1 | Multi-Trilha (§3) só com `renovar-a-mente`, todos os testes verdes, migração local v2 | R0 |
| R2 | Orçamento de bundle no CI (parte de E17) | R1 |
| R3 | Perfis de menor, consentimento local, PIN de bloqueio, entrada com `intake` e recomendação (§4, §5) | R0, R1 |
| R4 | Mapa, chefe e tesouro (§6), substituindo o Aprender | R1 |
| R5 | Pipeline de arte, temas por Trilha, movimento (§7, §8) | R2 |
| R6 | Conteúdo de 2 Trilhas infantis, revisado e assinado | R0 (revisores definidos) |
| Depois | E7 a E9 (Conta, sincronização, XP no servidor) para o piloto adulto | — |

O caminho crítico real é **R6**: conteúdo infantil revisado. A arquitetura fica pronta antes dele com folga.
