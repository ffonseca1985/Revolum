# Parecer (o): Terceira verificação, sobre a Revisão 2 da especificação

> Papel: engenheiro de sistemas sênior que vai construir o MVP. Data: 29/11/2026.
> Li `n-especificacao-implementacao.md` inteira (§0 a §15), `decisoes-fundador.md`, `d1-cabala-na-estrutura.md` (§1 a §7) e `r-protocolo-perdao.md` (§1 a §6), e conferi cada linha de §15 contra o corpo do documento, não só contra o registro.
> As decisões do fundador são definitivas. Este parecer não as reabre: diz se o texto as implementa de forma coerente e onde ainda há furo técnico.
> Nota sobre o meu parecer anterior: em `o-engenheiro-verificacao.md` §6.4, o título "Agente 2 (D2)" usa a leitura antiga. O conteúdo da tabela continua válido como verificação das recomendações do **D2 (teólogo cristão)**. "Agente 2" era o contemplativo cristão (parecer u). Este parecer não tem seção de "agente 2".
> Severidade: **bloqueante** (impede a etapa), **importante** (muda regra ou teste), **menor** (texto, forma).

---

## Veredito em uma página

**Pronto para implementar.**

1. **Decisões do fundador.** As nove decisões e a regra fundamental estão no texto, com salvaguardas e testes. Não achei invariante que ainda proíba termos cabalísticos, RF-19 com botão de ocultar, `show_faith` vivo nem I22 que exclua o perdão. O registro de §15.1 confere com o corpo.
2. **N1 a N17 e os parciais 7, 13, 16 e 26:** todos resolvidos no texto e com teste. Dois deles abriram furos de borda (N3 e N1, abaixo).
3. **Novos problemas:** nenhum bloqueante, **7 importantes** e **10 menores**. O mais sério é de coerência entre invariantes Nível 0 e regras de negócio: **I11 e I22 prometem que nada do perdão sai do aparelho, mas a RN-102 manda ao servidor a tentativa do Dia 16 e o status de `d16.carta`**, e o teste de I11, como está escrito, falharia com o comportamento que a RN-102 pede. Isso precisa de ajuste de texto antes de E11, não antes de E0.
4. **Etapas.** **E0 a E4 começam já.** E5 começa quando os ADRs de renderização e observabilidade estiverem escritos (trabalho só de engenharia, sem dependência externa). E6 a E14 começam na sequência, cada uma com os ajustes da tabela de §5 entrando no texto antes da própria etapa. E18 e E19 continuam travadas por pessoas (F-10, F-12), não por código.

---

## 1. Meu entendimento do que a Revisão 2 muda no que eu construo

- **Identidade judaico-cristã.** Texto de entrada vem de `content/ui/entrada.yaml`, com assinaturas EVG e JUD; sem as duas, produção não publica (RF-01 CA5). I34 (aprender com todos) é Nível 1, só texto e checklist.
- **Cabala.** Um componente `sefirot-map` estático, sem dado da pessoa, aberto só pela página "De onde vem a imagem da árvore" (estado de tela) e por Blocos da tradição judaica. Atrás da flag `sefirot_map`, que fica desligada sem Revisor judeu. Nada disso chega ao servidor (RN-84). Muito lint novo em E4 (RN-80 a RN-89, RN-94) e testes de propriedade em E10 (RN-85, RN-90). Nenhum Dia da fatia tem `sefirot_link`.
- **Fé sempre visível.** Some o interruptor; entra "Pular" em todo bloco de fé; lint recusa `show_faith` e as strings de ocultar.
- **Perdão.** Na fatia entra só a **infraestrutura** do Protocolo P: telas de `lib/screens/forgiveness`, Portão de segurança, `section: violencia` na ajuda, `forgiveness.yaml`, 13 regras de lint com fixture, P1 a P14 com uma fixture do Dia 16, interruptor `forgiveness_enabled`. O conteúdo real do Dia 16 só entra no piloto.
- **Revisão.** `review-approvals` vira check próprio de CI que lê as aprovações do PR pela API do GitHub e decide por bloco e por domínio, com Veto `jewish`. `CODEOWNERS` vira só aviso.
- **Bordas da segunda verificação.** Áudio por grupo do Dia, sem cookie; `matcher` do middleware; `pending_logout` e guarda `lib/api/authed.ts`; `local_started_at`; `persist()`; Praticar definido; painel sem 0 e sem Dias `rest`; slot 99.

