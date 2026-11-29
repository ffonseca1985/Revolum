# Parecer (o): Engenheiro de sistemas sênior. Verificação da especificação antes de implementar

> Papel: engenheiro de sistemas sênior que recebe `n-especificacao-implementacao.md` para construir o MVP. Data: 29/11/2026.
> Pergunta: entendo tudo o que vou construir (ideias, requisitos, regras, dados, arquitetura e passos)? O que está ambíguo, contraditório, não testável, faltando ou arriscado?
> Fontes lidas: `n` na íntegra; `m` (veredito, §1, §6 a §10); `f` (§4 grade e regras, §8 D2, §9 entregáveis); `d2-cristao.md` (§11); `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md` e `arquitetura.md`; em `TodaAConversa.txt`, buscas por Seeds, "comprar", offline, celular e internet (l. 2649, 2880-2881, 3241, 3348, 4145).
> **Pedido do usuário nesta rodada: "sim, inclua o agente 2".** Sigo a leitura de f, g, m e n: agente 2 = **D2 (teólogo e pastor cristão)**. Verifiquei se cada requisito marcado [D2] em n é implementável e testável (§3). Se "agente 2" for outro agente, só a §3 muda.
> Convenções: **[H]** hipótese; **[V]** conferir na fonte, com jurídico ou com especialista. Não cito preço, versão de biblioteca nem artigo de lei que eu não tenha conferido; onde a dúvida importa, marco [V].

---

## 0. Veredito em uma página

1. **Entendo o produto e concordo com o recorte.** A especificação é a melhor peça do conselho para engenharia: glossário com sentido único, invariantes em dois níveis com o teste nomeado, modelo de dados, contrato de sincronização e etapas pequenas. A maior parte do que listo abaixo é ajuste de modelo, não mudança de rumo.
2. **Há quatro lacunas bloqueantes, todas de engenharia, nenhuma do fundador:**
   - **(B1)** A arquitetura de renderização não está decidida. Do jeito que a estrutura de pastas está (`dia/[n]/historia/**` como rota do Next.js App Router), cada navegação para uma História gera uma requisição ao servidor com o caminho e o cookie de sessão. **O servidor fica sabendo quem abriu qual História**, o que quebra o I11, o RF-17 CA1 e o centro da promessa "fé só no aparelho". O mesmo problema torna o offline frágil.
   - **(B2)** Perfis do aparelho e sessão de Conta não combinam. O cookie de sessão vale para a origem inteira, não para um Perfil. Trocar de Perfil num celular dividido pode mostrar a Conta de outra pessoa, e "Já tenho conta" com uma fila de Visitante pendente pode juntar o progresso de duas pessoas.
   - **(B3)** O modelo de tentativa está incompleto: não diz o que se grava quando a pessoa usa "Tentar de novo", como o servidor reconhece a versão de 3 minutos, se `kind: pretest` é ou não uma Lição para XP e conclusão, e o que é o `subject_id` de uma Lição.
   - **(B4)** O Dia 7 não tem Lição, mas o modelo exige `regime`, conclusão e "próximo Dia não concluído". Sem regra, a tela Hoje pode ficar presa sugerindo o Dia 7.
3. **Há uma contradição que quebra o CI no primeiro dia:** o teste de arquitetura I33 falha se existir tabela `product`, e o próprio modelo cria `insights.product_event`. O tipo de Item "ordenar" também tende a se chamar `order`.
4. **Há riscos sérios de privacidade fora do código de domínio**, que a especificação não cobre: breadcrumbs do Sentry registram o texto do botão tocado (inclusive "Estou pensando em me machucar"); o painel do Facilitador com k ≥ 5 sobre o tamanho da Turma não impede reidentificação por diferença; exclusão de Conta não alcança backups e logs; o Visitante menor de 18 anos não é barrado.
5. **Há dependências ocultas** que custam dinheiro ou decisão: provedor de e-mail para o link mágico e para alertas; armazenamento para rate limit (sem Redis); política de ramificação do banco de preview.
6. **O D2 está bem traduzido em requisitos.** Os itens [D2] são implementáveis e, com uma exceção (I25), testáveis por código. Faltam dois detalhes pequenos: um domínio de revisão pentecostal pronto para ligar (F-13) e a "declaração de fé mínima" que o D2 pediu como documento.
7. **Veredito: precisa de revisão.** É uma revisão curta (uma rodada de ADRs e correções de texto, que estimo em poucos dias de trabalho **[H]**), e não impede começar. **E0 a E4 podem começar já**, porque nenhum bloqueante afeta documentos, monorepo, banco, motor de Itens e pipeline de conteúdo. **E5 em diante não deve começar** antes de B1 a B4 estarem decididos em ADR.

---

## 1. Meu entendimento (o que vou construir)

**O produto.** Um currículo de 21 dias, "Renovar a Mente", levado a pequenos grupos (Turmas) por facilitadores de igreja, ONG, CRAS ou escola, com um app web leve (PWA) que também serve a quem estuda sozinho. O público são adultos de baixa renda e baixa escolaridade, com celular Android de entrada, pouco espaço e internet instável. A identidade é cristã declarada, com hospitalidade radical: a fé é oferecida, visível por padrão, ocultável com um toque e nunca medida. O que se ensina e se mede é prático: contas do dia a dia, dinheiro, golpes, direitos, e psicoeducação segura sobre emoções.

**O que entrego primeiro.** A fatia de 7 Dias (1, 2, 3, 4, 6, 7 e 8, com essa numeração na interface). O código da fatia é o código do piloto; o piloto acrescenta conteúdo, pós-teste, formatura, mapa de apoio e cifragem com PIN.

**Como um Dia funciona.** Núcleo de cerca de 5 minutos (Microlição com áudio + 3 a 5 Itens corrigidos + até 1 Revisão espaçada), sempre com versão de 3 minutos; uma Missão fora da tela com Variante sem custo; no máximo um Bloco opcional (História bíblica, Prática de fé ou Fechar o dia). Todos os Dias ficam abertos.

**O que fica onde.** A regra que organiza toda a arquitetura é o **regime** do conteúdo:
- `techne` e `ethos` (só Itens `knowledge`): a tentativa vai ao servidor, é recorrigida, atualiza Domínio e Revisão, e pode gerar XP.
- `discernment`, `estudo_fe`, `pratica_fe`, Espaço pessoal, check-in, preferência "ocultar fé": ficam só no aparelho. O servidor não deve sequer saber que existiram.
- Missão: só o status (`fiz`, `tentei`, `nao_deu`) vai ao servidor; vira Raiz; nunca gera XP.
- O pack de cada Dia é um JSON imutável, nomeado pelo hash, **idêntico para todos**, com a Camada de fé dentro. É assim que o servidor não aprende quem lê a Bíblia.

**Economia.** Só XP (10 por Lição concluída, uma vez; 10 por Revisão, uma vez por Competência por dia; teto de 50 por dia), em ledger append-only imposto pelo banco, com idempotência por `UNIQUE`. Nenhuma moeda, carteira, loja, nível ou streak. A Árvore não é tabela: é projeção (Água dada a todos; Raízes por Missão; Galhos por Eixo; Folhas por Domínio; Jardim local), que nunca regride.

