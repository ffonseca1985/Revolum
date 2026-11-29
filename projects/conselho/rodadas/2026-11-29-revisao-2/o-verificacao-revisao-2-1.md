# Parecer (o): Quarta verificação, sobre a Revisão 2.1 da especificação

> Papel: engenheiro de sistemas sênior que vai construir o MVP. Data: 29/11/2026.
> Li `n-especificacao-implementacao.md` §16 e conferi cada linha contra o corpo do documento (glossário, I11, I22, RF-10, RF-16, RF-23, RF-24, RF-32, RF-38, RF-40, RF-41, RN-26, RN-39, RN-54, RN-70, RN-76, RN-78, RN-88, RN-93, RN-94, RN-100 a RN-108, §7.1, §8.2, §8.4, §8.6, §8.7, §8.10, §12.2 e as etapas E0 a E19). Base: meu parecer anterior `o-verificacao-revisao-2.md` e `decisoes-fundador.md`.
> As decisões do fundador são definitivas. Este parecer não as reabre.
> Severidade: **bloqueante** (impede a etapa), **importante** (muda regra ou teste), **menor** (texto, forma).

---

## Veredito em uma página

**Pronto para implementar.**

1. **Os 17 itens da terceira verificação:** 7 importantes e 10 menores estão no corpo do texto, com teste e etapa, e não só no registro. Um deles (R2-I2) foi resolvido de um jeito que deixa uma janela aberta, e outro (R2-I1) traz uma justificativa que não se confirma. Ver R21-I2 e R21-I3.
2. **Decisões do fundador:** nenhuma regressão. A regra fundamental (I34), F-03, F-05 e F-06 continuam coerentes. A Revisão 2.1 não reabriu nada.
3. **Problemas novos:** nenhum bloqueante, **4 importantes** e **6 menores**. O mais sério é de modelo de dados: `mission` tem `UNIQUE (path_id, day_number)`, e o substituto de `techne` do Dia 16 traz uma Missão de outro código para o mesmo Dia. **O interruptor `forgiveness_enabled: false` e a suspensão em 48 h (RN-105) quebram o `content:import`**, justamente no caminho de segurança. É ajuste de constraint, a fazer antes de fechar E2.
4. **Etapas:** **E0 a E4 começam já** (E2 com R21-I1 antes do "Pronto quando"; E4 com R21-I4). **E5** começa quando os ADRs de renderização e observabilidade estiverem escritos. E6 a E17 seguem em sequência, com os ajustes da tabela de §6. E18 e E19 continuam travadas por pessoas (F-10, F-12), não por código.

---

## 1. Meu entendimento do que a Revisão 2.1 muda no que eu construo

- **Perdão e servidor.** Com Conta, o servidor conhece o Dia 16 como conhece qualquer Dia: número, tentativa dos Itens `knowledge` e Status de `d16.carta`. Fica só no aparelho: escolha do Portão, carta, telas do Protocolo P, Bloco opcional e check-in. A lista de ids sensíveis do E2E de I11 exclui `lesson_day`, `lesson_hash`, `item_ref`, `competency_code` e `mission_code`. A RN-101 regra 11 proíbe "perdao" nesses identificadores. O Dia 16 não tem áudio humano (regra 14 do lint).
- **Tela Hoje.** Um Dia com `content_warning` deixa de ser sugerido quando algum Dia de número maior está concluído, sem gravar nada novo.
- **Sincronização.** `profile_started_at` vai depois de qualquer ligação que envia fila; o servidor grava `LEAST(...)`; com valor nulo, não há limite inferior.
- **TTS.** Só voz com `localService === true`; se não houver, o áudio humano; se também não houver, o botão fica indisponível com frase fixa.
- **Página de RF-40.** A assinatura passa a ser por bloco: "Na Bíblia" (EVG + LS) e "Na tradição judaica" com a frase de origem (JUD + EVG, só com a flag ligada).
- **Painel e métricas.** `lesson_version.sensitive_topic` tira o Dia 16 do painel do Facilitador (nem conclusão nem Missão) e a Missão de `mission_rates`.
- **Lint de Sefirot.** Não existe mais `grep` em E0. Vale só o lint RN-94, que olha texto de interface e campos de texto de conteúdo.
- **Menores.** O Portão substitui o check-in. A ajuda aberta pelo Portão (`from: safety_gate`) tem o botão "o que perdão não é". RN-88 aceita exceção por bloco para "abrir" e "meta". Há guarda na área `facilitador/`. Turmas de 5 a 9 pessoas mostram uma frase fixa. `revoked_at` é gravado em `participacao_turma`. O substituto do Dia 16 existe como fixture. `estudo_fe` foi redefinido.