Estimativa: concordo com "+1 a 2 semanas" (§10). O maior item novo é o `review-approvals` com Veto e evidência de F-19, seguido do lint de Cabala e do Protocolo P.

---

## 2. Decisões do fundador: consistência em todo o documento

| Decisão | Situação | Conferido em | Observação |
|---|---|---|---|
| Regra fundamental | **Coerente** | §2.1, I34, E0, §12.1 | Nível 1 está certo: não há teste automatizável honesto para "ninguém é tratado como inferior" |
| F-01 identidade | **Coerente** | §2.1, RF-01 CA5, §9.3, E19 | — |
| F-02 fontes | **Coerente** | RN-57, enum `tradition`, I34 | Ver R2-M10 (sentido de `estudo_fe`) |
| F-03 Cabala | **Coerente** | §1 (dois parágrafos de termos), I6 Nível 0, RF-16 CA6, RF-17 CA8, RF-40, §6.10, §7.1, §7.3, §8.2, §8.5 regra 8, §9.1 item 9, §11 item 7 | Nenhum invariante remanescente proíbe os termos em toda parte; a proibição agora é "fora do Mapa e dos Blocos assinados". As cinco condições mínimas da decisão estão cobertas: sem pontuação (RN-84, RN-88), sem Nome divino (RN-86), sem `equivale_a` (RN-83), tabela com Da'at e pares (§6.10), Veto (RN-54, RN-59). Ver R2-I5 e R2-I7 |
| F-04/F-07 sem moeda | **Coerente** | I33, RN-01, §11 | — |
| F-05 fé sempre visível | **Coerente** | Glossário, I7, P3, RF-08, RF-16, RF-19, RN-16, §7.1, §7.2, §11 item 18 | RF-19 não tem mais botão; CA1 transforma a proibição em lint. Únicas ocorrências restantes de "ocultar" são proibições ou história |
| F-06 perdão | **Coerente na intenção, contraditório no detalhe** | I22, I10, I11, RF-41, §6.11, RN-37, RN-52, §9.4, §11 item 5 | I22 não exclui mais o perdão e o lint antigo foi removido. Mas I11 e I22 dizem mais do que a RN-102 cumpre: ver **R2-I1**. Ver também R2-I2 e R2-I6 |
| F-09 recontar + Versículo-chave | **Coerente** | RN-53, RF-17 CA6 e CA7, RNF-15, §9.2 | — |
| F-13 EVG + JUD com Veto | **Coerente** | RN-54, RN-59, §7.1 `review.domain`, §9.2, §9.3 | Legenda BIB não existe mais; católico e pentecostal no enum e desligados |
| F-14 "Gente que voltou" | **Coerente** | Glossário, RF-17, §9.1 | E-01 já registra que Amós cabe mal no nome |
| F-08, F-11, F-15, F-18, F-19 | **Coerente** | §12.1 | — |
| F-10, F-12, F-16, F-17 | Abertas, com padrão | §12.1 | Padrões corretos: sem JUD, flag desligada; sem PSI, Dias 3, 6 e 16 e o Cuidado não saem |

---

## 3. N1 a N17 e os itens parciais