**Cuidado.** Tela "Preciso de ajuda agora" no app shell, offline e sem Conta, com números de serviço público; "Sair agora"; check-in por botões; blocos de proteção gerados a partir de `sensitive_flags`, nunca digitados pelo autor.

**Conteúdo como código.** YAML/MDX no repositório, Zod, regras de publicação no CI (assinatura de revisor por domínio, `promise_disclaimer`, contexto de versículo, Variante sem custo, termos proibidos), geração de packs e importação idempotente. Sem painel administrativo.

**Stack.** Turborepo + pnpm; um app Next.js; três packages (`db`, `core`, `ui`); Postgres (Neon) com cinco schemas e papéis de banco; Drizzle; Better Auth (Google + link mágico); Serwist + IndexedDB; Vitest, fast-check, Playwright, axe; Sentry com scrubbing; Vercel. Sem IA, sem Zustand, sem TanStack Query, sem next-intl.

**Ordem.** E0 (reescrever os documentos que mandam construir outro produto) → E1 (monorepo e CI) → E2 (banco) → E3 e E4 (motor e conteúdo) → E5 a E17 (app) → E18 (conteúdo assinado, que começa como trabalho editorial depois de E4) → E19 (primeiro Círculo real).

**O que não é código e decide o prazo:** cinco revisores com nome (o psicólogo com CRP é pré-requisito da fatia), licença bíblica ou modo recontado, orçamento mínimo, data do primeiro uso real e o termo de parceria do Facilitador.

---

## 2. Ambiguidades, contradições, lacunas e riscos

Severidade: **bloqueante** = não começo a etapa indicada sem a decisão; **importante** = decidir antes da etapa indicada, senão gera retrabalho ou falha de privacidade, segurança ou medida; **menor** = corrigir no texto ou num ADR sem impacto de prazo.

### 2.1 Bloqueantes

**1. Renderização e offline: a rota da História vaza para o servidor (B1). Bloqueante para E5.**
- O problema: `apps/web/app/(learn)/dia/[n]/historia/**` como segmento do App Router significa que a navegação no cliente pede ao servidor o payload RSC daquela rota (com o caminho na URL e o cookie de sessão), e a plataforma registra caminho, IP e horário. O servidor passa a saber que a Conta X abriu a História do Dia 3. O teste do I11 como está escrito ("falha se algum **corpo** contiver campo de História") não pega isso, porque o vazamento está na **URL**, não no corpo.
- O mesmo desenho complica o offline: páginas que leem a sessão no servidor não abrem em modo avião, e rotas dinâmicas `[n]` precisam estar pré-cacheadas para todos os Dias.
- **Correção sugerida (ADR "renderização do aprendiz"):** a área `(learn)` vira um shell estático renderizado no cliente (páginas geradas no build, sem leitura de sessão no servidor; dados de IndexedDB e do pack). História, Prática de fé, Fechar o dia, check-in e Espaço pessoal são **estados de tela dentro da mesma rota**, nunca segmentos de URL nem query string. O servidor só atende `/api/*`, `/packs/*`, autenticação e a área do Facilitador. O teste do I11 passa a inspecionar também URL, query, cabeçalhos e o log de requisições, não só o corpo, e roda com e sem sessão.
- Pergunta: aceitamos que a área do aprendiz não use Server Components com dados do usuário? (Recomendo que sim.)

**2. Perfis do aparelho × sessão de Conta (B2). Bloqueante para E6/E7.**
- O cookie de sessão do Better Auth vale para a origem inteira. O IndexedDB por Perfil não isola a sessão. Se a Jéssica cria Conta no Perfil 1 e a irmã abre o Perfil 2 no mesmo celular, o Perfil 2 está logado como Jéssica: vê o XP dela, sincroniza tentativas na Conta dela e pode exportar ou excluir os dados dela (RF-33). Isso viola o RF-06 CA1 e o RF-06 CA4.
- Também falta o fluxo "Já tenho conta" quando há fila de Visitante pendente: juntar a fila à Conta que entrou pode misturar duas pessoas num celular dividido.
- **Correção sugerida:** (a) um Perfil liga-se a no máximo uma Conta, e uma Conta a um Perfil por aparelho; (b) trocar de Perfil encerra a sessão (logout no servidor e limpeza do cookie) e o novo Perfil faz login de novo; (c) ao entrar numa Conta existente com fila de Visitante, o app pergunta "Juntar o que você fez neste celular à sua conta?" com [Juntar] [Não juntar], e o padrão seguro é não juntar; (d) teste E2E: Perfil 2 nunca recebe resposta autenticada da Conta do Perfil 1.
- Pergunta: aceitamos o custo de UX de exigir novo login a cada troca de Perfil? (Recomendo que sim; a alternativa, tokens por Perfil guardados no IndexedDB, é mais complexa e ainda fica exposta a quem abre o DevTools.)

**3. Modelo de tentativa e de resposta incompleto (B3). Bloqueante para E6/E8.**
- **Tentar de novo (RF-11 CA2):** o `answer` tem `PK (attempt_id, slot)`, então só cabe uma resposta por posição. Não está dito qual resposta se grava (a primeira ou a última), se a segunda tentativa usa a mesma instância (depois de a explicação mostrar o caminho, acertar é trivial) e se a segunda conta para Domínio e Revisão. **Proposta:** grava-se só a primeira resposta, que é a que conta para Domínio, agenda e pré/pós-teste; "Tentar de novo" usa a mesma instância e é só local, para aprender.
- **Versão de 3 minutos (RF-10 CA1):** o servidor decide a conclusão (RN-02) contando respostas, mas não sabe quais Itens compõem a versão curta. O `SyncBatch` não tem campo de variante, e `lesson_version` só tem `knowledge_item_count`. **Proposta:** o pack declara `short_slots: [..]`; o `attempt` ganha `variant ∈ {full, short}`; o servidor confere que os slots respondidos cobrem a variante declarada.
- **Pré-teste:** existem ao mesmo tempo `attempt.kind = pretest` e `answer.assessment_role = pre`. O Dia 1 é Lição e pré-teste. Se o cliente mandar `kind: pretest`, a Lição conta para XP, Galho e conclusão? **Proposta:** tirar `pretest` e `posttest` de `kind` (fica `lesson | review`); o servidor deriva `assessment_role` do conteúdo (o pack marca os slots), nunca do cliente.
- **E a versão de 3 minutos do Dia 1?** Com 2 Itens, o pré-teste fica incompleto. Decidir: o Dia 1 não tem versão curta, ou o pré-teste aceita ficar parcial (e a análise trata isso).
- **Revisão dentro da Lição:** o Item de Revisão é um slot do `attempt` da Lição ou um `attempt` separado com `kind: review`? A diferença muda idempotência e XP. **Proposta:** slot próprio dentro do mesmo `attempt`, com `answer.purpose = review`, e o servidor gera dois `learning_event` (lição e revisão).