Estimativa: sem mudança (+1 a 2 semanas sobre os 10 a 16 da F-12). Os ajustes deste parecer custam dias, não semanas.

---

## 2. Conferência item a item

| # | Situação | Conferido em | Observação |
|---|---|---|---|
| R2-I1 | **Resolvido**, com uma justificativa errada | I11 (limite declarado), I22, RN-101 regras 11 e 14, RN-102, §8.6 item 4 e "Testes", §8.10, E11, E16 | I11 e P10 agora passam juntos. Mas a frase "nem o Visitante faz ao servidor um pedido [...] que diga que abriu o Dia 16" (RN-100) não se confirma: a navegação para `/dia/16` também é um pedido. Ver **R21-I3** |
| R2-I2 | **Parcial** | RN-26, P1, E6, E13 | O caso testado (pular o 16, concluir o 17, ver o 18) funciona. Entre pular o 16 e concluir o 17, a tela Hoje volta a sugerir o 16. Ver **R21-I2** |
| R2-I3 | **Resolvido** | RN-76, §7.1, §7.2, §8.4, E8 | `LEAST` só desce. O texto declara que uma data forjada pode baixar o limite e que o impacto é baixo, porque o XP é uma vez por Dia. Aceito |
| R2-I4 | **Resolvido** | RF-10 CA2, E6, E17, E-05 | A ordem (áudio humano, voz local, indisponível) está certa. O Dia 16 usa só voz local ou fica indisponível |
| R2-I5 | **Resolvido** | RF-16, RF-40 CA5, RN-54, RN-93, E10 | Texto coerente nos quatro lugares. Falta dizer onde mora o conteúdo da página. Ver **R21-I4** |
| R2-I6 | **Resolvido** | §7.1 `sensitive_topic`, RF-32 CA7, RF-38 CA4, RN-70 (f), E4, E14, E15 | O painel é mais restrito que as views, o que está certo. Detalhe da junção em R21-M5 |
| R2-I7 | **Resolvido** | E0 "Pronto quando", E1, RN-94, E4 (fixtures) | O teste que quebrava no primeiro dia não existe mais. Escopo: ver R21-I4 |
| R2-M1 | **Resolvido** | RF-24, RN-100, E11 | — |
| R2-M2 | **Resolvido** | RF-23 CA7, RN-100 item 2, E11 | — |
| R2-M3 | **Resolvido** | RN-88, E4 | "pontos" com exceção continua recusado; há fixture |
| R2-M4 | **Resolvido** | RF-32 CA8, §8.7 item 8, E7, E14 | — |
| R2-M5 | **Resolvido** | RN-76, §8.4, E8 | `origin` é registrado em toda tentativa |
| R2-M6 | **Resolvido** | RN-103, E13 | Pequena divergência com a coluna de I22: ver R21-M2 |
| R2-M7 | **Resolvido** | RF-32 CA1, RN-70 (g), E14, E-17 | — |
| R2-M8 | **Resolvido** | RN-78, E14 | Vale também para quem sai da Turma |
| R2-M9 | **Resolvido**, mas revelou um furo | RF-41 CA5, E11, E-01 | Ao virar fixture, o substituto expõe R21-I1. RF-41 ficou com CA fora de ordem (R21-M3) |
| R2-M10 | **Resolvido** | Glossário (Regime) | — |

---

## 3. Problemas novos

### Importantes