| # | Situação | Observação |
|---|---|---|
| 7 (k-anonimato) | **Resolvido** | RN-70 suprime 0 e complemento 0; faixas começam em "5 a 9". Efeito colateral em R2-M7 |
| 13 (Competência só autoral) | **Resolvido** | RN-20, RN-29, RF-16 CA5: sem Domínio e sem Folha, e a Árvore não promete |
| 16 (`CODEOWNERS`) | **Resolvido** | RN-59 com `review-approvals` por bloco e domínio; teste em E4 |
| 26 / N3 (limite do passado) | **Resolvido para o caso pedido; furo novo** | Visitante de 120 dias passa. Mas "Juntar" e segundo aparelho caem como `stale`: ver **R2-I3** |
| N1 (áudio e middleware) | **Resolvido**, com uma ressalva de escopo | Grupo do Dia, `credentials: "omit"`, nomes por posição, `matcher`. O pedido de áudio continua revelando **qual Dia**; isso é aceito por §8.6 item 4, mas no Dia 16 o Dia é o tema. Ver R2-I1 |
| N2 (troca de Perfil sem rede) | **Resolvido** | `pending_logout`, guarda com `GET /api/me`, recusa em segundo Perfil, E2E. Resta a área `facilitador/` (R2-M4) |
| N4 | **Resolvido** | Ver item 16 |
| N5 | **Resolvido** | RN-29a define Praticar; servidor confere `next_review_on` |
| N6 | **Resolvido** | RF-30 "o app não apaga", `persist()`, aviso, medição em E17 |
| N7 | **Resolvido** | RF-32 CA5, RN-70 (e) |
| N8 | **Resolvido** | `/dia/1` a `/dia/21` estáticos |
| N9 | **Resolvido** | `path_code` no `SyncBatch` (missões não precisam: `mission.code` é único) |
| N10 | **Resolvido** | RNF-06 e `PUT /api/me/profile` |
| N11 | **Resolvido** | 10 min, 5 tentativas |
| N12 | **Resolvido** | RN-78, cascata testada em E2 e E16. Detalhe de consentimento em R2-M8 |
| N13 | **Resolvido** | Slot 99 |
| N14 | **Resolvido** | RF-05 CA8, E7, E19 |
| N15 | **Resolvido** | RN-53, Deployment Protection nos previews |
| N16 | **Resolvido** | `position` no `AGENTS.md` e no teste I33 |
| N17 | **Resolvido** | Conferi a ordem dos CA em RF-06, RF-10, RF-25, RF-32 e RF-38; o 413 vem antes de tudo em §8.4 |

---

## 4. Novos problemas

### Importantes

**R2-I1. I11 e I22 contradizem a RN-102: o servidor sabe quem fez a Lição de perdão. Etapa: texto antes de E4 (lint) e E11 (teste).**
- **Onde:** I11 ("nenhuma URL, query, cabeçalho, pedido de áudio [...] revela que a pessoa abriu [...] a Lição de perdão"); I22 ("Nada sobre perdão sai do aparelho"); RN-102 e P10 ("ao servidor vão a tentativa dos Itens de conceito e o Status de `d16.carta`"); §8.6 item 4 (a URL `/dia/{n}` revela o número do Dia, aceito).
- **Problema:** com Conta, o lote leva `lesson_day: 16`, `lesson_hash` do pack do Dia 16, as respostas dos Itens K1 a K4 (conceitos de perdão) e `mission_code: d16.carta`. O pedido de áudio do grupo do Dia 16 leva o hash do pack, com IP, também para o Visitante. O fato "a Conta X concluiu a Lição sobre perdão e escreveu a carta" fica no servidor. Isso é o que a RN-102 decidiu, e é defensável (é o mesmo tratamento de qualquer Lição de `ethos`), mas o texto dos dois invariantes Nível 0 promete o contrário. Pior para mim: o E2E de I11 gera "a lista de ids gerada a partir dos packs" e falha se o corpo contiver id da Lição de perdão; o `lesson_hash` do Dia 16 está nessa lista. O teste e o requisito P10 não podem passar juntos.
- **Proposta (ajuste de texto, sem reabrir F-06):**
  1. I11: trocar "abriu [...] a Lição de perdão" por "abriu as telas do Protocolo P (Aviso, Portão, tela 2, carta) ou o Bloco opcional do Dia 16". Escrever que o **número do Dia** e a tentativa de `knowledge` do Núcleo são conhecidos do servidor com Conta, em todo Dia, inclusive o 16 (como §8.6 item 4).
  2. I22: "Nada sobre perdão sai do aparelho **além da tentativa dos Itens de conceito e do Status de `d16.carta`, como em qualquer Lição (RN-102)**; nenhum dado registra se a pessoa perdoou."
  3. O teste de I11 exclui da lista de ids sensíveis `lesson_day`, `lesson_hash` e `mission_code` do Núcleo, e mantém ids de tela, de bloco e o texto da carta.
  4. ADR de LGPD (E16) registra que a conclusão do Dia 16 está no servidor e quem pode ler.
  5. Pedido de áudio do Dia 16: proponho que a Lição de perdão **não tenha áudio humano no MVP**, só TTS local (ver R2-I4). Custa nada e fecha o único pedido que o Visitante faria ao servidor sobre esse Dia. Alternativa: aceitar e escrever.
  A outra saída, não sincronizar o Dia 16, é coerente com a letra de I22 mas tira o Dia das métricas e do XP; é escolha de PSI e produto, não minha.