**4. Identidade do Dia e da Lição, e o Dia 7 (B4). Bloqueante para E8/E9.**
- **`subject_id` da regra `lesson_completed`:** se for `lesson_version.id`, uma correção de conteúdo (hash novo) gera nova versão, e a mesma pessoa ganha os 10 XP de novo pelo mesmo Dia, contrariando "uma vez por Lição por pessoa, para sempre". **Proposta:** o sujeito é `(path_id, day_number)`; a versão fica só no `attempt`.
- **Dia 7 sem Lição:** o modelo exige `regime` em `lesson_version`, mas o Dia 7 tem regime "—". A conclusão (RN-02) exige responder Itens `knowledge`, e o Dia 7 pode não ter nenhum. A tela Hoje sugere "o menor Dia não concluído" (RN-26) e ficaria presa no Dia 7. **Proposta:** `lesson_version.kind ∈ {lesson, rest}`; um Dia `rest` conta como concluído ao abrir a tela do Dia e tocar em "Seguir" (evento local, sem XP, sem `attempt`); não gera Galho; Revisões feitas nele são `kind: review`. O regime fica nulo para `rest`, com `CHECK` coerente.

### 2.2 Importantes

**5. O teste I33 colide com o próprio modelo. Importante, E1.** O teste falha com tabela `product`, e a especificação cria `insights.product_event`. O tipo de Item "ordenar" tende a virar `order`/`ordering`. **Correção:** o teste procura nomes exatos de tabela e de segmento de rota (`wallet`, `shop`, `store`, `product`, `order`, `purchase`, `coin`, `seed_balance`) com fronteira de palavra; renomear para `insights.app_event` e o Item para `sequence`.

**6. Sentry vaza o que o I11 protege. Importante, E5 (configurar desde o primeiro deploy).** O SDK do Sentry no navegador registra por padrão breadcrumbs de clique com o texto do elemento, navegação com a URL e requisições `fetch`. Um toque em "Estou pensando em me machucar ou não quero mais viver" vira breadcrumb ligado ao usuário. **Correção:** desligar breadcrumbs de UI e de navegação no cliente; não enviar `user` (nem pseudonimizado) a partir do cliente; replay de sessão proibido; `beforeSend` que remove URL com query; teste que dispara o check-in e verifica que nenhum evento de erro contém o texto. Incluir no I11.

**7. k-anonimato só pelo tamanho da Turma não protege (RN-70, RF-32). Importante, E14.** Numa Turma de 5, "4 de 5 concluíram o Dia 3" identifica quem não concluiu para um Facilitador que conhece o grupo. Ver o número mudar quando alguém entra ou sai também identifica (ataque por diferença). Missões Fiz/Tentei por Dia têm o mesmo problema. **Correção sugerida:** suprimir **cada célula** com valor entre 1 e k−1 e também quando o complemento (membros − valor) estiver entre 1 e k−1; mostrar faixas ("menos de 5", "5 a 9", "10 ou mais") em vez de números exatos; atualizar o painel uma vez por semana, não em tempo real; considerar k = 10 para as contagens por Dia **[H]**. Pergunta ao psicólogo e ao jurídico: qual é o risco aceitável?

**8. "Já tenho conta" e link mágico abrem no navegador errado. Importante, E7.** O link mágico enviado por e-mail costuma abrir no navegador interno do app de e-mail. Lá o armazenamento é outro: o IndexedDB do Visitante não está, e a sessão fica num contexto que o PWA instalado não enxerga. A fila não sincroniza e a pessoa acha que perdeu a árvore. **Correção sugerida:** trocar link por código de 6 dígitos digitado no próprio app (o Better Auth tem plugin de OTP por e-mail **[V versão]**), com o link como alternativa. Teste manual no Android com Gmail.

**9. Visitante menor de idade. Importante, E7, com jurídico.** O I17 ("Público 18+") só barra a criação de Conta. Um menor usa tudo como Visitante, inclusive conteúdo de emoção e a História de Agar com `abuso_poder`. A especificação cita a Lei 15.211/2025 em E-09; não sei com segurança o que ela exige para um serviço como este **[V jurídico]**. **Pergunta:** a declaração 18+ vai para o RF-01/RF-02, antes da primeira Lição, ou o jurídico aceita o Visitante sem declaração? Até a resposta, implementar a declaração na entrada custa pouco.

**10. Exclusão "de todas as linhas" não alcança tudo. Importante, E16.** O RF-33 CA1 diz "Nada mais existe no servidor sobre a pessoa", e o RN-74 diz que a exclusão apaga tudo. Mas há backups e restauração a um ponto no tempo do provedor de banco, logs da plataforma com IP, eventos do Sentry, tabelas de sessão, de verificação e de rate limit. **Correção:** reescrever como "apaga todas as linhas da pessoa nos cinco schemas e nas tabelas de autenticação em até 24 h; cópias de backup expiram em até N dias **[V provedor]**; logs seguem a RN-75". Listar no ADR de LGPD cada lugar onde há dado pessoal e o prazo de cada um.

**11. Corrida no teto diário (RN-04). Importante, E9.** O teste previsto cobre "50 grants paralelos do mesmo grant → 1 lançamento". Não cobre duas sincronizações paralelas da mesma pessoa no mesmo dia com grants **diferentes** (duas abas, ou retry com lote parcial): as duas leem `daily_xp = 40` e as duas lançam 10. **Correção:** `UPDATE economy.daily_xp SET amount = amount + :xp WHERE user_id = :u AND day = :d AND amount + :xp <= 50 RETURNING amount` (com `INSERT … ON CONFLICT` antes) dentro da mesma transação, e só inserir no ledger se a linha voltou. Acrescentar teste de concorrência com grants distintos.

**12. `mission.code` único colide com versões de conteúdo. Importante, E2/E4.** `mission` tem `lesson_version_id` e `UNIQUE (code)`. Na segunda versão do Dia, a importação tenta criar a mesma Missão com outro `lesson_version_id` e falha, ou cria código novo e quebra a Raiz ("primeira marcação da mesma Missão"). **Correção:** Missão com identidade estável (`code`) separada da versão (`mission_version`), ou Missão ligada a `(path_id, day_number)`. O `SyncBatch` já manda `mission_code`, que é o certo.

**13. Revisão espaçada de Itens autorais precisa do pack antigo. Importante, E6.** Itens gerados se refazem com o código do Template, que está no bundle. Itens autorais (Dias 2, 3, 4, 6) só existem no pack do Dia de origem. O service worker guarda "os packs dos próximos 3 Dias"; uma Revisão no Dia 8 de uma Competência do Dia 3 precisa do pack do Dia 3 offline. Além disso, o Domínio exige "Itens autorais diferentes" em dias diferentes; com 3 ou 4 Itens por Competência, o banco esgota. **Correção:** guardar no aparelho todos os packs já abertos (a fatia inteira cabe em menos de 1 MB sem áudio, pelo orçamento de RNF-01) e, mais simples, pré-cachear todos os Dias publicados; definir o tamanho mínimo do banco de Itens autorais por Competência revisável (sugiro 6 **[H]**) ou declarar que Competências só autorais não entram na Revisão espaçada na fatia.