**R21-I1. O substituto do Dia 16 não cabe em `mission`: o interruptor de segurança quebra o import. Etapa: E2 (constraint) e E4 (import), antes de fechar E2.**
- **Onde:** §7.1 `mission`: `UNIQUE (code)` e `UNIQUE (path_id, day_number)`. RN-39: "código estável ligado ao Dia". RN-105: com `forgiveness_enabled: false`, "o build troca o Dia 16 pelo substituto de `techne`". RF-41 CA3 e CA5, P13.
- **Problema:** `d16.carta` já ocupa `(renovar-a-mente, 16)`. O substituto de `techne` tem outra Missão, com outro código (o código não pode ser `d16.carta`, porque o sentido mudaria e a RN-39 exige código estável). Quando o build troca o Dia 16, o `content:import` tenta inserir a segunda Missão do Dia 16, viola `UNIQUE (path_id, day_number)` e o deploy falha. Isso acontece no pior momento: na suspensão em até 48 h depois de um relato de uso da Lição contra uma vítima. O mesmo vale para qualquer troca de Dia por substituto (§9.3, "Substitutos já previstos").
- **Proposta:** tirar `UNIQUE (path_id, day_number)` de `mission`. A Missão **ativa** de um Dia é a que tem `mission_version` ligada à `lesson_version` publicada (a ligação já existe). `mission.code` continua único e estável. `mission_log` e as Raízes antigas de `d16.carta` ficam como estão (I5: a Árvore não regride). RN-39 passa a dizer: "um Dia pode ter mais de uma Missão ao longo do tempo; só uma está ativa por versão". Testes: em E2, duas Missões com o mesmo `(path_id, day_number)` e códigos diferentes gravam; em E4 (P13), importar com `forgiveness_enabled: true`, depois `false`, depois `true` não falha e não duplica nada; em E10, as Raízes de `d16.carta` continuam depois da troca.

**R21-I2. Depois de "Pular sem perda", a tela Hoje volta a sugerir o Dia 16 até o Dia 17 ser concluído. Etapa: E6.**
- **Onde:** RN-26 (exceção R2-I2: "não é sugerido se algum Dia de número maior **já está concluído**"; "quem chega ao Dia 16 em ordem o vê sugerido **uma vez**"); RN-100 item 1; P1.
- **Problema:** quem toca "Pular sem perda" ou "Hoje não" no Dia 16 ainda não concluiu nenhum Dia maior. Pela regra, a tela Hoje continua com o botão grande "Dia 16" toda vez que o app abre. A tela Hoje não oferece caminho até o Dia 17: a pessoa tem de descobri-lo em Aprender. A promessa "o vê uma vez" é falsa nessa janela, que pode durar dias, e é ali que a pessoa que pulou mais precisa de não ser pressionada. O teste P1 não pega o caso, porque conclui o Dia 17 antes de olhar a tela Hoje.
- **Proposta (sem gravar nada, RN-102):** quando o Dia sugerido tem `content_warning`, a tela Hoje mostra **dois botões do mesmo tamanho**: o Dia com aviso e o Dia seguinte ("Dia 16" e "Dia 17"), sem texto de pendência. "Pular sem perda" leva direto à tela do Dia seguinte. A exceção de RN-26 continua como está. Teste em E6 (com a fixture de `content_warning`): depois de "Pular sem perda", com o Dia seguinte ainda não feito, a tela Hoje mostra os dois Dias com o mesmo peso visual e o IndexedDB não tem registro novo. Corrigir "o vê sugerido uma vez". Confirmar com PSI em E-24.

**R21-I3. Abrir `/dia/16` também é um pedido ao servidor, inclusive para o Visitante. Etapa: E5 (service worker) e E6.**
- **Onde:** RN-100 ("Assim, nem o Visitante faz ao servidor um pedido de áudio que diga que abriu o Dia 16"); §16.1 R2-I1 ("fecha o único pedido do Visitante sobre o Dia"); §8.6 itens 1 e 4; E5 (service worker com "app shell e ajuda em pré-cache"); E6 (pré-cache dos **packs**).
- **Problema:** as rotas `/dia/1` a `/dia/21` são estáticas, mas nada diz que o service worker as serve do cache. Uma navegação no App Router busca o HTML ou o payload RSC de `/dia/16` na CDN. O pedido leva IP e caminho aos logs da plataforma (6 meses, RN-75) e, com Conta, também o cookie, porque `fetch` na mesma origem envia cookie por padrão. Com Conta, o Dia já é conhecido (limite declarado), então nada piora. Para o Visitante, é exatamente o pedido que a Revisão 2.1 diz ter fechado. Nenhum teste falha hoje, porque "16" não está na lista de ids sensíveis, mas o texto promete mais do que o código entrega.
- **Proposta:** o service worker faz pré-cache das 21 rotas `/dia/{n}` (HTML e payload RSC) junto com o app shell e as serve com cache primeiro. É barato: são páginas estáticas e iguais para todos. Teste em E6: com o pré-cache feito, navegar para `/dia/16` (e para qualquer Dia) não gera nenhuma requisição de rede. Se o pré-cache das rotas se mostrar inviável no Serwist (plano B do ADR de stack), a alternativa é corrigir a frase de RN-100 e de §16 e declarar em §8.6 item 4 e em §8.10 que o Visitante também revela o número do Dia por IP nos logs.