**R2-I2. "Pular sem perda" no Dia 16 faz a tela Hoje sugerir o perdão de novo, para sempre. Etapa: E6 (regra de sugestão) e E11.**
- **Onde:** RN-26 (Hoje sugere o menor Dia publicado não concluído); RN-100 item 1 ("o Dia não fica marcado como pendente"); RN-102 (a escolha do Portão não é guardada); P1.
- **Problema:** quem toca "Pular sem perda" ou "Hoje não" no Dia 16 não conclui o Dia. Pela RN-26, a tela Hoje passa a mostrar, como botão grande, "Dia 16" toda vez que a pessoa abre o app, mesmo depois de fazer os Dias 17 a 21. Para uma vítima que pulou, isso é pressão diária, exatamente o que o Protocolo P quer evitar. O mesmo vale, em grau menor, para toda Lição com `content_warning` (RF-25 CA2 já existia).
- **Proposta:** escolher uma de duas regras e escrever em RN-26, com PSI:
  (a) **sem gravar nada:** a tela Hoje nunca sugere um Dia com `content_warning` se existir Dia posterior publicado não concluído; ele continua aberto em Aprender. Não grava escolha, mas a pessoa só verá o Dia 16 em Hoje se chegar nele em ordem;
  (b) "Pular sem perda" grava o Dia em `days_done`, como o "Seguir" do Dia de pausa (RN-27), só no aparelho. É um registro local de que a pessoa passou pelo Dia, sem dizer qual botão tocou.
  Recomendo (a): não cria dado novo no celular compartilhado. Teste: depois de "Pular sem perda" no Dia 16 e conclusão do Dia 17, a tela Hoje sugere o Dia 18.

**R2-I3. `local_started_at` gravado uma vez rejeita a fila de "Juntar" e a de um segundo aparelho. Etapa: E8.**
- **Onde:** RN-76, §8.4, §7.1 `profile.local_started_at`, §7.2.
- **Problema:** o servidor grava `profile_started_at` só no primeiro lote depois da **criação** da Conta e nunca muda. (1) "Já tenho conta" + "Juntar" num Perfil que começou antes: o cliente não envia `profile_started_at` (a regra fala só de criação), e os eventos anteriores ao início do primeiro Perfil caem como `stale`. (2) A mesma Conta num segundo celular cujo Perfil começou antes do primeiro: mesmo efeito. Em ambos, o aparelho mostra mais que o servidor, e §8.8 trata isso como bug.
- **Proposta:** o cliente envia `profile_started_at` no primeiro lote depois de **qualquer** ligação Perfil ↔ Conta (criação ou "Juntar"); o servidor grava `LEAST(local_started_at, profile_started_at)`. A regra continua barrando datas forjadas sem perder histórico verdadeiro. Também escrever o que vale com `local_started_at` nulo (proposta: aceitar e registrar `origin`; ver R2-M5). Testes em E8: "Juntar" com fila de 120 dias de um Perfil mais antigo que a Conta sincroniza inteira; segundo aparelho idem.

**R2-I4. O TTS do navegador pode mandar o texto da Lição a um servidor de terceiros. Etapa: E6 (e E11).**
- **Onde:** RF-10 CA2 ("'Ouvir' usa o TTS do aparelho (Web Speech API)"), I11, RNF-10 (nenhum terceiro).
- **Problema:** a Web Speech API não garante síntese local. No Chrome de desktop, as vozes "Google ..." têm `localService = false` e enviam o texto para síntese remota **[V: comportamento por plataforma e versão]**. No Android, a voz vem do motor de TTS do sistema, que pode usar voz de rede se a pessoa a escolheu **[V]**. Isso levaria o texto de Histórias, Práticas de fé, Reflexão e da Lição de perdão a um terceiro, fora do controle do app, e o teste de rede do Playwright não vê (o pedido sai do navegador, não da página).
- **Proposta:** usar só vozes com `localService === true`; se não houver, o botão "Ouvir" usa o áudio humano do Dia ou fica indisponível com a frase "Este celular não tem voz instalada para leitura". Teste de unidade do seletor de voz; teste manual nos 3 aparelhos de E17 (junto com E-05). Escrever em RF-10 CA2.