**14. A mesma regra roda em dois lugares. Importante, E6/E8.** O Visitante vê XP, Folhas, Revisão e "Por hoje está ótimo" calculados no aparelho; a Conta tem a verdade no servidor. A especificação não diz que é **o mesmo código**, nem quem vence numa divergência (fuso diferente, teto aplicado em outra ordem, Revisão feita em outro aparelho). O RF-05 CA1 ("mesmo XP depois de recarregar") vai falhar de forma intermitente. **Correção:** as regras de XP, teto, Domínio, agenda e projeção da Árvore são funções puras em `core/*/domain`, importadas pelo cliente e pelo servidor; o servidor sempre vence; depois de cada sincronização, o cliente substitui `progress_cache` pela resposta e mostra o número do servidor sem animação de perda. Teste de propriedade: aplicar a mesma sequência de eventos no cliente e no servidor dá o mesmo estado.

**15. Versões de Template precisam ficar no bundle para sempre. Importante, E3.** RNF-16 e RN-23 exigem recorrigir a partir de `(template_id, template_version, seed)`. Se a v2 de um Template substituir a v1 no código, tentativas offline feitas com a v1 chegam ao servidor sem o código da v1. **Correção:** registro de Templates por `(code, version)` imutável; versão antiga nunca é apagada nem editada; teste que falha se o hash do código de uma versão publicada mudar.

**16. Assinatura de revisor não prova nada (I14, RN-54). Importante, E4.** A assinatura é um bloco YAML que o editor escreve no PR (P5: "assinatura num arquivo, feita por PR do editor"). Qualquer pessoa com acesso ao repositório pode digitar o nome do psicólogo. E não está explícito que a assinatura vale só para o conteúdo que foi lido: se o texto mudar depois, a assinatura antiga continua lá. **Correção:** (a) a assinatura guarda o hash do bloco revisado, e o CI recusa se o hash atual for outro; (b) a assinatura só vale se o PR tiver aprovação de uma conta ligada àquele revisor (CODEOWNERS por pasta de domínio), ou se vier de um formulário simples que grava a assinatura por um robô com registro de quem aprovou. Pergunta ao fundador: os revisores aceitam ter conta no GitHub? Se não, o formulário é obrigatório.

**17. Preview para revisores × rascunho que "o CI nunca publica". Importante, E4/E18.** O E18 exige que o revisor leia o Dia no preview **antes** de assinar, mas o conteúdo sem assinatura é `draft`, e `draft` não é publicado. **Correção:** o build de preview inclui `draft` com a faixa "PREVIEW"; o build de produção exclui `draft`. Teste nos dois sentidos.

**18. Banco de preview pode copiar produção. Importante, E1/E2.** RF-37 CA1 exige banco de preview sem dados de produção. Se a integração do provedor criar o branch do preview a partir do branch de produção, ele nasce com os dados de produção. **Correção:** branch-pai de preview com só o seed determinístico; ADR e teste que verifica `count(*) = 0` em `identity.user` fora do seed.

**19. Rate limit sem onde guardar estado. Importante, E7.** RNF-07 pede rate limit em login, sincronização e criação de Turma; a stack exclui Redis, e funções serverless não têm memória compartilhada. **Decisão necessária:** tabela no Postgres com janela fixa (simples, sem serviço novo; recomendo), firewall da plataforma **[V plano e preço]** ou um serviço de chave-valor (dependência e custo novos).

**20. Provedor de e-mail é dependência oculta. Importante, E7/E9.** Link mágico (ou código), alerta de divergência do ledger (RN-10) e alertas de gasto exigem envio de e-mail. Nenhum provedor está na stack nem no custo (RNF-11). **Decisão necessária:** provedor, domínio de envio com SPF/DKIM, região, custo **[V]** e entrada no ADR de LGPD (o e-mail é dado pessoal que sai para um terceiro).

**21. As métricas do piloto não fecham (RF-38, F-15). Importante, antes do piloto (P).**
- "Retorno por escolha em 7 e 30 dias" exige ligar o evento `graduated` à atividade posterior da mesma pessoa, mas `product_event` não leva `user_id` "quando o tipo for anônimo". Ou o evento leva `user_id`, ou a métrica não existe.
- "Formaturas com **ação relatada**" não tem definição de dado: a resposta "o que mudou fora do app?" é local e não vai ao servidor. Se "ação relatada" for "pelo menos N Missões Fiz/Tentei", isso precisa estar escrito.
- O Visitante é invisível ao servidor por desenho. Quem usa sozinho e nunca cria Conta não aparece em nenhuma métrica, e o piloto vai medir só quem criou Conta (viés de seleção).
- `product_event.cohort_id` + `day` + `choice` em Turmas pequenas reidentifica.
- **Correção:** escrever a definição de cada métrica como consulta SQL sobre colunas existentes antes do piloto; decidir se haverá contagem anônima de Visitantes (por exemplo, "Dia concluído" sem identificador, como o contador de ajuda) e registrar a limitação nos critérios de go/no-go.

**22. Dia da Trilha × semana do Círculo. Importante, produto, antes de E14.** "Dia" não é dia do calendário (glossário), mas o Círculo é semanal no calendário e o roteiro é "do Dia 7". Numa Turma real, na semana do primeiro Círculo, uma pessoa está no Dia 2 e outra no Dia 8. O painel mostra "concluíram cada Dia", mas o roteiro não diz o que fazer com o descompasso. **Pergunta:** no modo Turma, o app sugere um ritmo (por exemplo, "esta semana: Dias 1 a 7")? O Facilitador escolhe a semana? Sem isso, o E19 ("um Facilitador conduz o Círculo do Dia 7") mede algo que o produto não organiza.

**23. "Sair agora" e o botão Voltar (RF-25 CA1). Importante, E5.** Navegadores não permitem apagar o histórico. `location.replace` troca só a entrada atual; se a pessoa passou por três telas até a de crise, Voltar volta para a anterior. **Correção:** as telas de crise e ajuda abrem como sobreposição sem empurrar entradas no histórico (coerente com B1), e "Sair agora" faz `replace` para a tela neutra. Testar no Android com o gesto de voltar do sistema e no PWA instalado. Decidir também se "Sair agora" limpa a tela do gerenciador de apps recentes (o Android mostra a última tela como miniatura) **[V viabilidade]**.

**24. Capacidade de execução sem estimativa. Importante, gestão.** São 20 etapas, um engenheiro implícito, nenhuma estimativa e nenhuma data (F-12 aberta). Minha estimativa grosseira para uma pessoa experiente, só código, sem conteúdo: E0 a E17 em 10 a 16 semanas **[H]**. O caminho crítico real é E18 (revisores e licença). **Pedido:** fixar a data do primeiro uso real e cortar, se preciso, nesta ordem: E12 cifragem (já é P), E17 Lighthouse no CI, E15 views além de duas, E14 roteiro em áudio.

### 2.3 Menores

**25. Semente de geração não cabe em `integer`.** `fnv1a32` devolve inteiro sem sinal até 4.294.967.295; o `integer` do Postgres é com sinal (até 2.147.483.647). Usar `bigint` em `answer.seed`, ou guardar como `seed - 2^31`. Teste com semente acima de 2^31.