**R21-I4. Não há lugar válido para o conteúdo da página de RF-40 nem para o Bloco da tradição judaica de um Dia: RN-89 e RN-94 se cruzam. Etapa: E4 (antes de fechar o lint de RN-94).**
- **Onde:** RN-94 (a): o lint vale para campos de texto de `content/**`, **exceto `content/jewish/**`**; RN-89: em `content/jewish/**`, nenhuma referência do Novo Testamento (há fixture); RF-40 item 1: "Na Bíblia" cita Ap 22:2 (NT) e a frase de origem contém "Sefirot"; RN-82: o Bloco da tradição judaica "ocupa o lugar do Bloco opcional do Dia"; §8.2 só prevê `content/jewish/sefirot/map.yaml` e `nodes/`.
- **Problema:** se a página de RF-40 estiver num arquivo só, ela falha em uma das duas regras, onde quer que fique. Em `content/jewish/**`, Ap 22:2 viola RN-89. Fora de lá, "Sefirot" viola RN-94. O mesmo acontece com o Bloco da tradição judaica escrito dentro de `content/days/NN.yaml`: o nome do nó num campo de texto cai em RN-94 (a). Nenhum Dia da fatia tem `sefirot_link` (E-19), mas a página de RF-40 e as fixtures de E4 precisam disso já.
- **Proposta:** escrever os caminhos em §8.2 e em RN-94: o bloco "Na Bíblia" fica em `content/tree-origin/biblia.yaml` (sem nome de Sefirá; RN-89 não se aplica); a frase de origem e o bloco "Na tradição judaica" ficam em `content/jewish/tree-origin.yaml`; cada Bloco da tradição judaica fica em `content/jewish/blocks/<code>.yaml` e o Dia o referencia por `jewish_block: <code>`. As duas regras passam a ter um lugar válido para cada texto. Fixtures em E4: a página inteira num arquivo só é recusada (por RN-89 ou RN-94, conforme o lugar); a divisão em dois arquivos passa.

### Menores

- **R21-M1. §16.3 diz "E0 a E5 começam já, como a verificação disse".** Eu disse "E5 depois de E4, com os ADRs de renderização e observabilidade", e o próprio E5 tem esse "Pré-requisito". Corrigir para "E0 a E4 já; E5 com os dois ADRs". Texto.
- **R21-M2. Coluna de teste de I22: "E5 e E11: testes P1 a P14".** RN-103 diz outra coisa: E5 roda só a parte de P2 que não depende do Portão (ajuda com `section: violencia`), E11 roda P1 a P14 e E13 roda P1 de novo. Alinhar I22 com RN-103. Texto.
- **R21-M3. RF-41 tem CA5 entre CA2 e CA3.** É a regressão de N17 (critérios em ordem). Renumerar para CA1 a CA5 na ordem. Texto.
- **R21-M4. E-24 aparece antes de E-20 em §12.2.** Pôr em ordem. Texto.
- **R21-M5. Exclusão de `mission_rates` por `sensitive_topic`.** RF-38 CA4 (b) exclui "a Missão de todo Dia com `lesson_version.sensitive_topic = true`", mas não diz a junção. Proposta: excluir a Missão que tenha **alguma** `mission_version` ligada a uma `lesson_version` com `sensitive_topic = true`. Assim `d16.carta` não volta às views quando o Dia for suspenso (R21-I1). E15.
- **R21-M6. RNF-06 diz "`profile_started_at` no primeiro lote".** Depois de R2-I3, o certo é "no primeiro lote depois de cada ligação Perfil ↔ Conta que envia fila (RN-76)", que é o que §7.2 já diz. Texto.

---

## 4. Voz do D2 na especificação

Nenhuma mudança da Revisão 2.1 tocou requisito [D2]. Ef 4:32 com "como Deus perdoou em Cristo", a linha pastoral de RN-107, EVG em todo bloco de fé e a revisão conjunta PSI + EVG sobre o mesmo `block_hash` continuam implementáveis e testáveis pelo `review-approvals` e pelo lint. R21-I4 não muda nenhuma assinatura, só onde o texto mora.

---

## 5. O que está bom e não deve mudar