**R2-I5. A página "De onde vem a imagem da árvore" exige `jewish` mesmo quando só mostra "Na Bíblia". Etapa: E10 e E18.**
- **Onde:** RF-40 CA5 ("a página inteira tem assinatura conjunta `jewish` e `biblical_evangelical`"); RN-54 (exige `jewish`: "a página de RF-40"); RN-93 e RF-40 CA3 (flag desligada: só "Na Bíblia"); §9.3 (EVG assina "página Na Bíblia").
- **Problema:** sem Revisor judeu (estado provável no primeiro uso, F-10), a flag fica desligada e a página deveria mostrar só "Na Bíblia". Mas a página inteira exige `jewish`, então nem o bloco "Na Bíblia" é publicável, e o link de RF-16 leva a uma página vazia ou some. O texto diz duas coisas.
- **Proposta:** "Na Bíblia" é um bloco com `biblical_evangelical` e `plain_language`; a assinatura conjunta `jewish` + `biblical_evangelical` vale para o bloco "Na tradição judaica" e para a frase de origem que une os dois, e só é exigida com a flag ligada. Sem nenhum bloco publicado, o link de RF-16 não aparece. Teste E10: flag desligada e só EVG assinado → página com "Na Bíblia".

**R2-I6. O Dia 16 aparece no painel do Facilitador e em `mission_rates`, mas RF-38 CA4 diz que nenhuma métrica trata o perdão. Etapa: E14 e E15.**
- **Onde:** RF-38 CA4 ("Nenhuma view, métrica ou contador trata o perdão"); RF-38 (`mission_rates`: taxa de Fiz/Tentei **por Missão**; `lessons_by_day`); RF-32 CA1 (membros que concluíram cada Dia `lesson` e que marcaram a Missão de cada Dia); RN-108 (perdão não é tema de Círculo).
- **Problema:** `mission_rates` terá a linha `d16.carta`, e o painel do Facilitador terá "Dia 16: 10 a 19 marcaram Fiz/Tentei". Um Facilitador (que pode ser pastor) vê quantos da Turma "escreveram a carta", o que convida a perguntar no Círculo quem não escreveu. É agregado e k-anônimo, mas contradiz CA4 e o espírito de RN-108.
- **Proposta:** o painel e `mission_rates` não listam a Missão de Dias com `topic: perdao` (o painel pode mostrar só a conclusão do Dia, ou nem isso: decisão de PSI). `lessons_by_day` pode manter o Dia 16, porque é métrica de conteúdo, não de pessoa. Reescrever CA4 com a lista exata. Testes em E14 e E15 com o seed do Dia 16.

**R2-I7. O "Pronto quando" de E0 falha no primeiro dia. Etapa: E0/E1 (agora).**
- **Onde:** E0 ("'Sefirot' só aparece em `content/jewish/**`, `apps/web/lib/screens/sefirot-map/**`, `content/lint/terms.yaml`, `docs/product/prd.md`, `docs/foundation/**` e `docs/history/**`, verificado por `grep` no CI").
- **Problema:** o próprio E0 manda pôr os invariantes Nível 0 no `AGENTS.md`, e I6 (agora Nível 0) contém "Sefirot". Também vão conter a palavra: `docs/adr/**` (renderização, LGPD), a tela `lib/screens/tree-origin/**`, schemas e mensagens de erro em `packages/core/content/**`, fixtures de lint, `.github/CODEOWNERS`. Se o `grep` não diferenciar maiúsculas, pega ainda `sefirot_link` e `sefirot_map` em `content/days/**` e `review-config.yaml`. É um teste de arquitetura que quebra no primeiro PR.
- **Proposta:** o `grep` é sensível a maiúsculas, procura a palavra "Sefirot" e "Sefirá" em **texto de interface** (as mesmas pastas do lint RN-58a/RN-94: `apps/web/**` e `packages/ui/**`, exceto `lib/screens/sefirot-map/**` e `lib/screens/tree-origin/**`). Documentos e código de domínio ficam fora; a fronteira do servidor já é coberta pelo teste de RN-84. Ou juntar tudo numa regra só do lint RN-94 e apagar o `grep` de E0.

