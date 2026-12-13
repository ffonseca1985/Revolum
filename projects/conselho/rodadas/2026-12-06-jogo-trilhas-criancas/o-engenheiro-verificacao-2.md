# Parecer (o): Engenheiro de sistemas. Segunda verificação (Revisão 3 + Revisão 3.1)

> **Papel:** engenheiro de sistemas sênior que vai construir a partir de `n` (parecer o).
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`, etapa 6b (segunda verificação). Não substitui `o-engenheiro-verificacao.md`; continua a numeração dele (BJ, IJ, MJ).
> **Pergunta respondida:** a Revisão 3.1 resolve BJ-1 a BJ-3, IJ-1 a IJ-9, o §4.3, o §5 (citado no meu veredito como "§5.1": a tabela de conflitos com o código) e as divergências de arte (§6)? Há bloqueante novo, contradição entre a 3 e a 3.1, ou entre elas e o código já feito? A Revisão 3 + 3.1 pode ser incorporada ao documento principal (J0)? Quais etapas ficam liberadas?
> **Fontes lidas:**
> - `o-engenheiro-verificacao.md` inteiro (minha primeira verificação).
> - `n-especificacao-revisao-3-1.md` inteiro (§0 a §16).
> - `n-especificacao-revisao-3.md`: §2 (glossário), §4 (invariantes), §5 (RF), §6 (RNF), §7 (RN), §8 (dados), §9 (arquitetura), §10 (conteúdo), §11.2 (J13, J14), §11.3 a §11.6, §12.
> - `p-matematico-adendo.md` inteiro. `00-pergunta-e-decisoes.md`, da confirmação do XP ao fim.
> - Especificação 2.1: §9.2 (linha do Dia 8).
> - Skill `.claude/skills/evolum-arte-e-movimento/SKILL.md` (versão de `c85f311`) e a proposta `projects/propostas/05-2026-12-06-visual-a2-futurista-animada.html` (CSS de animação, laço e notas de projeto).
> - Código em `implementacao/integracao` (`c85f311`): `packages/economy/src/{index,composition}.ts`, `src/domain/{index,tree}.ts`, `package.json`; `.dependency-cruiser.cjs` (regra `xp-frozen`, escopo do `lint:deps`); `tests/architecture/i48-xp-frozen.test.ts`; `packages/items/src/registry.ts` (`RETIRED`, `isRetired`); `content/templates/meta.yaml`; `content/days/01.yaml`; `content/paths/renovar-a-mente.yaml`; `apps/web/lib/tree/{facts,read-tree}.ts`; `apps/web/lib/local/{attempts,profile-db}.ts`; `apps/web/lib/screens/practice/practice.tsx`; `docs/adr/`; `docs/foundation/decisoes-do-fundador.md`. Branch `implementacao/j4-orcamento` (`d87199f`, `apps/web/scripts/bundle-budget.ts`). `implementacao/j3-multi-trilha` ainda sem commit próprio.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H], [V], [F], [D2]. Classificação: **bloqueante** (impede a etapa indicada), **importante** (muda regra ou teste), **menor** (texto, forma).

---

## 0. Veredito em uma página

1. **A 3.1 resolve o que pedi.** BJ-1, BJ-2 e BJ-3 estão resolvidos. IJ-1 a IJ-9 e MJ-1 a MJ-11 têm resposta testável. Os nove itens do §4.3, a tabela de código do §5 e as oito divergências de arte também. Conferi BJ-1 no código: a regra `xp-frozen` usa `reachable` e o índice de `@evolum/economy/domain` não exporta `rewards.ts`. Conferi a cobertura ⊇ nas três Trilhas, Template a Template: passa.
2. **Achei um bloqueante novo, barato (BJ-4).** Renovar a Mente continua com Dificuldade 1. RN-136 limita a Dificuldade 1 a `Nm`–`N1`. Mas o Dia 1 já usa `mult_decomposicao@2` (N2), e o Dia 8 usa dois Templates N2. A Trilha adulta reprova no próprio `content:check`. Correção: `difficulty: 2`. Bloqueia J11 e bloqueia J3 se J3 implementar a checagem de RN-136.
3. **Achei oito pontos importantes novos.** Os mais sérios:
   - **IJ-10:** o Jardim no coração do Mapa precisa de dados de fé, e a regra 13 proíbe o Mapa de ler `faith_seen`.
   - **IJ-11:** a View Transitions API, permitida em RNF-18, deixa a página sem resposta ao toque durante a troca, inclusive o botão de ajuda. Isso contraria o item 7 do mesmo RNF. A própria proposta A2 já a recusou por isso.
   - **IJ-12:** o código de Revisão e de Praticar ainda pode gerar Item da versão retirada `@1` (fere RN-34b).
   - **IJ-13:** "toda Trilha publicada" de RN-146 não pega nada no artefato `family`, onde tudo é `draft`.
4. **Sobram contradições de texto entre a 3 e a 3.1.** São linhas da 3 que a "mesma troca" da 3.1 não alcançou (MJ-15), e restos da skill de arte (MJ-12). Nada disso exige outra rodada.
5. **Incorporação (J0): sim.** A Revisão 3 + 3.1 pode entrar no documento principal agora, aplicando a errata do §6 deste parecer durante a incorporação (BJ-4, IJ-10 a IJ-17, MJ-12 a MJ-19). Não peço Revisão 3.2. Confiro o PR de J0 contra a errata.
6. **Etapas liberadas:**
   - **Já:** J0, J3 (com BJ-4 e IJ-12), J4 (com o padrão de IJ-16), J7, J9 adulto, J11 Templates e escrita (com BJ-4 e MJ-13), J14 documentos, E11, E12, E13, E18 e E17.
   - **Depois de J3:** J6, com IJ-10 e IJ-11 no texto.
   - **Depois de FJ-01 assinada:** J8, J10, J13, J9 menor e as regras de menor de J11. FJ-01 ainda não está em `docs/foundation/decisoes-do-fundador.md`.
   - **Depois de FJ-20:** J12.
   - **Primeira sessão com criança:** portão J14 inteiro, sem exceção.

---

## 1. Meu entendimento, atualizado

O que muda em relação à primeira verificação:

- **Três Trilhas no teste:** `renovar-a-mente` `[adult]`; `raciocinio-pedrinhas` `[child_6_9, child_10_12]`, Dificuldade 1; `raciocinio-caminhos` `[child_10_12, teen_13_17, adult]`, Dificuldade 2. Uma sequência de Dias por Trilha. A Faixa do Perfil nunca escolhe Item (⊇). Trilha com qualquer Faixa de menor usa Convite.
- **Mapa adulto:** a Árvore no centro e o Jardim junto dela. "Voltar ao centro" em toda Região. O Jardim não muda quando uma Parada fica feita.
- **Mapa de menor:** a Árvore no centro, sem Jardim e sem lugar vazio dele, até as duas chaves de fé estarem ligadas.
- **Dia 8:** primeiro o aquecimento com os dois slots `pre`, depois a moldura (`starts_at_slot`). Em slot `pre` ou `post`, a pista só aparece depois da primeira resposta.
- **PIN:** PBKDF2 com sal e espera crescente. "Esqueci o PIN" apaga todos os Perfis de menor.
- **Faixa pronta:** `minor_bands_ready` no manifesto.
- **Dois artefatos do mesmo commit:** `family` e `fase0`.
- **RNF-01 em brotli,** com guarda do código próprio e o aparelho real como portão.
- **RNF-18 novo:** Canvas e SVG, um laço de `requestAnimationFrame` por tela e `data-calm="true"`.
- **Pausas:** só E7 a E9 por decisão. E17 roda já.

---

## 2. O que a 3.1 resolveu

### 2.1 Bloqueantes da primeira verificação

| # | Situação | Conferência |
|---|---|---|
| BJ-1 | **Resolvido** | No código: `packages/economy/src/domain/index.ts` exporta só `tree`. `.dependency-cruiser.cjs` tem a regra `xp-frozen` com `reachable: true` e alvo `domain/rewards` ou `infra/schema`. `tests/architecture/i48-xp-frozen.test.ts` testa o import direto e por reexportação. Ninguém fora de `packages/economy` importa `/composition`. Ressalva de escopo: MJ-16 |
| BJ-2 | **Resolvido** | §6 da 3.1 responde as nove divergências. O texto novo cria IJ-10 (dados do Jardim no Mapa) |
| BJ-3 | **Resolvido** | Conferi a tabela §7.3 contra os slots de p §4.2 e §4.3. Todo Template de Pedrinhas cobre `[6_9, 10_12]`; todo de Caminhos cobre `[10_12, teen, adult]`. Níveis: Pedrinhas só N1; Caminhos N0 a N2. A cobertura ⊇ passa sem exceção (era o pedido de p a mim). O BJ-4 é outro defeito |

### 2.2 Importantes e menores

| # | Situação | Observação |
|---|---|---|
| IJ-1 | Resolvido (duas Trilhas, "caminho seguinte", texto de reserva) | "Caminho seguinte" depende de `subject` igual: MJ-14 |
| IJ-2 | Resolvido (RN-144, RN-145, CA7 e CA8 de RF-44) | Hoje o player ainda não tem pista, então não há conflito com o código |
| IJ-3 | Resolvido no modelo (dois artefatos) | Detalhes de J13: IJ-17 |
| IJ-4 | Resolvido (definições, registro fora do app) | O repositório público recebe só a data: certo |
| IJ-5 | Resolvido (RN-146) | Escopo "Trilha publicada": IJ-13 |
| IJ-6 | Resolvido (RN-147) | Alcance do "Esqueci o PIN": IJ-15 |
| IJ-7 | Resolvido (`MapCatalog`) | — |
| IJ-8 | Resolvido na spec (§9) | Restos na skill e na A2: MJ-12. Conflito novo dentro de RNF-18: IJ-11 |
| IJ-9 | Resolvido (duas chaves) **[D2]** | Choca com o item 18 de §11 e com I7: IJ-14 |
| MJ-1 a MJ-11 | Resolvidos | MJ-3 e MJ-5 conferidos contra o código atual |

### 2.3 Itens do §4.3 e do §5

- **§4.3:** os nove itens foram tratados, como diz §15 da 3.1. Conferi os textos de RF-42 (CA6 a CA8), RN-130, §11.3, §11.6, §13.3 e as pausas de §8. O item 6 (E17 não pausa) entrou.
- **§5 (código):**
  - `lock.json` com a `@1` intacta: RN-34b.
  - `review-session.tsx`: MJ-1.
  - `openDatabase` sem `oldVersion`: MJ-2.
  - `/day/[n]` acima do `day_count` da Trilha: MJ-3.
  - Pasta `story` inexistente: MJ-5.
  - Seletor do Modo calmo: `data-calm="true"`.
  - Todas as linhas têm destino.

### 2.4 Arte (as oito divergências de o §6)

| # | Spec 3.1 | Skill atual | Situação |
|---|---|---|---|
| 1 Canvas e SVG | RNF-18 itens 1 e 3 | Igual | Resolvido |
| 2 Estado aceso gravado | "Parada feita acende; nada gravado" | Item 7 corrigido ("nada do Mapa é gravado") | Resolvido no essencial. A receita e o checklist ainda falam em Região acesa: MJ-12 |
| 3 `data-calm` | `="true"` | Igual | Resolvido. A A2 grava `data-calm="false"`: MJ-12 |
| 4 Onde fica a arte | `content/art/**` | Igual | Resolvido |
| 5 Regras de segurança visual | RNF-18 itens 4 a 8 | Igual | Resolvido |
| 6 Orçamento | Um conjunto de números (RNF-01) | Remete a "RNF-01 da Revisão 3" | Falta dizer a unidade de cada linha: IJ-16 e MJ-12 |
| 7 Estilo | Pixel fora; A em avaliação; FJ-20 aberta | Igual. A2 versionada em `projects/propostas/` (A-8 fechada) | Resolvido |
| 8 `stroke-dashoffset` | Só animação de uma vez | Igual | Resolvido na spec e na skill. **A A2 usa em laço**: MJ-12 |

---

## 3. Problemas novos

### 3.1 Bloqueante

**BJ-4 · Renovar a Mente com Dificuldade 1 usa Templates N2 e N3** (bloqueia J11; bloqueia J3 se J3 implementar a checagem de RN-136)
- **Onde:** 3.1 §7.1 (Renovar a Mente, "Dificuldade 1, Inalterada"); RN-136 (Dificuldade 1 = `Nm`–`N1`), confirmada na 3.1 §3.3 para o ADR `trilhas-e-catalogo.md`; 3.1 §7.3 (Renovar a Mente usa `mult_decomposicao@2` N2 no Dia 1, `preco_por_unidade` e `porcentagem_ancora` N2 no Dia 8, `parcelado_diferenca` N3 no Dia 9). Código: `content/days/01.yaml` aponta para `mult_decomposicao` versão 2.
- **Problema:** a Trilha adulta viola a regra que a própria spec manda testar. Do jeito que está, o primeiro `content:check` com RN-136 fica vermelho no Dia 1. Passou na minha primeira verificação; o erro também é meu.
- **Proposta:**
  - `renovar-a-mente` com `difficulty: 2` (`N0`–`N3`). A Dificuldade só recomenda e rotula. A Região adulta não mostra rótulo (§10.1 da 3), então nada muda na tela.
  - Se um Dia futuro da fatia usar N4 (`condicional_reciproca`), a Trilha passa a Dificuldade 3, ou o Dia sai.
  - Teste em J11: fixture de Trilha de Dificuldade 1 com slot N2 falha; o catálogo real passa.
- **Etapa:** J0 (texto); J3 (o `content/paths/renovar-a-mente.yaml` ganha `difficulty: 2` já no PR).

### 3.2 Importantes

**IJ-10 · O Jardim no coração do Mapa precisa de dado de fé, e a regra 13 proíbe** (J6)
- **Onde:** RF-42 e CA8 da 3.1; RN-114 (`projectMap` lê "Dias concluídos, `lesson_resume` e nada mais"); §9.1 regra 13 da 3 (`lib/screens/map/**` não importa `lib/local/personal*` nem `faith_seen`); glossário "Mapa" ("a mesma Árvore vista de longe"). Código: o Jardim da Árvore vem de `TreeState.garden`, que `apps/web/lib/tree/read-tree.ts` monta a partir da store `faith_seen`.
- **Problema:** a spec não diz o que o Mapa desenha no Jardim. Há duas leituras:
  - **(a)** um Jardim fixo, sem estado;
  - **(b)** o mesmo Jardim da Árvore, que muda quando um Bloco de fé é aberto.
  Com (b), a tela do Mapa precisa do `garden`, e a regra 13 fica ambígua: um import indireto de `faith_seen` dispara a regra ou não? Os dois desenhos têm de dizer a mesma coisa, senão o "mesma Árvore" do glossário fica falso.
- **Proposta:**
  - O Mapa recebe `TreeState` pronto, por props, da mesma leitura que serve a `/tree`. Desenha o Jardim de `TreeState.garden`, igual à Árvore e sem número (I5, I44). `projectMap` continua sem fato de fé.
  - Regra 13 reescrita: `lib/screens/map/**` não importa nada de `lib/local/**`; recebe `MapState` e `TreeState` por props. Isso também protege `personal*`.
  - CA8 continua valendo: concluir uma Parada não muda o SVG do Jardim. CA nova: abrir um Bloco de fé muda o Jardim na Árvore e no Mapa do mesmo jeito.
  - Se d2 preferir (a), o Mapa desenha um Jardim fixo, e o glossário perde "a mesma Árvore" para o Jardim **[D2]**.
- **Etapa:** J6.

**IJ-11 · View Transitions × botão de ajuda** (J6, J12)
- **Onde:** RNF-18 itens 1 e 10 (permitem e preveem a View Transitions API) × item 7 ("o botão nunca espera transição"); receita "Transição de tela com profundidade" da skill. A proposta A2 registra: "não a View Transitions API: ela congela a página inteira durante a troca, inclusive o botão de ajuda".
- **Problema:** durante uma View Transition, quem recebe o toque é a camada de pseudo-elementos sobre a página, não os elementos reais **[V no aparelho de referência]**. O botão "Preciso de ajuda agora" fica sem resposta por 250 a 400 ms em toda troca de tela. Isso contraria I10 e o item 7.
- **Proposta:**
  - Tirar a View Transitions API de RNF-18 (item 1) e o item 10. A troca de tela usa `transform` e `opacity` só no contêiner do conteúdo. O botão de ajuda fica fora desse contêiner.
  - A skill corrige a receita.
  - Teste em J6: durante uma troca de tela animada, um clique no botão de ajuda abre a ajuda (Playwright clica no meio da transição).
- **Etapa:** J6 (texto antes do primeiro componente de transição); J12.

**IJ-12 · RN-34b × código de Revisão e Praticar** (J3)
- **Onde:** RN-34b da 3.1 ("nenhum Item novo é gerado da versão retirada… nem em Revisão, nem em Praticar"). Código: `apps/web/lib/local/attempts.ts` (`withSources` guarda `review_sources` por chave `code@version`; `planReview` sorteia entre as fontes guardadas) e `apps/web/lib/screens/practice/practice.tsx` (mesmas fontes).
- **Problema:** num aparelho que fez o Dia 1 antes de J1, a fonte `mult_decomposicao@1` fica para sempre em `review_sources`. A Revisão e o Praticar geram Itens novos dela. O teste que a 3.1 pede (A-2) falha no código atual. O impacto real é pequeno, porque ainda não há aparelhos fora do desenvolvimento, mas é um Nível 1 com teste prometido.
- **Proposta:** ao planejar Revisão ou Praticar, uma fonte com `isRetired(code, version)` é trocada pela versão que o Dia publicado usa hoje para o mesmo slot. Se o Dia não tiver mais esse slot, a fonte é ignorada. A troca é feita na leitura, sem migração. É o teste de A-2.
- **Etapa:** J3 (já mexe nas chaves) ou J6.

**IJ-13 · RN-146 olha "Trilha publicada", mas no artefato `family` tudo é `draft`** (J8)
- **Onde:** RN-146 ("as `guide_lines` de toda Trilha **publicada** cujo `audience` contém a Faixa"); §9.2 da 3.1 (`family` com `draft` permitido); §10.4 da 3 (MAT `draft` aceito no teste).
- **Problema:** as duas Trilhas de Raciocínio estarão em `draft` no teste. Se "publicada" for `status: published`, nenhuma `guide_line` entra na lista. A Faixa fica "pronta" com as falas de Pitágoras sem a assinatura do CRP de infância. É o furo que RN-146 existe para fechar.
- **Proposta:** "toda Trilha **presente no manifesto do artefato** cujo `audience` contém a Faixa". Teste em J8: fixture com Trilha `draft` e `guide_lines` sem assinatura `child_specialist` deixa a Faixa fora de `minor_bands_ready`.
- **Etapa:** J8.

**IJ-14 · `faith_for_minor` × §11 item 18 e I7** (J8) **[D2]**
- **Onde:** 3.1 IJ-9 e RN-130; I7 ("Camada de fé sempre visível"); §11 da 2.1, item 18 ("Opção de ocultar a Camada de fé"), repetido no `AGENTS.md`.
- **Problema:** a chave por Perfil é, na prática, uma opção de ocultar a Camada de fé de um Perfil. Ela é legítima pela resposta do fundador a FJ-21 (o Responsável escolhe), mas o texto de I7 e do item 18 não abre exceção. Um revisor que siga o `AGENTS.md` barra o PR de J8.
- **Proposta:** I7 e o item 18 ganham a frase "Vale para Perfil adulto. No Perfil de menor, a Camada de fé segue RN-130 (duas chaves; a escolha é do Responsável, nunca do menor)". A chave só existe na tela do Responsável, atrás do PIN; o Perfil de menor não a vê. d2 confirma junto com IJ-9.
- **Etapa:** J0 (texto); J8.

**IJ-15 · "Esqueci o PIN" apaga mais do que o risco declarado e abre o Espaço pessoal** (J8)
- **Onde:** RN-147, "Esqueci o PIN" e "Risco aceito"; RF-50 (trava de saída).
- **Problema:**
  1. O risco aceito fala de uma criança que apaga "o próprio Perfil". Mas o fluxo apaga **todos** os Perfis de menor do aparelho, inclusive o das primas. A criança decide pelas outras.
  2. Quem cria o PIN novo entra no Perfil adulto inteiro: Espaço pessoal, carta não enviada, Camada de fé. Até E12 isso fica sem cifragem. O PIN protege o menor do adulto, mas aqui expõe o adulto ao menor.
  3. A spec não diz se o botão aparece na trava de saída (RF-50), que é justamente a tela que a criança alcança.
- **Proposta:**
  - "Esqueci o PIN" não aparece na trava de saída de um Perfil de menor. Aparece só na tela de PIN aberta com um Perfil adulto ativo ou no seletor, quando nenhum Perfil de menor está ativo.
  - O texto do aviso e o risco aceito dizem "todos os Perfis de criança e de jovem deste celular".
  - Padrão [H]: o aviso também diz que quem criar o PIN novo verá o Espaço pessoal deste Perfil. b e r decidem se o reset também apaga o Espaço pessoal.
  - Teste em J8: com Perfil de menor ativo, nenhum caminho de tela mostra "Esqueci o PIN".
- **Etapa:** J8; Orientação ao Responsável (J14).

**IJ-16 · RNF-01 em brotli: nível desconhecido e unidades misturadas** (J4)
- **Onde:** 3.1 §10 ("o mesmo nível de brotli que a plataforma usa [V]"; guarda do código próprio "≤ 40 KB **gzip**"; o porquê: "o custo de interpretar o JS… não depende da compressão"). Branch J4: `bundle-budget.ts` mede tudo em gzip nível 9 (JS inicial, primeira visita, packs de 100 KB, Moldura de 15 KB), e `content:build` mede a arte em gzip.
- **Problema:**
  1. J4 não consegue implementar "o mesmo nível da plataforma" sem o [V]. Se o CI comprimir no nível máximo e a plataforma servir num nível mais baixo, o CI aprova o que a rede reprova.
  2. A guarda do código próprio quer medir custo de interpretação, mas mede em gzip, que mede rede. Não é contradição grave, mas o teste mede outra coisa.
  3. A 3.1 não diz se packs, arte e Moldura continuam em gzip. "Um conjunto só de números" (o §6 item 6) fica pela metade.
- **Proposta:**
  - **Padrão até o [V]:** o CI mede o JS inicial e a primeira visita em brotli do Node, com a qualidade declarada no ADR `stack.md`. J4 faz uma conferência única num preview, pelo `Content-Length` servido com `Accept-Encoding: br`, e registra a diferença no ADR. Se o servido passar da meta, vale o servido.
  - A guarda do código próprio mede bytes minificados **sem** compressão (a meta [H] se recalcula na mesma medida), ou diz explicitamente que gzip é só uma aproximação.
  - Uma linha por medida no ADR, com a unidade: JS inicial e primeira visita em brotli; pack, arte e Moldura em gzip, como na 3 (ou tudo em brotli; tanto faz, desde que escrito).
- **Etapa:** J4 (pode fechar já com este padrão).

**IJ-17 · Artefato `fase0`: acesso, Sentry, Trilhas e Dias que sobram** (J13, J14)
- **Onde:** 3.1 IJ-3 (§9.2 novo); §11.3 (fase 0 como condição de P9); 2.1 §9.2 (Dias 3 e 6 de emoção, Dia 4 de golpes, Dia 8 com revisão FIN).
- **Problema:**
  1. **Acesso.** "Proteção de deploy por convite" pode exigir conta na plataforma de quem acessa, ou ser recurso pago **[V]**. Seria login para adultos do público real (contra o espírito de RF-02) e um custo escondido. A proteção pode também atrapalhar o service worker e a instalação do PWA **[V]**.
  2. **Sentry.** A 3.1 não diz se `fase0` tem DSN.
  3. **Trilhas.** "O mesmo conteúdo" põe `raciocinio-caminhos` (com `adult` no `audience`) diante do público real, com falas imaginadas de Pitágoras sem o Revisor `history`, que o Degrau C exige antes do público.
  4. **Dias.** Sem Revisores adultos nomeados (F-10), a regra de `draft` tira os Dias 3, 4 e 6. Se o Dia 8 receber `topics: [golpe]` ("o golpe como mecanismo"), sai também. A fase 0 pode rodar só com os Dias 1, 2 e 7, sem o Guardião que a comparação "jornada sóbria × jogo" quer medir.
- **Proposta:**
  - J13 escolhe um acesso sem conta do participante (link com segredo de uso único, ou equivalente), registrado no ADR. O [V] de custo fecha antes de J13.
  - `fase0` segue as regras de Sentry da produção (2.1 §8.6), sem exceção.
  - Padrão: o manifesto de `fase0` tem só `renovar-a-mente`, até o checklist de falas do Degrau A estar feito.
  - O Dia 8 fica com `topics: [dinheiro]`. A moldura é armadilha comercial, já com revisão FIN pela 2.1.
  - **Caminho crítico:** os Revisores adultos `mental_health` e `finance` entram nele, ao lado do CRP de infância. Sem eles, a fase 0 não testa a fatia.
- **Etapa:** J13; J14 (nomeações).

**IJ-18 · Raízes vêm da `sync_queue`: risco para I5 quando E8 voltar** (antes de retomar E8)
- **Onde:** código de J5: `apps/web/lib/tree/read-tree.ts` lê `missionHistory` da store `sync_queue` para manter a Raiz depois de um "Não deu" (RN-12).
- **Problema:** quando E8 enviar e esvaziar a fila, o histórico some. Um "Fiz" seguido de "Não deu" perde a Raiz, e a Árvore regride (I5, Nível 0). Hoje não há envio, por isso não há falha.
- **Proposta:** antes de E8, o `progress_cache` guarda o conjunto "missões com Fiz ou Tentei alguma vez", e `treeFacts` lê dele. Registrar já no ADR de E10 e no "Ao retomar" de E8 (§11.4 da 3). Teste: fixture com a fila vazia e o conjunto preenchido mantém a Raiz.
- **Etapa:** registro em J0; código antes de E8.

### 3.3 Menores

- **MJ-12 · Restos de arte (E-36 em parte aberta).**
  - Skill, item 8: o Jardim ainda é "cantinho de descanso"; deve ficar "no coração do Mapa, junto da Árvore".
  - A receita "Região acendendo (e ficando acesa)" e o checklist ("região acesa continua acesa") dão estado de Região. A 3.1 diz que a Região não tem estado "concluída". Troque por "Parada".
  - A skill remete à "RNF-01 da Revisão 3"; deve remeter à 3.1 §10.
  - Na proposta A2: `stroke-dashoffset` em laço (`@keyframes flow` infinito nas linhas `.sf` e `.lf`, `constel` de 40 s), contra RNF-18 item 2; `data-calm="false"` no `<html>`, contra item 9; Jardim "perto da Árvore".
  - Nada disso bloqueia, porque FJ-20 está aberta. A A2 só não serve de referência de código sem esses ajustes. Etapa: J12.
- **MJ-13 · "Jardim" em nome de jogo.** Pedrinhas tem o Dia 2 "Dobrar o jardim" e o Guardião "O jardim que não fecha a conta". Jardim é termo de sentido único: o lugar da fé (AJ-08). Uma criança com as duas chaves de fé veria um Jardim sem objetivo e um "jardim" que é chefe. Renomeie (ex.: "a horta", "o pomar"). O lint de RN-141 passa a recusar "jardim" em título de Região, Trecho, Guardião e Dia **[D2]**. Etapa: J11.
- **MJ-14 · `subject` das Trilhas.** "Caminho seguinte" exige o mesmo `subject`. A 3.1 iguala o título e o Guia das duas Trilhas de Raciocínio, não o `subject`. Diga: as duas têm o mesmo `subject`; Renovar a Mente tem outro. Etapa: J3, J9.
- **MJ-15 · Linhas da 3 que a "mesma troca" da 3.1 não alcançou** (corrigir na incorporação):
  - §8.3, `invitation` "(só em Trilha de menor)" → "Trilha cujo `audience` contém alguma Faixa de menor".
  - RN-142 item 4, "Trilha de público adulto" → "`audience` só `[adult]`".
  - RF-42 CA6, "Jardim (Perfil adulto)" → "Jardim, quando desenhado (adulto, ou menor com as duas chaves)".
  - RN-16 (acréscimo) e I44, "lugar de descanso" → texto do glossário novo.
  - O diagrama de §11.5 da 3 → a ordem de §12 da 3.1.
- **MJ-16 · Escopo da regra `xp-frozen`.** `lint:deps` roda `depcruise apps packages`; `scripts/` e `tests/` ficam fora da regra 10. Hoje o teste de I48 cobre `scripts/` por nome de tabela. Acrescente `scripts` ao `lint:deps`. Registro para a retomada de E10: qualquer import de `@evolum/economy/composition` alcança `infra/schema.ts` e dispara a regra, de propósito. Etapa: J0.
- **MJ-17 · `data-calm` é do documento; `calm_mode` é do Perfil.** Trocar de Perfil recalcula o atributo. Teste em J8: Perfil A com Modo calmo, troca para B sem, e o atributo some. Etapa: J6, J8.
- **MJ-18 · `minor_bands_ready` no tipo `PackManifest`** (§8.3): campo opcional, sem mudar `PACK_FORMAT`, acrescentado em J8. Etapa: J8.
- **MJ-19 · Contagem.** §15 da 3.1 diz "nenhuma migration nova além das duas da Revisão 3". Confere: `0002_item_template_level_nm.sql` é a primeira das duas. Sem ação.

---

## 4. Voz do D2 depois da 3.1

- IJ-9 (duas chaves), RN-130 e a leitura de FJ-21 são implementáveis e testáveis. Falta a confirmação de d2, que a 3.1 pede.
- Pontos novos para d2: IJ-10 (o Jardim do Mapa muda com a fé aberta, ou é fixo?), IJ-14 (exceção a I7 e ao item 18 para menor) e MJ-13 ("jardim" como chefe de jogo).
- "Sem concessões" continua coerente com I7 e I44: nada da 3.1 põe a fé em mecânica. O Jardim no centro não acende (CA8) e não tem número (I5).

---

## 5. O que está bom e não deve mudar

- A spec adotou o código onde ele resolveu bem (BJ-1, A-2, A-3, A-4). Isso evita reescrever o que já está verde.
- Duas Trilhas de Raciocínio em vez de Dias por Faixa. A regra ⊇ é decidida no build, e o pack é igual para todos.
- Aquecimento antes da moldura e pista só depois da primeira resposta, com teste de DOM e de `content:check`.
- RN-146 como lista fechada calculada no build e publicada no manifesto (corrigida por IJ-13).
- Modelo de ameaça do PIN escrito, com o risco aceito por escrito.
- RNF-01 mede o que cruza a rede e põe o aparelho real como portão.
- E17 fora da pausa.
- D-6 fora e definições de "público real" com verificador de fora.

---

## 6. Veredito, incorporação e etapas

**Veredito: a Revisão 3 + 3.1 está aprovada para implementar e pode ser incorporada ao documento principal em J0**, com esta errata aplicada no mesmo PR:

| Errata | Onde no documento principal |
|---|---|
| BJ-4 | §10.1 (Renovar a Mente, Dificuldade 2) e `content/paths/renovar-a-mente.yaml` |
| IJ-10 | RF-42, RN-114, regra 13 de §9.1 |
| IJ-11 | RNF-18 itens 1 e 10; teste de J6 |
| IJ-12 | RN-34b (teste); entregáveis de J3 |
| IJ-13 | RN-146 |
| IJ-14 | I7, §11 item 18, `AGENTS.md` **[D2]** |
| IJ-15 | RN-147, RF-50, Orientação ao Responsável |
| IJ-16 | RNF-01 (padrão de nível e unidades); ADR `stack.md` |
| IJ-17 | §9.2 (`fase0`), §11.3, J13, J14; Dia 8 `topics` |
| IJ-18 | §11.4, linha E8 ("Ao retomar") |
| IJ-19 | RN-112 (`done_at` no registro v2 de `days_done`), RN-118 (como se obtém a ordem); J3 e J6 (§7) |
| MJ-12 a MJ-18 | Pontos indicados em cada item |

Não peço outra rodada de n. Confiro o PR de J0 contra esta tabela.

| Quando | Etapas | Condição |
|---|---|---|
| **Já** | **J3** (em curso) | Com BJ-4 (`difficulty: 2`), IJ-12, A-5, MJ-2, MJ-3, MJ-14 |
| **Já** | **J4** | Fecha com §10 da 3.1 e o padrão de IJ-16 |
| **Já** | **J0**, **J7**, **J9 adulto**, **J11** (Templates na ordem de p e escrita), **J14** (documentos) | J11 com BJ-4 e MJ-13 |
| **Já, faixa adulta** | E11, E12, E13, E18, **E17** | — |
| **Depois de J3** | **J6** | Com IJ-10 e IJ-11 no texto; RN-144, RN-145, `MapCatalog`, `data-calm="true"` |
| **Depois de FJ-01 assinada** | **J8** → **J10**, **J13**, **J9 menor**, **J11 regras de menor** | IJ-13, IJ-14, IJ-15 escritos; E-34 (PBKDF2) medido; IJ-17 antes de J13; d2 confirma IJ-9 e IJ-14 |
| **Depois de FJ-20** | **J12** | MJ-12 corrigido na skill e na proposta escolhida |
| **Primeira sessão com criança** | Portão J14 inteiro; A′ antes das sobrinhas | Sem exceção |

---

## 7. Adendo: J6a (`projectMap`, commit `05df7b5`)

Pedido do coordenador: conferir `packages/economy/src/domain/map.ts` e `map.test.ts` contra RN-114 a RN-118 (3 e 3.1) em dois pontos do autor.

**Ponto 1 · O Caderno de descobertas segue a ordem dos fatos; a independência de ordem vale para Paradas e Tesouros, e o Caderno só é igual como conjunto. Não contradiz a spec.**
- RN-118 manda: "Ordem: a ordem em que os fatos aconteceram". Um Caderno independente da ordem violaria RN-118.
- I46 pede o mesmo resultado com **qualquer intervalo de datas** entre os fatos, não com qualquer ordem. I3 pede "mesma sequência de fatos, mesmo resultado", que o código cumpre: a função é determinística.
- O teste "I46 / I3" de `map.test.ts` é mais forte do que a spec pede para Paradas e Tesouros, e correto para o Caderno (igual como conjunto). Pode ficar.
- `mapContains` compara as páginas como conjunto. Está certo para I5 e I38: nenhuma página some.
- **Ressalva para quem montar os fatos em `apps/web` (IJ-19, importante, J3 e J6):**
  - "A ordem em que aconteceram" precisa de um dado que hoje não existe. `days_done` guarda só `done_on` (dia do calendário), com `day_number` como chave.
  - `getAll` devolve os registros na ordem da chave. Com as chaves v2 de J3 (`"renovar-a-mente:10"` vem antes de `"renovar-a-mente:2"` na ordem de texto), o Caderno sairia na ordem das chaves, não na ordem em que as páginas foram achadas.
  - Proposta: o registro v2 de `days_done` ganha `done_at` (instante ISO, só no aparelho). A migração v1 → v2 usa o início de `done_on`. `apps/web` ordena os fatos por (`done_at`, ordem do catálogo, número do Dia), um desempate determinístico.
  - Teste em J6: dois Dias feitos na ordem 2 → 1 aparecem no Caderno como 2, 1; a fixture v1 migrada dá uma ordem estável.

**Ponto 2 · `day_started` depois de `day_done` não rebaixa a Parada. Não contradiz; é o que a spec exige.**
- I38 ("Parada feita nunca volta a nova") e RF-43 CA3 pedem isso. Rebaixar de `done` para `in_progress` também seria regressão visível, contra I5.
- Pela spec, o caso nem deveria ocorrer. Parada feita abre em `replay`, que não grava `lesson_resume` (RF-55, RN-119). O máximo por posição (`RANK`) é a defesa certa se um ponto de retomada antigo sobrar. O teste "RF-43 CA3" cobre isso.

**O que mais conferi em `map.ts` (sem problema):**
- `NodeState` sem `locked`; filtro só por `audience` (RN-110); uma única Parada `suggested`, nunca uma feita (RN-26).
- Tesouro anunciado antes e `kept` quando o Dia do Guardião fica feito, com qualquer resposta (RN-116, I40). Descoberta só em Parada feita (RF-43).
- `MapCatalog` estrutural, sem importar `@evolum/content` (IJ-7). O índice continua sem `rewards.ts` (BJ-1).
- `MapState.garden` é só um booleano. Não decide IJ-10: o desenho do Jardim continua a definir.

**Duas condições para quem monta os fatos (menores, J6):**
- `MapFact` não carrega regime. O I7 da projeção ("fato de bloco `confessional`… nunca faz nascer Parada feita, Descoberta nem Tesouro") passa a depender de `apps/web`. Só a conclusão pela RN-02 (ou Dia de `kind: pause`, RN-27) gera `day_done`. Abrir Bloco de fé nunca gera fato do Mapa. Teste de unidade no montador de fatos.
- O Dia do Guardião é sempre `kind: lesson` (RN-115). Por isso `day_done` do Dia do Guardião só vem da RN-02, e um descanso escolhido (I4) nunca guarda Tesouro. O montador não deve emitir `day_done` por descanso em Dia de lição.

IJ-19 entra na errata de J0 (§6), na linha de J3 e J6.

**Caminho crítico (atualizado):** continua sendo de pessoas, não de código: o psicólogo com CRP de infância, o conteúdo revisado de Raciocínio e o parceiro da fase 0. Agora também os Revisores adultos `mental_health` e `finance` (IJ-17). Sem eles, a fase 0 roda sem os Dias de emoção e de golpe, e P9 decide com menos do que precisa.