**26. Datas do cliente são confiáveis só para o futuro.** O servidor corrige `completed_at` no futuro, mas aceita qualquer data no passado. Dá para forjar "dois dias diferentes" para o Domínio ou fugir do teto diário. O impacto é baixo (XP não vale nada), mas a regra precisa existir: rejeitar `completed_at` anterior à criação do Perfil no aparelho menos uma folga, ou anterior a 90 dias **[H]**, e registrar `origin`.

**27. Tamanho do lote de sincronização sem limite.** Semanas offline geram fila grande; as funções serverless têm limite de corpo e de tempo **[V plataforma]**. Definir no contrato: no máximo 100 eventos por lote, cliente fatia, servidor responde 413 com tamanho aceito.

**28. Cache de packs "dos próximos 3 Dias".** Com todos os Dias abertos e a fatia inteira abaixo de 1 MB sem áudio, cachear todos os Dias publicados é mais simples e resolve o item 13. Áudio fica sob demanda (RF-29).

**29. Rota do Dia 5.** RF-09 CA1 exige 200 para "qualquer Dia"; o Dia 5 aparece como "Em breve" e "ainda não existe". Escrever: o teste do I1 cobre os Dias publicados; um Dia não publicado mostra "Em breve" com 200 e sem conteúdo.

**30. `discernment` no Dia 2 (`techne`).** RF-12 diz que `discernment` é usado em `ethos`; a grade do Dia 2 (`techne`) prevê "depende" como `discernment`. Decidir se `techne` pode ter `discernment` (sugiro: sim, no máximo 1, mesma regra de RN-25) e escrever no schema.

**31. Contagem de Itens do Dia 3.** "4 autorais … ; 1 `discernment` opcional" não diz se o `discernment` está entre os 4. RN-25 exige pelo menos 3 `knowledge`. Escrever "4 `knowledge` + 1 `discernment` opcional".

**32. Ordem do onboarding.** RF-02 manda "Começar agora" levar à primeira Lição; RF-03 põe três telas e uma pergunta aberta antes; RF-02 CA3 quer o primeiro Item em até 2 minutos. Escrever a ordem: entrada → telas de onboarding (puláveis) → Dia 1; ou Dia 1 primeiro e onboarding depois da primeira Lição. A segunda opção protege a meta de 2 minutos **[H]**.

**33. Dia de descanso (RN-41).** "Conta como praticado se cair na semana corrente, mesmo sem uso": conta desde segunda ou só quando o dia chega? Proposta: conta a partir do próprio dia; trocar o dia de descanso no meio da semana não conta dois dias.

**34. Regras de conteúdo que o CI não consegue verificar.** RN-50 ("narra milagre de cura ou provisão") e RN-55/I25 ("lição que fale de esforço, disciplina ou contentamento") dependem de leitura humana. **Correção:** campo obrigatório `topics[]` com valores fechados (`esforco`, `disciplina`, `contentamento`, `milagre_cura`, `milagre_provisao`, …) preenchido pelo editor e conferido pelo revisor; o CI verifica a consequência a partir do campo. Escrever que a classificação é Nível 1.

**35. Lint de termos proibidos precisa de regras exatas.** "Sementes como moeda" e "nível com nome" dependem de contexto; "semente" é permitida na linguagem da Árvore; "Semente" é também um dos nomes de nível proibidos. O lint precisa varrer o conteúdo **e** as strings da interface em `apps/web` e `packages/ui`. **Correção:** arquivo `content/lint/terms.yaml` com expressões exatas, escopo (conteúdo, UI, ambos) e lista de exceções revisada pelo editor.

**36. Referências bíblicas sem formato canônico.** RN-51 ("Rm 12:2 só com 12:1") exige interpretar referências e intervalos. Falta o formato: abreviações dos livros, separadores, intervalos entre capítulos e a diferença de numeração entre tradições (Salmos, por exemplo), que f mencionou. **Correção:** referência estruturada no YAML (`{book: "ROM", chapter: 12, verse_start: 1, verse_end: 2}`) com lista fechada de códigos de livro, e exibição em português gerada a partir dela.

**37. Contatos de ajuda vencidos travam todo deploy.** O CI recusa publicar se `verified_at` passar de 180 dias. Isso bloqueia também correções de segurança sem relação com os contatos. **Correção:** falha só em builds que mudam `content/`; nos outros, aviso; e um job agendado abre issue 30 dias antes do vencimento.

**38. PIN: o modelo de ameaça não está escrito.** Com PIN de 4 a 6 dígitos, quem tem o aparelho e copia o IndexedDB testa todas as combinações fora do celular, por mais iterações de PBKDF2 que haja. A cifragem protege contra quem abre o app (família, colega), não contra quem copia os dados. **Correção:** escrever esse modelo no ADR de E12 e no texto do RF-06 CA2.

**39. "O servidor não sabe que o Visitante existe" é forte demais.** O Visitante baixa o app, o manifesto e os packs; a plataforma registra IP e horário. Reescrever: "o servidor não recebe nenhum dado de aprendizagem, fé ou reflexão do Visitante".

**40. Store `profiles` dentro de "um banco por Perfil".** A lista de Perfis não pode morar dentro do banco de cada Perfil. Corrigir §7.2: um banco `evolum-meta` com `profiles`; um banco por Perfil com as demais stores.

**41. Repositório público ou privado?** RN-53 manda manter o texto bíblico licenciado fora da licença aberta; F-11 quer o currículo aberto. Se o repositório for público, o texto licenciado não pode estar nele. Decidir: repositório privado com exportação aberta do currículo, ou texto licenciado num repositório ou armazenamento separado.

**42. IDs do Better Auth.** A convenção de chaves UUIDv7 pode não valer para as tabelas geradas pelo Better Auth, que têm gerador de ID próprio **[V]**. Decidir no ADR de E2 e tipar as chaves estrangeiras para `user.id` de acordo.

**43. Botão "Ler na sua Bíblia" sem destino.** Se abrir um site externo de Bíblia, entrega a terceiro o que o I11 esconde do nosso servidor. Proposta: o botão só mostra a referência em letra grande, para a pessoa procurar na Bíblia de papel ou no app que já usa; nenhum link externo.

**44. Orçamento de bundle e custo.** JS inicial ≤ 150 KB gzip com App Router, cliente de autenticação, IndexedDB e service worker é apertado, mas possível **[H]**. Custo ≤ US$ 50/mês depende de planos e preços que não conferi **[V]**. Os dois já estão marcados como hipótese; só registro que podem cair na fase 0.

**45. Serwist e o empacotador do Next.** Versões recentes do Next.js usam Turbopack por padrão, e a integração do Serwist depende de configuração específica **[V compatibilidade na data de E1]**. Se não houver suporte, as saídas são construir com webpack ou escrever o service worker à mão (o app shell é pequeno). Já está em E-07; sugiro que o ADR de stack tenha o plano B escrito.

**46. Consentimento sem lista de finalidades.** `consent.purpose` não tem valores definidos. Proposta inicial para o jurídico: `termos_uso`, `politica_privacidade`, `participacao_turma` **[V]**.

**47. Fase 0 em paralelo com E1 a E10.** A fase 0 "tem poder formal de derrubar decisões" enquanto o código é escrito. Isso é certo, mas o retrabalho cai nas telas (E5 a E13). Sugiro marcar no backlog o que é mais provável de mudar (nomes, onboarding, Árvore visual) e não polir essas telas antes da primeira rodada de protótipo.