### Menores

- **R2-M1. Check-in e Portão no Dia 16.** RF-24 põe o check-in "no início das Lições de `ethos`"; RN-100 põe Aviso e Portão como telas 0 e 1. Dois portões seguidos. Proposta: em conteúdo com `topic: perdao`, o Portão substitui o check-in. E11.
- **R2-M2. Botão "Ler o que perdão não é" na ajuda.** RN-100 item 2 diz que, da ajuda aberta pelo Portão, a pessoa pode ler só a tela 2; RF-23 CA6 lista a ordem da sobreposição com `section: violencia`, mas não esse botão. Acrescentar o botão quando a sobreposição vem do Portão (parâmetro em memória, como `section`). E11.
- **R2-M3. Exceções da RN-88 para conteúdo judaico.** A coocorrência "nome de nó + 'abrir'/'meta'" vale "em qualquer escopo", inclusive no Mapa; "Chesed: abrir a mão" é texto legítimo e seria recusado. RN-58a prevê exceção assinada por `jewish` só para Nomes divinos e escrita hebraica. Proposta: permitir exceção por bloco, assinada por `jewish`, para as coocorrências "abrir" e "meta" dentro de `content/jewish/**`; as demais (XP, nível, pontos, energia, vibração) continuam sem exceção. E4.
- **R2-M4. Área `facilitador/` e `pending_logout`.** A guarda de §8.7 item 8 vale para chamadas de `lib/api/authed.ts`; as páginas de `facilitador/` leem a sessão no servidor por navegação, fora da guarda. Depois de uma troca de Perfil sem rede, o Perfil 2 pode abrir `/facilitador` com a sessão do Perfil 1 antes de o logout pendente sair. Proposta: o link para a área do Facilitador só aparece sem `pending_logout` e com Perfil ligado; a página checa o mesmo no cliente antes de mostrar dados. E7/E14.
- **R2-M5. `local_started_at` nulo.** Não está dito o que o servidor faz se nunca recebeu `profile_started_at` (cliente antigo, lote perdido). Proposta: sem limite inferior, `origin` registrado. E8.
- **R2-M6. RN-103 cita E13, mas E13 não lista nenhum P.** P1 (Constância igual) é o candidato. Alinhar. Texto.
- **R2-M7. Turmas de 5 a 9 membros nunca mostram número.** Com supressão de 0 a 4 e de complemento 0 a 4, qualquer valor numa Turma de até 9 membros cai em "—". Está certo pela RN-70, mas o Facilitador vai achar que o painel quebrou. Proposta: frase fixa "Com menos de 10 pessoas, os números ficam escondidos para proteger cada um." e levar isso a E-17. E14.
- **R2-M8. Consentimento `participacao_turma` depois da exclusão do Facilitador.** RN-78 apaga a Turma e os vínculos; o consentimento do membro fica sem `revoked_at`. Proposta: gravar `revoked_at` na mesma transação (a coluna permite). E14/E16.
- **R2-M9. Substituto de `techne` do Dia 16.** RF-41 CA3, RN-104, RN-105 e P13 dependem dele, mas ele não está em §12.2. Acrescentar a E-01 (nome do Dia e revisores). Necessário para a fixture de P13 em E11 (pode ser fixture) e de verdade antes do piloto.
- **R2-M10. `estudo_fe` com dois sentidos.** O glossário define o regime como "estudo da Escritura"; o Bloco da tradição judaica é `estudo_fe` e não é Escritura (RN-57 diz que a Cabala não é norma). Pela regra de §0 item 5, redefinir: "estudo da Escritura e da tradição judaica". Texto.

---

## 5. O que está bom e não deve mudar