- **O limite declarado de I11** é a forma honesta de cumprir F-06 junto com o protocolo do psicólogo. O servidor recebe conceito aprendido e ação marcada, nunca emoção nem fé. A RN-101 regra 11 torna o teste e a regra compatíveis por construção. Não voltar à alternativa de não sincronizar o Dia 16.
- **`sensitive_topic` com nome neutro** e painel do Facilitador sem nenhuma linha do Dia 16. Entre as opções, é a mais protetora.
- **RN-94 como regra única**, com escopo de texto de interface e documentos fora. É a forma certa: documento precisa poder nomear a regra.
- **`LEAST` em `local_started_at`.** Simples, monotônico e testável.
- **Seletor de voz com `localService`** e frase fixa quando não há voz. Fecha o vazamento a terceiros sem depender de rede.
- **Assinatura por bloco na página de RF-40.** Permite publicar "Na Bíblia" sem Revisor judeu e mantém o Veto onde ele vale.
- Tudo o que listei em `o-verificacao-revisao-2.md` §5 e em `o-engenheiro-verificacao.md` §4 continua valendo.

---

## 6. Quais etapas podem começar

| Etapa | Pode começar? | Condição |
|---|---|---|
| **E0** | **Já** | R21-M1 a R21-M4 e R21-M6 podem entrar no mesmo PR de documentos |
| **E1** | **Já** | — |
| **E2** | **Já** | R21-I1 (tirar `UNIQUE (path_id, day_number)` de `mission`) antes do "Pronto quando"; teste com duas Missões no mesmo Dia |
| **E3** | **Já** | — |
| **E4** | **Já** | R21-I4 (caminhos de RF-40 e dos Blocos da tradição judaica) antes de fechar o lint de RN-89 e RN-94; import com o interruptor ligado e desligado (R21-I1) |
| **E5** | Depois de E4 | ADRs `renderizacao-do-aprendiz.md` (§8.6, itens 6 e 7) e `observabilidade.md` (§8.9). Incluir no ADR de renderização o pré-cache das rotas `/dia/{n}` (R21-I3) |
| **E6** | Depois de E5 | R21-I2 (dois botões na tela Hoje) e R21-I3 (teste de navegação sem rede) no texto |
| **E7** | Depois de E6 | ADR `perfis-e-sessao.md` (§8.7, itens 1 a 9); ADR do provedor de e-mail (E-14, depende de custo, F-12) |
| **E8, E9** | Em sequência | — |
| **E10** | Depois de E9 | Raízes de `d16.carta` preservadas depois da troca pelo substituto (R21-I1) |
| **E11** | Depois de E10 | — (tudo de R2-I1, R2-M1, R2-M2 e R2-M9 já está no texto) |
| **E12, E13** | Depois de E11 | — |
| **E14** | Depois de E11 | — |
| **E15** | Depois de E12 a E14 | R21-M5 |
| **E16** | Depois de E15 | Jurídico E-09 e E-18 para o texto final da política. Se R21-I3 cair no plano B, declarar o número do Dia nos logs |
| **E17** | Depois de E16 | — |
| **E18** | Editorial em paralelo desde E4; publicação só com F-10 | Revisores nomeados (MAT, FIN, PSI, EVG, JUD, LS); E-20, E-23 |
| **E19** | Não | F-10, F-12, F-08, E-09, E-17, E-22, E-24 e o texto de entrada assinado por EVG e JUD |

---

## 7. Veredito final

**Pronto para implementar.**

- A Revisão 2.1 resolveu os 17 itens da terceira verificação no corpo do texto, com teste e etapa. R2-I2 ficou parcial, e a justificativa de R2-I1 sobre o Visitante não se confirma.
- Nenhuma decisão do fundador foi reaberta nem contradita.
- Problemas novos: 0 bloqueantes, 4 importantes, 6 menores. O que pede atenção primeiro é **R21-I1**: o interruptor de segurança do perdão, hoje, derruba o import. É uma constraint, e precisa estar certa antes de fechar E2.
- **E0 a E4 começam já.** E5 começa com os dois ADRs. As demais etapas seguem em sequência, com as condições da tabela acima.
- Não é preciso uma Revisão 2.2 inteira. Basta um PR curto do linguista com R21-I1 a R21-I4 e os menores, antes de E2 fechar (R21-I1) e antes de E4 fechar (R21-I4).
- O caminho crítico continua fora do código: Revisores nomeados (F-10, inclusive o judeu e o psicólogo com CRP) e a data do primeiro uso real (F-12).