---

## 3. A voz do agente 2 (D2) na especificação

Verifiquei cada requisito marcado **[D2]** em n, do ponto de vista de quem vai implementar e testar.

| Requisito [D2] | Onde | Implementável? | Testável por código? | Observação |
|---|---|---|---|---|
| Água dada a todos, nunca muda (Jr 17:7-8) | Glossário, RN-13 | Sim, trivial | Sim (teste de projeção: Água presente com zero eventos) | Incluir no teste de propriedade do I5 |
| Retorno sem culpa, E2E dos 30 dias | I4, RF-27 CA1, E13 | Sim | Sim (Playwright com relógio simulado) | Estender a lista de palavras proibidas a "sentimos sua falta", "você sumiu" e números de dias; rodar com Modo calmo ligado e desligado |
| Nenhum evento de `estudo_fe`/`pratica_fe` chega ao servidor | I7, E15 | Sim | Sim, **desde que o teste inspecione URL e cabeçalhos, não só o corpo** (item 1) | Hoje o desenho de rotas viola o requisito; é o B1 |
| Gates de regime no XP | RN-05 | Sim | Sim (teste de que nenhuma `reward_rule` aceita os regimes e tipos proibidos) | Acrescentar `CHECK` no banco: `allowed_regimes <@ ARRAY['techne','ethos']` |
| Farinha e Torá / Mt 6:25-34 | I25, RN-55 | Parcial | Só a existência dos quatro campos | A classificação "fala de esforço" é humana (item 34). É Nível 1, como n já diz |
| Credo de base e revisor pentecostal | F-13 | Sim | Sim (domínio de revisão) | Deixar `biblical_pentecostal` já no enum de `review_domains`, desligado por configuração, para que a decisão do fundador vire uma linha de YAML |

Duas observações:
1. O D2 pediu uma **"declaração de fé mínima"** (D2 §11, item 6). Ela não aparece entre os entregáveis de E0. Sugiro acrescentar `docs/foundation/declaracao-de-fe.md` como modelo para o fundador assinar, ligado a F-01 e F-13. É documento, não código.
2. O D2 aceitava XP para estudo bíblico; n adia para a fase 2 (§11, item 6). Do ponto de vista técnico, o adiamento é barato de reverter: basta uma nova `reward_rule` e uma mudança no gate. O custo real é de LGPD (inferência de religião) e de sentido, como m já registrou. Concordo com o adiamento.

---

## 4. O que está bom e não deve mudar

Para que a revisão não mexa no que funciona:
- Visitante primeiro, Conta depois; nada íntimo no servidor; pack idêntico para todos.
- Ledger append-only imposto pelo banco, idempotência por constraint, cliente sem valor de XP, recorreção no servidor.
- Árvore como projeção sem tabela, com teste de propriedade de não regressão.
- Motor de Itens determinístico (Template + Semente), sem `Math.random`, com testes de propriedade.
- Conteúdo como código com regras de publicação no CI e mensagens em português.
- Ajuda no app shell, testada em modo avião sem Conta.
- Fronteiras de import impostas por lint e a lista do que não construir (§11).
- Um padrão de implementação para cada decisão pendente do fundador (§12.1).

---

## 5. Veredito

**Precisa de revisão.**

A revisão é pequena e técnica. Peço, antes de E5:
1. ADR "renderização do aprendiz e privacidade de rota" (item 1), com o teste do I11 ampliado para URL e cabeçalhos.
2. ADR "Perfis, sessão e junção de fila" (item 2).
3. Correção do modelo de tentativa (item 3) e da identidade do Dia, incluindo o Dia 7 (item 4), com as mudanças em §7.1 e §8.4.
4. Correções de texto que custam minutos: I33 × `product_event` (5), `mission` versionada (12), `bigint` na semente (25), `profiles` (40), Dia 3 (31), `discernment` em `techne` (30).

Peço antes do primeiro uso real (E19): itens 6 a 11, 16, 17, 19, 20, 22 e 23. Antes do piloto avaliativo: item 21.

Posso começar já E0 a E4: documentos, monorepo e CI, banco com papéis, motor de Itens e pipeline de conteúdo. Nada disso depende dos bloqueantes, e o E4 é onde as correções 12, 16, 17, 34, 35 e 36 entram de qualquer forma.

---

## 6. Segunda verificação (29/11/2026, sobre a Revisão 1 de n)

> Li de novo `n` na íntegra (§0 a §14) e conferi cada item deste parecer contra o texto, não só contra o registro de §14. O pedido do usuário foi repetido nesta rodada ("sim, inclua o agente 2"); mantenho a leitura agente 2 = **D2** e verifico os pontos dele em §6.4.
> Legenda: **Resolvido** = o texto decide e o teste existe; **Aberto com padrão** = depende de pessoa de fora da engenharia, mas há comportamento definido e não bloqueia código; **Parcial** = a correção entrou, mas deixa um furo que descrevo em §6.3.

### 6.1 Itens resolvidos

| # | Item | Situação | Conferido em n |
|---|---|---|---|
| 1 (B1) | Rota da História vaza | **Resolvido.** Shell estático, blocos sensíveis como estado de tela, lint de `cookies()`/`headers()` em `(learn)`, teste de build contra página dinâmica, teste de I11 com corpo, URL, query e cabeçalhos, com e sem sessão. Sobra um vazamento por áudio e por middleware (N1) | §8.6, I11, RF-17 CA5, §8.5 regra 7, E5, E11 |
| 2 (B2) | Perfis × sessão | **Resolvido** no caminho online. Ligação Perfil ↔ Conta, logout na troca, "Não juntar" como padrão, E2E de isolamento. Sobra a troca de Perfil sem rede (N2) | §8.7, RF-05, RF-06 CA5 e CA6 |
| 3 (B3) | Modelo de tentativa | **Resolvido.** Primeira resposta (RN-28), `variant` + `short_slots`, `kind ∈ {lesson, review}`, `assessment_role` derivado de `lesson_slot`, pré-teste parcial analisado por Item, Revisão como slot `purpose: review` com dois `learning_event` | RN-02, RN-03, RN-28, RF-10, RF-34, §7.1, §8.4 |
| 4 (B4) | `subject_id` e Dia 7 | **Resolvido.** `subject_id = '{path_code}:{day_number}'`; `lesson_version.kind` com `CHECK` coerente; Dia de pausa conclui com "Seguir"; RN-26 trata o Dia de pausa como concluído | RN-02, RN-08, RN-26, RN-27, §7.1 |
| 5 | I33 × `product_event` | **Resolvido** (`app_event`, `sequence`, casos de teste que passam e que falham) | I33, E1 |
| 6 | Sentry | **Resolvido** | §8.9, RF-24 CA3, E5 |
| 8 | Link mágico no navegador errado | **Resolvido** (código de 6 dígitos; plugin **[V]** em E-07) | RF-05 CA5, §8.1, E7 |
| 11 | Corrida no teto diário | **Resolvido.** O UPDATE condicional está correto em READ COMMITTED: a segunda transação espera o bloqueio da linha e reavalia o `WHERE` com o valor novo. Teste com grants diferentes em E9 | RN-04, §8.4, E9 |
| 12 | `mission.code` × versões | **Resolvido** (`mission` + `mission_version`, teste em E2 e E10) | RN-39, §7.1 |
| 14 | Mesma regra em dois lugares | **Resolvido** (funções puras, servidor vence, teste de propriedade, regra para o caso "Não juntar") | §8.8, §8.5 regra 6, E9 |
| 15 | Templates para sempre | **Resolvido** (`registry.ts` + `lock.json`) | RN-34a, RNF-16, E3 |
| 17 | Preview × `draft` | **Resolvido** | RF-37, E4 |
| 18 | Banco de preview | **Resolvido** (`preview-base`, teste de contagem) | RF-37 CA1, E1, E2 |
| 19 | Rate limit sem estado | **Resolvido** (tabela com janela fixa, limpeza em 24 h, apagada na exclusão) | RNF-07, §7.1, §8.10 |
| 25 a 40, 42 a 47 | Menores | **Resolvidos** como descrito em §14.3. Conferi `bigint` + teste acima de 2^31, limite de 100 eventos + 413, `topics[]`, `terms.yaml`, `books.yaml`, contatos que só falham com mudança em `content/`, modelo de ameaça do PIN, `evolum-meta` | §14.3 |

