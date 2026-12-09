# Parecer (o): Engenheiro de sistemas. Segunda verificação, sobre a Revisão 3.2.1

> **Papel:** engenheiro de sistemas sênior que vai construir a partir de `n` (parecer o).
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`, etapa 8 (depois de n 3.2.1). Não substitui a primeira verificação (`o-engenheiro-verificacao.md`); a numeração continua: **BM-5** em diante (bloqueante), **IM-17** em diante (importante), **MM-16** em diante (menor).
> **Pergunta respondida:** a Revisão 3.2.1 (`n-especificacao-revisao-3-2-1.md`) resolveu de fato BM-1 a BM-4 e os importantes? A incorporação das oito decisões do fundador (`01-decisoes-do-fundador.md`) é consistente? O que é novo (RF-64 a RF-68, RN-163 a RN-176, I60, I61, faixas paralelas, corte de 25/01/2027) é testável e sem contradição? Quais etapas J e faixas começam já? Veredito.
> **Fontes lidas:**
> - Desta rodada, inteiros: `n-especificacao-revisao-3-2-1.md` (§0 a §17); `01-decisoes-do-fundador.md`; `00-pergunta-e-decisoes.md`; minha primeira verificação (§0 a §6).
> - Desta rodada, por busca: `n-especificacao-revisao-3-2.md` (I5, I49, RF-59, RN-151, RN-161, §7.2, F-M11, F-M14, plano J); `d1-cabalista.md` (CM-02, CM-04, CM-05, perguntas ao Revisor judeu).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 3.1), só por `grep -n` e trechos: I5; RF-56 (texto de `frame_off`); RN-113; RN-127; RN-130; RN-138; RN-145; §7.2 (`prefs`, o que sincroniza); §8.6 inteiro (item 6, áudio por grupo do Dia; lista de ids sensíveis); §8.11 (por referência); §10.1 (J3, J4, J13, J14, faixa adulta, D-1 a D-5); §11 itens 1 a 34.
> - **Não disponíveis:** o código (`apps/`, `packages/`, `tests/`), `content/days/`, `content/subjects.yaml`, `content/templates/`. O que depende deles leva **[V código]**.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H], [V], [F], [D2]. Classificação: **bloqueante** (impede a etapa indicada), **importante** (muda regra ou teste), **menor** (texto, forma).

---

## 0. Veredito em uma página

1. **A errata foi aplicada de verdade.** BM-1 a BM-4 estão resolvidos no texto, do jeito que propus ou melhor:
   - a tabela única de `frame_off`;
   - a Abertura como bloco de RN-59, com a lista sensível;
   - o bloco `world` separado do construtor;
   - o toque na Região, com o viajante só em memória.

   Dos dezesseis importantes, catorze estão fechados. IM-3 ficou com uma condição que a web não sabe cumprir (detectar leitor de tela, MM-21). IM-16 foi resolvido pela opção mais barata. Os menores conferem.
2. **As decisões do fundador entraram, com duas incoerências.**
   - **DF-2:** o fundador pediu "assinatura dos Revisores judeu **e** evangélico". A 3.2.1 exige só `jewish` nos ditos e Aberturas `judaica`, e só o EVG nas figuras do Novo Testamento (IM-17).
   - **Hierarquia (n §0 item 1):** código que contraria regra anterior espera a assinatura. A lista de E-68 cita só DF-2 e DF-7, mas DF-1 também reescreve o I5 da 3.1 (IM-18).

   DF-3 (PC-01), DF-4, DF-5, DF-6 e DF-8 estão consistentes.
3. **Um bloqueante novo, barato (BM-5).** Os Encontros contradizem a 3.1 §11 item 21: "Brincar, **Explorar** [...] fora dos Dias, **até o teste da moldura**". A 3.2.1 não mexe nesse item. Mesmo assim, põe os Encontros de filósofo no braço "jogo" do `fase0`, e o `fase0` **é** o teste da moldura. Isso também acrescenta conteúdo (ditos e "Para levar") a um só braço. Proposta: nenhum Encontro no `fase0`, nos dois braços, pela mesma lógica que já tirou os de fé. Mudar o item 21 fica para depois de P9.
4. **Onze importantes novos.** Os mais sérios são três testes de Nível 0 que quebram no primeiro dia:
   - **IM-19:** o teste "sem dígito" de I5 contra a fala de chegada do próprio exemplo de RN-165 ("7 reais") e contra as referências dos Encontros ("Tiago 1:19") na camada do planeta.
   - **IM-20:** o "nenhuma requisição" de I49 contra o download do grupo de áudio do Dia no primeiro "Ouvir" (3.1 §8.6 item 6). Hoje RN-171 diz as duas coisas.
   - **IM-21:** o "IndexedDB idêntico" de I49, I60 e RF-61 CA2 contra `prefs.guides_seen`, que RF-46 CA5 grava na primeira aparição de um Guia.

   Também importantes: CM-04 × "o Mapa abre com o viajante na casa" (IM-22) e a geometria da fala automática perto dos marcos (IM-23). E, nas faixas:
   - flags antes de J13 (IM-24);
   - marco datado da faixa C (IM-25);
   - medição no aparelho mais fraco (IM-26);
   - um pré-registro que aguente 5 a 8 adultos em quatro células (IM-27).
5. **O que é novo é quase todo testável.** RF-64, RF-66, RF-68, I60, I61, RN-163, RN-167 a RN-173 e RN-175 a RN-176 têm critério e teste nomeados. As faixas paralelas são boa engenharia de risco: flag, pasta própria, reversão, corte e prioridade da faixa C. O ponto fraco delas é processo sem data (IM-25).
6. **Veredito: aprovada para implementar a faixa C, P3 e P4, com a errata de §8 aplicada por n no PR de J0.** P1 e P2 podem ser **desenvolvidas** atrás de flag. **P2 não entra em artefato nenhum** antes de BM-5. Não peço Revisão 3.3: confiro o PR de J0 (E-58).
7. **Etapas.**
   - **Já:** J0, J7, J11 (sem a parte de DF-2 que espera E-68), J11b, J11c, J14 documentos, E17. J7b só em desenvolvimento.
   - **Depois de J3, E-49 e E-58:** J6 base. A parte de I5, I58 e RF-62 entra no artefato depois de E-68.
   - **Depois de J6 base:** J6c e J12a, atrás de flag.
   - Continuam esperando: J8 e J13 (FJ-01), RF-63 e as figuras de fé (I59 item 9), PC-01.

---

## 1. Meu entendimento (o que muda no que vou construir)

Sobre o entendimento da primeira verificação (§1), a 3.2.1 acrescenta:

- **Mapa em camadas.**
  - A base plana e a lista de J6 são o Mapa.
  - A camada do planeta (J12a) é Moldura atrás de `PLANET_LAYER`. Ela desliga com "Mapa simples", Modo calmo, `prefers-reduced-motion` e `frame_off`. Não tem estado gravado nem conteúdo exclusivo (I61).
  - O cenário é determinístico, igual para todos e não cresce.
- **Jornada A.** Destino escrito na Região. Fases com nome de lugar. "Faltam N paradas", que é o único dígito dentro da Região (`data-remaining`), com pedrinhas para 6 a 9 anos. Sem pontos.
- **Encontros (J7b).**
  - **Figuras:** filósofos (Pitágoras, Sócrates) e figuras de fé atrás de I59 item 9.
  - **Fala:** abre sozinha ao parar perto, só o texto e sem áudio automático.
  - **Gravação:** "Levar comigo" grava `kept_sayings`, só no aparelho, e é a única escrita.
  - **Pack:** `encounters` vai no download geral; quem vê o quê é filtrado no aparelho.
- **Voz da fonte.** Retrato estático de autor bíblico ou sábio judeu, que diz só o texto recontado ou a tradução assinada, num quadro sóbrio, com Veto por figura.
- **Lição dinâmica (J11b e J6c).** `input_mode` = `number_line` ou `money`, com "Conferir", nunca em slot de medida.
- **Construtor (J11c).** `pnpm content:new-path`, que gera só `draft`.
- **Flags de build.** `FAITH_OPENINGS`, `PLANET_LAYER`, `ENCOUNTERS` e `ENCOUNTERS_FAITH`. O código das faixas P fica em pasta própria, e o build com a flag `off` não inclui o chunk.
- **Servidor:** nada. **Aparelho:** store `kept_sayings` e três campos novos em `prefs` (só no aparelho; a 3.1 §7.2 garante que campos novos de `prefs` nunca sincronizam).
- **Cabalá:** nada (PC-01).

---

## 2. Errata da primeira verificação: conferência

### 2.1 Bloqueantes

| # | Estado | Conferência |
|---|---|---|
| **BM-1** | **Resolvido** | RF-61 itens 1 a 4. O toque leva o viajante, e "Entrar" ou "Continuar" trocam a Trilha ativa. "Continuar" fora da Trilha ativa usa `suggestNextDay` hipotético sem gravar. O viajante fica em memória da tela. CA1 a CA3 testáveis. Resíduos menores: MM-17 (três toques na camada) e MM-18 (`suggestNextDay` puro **[V código]**) |
| **BM-2** | **Resolvido** | A tabela única de RF-56 cobre a Aba Mapa, a chegada, as falas do Dia, a Abertura, a tela de volta, o destino, "faltam N", a camada e o `input_mode`. RN-159 sem a frase do áudio. Resíduo menor: a tabela "reescrita" perdeu três linhas da 3.1 (MM-16) |
| **BM-3** | **Resolvido** | `OpeningBlock` com `id`, `review_domains` e `block_hash`; `reviews` sai. A mínima só com `plain_language` válida. O id entra na lista sensível. Há fixtures de EVG ausente e de hash antigo. Resíduos: IM-17 (domínios de `judaica`) e MM-19 (herança de aprovação na migração) |
| **BM-4** | **Resolvido** | RN-165: `kind`, `destination` e `arrival` no schema já; `landmark` e `opening_ref` recusados; o construtor é outra coisa (RF-66). Manifesto coerente (§8.1). Resíduo menor: "E-41 bloqueia J11" × "J11 já" (MM-20) |

### 2.2 Importantes

| # | Estado | Observação |
|---|---|---|
| IM-1 | Resolvido, com E-64 **[V código]** | MM-19 |
| IM-2 | Resolvido (RN-173) | Mas o teste "IndexedDB idêntico" colide com `guides_seen` (IM-21) |
| IM-3 | **Parcial** (RN-174) | As condições estão certas. "Leitor de tela detectado" não é implementável na web (MM-21). Um booleano só não guarda dois padrões (MM-22) |
| IM-4 | Resolvido | `FAITH_OPENINGS` no build, molde de RN-105; frase sobre F-05 |
| IM-5 | Resolvido | Vale também no `family` |
| IM-6 | Resolvido (I53) | Numeração do passo: I53 cita "3(c)", RN-151 tem "3(b)" (MM-23) |
| IM-7 | Resolvido | Contenção com fixtures; Abraão mantém Rm 12:1-2; Contexto autossuficiente |
| IM-8 | Resolvido | CA10 e CA13 |
| IM-9 | Resolvido no princípio (RN-171) | O texto contradiz §8.6 item 6 (IM-20) |
| IM-10 | Resolvido | Teste de renderização; o import fica só na regra 15 |
| IM-11 | Resolvido (RN-172) | Fixtures aceitas por falso positivo |
| IM-12 | Resolvido (RN-149) | "A menos de dois Dias" é testável |
| IM-13 | Resolvido | `audio?`; o build do `fase0` falha sem ele |
| IM-14 | Resolvido | RF-54 CA5, RF-60 |
| IM-15 | Resolvido (I58) | Propriedade "mesmo catálogo" |
| IM-16 | Resolvido (opção 2) | `context_range`; `context_note` fora do DOM (CA10) |

### 2.3 Menores

MM-1 a MM-15 conferidos no texto. MM-8 virou RN-176 e MM-13 virou o "Conferir" de RF-64, que é o lugar certo.

---

## 3. Decisões do fundador: consistência da incorporação

| DF | Consistente? | Nota |
|---|---|---|
| DF-1 (jornada A) | **Sim**, com IM-18 e IM-19 | I5 reescrito contraria o I5 da 3.1 (Nível 0), que é regra anterior: espera E-68 pela própria regra de n §0. O teste "sem dígito" ficou largo demais (IM-19) |
| DF-2 (sábios, forma estreita) | **Em parte** (IM-17, IM-18) | As travas de forma estão bem escritas (I54, I59 itens 1 a 8, Veto por figura). Os **domínios** não seguem "assinatura dos Revisores judeu e evangélico". RN-152 (aceita `judaica` em `draft`) e o schema de I59 mudam regra anterior (3.1 §11 item 7) e estão em J11 "já" |
| DF-3 (Cabalá adulto, depois) | **Sim** | PC-01 sem efeito no código; nunca para menor; o Revisor judeu pode fechá-la. A pré-condição 3 ("um ciclo sem incidente") não tem definição (MM-26) |
| DF-4 (camadas) | **Sim**, com IM-22, IM-23 e IM-26 | A base primeiro e o planeta desligável e medido, como pedido. "Em pelo menos um dos três aparelhos" não é "medido em Android fraco" (IM-26) |
| DF-5 (pílula) | **Sim** | RN-162, contraste de componente, teste sobre a camada |
| DF-6 (roupa depois de P9) | **Sim** | §11 item 2 intacto |
| DF-7 (tudo junto) | **Sim no desenvolvimento; não no `fase0`** (BM-5) | As faixas paralelas traduzem bem "tudo junto" sem mover D-5 e D-2. Mas "tudo junto" é sobre construir, não sobre o que entra no teste da moldura, e a 3.1 §11 item 21 continua valendo |
| DF-8 (dois grupos) | **Sim**, com IM-27 | `FAITH_OPENINGS=on` nos dois grupos; comparação em J14 e E-67. O desenho estatístico não cabe em 5 a 8 adultos sem regra escrita (IM-27) |

---

## 4. Problemas novos

### 4.1 Bloqueante

**BM-5 · Encontros × 3.1 §11 item 21 ("Explorar fora dos Dias, até o teste da moldura"); e Encontros num só braço do teste** (bloqueia: a coluna "Entra no `fase0`" de P2, o pré-registro de J14 e o merge de J7b em qualquer artefato)
- **Onde:** 3.1 §11 item 21; 3.2.1 RF-67 CA5 ("Encontros de filósofo só no braço 'jogo'"); RN-166 regra 7; §10.1 (linha P2); §11 da 3.2.1 (não muda o item 21). Glossário da 3.1, verbete Moldura: "o conteúdo (Itens, Microlição, falas) é o mesmo com e sem Moldura".
- **Problema:**
  - **Contradição de escopo.** Andar pelo planeta e parar perto de figuras para ouvir ditos é "Explorar fora dos Dias". A 3.1 adia isso para depois do teste da moldura, e o `fase0` é o teste da moldura. A 3.2.1 não revoga o item 21, e DF-7 não fala dele.
  - **Conflito de método.** O dito de filósofo e o "Para levar" são conteúdo: uma frase da obra e uma ação fora da tela, perto da Missão e do Convite. Entrando só no braço "jogo", o braço passa a ter mais conteúdo, e não só mais Moldura. A 3.2.1 já usou esse argumento para tirar os Encontros de fé do `fase0` (RF-67 CA5). O mesmo argumento vale para os de filósofo.
- **Proposta (texto, barata):**
  - **RF-67 CA5:** `ENCOUNTERS=off` no `fase0`, **nos dois braços**, e no `family` até P9.
  - **§11 item 21:** fica como está, com a nota "Encontros (RF-67): desenvolvidos atrás de flag (P2); entram em artefato só depois de P9 e da assinatura de E-68".
  - **Tabela de §10.1, linha P2:** "Entra no `fase0` se" passa a "Não entra (§11 item 21)".
  - **H-L3:** fica para depois de P9.
  - **Teste em J13:** o bundle do `fase0` não contém o chunk `screens/encounter/**` (regra 19).
- **Etapa:** J0 (texto); J7b (merge); J13; J14.

### 4.2 Importantes

**IM-17 · Domínios de assinatura de `judaica` e das figuras do NT × DF-2 ("assinatura dos Revisores judeu e evangélico")** (J11, J7b) **[F]**
- **Onde:** DF-2; RN-148 (`judaica`: `{jewish, plain_language}`); RN-167 (o mesmo); I59 item 9(a) (NT sem `jewish`), item 9(c) (sábios sem EVG).
- **Problema:** a 3.2.1 lê DF-2 como "cada tradição assina a sua". O texto do fundador diz os dois Revisores. As duas leituras dão schemas diferentes, com fixtures diferentes. Pela leitura de n, um sábio judeu vai ao pack sem o EVG ter visto a moldura cristã em volta, que é o que I29 e RN-152 protegem do lado cristão.
- **Proposta:**
  - **`judaica` (Abertura e dito):** `{jewish, biblical_evangelical, plain_language}`. O Veto `jewish` continua soberano: o EVG pode barrar a publicação, nunca aprovar contra o Veto.
  - **Figuras do NT:** ficam com o EVG e sem `jewish` por dito.
  - **Condição única de ativação da Voz da fonte:** os **dois** Revisores nomeados (F-10 completo).
  - **[F]:** o fundador confirma a leitura ao assinar E-68.
  - **Fixtures em J11 e J7b:** `judaica` só com `jewish` fica fora do pack.
- **Etapa:** J0; J11; J7b.

**IM-18 · E-68 cobre menos do que n §0 item 1 exige** (J6, J11)
- **Onde:** n §0 item 1 ("o código que contraria uma regra anterior só entra depois da assinatura"); §13 E-68 ("bloqueia: DF-2, DF-7"); §10.3 (J11 "já" com RN-152; J6 base com I5 e I58).
- **Problema:** DF-1 reescreve o I5 da 3.1, que é Nível 0 ("nenhum número no Mapa"). DF-2 muda RN-152 e §11 item 7. As duas coisas estão em etapas "já" ou "depois de J3", sem a condição de E-68. Ou n §0 item 1 é regra, ou não é.
- **Proposta:** listar em E-68 o que espera a assinatura **para merge**: I5, I58, RF-62, RN-175 (DF-1); RN-152 em `draft`, `voice: source_voice`, `kind: biblia | judaica` (DF-2); J7b e J12a em qualquer artefato (DF-7). O desenvolvimento segue. É uma assinatura só, e o custo está no calendário do fundador, não no código.
- **Etapa:** J0.

**IM-19 · O teste "sem dígito" de I5 quebra com texto legítimo** (J6, J12a, J7b)
- **Onde:** I5 da 3.2.1 ("dentro da Região, o único dígito permitido está em `data-remaining`"; "sem dígito [...] na camada do planeta") × RN-165, cujo exemplo de `arrival` diz "se meio quilo custa **7** reais?", × RN-169 item 6 e RF-67 (referência do dito: "Apologia **38a**", "Tiago **1:19**", na camada do planeta) × nomes de Parada que tragam valor ("Troco de 20") **[V conteúdo]**.
- **Problema:** é Nível 0 e falha com o conteúdo do próprio exemplo. O que I5 protege é **contagem de progresso**, não algarismo em fala ou referência.
- **Proposta:**
  - **Regra:** I5 vale para a "pele" do Mapa: rótulos de casa, Região, Parada, marco, marcas de estado, cenário e barra. Os nós de conteúdo ficam isentos e marcados `data-content-text`: balão de chegada, quadro e balão de Encontro, referência, destino escrito.
  - **Lint:** os nós de conteúdo não podem conter contagem de progresso ("X de Y", "%", "faltam", "dias", "seguidos"). Esse lint já existe em parte em RN-121 e §2.4.
  - **Testes:** a mesma fixture do exemplo de RN-165 passa; um balão com "3 de 7" falha.
- **Etapa:** J0; J6; J7; J12a.

**IM-20 · RN-171 "nunca pedido por toque" × 3.1 §8.6 item 6 (grupo do Dia baixado no primeiro "Ouvir"); o E2E de I49 falha** (J6)
- **Onde:** RN-171 (a) "no grupo de áudio do Dia (Abertura e substituta) [...] nunca é pedido por toque nem ao abrir uma tela"; 3.1 §8.6 item 6 ("baixado [...] no primeiro toque em 'Ouvir' em qualquer tela do Dia, ou antes, se [...] 'Ouvir e ler'"); I49 da 3.2 (E2E "abrir, ouvir, sair": nenhuma requisição); RN-174 (a Abertura de fé não toca sozinha, então o primeiro "Ouvir" do Dia é, muitas vezes, o da Abertura).
- **Problema:** com economia de dados ligada ou "Só ler", tocar "Ouvir" na Abertura é o primeiro toque do Dia e dispara o pedido do grupo. O E2E de I49 falha, e RN-171 contradiz a regra que cita. O pedido do grupo revela só o Dia, nunca o bloco. É o limite que a 3.1 aceitou (§8.6 item 4), não é vazamento novo.
- **Proposta:**
  - **Texto de I49 e RN-171:** "a Abertura não causa requisição **própria**; o grupo de áudio do Dia pode ser baixado no primeiro 'Ouvir' de qualquer tela, igual venha de onde vier (§8.6 item 6)".
  - **Teste de propriedade:** o conjunto de URLs pedidas depois de "Ouvir" na Abertura é idêntico ao pedido depois de "Ouvir" na Microlição.
  - **Teste de I49:** sem "Ouvir", nenhuma requisição.
- **Etapa:** J0; J6.

**IM-21 · `prefs.guides_seen` quebra três testes de "nada gravado"** (J6, J7, J7b)
- **Onde:** RF-46 CA5 (grava `guides_seen` na primeira aparição do Guia, "numa Lição, na fala de chegada ou num Encontro de filósofo") × I49 ("nenhum registro local" ao abrir a Abertura; uma Abertura com `voice: guide` pode ser a primeira aparição) × I60 ("IndexedDB idêntico salvo `kept_sayings`") × RF-61 CA2 (andar não muda o IndexedDB; a chegada numa Região pode ser a primeira aparição).
- **Problema:** os três testes falham na primeira execução com Perfil novo.
- **Proposta:**
  - **Isenção nomeada:** I49, I60 e RF-61 CA2 isentam `prefs.guides_seen`, que é estado de interface, não fato, e nunca é lido por `projectTree`, `projectMap`, `recommendPaths` ou `suggestNextDay`.
  - **Teste de propriedade:** as projeções são iguais com e sem `guides_seen`.
  - **Alternativa:** "Quem é este guia?" nunca aparece na Abertura, só na Lição, na chegada e no Encontro. Prefiro a isenção, que é mais simples.
- **Etapa:** J0; J6; J7; J7b.

**IM-22 · CM-04 × "o Mapa abre com o viajante na casa" na camada do planeta** (J12a)
- **Onde:** RN-164 ("a casa fica num ponto da superfície que **não é o topo fixo sob o viajante** (CM-04)") × RF-42 CA14 e RN-158 ("ao abrir o Mapa, o viajante está na casa") × RF-65 (viajante fixo, mundo gira; protótipo `Planeta`).
- **Problema:** se o viajante abre na casa e fica fixo no topo, a casa está no topo fixo ao abrir. As duas regras não cabem juntas, e o teste de J12a não tem como passar nas duas. O que d1 pediu em CM-04 é "nada **acima** da casa como coroa, fonte ou luz". Não é a posição da casa na tela.
- **Proposta:**
  - **RN-164:** passa a "nada desenhado acima da casa nem do viajante como coroa, fonte de luz ou ponto mais alto especial; nenhum marco é 'o mais alto' de forma fixa (o planeta gira)" (checklist de arte **[V `jewish`]**).
  - **CA14:** continua.
- **Etapa:** J0; J12a.

**IM-23 · A fala automática perto de marco e da casa disputa a tela com o cartão da Região** (J7b, J12a)
- **Onde:** RN-169 item 1 (abre a até 9° **[H]**, ao parar 500 ms); I59 item 4 (só figura **de fé** a ≥ 15° de marco); RF-65 CA1 (tocar num marco leva o viajante até ele); RN-164 ("Entrar").
- **Problema:** um filósofo a menos de 9° de um marco abre o balão sozinho quando a pessoa para no marco para "Entrar". São dois cartões, e a ordem não está definida. Também não há regra para a casa.
- **Proposta:**
  - **Distância:** toda figura (não só a de fé) fica a mais que o raio da fala automática, com folga, de cada marco e da casa (≥ 15° para todas **[H]**).
  - **Supressão:** com o viajante num marco ou na casa, nenhuma fala automática.
  - **Testes:** de layout em J12a; de componente em J7b.
- **Etapa:** J0; J7b; J12a.

**IM-24 · As flags das faixas P só existem em J13, que espera FJ-01** (J6c, J7b, J12a)
- **Onde:** §8.1 (flags "por artefato, §8.11"); §10.3 J13 ("Flags por artefato; `FAITH_OPENINGS`. Depois de J8"); RN-166 regras 2 e 5; regra 19 ("teste de bundle em J4", etapa já feita); RN-151 (J11 "já" testa `FAITH_OPENINGS=off`).
- **Problema:** pela ordem escrita, o código de P2, P3 e P1 é mesclado antes de existir a flag que o isola. Isso fere a regra 2 e a regra 5 (nada de faixa P no `family`). O teste de build de RN-151 em J11 também precisa da variável antes de J13.
- **Proposta:**
  - **Agora:** as quatro variáveis, com padrão `off` (salvo `FAITH_OPENINGS`, conforme RN-151), e o teste de bundle da regra 19 entram no **primeiro PR de cada faixa** e no CI de J4.
  - **J13:** só fixa os valores por artefato.
  - **Testes:** RN-151 em J11 roda com build de fixture.
- **Etapa:** J0; primeiro PR de J6c, J7b, J12a; J11.

**IM-25 · As regras das faixas que dependem de "atraso" não têm data** (J14, leitor de fora)
- **Onde:** RN-166 regra 6 (D-g2: "se J6 base atrasar em relação ao plano"); regra 4 (alerta "no corte"); §14 item 5 (o corte pode mover "para antes, nunca para depois do que permite a fase 0 antes de 06/03/2027"); 3.1 §10.1 (o plano J não tem datas por etapa).
- **Problema:** o leitor de fora não tem como verificar "atrasou" sem uma data. O corte de 25/01/2027 é absoluto, mas a data da fase 0 não existe enquanto não houver parceiro. Se a fase 0 for marcada para 01/02, o corte deixa uma semana entre "congelar" e "rodar".
- **Proposta:**
  - **Marco datado da faixa C:** J6 base no ar no artefato de preview até 05/01/2027 **[H]**. D-g2 dispara se não estiver.
  - **Corte:** o menor entre 25/01/2027 e a data marcada da fase 0 menos três semanas **[H]**.
  - **Registro:** as duas datas no pré-registro (J14), verificadas pelo leitor de fora.
- **Etapa:** J0; J14.

**IM-26 · A medição da camada passa no aparelho mais forte** (E17, J12a)
- **Onde:** RF-65 CA5 ("em **pelo menos um** dos três aparelhos de entrada"); DF-4 ("medido em Android fraco").
- **Problema:** com três aparelhos, "pelo menos um" aprova pelo melhor deles. O fundador pediu o fraco.
- **Proposta:**
  - **Critério:** INP ≤ 200 ms e ≥ 90% dos quadros < 33 ms **no mais fraco dos três** (o de menor nota no relatório de E17).
  - **Falha:** se falhar, `PLANET_LAYER=off` no `fase0`, como já está escrito.
- **Etapa:** J0; E17; J12a.

**IM-27 · O pré-registro não aguenta o desenho: 5 a 8 adultos, dois grupos, dois braços, e um gatilho que desliga a camada no meio** (J14)
- **Onde:** 3.1 §10.1 (fase 0: 5 a 8 adultos, braços "jornada sóbria" × "jogo"; `frame_off` por Perfil); DF-8 (um grupo de cada parceiro); RF-65 CA5 ("Gatilho P-g5 [...] também desliga"); J14 da 3.2.1.
- **Problema:**
  - **Células:** dois grupos vezes dois braços dão quatro células de 1 a 2 pessoas. Sem regra de alocação, um grupo pode ficar todo num braço, e a comparação entre grupos e a do teste da moldura se confundem.
  - **Gatilho:** se P-g5 desliga a camada durante a fase 0, o braço "jogo" muda no meio, e o pré-registro não diz como se lê isso.
- **Proposta (J14, documento, sem código):**
  - **Alocação:** de braço **dentro** de cada grupo, equilibrada (metade e metade, por sorteio registrado antes).
  - **Leitura:** as duas comparações são declaradas **qualitativas**, sem inferência entre grupos.
  - **P-g5:** se disparar, a camada sai para todos do braço "jogo" a partir daquele dia. A data fica registrada, e os relatos antes e depois são lidos separados.
- **Etapa:** J14.

### 4.3 Menores

- **MM-16** · A tabela de RF-56 "substitui" o texto, mas perdeu três linhas da 3.1: o Guardião abre como Parada comum, sem moldura; o Tesouro, sem anúncio; a Descoberta, sem revelação animada. Repor as três linhas, para que o pré-registro tenha a lista inteira.
- **MM-17** · RF-61 CA1 ("no máximo dois toques da casa ao Dia") vale na base. Na camada são três (marco, "Entrar", "Continuar"). Dizer isso, ou fazer o toque no marco abrir a Região direto.
- **MM-18** · "`suggestNextDay` como se aquela Trilha fosse a ativa" pede que a função receba a Trilha como parâmetro, sem ler `prefs` **[V código]**. Teste de propriedade: o resultado é igual ao da Trilha ativa quando as duas coincidem.
- **MM-19** · Migração (RN-148): "o bloco gerado herda a aprovação `plain_language` se o hash do texto for o mesmo" atravessa ids de bloco. Dizer qual id a aprovação antiga tem e como o check `review-approvals` aceita a correspondência. Ou o bloco gerado reaproveita o id antigo.
- **MM-20** · "E-41 bloqueia J11" (RN-161, §2) × "J11 já" (§10.3). Dizer que E-41 bloqueia o **merge do destino de Renovar a Mente para publicação**, e que `destination` só é obrigatório em Trilha publicada.
- **MM-21** · RN-174: a web não expõe se há leitor de tela ativo. Tirar a condição **[V]**. A alternativa testável é "Tocar ao abrir" como escolha explícita na entrada, só para quem escolheu "Ouvir e ler".
- **MM-22** · `prefs.opening_audio_autoplay` (§8.1) é um campo e RN-174 tem dois padrões (sem fé ligado, de fé desligado). Usar `{ plain: boolean, faith: boolean }`. O campo continua só no aparelho; a 3.1 §7.2 garante que campos novos de `prefs` nunca sincronizam.
- **MM-23** · I53 diz "RN-151 ganha o passo 3(c)"; em RN-151 o caso é o 3(b).
- **MM-24 · Lista sensível e observabilidade.**
  - **Lista:** o gerador da lista de §8.6 precisa ler também `encounters`: ids dos ditos de fé e ids das figuras de fé.
  - **Breadcrumbs:** nenhum atributo DOM das telas `encounter/faith*` e `opening-source*` carrega o id da figura num seletor que o Sentry registre em breadcrumb **[V código]**.
  - **Teste:** no E2E de I60.
- **MM-25 · Encontros sem os arquivos do download geral.**
  - **Sem `encounters`:** com economia de dados ou antes da primeira Lição (RN-113), não há o arquivo. A camada mostra zero figuras, sem silhueta nem lugar vazio (I60, I41).
  - **Pack com `ENCOUNTERS_FAITH=off`:** nenhum dito de fé vai ao pack, no molde de `FAITH_OPENINGS`.
- **MM-26** · PC-01 pré-condição 3 ("um ciclo sem incidente"): definir o ciclo (por exemplo, o teste familiar inteiro) e o incidente (qualquer registro do Revisor judeu ou de d1).
- **MM-27** · Glossário 4.2: a "figura" é Moldura no Encontro e conteúdo na Voz da fonte da Abertura (RF-56: "Iguais"). Dizer explicitamente que o retrato na Abertura é conteúdo e aparece nos dois braços.
- **MM-28** · RN-170: as cores do cenário são geradas por código. Teste unitário de Nível 0 (nenhuma cor com matiz de 0° a 40° e saturação > 40%), não só checklist.
- **MM-29** · RN-166 regra 2 ("revertido no mesmo dia"): o CI já resolve. A suíte da faixa C é check obrigatório em todo PR de faixa P, que então não mescla se quebrar.
- **MM-30** · `FallbackBlock` "mesmo formato, sem fé": o schema recusa `voice: source_voice`, `figure` e `tradition ∈ {biblia, judaica}` no `fallback`. Precisa de fixture.

---

## 5. O que é novo: testabilidade e contradição

| Item | Testável? | Contradição? |
|---|---|---|
| **RF-64** Lição dinâmica | Sim. "Conferir" define a primeira resposta; propriedade "igual ao `keypad`"; nenhuma escrita antes | Não. CA2 protege o pré-teste |
| **RF-65** Camada do planeta | Sim (renders ≤ 2 por giro, `elementFromPoint`, medição) | IM-22 (CM-04); IM-26 (aparelho); IM-19 (dígitos) |
| **RF-66** Construtor | Sim (gera `draft`, falha como `published`) | Não. Cor coerente com RN-138 |
| **RF-67** Encontros | Sim | **BM-5** (§11 item 21; um braço); IM-17 (domínios); IM-23 (geometria) |
| **RF-68** Frases guardadas | Sim (rede, propriedade, apagar Perfil, sem número) | Não. MM-24 (lista sensível) |
| **RN-163** | Sim, com `meta.yaml` **[V código]** | Não |
| **RN-164** | Sim | IM-22 |
| **RN-165** | Sim | O exemplo fere I5 (IM-19) |
| **RN-166** faixas | Em parte: flag, pasta e bundle sim; "atraso" e "corte" sem data relativa | IM-24, IM-25, BM-5 |
| **RN-167, RN-168** | Sim (fixtures por campo, lint, domínio) | IM-17 |
| **RN-169** fala automática | Sim (relógio falso, um balão por vez, sem áudio) | IM-23; IM-21 (`guides_seen`) |
| **RN-170** cenário | Sim (DOM igual com 0 e N fatos) | MM-28 |
| **RN-171** | Sim | **IM-20** (§8.6 item 6) |
| **RN-172, RN-173** | Sim | IM-21 no snapshot de RN-173 se a Abertura tiver Guia |
| **RN-174** | Em parte | MM-21, MM-22 |
| **RN-175, RN-176** | Sim | Não |
| **I60** | Sim | IM-21 |
| **I61** | Sim (equivalência base × camada; DOM do cenário) | Não |
| **Corte de 25/01/2027** | Só como processo (leitor de fora) | IM-25 (absoluto × fase 0 sem data); nenhuma contradição com D-5 nem D-2: as regras 4 e 5 os preservam |

---

## 6. A voz do D2

- **Bem tratadas:** golpe (RN-149, D2-A9); Rm 12:1 antes de 12:2 com Contexto autossuficiente; áudio de fé desligado por padrão (RN-174, E-63); figura bíblica fora do jogo (I54, §11 item 26); menor (I53); fé fora do `fase0` (RF-67 CA5). Todas têm fixture ou teste.
- **A tensão registrada por n** (§15: a Escritura na rua do planeta, contra D2-M5 a M8) diminui muito com BM-5. Sem Encontros em artefato até P9, d2 responde E-62 com o teste da moldura já lido, e não sobre código já em uso.
- **Falta perguntar a d2 (com E-62):**
  - se a leitura de IM-17 (EVG também nos ditos `judaica`) é a que ele quer, ou se ele prefere não assinar texto judaico;
  - se a fala automática de um Encontro de fé, que abre sem pedido, é "fé sem pedido", como o áudio de RN-174.

  Por coerência com RN-174, recomendo que o **Encontro de fé nunca abra sozinho**: o quadro só abre por toque na figura **[D2]**. É barato, é RN-169 item 1 com uma condição a mais, e eu o incorporaria já.

---

## 7. O que está bom e não deve mudar

- **A errata de o aplicada com rastreabilidade.** As tabelas §3 e §16 deixam conferir item a item.
- **A Abertura como bloco de RN-59.** Reaproveita o mecanismo de assinatura que já existe, em vez de inventar `reviews`.
- **A tabela de `frame_off`.** Um teste de DOM por linha, a mesma no pré-registro.
- **I60 e I61:** "Encontro é porta, não isca" e "camada sem conteúdo exclusivo". São os dois invariantes que mantêm o pedido 13 do lado certo de I46. O teste "DOM do cenário igual com 0 e N fatos" é o certo.
- **A rotação de ditos só em memória**, que recomeça ao recarregar. Mata o "volte amanhã" sem precisar de regra extra.
- **Os Encontros de fé fora do `fase0`, com o argumento do braço.** É o mesmo argumento que estendo em BM-5.
- **`kept_sayings` isolada:** regra 18 de fronteira; nunca lida pelas projeções.
- **As faixas paralelas como engenharia de risco:** flag, pasta própria, teste de bundle, reversão e prioridade de pessoas na fila dos Revisores. "Tudo junto" sem mover D-5 nem D-2.
- **PC-01 com o Veto como saída e nada no código.** É a forma mais segura de honrar DF-3.
- **I54 com Veto por figura e a forma de t como saída.** Protege a objeção de t sem desobedecer DF-2.
- **RN-176** (fonte da própria origem), **RN-173** (quando nasce "em andamento") e **RF-64 CA2** (o pré-teste em `keypad`).
- **O servidor intocado e `PACK_FORMAT` 2.**

---

## 8. Veredito, etapas e faixas

**Veredito: a Revisão 3.2.1 está aprovada para implementar a faixa C, P3 e P4, com a errata abaixo aplicada por n no PR de J0.**
- **P1 e P2:** podem ser desenvolvidas já, atrás de flag (com IM-24).
- **P2:** não entra em artefato nenhum antes de BM-5 resolvido e de P9.
- **Sem Revisão 3.3:** os problemas são de texto e de teste. Confiro o PR de J0 contra esta errata (E-58).

| Quando | Etapa ou faixa | Condição |
|---|---|---|
| **Já** | **J0** | 3.2.1 + esta errata (BM-5, IM-17 a IM-27, MM-16 a MM-30). E-68 com a lista de IM-18 |
| **Já** | **J7** (C) | RN-172; `world.arrival` com o lint de IM-19; RF-46 CA4; CA5 com a isenção de IM-21; regra 15 |
| **Já** | **J11** (C) | RN-148 com IM-17 e MM-19; RN-149; RN-150; RN-151 com build de fixture (IM-24); RN-154; I50; I53; RN-165; textos E-40. **RN-152 (`judaica` em `draft`) e o schema de `source_voice` mesclam depois de E-68.** Publicar Abertura de fé: depois de F-10 |
| **Já** | **J11b** (P3), **J11c** (P4) | Schema e comando; não vão ao bundle |
| **Já** | **J14** documentos, **E17** | Tabela de RF-56 com MM-16; IM-25, IM-26, IM-27; BM-5 (o que entra no braço "jogo") |
| **Já, só desenvolvimento** | **J7b** (P2) | Atrás de `ENCOUNTERS=off` (IM-24); filósofos primeiro; IM-21, IM-23, MM-24, MM-25. Merge em artefato: depois de P9 (BM-5) e E-68 |
| **Depois de J3 + E-49 + E-58** | **J6 base** (C) | Com IM-19, IM-20, IM-21, MM-16, MM-17. I5, I58, RF-62 e RN-175 no artefato depois de E-68 |
| **Depois de J6 base** | **J6c** (P3), **J12a** (P1) | Atrás de flag (IM-24); J12a com IM-22, IM-23, IM-26, MM-28; entra no `fase0` só se verde até o corte (IM-25) e com E-52 |
| **Depois de FJ-01** | **J8**, **J13** | Como na 3.2.1; J13 só fixa valores de flag |
| **Depois de F-10 + E-42 / E-59** | RF-63 e figuras de fé | Com IM-17 |
| **Nunca agora** | PC-01 | Seis condições |

**Caminho crítico:** continua de pessoas.
- Revisores evangélico e judeu (F-10).
- Os dois parceiros.
- CRP de infância.
- Revisores `mental_health` e `finance`.
- A assinatura de E-68, que agora segura merges.
- Um adulto do público real usando uma Lição antes de 06/03/2027.

---

## 9. Errata para n (incorporação em J0)

| # | Onde | O que muda |
|---|---|---|
| BM-5 | RF-67 CA5, RN-166 regra 7, §10.1 (P2), §11 item 21 | `ENCOUNTERS=off` no `fase0` (dois braços) e no `family` até P9; item 21 intacto, com nota; H-L3 depois de P9 |
| IM-17 | RN-148, RN-167, I59 item 9 | `judaica`: `{jewish, biblical_evangelical, plain_language}`, Veto `jewish` soberano; Voz da fonte só com F-10 completo; [F] na assinatura |
| IM-18 | §13 E-68, §10.3 | Lista do que espera a assinatura para merge (DF-1, DF-2, DF-7) |
| IM-19 | I5, RN-165, RF-67 | I5 vale para a pele do Mapa; nós `data-content-text` isentos; lint de contagem nos textos |
| IM-20 | I49, RN-171 | "Sem requisição própria"; propriedade de igualdade do grupo do Dia |
| IM-21 | I49, I60, RF-61 CA2, RF-46 CA5 | Isenção nomeada de `prefs.guides_seen`; propriedade das projeções |
| IM-22 | RN-164 | CM-04 como "nada acima da casa nem do viajante"; sai "não é o topo fixo" |
| IM-23 | RN-169, I59 item 4, RF-67 CA2 | Toda figura ≥ 15° de marco e casa **[H]**; sem fala automática no marco ou na casa |
| IM-24 | §8.1, regra 19, §10.3 (J13) | Flags e teste de bundle no primeiro PR de cada faixa; J13 só fixa valores |
| IM-25 | RN-166 regras 4 e 6, §14 item 5 | Marco datado de J6 base **[H]**; corte = mín(25/01/2027, fase 0 − 3 semanas) **[H]** |
| IM-26 | RF-65 CA5 | Medição no mais fraco dos três aparelhos |
| IM-27 | J14, E-67 | Alocação equilibrada de braço dentro de cada grupo; leitura qualitativa; regra de P-g5 durante o teste |
| §6 [D2] | RN-169 | Encontro de fé abre só por toque (recomendação; confirmar com d2 em E-62) |
| MM-16 a MM-30 | Indicados em cada item | Texto, forma e testes |
