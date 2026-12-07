# Parecer (m): Guru de verificação. Coerência da rodada "jogo, Trilhas, crianças e personagens"

> **Papel:** guru de verificação de coerência (m) do conselho Evolum.
> **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas` (prepara a Revisão 3 da especificação).
> **Pergunta respondida:** depois de f (v3) e g, tudo está coerente com as decisões e as respostas do fundador, com a spec 2.1 e com o que já foi construído? O que manter, cortar e corrigir antes de especificar; onde f ainda não integra o fundador; acordos finais; pendências; lista final de decisões [F]; vozes que faltaram.
> **Fontes lidas:**
> - `00-pergunta-e-decisoes.md` inteiro, **inclusive os acréscimos das 21:38**: a nota de que o estilo visual ficou em aberto [F], a "Decisão sobre o XP (delegada ao assistente)", a "Pergunta da rodada (atualizada)" e a **"Confirmação do fundador sobre o XP"** (congelar, não remover), que fecha a [F] do XP.
> - `x-entretenimento.md` inteiro (parecer de entretenimento que originou as três respostas do fundador; acrescentado às 21:38).
> - `f-arquiteto-sistemas.md` (v3) e `g-filosofo-aplicabilidade.md` na íntegra.
> - Trechos: `r-psicologo.md` §2.2 (tabela de conteúdo por faixa) e §3; `d2-cristao.md` §2 e tabela D2-J; `c-ux-ui.md` §1 #10 e #15, §2, tabela de XP por perfil; `b-arquitetura.md` §6, §8, §8A, §10; `h-analista-social.md` §3–§5.
> - `n-especificacao-implementacao.md` (Rev. 2.1): §2.2 (I1–I34), RN-01 a RN-18, RF-14, RF-28, E9, E10.
> - `docs/foundation/decisoes-do-fundador.md` (F-01 a F-19).
> - Código em `implementacao/integracao`: `packages/economy/src/domain/rewards.ts`, `packages/economy/src/infra/schema.ts` (tabelas `reward_rule`, `reward_grant`, `ledger_entry`, `xp_balance`, `daily_xp`), e as telas que mostram XP em `apps/web` (`lesson-end.tsx`, `me/page.tsx`, `profiles.tsx`, `mission-view.tsx`, `lib/local/profile-db.ts`, `lib/local/attempts.ts`).
> - Meu parecer anterior `projects/conselho/m-guru-verificacao.md` (29/11).
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese; **[V]** conferir na fonte, com jurista ou especialista; **[F]** só o fundador decide; **[D2]** nasce de recomendação do teólogo cristão (d2).
> **Hierarquia aplicada:** (1) palavras do fundador nesta rodada, mesmo ainda não assinadas, prevalecem sobre f e g; (2) sobre o XP, vale a **confirmação do fundador** (congelar), que substitui a decisão delegada ao assistente (remover); (3) f e g têm o mesmo nível; onde divergem, digo quem fica e por quê.

---

## 0. Veredito em uma página

1. **No essencial, a rodada é coerente.** Oito pareceres de domínio, f e g convergem nas regras que protegem a pessoa: chefe que não pune, tesouro fixo e anunciado, nada de coleção com lacuna, nenhum dado de menor fora do aparelho, personagem que não finge citação, prazer dentro da atividade e nenhum anzol fora. Nenhuma regra nova contradiz F-05 (para adultos), F-15 nem a política de fontes (F-02). I17 é reescrito, não revogado, e isso bate com as palavras do fundador ("a Conta continua só para maiores de 18").
2. **Mas f e g foram escritos antes de duas mudanças, e a Revisão 3 não pode nascer deles sem correção.** (a) **XP:** f mantém ledger, regras de XP e esconde o número só das crianças; g pede "ledger só como mecanismo da Árvore". O fundador decidiu depois: **o XP sai da tela para todos, nenhum fluxo novo grava XP, e o schema `economy`, as migrations e `rewards.ts` ficam congelados no repositório; E9 suspensa**. (b) **Estilo visual:** f decide "papel e luz"; g trata "orgânico, não futurista" como decidido. O fundador deixou o estilo **em aberto** [F]. Os dois pareceres têm de ceder nesses pontos.
3. **Achado que nenhum parecer viu: a Árvore nunca dependeu do XP.** Pela spec, Água é dada (RN-13), Raiz vem de Missão (RN-12), Galho de Lição concluída (RN-14), Folha de Domínio (RN-15). Nenhuma linha de RN-12 a RN-18 lê o ledger. Logo, o teste de g ("ledger só se tiver função na Árvore") já tem resposta: **não tem**. Tirar o XP da tela e dos fluxos é coerente com a spec e com g. Congelar em vez de apagar também é coerente, **desde que o congelado não tenha leitor** (§3.1): código parado não é métrica, código lido por um painel é.
4. **Segundo achado: "uma metáfora só" bate em I44 pelo nome.** Na spec, "Jardim" é o lugar desenhado a partir da Camada de fé (RN-16). Se "o mapa de mundos é o Jardim visto de longe" e cada Trilha é uma região dele, as Trilhas viram regiões do espaço de fé, e a fé vira mundo do jogo, o que I44 e D2-J4 proíbem. Isso se resolve com nome e desenho (§3.3), mas precisa ser resolvido **antes** do protótipo.
5. **Terceiro achado: o parecer x traz um ponto que contradiz f e d2.** x §4 propõe "o chefe é o golpista". f (I39) e d2 (D2-J1) dizem que o chefe **nunca é pessoa**; r proíbe golpes para 6–9. O fundador respondeu só aos itens 1 a 3 de x; a "pergunta atualizada" lista "chefe-golpista" como se fosse decisão. Não é. Recomendo a síntese: **o chefe é o golpe, não o golpista** (a armadilha a desmontar: o boleto falso, o Pix urgente), só no mundo adulto; para criança, enigma (§3.4) [F].
6. **f integra mal as três respostas do fundador**: não as cita, não cita x, e mantém três desenhos que elas mudaram (XP visível para jovem e adulto; estética "papel e luz" como decisão; mapa como "arquipélago" ao redor da Árvore, ainda uma segunda imagem). g as cita, mas não tinha a decisão do XP nem a nota do estilo em aberto. Lista completa em §2.3.
7. **Sobre governança, fico com g na forma e com f no conteúdo.** Os portões de f §7.1 estão certos no **o quê**; g está certo no **quando** (degraus A, B, C). Adoto os três degraus com dois ajustes: a conferência jurídica rápida vale antes das **sobrinhas** (outros responsáveis), não antes das filhas; e o texto da ajuda infantil revisado por CRP continua portão da primeira sessão, sem exceção.
8. **Veredito:** pode especificar a Revisão 3 **depois** de (a) o fundador decidir as [F] marcadas "bloqueia protótipo" na §9 (a do XP já está fechada: congelar); (b) n aplicar as correções da §4.3; (c) o protótipo de papel começar já, dos dois lados (filhas e um adulto do público real), como g propõe. Nenhuma das vozes ausentes bloqueia o protótipo; o jurista bloqueia a primeira sessão com as sobrinhas; pedagogo e jurista bloqueiam o público.

---

## 1. Mapa de coerência

### 1.1 Alinhado em todas as camadas

| Tema | Fundador (06/12) | x | Pareceres a–r | f | g | Spec 2.1 | Situação |
|---|---|---|---|---|---|---|---|
| Crianças só no aparelho, sem Conta | "Não tem Conta, não sincroniza e não envia evento nenhum" | item 1 | a, b, h, r | I17 reescrito, I35 | Degrau A item 1 | I11 (molde do teste) | **Coerente** |
| Um app só | "recusou separar o produto" | item 1 | b (um app) | flag `family_mode` no mesmo app | — | §11 item 3 (um app só) | **Coerente** |
| Sem recompensa variável, streak, ranking | recomendação do orquestrador | item 5 | todos | I40, I41, I46 | aceita | I2, I3 | **Coerente** |
| Chefe sem perda | idem | item 4 ("perder não custa nada") | todos | I39 | aceita | I1, I4 | **Coerente** |
| Tesouro fixo, descoberta determinística | idem | item 5 | todos | I40 | aceita | I3 | **Coerente** |
| Falas escritas, sem IA | idem | item 6 | todos | I42 | aceita | I15 | **Coerente** |
| Personagem bíblico não é mascote | — | item 6 [D2 a confirmar] | d2 | §5.2 | aceita | I7 | **Coerente** |
| Começar com 2 ou 3 Trilhas | orquestrador | "só depois a matriz" | a, b, h, p | três mundos, matriz como metadado | aceita | — | **Coerente** |
| Sucesso = ação fora da tela | missão item 5 | "Missão fora da tela é o maior trunfo" | todos | F-15 inalterado; I46 | reforça | F-15, I30 | **Coerente** |
| Medir diversão sem analytics | — | "observar a pessoa jogando" | a, c, h, r | §8.2 só caderno do adulto | teste da moldura | §11 item 17 | **Coerente** |

### 1.2 Desalinhado

| # | Tema | De um lado | Do outro | Quem prevalece |
|---|---|---|---|---|
| D1 | **XP** | f §1.1 ("não muda: o ledger, as regras de XP"), §3.8 (só criança sem número), I39 ("vale o XP de qualquer Lição"), I46 (teste sobre `rewards`); b §6 (chefe vale 10 XP); c (tabela: jovem e adulto veem XP) | Fundador, resposta 2: "O XP sai da tela" (para todos); confirmação final: congelar, nenhum fluxo novo grava XP, E9 suspensa | **Fundador** (decisão fechada) |
| D2 | **Estilo visual** | f: "papel e luz" (P6, §3.10, §11); g: "orgânico, não futurista" como decidido; texto da resposta 3 diz "orgânico, não futurista" | Nota de confirmação do fundador: **estilo em aberto [F]**, escolha entre propostas em `projects/propostas/` | A nota (posterior e explícita). Ninguém decide o estilo; valem só as regras da §3.5 |
| D3 | **Uma metáfora só** | f §4.1: "Casa" com a Árvore no centro e mundos "em arquipélago" ao redor | Fundador, resposta 3: "o mapa de mundos é o Jardim e a Árvore vistos de longe, e cada Trilha é uma região" | Fundador. O arquipélago vira **regiões do mesmo terreno da Árvore**, com o cuidado de §3.3 |
| D4 | **Chefe** | x §4: "o chefe é o golpista", vilão da vida real | f I39, d2 D2-J1: nunca pessoa; r §2.2: golpes fora para 6–9 | f e d2 na regra; x no tema (§3.4) [F] |
| D5 | **Ajuda no Perfil criança** | Fundador, resposta 1: "'Preciso de ajuda agora' leva a um adulto" | r e f §3.1: tela única; "conte a um adulto em quem confia", com adultos de fora de casa e números 190, Disque 100, 192 na mesma tela; nunca só um adulto | f/r, **lendo** a frase do fundador como "orienta a procurar um adulto", não "abre um portão". Precisa de ratificação [F] |
| D6 | **Emoção para criança** | r §2.2: "nomear emoções" permitido para 6–12 com CRP; f I37 não lista emoção | Fundador, resposta 1: "crise, violência, perdão **e emoção** ficam fora do Perfil criança" | Fundador. I37 ganha "emoção" no teste familiar; a abertura de r fica para depois, com CRP [F] |
| D7 | **Primeira fatia** | f: primeira fatia jogável é Raciocínio (Pitágoras); Renovar a Mente sem Guardião | x "Ordem" 2: fatia vertical = um mundo **Contas**, um chefe, um personagem, um tesouro; h e g: espinha adulta primeiro | Ver §3.6: os dois, com o mundo adulto ganhando o Guardião-golpe [F] |
| D8 | **Governança** | f §7.1: dez portões antes da primeira sessão; sete ADRs | g §7: três degraus; um ADR antes de P8 | g no **quando**, f no **o quê** (§3.7) |
| D9 | **Teste familiar × público real** | f: FJ-10 (5 a 8 adultos) como recomendação | g: FJ-10 como **condição** de P9; gatilhos datados D-1 a D-6 | g. Sem adultos do público real, P9 não decide nada sobre crianças [F] |

### 1.3 Inconsistências internas de f (para n corrigir)

1. §0 item 2 e §2 chamam o pacote de "13 invariantes novos ou reescritos"; a tabela tem 14 linhas (I17 reescrito + I35 a I47). Contagem certa: 13 novos e 1 reescrito.
2. §1.1 diz "não muda: o ledger, as regras de XP"; §3.6 e §3.8 mudam o que o XP alcança. Com a decisão do fundador (congelar), a frase vira "o ledger e as regras de XP ficam congelados, sem fluxo que os alimente".
3. §4.1 põe a "Casa (hub)" com a Árvore no centro; §6.3 põe `projectMap` ao lado de `tree.ts` como projeção **separada**. Com "uma metáfora só", o mapa tem de ser **leitura das mesmas fatos** que a Árvore, sem estado próprio de progresso (§3.3).
4. I46 cita "`projectMap` e `rewards` dão o mesmo resultado..."; sem XP, o teste passa a ser sobre `projectMap` e `tree_state`.
5. §3.10 adota "papel e luz sóbria" para adultos e §8.1 fala em "estética futurista": duas posições de estilo dentro do mesmo parecer, ambas agora sem efeito (D2).
6. §3.2 diz que Renovar a Mente "não aparece para Perfis de menor (tem Dias 3, 6 e 16 sensíveis)"; o Dia 16 não está na fatia de 7 Dias (1, 2, 3, 4, 6, 7, 8). O motivo correto são os Dias 3 e 6 (emoção) e o Dia 4 (golpes, fora para 6–9 por r).

---

## 2. Alinhamento com o fundador

### 2.1 As palavras dele nesta rodada

- Decisão 1: "Crianças e jovens entram já, num piloto familiar: o fundador vai testar com as filhas, as sobrinhas e a família."
- Decisão 4: "Cara de jogo, futurista, não de formulário... inspiração de sensação, nunca cópia."
- Decisão 6: "A pessoa deve querer abrir o app pelo prazer de jogar, não só por dever."
- Resposta 1: "O fundador recusou separar o produto... um app só, com o tipo de Perfil decidindo o que aparece."
- Resposta 2: "O XP sai da tela. A pessoa vê só a Árvore... Pendente: decidir se o ledger continua."
- Resposta 3: "O mapa de mundos é o Jardim e a Árvore vistos de longe, e cada Trilha é uma região."
- Nota de confirmação: "Exceção: o estilo visual (futurista × orgânico e feito à mão) ficou em aberto [F]."
- Sobre o ledger: "faça o que achar melhor" (delegação); depois, a confirmação: "congelar, não remover... até o piloto mostrar se fazem falta. A etapa E9 fica suspensa, não apagada. A Árvore é a única progressão visível."

### 2.2 O que o conselho fez com cada intenção

| Intenção | Tratamento | Fiel? |
|---|---|---|
| Testar com as filhas e as sobrinhas | Modo família, local, flag desligada em produção; teste como bancada | **Sim.** A leitura "reescrever I17" é a que o próprio fundador deu na resposta 1 |
| Conhecer a pessoa | `intake` local, listas fechadas (I45); Lição primeiro para adulto sozinho | **Sim** |
| Matriz idade × assunto × dificuldade | Metadado; só três células preenchidas | **Sim**, com a ressalva de que a matriz cheia nunca foi prometida |
| Cara de jogo | Mapa aberto, Guardião, tesouro, Caderno | **Sim no mecanismo; não no estilo**: f decidiu "papel e luz", que é escolha do fundador |
| Personagens históricos | Pitágoras e Sócrates com regras de fala, companheira fictícia | **Sim, e ampliado** (a companheira é proposta do conselho, não do fundador; precisa de [F]) |
| Entretenimento | "Querer, sim; precisar, não"; I46 | **Sim.** A frase de missão proposta é [F] |
| XP fora da tela, congelado | f só esconde para 6–12 e mantém o ledger ativo | **Não.** f contraria a resposta 2 e a confirmação. Corrigir |
| Uma metáfora | f não trata | **Não.** f não integra. Corrigir |
| Estilo em aberto | f e g decidem, em sentidos opostos | **Não.** Os dois precisam ceder |

### 2.3 Onde f ainda não integra as respostas do fundador (lista para n)

1. **XP para todos (resposta 2).** f §3.8 esconde o número só para `child_6_9` e `child_10_12`; g já apontou. Com a decisão do fundador, ninguém vê XP, e nenhum fluxo novo o grava.
2. **Ledger: mecanismo × "métrica interna".** A resposta 2 dizia "o ledger pode continuar como métrica interna". g mostrou o risco (número que só a equipe vê vira meta sem anúncio, contra I30 e I46). A confirmação do fundador resolve pelo meio: o ledger **fica, congelado, sem gravar e sem ser lido**. Isso é compatível com g só se "congelado" quiser dizer exatamente isso. Registro que **"métrica interna" é a única leitura que o conselho não aceita**: se o piloto mostrar que o XP faz falta, ele volta como mecanismo visível ou ligado à moeda (F-18), nunca como indicador que só a equipe vê.
3. **Uma metáfora só.** f não menciona a resposta 3. O "arquipélago ao redor da Árvore" ainda é um segundo mapa. Corrigir para "regiões do terreno da Árvore" (§3.3).
4. **Estilo.** f P6, §3.10, §11 (entregável de c: "brief de arte papel e luz"). Trocar por "regras que valem para qualquer estilo" (§3.5) e pelas propostas de `projects/propostas/`.
5. **Parecer x inteiro.** f não leu x (foi acrescentado depois). Itens 4 (chefe-golpista), 7 (primeiro minuto não é prova), 8 (Círculo como jogo de mesa) e 9 (diretor de jogo) não têm tratamento em f. Ver §3.4, §3.6 e §9.

### 2.4 Uma nota sobre a decisão do XP

A recomendação "o XP sai do MVP inteiro" e a primeira decisão, tomada por delegação, vieram do **mesmo** assistente (x item 2; 00, 21:38). Era por isso que eu ia pedir a confirmação do fundador. Ele a deu, e com uma ressalva própria: **congelar, não remover**. É um bom exemplo de ratificação que muda o texto em vez de só carimbá-lo.

Eu teria recomendado remover as tabelas (código morto convida a ser usado "por via das dúvidas"). A escolha do fundador é defensável: as migrations aplicadas são imutáveis, o custo de manter é baixo, e o piloto pode mostrar que o XP faz falta. Não reabro. Ponho só as condições para o congelado continuar congelado (§3.1).

---

## 3. Verificação por eixo

### 3.1 XP fora da tela e congelado: o que muda (f e g foram escritos antes)

**Decisão do fundador:** o XP sai da tela para todos; nenhum fluxo novo grava XP; schema `economy`, migrations aplicadas e `rewards.ts` ficam no repositório, congelados, até o piloto mostrar se fazem falta; E9 suspensa, não apagada; a Árvore é a única progressão visível.

**Por que é coerente.** A Árvore não lê XP (RN-12 a RN-18). F-15 mede Missões feitas ou tentadas, não XP. I30 e I46 proíbem métrica de uso como sucesso. F-18 já prevê reavaliar moeda com dados depois do piloto.

**Condições para o congelado continuar congelado (Nível 0, baratas):**
1. Nenhum arquivo de `apps/web` nem caso de uso de outro domínio importa `rewards.ts` ou as tabelas de `economy` de XP (regra nova no `dependency-cruiser`). Hoje o aparelho do Visitante **usa** `rewards.ts` (`lib/local/attempts.ts`, `lesson-end.tsx`): essas chamadas saem; o arquivo fica.
2. Nenhuma rota, cron ou job grava em `reward_grant`, `ledger_entry`, `xp_balance` ou `daily_xp`; o cron de reconciliação (RN-10) não é criado.
3. Nenhuma view de `insights`, painel ou relatório lê essas tabelas (I30, I46; gatilho D-4 de g).
4. O texto "XP" não aparece em nenhuma tela (teste E2E).
5. ADR curto `xp-congelado.md`: o que está congelado, por quê, o que o piloto precisa mostrar para descongelar (decisão do fundador, nunca por inércia) e a proibição de "métrica interna".
6. O XP local já gravado no aparelho (stores de `profile-db.ts`) fica onde está, sem leitura na tela, e não migra para lugar nenhum.

**O que o congelamento muda, e onde** (texto para n; código para b):

| Peça | Hoje | Depois (decisão do fundador) |
|---|---|---|
| I16 | "O cliente nunca envia valor de XP. Ledger append-only. Idempotência por constraint." | Fica como está para o ledger congelado (os testes de E2 contra Postgres continuam verdes) e ganha uma frase: **"O cliente nunca envia estado de progresso (Árvore, Domínio, Folha); envia fatos, e o servidor recorrige."** Continua Nível 0 |
| I3 | Teste em E9: toda `reward_rule` tem valor fixo | O teste de `rewards.ts` fica; a proteção ativa passa a ser `content:check` contra campos de acaso (I40) e o teste de propriedade de `tree_state`/`projectMap` |
| I7 | Gate RN-05 em `reward_rule` (fé nunca gera XP) | Gate ganha par na projeção: fato `confessional`, `estudo_fe` ou `pratica_fe` nunca faz nascer Galho, Folha nem acender parada. O Jardim de RN-16 continua local, sem contagem |
| RN-01 a RN-11 | Regras do ledger, teto de 50 XP, reconciliação, saldo | RN-01 ganha "nenhum fluxo grava XP no MVP". RN-02 a RN-10 ficam **suspensas com E9** (texto preservado, marcado "congelado"). O critério de **Lição concluída** de RN-02 continua ativo, porque alimenta Galho e Domínio; n o cita também em RN-14. RN-11 vira "o XP não aparece em nenhuma tela" |
| RF-14 | "+{n} XP", "Por que ganhei isso?", "Por hoje está ótimo." | Fim da Lição mostra Competências praticadas, Folha nova se houver e o fim natural. Sem número e sem teto diário visível |
| RF-28 CA1 | Modo calmo não mostra "XP" | Vira teste global: o texto "XP" não aparece em nenhuma tela, com ou sem Modo calmo (Nível 0, barato) |
| E9 | Economia de XP | **Suspensa**, não apagada. A projeção do mapa vai para E10, ao lado da Árvore, em `@evolum/economy/domain` (regra de fronteira 7) |
| Código já feito | `rewards.ts` e testes; schema `economy` com `reward_rule`, `reward_grant`, `ledger_entry`, `xp_balance`, `daily_xp`; XP em `lesson-end.tsx`, `me/page.tsx`, `profiles.tsx`, `mission-view.tsx`, `profile-db.ts`, `attempts.ts` | Domínio, schema e migrations **ficam**, congelados. As seis telas e chamadas locais **deixam de mostrar e de calcular** XP. Condições 1 a 6 acima; ADR `xp-congelado.md` |
| f I39 | "Vale o XP de qualquer Lição" | "Conta como qualquer Lição para Galho e Domínio; nada a mais" |
| f §3.6 | Brincar "fora do XP" | "Brincar, Explorar e rejogar não fazem a Árvore crescer nem dão tesouro novo" |
| f §3.8 | XP escondido de 6–12 | Cai: ninguém vê XP |
| b §6, §8A | Chefe vale 10 XP; "nenhuma mudança em XP, teto, ledger" | Cai; o chefe é Dia comum para a projeção |
| c tabela §4 e wireframe | `XpLines` por perfil | Cai |
| F-04/F-07 (acordo "XP igual por Lição e Revisão") | Vigente | Atualizar `decisoes-do-fundador.md`: XP congelado no MVP |
| §11 da spec | — | Acrescentar: "nenhuma tela de XP, nenhum fluxo que grave XP, nenhum relatório que o leia" |

**Risco novo:** sem XP, a Árvore é o único sinal de progresso, e qualquer contagem nela vira o placar. RN-18 já proíbe número e percentual no desenho; isso fica mais importante. Proponho que o teste de I5 inclua "nenhum número renderizado na Árvore e no mapa, fora da lista acessível".

### 3.2 Árvore como única progressão × mapa × Caderno

"A Árvore é a única progressão" (21:38) e "o mapa é a Árvore vista de longe" (resposta 3) só se sustentam juntos se o mapa **não tiver progresso próprio**. Regras:
- `projectMap` lê os mesmos fatos que `tree_state` e não guarda estado. "Parada feita" é o mesmo fato que faz nascer o Galho.
- Nenhum "mundo concluído" como selo, medalha ou contador. O fim do mundo é a ação fora da tela (f §3.5 item 4).
- O Caderno é **memória**, não progressão: sem número, sem lacuna (I41).
- I38 (mapa monotônico) e I5 (Árvore monotônica) viram um teste de propriedade só.

### 3.3 "Jardim e Árvore vistos de longe" × I44 e RN-16 (contradição não apontada)

Na spec, **Jardim** é termo de sentido único: o desenho que nasce da Camada de fé (RN-16; glossário). Se os mundos das Trilhas são regiões "do Jardim", três regras se chocam: I44/D2-J4 (fé não é mundo), I7 (fé sem progresso) e f §3.14 (mundos infantis sem fé). E o Mapa das Sefirot (I6) é uma árvore com regiões; um mapa que é "a Árvore vista de longe, com regiões" chega mais perto dele do que o arquipélago de f.

**Correção [F] (só de nome e de desenho, sem mudar a intenção):**
1. O mapa é **a Árvore e o terreno ao redor dela**, vistos de longe. Cada Trilha é uma região **do terreno**, não do Jardim.
2. O **Jardim** continua sendo o lugar da fé: visível (F-05 para adultos), sem paradas, sem Guardião, sem tesouro, sem acender (I44). É o "lugar de descanso" de d2, dentro da mesma imagem.
3. Disposição orgânica e assimétrica; número de regiões diferente de 10; nada de três colunas nem 22 ligações (f §2, checklist; [V `jewish`] antes de arte final).
4. n ajusta o glossário: "Mapa", "Região" (= mundo), "Jardim" (inalterado).

Se o fundador quis mesmo dizer "Jardim" no sentido da fé, a decisão muda F-05 e I44, e precisa de nova rodada com d2 e u. Não presumo isso.

### 3.4 Chefe: "o golpista" (x) × "nunca pessoa" (f, d2, r)

x tem um ponto forte: para o público da missão, o inimigo real é o golpe, e um chefe que ensina a desmontar o boleto falso serve ao fim melhor do que uma ponte de luz. f e d2 têm outro ponto forte: chefe-pessoa ensina a ver pessoas como inimigas, cria caricatura (de que rosto é o golpista?) e, para quem já caiu em golpe, põe vergonha na tela [H].

**Síntese que proponho [F]:** **o chefe é o golpe, não o golpista.** O Guardião do mundo adulto é a **armadilha a desmontar**: a mensagem urgente, o boleto com o código trocado, o contrato com a letra miúda. Sem rosto, sem nome de pessoa, sem grupo social reconhecível. Quem caiu em golpe nunca é tratado como tolo (I34, I24). Para Perfil de menor: 6–9, nenhum tema de golpe (r); 10–12, só "desconfie de quem pede senha ou foto" (r), e o chefe continua enigma; 13–17, golpes comuns sem sextorsão nem aliciamento até haver especialista (r). I39 ganha a frase "o Guardião pode representar uma armadilha ou fraude como mecanismo, nunca como pessoa".

### 3.5 Estilo em aberto: regras que valem para qualquer estilo

Não decido entre futurista e orgânico. As propostas em `projects/propostas/` devem ser julgadas contra estas regras, que **todos** os pareceres sustentam:

1. **Uma metáfora só** (resposta 3): qualquer estilo desenha a Árvore e o terreno; nenhum estilo cria um segundo mapa de progresso. Um "futuro bom" com horta, sol e bicicleta (c §2) cabe; uma nave ou cidade cromada sem Árvore não cabe.
2. **Orçamento no CI antes da primeira peça** (b §8.2): arte por Trilha ≤ 150 KB gzip, guia ≤ 12 KB, JS da moldura ≤ 15 KB [H]; RNF-01 e RNF-02 inalterados.
3. **Leitura clara nas telas de Lição**, em qualquer estilo (c #10): tema escuro com neon fino falha no sol em tela barata. A moldura pode ter estilo; a Lição é legível.
4. **Sem motor de jogo nem biblioteca de animação** (lista de b §8.1); só CSS, Web Animations e View Transitions, só `transform` e `opacity`; Modo calmo e `prefers-reduced-motion` zeram tudo.
5. **Sem brilho de cassino** (h): confete, moeda, baú com "?", som de caça-níquel, partículas de prêmio.
6. **Sem cadeado, névoa que esconde, silhueta de coleção** (I38, I41).
7. **Símbolo + nome + cor** em toda Trilha; vermelho e laranja reservados à ajuda; contraste verificado (c §3.6).
8. **Sem geometria das Sefirot** (§3.3 item 3).
9. **Arte original**, licença escrita; *Castle of Illusion* só como sensação [V jurídico].
10. **Jovem não é criança grande** (c): o estilo funciona para 13–17 e para adulto sem bichinho.
11. **Teste de escolha**: cada proposta é vista num Android de entrada, ao sol, com letra grande, por pelo menos um adulto do público real e uma criança da família [H]. O fundador decide; o teste informa.

### 3.6 Qual mundo primeiro (f × x × h × g)

f põe Raciocínio como primeira fatia jogável e Renovar a Mente sem Guardião. x pede a fatia vertical de **Contas** com chefe. h e g exigem a espinha adulta com data. As duas posições cabem se a fatia vertical tiver **duas portas do mesmo mapa**:
- **Região Renovar a Mente (adulto):** a fatia de 7 Dias já em construção + um Guardião-golpe (§3.4). É o que se mostra ao adulto do público real.
- **Região Raciocínio (criança e jovem):** Pitágoras, 5 paradas e Guardião-enigma, dos Templates existentes.
- **Perguntar (Sócrates):** sob a regra de corte de 3 semanas (f).

Isso faz a espinha adulta ganhar a mesma "cara de jogo" que as crianças, que é o teste H-J6 de a e o "jornada sóbria × jogo" de h, e responde a g contra a deriva. [F]

### 3.7 Governança: degraus de g com o conteúdo de f

| Degrau | Quando | Conteúdo (consolidado) |
|---|---|---|
| **A — mínimo** | Antes da primeira sessão com criança no app | I35 (rede) com teste; `family_mode` desligado em produção com teste; build sem DSN do Sentry; I36 com texto revisado por **psicólogo com CRP de infância** (sem exceção); I37 com "emoção" (D6), conferido à mão por dois adultos; I39 e I40 no código; I47 (PIN); falas conferidas contra a lista de d2, d3, r (checklist); termo dos pais de cada criança e assentimento por outro adulto; pré-registro de 1 página com §6.1 de g e data de fim; guia do adulto de 1 página; segundo observador em parte das sessões; **um** ADR (`perfis-de-menores.md`); I17 reescrito assinado |
| **A′ — sobrinhas** | Antes de qualquer criança de outro responsável, mesmo da família | Conferência jurídica rápida (ECA, LGPD art. 14, Lei 15.211/2025, ANPD) [V]. g argumenta que, para as filhas em casa, o uso particular tende a ficar fora da LGPD (art. 4º, I) [V]; aceito como hipótese a conferir, não como portão |
| **B — fora da família** | Antes de qualquer criança de fora | Lint Nível 0 de I37, I40, I42; revisor `history` nomeado; pedagogo de anos iniciais; nova rodada curta com r e h; parecer jurídico completo |
| **C — público** | Antes do público | Todo o resto de f §2 e §7.1; ADRs restantes; arte final no orçamento; política de IA no ateliê; modo "sem moldura" (g §3.4) |

### 3.8 Pontos cegos desta rodada

1. **Aparelho compartilhado.** O Perfil criança vive no celular do adulto. Se o adulto usa Conta no mesmo aparelho, I35 tem de valer com a Conta logada em outro Perfil (sincronização do adulto nunca leva nada do menor). f cita `authed.ts`; o teste E2E deve ter esse cenário explícito.
2. **Revelação ao responsável.** f §3.8 diz o que o responsável vê. Falta dizer o que acontece quando a criança vira adulta ou quando o aparelho troca de dono: apagar o Perfil de menor deve ser simples e completo [H].
3. **Igualdade entre as crianças da família.** Irmãs e primas no mesmo aparelho: o seletor de Perfil não pode mostrar nada do progresso de outro Perfil (I41 cobre telas; falta o seletor).
4. **Raça e diversidade do elenco.** A companheira brasileira fictícia resolve parte (g pede que seja protagonista, não ajudante: concordo). O desenho dela precisa de olhar de alguém de fora da família [H].
5. **Capacidade.** Com o XP congelado, sobra trabalho de projeção e de texto. A regra de corte de f continua; a primeira candidata a corte é Perguntar, depois Explorar e Brincar (g §7.3).
6. **Documentos de origem.** `00-pergunta-e-decisoes.md` tem, no item 3 das respostas, "orgânico, não futurista", e logo acima a nota que o deixa em aberto. Quem ler só o item 3 vai construir o estilo errado. n deve citar a nota, não o item.

---

## 4. Manter, cortar, corrigir

### 4.1 Manter

- I17 reescrito (Conta e público 18+; menor só local, com `family_mode`, desligado em produção).
- I35, I36, I38, I40, I41, I42, I43, I44, I45, I46, I47, com os ajustes de §4.3.
- "Querer, sim; precisar, não" e "prazer dentro, nenhum anzol fora", com o teste da moldura de g.
- Teste familiar como bancada; dado da família não conta para F-15 nem para captação.
- Taxonomia única de faixa: `child_6_9`, `child_10_12`, `teen_13_17`, `adult`.
- Tesouro = ação fora da tela + página do Caderno, por conclusão.
- Elenco: Pitágoras, Sócrates e uma companheira brasileira fictícia **protagonista** (g); figuras bíblicas nunca guias [D2].
- Mundos infantis sem Bloco de fé até haver revisão [D2].
- Correções de p (f §6.4), que podem começar já.
- Ajuda infantil em tela única (r), com contatos conferidos [V].
- Os gatilhos datados de g (D-1 a D-6) e os critérios de parada P-1 a P-6.

### 4.2 Cortar ou adiar

- **Congelar (decisão do fundador):** XP na tela, gravação de XP, ledger, saldo, teto diário, reconciliação; E9 suspensa. O código e o schema ficam.
- **Cortar:** "papel e luz" e "orgânico" como decisões; viram candidatas.
- **Cortar:** "o ledger como métrica interna" em qualquer formulação.
- **Adiar:** Template composto (f já adia), Explorar e Brincar (g: depois do teste da moldura), seis dos sete ADRs (fica `perfis-de-menores.md` e o novo `xp-congelado.md`), visitantes brasileiros, Hipátia/Pascal, Camada de fé infantil, contadora de histórias, música, Círculo como jogo de mesa (x §8: boa ideia para a fase do Facilitador, não para o teste).
- **Adiar:** "nomear emoções" para criança (r) até CRP e nova decisão [F].

### 4.3 Corrigir antes de especificar (para n)

1. Aplicar §3.1 inteira (XP fora da tela e congelado): I16 com a frase nova, I3 e I7 com par na projeção, RN-01 a RN-11 marcadas, RF-14, RF-28 CA1 global, E9 suspensa, §11 acrescido, f I39, §3.6, §3.8, b §6, c `XpLines`, e as seis condições de congelamento.
2. I37: acrescentar "emoção" (D6) e "golpes" para `child_6_9`.
3. I39: "Guardião é problema ou armadilha, nunca pessoa" (§3.4).
4. I46: teste sobre `projectMap` e `tree_state`, não `rewards`.
5. I38 + I5: um teste de propriedade só; nenhum número renderizado na Árvore e no mapa fora da lista acessível.
6. Glossário: Mapa, Região, Jardim (§3.3); Guardião; Tesouro; Caderno; Companheira; fala imaginada; Modo família; teste familiar.
7. Estilo: substituir toda menção a "papel e luz", "futurista" e "orgânico" como decisão pelas regras de §3.5.
8. I36 e a frase "leva a um adulto": redigir como orientação na tela única, nunca como passo anterior aos números.
9. Corrigir as inconsistências de §1.3.
10. Missão: frase "O Evolum pode ser uma alegria, nunca uma dependência" só depois de [F].

---

## 5. O que g acrescentou a f, e como integrar

| Acréscimo de g | Integração |
|---|---|
| Teste da moldura (com e sem moldura, mesma parada) | Entra no pré-registro do teste familiar; custo é uma flag local. Decide o orçamento de arte (V-1) |
| Alegria fica; andaime (mecânicas) tem data | Aceito. O "modo sem moldura" ao concluir um mundo entra antes do público (Degrau C) [F] |
| Ledger só como mecanismo | Resolvido pelo fundador: congelado, sem gravar e sem leitor. Não há mecanismo que precise dele hoje (§0 item 3) |
| FJ-10 como condição de P9; gatilhos D-1 a D-6 | Aceito. D-5 (06/03/2027) é a data mais importante desta rodada |
| Três degraus de governança | Aceito com o ajuste das sobrinhas (§3.7) |
| Leitura dos resultados por alguém de fora antes do fundador | Aceito; vai para o pré-registro |
| Decidir agora qual propósito ganha a hora | [F], com recomendação: a escola de adultos |
| Pivô honesto: separar projetos se o jogo infantil vencer | Aceito como acordo (§7) |
| Ouvir pais de outra fé e sem religião antes de concluir sobre fé infantil | Aceito; condição de FJ-05 |
| Conversa com um adulto do público real na mesma semana do papel com as filhas | Aceito; é a ação mais barata contra a deriva |

f e g não se contradizem no mérito. g contesta a **ordem** e o **peso**, como em 29/11. As duas críticas cabem no desenho de f.

---

## 6. A voz do D2

- d2 sai desta rodada com quase tudo adotado (f §10). O XP fora da tela **reforça** d2: menos placar, mais dom ("o mundo dado antes de ser jogado").
- **Ponto novo para d2:** a contradição de §3.3. Se o mapa fosse "o Jardim" no sentido da spec, a fé viraria mundo do jogo, o que D2-J4 proíbe. A correção de nome protege a regra que d2 escreveu.
- **Chefe-golpe (§3.4):** compatível com D2-J1 ("problema, nunca pessoa"), desde que sem rosto e sem vergonha para a vítima. d2 deve confirmar [D2].
- **Pascal cedo:** g concorda com o adiamento só no teste, não depois. Eu também. Registro como pendência da fase 2.
- **Fé infantil:** a opção do responsável (FJ-05) só depois de ouvir pais de outra fé e sem religião (g). d2 não tratou a amostra; acrescento.

---

## 7. Acordos finais desta rodada

Numerados como **AJ** (acordos do jogo). [F] marca o que precisa de ratificação escrita.

1. **AJ-01** I17 é reescrito, não revogado: Conta e produto público 18+; Perfil de menor só no aparelho, criado de um Perfil adulto, com `family_mode`, desligado em produção. [F]
2. **AJ-02** Um app só; o tipo de Perfil decide o que aparece (resposta 1).
3. **AJ-03** Perfil de menor não gera nenhuma requisição com dado dele (I35), também com uma Conta adulta no mesmo aparelho.
4. **AJ-04** Conteúdo de menor exclui crise, violência, perdão, luto, corpo **e emoção** (resposta 1); golpes fora para 6–9. [F] para reabrir emoção com CRP.
5. **AJ-05** "Preciso de ajuda agora" para todas as idades, offline, sem login, sem personagem, sem registro, em tela única que orienta a procurar um adulto **e** mostra os números na mesma tela. [F] na leitura de "leva a um adulto".
6. **AJ-06** XP fora da tela para todos; nenhum fluxo novo grava XP; schema `economy`, migrations e `rewards.ts` congelados; E9 suspensa; a Árvore é a única progressão visível (decisão do fundador, 06/12). O congelado não tem leitor; se voltar, volta por decisão, nunca como métrica interna.
7. **AJ-07** O mapa é a Árvore e o terreno ao redor vistos de longe; cada Trilha é uma região; o mapa não tem progresso próprio. [F] no nome
8. **AJ-08** O Jardim continua sendo o lugar da fé, sem paradas, Guardião, tesouro nem progresso (I44). [F] se a intenção era outra
9. **AJ-09** O estilo visual é do fundador; vale qualquer estilo que cumpra as 11 regras de §3.5. [F]
10. **AJ-10** Guardião: problema ou armadilha, nunca pessoa, povo, pecado, emoção, demônio ou figura bíblica; sem vidas, tempo, derrota ou perda; pode ser pulado.
11. **AJ-11** No mundo adulto, o Guardião pode ser **o golpe** (mecanismo), nunca o golpista (pessoa). [F]
12. **AJ-12** Tesouro e descoberta: fixos, anunciados, por conclusão, iguais para todos; o tesouro é ação fora da tela + página do Caderno.
13. **AJ-13** Caderno sem lacuna, sem "X de Y", sem comparação entre Perfis (inclusive no seletor de Perfil).
14. **AJ-14** Brincar, Explorar e rejogar não fazem a Árvore crescer nem dão tesouro novo; e ficam para depois do teste da moldura.
15. **AJ-15** "Querer, sim; precisar, não": prazer dentro da atividade, nenhum anzol fora (I46). Nenhuma métrica de uso é sucesso, em nenhum relatório. [F] na frase da missão.
16. **AJ-16** Personagens: falas escritas e revisadas, com camada declarada (`source`, `biographical`, `imagined`); nenhuma IA; nenhum personagem em ajuda, crise ou fé; figuras bíblicas nunca guias [D2].
17. **AJ-17** Elenco do teste familiar: Pitágoras, Sócrates e uma companheira brasileira fictícia **protagonista**. [F] nome e perfil.
18. **AJ-18** Mundos infantis sem Bloco de fé até revisão; FJ-05 só depois de ouvir pais de outra fé e sem religião. [D2] [F]
19. **AJ-19** Três regiões: Renovar a Mente (adulto, com Guardião-golpe), Raciocínio (Pitágoras), Perguntar (Sócrates, sob corte). Matriz só como metadado. [F]
20. **AJ-20** Uma taxonomia de faixa (`child_6_9`, `child_10_12`, `teen_13_17`, `adult`); a idade nunca vai a URL, evento ou nome de pack.
21. **AJ-21** O registro (idade) nunca rebaixa nem eleva a matemática (p).
22. **AJ-22** Teste familiar é bancada: gera hipóteses e corrige defeitos; não confirma nada sobre o público real; não conta para F-15; nunca vai para captação (D-3).
23. **AJ-23** O teste familiar tem data de fim, pré-registro, segundo observador e leitura por alguém de fora antes do fundador.
24. **AJ-24** A espinha adulta e a fase 0 têm data: 5 a 8 adultos do público real na mesma build são condição de P9; D-5 (06/03/2027) pausa todo desenvolvimento novo se nenhum adulto do público real tiver usado uma Lição. [F]
25. **AJ-25** Governança em degraus A, A′, B, C (§3.7).
26. **AJ-26** Se o que vencer for o jogo familiar, o pivô é por decisão escrita (separar projetos), nunca por gravidade. [F]
27. **AJ-27** Protótipo de papel já, dos dois lados (filhas e um adulto do público real), sem código e sem portão.

### 7.1 Acréscimos propostos à constituição e à missão

- Missão, item 5, nova frase: "O Evolum pode ser uma alegria, nunca uma dependência." [F]
- Constituição: "Nenhuma criança é dado. O que uma criança faz no Evolum fica no aparelho da família." [F]
- Constituição: "O progresso se vê numa árvore que só cresce; nenhum número mede a pessoa." [F]

---

## 8. Pendências (ordenadas pelo que bloqueia primeiro)

1. **f e g foram escritos antes da decisão sobre o XP.** O que muda está em §3.1: schema `economy` (cinco tabelas) e `rewards.ts` congelados, E9 suspensa, I16 com frase nova, I3 e I7 com par na projeção, RN-01 a RN-11 marcadas, RF-14, RF-28 CA1, f I39, I46, §3.6 e §3.8, b §6 e §8A (chefe valendo 10 XP), c (`XpLines`, tabela por perfil) e seis arquivos de `apps/web` que deixam de mostrar e calcular XP. Responsável: b (regra de `dependency-cruiser` e ADR `xp-congelado.md`), n (texto). **Bloqueia a Revisão 3.**
2. ~~Confirmação do XP pelo fundador~~ **Fechada** (06/12: congelar, não remover).
3. **Nome do mapa × Jardim** (FJ-21). Bloqueia o protótipo, porque o protótipo desenha o mapa.
4. **f e g não leram x.** Chefe-golpe, "primeiro minuto não é prova" (compatível com f §3.12), Círculo como jogo de mesa e diretor de jogo precisam de lugar na Revisão 3 (§3.4, §4.2, §9).
5. **Propostas visuais** em `projects/propostas/` julgadas contra §3.5. Bloqueia arte, não o protótipo de papel.
6. **Psicólogo com CRP de infância nomeado** e textos da ajuda 6–12 e 13–17. Bloqueia a primeira sessão com criança.
7. **Termos e assentimento**; conferência jurídica rápida antes das sobrinhas.
8. **Pré-registro** com teste da moldura, H-J1 a H-J7, P-1 a P-6, V-1 a V-5, D-1 a D-6, data de fim e leitor de fora.
9. **Parceiro para os 5 a 8 adultos do público real** (FJ-10). Bloqueia P9.
10. **ADR `perfis-de-menores.md`** e **ADR `xp-congelado.md`** (b).
11. **Revisão 3 (n)** e **verificação (o)**, com as correções de §4.3.
12. Atualizar `docs/foundation/decisoes-do-fundador.md` (F-04/F-07, F-05 para menores se aprovado, novas F) depois da assinatura.
13. Revisores novos (FJ-08): pedagogo de anos iniciais, `history`, educador cristão de crianças.
14. d2 confirma o chefe-golpe e a correção do Jardim.
15. Rodada curta futura sobre a fase 0 com adultos (g: a próxima rodada não deveria ser sobre crianças).

---

## 9. Lista final de decisões [F]

Deduplicada a partir de FJ-01 a FJ-18 (f), das recomendações [F] de g, das respostas do fundador e de x. Mantenho a numeração FJ de f onde existe; FJ-19 em diante são novas.

**Legenda de bloqueio:** **P** = bloqueia o protótipo (papel e build de bancada sem Perfil de menor); **C** = bloqueia a primeira sessão com criança no app; **Pub** = bloqueia só o público. Prioridade 1 = decidir esta semana.

| Pri. | # | Decisão | Recomendação do conselho | O que bloqueia | P | C | Pub |
|---|---|---|---|---|---|---|---|
| 1 | **FJ-01** | Assinar as decisões de 06/12, as três respostas e a leitura de I17 | Reescrever I17 (não revogar): Conta e público 18+; menor só local com `family_mode` desligado em produção | P0, P5, todo código de menor | | ● | ● |
| — | **FJ-19** (nova) | XP | **Fechada pelo fundador (06/12):** fora da tela para todos, nenhum fluxo grava, schema e `rewards.ts` congelados, E9 suspensa. O conselho acrescenta só as seis condições de §3.1 | — | | | |
| 1 | **FJ-21** (nova) | "Jardim" no mapa: terreno da Árvore ou espaço de fé? | Mapa = Árvore e terreno; Jardim continua lugar de fé sem jogo (§3.3) | Desenho do mapa, glossário | ● | ● | ● |
| 1 | **FJ-03** | Trilhas iniciais e primeira fatia | Três regiões; Renovar a Mente **com Guardião-golpe** para adultos; Raciocínio primeira para crianças; Perguntar sob corte (§3.6) | P7, protótipo | ● | ● | ● |
| 1 | **FJ-02** | Idades, número de participantes, idade mínima | Informar idades; 6+ só no modo "junto" com áudio pronto, senão 8+; abaixo de 6, fora | Registros de conteúdo, áudio | ● (registro do papel) | ● | ● |
| 1 | **FJ-23** (nova; g) | Qual propósito ganha a hora quando faltar tempo | A escola de adultos | Plano, gatilhos | ● | | |
| 1 | **FJ-15** + **FJ-10** + g D-1 a D-6 | Ordem do plano, prazo, controle com público real e gatilhos | Pausar E7 a E9 até P9 com data; 5 a 8 adultos do público real como **condição** de P9; D-5 em 06/03/2027 | Todo o plano; P9 | ● | | |
| 2 | **FJ-20** (nova) | Estilo visual | Escolher entre as propostas de `projects/propostas/` com as 11 regras de §3.5 e o teste no Android de entrada | P6 (arte); não bloqueia papel | | ● (build com arte) | ● |
| 2 | **FJ-22** (nova; x) | Chefe-golpista | **O golpe, não o golpista**: armadilha sem rosto, só adulto; enigma para criança | Conteúdo do Guardião adulto | ● (mundo adulto) | | ● |
| 2 | **FJ-24** (nova) | Emoção no Perfil criança (resposta 1 × r) | Fora no teste familiar, como disse o fundador; reabrir só com CRP | I37, P7 | | ● | ● |
| 2 | **FJ-25** (nova) | Leitura de "a ajuda leva a um adulto" | Tela única com a frase de adulto de confiança **e** os números, nunca um passo antes (r, f §3.1) | I36, P5 | | ● | ● |
| 2 | **FJ-08** | Revisores novos | Psicólogo com CRP de infância (portão C); pedagogo de anos iniciais, revisor `history`, educador cristão de crianças (portões B e Pub) | P5, P7, publicação | | ● (CRP) | ● |
| 2 | **FJ-09** + g | Teste familiar: duração, limiares, observador, build, teste da moldura, leitor de fora | 3 a 4 semanas sem prorrogação; pré-registro com teste da moldura; segundo observador; leitura por alguém de fora antes do fundador; build de preview restrito | P8 | | ● | |
| 2 | **FJ-17** | Jurídico | Conferência rápida antes das **sobrinhas** (g: não antes das filhas [V]); parecer completo antes de qualquer criança de fora | P8 com sobrinhas | | ● (sobrinhas) | ● |
| 2 | **FJ-12** | Tempo de sessão de menores | Sugestão ajustável pelo responsável, só no aparelho; 6–9: uma parada por sessão | P5 | | ● | |
| 2 | **FJ-26** (nova; g) | Governança em degraus | Adotar A, A′, B, C (§3.7) no lugar dos dez portões de f §7.1 | P8 | | ● | |
| 3 | **FJ-04** | Frase da missão | "O Evolum pode ser uma alegria, nunca uma dependência." + critério operacional de c (fechar e voltar daqui a um mês) | Revisão 3, checklist | | | ● |
| 3 | **FJ-06** | Elenco | Pitágoras, Sócrates, companheira brasileira fictícia **protagonista** (nome, idade, aparência a definir) | P7 | ● (papel usa a companheira) | ● | ● |
| 3 | **FJ-18** | Quem escreve o conteúdo | Alguém além do fundador (família ou editor); primeira chance concreta de F-17 | P7 em escala | | | ● |
| 3 | **FJ-13** | Prova de porta × §11 item 15 | Confirmar: 3 Itens fixos, opcionais, sem nota, parando no 2º erro, não são teste adaptativo | P5 | | ● | |
| 3 | **FJ-14** | Morte de Sócrates | Fora no teste familiar; para jovens, só com r | P7 (Perguntar) | | ● (se Perguntar entrar) | |
| 3 | **FJ-05** [D2] | Fé para menores: responsável escolhe? | Sim, só para menores, **depois** de ouvir pais de outra fé e sem religião; enquanto isso, mundos infantis sem fé | Camada de fé infantil | | | ● |
| 3 | **FJ-07** [D2] | Figuras bíblicas e rosto da fé | Nunca figuras bíblicas como guias; contadora de histórias fictícia depois do teste | Camada de fé infantil | | | ● |
| 3 | **FJ-11** | Indicador de deriva | 60% do esforço para P1–P4, revisão mensal por alguém de fora; com g: revisão já no primeiro mês abaixo, pausa no segundo | Governança | | | ● |
| 3 | **FJ-16** | Arte e orçamento | Ilustrador com licença escrita; política de IA no ateliê antes da primeira encomenda; protótipo em papel antes | P6 | | | ● |
| 4 | **FJ-27** (nova; x §9) | Diretor de jogo com palavra final sobre a sensação | Adiar até depois do teste da moldura; se vier, subordinado aos invariantes e à missão, sem poder sobre métricas | Arte e mecânica | | | ● |
| 4 | **FJ-28** (nova; g §3.4) | Modo "sem moldura" ao concluir um mundo | Sim, antes do público, oferecido e nunca imposto | Degrau C | | | ● |

**Resumo de bloqueio:** o **protótipo de papel** precisa só de FJ-21, FJ-03, FJ-23, FJ-15/10 (data) e, para o mundo adulto, FJ-22; e as idades (FJ-02) e a companheira (FJ-06) para desenhar. A **primeira sessão com criança** precisa de FJ-01, FJ-02, FJ-08 (CRP), FJ-09, FJ-12, FJ-13, FJ-24, FJ-25, FJ-26, FJ-17 (se houver sobrinhas) e FJ-20 só se o build tiver arte. O **público** precisa de todas.

---

## 10. Vozes que faltaram

| Voz | Por que faria falta | Bloqueia? |
|---|---|---|
| **d1** (cabalista) | Com "o mapa é a Árvore vista de longe, com regiões", o risco de lembrar a Árvore das Sefirot aumentou em relação ao arquipélago de f | Não bloqueia protótipo nem teste familiar (não há conteúdo sefirótico, e o Mapa das Sefirot segue atrás da flag). **Bloqueia arte final pública**: o revisor `jewish` confere o desenho (I6, F-13) |
| **q** (comunicação) | Guardião de filosofia, erística em família, como a companheira conversa | Não bloqueia. Recomendada antes de Perguntar entrar no teste; necessária antes do público |
| **u** (contemplativo) | O Jardim como lugar de descanso, sem jogo; silêncio contra o encanto | Não bloqueia o teste (mundos infantis sem fé). Necessária antes da Camada de fé infantil e de qualquer mudança no Jardim (FJ-21) |
| **Pedagogo de anos iniciais** | p é matemático; registro 6–9, leitura, áudio, tempo de atenção | Não bloqueia o protótipo; **fortemente recomendado antes de C** para o registro 6–9; **bloqueia Pub** (Degrau B) |
| **Jurista de direito da criança** | ECA, LGPD art. 14, Lei 15.211/2025, termo e assentimento | **Bloqueia C para as sobrinhas** (outros responsáveis) e **bloqueia Pub**. Para as filhas em casa, g sustenta que não; aceito como [V] |
| **O público real** (5 a 8 adultos) | É a voz que nenhuma rodada ouviu (g, contradição 2) | **Bloqueia P9** e qualquer expansão infantil (AJ-24). É a ausência mais grave |
| **Designer de jogo dentro do conselho** | x foi escrito pelo assistente, fora das skills; trouxe pontos que o conselho não tinha | Não bloqueia. Se FJ-27 vier, entra como voz, não como dono |

---

## 11. Síntese

A rodada está de acordo no que protege a pessoa, e a criança fica no aparelho da família. O que não está de acordo é o que chegou depois dos pareceres: o XP fora para todos, a metáfora única e o estilo em aberto. Os três apontam para o mesmo lado. Menos placar, um símbolo só, e o fundador escolhe o rosto. A Árvore nunca precisou do XP, então tirá-lo da tela e congelá-lo não custa sentido; basta que o congelado não tenha leitor. Falta corrigir um nome ("Jardim") para a fé não virar fase de jogo. Falta também trocar "golpista" por "golpe", para nenhum rosto virar inimigo. O resto é calendário: papel com as filhas e com um adulto do público real nesta semana, data para a espinha adulta, e leitura de fora antes de o pai julgar o próprio teste.