### 6.2 Itens ainda abertos

**Abertos com padrão (não bloqueiam código; dependem de fora da engenharia).** Estão bem tratados: cada um tem comportamento padrão e dono em §12.

| # | O que falta | Dono | Antes de |
|---|---|---|---|
| 7 | Valor de k e risco aceitável | PSI + jurídico (E-17) | E19 |
| 9 | Se a declaração 18+ na entrada basta para o Visitante | Jurídico (E-09) | E7 |
| 10 | Prazos de backup, Sentry e e-mail | Engenharia + jurídico (E-18) | E16 |
| 20 | Escolha e custo do provedor de e-mail | E-14, F-12 | E7 |
| 21 | N de "ação relatada" e contagem de Visitantes | F-15 | Piloto |
| 22 | Semana da Turma ajuda ou pressiona | Fase 0 (E-15) | E19 |
| 23 | Miniatura de apps recentes | E-16 | E5 |
| 24 | Data do primeiro uso real | F-12 | — |
| 41 | Repositório aberto ou não | F-11 | Publicação aberta |

**Parciais (a correção entrou, mas o furo continua).**
- **Item 7 (k-anonimato).** A supressão por célula e por complemento está certa, mas a faixa "menos de 5" convive com a supressão de 1 a 4. Na prática, "menos de 5" só aparece quando o valor é **0**, ou seja, é um número exato que diz o estado de cada membro ("ninguém fez a Missão do Dia 3"). Ver N7.
- **Item 13 (banco de Itens autorais).** RN-29 diz que uma Competência só autoral com menos de 6 Itens "só atinge Domínio se a pessoa refizer a Lição noutro Dia do calendário com outros Itens". Mas os Itens autorais de uma Lição são fixos por slot: refazer mostra os mesmos Itens. Nada no texto diz como refazer um Dia concluído nem de onde viriam "outros Itens". Ver N5.
- **Item 16 (assinatura de revisor).** O `block_hash` resolve a validade do conteúdo. O `CODEOWNERS` não resolve a aprovação por domínio. Ver N4.
- **Item 26 (datas no passado).** A regra entrou, mas colide com o Visitante. Ver N3.

### 6.3 Novos problemas

Severidade: igual à de §2. **Nenhum é bloqueante.** Os importantes devem entrar no ADR ou no texto da etapa indicada.

**Importantes**

**N1. Áudio sob demanda e middleware vazam o que o I11 protege. E5/E11.** O pack não tem áudio (RNF-01), e o áudio é "baixado sob demanda" (RF-29, RF-30). O áudio humano da História (RF-17 CA4) vira uma requisição própria, na mesma origem, com cookie de sessão, IP e horário, feita só quando a pessoa abre a História e toca em "Ouvir". Se o nome do arquivo for um hash, o teste de I11 (que procura ids de bloco) não pega. O mesmo vale para um `middleware.ts` do Next que rode em todas as rotas: ele recebe caminho e cookie no servidor. **Correção:** (a) o áudio de blocos de fé, de emoção e de cuidado só é baixado junto com o áudio do Núcleo do mesmo Dia, num único pedido, ou de uma origem sem cookie, e o teste de I11 recebe a lista de URLs de áudio desses blocos; (b) o `matcher` do middleware exclui `(learn)`, `/packs/*` e o áudio, com teste.

**N2. Troca de Perfil sem rede deixa a sessão viva. E7.** O cookie de sessão é `httpOnly`; o JavaScript não consegue apagá-lo. Se a troca de Perfil acontece offline, o logout no servidor falha e o cookie fica. Quando a rede volta, o Perfil 2 faz requisições com a sessão do Perfil 1. §8.7 item 6 protege a sincronização, mas não `GET /api/me/tree`, exportação nem "Excluir minha Conta" (RF-33). §8.7 item 1 também não diz como se impede que a mesma Conta entre num segundo Perfil do mesmo aparelho. **Correção:** a troca offline grava `pending_logout` em `evolum-meta`; enquanto ele existir, o cliente não faz nenhuma chamada autenticada, só o logout. Todo cliente de API autenticada passa por um guarda que compara o `user_id` da sessão com o `linked_user_id` do Perfil ativo. No login, o app procura o `user_id` nos outros Perfis de `evolum-meta` e recusa se achar. E2E: trocar de Perfil em modo avião, voltar a rede, e o Perfil 2 não recebe resposta autenticada.

**N3. RN-76 descarta o histórico do Visitante. E8.** O produto é "Visitante primeiro, Conta depois". Quem usa o app por quatro meses e só então cria Conta tem uma fila com eventos de mais de 90 dias, que a RN-76 rejeita como `stale`. O servidor devolve menos XP e menos Árvore que o cache local, e §8.8 chama isso de bug e mostra a união: o aparelho passa a mostrar algo que o servidor nunca terá. **Correção:** o limite do passado vale a partir de `adult_declared_at` do Perfil (enviado na primeira sincronização), não de 90 dias fixos; ou a primeira sincronização depois de criar a Conta aceita qualquer data posterior à criação do Perfil. Teste com fila de 120 dias.

**N4. `CODEOWNERS` não impõe aprovação por domínio dentro de um arquivo. E4.** O conteúdo está organizado por Dia (`content/days/03.yaml`), não por pasta de domínio, e um arquivo de Dia tem blocos de PSI, BIB e LS. O `CODEOWNERS` do GitHub trabalha por caminho de arquivo; com vários donos na mesma linha, basta **um** aprovar. Ele não garante "PSI e os dois biblistas aprovaram os blocos deles". **Correção:** um check próprio de CI que lê as aprovações do PR pela API do GitHub, cruza a conta com `content/reviewers.yaml` e exige, para cada bloco alterado, aprovação de um Revisor de cada `review_domain` daquele bloco. O `CODEOWNERS` fica só como alerta de quem deve ser chamado. Teste com PR aprovado só pelo biblista num Dia que exige PSI.