- A separação **Árvore bíblica da pessoa × Mapa das Sefirot estático** é a forma certa de cumprir F-03 sem medir espiritualidade: o Mapa não importa nada de progresso (regra de `dependency-cruiser` + DOM idêntico com 0 e 21 Dias), o servidor não conhece a palavra (RN-84), e a flag protege o caso sem Revisor judeu.
- **Protocolo P como lint + fixtures + E2E**, com interruptor e suspensão em 48 h. A escolha do Portão não ser guardada nem contada está certa (o argumento de r §2.8 sobre IP e horário é bom).
- O **check `review-approvals`** por bloco e domínio, com Veto e evidência de F-19, é o desenho correto; não voltar para `CODEOWNERS`.
- **Fé sempre visível** implementada como "visível e pulável, sem custo e sem registro", com lint contra o interruptor. Cumpre F-05 sem abrir dado novo no celular compartilhado.
- As correções N1 a N17 estão no lugar certo e com teste; §15 confere com o corpo.
- As recomendações do D2 que a Revisão 2 tocou (Ef 4:32 com "como Deus perdoou em Cristo", linha pastoral de RN-107, EVG em todo bloco de fé) são implementáveis e testáveis pelo `review-approvals` e pelo lint.
- Tudo o que listei em `o-engenheiro-verificacao.md` §4 continua valendo.

---

## 6. Quais etapas podem começar

| Etapa | Pode começar? | Condição |
|---|---|---|
| **E0** | **Já** | Aplicar R2-I7 ao "Pronto quando" (troca de uma linha) |
| **E1** | **Já** | Implementar o `grep`/lint de R2-I7, não o atual |
| **E2** | **Já** | — |
| **E3** | **Já** | — |
| **E4** | **Já** | R2-M3 antes de fechar o lint de RN-88; o texto de R2-I1 (I22) antes de escrever as 13 regras com fixture |
| **E5** | Depois de E4 | ADRs `renderizacao-do-aprendiz.md` (§8.6 com itens 6 e 7) e `observabilidade.md` (§8.9). Trabalho de engenharia, sem dependência externa |
| **E6** | Depois de E5 | R2-I2 (regra de sugestão da tela Hoje) e R2-I4 (vozes locais) no texto |
| **E7** | Depois de E6 | ADR `perfis-e-sessao.md` (§8.7 itens 1 a 9), ADR do provedor de e-mail (E-14, que depende de custo, F-12); R2-M4. Jurídico E-09 continua com padrão |
| **E8** | Depois de E7 | R2-I3 e R2-M5 no texto |
| **E9** | Depois de E8 | — |
| **E10** | Depois de E9 | R2-I5 no texto |
| **E11** | Depois de E10 | R2-I1 (I11, I22 e lista de ids do teste), R2-M1, R2-M2, R2-M9 (fixture do substituto) |
| **E12, E13** | Depois de E11 | R2-M6 |
| **E14** | Depois de E11 | R2-I6, R2-M7, R2-M8 |
| **E15** | Depois de E12 a E14 | R2-I6 (`mission_rates`) |
| **E16** | Depois de E15 | Jurídico E-09 e E-18 para o texto final da política; ADR de LGPD com a nota de R2-I1 |
| **E17** | Depois de E16 | Inclui a verificação de TTS local (R2-I4, E-05) |
| **E18** | Editorial em paralelo desde E4; publicação só com F-10 | Revisores nomeados (MAT, FIN, PSI, EVG, JUD, LS). Sem JUD: flag desligada e, sem R2-I5, não há página de origem. E-13, E-20, E-23 |
| **E19** | Não | F-10, F-12, F-08 (termo de parceria), E-09, E-17, E-22, texto de entrada com EVG e JUD |

---

## 7. Veredito final

**Pronto para implementar.**

- As decisões do fundador estão refletidas de forma consistente; não sobrou invariante que proíba termos cabalísticos, RF-19 com ocultar nem I22 contra o perdão.
- N1 a N17 e os parciais 7, 13, 16 e 26 estão resolvidos.
- Os 7 importantes novos são ajustes de texto e de regra, nenhum muda a arquitetura. Cada um tem etapa: R2-I7 agora (E0/E1); R2-I2 e R2-I4 antes de E6; R2-I3 antes de E8; R2-I5 antes de E10; R2-I1 antes de E11 (o texto de I22, antes do lint de E4); R2-I6 antes de E14.
- Sugiro que o linguista (n) faça uma **Revisão 2.1 curta** com os 7 importantes e os menores de texto (R2-M6, R2-M9, R2-M10) antes de E6. Não é condição para E0 a E5.
- O caminho crítico continua fora do código: Revisores nomeados (F-10, inclusive o judeu e o psicólogo com CRP) e a data do primeiro uso real (F-12).
