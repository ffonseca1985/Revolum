# Parecer (n): Especificação, Revisão 3.1. Rodada 6b sobre a Revisão 3

> **Papel:** linguista da língua portuguesa e analista de sistemas (n), autor da especificação.
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`, etapa 6b.
> **Pergunta respondida:** o que muda na Revisão 3 para responder à verificação do engenheiro (o), às respostas do fundador que chegaram depois dela (FJ-21, FJ-23, FJ-15/FJ-10, além de FJ-02, FJ-03, FJ-06, FJ-22), ao adendo do matemático (p), à recusa do estilo pixel e ao que J1, J2, J4 e J5 já mostraram no código?
> **Fontes lidas:**
> - `00-pergunta-e-decisoes.md` inteiro, inclusive "Confirmação do fundador sobre o XP" e as duas subseções de respostas às FJ.
> - `n-especificacao-revisao-3.md` inteiro (§0 a §15).
> - `o-engenheiro-verificacao.md` inteiro: BJ-1 a BJ-3, IJ-1 a IJ-9, MJ-1 a MJ-11, §3, §4.2, §4.3, §5, §6, §9.
> - `p-matematico-adendo.md` inteiro.
> - `x-entretenimento.md`; `m-guru-verificacao.md` §3.3 a §3.7 (por referência de o e da Revisão 3).
> - Skill `.claude/skills/evolum-arte-e-movimento/SKILL.md` inteira (versão atual, pós-recusa do pixel).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (2.1): RNF-01, RNF-16, RN-33, RN-34a, E17.
> - Código em `implementacao/integracao` até `a9a4667`: `packages/economy/src/domain/index.ts` e `tree.ts`; `packages/items/src/registry.ts`, `template.ts`, `templates.property.test.ts`; `packages/db/migrations/0002_item_template_level_nm.sql`; `.dependency-cruiser.cjs` (regra `xp-frozen`); `apps/web/lib/screens/lesson/lesson-end.tsx`; `docs/adr/xp-congelado.md`; lista de `projects/propostas/`.
> - Mensagem da sessão de J4 (medição do JS inicial de `/day/1`).
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese; **[V]** conferir; **[F]** só o fundador; **[D2]** nasce do teólogo cristão. **Padrão [F]** = o que se implementa até a decisão.
> **Escopo:** só mudanças sobre a Revisão 3. O que esta revisão não menciona continua como está na Revisão 3; o que a Revisão 3 não menciona continua como está na 2.1. A Revisão 3 e esta 3.1 entram juntas no documento principal em J0.

---

## 0. Como ler

1. **Hierarquia (substitui §0 item 1 da Revisão 3).** (1) As palavras do fundador de 06/12, nesta ordem de precedência: a confirmação do XP; as respostas a FJ-02, FJ-03, FJ-06, FJ-22; as respostas a FJ-21, FJ-23, FJ-15/FJ-10 (subseção final de `00`); a recusa do pixel ("não é Minecraft"). (2) Os acordos AJ de m. (3) Esta Revisão 3.1. (4) A Revisão 3. (5) A 2.1.
2. **Código já construído.** J1, J2 e J5 estão na branch de integração. Onde o código resolveu uma ambiguidade da Revisão 3 de modo compatível, esta revisão adota a solução do código e diz isso (§2). Onde o código diverge da regra, esta revisão diz quem muda.
3. **Estilo visual.** Pixel, 8-bit, 16-bit, voxel e blocos estão **fora** (fundador, 06/12). A direção A, futurista animada (vetor, luz, camadas, parallax, partículas), está em avaliação. **FJ-20 continua aberta** (§9).
4. **Numeração nova.** RN-143 a RN-147; RNF-18 reescrito; pendências E-34 a E-36; ambiguidades resolvidas A-1 a A-8 (§2).

---

## 1. Resumo das decisões desta revisão

1. **BJ-1 resolvido no código (J2).** O índice de `@evolum/economy/domain` não exporta `rewards.ts`. A regra `xp-frozen` usa `reachable`. A especificação adota o código (§3.1).
2. **BJ-2 resolvido.** FJ-21, FJ-23 e FJ-15/FJ-10 passam a "Decididas (06/12, a assinar)". No Mapa adulto, a Árvore fica no centro e o **Jardim junto dela, no coração do Mapa**, à vista de toda Região. O Mapa do Perfil de menor sem fé ligada não tem Jardim nem lugar vazio dele. Só E7 a E9 ficam pausadas por decisão. D-6 sai. As nove divergências de o §4.2 têm resposta em §6.
3. **BJ-3 resolvido.** Cobertura ⊇: o `audience` de cada versão de Template contém todas as Faixas do `audience` da Trilha; a Faixa do Perfil nunca escolhe Item. `estimativa_faz_sentido` vira dois códigos de nível único.
4. **Raciocínio vira duas Trilhas** (adendo de p): `raciocinio-pedrinhas` (Dificuldade 1, 8 a 12 anos) e `raciocinio-caminhos` (Dificuldade 2, 10 anos a adulto). Resolve IJ-1. `numeros_figurados` volta. Trilha cujo `audience` tem alguma Faixa de menor usa Convite, nunca Missão.
5. **Pré-teste protegido.** Em slot com `assessment_role ≠ none`, a pista só aparece depois da primeira resposta. No Dia 8, os dois slots `pre` vêm num aquecimento antes da moldura do Guardião (`boss_frame.starts_at_slot`).
6. **Dois artefatos do mesmo commit:** `family` (Modo família) e `fase0` (público real, sem Modo família). Dia sensível sem assinatura não entra no `fase0`.
7. **PIN com modelo de ameaça escrito** e fluxo "Esqueci o PIN". **Fé do menor com duas chaves** (conteúdo assinado e escolha do Responsável) **[D2]**.
8. **RNF-01 mede em brotli**, com a meta de 150 KB mantida, mais uma guarda para o código próprio e o portão real em aparelho (E17). Decisão minha com b, não [F] (§10).
9. **RNF-18 reescrito** para a direção futurista: CSS, SVG, Canvas 2D, Web Animations e View Transitions; um laço de `requestAnimationFrame` por tela; `data-calm="true"`; regras de segurança visual da skill de arte entram na spec.

---

## 2. O que J1, J2, J4 e J5 já fizeram, e as ambiguidades que levantaram

### 2.1 Registro

| Etapa | O que está no código | Situação diante da spec |
|---|---|---|
| **J1** | `mult_decomposicao@2` (N2) no registro e no `lock.json`; v1 intacta no arquivo e no hash; v1 marcada como retirada pelo conjunto `RETIRED` em `packages/items/src/registry.ts`, com `isRetired(code, version)`; `Level` com `Nm`; migration `0002_item_template_level_nm.sql`; `CENT_STEP` removido; teste de RN-33 vale para `Nm`, `N0` e `N1` de toda versão não retirada; regra do `content:check` para versão retirada e para `meta.level ≠ registry.level` | Cumpre J1. Duas ambiguidades: A-1, A-2 |
| **J2** | XP fora de todas as telas; `attempts.ts` não chama `applyReward`; `rewards.ts` fora do índice de `@evolum/economy/domain`; regra `xp-frozen` com `reachable: true`; campo local `xp?: unknown` sem import do pacote; seed de dev sem XP; ADR `docs/adr/xp-congelado.md`; Fim da Lição com "Lição concluída", "Você praticou: …", cartão "Agora, fora da tela", [Ver a missão], [Voltar para Aprender] e "Por hoje está bom? Até a próxima." | Cumpre J2 e resolve BJ-1. Ambiguidades: A-3, A-4 |
| **J5** | `packages/economy/src/domain/tree.ts` com `projectTree` puro, exportado pelo índice; `ProfileKind = "adult" | "minor"`; `garden: null` para menor; tela `/tree` com SVG provisório e lista acessível. Feita **antes** de J3: lê as chaves locais antigas (`n`), não `"{path}:{n}"` | Cumpre J5. Ambiguidades: A-5, A-6 |
| **J4** | Mediu o JS inicial de `/day/1`: 160,1 KB gzip (138,9 KB brotli). Next e React sozinhos ≈ 139 KB gzip; código próprio ≈ 25 KB gzip | Estoura RNF-01 em gzip. Decisão em §10 (A-7) |
| **J3** | Em implementação | Recebe A-5, MJ-2, MJ-3 |

### 2.2 Ambiguidades e decisão

**A-1 · RN-33 vale para `Nm`?** Sim. `Nm` é abaixo de N0, então a restrição mais forte vale para ele também.
- **RN-33 (texto novo):** "Em `Nm`, `N0` e `N1`, os resultados são inteiros ou têm centavos múltiplos de R$ 0,50. Valores monetários sempre com duas casas. Vale para toda versão não retirada, sem lista de exceções." O teto por Faixa (RN-143) pode ser mais estrito; nunca mais frouxo.
- Teste: o que J1 já tem.

**A-2 · O que é "versão retirada".** O código guarda a retirada no registro (`RETIRED`), não no arquivo do Template. Está certo: o hash do `lock.json` não muda.
- **RN-34b (nova) · Versão retirada.** "Uma versão retirada continua registrada e carregável, para reproduzir e recorrigir tentativas já feitas (RNF-16). Nenhum Item novo é gerado dela: nem em Dia, nem em Revisão, nem em Praticar, nem em Prova de porta. O `content:check` recusa Dia que aponte para versão retirada. A lista de retiradas fica em `packages/items/src/registry.ts`; retirar uma versão não altera o arquivo nem o hash dela. O servidor não ganha coluna de retirada."
- Teste novo (J1, complemento; ou J6 se J1 já fechou): a Revisão de uma Competência cujo último Item veio de `mult_decomposicao@1` gera o Item novo a partir da versão do Dia publicado (`@2`), nunca da `@1`.

**A-3 · Nome do campo de XP local.** o propôs `legacy_xp?: unknown`. O código usa `xp?: unknown`. Fica `xp?: unknown`: renomear exigiria migração do IndexedDB, e RN-135 item 6 manda não migrar. O banco do aparelho continua na versão 1 até J3.

**A-4 · Texto do Fim natural.** O código de J2 e RF-54 da Revisão 3 diferem em dois botões. Vale o texto abaixo, que junta os dois.
- **RF-54 (texto novo):** título "Lição concluída"; "Você praticou: {nomes das Competências}"; Folhas novas, se houver; Descoberta, se houver; cartão "Agora, fora da tela" com a Missão (botão [Ver a missão]) ou o Convite (texto, sem botão de marcação); botão de volta; a frase "Por hoje está bom? Até a próxima." Para Perfil de menor, a frase é "Por hoje acabou. Vá brincar."
- **Botão de volta:** diz "Voltar para {rótulo da aba Aprender}". Hoje o rótulo é "Aprender", então o texto de J2 está certo. Quando J6 trocar o rótulo para "Mapa" (RF-07, [H]), o botão vira "Voltar ao Mapa" sem outra mudança.
- CA1 a CA3 de RF-54 inalterados.

**A-5 · Árvore antes do multi-Trilha.** J5 lê as chaves antigas. J3 adapta a montagem dos fatos de `projectTree` às chaves `"{path}:{n}"`, de **todas** as Trilhas do Perfil (a Árvore é uma por Perfil). `projectTree` não muda: ele recebe fatos, não chaves.
- Teste em J3: a mesma fixture de Perfil, antes e depois da migração v1 → v2, dá o mesmo `TreeState` (I4, I5).

**A-6 · Jardim do menor na projeção.** J5 devolve `garden: null` para todo menor. Com IJ-9 (§4), o Jardim do menor aparece quando as duas chaves de fé estiverem ligadas. J8 troca a condição: `garden` é `null` quando `kind === "minor"` **e** a fé não está ligada para aquele Perfil (RN-130, texto em §6). Até J8, o comportamento de J5 está certo, porque `child_faith_enabled` é falso.

**A-7 · Orçamento de bundle.** Decidido em §10.

**A-8 · Arquivo da proposta A2.** A skill de arte cita `projects/propostas/05-2026-12-06-visual-a2-futurista-animada.html`. Esse arquivo não está na branch de integração (há `01-2026-12-06-visual-a-futurista.html`, `b`, `c`, `d` e `index.html`). **[V]** Quem tem o arquivo o versiona em `projects/propostas/` antes de J12, ou a skill corrige o caminho (E-36).

---

## 3. Bloqueantes

### 3.1 BJ-1 · XP congelado × fronteira de pacote · **resolvido em J2**

A spec adota o código:
- **§9.1 regra 10 (texto novo):** "Só arquivos de `packages/economy/src/**` alcançam `packages/economy/src/domain/rewards.ts` e `packages/economy/src/infra/schema.ts`, por qualquer caminho, direto ou por reexportação (`reachable`). O índice `@evolum/economy/domain` exporta só as projeções (`tree`, e `map` a partir de J6)."
- **RN-135 item 1:** inalterado no sentido; o teste é a regra `xp-frozen` com a fixture de `tests/architecture/i48-xp-frozen.test.ts`.
- **RN-135 item 6:** o campo é `xp?: unknown`, tipo local de `apps/web` (A-3).
- Nada a fazer em J6, exceto: `map.ts` entra no índice sem levar `rewards.ts` junto; o `dependency-cruiser` continua verde.

### 3.2 BJ-2 · Respostas do fundador a FJ-21, FJ-23 e FJ-15/FJ-10 · **resolvido aqui**

Texto completo em §6. Libera J6.

### 3.3 BJ-3 · `audience` e `level` dos Templates · **resolvido aqui**

**RN-128, linha "Template" (texto novo):** "Para cada slot de um Dia de Trilha, o `audience` da versão do Template contém **todas** as Faixas do `audience` da Trilha (⊇). A Faixa do Perfil ativo nunca escolhe Template, versão nem Semente. Quando uma Faixa precisa de outro conteúdo, isso é outra Trilha (outra célula da matriz), nunca um Dia por Faixa." A coluna vale igual para as três Faixas de menor e também para `adult`.

**RN-137 (texto novo):** "Cada versão em `content/templates/meta.yaml` declara `audience`: as Faixas cujo contexto e cuja faixa numérica a versão serve. Os valores de partida estão em §7.3. Mudar `audience` não muda código nem `lock.json`. Um `audience` com Faixa de menor exige que a versão passe no teto numérico daquela Faixa (RN-143)."

**`estimativa_faz_sentido` sai.** Entram dois códigos de nível único, com núcleo puro compartilhado: `estimativa_inteiros` (N1) e `estimativa_decimais` (N2) (§7.3). Uma versão tem um só `level` (RN-136, inalterada). Raciocínio Dificuldade 1 usa só `estimativa_inteiros`.

**Testes (J11):** fixture com Template de `audience` menor que o da Trilha falha; fixture com `level` fora da faixa da Dificuldade falha; fixture de `child_6_9` com centavos diferentes de `,00` falha no teste de propriedade de RN-143.

**ADR `trilhas-e-catalogo.md` (J3):** fixa RN-136 com as faixas Dificuldade 1 = `Nm`–`N1`, Dificuldade 2 = `N0`–`N3`, Dificuldade 3 = `N2`–`N6`, e cita esta regra ⊇. E-32 fica fechada por p com essas faixas para o teste [H, rever em P9].

---

## 4. Importantes

**IJ-1 · Jovem de 13 sem "caminho seguinte" · resolvido pela opção (a), na forma de p.**
- Raciocínio vira duas Trilhas (§7.1). A jovem de 13 entra em `raciocinio-caminhos`, Dificuldade 2. A D2 sai da lista de cortes.
- **"Caminho seguinte" (definição nova, glossário):** a Trilha visível ao Perfil com o mesmo `subject` e a Dificuldade imediatamente acima. "Caminho com passos mais curtos": a mesma regra, Dificuldade imediatamente abaixo.
- **RF-48 e "Isso está fácil/difícil" (J9), texto de reserva:** sem caminho seguinte visível, a tela diz "Por enquanto este é o caminho mais longo daqui. Você pode refazer qualquer Parada." e não oferece troca. Sem caminho com passos mais curtos: "Este já é o caminho com passos mais curtos. Você pode começar pela primeira Parada." Vale para a filha de 8 (só vê `raciocinio-pedrinhas`) e para a jovem de 13 em `raciocinio-caminhos` (não há Dificuldade 3).
- Teste em J9: com catálogo de uma Trilha só, a Prova de porta com 3 acertos mostra o texto de reserva e nenhum botão de troca.

**IJ-2 · Pista no Guardião contamina o pré-teste · resolvido pelas duas correções de p.**
- **RN-144 (nova) · Pista depois da primeira resposta.** "Em todo slot com `assessment_role ≠ none`, em qualquer Dia, 'Me dá uma pista' só aparece depois de gravada a primeira resposta, inclusive 'Não sei'. Depois disso, pista, explicação e 'Tentar de novo' seguem normais e locais." Teste em J6: no slot `pre`, o botão de pista não existe no DOM antes da primeira resposta.
- **RN-145 (nova) · Aquecimento antes da moldura.** "`boss_frame` ganha `starts_at_slot`: o primeiro slot dentro da moldura. Num Dia com `boss_frame`, todo slot `pre` ou `post` fica antes de `starts_at_slot`. Os slots antes da moldura formam o **aquecimento**: sem título da moldura, sem telas de abertura e sem Microlição antes deles." Teste em J6: fixture com slot `pre` em posição ≥ `starts_at_slot` falha no `content:check` com mensagem em português.
- Texto do Dia 8 em §7.4.

**IJ-3 · "Mesma build" × build restrito · resolvido: mesmo commit, dois artefatos.**
- **§9.2 (texto novo do item "Build do teste familiar"):** "O teste familiar e a fase 0 usam o **mesmo commit**, em dois artefatos de preview:
  - `family`: `NEXT_PUBLIC_FAMILY_MODE=true`, conteúdo `draft` permitido, sem DSN do Sentry, acesso restrito aos aparelhos da família pela proteção de deploy da plataforma [V].
  - `fase0`: `NEXT_PUBLIC_FAMILY_MODE=false`, o mesmo conteúdo, acesso por convite do parceiro [V]. Conteúdo `draft` entra só se o Dia não tiver `sensitive_flags`, `content_warning` nem `topics` em `golpe`, `emocao`, `relacao`, `perdao`, `luto` ou `corpo`; esses Dias entram só com a assinatura do Revisor do domínio (I14). Sem a assinatura, a Parada do Dia mostra 'Em breve', como Dia sem pack (RF-09).
  - O build de produção continua falhando com a flag verdadeira ou com `draft`."
- Teste em J13: o artefato `fase0` não tem caminho para criar Perfil de menor; um Dia sensível em `draft` não está no manifesto do `fase0`.

**IJ-4 · D-1 e D-5 sem verificador · resolvido com definições e registro fora do app.**
- **Glossário, termo novo "Adulto do público real":** pessoa de 18 anos ou mais, recrutada por parceiro (EJA, CRAS, ONG ou igreja de periferia), que não é da família do fundador nem funcionária dele.
- **Glossário, termo novo "Usou uma Lição":** concluiu uma Lição (RN-02) na frente do observador do parceiro.
- **Registro:** o observador anota a data e o parceiro, **sem nome**, num registro fora do app e fora do repositório. O leitor de fora guarda esse registro. O repositório só recebe, no checklist de J14, a data da primeira ocorrência.
- D-1 e D-5 continuam Nível 1, agora com verificador: o leitor de fora.

**IJ-5 · Como o build recusa sessão com criança · resolvido por lista fechada.**
- **RN-146 (nova) · Faixa pronta.** "Uma Faixa de menor está **pronta** quando estes conteúdos estão assinados, nenhum em `draft`:
  - `child_6_9` e `child_10_12`: `content/care/help-child.yaml`, `content/ui/family-consent.yaml` e as `guide_lines` de toda Trilha publicada cujo `audience` contém a Faixa.
  - `teen_13_17`: `content/care/help-teen.yaml`, `content/ui/family-consent.yaml` e as `guide_lines` de toda Trilha publicada cujo `audience` contém a Faixa.
  O `content:build` calcula a lista e grava `minor_bands_ready: AgeBand[]` no manifesto v2, igual para todos os aparelhos (I11). Em RF-49, o botão de uma Faixa que não está pronta não aparece; no lugar, o adulto lê: 'Perfis para esta idade ainda não podem ser criados: falta a revisão de {itens}.'"
- RF-52 CA3: "o build do teste familiar recusa sessão com criança" passa a significar exatamente RN-146.
- Teste em J8 e J10: com qualquer item da lista em `draft`, o botão daquela Faixa não aparece e a mensagem lista o item.

**IJ-6 · PIN · resolvido.**
- **RN-147 (nova) · Modelo do PIN.** "O PIN protege contra a criança, não contra quem tem o aparelho e sabe usar as ferramentas do navegador. PIN de 4 a 6 dígitos. Guardado como hash PBKDF2-SHA-256 do WebCrypto, com sal por Perfil e número de iterações fixado no ADR `perfis-de-menores.md` [H, medir em aparelho de entrada]. Depois de 5 erros seguidos, espera crescente (30 s, 1 min, 5 min, 15 min), com o contador em `evolum-meta`. A ajuda nunca passa pelo PIN (I36)."
- **"Esqueci o PIN":** na tela de PIN de um Perfil adulto, o botão "Esqueci o PIN" mostra: "Para criar um PIN novo, o app apaga todos os Perfis de criança e de jovem deste celular. Não dá para desfazer." Com [Apagar e criar PIN novo] (segurar 3 segundos) e [Voltar]. Depois, o app apaga todos os Perfis de menor do aparelho (como RF-57) e pede o PIN novo. Nunca há recuperação por servidor.
- **Risco aceito [H]:** uma criança que aceite apagar o próprio Perfil consegue entrar no Perfil adulto. A Orientação ao Responsável (E-31) diz isso em uma frase. O Espaço pessoal do adulto continua sem cifragem até E12 (P).
- Teste em J8: 5 PINs errados ativam a espera; "Esqueci o PIN" apaga todos os Perfis de menor e nenhum Perfil adulto.

**IJ-7 · `projectMap` sem depender de `content` · resolvido.**
- **RN-114 (acréscimo):** "`projectMap` recebe o catálogo como dado simples, pelo tipo estrutural `MapCatalog` declarado em `map.ts` (Trilhas com `code`, `audience`, Trechos com faixa de Dias, `boss_day`, `treasure`). `apps/web` monta `MapCatalog` a partir do manifesto v2. `@evolum/economy` continua sem importar `@evolum/content`."
- Teste em J6: `dependency-cruiser` verde sem exceção nova.

**IJ-8 · Arte e movimento · resolvido em §9.**

**IJ-9 · Fé do menor por Perfil · resolvido com duas chaves [D2].**
- `child_faith_enabled` (em `review-config.yaml`) continua sendo a condição **editorial**: existe conteúdo de fé para menor assinado (por educador cristão de crianças, FJ-08, e Revisor `theology`).
- **Chave nova por Perfil:** `prefs.faith_for_minor` (bool, falso por padrão), escolhida pelo Responsável em RF-49 e em "Eu > Perfis", com PIN. Fica só no aparelho e nunca é enviada.
- A Camada de fé e o Jardim aparecem para o menor só com as duas verdadeiras. O pack continua igual para todos; o filtro é local (I11).
- Para as sobrinhas, quem liga é o Responsável que os pais delas indicarem no termo local (E-30); o termo tem a linha "Fé no app: sim / não", e o Responsável a respeita.
- No teste familiar, com `child_faith_enabled: false`, nada muda na tela. d2 confirma o desenho **[D2]**.
- Teste em J8: com uma chave falsa, o Perfil de menor não renderiza Camada de fé nem Jardim; com as duas verdadeiras (fixture), renderiza; nenhuma requisição leva `faith_for_minor`.

---

## 5. Menores (MJ-1 a MJ-11)

| # | Decisão | Etapa |
|---|---|---|
| MJ-1 | `review-session.tsx` entra na lista de J2. J2 já tirou o XP dele. Só registro | J2 (feito) |
| MJ-2 | `openDatabase` passa a receber `oldVersion` e a transação de `versionchange`, para a migração v1 → v2 de RN-112 | J3 |
| MJ-3 | `/day/[n]` com `n` acima do `day_count` da Trilha ativa mostra "Este caminho tem {k} Paradas." e um link "Ver o Mapa" (até J6: "Ver Aprender"). Responde 200 | J3 |
| MJ-4 | `prefs.active_path` fora das Trilhas visíveis ao Perfil (fixture, troca de Faixa, Trilha despublicada): o app usa a primeira Trilha visível na ordem do catálogo e regrava `active_path` | J8 |
| MJ-5 | Regra 12 de §9.1 lista arquivos, não pastas inexistentes: `apps/web/lib/screens/{help,check-in,practice}/**`, `apps/web/lib/screens/day/story-view.tsx` e, quando existirem, `forgiveness/**`, `sefirot-map/**`, `tree-origin/**`. Se J7 mover a História para `lib/screens/story/`, a regra passa a citar a pasta | J7 |
| MJ-6 | Lint de §2.3 recusa "você está no", "você é do", "seu nível" seguidos de rótulo de Dificuldade ("Primeiros passos", "Caminhando", "Indo longe"). Os rótulos são da Trilha | J9 |
| MJ-7 | RN-142 cuidado 5: o lint pega só as palavras "trevas", "pecado", "perdido sem Deus", "depressão" nas falas do Protagonista. "Ligadas a quem joga" é checklist Nível 1 | J7 |
| MJ-8 | §8.3 ganha `scam_scope` (Dia; valores: `password_or_photo`) e `invitation` (Dia; `{ text, costs_money: false, leaves_home: false }`). `boss_frame` ganha `starts_at_slot` (RN-145) | J6, J11 |
| MJ-9 | **Sessão de menor (RF-53):** começa ao abrir o Perfil de menor; termina ao trocar de Perfil ou depois de 30 min com o app em segundo plano. É sugestão, não trava | J8 |
| MJ-10 | Sem Perfil (primeira visita), a ajuda mostra a versão adulta. Link "Sou adulto: ver a ajuda para adultos" na versão de menor: **pendente de r** (E-35); Padrão: não há link | J10 |
| MJ-11 | §14.2 da Revisão 3: "14 novos (I35 a I48) e 7 alterados (I1, I3, I5, I7, I16, I17 reescritos; I28 com acréscimo)" | J0 |

---

## 6. Respostas do fundador: FJ-21, FJ-23, FJ-15/FJ-10 (o §4.2 e §4.3)

### 6.1 As nove divergências de o §4.2

| # | Ponto | Decisão nesta revisão |
|---|---|---|
| 1 | Status das três FJ | "Decididas (06/12, a assinar)" em §13.1 e §14.6 (§11 abaixo) |
| 2 | Posição do Jardim | No coração do Mapa adulto, junto da Árvore no centro, à vista de toda Região (RF-42, §6.2) |
| 3 | Mapa do menor | Centro = a Árvore; sem Jardim e sem lugar vazio dele, enquanto a fé do menor não estiver ligada (RN-130, §6.2) |
| 4 | Fé do menor | Duas chaves (IJ-9) **[D2]** |
| 5 | FJ-23 | Sem prioridade entre os dois propósitos. Sai "a escola de adultos ganha a hora" |
| 6 | Lista de cortes | Por custo, sem lado (§7.5). D-2 continua |
| 7 | Pausas | Só E7, E8 e E9 por decisão; E10 (resto), E14, E15, E16, E19 por dependência; **E17 não pausa** (§8) |
| 8 | D-6 e FJ-11 | D-6 sai. FJ-11 fecha: não há indicador de deriva com gatilho |
| 9 | Público real | Definição de IJ-4; "nunca funcionários do fundador"; parceiro procurado já |

### 6.2 Textos novos

**Glossário, "Jardim" (substitui o acréscimo da Revisão 3):** "Parte da Árvore ligada às Histórias e às Práticas de fé. No Mapa de Perfil adulto, o Jardim fica **junto da Árvore, no coração do Mapa**, e não num canto. Não tem Parada, Trecho, Guardião, Tesouro, Descoberta, contagem nem objetivo, e não acende junto com as Paradas (I7, I44). Não é Região, e nenhuma Trilha é 'região do Jardim' (AJ-08). Perfil de menor: RN-130."

**Glossário, "Mapa" (acréscimo):** "No centro, a Árvore; junto dela, o Jardim (Perfil adulto); em volta, as Regiões, em disposição orgânica e assimétrica (RN-140)."

**RF-42 (substitui o parágrafo e acrescenta CA):**
"A aba Aprender mostra o Mapa. No Perfil adulto, a Árvore fica no centro e o Jardim junto dela, no coração do Mapa. Em volta, o terreno, com uma Região por Trilha visível ao Perfil (RN-110). De qualquer Região, a Árvore e o Jardim estão à vista ou a um toque, pelo botão 'Voltar ao centro'. Cada Região mostra símbolo, nome e cor da Trilha, seus Trechos e Paradas num caminho sinuoso, o Guardião no fim de cada Trecho que o tiver e o Tesouro anunciado ao lado do Guardião. Tocar numa Parada torna a Trilha da Região a Trilha ativa e abre o Dia. Há lista acessível equivalente."
- CA1 a CA5 inalterados.
- **CA6 (reescrito):** TalkBack lê a lista nesta ordem: Árvore, Jardim (Perfil adulto), Regiões na ordem do catálogo, Trechos, Paradas.
- **CA7 (novo):** em cada Região, a Árvore e o Jardim estão no DOM visível ou o botão "Voltar ao centro" está visível.
- **CA8 (novo):** concluir uma Parada não muda o desenho do Jardim (teste de componente: o SVG do Jardim é igual antes e depois).
- Testes em J6.

**RN-130 (texto novo):** "Árvore do Perfil de menor: Água desde o primeiro uso; Galhos e Folhas pelas regras de sempre; sem Raízes, porque não há Missão marcada (RN-129), e sem lugar vazio de Raiz (I41). O Jardim e a Camada de fé aparecem só com `child_faith_enabled` e `prefs.faith_for_minor` verdadeiros (IJ-9). Sem as duas, o **Mapa do menor tem a Árvore no centro, sem Jardim e sem lugar vazio dele** (I41). F-05 continua intacta para Perfil adulto **[D2]**." Teste em J5 (feito para o caso padrão) e J8 (caso com as duas chaves).

**RN-140:** inalterada. Com o Jardim no centro, continua valendo: nada de 10 Regiões, três colunas ou 22 ligações; o Revisor `jewish` confere o desenho antes do público [V `jewish`].

**§11.3 (texto novo do cabeçalho):** "A faixa adulta corre em paralelo a J0 a J14, sem prioridade entre ela e o teste familiar (FJ-23). A guarda contra a deriva são D-1 a D-5 e o leitor de fora." A linha "Fase 0" passa a: "5 a 8 adultos do público real (IJ-4), recrutados por parceiro procurado **já** (EJA, CRAS, ONG ou igreja de periferia), nunca funcionários do fundador, remunerados, no artefato `fase0` do mesmo commit (IJ-3), versão 'jornada sóbria' × 'jogo' (h §8.3). Condição de P9."

**§11.6 (substitui a tabela):** D-1 a D-5 inalterados no texto, com "adulto do público real" e "usou uma Lição" pelas definições de IJ-4. **D-6 sai.** D-1 e D-5 têm verificador: o leitor de fora.

**§13.3 risco 1 (texto novo):** "Deriva de missão. Freios: D-1 a D-5, faixa adulta em paralelo, leitor de fora. Não há freio de código."

**FJ-21 e o pedido "sem concessões".** A leitura registrada é a de `00`: a fé está no centro, visível, e não vira mecânica (I7, I44). Se o fundador quiser fé com progresso, isso muda I7 e pede rodada com d2 e u; não é o caso hoje. d2 confirma a leitura **[D2]**.

---

## 7. Adendo de p incorporado

### 7.1 §10.1 · Regiões (substitui as linhas de Raciocínio)

| Região (Trilha) | `audience` | Dificuldade | Rótulo na interface | Guia | Trecho 1 | Situação |
|---|---|---|---|---|---|---|
| **Renovar a Mente** (`renovar-a-mente`) | `[adult]` | 1 | — | Nenhum | Dias 1 a 8; Guardião no Dia 8 (§7.4) | Inalterada |
| **Raciocínio** (`raciocinio-pedrinhas`) | `[child_6_9, child_10_12]` | 1 | "Raciocínio · Primeiros passos" | Pitágoras + Protagonista | 5 Paradas + Guardião-enigma no Dia 6, "O jardim que não fecha a conta" | A escrever (J11, E-26) |
| **Raciocínio** (`raciocinio-caminhos`) | `[child_10_12, teen_13_17, adult]` | 2 | "Raciocínio · Caminhando" | Pitágoras + Protagonista | 5 Paradas + Guardião-enigma no Dia 6, "A feira dos números" | A escrever (J11, E-26) |
| **Perguntar** | Inalterado | 1 | — | Sócrates | Inalterado | Regra de corte inalterada |

- As duas Trilhas de Raciocínio têm o mesmo `title` ("Raciocínio") e a mesma Guia; a Região mostra o título e o rótulo da Dificuldade. Símbolo e cor de partida: triângulo de três pontos, `#2f45a3`, para as duas; J12 pode variar o tom dentro de RN-138.
- Quem vê o quê no teste: filha de 8 → `raciocinio-pedrinhas`; sobrinha de 10 → as duas; sobrinha de 13 → `raciocinio-caminhos`; adulto → `renovar-a-mente` e `raciocinio-caminhos`.
- Sai da Revisão 3: "Raciocínio serve de 8 a 17 anos numa Trilha só" e "A versão adulta de Raciocínio só entra se houver tempo".
- Nenhum slot `pre` ou `post` nas Trilhas de Raciocínio (RF-34).

### 7.2 Convite em toda Trilha com menor

- **RN-129 (texto novo):** "Dia de Trilha cujo `audience` contém **alguma** Faixa de menor não tem `mission`; tem `invitation: { text, costs_money: false, leaves_home: false }` (até 2 linhas). Assim a Trilha não varia por Perfil. Contato com a família é permitido. O Convite não tem botões de marcação e não grava nada."
- **Glossário, "Convite":** troca "num Dia de Trilha cujo público é só de menores" por "num Dia de Trilha cujo `audience` contém alguma Faixa de menor".
- **RF-15** e **RN-116**, mesma troca: "Trilha só de menores" → "Trilha cujo `audience` contém alguma Faixa de menor"; "Trilha com público adulto" → "Trilha cujo `audience` é só `[adult]`".
- Consequência: o adulto em `raciocinio-caminhos` não ganha Raiz por ela; ganha em Renovar a Mente. **RF-45 CA3** segue a mesma troca.
- Teste em J11: Dia de `raciocinio-caminhos` com `mission` falha.

### 7.3 §10.3 · Templates (substitui a tabela)

Legenda: ● serve; — não serve. Mudanças nos 9 existentes são só de `meta.yaml`.

| Template | Nível | 8–9 | 10–12 | 13–17 | Adulto | Uso no teste |
|---|---|---|---|---|---|---|
| `valor_posicional@1` | N0 | — | ● | ● | ● | Caminhos D1 |
| `troco_completar@1` | N0 | — | ● | ● | ● | Caminhos D1, D2 |
| `adicao_compensacao@1` | N1 | ● | ● | ● | ● | Pedrinhas D1; Caminhos D2, D3 |
| `mult_decomposicao@1` | N1 | — | — | — | — | Retirada (RN-34b) |
| `mult_decomposicao@2` | N2 | — | ● | ● | ● | Renovar a Mente D1; Caminhos Guardião |
| `padrao_regra_dada@1` | N1 | ● | ● | ● | ● | Pedrinhas D3, D4; Caminhos D4 |
| `raciocinio_inverso@1` | N1 | ● | ● | ● | ● | Pedrinhas D5, D6; Caminhos D5, D6 |
| `condicional_reciproca@1` | N4 | — | — | ● | ● | Fora do teste |
| `preco_por_unidade@1` | N2 | — | ● | ● | ● | Renovar a Mente D8; Caminhos D5, D6 |
| `porcentagem_ancora@1` | N2 | — | ● | ● | ● | Renovar a Mente D8; Caminhos D5 |
| `numeros_figurados` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D1, D2, D6; Caminhos D4 |
| `dobro_metade` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D2, D3 |
| `repartir_igual` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D4, D6 |
| `estimativa_inteiros` (novo) | N1 | ● | ● | ● | ● | Pedrinhas D5, D6 |
| `estimativa_decimais` (novo) | N2 | — | ● | ● | ● | Caminhos D6 |
| `mult_decomposicao_inteiros` (novo) | N1 | — | ● | ● | ● | Caminhos D3 |
| `amigos_do_dez`, `agrupar_dezenas` (novos) | Nm | ● | — | — | — | Fase 2 |
| `area_quadradinhos`, `perimetro_cerca`, `tabuada_arranjo`, `ler_grafico_barras` (novos) | N1 | ● | ● | ● | ● | Fase 2 |
| `parcelado_diferenca` | N3 | — | — | ● | ● | Renovar a Mente D9 |

- **Slots por Dia:** os de p §4.2 (Pedrinhas) e §4.3 (Caminhos), cada Dia com 3 Itens `knowledge` (RN-25).
- **Versão barata de Caminhos** (sem Template novo): p §4.3, último item. É a primeira a rodar.
- **`numeros_figurados`:** especificação mínima de p §2 (quadrado e triângulo, lados 2 a 6, regra dada ou escolhida, três distratores nomeados; pedrinhas em SVG a partir dos `params`; sem "número perfeito", "sagrado", "seu número").
- **`estimativa_*`:** p §3 (metade das Sementes com conta certa; distratores `aceitou_sem_conferir`, `recusou_conta_certa`, `razao_errada`; Competência `estimativa.ordem_de_grandeza`).
- **RN-143 (nova) · Teto numérico por Faixa [H, calibrar no teste; V professora dos anos iniciais e BNCC].** Uma versão com a Faixa no `audience` passa, em 10.000 Sementes, por:
  - `child_6_9` (8 e 9 anos): inteiros até 1.000; dinheiro só em reais inteiros (`,00`); no máximo um fator de dois algarismos numa multiplicação.
  - `child_10_12`: até 10.000; centavos permitidos; porcentagem só 10%, 25%, 50%.
  - `teen_13_17`, `adult`: sem teto além de RN-33.
  - Contexto proibido em versão com Faixa de menor: boleto, multa, crédito, parcelamento, golpe.
  Teste de propriedade em `@evolum/items`, J11.
- **Ordem de autoria em J11:** (1) `estimativa_inteiros`, (2) `numeros_figurados`, (3) `dobro_metade`, (4) `repartir_igual`, (5) `mult_decomposicao_inteiros`, (6) `estimativa_decimais`.
- Sai da Revisão 3: `estimativa_faz_sentido` e "`numeros_figurados` fora da Trilha".

### 7.4 §10.2 e RF-44 · Dia 8 com aquecimento

**§10.2 (substitui a frase dos Itens):** "O Dia 8 abre com o **aquecimento** 'Duas contas antes do Guardião': os dois slots `pre` (`preco_por_unidade` q6 e `porcentagem_ancora` q7), sem título nem telas da moldura e sem Microlição antes. Depois abre o `boss_frame` (`starts_at_slot` = o primeiro slot depois do aquecimento) com Itens novos dos mesmos Templates (`assessment_role: none`) e os 2 de revisão (troco e decomposição), com dica em três degraus. Versão curta, se faltar tempo: os 2 `pre` + 2 Itens da moldura." O resto de §10.2 fica.

**RF-44 (acréscimos):**
- "Se o Dia tem aquecimento (RN-145), ele vem antes do título da moldura e do anúncio do Tesouro."
- **CA7 (novo):** em slot com `assessment_role ≠ none`, o botão "Me dá uma pista" não existe antes da primeira resposta (RN-144).
- **CA8 (novo):** pular o Guardião depois do aquecimento mantém as respostas do aquecimento gravadas como de qualquer Lição.

**Limite registrado [H]:** o nome do Tesouro ("Como ler uma promoção") aparece no Mapa antes do Dia 8. É um nome, não um método; o efeito é pequeno. Quem chega ao Dia 8 tende a ser quem persistiu; a análise de RF-34 CA3 relata o *n* por Item.

### 7.5 §11.5 · Lista de cortes (substitui)

"Cortes, se o tempo faltar, por custo e sem lado entre os dois propósitos (FJ-23). Nenhum invariante Nível 0 entra na lista. D-2 continua valendo: a fatia adulta não é cortada para o teste familiar terminar. Ordem: (1) Perguntar inteiro (regra de corte); (2) `estimativa_decimais` e `mult_decomposicao_inteiros` (Caminhos tem substitutos); (3) `repartir_igual` (Pedrinhas tem substituto, p §4.2); (4) RF-51 para 13–17; (5) arte final (J12): o teste roda com formas simples. Saem da lista: `numeros_figurados` e a versão adulta de Raciocínio."

---

## 8. Pausas e retomada (§11.4, texto novo das linhas afetadas)

| Etapa | Situação | Motivo |
|---|---|---|
| **E7, E8** | Pausadas até P9 | Decisão (FJ-15/FJ-10) |
| **E9** | Suspensa, não apagada | Decisão (XP congelado) |
| **E10** (resto), **E14**, **E15**, **E16**, **E19** | Paradas até P9 | **Dependência** de E7 ou E8: voltam junto com elas |
| **E17** | **Não pausa** | Roda no aparelho. Já: orçamento de bundle (J4), relatório em Android de entrada com Mapa, Guardião e Lição ao sol (RN-139 itens 3 e 11), LCP e INP da rota de Lição (portão real de RNF-01, §10) |

---

## 9. Arte e movimento (o §6, IJ-8)

### 9.1 As oito divergências

| # | Ponto | Decisão | Quem muda |
|---|---|---|---|
| 1 | Canvas 2D e SVG | Entram em RNF-18, com no máximo um laço de `requestAnimationFrame` por tela. O teste do Modo calmo espiona `requestAnimationFrame` | Spec |
| 2 | "Região visitada fica acesa; estado guardado" | "**Parada feita** acende e fica acesa; o estado vem da projeção." Animar só a transição vista na sessão, em memória. Nada gravado. A Região não tem estado "concluída" (I38, I41) | Skill: a receita "Região acendendo" ainda diz "O estado final 'acesa' é guardado". Apagar essa frase (E-36) |
| 3 | Seletor do Modo calmo | `html[data-calm="true"]`. O atributo só existe quando o Modo calmo está ligado | Spec (RNF-18) e J6 |
| 4 | Onde fica a arte | `content/art/**`, com hash no manifesto v2, licença em `content/art/LICENSES.md` e orçamento no `content:build` | Skill já corrigida |
| 5 | Regras da skill que faltavam | Entram em RNF-18 e RN-139 (§9.2) | Spec |
| 6 | Orçamento | Um conjunto só de números: RNF-01 (§10). A skill já remete a ele | ADR `arte-e-movimento.md` |
| 7 | Estilo | Pixel, 8/16-bit, voxel e blocos fora. Direção A futurista animada em avaliação. FJ-20 aberta | Spec (§0 item 3) |
| 8 | `stroke-dashoffset` | Permitido só em animação de uma vez, nunca em laço, um caminho por vez, medido em E17. Em laço, máscara com `transform` | Spec (RNF-18) e ADR |

Acréscimo à skill (E-36): o Jardim não é mais "cantinho de descanso"; é o lugar quieto **no coração do Mapa**, junto da Árvore, sem objetivo e sem acender com as Paradas.

### 9.2 RNF-18 · Movimento (texto novo)

1. Só CSS (transitions, keyframes), SVG, Canvas 2D, Web Animations API e View Transitions API. Nenhuma biblioteca de animação ou de jogo (§9.1 regra 14).
2. Animar só `transform` e `opacity`, ou desenhar em Canvas. Exceção: `stroke-dashoffset` em animação de uma vez, um caminho por vez.
3. No máximo um laço de `requestAnimationFrame` por tela. Ele pausa com `visibilitychange` (aba escondida) e quando sai de vista (`IntersectionObserver`).
4. No máximo 12 partículas e 3 camadas de parallax por tela.
5. Filtros SVG pesados (`feTurbulence`, `feDisplacementMap`, `blur`) só "assados" em imagem estática.
6. Nada pisca mais de 3 vezes por segundo (WCAG 2.3.1). Sem flash de tela inteira.
7. As telas de ajuda, crise e "Sair agora" não têm animação nenhuma. O botão "Preciso de ajuda agora" nunca se mexe e nunca espera transição.
8. Texto de leitura sempre sobre cartão sólido, com contraste AA.
9. Modo calmo (`html[data-calm="true"]`) e `prefers-reduced-motion: reduce` têm o mesmo efeito: nenhuma animação, nenhum laço de Canvas, estado final mostrado direto, nenhuma informação perdida.
10. Sem View Transitions no aparelho, a tela troca sem animação [V suporte no aparelho de referência].

**Testes:**
- J6: com Modo calmo e com `reducedMotion: "reduce"` no Playwright, `document.getAnimations().length === 0` e **zero** chamadas a `requestAnimationFrame` no Mapa e no Guardião.
- J6: na tela de ajuda, zero animações ativas, com e sem Modo calmo.
- J4: `dependency-cruiser` com a lista completa (§9.3).
- Itens 4, 5, 6, 8: checklist de PR de arte (Nível 1), medidos em E17.

### 9.3 §9.1 regra 14 (lista completa)

Proibidos: `motion`, `framer-motion`, `gsap`, `pixi.js`, `three`, `phaser`, `lottie-web`, `@lottiefiles/*`, `@rive-app/*`, `animejs`, além dos da 2.1. J4 acrescenta `motion`, `framer-motion` e `animejs` se ainda não estiverem.

### 9.4 RN-139 (acréscimos)

- Item 3 vira portão da direção A: "a Lição é legível ao sol em tela barata. Tema escuro com traço fino de luz é a hipótese de maior risco [H]; o teste do item 11 decide."
- Item 12 (novo): "Movimento de vida, nunca de recompensa: o que se mexe é o mundo (vento, luz, respiração do Guia); o acerto não explode, não treme, não sorteia."

---

## 10. RNF-01 · Orçamento do JS inicial (decisão da medição de J4)

**Fato.** JS inicial de `/day/1`: 160,1 KB gzip; 138,9 KB brotli. Next e React sozinhos: ≈ 139 KB gzip. Código próprio: ≈ 25 KB gzip.

**Opções.** (1) Medir em brotli e manter 150 KB. (2) Subir para ≈ 165 KB gzip. (3) Emagrecer o player.

**Decisão: (1), com duas guardas.**

**RNF-01, linha do JS inicial (texto novo):**
"JS inicial da rota de Lição ≤ 150 KB, **medidos na codificação que a produção serve (brotli)**. O CI comprime com o mesmo nível de brotli que a plataforma usa [V: conferir o nível servido] e publica também o número em gzip, sem falhar por ele. Primeira visita ≤ 500 KB, na mesma medida. Guarda do código próprio: o JS inicial fora de `next`, `react` e `react-dom` ≤ 40 KB gzip [H]. O portão real é LCP ≤ 2,5 s e INP ≤ 200 ms em Android de entrada com 3G simulado (E17). Se esse portão falhar, emagrecer o player passa a ser obrigatório. Todos os números continuam [H, calibrar na fase 0]."

**Por quê.**
- A meta de 150 KB existe para limitar bytes na rede em 3G. Os bytes que cruzam a rede são os de brotli. A medida muda; a meta não.
- Em gzip, o framework sozinho já ocupa ≈ 139 KB. Nenhum emagrecimento do nosso código (≈ 25 KB) cabe em 11 KB sem tirar função. A opção (3) custaria muito para pouco.
- A opção (2) só troca o número e não mede melhor nada.
- O custo de interpretar o JS no aparelho não depende da compressão. Por isso a guarda do código próprio e o portão de LCP e INP em aparelho real ficam.
- A folga em brotli é de ≈ 11 KB. O JS da Moldura (≤ 15 KB) continua fora do JS inicial de `/day/[n]`, por `import()` (RNF-01 da Revisão 3).

**Quem decide.** Eu, com b. Não é [F]: o número é técnico e marcado [H], e a meta de produto (abrir rápido num celular de entrada em 3G) não muda. Registro no ADR `stack.md` em J4.

**Testes (J4):** CI falha com fixture acima de 150 KB brotli; CI falha com fixture de código próprio acima de 40 KB gzip; o relatório mostra os dois números.

---

## 11. §13.1 e §14.6 · Status das FJ (linhas que mudam)

| # | Status novo | Texto |
|---|---|---|
| **FJ-21** | **Decidida (06/12, a assinar)** | Árvore no centro e Jardim junto dela, no coração do Mapa adulto; fé visível de toda Região; a fé não vira mecânica (I7, I44). Leitura a confirmar por d2 **[D2]** |
| **FJ-23** | **Decidida (06/12, a assinar)** | Os dois propósitos andam juntos, sem prioridade. Cortes por custo (§7.5) |
| **FJ-15 / FJ-10** | **Decididas (06/12, a assinar; delegadas ao assistente)** | Pausar E7 a E9 até P9; construir antes o que roda no aparelho; 5 a 8 adultos do público real; parceiro procurado já; nunca funcionários; D-5 em 06/03/2027; D-1 a D-5 valem; D-6 não vale |
| **FJ-11** | **Fechada** | Sem indicador de deriva com gatilho (D-6 não vale) |
| **FJ-05** [D2] | Em parte respondida | O Responsável escolhe por Perfil (`faith_for_minor`); para as sobrinhas, os pais decidem pelo termo. A condição editorial (`child_faith_enabled`) continua falsa até haver conteúdo assinado |
| **FJ-20** | Aberta | Pixel fora; direção A em avaliação |

§14.6 da Revisão 3, última linha, passa a: "FJ-21, FJ-23, FJ-15/FJ-10 | Decididas (a assinar) | Revisão 3.1, §6 e §11".

J14 item 3: "gatilhos D-1 a D-6" → "gatilhos D-1 a D-5".

---

## 12. O que muda no plano J0–J14

| Etapa | Estado | O que muda com a 3.1 |
|---|---|---|
| **J0** | Em curso | Incorporar Revisão 3 + 3.1 juntas; `AGENTS.md` com RN-143 a RN-147 e regras 10, 12, 14 novas; `decisoes-do-fundador.md` com FJ-21, FJ-23, FJ-15/FJ-10 a assinar |
| **J1** | **Feita** | Falta só o teste de RN-34b (Revisão de Competência não gera Item de versão retirada), se ainda não existir; pode ir em J6 |
| **J2** | **Feita** | Nenhuma. RF-54 adota o texto do código (A-4) |
| **J3** | **Em implementação** | + A-5 (fatos da Árvore pelas chaves v2); + MJ-2 (`oldVersion`); + MJ-3 (`/day/n` acima do `day_count`); ADR `trilhas-e-catalogo.md` com RN-136, regra ⊇ e as duas Trilhas de Raciocínio como exemplo |
| **J4** | Medida feita | RNF-01 em brotli + guarda do código próprio (§10); lista completa de §9.3; ADR `stack.md` |
| **J5** | **Feita** (antes de J3) | J3 adapta as chaves (A-5); J8 adapta o Jardim do menor (A-6) |
| **J6** | **Liberada** após J3 | RF-42 novo (Jardim no coração, "Voltar ao centro", CA6 a CA8); RN-144 e RN-145 (`starts_at_slot`); `MapCatalog` (IJ-7); `data-calm="true"`; testes de §9.2; botão de volta vira "Voltar ao Mapa" (A-4) |
| **J7** | Liberada | MJ-5 (regra 12 por arquivo); MJ-7 (lint do Protagonista) |
| **J8** | Após FJ-01 | + RN-146 (`minor_bands_ready`); RN-147 (PIN, espera, "Esqueci o PIN"); IJ-9 (`faith_for_minor`); A-6; MJ-4; MJ-9 |
| **J9** | Adulto liberado | "Caminho seguinte" e textos de reserva (IJ-1); MJ-6 |
| **J10** | Após J8 | MJ-10 (versão adulta sem Perfil; link pendente de r) |
| **J11** | **Liberada** (Templates e escrita) | Duas Trilhas de Raciocínio; tabela de §7.3; RN-143 (tetos); RN-129 estendida; `estimativa_inteiros`/`_decimais`; ordem de autoria de p; texto do Dia 8 com aquecimento |
| **J12** | Após FJ-20 | RNF-18 novo; ADR `arte-e-movimento.md`; skill corrigida (E-36) |
| **J13** | Após J8 | Dois artefatos, `family` e `fase0` (IJ-3) |
| **J14** | Em paralelo | D-1 a D-5; registro do público real fora do app (IJ-4); Orientação ao Responsável com o risco do "Esqueci o PIN" |
| **E17** | **Não pausa** | Relatório em Android de entrada: Lição ao sol, Mapa, Guardião, LCP e INP (§8, §10) |

**Ordem a partir de hoje:** J3 (em curso) → J6. Em paralelo: J4 (fechar com §10), J7, J9 adulto, J11 (Templates na ordem de p), J0, J14, faixa adulta (E11, E12, E13, E18), E17. Depois de FJ-01: J8 → J10, J13, J9 menor, J11 regras de menor. Depois de FJ-20: J12.

---

## 13. Pendências novas (não são do fundador)

| # | Pendência | Responsável | Bloqueia |
|---|---|---|---|
| **E-34** | Número de iterações do PBKDF2 medido em Android de entrada | b | J8 |
| **E-35** | Link "Sou adulto: ver a ajuda para adultos" na versão de menor (MJ-10) | r | J10 |
| **E-36** | Correções da skill de arte: apagar "O estado final 'acesa' é guardado"; Jardim no coração do Mapa; caminho do arquivo A2 (A-8) | quem mantém a skill | J12 |
| E-26 | Agora cobre as duas Trilhas de Raciocínio | Editor; MAT, LS, CRP infância | [C] |
| E-32 | **Fechada** com as faixas de §3.3 [H] | — | — |

**[V] desta revisão:** nível de brotli servido pela plataforma; proteção de deploy por convite para o artefato `fase0`; teto de 8–9 contra a BNCC (professora dos anos iniciais).

---

## 14. Decisões [F] que só o fundador toma

1. **FJ-01:** assinar as decisões de 06/12 (I17 reescrito). Sem isso, nenhum código de menor (J8 em diante).
2. **Assinar as respostas a FJ-21, FJ-23 e FJ-15/FJ-10** como registradas em `00` e nesta revisão (§11).
3. **FJ-20:** o estilo visual, entre as propostas de `projects/propostas/` (pixel já está fora).
4. **E-27 / FJ-06:** Protagonista menina, menino ou os dois; nome. Os cinco cuidados de RN-142 seguem [H] até d2, r e c.
5. **FJ-08 e J14:** nomear o psicólogo com CRP de infância, o leitor de fora e o segundo observador.
6. **FJ-17:** quem faz a conferência jurídica rápida antes das sobrinhas (Degrau A′).
7. **FJ-09:** data de início e de fim do teste familiar (3 a 4 semanas, sem prorrogação).
8. **FJ-05 [D2], parte que resta:** quando houver conteúdo de fé para menor assinado, ligar `child_faith_enabled`. Até lá, falso.
9. **Descongelar o XP:** só por decisão escrita e ADR (I48). Nenhuma ação pedida agora.

Não são [F]: RNF-01 (§10), a cobertura ⊇, as duas Trilhas de Raciocínio, o aquecimento do Dia 8, o modelo do PIN e os dois artefatos. Se o fundador discordar de algum, ele decide e eu reescrevo.

---

## 15. Registro da Revisão 3.1 (§14.8 do documento principal)

| Item | Onde foi tratado |
|---|---|
| BJ-1 | §3.1 (resolvido em J2; spec adota o código) |
| BJ-2 | §6, §8, §11 |
| BJ-3 | §3.3, §7.3, RN-143 |
| IJ-1 a IJ-9 | §4; IJ-1 também em §7.1; IJ-8 em §9 |
| MJ-1 a MJ-11 | §5 |
| o §3 (jovem em Raciocínio) | §7.1, §7.3: `numeros_figurados` volta com as quatro Faixas; `valor_posicional` e `troco_completar` ganham `child_10_12` |
| o §4.3 itens 1 a 9 | Item 1: §11. Itens 2 e 3: §6.2. Item 4: IJ-9. Item 5: §7.5. Item 6: §8. Item 7: §6.2 e IJ-4. Item 8: §6.2. Item 9: §0 item 1 |
| o §5 (código) | §2 |
| o §6 (arte) itens 1 a 8 | §9 |
| Adendo de p | §3.3, §4 (IJ-1, IJ-2), §7 |
| J1, J2, J4, J5 | §2; A-1 a A-8 |
| Recusa do pixel | §0 item 3, §9.1 item 7 |
| Medição de J4 | §10 |
| D2 | IJ-9, RN-130, FJ-21 e FJ-05 com confirmação de d2 pedida **[D2]** |

**O que não mudou:** a missão; os invariantes I1 a I48 no sentido (só testes e textos de RN-130, RN-33 e RF-42 ganham precisão); o servidor (nenhuma migration nova além das duas da Revisão 3); o XP congelado; a proteção do menor; o portão J14 sem exceção.

---

## 16. Síntese

A Revisão 3.1 fecha os três bloqueantes. BJ-1 já estava resolvido no código; a especificação passa a dizer o que o código faz. As respostas do fundador põem o Jardim no coração do Mapa adulto, sem virar jogo, e tiram o Jardim do Mapa do menor enquanto a fé dele não estiver ligada pelas duas chaves. Raciocínio vira duas Trilhas, uma para 8 a 12 anos e outra de 10 anos a adulto, e a jovem de 13 ganha um caminho dela. O pré-teste do Dia 8 fica protegido por um aquecimento antes da moldura e pela pista só depois da primeira resposta. O orçamento de JS mede o que de fato passa na rede, e o aparelho real continua sendo o juiz. J6 e J11 estão liberadas. O caminho crítico continua sendo de pessoas: o psicólogo com CRP de infância, o conteúdo revisado de Raciocínio e o primeiro adulto do público real antes de 06/03/2027.