**N5. Domínio de Competência só autoral e o botão "Praticar". E6/E8.** Dois furos ligados. (a) Como dito em §6.2, com menos de 6 Itens autorais a Folha das Competências de emoção (Dias 3 e 6, todos autorais) fica inalcançável na fatia; o texto diz o contrário. (b) RF-13 e RF-16 dizem que "Praticar" na Árvore cria uma Revisão avulsa (`kind: review`). Não está dito se "Praticar" serve qualquer Competência ou só as devidas pela agenda, se dá XP (RN-03 dá 10 por Competência por dia, até o teto) e se avança a agenda. O servidor também não confere se a Competência estava devida. **Correção:** escrever que Competência não revisável não tem Folha na fatia (e a Árvore não promete Folha para ela), ou exigir os 6 Itens como condição de publicar o Dia; definir "Praticar" como "só Competências revisáveis; dá XP pela RN-03; avança a agenda só se a Competência estava devida", e o servidor conferir `next_review_on`.

**N6. O navegador pode apagar o IndexedDB e o cache. E6.** A P1 tem "Android de entrada com memória cheia". Sem armazenamento persistente, o Chrome pode remover os dados da origem quando falta espaço. Para o Visitante, isso apaga Árvore, fila e Espaço pessoal sem aviso; RF-30 ("packs nunca são apagados") não pode ser garantido pelo app. **Correção:** pedir `navigator.storage.persist()` depois da primeira Lição (o PWA instalado tende a recebê-lo **[V]**); registrar o resultado só no aparelho; se negado, a oferta "Guardar minha árvore" diz que o celular pode apagar os dados; reescrever RF-30 como "o app não apaga". Medir em E17 nos 3 aparelhos.

**N7. Painel do Facilitador: faixa degenerada e Dia de pausa. E14.** (a) Com 1 a 4 suprimidos, a faixa "menos de 5" só mostra 0 (ver §6.2). **Correção:** suprimir 0 também (célula "—" para 0 a k−1) e começar as faixas em "5 a 9". O mesmo vale para o valor igual ao total de membros quando o total é exato para o Facilitador. (b) A conclusão do Dia de pausa só existe no aparelho (RN-27), então a linha "concluíram o Dia 7" fica sempre vazia, justo na semana do Círculo. **Correção:** o painel não lista Dias `rest`.

**Menores**

- **N8. Rota do Dia 5.** RF-09 CA2 quer 200 para o Dia 5, mas RF-09 CA3 gera rotas estáticas só "para cada Dia do manifesto", e o Dia 5 não está nele. Gerar `/dia/{n}` para todos os Dias da Trilha (1 a 21), com "Em breve" quando não há pack.
- **N9. `path_code` no `SyncBatch`.** O lote manda `lesson_day` sem a Trilha. Hoje há uma só; a Formatura (P) oferece "Começar outra trilha". Acrescentar `path_code` agora custa uma linha.
- **N10. RNF-06 esquece as preferências.** A lista do que o servidor recebe não inclui os campos de `identity.profile` (fuso, letra, Modo calmo, meta, dia de descanso, hora preferida), que §7.2 manda espelhar. Como está, o teste de rede de E11 falharia ou proibiria o espelhamento. Acrescentar à lista e nomear a rota.
- **N11. Tentativas no código de 6 dígitos.** RNF-07 limita o envio do código, não a verificação. Definir validade (ex.: 10 min) e no máximo 5 tentativas por código **[V opção do plugin]**.
- **N12. Excluir a Conta de um Facilitador.** `cohort.facilitator_user_id` aponta para `user.id`. Não está dito o que acontece com a Turma (e com os vínculos dos membros) quando o Facilitador exclui a Conta. Proposta: a Turma é encerrada, os vínculos são apagados e os membros veem "Sua turma foi encerrada".
- **N13. Numeração do slot de Revisão.** O slot `purpose: review` não existe em `lesson_slot`. Fixar a convenção (ex.: slot 99) e escrever que, para ele, `assessment_role = none` e a cobertura de RN-02 não o conta.
- **N14. Login com Google no PWA instalado.** O teste de RF-05 CA5 cobre só o código por e-mail. O retorno do OAuth no PWA instalado também precisa de teste manual em Android antes de E19.
- **N15. Texto licenciado em pack público.** §8.1 tira o texto licenciado do repositório, mas ele entra no pack, que é um JSON público e baixável por qualquer pessoa (e o preview também, se não tiver proteção). Conferir se a licença permite isso **[V F-09]** e ligar a proteção de deploy nos previews.
- **N16. I33 e `order`.** A comparação por palavra faz `sort_order` ou `display_order` falharem. Está certo, mas escrever no AGENTS.md: usar `position`.
- **N17. Forma.** Os critérios de aceite de RF-06, RF-10 e RF-25 estão fora de ordem (CA5 antes de CA3); em §8.4, a regra do 413 está no fim do processamento, mas acontece antes do passo 1.

### 6.4 Agente 2 (D2)

| Ponto de §3 | Situação |
|---|---|
| Água no teste de I5 | **Resolvido** (RN-13, E10: "zero eventos → Água presente") |
| Teste dos 30 dias ampliado, com Modo calmo ligado e desligado | **Resolvido** (RF-27 CA1) |
| Nenhum evento de fé chega ao servidor | **Resolvido** para corpo, URL e cabeçalhos; **falta o áudio da História** (N1) |
| Gates de regime com `CHECK` no banco | **Resolvido** (RN-05, teste em E2) |
| I25 / RN-55 | **Resolvido** no limite possível: Nível 1 com consequência verificada por `topics[]` |
| `biblical_pentecostal` desligado no enum | **Resolvido** (RN-54, F-13) |
| Declaração de fé mínima | **Resolvido** (E0, `docs/foundation/declaracao-de-fe.md`) |
| XP no estudo bíblico adiado | Mantido, de acordo |

O D2 está completo na especificação. O único ponto dele que ainda depende de engenharia é o N1.

### 6.5 Veredito final

**Aprovada para implementar, com ressalvas.**

1. Os quatro bloqueantes (B1 a B4) estão resolvidos no texto, com decisão e teste. Os 20 importantes estão resolvidos ou têm padrão e dono em §12. A revisão foi feita com cuidado: o registro de §14 confere com o corpo do documento.
2. Os novos problemas não mudam a arquitetura. São furos de borda que a primeira revisão abriu ou não viu. Nenhum impede começar a etapa seguinte; cada um tem etapa certa para entrar:
   - **E4:** N4 (check de aprovação por domínio).
   - **E5:** N1 (`matcher` do middleware) e N8.
   - **E6:** N5 e N6.
   - **E7:** N2, N11 e N14.
   - **E8:** N3, N9, N10 e N13.
   - **E11:** N1 (áudio).
   - **E14:** N7 e N12.
3. **Pode começar já de E0 a E4.** E5 em diante começa quando os ADRs de E5 e E7 registrarem §8.6, §8.7 e §8.9, **acrescidos de N1 e N2**. Peço que N3 a N7 entrem no texto de n (uma Revisão 2 curta) antes de E6, porque mudam regras que E6, E8 e E14 implementam e testam.
