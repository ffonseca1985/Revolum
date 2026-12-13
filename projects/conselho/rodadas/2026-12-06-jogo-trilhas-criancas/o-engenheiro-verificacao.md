# Parecer (o): Engenheiro de sistemas. Verificação da Revisão 3

> **Papel:** engenheiro de sistemas sênior que vai construir a partir de `n` (parecer o).
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`.
> **Pergunta respondida:** a Revisão 3 (`n-especificacao-revisao-3.md`) pode ser construída? Quais problemas bloqueiam, mudam regra ou teste, ou são de forma? Quais etapas J0–J14 começam já, e em que ordem?
> **Fontes lidas:**
> - `n-especificacao-revisao-3.md` inteira (§0 a §15).
> - `00-pergunta-e-decisoes.md` inteiro, **inclusive** a confirmação do XP ("congelar, não remover"), as respostas às FJ-03, FJ-22, FJ-02 e FJ-06 e a subseção final "FJ-21, FJ-23 e FJ-15/FJ-10", que chegou **depois** de a Revisão 3 ser escrita.
> - `m-guru-verificacao.md` §0, §3.3 a §3.7, §7 (AJ-24), §9.
> - `p-matematico.md` §2.2, §4.3 (para o ponto dos Templates).
> - Especificação vigente `projects/conselho/n-especificacao-implementacao.md` (Revisão 2.1): RNF-01, RN-03, §7.1 (`lesson_slot`, `answer`), §9.2 (Dia 1 e Dia 8), E6, E8.
> - Skill `.claude/skills/evolum-arte-e-movimento/SKILL.md` inteira, nas duas versões: a primeira (pixel art) e a atualizada durante esta verificação (pixel recusado pelo fundador; direção A futurista em avaliação).
> - Código em `implementacao/integracao` (até `b7d7deb`, E6): `packages/economy/src/domain/index.ts`, `packages/economy/package.json`, `packages/items/src/template.ts`, `packages/items/src/templates.property.test.ts`, `packages/content/src/infra/schema.ts`, `packages/db/migrations/0000_domain_tables.sql`, `.dependency-cruiser.cjs`, `content/templates/meta.yaml`, `content/templates/lock.json`, `content/paths/renovar-a-mente.yaml`, `content/topics.yaml`, `content/review-config.yaml`, `apps/web/lib/local/{meta-db,profile-db,idb,attempts}.ts`, `apps/web/lib/screens/**` (árvore e arquivos com XP), `apps/web/app/(learn)/day/[n]/page.tsx`, `docs/adr/`.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H], [V], [F], [D2]. Classificação: **bloqueante** (impede a etapa indicada), **importante** (muda regra ou teste), **menor** (texto, forma).

---

## 0. Veredito em uma página

1. **A Revisão 3 é construível e boa.** Cabe no que já existe: o servidor quase não muda, o trabalho está no aparelho e no conteúdo, e cada invariante novo tem teste e etapa. O desenho de proteção do menor (I35, I36, I37, I47) é o mais sólido que o conselho já produziu.
2. **Não encontrei bloqueante para J0 a J5.** Encontrei **3 bloqueantes de etapa**, todos baratos e resolvíveis por texto na rodada 6b do linguista:
   - **BJ-1 (J2):** a regra 10 de §9.1 ("nada de `apps/web` importa `rewards.ts`") colide com o código: `@evolum/economy/domain` reexporta `rewards.ts`, e a regra atual do `dependency-cruiser` só deixa `apps/web` importar esse índice. `tree.ts` e `map.ts` vão morar no mesmo índice.
   - **BJ-2 (J6):** as respostas do fundador a FJ-21, FJ-23 e FJ-15/FJ-10 chegaram depois da Revisão 3. A Revisão 3 ainda as trata como "abertas" e diverge delas em seis pontos (§4). O RF-42 (Mapa) precisa do texto novo antes de J6.
   - **BJ-3 (J11):** a regra de `audience` de Template (RN-128) não define a semântica ("contém a faixa" do Perfil, ou cobre todas as faixas da Trilha?). E `estimativa_faz_sentido` "N0 a N2 por parâmetro" não cabe no modelo de um `level` por versão nem na faixa de Dificuldade 1 (RN-136).
3. **O ponto que o linguista pediu (§3):** pôr o jovem de 13 anos em Raciocínio é coerente com FJ-02 e FJ-03. Tirar `amigos_do_dez` e `agrupar_dezenas` também está certo: eles foram pensados para 6 a 8 anos, e o mínimo agora é 8. **Tirar `numeros_figurados` não está certo.** O `audience` dele foi escrito antes de FJ-02, quando `child_6_9` incluía crianças de 6 e 7 anos. Sem as pedrinhas, Pitágoras fica sem o conteúdo que o justifica. Peço a p que reavalie esse `audience` (provável: incluir `child_6_9`, que agora vale de 8 a 9). Há também uma lacuna: para a sobrinha de 13 anos, "Isso está fácil" e "caminho seguinte" não levam a lugar nenhum.
4. **Etapas liberadas já:** J0, J1, J2 (com BJ-1 resolvido no próprio PR), J3, J4, J5, J14 (documentos) e a faixa adulta (E11, E12, E13, E18). **Depois da 6b:** J6, J7, J9 (adulto), J11 (Templates e escrita). **Depois de FJ-01 assinada:** J8, depois J10, J13, J9 (menor), J11 (regras de menor). **Depois de FJ-20:** J12.
5. **Veredito:** **aprovada para implementar, com ressalvas.** A Revisão 3 só pode ser incorporada ao documento principal depois da rodada 6b com os itens de §4.3 e §5.1. Nenhuma sessão com criança antes do portão J14, como a própria revisão diz.

---

## 1. Meu entendimento (o que vou construir)

**Um app só, dois tipos de Perfil.** O Perfil adulto é o produto da 2.1. O Perfil de menor existe só no aparelho, criado por um adulto com PIN, e só num build com `NEXT_PUBLIC_FAMILY_MODE=true`. O build de produção falha se essa flag for verdadeira. Nada do Perfil de menor gera requisição com dado dele: sem fila, sem evento, sem Sentry, sem contador de ajuda.

**XP congelado.** Tiro o XP de todas as telas e de todos os fluxos (`attempts.ts` deixa de chamar `applyReward`). O schema `economy`, as migrations e `rewards.ts` ficam no repositório, com testes verdes e sem leitor. E9 fica suspensa.

**Progresso = Árvore.** `tree.ts` (antecipado de E10) projeta Água, Raízes, Galhos e Folhas a partir dos fatos locais. `map.ts` (`projectMap`) projeta o Mapa a partir dos mesmos fatos: Paradas `new | in_progress | done`, uma `suggested`, Tesouro `kept`. Nada disso tem store. Não existe estado `locked`.

**Conteúdo multi-Trilha.** `content/paths/<code>.yaml` com `audience`, `difficulty`, `symbol`, `color`, `segments`. Os Dias vão para `content/days/<path>/NN.yaml`. Manifesto v2 único para todos. Chaves locais `"{path}:{n}"`, com migração do IndexedDB v1 → v2. As rotas continuam `/day/[n]`, com a Trilha ativa no estado e nunca na URL.

**Jogo sem perda e sem acaso.** Guardião no último Dia de um Trecho, com moldura de história e dica em três degraus, que pode ser pulado. O Tesouro é anunciado e entregue por conclusão, mesmo só com "Não sei". A Descoberta é fixa. O Caderno de descobertas não mostra lacuna. O modo `replay` não grava nada. `frame_off` existe para o teste da moldura.

**Conhecer sem revelar.** A Mochila usa listas fechadas e fica só no aparelho. A Prova de porta tem até 3 Itens, não grava resposta e só sugere.

**Teste familiar:** duas portas. Renovar a Mente (adulto, Guardião "A promoção que engana" no Dia 8). Raciocínio com Pitágoras (8 a 17 anos, Guardião-enigma). Ajuda por faixa numa tela única. Governança em degraus A, A′, B, C.

Entendo também o que **não** construo agora: E7, E8, E9, o resto de E10, E14, E15, E16, E19; música; Brincar/Explorar; Template composto; painel remoto do Responsável.

---

## 2. Problemas

### 2.1 Bloqueantes

**BJ-1 · XP congelado × fronteira de pacote** (bloqueia J2)
- **Onde:** §9.1 regra 10, RN-135 item 1, J2, RNF-12; código: `packages/economy/src/domain/index.ts`, `.dependency-cruiser.cjs` (regra `device-uses-pure-learning-and-economy`), `apps/web/lib/local/profile-db.ts`.
- **Problema:**
  - O índice `@evolum/economy/domain` reexporta `applyReward`, `REWARD_RULES`, `DAILY_XP_CAP`, `EMPTY_LEDGER` e `XpLedger`.
  - A regra atual só deixa `apps/web` importar `packages/economy/src/domain/index.ts`.
  - Se `tree.ts` e `map.ts` forem reexportados pelo mesmo índice, como RN-114 sugere, todo import de `projectMap` puxa `rewards.ts` junto.
  - Resultado: ou a regra 10 nunca dispara (dependência só direta), ou dispara sempre (`reachable`).
  - Além disso, `profile-db.ts` importa `XpLedger` e `EMPTY_LEDGER` para o campo de XP do `progress_cache`, e RN-135 item 6 manda esse campo ficar.
- **Proposta (uma frase na 6b):**
  - O índice de `@evolum/economy/domain` exporta só `tree` e `map`.
  - `rewards.ts` sai do índice e só é importado dentro de `packages/economy/src/**`, pelos testes e pela infra congelada.
  - O campo de XP do `progress_cache` passa a ter tipo local em `apps/web` (`legacy_xp?: unknown`), sem import do pacote.
  - A fixture do teste de J2 importa `@evolum/economy/src/domain/rewards` de `apps/web` e deve falhar.
- **Etapa:** J2 (resolvível no próprio PR, se a 6b registrar a frase).

**BJ-2 · Respostas do fundador a FJ-21, FJ-23 e FJ-15/FJ-10 não incorporadas** (bloqueia J6 no RF-42; o resto é documental para J0)
- **Onde:** §2.2 (Jardim), RF-42, RN-130, §11.3 a §11.6, §13.1, §13.3.
- **Problema:** a Revisão 3 trata as três FJ como "abertas", com Padrão [F]. Elas foram respondidas (seção final de `00`). Análise e lista de ajustes em §4.
- **Proposta:** rodada 6b de n com os itens de §4.3.
- **Etapa:** J6 (texto do RF-42 e do Mapa do menor); J0 (documentos).

**BJ-3 · `audience` e `level` dos Templates ambíguos** (bloqueia J11)
- **Onde:** RN-128 (linha "Template"), RN-136, RN-137, §10.3; código: `Level` em `packages/items/src/template.ts` é um valor por versão; J1 cria a checagem `meta.level == registry.level`.
- **Problema:**
  1. "Só versões com `audience` que contenha a faixa" admite duas leituras:
     - **(a)** o `audience` do Template ⊇ o `audience` da Trilha (leitura que §10.3 aplica);
     - **(b)** o Template serve à faixa do Perfil ativo, escolhido em tempo de execução.
     A leitura (b) faria a mesma Parada ter Itens diferentes por idade, contra AJ-21 ("a faixa não muda a matemática").
  2. `estimativa_faz_sentido` está como "N0 a N2 por parâmetro". Isso não é representável: uma versão tem um `level`. E Raciocínio é de Dificuldade 1, que RN-136 limita a `Nm`–`N1`. Do jeito que está escrito, o Guardião-enigma de Raciocínio reprova no próprio `content:check`.
- **Proposta:**
  - RN-128 diz: "Para cada slot de Dia de uma Trilha, o `audience` da versão do Template contém **todas** as Faixas do `audience` da Trilha (⊇). A Faixa do Perfil nunca escolhe Item."
  - `estimativa_faz_sentido` vira versões (ou códigos) com `level` único. Em Raciocínio, só a versão N1.
  - Teste em J11: fixture com Template de `audience` menor que o da Trilha falha; fixture com `level` acima da faixa da Dificuldade falha.
- **Etapa:** J11 (e o ADR `trilhas-e-catalogo.md` em J3, que fixa RN-136).

### 2.2 Importantes

**IJ-1 · Lacuna para a jovem de 13 anos: não há "caminho seguinte"** (J9, J11)
- **Onde:** RF-48 (3 acertos → "caminho seguinte"), J9 ("Isso está fácil" troca de Trilha), §10.1.
- **Problema:** para `teen_13_17`, a única Trilha visível no teste é Raciocínio, de Dificuldade 1. Perguntar está sob regra de corte, e a versão adulta de Raciocínio é `[adult]`. O texto promete uma opção que não existe.
- **Proposta (escolher na 6b):**
  - (a) A "versão adulta de Raciocínio" passa a ser `[teen_13_17, adult]`, Dificuldade 2, com os Templates `[teen_13_17, adult]` que já existem (`valor_posicional`, `troco_completar`, `adicao_compensacao`, `padrao_regra_dada`, `raciocinio_inverso`). Isso é barato e tira da lista de cortes o item que mais serve à jovem.
  - (b) Uma regra de texto: sem Trilha mais difícil visível, RF-48 e "Isso está fácil" dizem "Por enquanto este é o caminho mais longo daqui. Você pode refazer qualquer Parada." e não oferecem troca.
  - (b) é o padrão mínimo; (a) é o que recomendo [H].

**IJ-2 · Pista no Guardião contamina o pré-teste do Dia 8** (J6, E8)
- **Onde:** §10.2 (Itens `preco_por_unidade` e `porcentagem_ancora` com `assessment_role: pre`, "com dica em três degraus"); RF-44; 2.1 RN-28 e RF-34.
- **Problema:** se a pessoa pede "Me dá uma pista" antes da primeira resposta de um slot `pre`, a primeira resposta gravada deixa de medir o ponto de partida. A análise de pré e pós fica enviesada sem que ninguém perceba.
- **Proposta:** em slot com `assessment_role ≠ none`, ou (a) a pista só aparece depois da primeira resposta, ou (b) a tentativa grava `hint_level_before_first_answer` no aparelho e a análise exclui esses casos. Recomendo (a): é mais simples e não cria campo. Teste em J6.

**IJ-3 · Fase 0 "na mesma build" × build restrito do teste familiar** (J13, §11.3)
- **Onde:** §9.2 (build com Modo família, `draft`, acesso restrito aos aparelhos da família), §11.3 ("Fase 0… na mesma build"), FJ-15/FJ-10 item 2.
- **Problema:** se os 5 a 8 adultos do público real usarem o mesmo artefato, eles recebem o Modo família ligado, podem criar Perfil de menor, e o acesso deixa de ser só da família. A frase "acesso restrito aos aparelhos da família" fica falsa. Também falta dizer se conteúdo `draft` com tema sensível (Dias 3 e 6, emoção; Dia 4, golpes) pode ir a público real sem assinatura (I14).
- **Proposta:**
  - "Mesma build" passa a significar **mesmo commit, dois artefatos de preview**: `family` (flag verdadeira) e `fase0` (flag falsa, mesmo conteúdo, acesso por convite do parceiro).
  - Para a fase 0, os Dias com `sensitive_flags` só entram com assinatura do Revisor do domínio, como na 2.1. Sem assinatura, saem da fase 0.
  - Teste em J13: o artefato `fase0` não tem caminho para Perfil de menor.

**IJ-4 · D-5 e D-1 não são verificáveis sem telemetria** (§11.6)
- **Onde:** D-1, D-5 ("nenhum adulto do público real tendo usado uma Lição"); E7, E8 e E15 pausadas; fase 0 como Visitantes.
- **Problema:** com tudo no aparelho e sem servidor, nada no sistema sabe se um adulto do público real usou uma Lição. O gatilho mais importante da rodada (m: "D-5 é a data mais importante") depende de quem o declara.
- **Proposta:**
  - Definir "adulto do público real": 18+, recrutado por parceiro (EJA, CRAS, ONG ou igreja de periferia), que não é da família nem funcionário do fundador (FJ-15/FJ-10 item 2).
  - Definir "usou uma Lição": concluiu uma Lição na frente do observador do parceiro, que registra a data num registro fora do app, sem nome.
  - O registro fica com o leitor de fora. Sem isso, D-5 é Nível 1 sem verificador.

**IJ-5 · Como o build "recusa sessão com criança" sem assinatura** (J8, J10, J13)
- **Onde:** RF-52 CA3 ("o build do teste familiar recusa sessão com criança"), RN-128 (falas de Guia com `child_specialist`), §10.4 (MAT `draft` aceito; CRP não).
- **Problema:** o mecanismo não está escrito. O build aceita `draft` em geral. Falta dizer quais `draft` bloqueiam menor e onde o código impede.
- **Proposta:** uma lista fechada de conteúdos que, em `draft`, desligam a criação de Perfil de menor da faixa (RF-49): `help-child.yaml` (6–12), `help-teen.yaml` (13–17), `family-consent.yaml` e as `guide_lines` de Trilha com `audience` de menor. Teste em J8 e J10: com qualquer um em `draft`, o botão de RF-49 para aquela faixa não aparece e mostra o motivo ao adulto.

**IJ-6 · PIN: modelo de ameaça e "esqueci o PIN"** (J8)
- **Onde:** I47, RF-49, RF-50, RF-57, RN-126.
- **Problema:**
  - Um PIN de 4 dígitos com hash no IndexedDB se quebra por força bruta em segundos. Isso é aceitável se o objetivo for impedir a criança de entrar no Perfil adulto, não um atacante, mas a spec não diz isso.
  - Também não há fluxo para quando o adulto esquece o PIN. Sem PIN, o Perfil de menor não pode ser apagado nem gerido, e a criança pode ficar presa no Perfil dela.
- **Proposta:**
  - Escrever o modelo: o PIN protege contra a criança, não contra quem tem o aparelho. Hash com PBKDF2 do WebCrypto e sal por Perfil. Espera crescente depois de 5 erros.
  - "Esqueci o PIN" apaga **todos** os Perfis de menor do aparelho, depois de aviso, e pede PIN novo. Nunca há recuperação por servidor.
  - A ajuda nunca passa pelo PIN (já está em I36).

**IJ-7 · `projectMap` precisa do catálogo, e `economy` não pode depender de `content`** (J6)
- **Onde:** RN-114 (`projectMap(catalog, facts)` em `@evolum/economy/domain/map.ts`), regra 4 de fronteira ("economy não depende de content"), `.dependency-cruiser.cjs` regra `economy-without-content`.
- **Problema:** `segments`, `boss_day` e `treasure` são conceitos de `content`. RN-124 diz "catálogo como dado simples" para `recommendPaths`, mas RN-114 não diz.
- **Proposta:** RN-114 ganha a mesma frase. `map.ts` declara o tipo estrutural mínimo (`MapCatalog`: Trilhas, Trechos com faixa de Dias, `boss_day`, `treasure`). `apps/web` monta esse tipo a partir do manifesto v2. Teste: o `dependency-cruiser` continua verde sem exceção nova.

**IJ-8 · Arte e movimento: a skill e a Revisão 3 divergem em cinco pontos** (J4, J6, J12). Ver §6.

**IJ-9 · FJ-05 respondida na prática para a filha** (J8, RN-128, RN-130)
- **Onde:** RN-128 (`child_faith_enabled: false`, global em `review-config.yaml`), RN-130.
- **Problema:** a resposta a FJ-21 diz: "Para a filha do fundador, o Responsável pode escolher. Para as sobrinhas, quem decide são os pais delas." Isso é uma escolha **por Perfil**, feita pelo Responsável. A Revisão 3 só tem uma chave global de conteúdo.
- **Proposta:**
  - Duas chaves. A global (`child_faith_enabled`) continua sendo a condição editorial: existe conteúdo de fé infantil assinado.
  - A nova é por Perfil (`prefs.faith_for_minor`, escolhida pelo Responsável em RF-49, falsa por padrão, só no aparelho, nunca enviada). A fé aparece para o menor só com as duas verdadeiras.
  - O pack continua igual para todos (I11); o filtro é local.
  - No teste familiar, enquanto não houver conteúdo infantil assinado, nada muda na tela. A chave por Perfil só prepara o modelo. Confirmação de d2 [D2].

### 2.3 Menores

- **MJ-1 · Lista de arquivos de J2 incompleta.** `apps/web/lib/screens/lesson/review-session.tsx` também renderiza `XpLines`. O E2E global de "XP" pega, mas a lista do entregável deve citar o arquivo.
- **MJ-2 · `openDatabase` não recebe `oldVersion`.** `apps/web/lib/local/idb.ts` chama `upgrade(db)` sem a versão antiga nem a transação. A migração v1 → v2 de RN-112 precisa dos dois para copiar registros dentro do `versionchange`. Isso cabe no PR de J3, mas está fora da lista de entregáveis.
- **MJ-3 · `/day/[n]` acima do `day_count` da Trilha ativa.** Com rotas de 1 a 30 e Raciocínio com 6 Dias, falta dizer o que `/day/12` mostra. Proposta: "Este caminho tem {k} Paradas", com link para o Mapa. Não é 404, para o teste "respondem 200" valer.
- **MJ-4 · `active_path` inválido.** Se `prefs.active_path` apontar para uma Trilha fora do `audience` do Perfil (por fixture, troca de faixa ou Trilha despublicada), o app volta para a primeira Trilha visível. Teste em J8.
- **MJ-5 · Regra 12 de §9.1 aponta pastas que não existem.** A História está em `apps/web/lib/screens/day/story-view.tsx`, não em `lib/screens/story/`. Uma regra sobre `story/**` passaria sem testar nada. Proposta: a regra lista arquivos (`day/story-view.tsx`, `day/mission-view.tsx` quando for de perdão) ou J7 move a História para `lib/screens/story/`.
- **MJ-6 · Dificuldade com nome.** "Primeiros passos, Caminhando, Indo longe" são rótulos da Trilha, não da pessoa (§11 item 2). O lint de §2.3 deve recusar construções como "você está no Caminhando".
- **MJ-7 · RN-142, lint de "trevas ligadas a quem joga".** Isso não é verificável por string. O lint pega só "trevas", "pecado", "perdido sem Deus", "depressão" nas falas do Protagonista. O resto vai para o checklist (Nível 1).
- **MJ-8 · `scam_scope` e `invitation` faltam em §8.3.** Os dois aparecem em RN-128 e RN-129, mas não na tabela de campos do Dia.
- **MJ-9 · RF-53 "sessão".** Falta definir quando a sessão começa e termina. Proposta: começa ao abrir o Perfil; termina ao trocar de Perfil ou depois de 30 min em segundo plano. É sugestão, não trava.
- **MJ-10 · Ajuda sem Perfil.** I36 escolhe a versão pela faixa do Perfil ativo. Falta dizer que, sem Perfil (primeira visita), vale a versão adulta. Também falta decidir se a versão de menor tem o link "Sou adulto: ver a ajuda para adultos". Fica para r.
- **MJ-11 · Contagem de §14.2.** Confere: 14 invariantes novos (I35 a I48) e 6 reescritos (I1, I3, I5, I7, I16, I17), mais acréscimos a I27 e I28. Basta citar I28 na contagem.

---

## 3. O ponto pedido: jovem em Raciocínio × Templates × FJ-02

**Fatos.**
- Família do teste (FJ-02): uma filha de 8 anos (`child_6_9`), uma sobrinha de 10 (`child_10_12`) e uma de 13 (`teen_13_17`).
- FJ-03: "para crianças e jovens, a região Raciocínio com Pitágoras".
- Perguntar está sob regra de corte. Se cair, Raciocínio é a **única** Trilha das três.

**Consequência mecânica (com a leitura ⊇ de BJ-3).** O `audience` de Raciocínio é `[child_6_9, child_10_12, teen_13_17]`, então todo Template de Raciocínio precisa cobrir as três faixas:

| Template | `audience` (p, antes de FJ-02) | Fica? | Coerente com FJ-02? |
|---|---|---|---|
| `amigos_do_dez`, `agrupar_dezenas` (Nm) | `[6_9, 10_12]` | Sai | **Sim.** p os pensou para 6 a 8 anos (p §2.2: "N−… 6 a 8 anos"). Com mínimo de 8, servem no limite para a filha e infantilizam a jovem de 13 (RN-139 item 10). A migration `Nm` continua: é barata e serve à fase 2. |
| `numeros_figurados` (N1) | `[10_12, teen, adult]` | Sai | **Não.** p tirou `child_6_9` pensando em 6 e 7 anos. Pelo próprio p, é N1, "a regra é mostrada ou escolhida, nunca adivinhada", com pedrinhas desenhadas: cabe numa criança de 8 anos [H, p confirma]. E é o conteúdo que justifica Pitágoras (pedrinhas, quadrados). Sem ele, o Guia fica sem a sua matemática. |
| `dobro_metade`, `repartir_igual`, `mult_decomposicao_inteiros` (N1) | as quatro faixas | Fica | Sim. |
| `estimativa_faz_sentido` | as quatro faixas, "N0 a N2" | Fica só a versão N1 (BJ-3) | Sim, depois do ajuste. |
| `valor_posicional` (N0), `troco_completar` (N0, só inteiros) | `[teen, adult]` (RN-137) | Fora | Merece revisão de p. p já marcou `troco_completar` com público "A (inteiros)". Com mínimo de 8, os dois podem servir a 8–12 com contexto de mesada e cantina. |

**Conclusão.**
1. A decisão de pôr a jovem em Raciocínio é coerente com FJ-02 e FJ-03, e a regra ⊇ é a certa (a Faixa não muda a matemática, AJ-21).
2. O erro está nos dados de entrada. Os `audience` de p foram escritos para `child_6_9` = 6 a 9 anos. FJ-02 encolheu a faixa real para 8 a 9 anos (RN-126 mantém o código, mas o botão diz "De 8 a 9").
3. **Pedido a p (E-32 ou pendência nova):** reavaliar o `audience` de `numeros_figurados`, `valor_posicional` e `troco_completar` sabendo que `child_6_9` vale de 8 a 9 anos.
4. Se p aceitar, `numeros_figurados` volta para Raciocínio e sai da lista de cortes (§11.5 item 2). Raciocínio passa a ter 5 Templates para 5 Paradas + Guardião, em vez de 4.
5. Com 4 Templates e RN-25 (mínimo de 3 Itens `knowledge` por Dia), a Trilha ainda é viável, mas fica repetitiva [H].
6. Para a jovem de 13 anos, ver IJ-1: sem uma Trilha `[teen_13_17, adult]` de Dificuldade 2, o teste vai medir tédio, não o jogo.

---

## 4. Divergências com as respostas do fundador a FJ-21, FJ-23 e FJ-15/FJ-10

### 4.1 O que o fundador disse (resumo de `00`, seção final)

- **FJ-21:** "O app é cristão-judaico, sem concessões." Leitura a confirmar por d2:
  - A Árvore bíblica (Sl 1; Jr 17:7-8) fica no centro do Mapa, e o Jardim fica junto dela, no coração do Mapa.
  - Para adultos, a fé é visível a partir de toda Região.
  - As Trilhas são Regiões do terreno.
  - I7 e I44 ficam intactos: a fé não vira mecânica.
  - Para menor, a fé segue FJ-05 e FJ-07: para a filha, o Responsável escolhe; para as sobrinhas, os pais.
- **FJ-23:** os dois propósitos andam juntos, sem prioridade.
- **FJ-15/FJ-10 (delegada):**
  - Pausar E7 a E9 até P9.
  - Construir antes o que roda no aparelho, com a fatia adulta e Raciocínio em paralelo.
  - 5 a 8 adultos do público real como condição de P9, procurados já por parceiro (EJA, CRAS, ONG, igreja de periferia), nunca funcionários do fundador.
  - Revisão em 06/03/2027 (D-5). Valem D-1 a D-5. **D-6 não vale.**

### 4.2 Onde a Revisão 3 diverge

| # | Ponto | Revisão 3 | Resposta do fundador | Gravidade |
|---|---|---|---|---|
| 1 | Status de FJ-21, FJ-23, FJ-15/FJ-10 | "Abertas", com Padrão [F] (§13.1, §14.6) | Respondidas (a assinar) | Documental |
| 2 | Posição do Jardim no Mapa | RF-42: "O Jardim aparece como lugar de descanso, sem Parada" (sem posição) | No coração do Mapa, junto da Árvore no centro; fé visível a partir de toda Região (adulto) | **Bloqueia J6** (BJ-2) |
| 3 | Mapa do menor | RN-130: Jardim não desenhado | Com o Jardim no coração, o Mapa do menor fica com um "buraco" no centro, contra I41 | Importante (J6, J8) |
| 4 | Fé do menor | Chave global `child_faith_enabled` | Escolha do Responsável por criança | Importante (IJ-9) |
| 5 | FJ-23 | Padrão: "a escola de adultos ganha a hora"; §13.3 risco 1 cita "freio: FJ-23" | Sem prioridade | Documental; afeta a lista de cortes |
| 6 | Lista de cortes (§11.5) | Todos os cortes são do lado do jogo, mais a versão adulta de Raciocínio | Sem prioridade: cortar por custo, sem lado | Importante (com IJ-1) |
| 7 | Pausas | Pausa E7, E8, E10 (resto), E14, E15, E16, E17 (resto), E19; suspende E9 | Pausa E7 a E9 | Importante: E14–E16 e o resto de E10 decorrem de E7/E8 (dependência); **E17 roda no aparelho** e não deveria pausar |
| 8 | D-6 e FJ-11 | D-6 e FJ-11 (indicador de deriva, revisão mensal) em §11.6 e §13.1 | D-6 não vale | Documental |
| 9 | Quem é "público real" | "por parceiro, remunerados" | Também: nunca funcionários do fundador; procurar o parceiro já | Importante (IJ-4) |

### 4.3 O que o linguista (n) precisa ajustar na rodada 6b

1. **§13.1 e §14.6:** FJ-21, FJ-23 e FJ-15/FJ-10 passam a "Decididas (06/12, a assinar)", com o texto do fundador. FJ-11 sai ou vira "indicador informativo, sem gatilho" (D-6 não vale).
2. **Glossário "Jardim" e "Mapa"; RF-42:**
   - "No Mapa de Perfil adulto, a Árvore fica no centro e o Jardim junto dela, no coração do Mapa. De qualquer Região, a Árvore e o Jardim estão à vista ou a um toque ('Voltar ao centro'). O Jardim continua sem Parada, Trecho, Guardião, Tesouro, Descoberta, contagem ou objetivo (I7, I44)."
   - CA novo, testável: "Em cada Região, o Jardim está no DOM visível ou a um toque, e a lista acessível o lê logo depois da Árvore."
   - RN-140 continua: disposição orgânica e assimétrica em volta do centro, sem 10 Regiões e sem três colunas [V `jewish`].
3. **RN-130 (menor):** "No Mapa do Perfil de menor sem fé ligada, o centro é a Árvore, sem Jardim e sem lugar vazio dele (I41)."
4. **RN-128 e RN-130:** chave por Perfil do Responsável (IJ-9), sem mudar o padrão do teste. Marcar [D2] e pedir confirmação de d2.
5. **§11.3 e §11.5:** tirar "a escola de adultos ganha a hora". Reescrever a lista de cortes como "por custo, sem prioridade entre os dois propósitos". Manter D-2 (o fundador disse que vale). Considerar IJ-1(a) fora da lista de cortes.
6. **§11.4:** deixar claro que só E7 a E9 são pausadas por decisão. E10 (resto), E14, E15 e E16 ficam paradas **por dependência** de E7/E8, e voltam junto. **E17** (aparelho real) não pausa: o relatório em Android de entrada vale já para o Mapa e o Guardião, e a skill de arte o exige. E19 pausa por dependência.
7. **§11.6:** remover D-6. Definir "adulto do público real" e "usou uma Lição" com registro fora do app (IJ-4). Incluir "nunca funcionários do fundador" e "parceiro procurado já".
8. **§13.3 risco 1:** "Freios: D-1 a D-5, faixa adulta paralela, leitor de fora" (sai FJ-23).
9. **§0 item 1 (hierarquia):** citar a subseção final de `00` como fonte.

Nada disso muda o servidor, o modelo de dados do Mapa ou os invariantes. Muda texto de RF-42, RN-130, §11 e §13, e um campo local por Perfil.

---

## 5. Conflitos com o código existente (resumo verificado)

| Item da Revisão 3 | Estado no código | Conflito? |
|---|---|---|
| `content/paths/renovar-a-mente.yaml` | Já existe (`code`, `title`, `day_count: 21`) | Não. J3 só acrescenta campos |
| `Level` com `Nm` | `Level = "N0" … "N6"`; `CHECK item_template_level` só N0–N6 (migration 0000) | Não: migration nova em J1, como previsto |
| `review.domain` com `history` e `early_education` | `CHECK review_domain` sem os dois | Não: migration em J7 |
| `CENT_STEP` | Existe em `templates.property.test.ts` (linha 55) | Não: J1 remove |
| `troco_completar` N1 no `meta.yaml` | Confirmado: meta diz N1 (p diz que o código está em N0) | Não: J1 corrige |
| `lock.json` com v1 intacto e v2 novo | `mult_decomposicao@1` tem `sourceSha256` e `outputSha256` | Não. Atenção: "retirada" não pode alterar o arquivo v1, senão o hash muda; `retired` vai no registro, não no arquivo do Template |
| XP nas telas | `lesson-end.tsx`, `review-session.tsx`, `profiles.tsx`, `attempts.ts`, `profile-db.ts`, `me/page.tsx`, `today/page.tsx`, `today-screen.tsx`, `mission-view.tsx` | J2: falta `review-session.tsx` na lista (MJ-1) |
| `@evolum/economy/domain` reexporta `rewards` | Sim | **BJ-1** |
| `DeviceProfile` | Tipo único com `pin_hash: null`, `linked_user_id: null` | Não: J8 transforma em união |
| `Prefs.focus` | Existe em `profile-db.ts` | Não: J9 remove |
| `openProfileDb` v1 | `openDatabase(name, 1, upgrade(db))`, sem `oldVersion` | MJ-2 |
| `/day/[n]` estático | `PATH_DAYS` de 1 a 21, `dynamicParams = false` | Não: J3 vai para 30 (MJ-3) |
| Modo calmo por atributo | Ainda não existe `data-calm` (TODO de E13); hoje é prop `calm` | Não, mas a regra de seletor precisa ser unificada (§6 item 3) |
| `lib/screens/story` | Não existe; História em `day/story-view.tsx` | MJ-5 |
| `topics.yaml` | Tem `golpe`, `emocao`, `relacao`, `perdao`; faltam `luto` e `corpo` | Não: J11 acrescenta |
| Regra I33 de nomes | `boss`, `treasure`, `discovery`, `intake`, `invitation`, `segments` não colidem com a lista proibida | Não |

---

## 6. Arte e movimento: Revisão 3 × skill `evolum-arte-e-movimento`

Batem: sem biblioteca de animação; só `transform` e `opacity`; Modo calmo e `prefers-reduced-motion` param tudo; ajuda sem personagem; sem padrões de vício; sem XP na tela; nada regride; sem geometria das Sefirot; Jardim sem objetivo; arte original; estilo em aberto (FJ-20).

Divergem (IJ-8; ajustar a spec **e** a skill):

1. **Canvas 2D e SVG.**
   - RNF-18 diz "Só CSS, Web Animations API e View Transitions".
   - A skill permite Canvas 2D e SVG e prevê laços de Canvas com `requestAnimationFrame`.
   - O teste `getAnimations().length === 0` não enxerga laço de Canvas.
   - Proposta: RNF-18 inclui Canvas 2D e SVG, com no máximo um laço de `requestAnimationFrame` por tela, pausado em `visibilitychange` e fora de vista. O teste de Modo calmo também espiona `requestAnimationFrame` (zero chamadas com Modo calmo ou com `reducedMotion: "reduce"` no Playwright).
2. **"Região visitada acende e fica acesa; o estado final é guardado"** (skill) × "o Mapa não tem estado próprio; nada do Mapa é gravado" (I38, RN-114).
   - "Visitada" não é fato da projeção, e "guardar o estado acesa" cria a store que a spec proíbe.
   - Proposta: a skill passa a dizer "**Parada feita** acende e fica acesa; o estado vem da projeção". A animação de acender roda só na transição observada na sessão (em memória). Ao voltar, o estado final aparece direto, sem gravar nada.
3. **Seletor do Modo calmo.**
   - RNF-18 usa `html[data-calm]` (presença).
   - A skill usa `[data-calm="true"]` (valor).
   - `html[data-calm]` também casa com `data-calm="false"`.
   - Proposta: valor explícito `data-calm="true"`, definido no ADR `arte-e-movimento.md`. O atributo só existe quando ligado.
4. **Onde fica a arte.**
   - A skill põe em `apps/web/public/art/`, "fora dos packs de conteúdo".
   - A Revisão 3 põe em `content/art/**`, com hash no manifesto v2 (`art`), licença em `content/art/LICENSES.md` e a verificação de tamanho em `content:build` (J4).
   - As duas não podem valer. Recomendo a da spec: hash, licença e orçamento no CI. A skill se corrige.
5. **Regras da skill que faltam na spec:**
   - nada pisca mais de 3 vezes por segundo (WCAG 2.3.1);
   - telas de ajuda, crise e "Sair agora" sem animação nenhuma;
   - o botão de ajuda nunca se mexe nem espera transição;
   - texto de leitura sempre sobre cartão sólido;
   - no máximo 12 partículas e 3 camadas de parallax;
   - filtros SVG pesados só "assados" em imagem;
   - `anime.js`, `framer-motion` e `motion` na lista de §9.1 item 14.
   Proposta: entram em RNF-18 e RN-139. As testáveis viram teste em J6 e J12: ajuda sem animação ativa; `dependency-cruiser` com a lista completa.
6. **Orçamento.** A skill fala em "40 KB gzip por tela [H]". RNF-01 fala em ≤ 150 KB de arte por Trilha, ≤ 12 KB por pose e ≤ 15 KB de JS da Moldura. As unidades são diferentes, mas não se contradizem. A skill já diz que o CI manda. Proposta: o ADR fixa um conjunto só de números.
7. **Estilo.** A skill foi atualizada durante esta verificação. Ela registra que o fundador recusou pixel art ("não é Minecraft") e que a direção em evolução é a A, futurista animada (`projects/propostas/05-2026-12-06-visual-a2-futurista-animada.html`). A "Direção escolhida" continua "Pendente [F]".
   - A Revisão 3 (§0 item 2, FJ-20) só sabe que o estilo está em aberto.
   - A 6b deve registrar: "pixel, 8/16-bit e voxel estão fora; a direção A está em avaliação; FJ-20 continua aberta". Assim J12 não começa sobre um estilo descartado.
   - O risco de m §3.5 item 3 ("tema escuro com neon fino falha no sol em tela barata") pesa mais agora. RN-139 item 3 (Lição legível ao sol) e o teste de RN-139 item 11 em Android de entrada passam a ser o portão real da direção A [H].
8. **Receita que fere RNF-18.** A receita "Região acendendo" da skill anima `stroke-dashoffset` num `path` SVG. Essa propriedade não é `transform` nem `opacity` e redesenha a cada quadro no celular de entrada.
   - Proposta: ou RNF-18 admite `stroke-dashoffset` só em animação de uma vez (não em laço), com no máximo um caminho por vez e medição em aparelho real em E17;
   - ou a receita troca para uma máscara com `transform`.
   - Decidir no ADR `arte-e-movimento.md`.

---

## 7. Voz do D2 na Revisão 3

- D2-J1 a J4, E1 a E4, G1 a G5, B1 a B3 e C1 e C2 têm regra e, onde cabe, teste (I39, I40, I43, I44, I46, RN-121, RN-122, RN-141). Implementável.
- D2-C3 (fé para menor) está protegido pelo padrão. A resposta a FJ-21 pede a chave por Perfil (IJ-9). d2 precisa confirmar.
- **FJ-21 "sem concessões" + "fé não vira mecânica"** é coerente com I7 e I44 e com o D2 (graça × desempenho). O Jardim no coração do Mapa **fortalece** D2-J4, desde que continue sem objetivo. O risco de engenharia é o desenho, não o modelo: o Jardim no centro não pode "acender" junto com as Paradas.
- O arco "da escuridão à luz" (RN-142) tem a parte testável como lint (cuidado 5) e o resto como checklist. É implementável. Os cinco cuidados continuam [H] até d2, r e c.

---

## 8. O que está bom e não deve mudar

- I17 reescrito, não revogado. Modo família como flag de build, com o build de produção falhando se ela estiver ligada.
- I35 no molde do teste de I11, com `authed.ts` recusando Perfil de menor. É o teste certo.
- Mapa como projeção pura sem `locked` no tipo; I5 e I38 num só teste de propriedade; I46 testado como invariância a intervalos de datas.
- XP congelado com seis condições verificáveis e proibição explícita de "métrica interna".
- Tesouro por conclusão (CA: só "Não sei" guarda o Tesouro).
- `replay` sem efeito, com o IndexedDB idêntico antes e depois.
- Manifesto único para todos (I11 preservado), Faixa e Trilha fora de URL.
- Servidor sem mudança por causa de menor; só duas migrations pequenas.
- Plano com marcas [P], [C], [Pub] e o caminho crítico declarado como pessoas e conteúdo, não código.
- Faixa adulta em paralelo, com a fase 0 sem depender de E7 e E8.

---

## 9. Veredito e ordem das etapas

**Veredito: aprovada para implementar, com ressalvas.** Incorporar ao documento principal só depois da rodada 6b com §4.3, BJ-1, BJ-3 e IJ-1 a IJ-9.

| Quando | Etapas | Condição |
|---|---|---|
| **Já** | **J1** (1 dia) → **J3** (4–5 dias) → **J5** (2–3 dias) | J1 antes de J3, para o Dia 1 já mudar de pasta em v2. J5 depois de J3, porque lê as chaves `"{path}:{n}"` |
| **Já, em paralelo** | **J2** (com BJ-1 no PR), **J4**, **J0** (documentos e a 6b), **J14** (documentos: pré-registro, Orientação ao Responsável, busca do CRP de infância e do parceiro da fase 0) | — |
| **Já, faixa adulta** | E11, E12, E13, E18; **E17** (medição em aparelho real) | Ver §4.3 item 6 |
| **Depois da 6b** | **J6** (depois de J3 e J5; precisa do RF-42 novo e de IJ-2, IJ-7), **J7**, **J9 adulto**, **J11** (Templates, depois de p reavaliar os `audience` de §3 e de BJ-3) | — |
| **Depois de FJ-01 assinada** | **J8** → **J10**, **J13**, **J9 menor**, **J11 regras de menor** | IJ-5 e IJ-6 escritos antes de J8; IJ-3 antes de J13 |
| **Depois de FJ-20** | **J12** | Com §6 corrigido na skill e na spec |
| **Primeira sessão com criança** | Portão J14 inteiro; textos de ajuda assinados por CRP de infância; A′ antes das sobrinhas | Sem exceção |

Caminho crítico: não é código. É o psicólogo com CRP de infância, o conteúdo revisado de Raciocínio e o parceiro da fase 0. Os dois primeiros podem ser procurados hoje.
