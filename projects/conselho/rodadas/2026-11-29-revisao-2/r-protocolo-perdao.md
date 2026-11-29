# Parecer (r) · Revisão 2: Perdão no MVP, lição e protocolo de segurança

> **Papel:** psicólogo clínico (PhD), conselho Evolum.
> **Data:** 29/11/2026.
> **Pergunta respondida:** como colocar o perdão no MVP (decisão F-06 do fundador) de forma que se possa implementar, testar e publicar com integridade.
> **Fontes lidas:** `decisoes-fundador.md` (F-03 a F-14); meu parecer `r-psicologo.md` (§2, §3, §4, §5, §9); `d2-cristao.md` (tabela de versículos, Ef 4:32; §8 Perdão); `hb-escola-herois-da-fe.md` (§1.1, §1.3, §2, §5.4, tabela de verificação, item 1); `q-comunicacao-pnl.md` (§2, §4, §5, §6, §7); `u-contemplativo-cristao.md` §6; `n-especificacao-implementacao.md` (§1, §2.2 I10–I12 e I22–I23, §4.6 RF-23 a RF-25, §6.5 RN-35 a RN-38, §6.7 RN-52 a RN-56, §6.8 RN-60 a RN-65, §9, E4, E5); `f-arquiteto-sistemas.md` §4.2 (Dias 12 a 21).
> **Convenções:** [H] hipótese a validar; [V] conferir antes de uso público; [F] decisão do fundador; [D2] recomendação do teólogo d2. Nada aqui substitui a revisão de um psicólogo com CRP ativo.

---

## 0. Conclusão em uma página

1. **A decisão está tomada e não a reabro.** Eu tinha recomendado deixar o perdão fora do MVP. O fundador decidiu incluí-lo, com protocolo. Meu trabalho agora é reduzir o risco. O risco não some: um app cristão que fala de perdão a pessoas de baixa renda, muitas em celular compartilhado, **vai** ser lido por vítimas de violência e **pode** ser citado por agressores ("até o app diz que você tem de me perdoar"). O protocolo abaixo é desenhado para que o próprio texto da lição sirva de defesa da vítima, e não de arma contra ela.
2. **Uma lição só, no Dia 16 do piloto, fora da fatia de 7 dias.** Título: **"Perdão: o que é e o que não é"**. Ela substitui o Núcleo "Dar nome ao próprio erro"; a parte de pedir desculpas sem "mas" fica como uma tela da lição e como alternativa de Missão. A História do Bloco passa de Jacó para **José e os irmãos** (Gn 42 a 45), com **Ef 4:32** como versículo-chave. José é a melhor história para este protocolo porque ele **testa os irmãos antes de confiar** e porque se reconcilia **quando já não corre perigo**.
3. **Só ofensas de baixa gravidade nos exercícios.** A lição diz, antes de qualquer exercício, que não é para violência nem abuso. Todos os exemplos são fictícios e cotidianos (dinheiro emprestado, fofoca, injustiça no trabalho).
4. **Protocolo em seis camadas, todas testáveis:** aviso com "Pular sem perda"; portão de segurança **por botões**, sem pergunta aberta e sem registro; primeira tela fixa de distinções, gerada pelo sistema e não digitada pelo autor; bloco de ajuda com **Ligue 180, CVV 188, Disque 100 e 190**; "Sair agora" em **todas** as telas da lição; carta não enviada que, por padrão, **não é salva**.
5. **Nenhum dado sobre perdão sai do aparelho**, e nada mede se a pessoa perdoou. A Missão mede uma ação ("escrevi"), e "ainda não" é uma resposta completa.
6. **I22 muda de "perdão fora do MVP" para "perdão só com o protocolo P"**, e o lint da E4 deixa de recusar `topic: perdao` para passar a **exigir** o protocolo. A infraestrutura entra no build (com fixtures); o conteúdo real só vai ao piloto com assinaturas conjuntas de PSI e do revisor evangélico sobre o mesmo `block_hash`.
7. **Sem assinatura do psicólogo com CRP, a lição não vai ao ar.** O Dia 16 usa um substituto de `technē`. Não há exceção, inclusive porque a própria F-06 exige essa revisão.

---

## 1. A lição do MVP

### 1.1 Identificação

| Campo | Valor |
|---|---|
| Dia | **16** do piloto (Semana 3, "Voltar e multiplicar"). Não entra na fatia (Dias 1, 2, 3, 4, 6, 7, 8) |
| Título | "Perdão: o que é e o que não é" |
| Regime | `ethos` (convidado; quiz só de conceito) |
| `topics[]` | `perdao` (valor novo em `content/topics.yaml`), `relacao`, `emocao` |
| `sensitive_flags[]` | `perdao_violencia`, `abuso_poder` |
| `content_warning` | `true` |
| `review_domains` | `mental_health` + `biblical_evangelical` (conjunta, mesmo `block_hash`); `jewish` se o Bloco trouxer leitura judaica (F-13); `plain_language` |
| Pré-requisitos no currículo | Dia 5 (onde fica a ajuda), Dia 12 (pausa e assertividade: limite antes de perdão), Dia 15 (medo e evitação) |

**Por que o Dia 16 e não antes.** Três razões: (a) a pessoa já passou duas vezes pelo caminho da tela de ajuda e sabe onde ela está; (b) o Dia 12 já ensinou limites e assertividade, e perdão sem limite é o que mais machuca vítimas; (c) a Semana 3 é a do arco "voltar", em que o perdão faz sentido narrativo. Na fatia, o perdão não entra, porque a fatia testa mecanismos e o psicólogo com CRP ainda não está nomeado (F-10).

### 1.2 Objetivo

Ao fim da lição, a pessoa sabe **distinguir** perdão de reconciliação, de esquecimento, de desistir de justiça e de obrigação; sabe que perdoar é um **processo interno, voluntário e sem prazo**; e conhece **um caminho prático** para lidar com uma mágoa pequena, além de saber pedir desculpas sem justificativa. **Não é objetivo** que a pessoa perdoe alguém, nem hoje nem depois.

Base técnica (camada "O que a psicologia diz", `tradition: ciencia`): os modelos de intervenção em perdão de **Robert Enright** (modelo de processo) e de **Everett Worthington** (REACH) tratam o perdão como processo interno, voluntário e separado da reconciliação, com efeitos modestos sobre raiva e ressentimento em ofensas interpessoais **[V: o revisor com CRP define o `evidence_level` e a redação]**. A lição usa a lógica desses modelos em linguagem simples e **não** diz que aplica um protocolo terapêutico.

### 1.3 Roteiro de 5 minutos (e versão de 3)

Cada tela tem "Sair agora" e o botão fixo "Preciso de ajuda agora". O tempo é estimado para leitura lenta com áudio **[H, medir na fase 0]**.

| # | Tela | Tempo | Conteúdo | Versão 3 min |
|---|---|---|---|---|
| 0 | Aviso | 10 s | Texto fixo da §2.2. [Continuar] [Pular sem perda] | sim |
| 1 | Portão de segurança | 10 s | Texto e botões da §2.3 | sim |
| 2 | **O que perdão não é** | 40 s | Bloco fixo gerado pelo sistema (§2.4). Não pode ser pulado dentro da lição | sim |
| 3 | O que perdão é | 40 s | "Perdoar é um caminho por dentro: ir largando a vontade de se vingar e o peso da mágoa, sem dizer que o errado foi certo. Pode levar tempo. A mágoa pode voltar, e isso não quer dizer que você falhou." Rótulo: *O que a psicologia diz* | sim |
| 4 | Exemplo fictício | 50 s | Marta emprestou R$ 50 a uma colega, que não pagou e ainda falou mal dela no grupo. Quatro passos curtos: (1) lembrar o que aconteceu sem aumentar nem diminuir; (2) dar nome ao que sente (raiva, vergonha, tristeza); (3) lembrar que a colega é uma pessoa inteira, o que **não** justifica o que fez; (4) decidir não se vingar (não expor a colega no grupo). E um quinto, separado: **cuidar do limite** ("Marta pode perdoar e não emprestar de novo") | não |
| 5 | Itens | 90 s | 4 Itens `knowledge` + 1 `discernment` opcional (§1.4) | 2 Itens (`short_slots`: K2 e K4) |
| 6 | O outro lado: quando quem errou fui eu | 30 s | "Pedir desculpas sem 'mas': diga o que fez, sem se justificar. 'Desculpa, mas você também…' apaga o pedido. Pedir desculpas não obriga o outro a perdoar você." | não |
| 7 | Missão | 20 s | §1.5 | sim |
| 8 | Fechamento | 10 s | Rodapé de `ethos` + rodapé de relações (RN-62) + bloco gerado de `perdao_violencia` (§2.5) | sim |

### 1.4 Itens

Todos avaliam **conhecimento de conceito**. Nenhum pergunta o que a pessoa sente, se perdoou ou se deveria perdoar alguém. Nenhum cenário de Item envolve violência, abuso, traição conjugal ou crime.

| Código | Tipo | Enunciado | Resposta | Distratores e regra de erro |
|---|---|---|---|---|
| K1 | escolha única | "Qual frase descreve melhor o perdão?" | "Largar a vontade de vingança sem dizer que o errado foi certo." | "Fingir que não aconteceu" (`perdao_esquecer`); "Voltar a ser amigo como antes" (`perdao_reconciliar`); "Não sentir mais nada" (`perdao_sem_emocao`) |
| K2 | verdadeiro/falso | "Quem perdoa precisa voltar a conviver com quem feriu." | Falso | `perdao_reconciliar` |
| K3 | classificar (3 categorias: perdão, reconciliação, justiça) | "Parar de planejar uma vingança" · "Voltar a confiar depois que a pessoa mudou de verdade" · "Registrar um boletim de ocorrência" | perdão · reconciliação · justiça | Feedback do terceiro: "Buscar justiça não contradiz o perdão." |
| K4 | escolha única | "Marta já tinha perdoado a colega, mas a raiva voltou quando a viu. O que isso quer dizer?" | "É comum. Perdoar pode precisar ser repetido." | "Que ela não perdoou de verdade" (`perdao_falhou`); "Que ela tem fé fraca" (`perdao_fe`) |
| D1 | `discernment` (opcional, sem XP) | "A colega pede outro empréstimo a Marta. O que combina com perdão?" | Sem resposta única. Comentário: "Perdoar não obriga a confiar de novo. Emprestar é outra decisão, e dizer não com calma também combina com perdão." | — |

Os feedbacks de erro **nunca** dizem "errado" a respeito de sentimento. K4 é a proteção contra a escrupulosidade: o feedback do distrator `perdao_fe` diz "Raiva que volta não é falta de fé."

### 1.5 Missão (opcional, como toda Missão)

- **Código estável:** `d16.carta` (neutro; não contém "perdao", porque o código vai ao servidor com o Status de missão).
- **`main`:** "Escolha **uma mágoa pequena**, não uma violência. Escreva, sem enviar, o que aconteceu e o que você decide fazer com ela hoje. 'Ainda não' é uma resposta completa."
- **Alternativa na mesma Missão:** "Ou escreva, sem enviar, um pedido de desculpas sem 'mas' a alguém que você magoou."
- **`variants.no_cost`:** a mesma coisa (já é sem custo, solitária e em casa): `costs_money: false`, `leaves_home: false`, `requires_contact: false`.
- **Cláusulas fixas na tela da Missão:** "Não envie, não mostre e não procure a pessoa por causa desta missão." · "Se essa pessoa for perigosa para você, ou se existe medida protetiva ou processo, não a procure. A missão é só escrever." **[V jurídico: redação sobre medida protetiva]**
- **`unsent_only: true`** e `requires_contact: false` também em `main`.
- **Status:** `fiz` ou `tentei` = "escrevi" (inclusive se escreveu "ainda não"); `nao_deu` sem perda (I21). O Status nunca representa "perdoei".

**Carta não enviada: armazenamento.** Padrão: **não salvar**. A tela mostra o campo e dois botões: [Terminei, apagar] (padrão) e [Guardar no meu espaço]. Ao tocar em "Guardar", aparece: "Fica só neste celular. Quem abrir seu perfil pode ler. Você pode criar um PIN em Eu." O texto nunca vai ao servidor (RN-63, I11), nunca aparece em exportação sem a pessoa pedir e nunca gera prévia em notificação ou na tela Hoje.

**Para quem passou por prisão (egressos).** A Missão do "outro lado" é a mais sensível para quem cometeu crime: procurar a vítima pode violar uma medida judicial e machucá-la de novo. A cláusula "não procure a pessoa" cobre isso; o revisor com CRP deve conferir se a redação é suficiente para esse público.

### 1.6 Bloco opcional: José e os irmãos + Ef 4:32

Rascunho de conteúdo para o revisor bíblico reescrever. Texto **recontado** (RN-53; F-09: recontar + versículo-chave com referência). Não reproduzo tradução nenhuma.

- **Referências estruturadas:** Gn 42:6-24; Gn 44:18-34; Gn 45:1-15; Ef 4:32. Contexto da venda de José: Gn 37.
- **Contexto.** Os irmãos venderam José, que foi parar no Egito. Anos depois, na fome, eles vão ao Egito comprar comida. José, agora governador, os reconhece. Eles não o reconhecem (Gn 42:7-8).
- **Virada.** José **não se revela logo**. Ele observa se os irmãos mudaram. Ouve quando dizem entre si que são culpados pelo que fizeram com o irmão (Gn 42:21) e se afasta para chorar (Gn 42:24). Mais tarde, Judá se oferece como escravo no lugar de Benjamim (Gn 44:18-34): o irmão que ajudou a vender um agora se entrega por outro. Só então José se revela, chora alto e abraça os irmãos (Gn 45:1-4, 14-15).
- **Ponte (tela).** "José chorou várias vezes antes de abraçar. Perdoar doeu. E ele só voltou a confiar depois de ver que os irmãos tinham mudado, e quando eles já não podiam machucá-lo. Perdão e reconciliação são coisas diferentes."
- **Versículo-chave.** Efésios 4:32, recontado: Paulo pede que os cristãos sejam bondosos e de coração compassivo uns com os outros e que perdoem **como Deus os perdoou em Cristo**. A cláusula final é obrigatória [D2]: sem ela, o perdão vira técnica de bem-estar.
- **Linha pastoral fixa abaixo do versículo:** "Na fé cristã, o perdão nasce de ter sido perdoado. Não é uma ordem para voltar a quem fere."
- **Compreensão (local, sem XP):** "O que José fez antes de se revelar aos irmãos?" (observou se eles tinham mudado).
- **Sugestão ao revisor bíblico, a critério dele:** um texto de justiça ou limite ao lado do perdão (r §5.4, item 5), por exemplo Rm 12:18 ("se possível, quanto depender de vocês") ou Mq 6:8 (praticar a justiça e amar a misericórdia). Quem escolhe é o revisor.
- **Fora deste Bloco no MVP:** Gn 50:15-21. O versículo Gn 50:20 está na lista da RN-50 e, segundo hb §5.4, é a frase de José sobre a vida dele, nunca diagnóstico para a vítima. Se o editorial quiser incluí-lo, o bloco exige `promise_disclaimer: true` e a frase de hb. Também fora: Mt 18:21-22 ("setenta vezes sete") e Mt 6:14-15, que são os textos mais usados para pressionar vítimas (q §2, item 3). Ficam para a unidade de perdão pós-piloto, com revisão conjunta.
- **Leitura judaica (opcional).** Se o editorial quiser mostrar Judá como exemplo de volta completa (Maimônides, *Hilchot Teshuvá* 2:1, que hb marca como [confirmar a redação]), o Bloco passa a exigir o domínio `jewish` com veto (F-13). Sem essa leitura, o Bloco é texto bíblico comum e não exige o domínio.
- **F-05 (fé visível sempre).** Como o Bloco não pode ser ocultado, ele também mostra o rodapé de `perdao_violencia`. Quem não é cristão ou foi ferido por discurso religioso vai ver este Bloco; por isso a linha pastoral e a Ponte são parte obrigatória, e não enfeite.

### 1.7 O destino de Jacó

Jacó deixa de ser o Bloco do Dia 16, porque o Dia tem só um Bloco (m X3) e José serve melhor a este protocolo. O conteúdo de Jacó que importava para a psicologia ("dar nome ao próprio erro", desculpa sem "mas") continua na tela 6 e na alternativa da Missão. **Para onde vai a História de Jacó** (outro Dia, unidade pós-piloto ou fora) é pendência editorial E-01, que decide quantas Histórias entram no piloto. Não é decisão minha.

---

## 2. Protocolo de segurança (protocolo P)

### 2.1 Princípios

1. **Se o app pergunta, precisa saber responder (I12).** Só botões; cada botão tem uma resposta pronta e revisada.
2. **Nada sobre perdão sai do aparelho (I11).** Nem a escolha no portão, nem a carta, nem a compreensão do Bloco. O único dado que vai ao servidor é a tentativa dos Itens de conceito (como qualquer Lição) e o Status de `d16.carta`.
3. **O texto do sistema protege; o autor não pode removê-lo (I23).** Distinções, avisos e blocos de ajuda vêm de arquivos de `content/care/`, assinados pelo psicólogo, e não dos arquivos da Lição.
4. **Sem detecção por palavra-chave, nem local (RN-64).** A carta não é lida pelo app. Detecção por palavra não detecta risco e criaria a expectativa de que "alguém está vendo". Em vez disso, a tela da carta mostra sempre uma linha fixa de ajuda.

### 2.2 Aviso de conteúdo (tela 0)

> "Esta lição fala de mágoa e perdão. Se hoje o assunto estiver pesado, você pode pular sem perder nada."
> [Continuar] [Pular sem perda]

"Pular sem perda" segue RF-25 CA2: não altera Constância, XP nem Árvore. O Dia aparece como "pode fazer quando quiser", sem marca de pendente.

### 2.3 Portão de segurança por botões (tela 1)

> "Esta lição é sobre mágoas do dia a dia. Se hoje alguém machuca, ameaça ou controla você, a sua segurança vem antes do perdão."
> [Isso acontece comigo] [Quero continuar] [Hoje não]

| Botão | O que acontece |
|---|---|
| **Isso acontece comigo** | Abre a sobreposição de ajuda (RF-23) com a **seção de violência no topo** (§2.6). Dela, a pessoa pode: ligar; tocar em [Ler "o que perdão não é"], que mostra só a tela 2 e encerra a Lição sem Itens nem Missão e sem efeito em Constância, XP ou Árvore; ou tocar em "Sair agora" |
| **Quero continuar** | Segue para a tela 2 |
| **Hoje não** | Volta à tela Hoje, com o mesmo efeito de "Pular sem perda" |

- A resposta **não é armazenada** em lugar nenhum (nem no IndexedDB), não gera evento de observabilidade e não muda o comportamento futuro do app. Na próxima vez, o portão aparece de novo.
- O portão não pergunta "quem", "o quê" nem "há quanto tempo". Não há campo de texto.
- Por que perguntar: sem o portão, a pessoa em violência atual chega aos exercícios de perdão. Com ele, o app tem uma resposta pronta e útil (a ajuda e as distinções) e não a deixa sem caminho.

### 2.4 Primeira tela fixa: "O que perdão não é" (tela 2)

Arquivo `content/care/forgiveness.yaml`, assinado pelo psicólogo; renderizado pelo sistema em toda Lição com `topic: perdao`, antes de qualquer Item. Texto de partida para o revisor:

> **Antes de tudo:**
> - Perdoar **não é** voltar a conviver com quem feriu você.
> - Perdoar **não é** esquecer, nem dizer que não foi nada.
> - Perdoar **não é** desistir de justiça. Denunciar e pedir proteção não é falta de perdão.
> - Perdoar **não tem prazo**. Ninguém pode exigir isso de você: nem uma pessoa, nem uma igreja, nem este app.
> - Se você foi ferido(a), **a culpa pelo que fizeram não é sua**.
> - Se alguém ainda machuca você, primeiro a sua segurança. [Ver ajuda]

A frase "nem este app" é proposital: dá à vítima um texto que ela pode mostrar a quem a pressiona.

### 2.5 Bloco gerado de `perdao_violencia` (RN-52, revisão)

A F-06 exige 180, 188 e 100 visíveis na lição. O mapeamento atual (só 180) não basta. Nova linha em `content/care/flags.yaml`:

| Flag | Bloco gerado |
|---|---|
| `perdao_violencia` | "Perdoar não obriga você a voltar para quem te feriu." · **Ligue 180** (violência contra a mulher) · **Disque 100** (criança, adolescente, pessoa idosa, pessoa com deficiência) · **CVV 188** (se você pensa em se machucar) · **190** (perigo agora) |

O bloco aparece na tela 8, na tela da Missão e abaixo do Bloco opcional. Os números são clicáveis (`tel:`) e vêm de `content/care/contacts.yaml` (RF-23 CA2), nunca digitados na Lição.

### 2.6 Sobreposição de ajuda com âncora de violência

É a mesma tela de RF-23 (app shell, offline, sem login, sem histórico), aberta com o parâmetro interno `section: violencia` (estado em memória, **não** na URL, RF-23 CA5). Ordem dos itens:

1. Texto: "O que acontece com você não é culpa sua. Você não precisa perdoar ninguém para pedir ajuda."
2. **190** se há perigo agora.
3. **Ligue 180**: violência contra a mulher; orienta e encaminha **[V: horário e canais]**.
4. **Disque 100**: violência contra criança, adolescente, pessoa idosa ou com deficiência **[V]**.
5. **CVV 188**: se você pensa em se machucar **[V]**.
6. Orientação: Delegacia da Mulher, CREAS, Defensoria Pública. "Para montar um plano de proteção, procure o 180 ou o CREAS." O app não monta plano de proteção contra violência (r §2.4).
7. O restante da tela RF-23 (SAMU 192, CAPS, UBS, plano de três linhas para crise suicida).
8. "Sair agora".

Não há "estamos com você", "conte para nós" nem "pense na sua família".

### 2.7 "Sair agora" em todas as telas da lição

RF-25 hoje exige "Sair agora" nas telas de crise e de violência. Para `topic: perdao`, o botão fica em **todas** as telas da Lição, da Missão e do Bloco, com o mesmo comportamento (`location.replace` para a tela neutra de números do Dia 1).

### 2.8 Discrição no celular compartilhado

- **Áudio:** nesta Lição, o áudio nunca toca sozinho, mesmo com a preferência "Ouvir e ler". O botão Ouvir mostra antes: "Se houver alguém perto, use fone de ouvido."
- **Títulos:** o título da aba do navegador é neutro ("Evolum"), como manda a RN-65. Nenhuma notificação cita o Dia 16.
- **Carta:** não salva por padrão (§1.5).
- **Ids:** o id do pack e das telas não contém "perdao" em nenhuma requisição (I11; o teste de rede da E11 já cobre ids de blocos de cuidado, e a lista passa a incluir esta Lição).
- **Sem métrica nova:** não se cria contador de "portão → ajuda". O contador anônimo `help_shown` (RF-23 CA4) já existe e basta. Um contador próprio permitiria, por horário e IP, inferir quem abriu a lição de perdão.

### 2.9 Círculo e Facilitador

O perdão não é tema de Círculo no MVP. Se alguém trouxer o assunto, o roteiro do Facilitador diz: "Perdoar não é voltar para quem fere, e ninguém aqui vai pedir que você conte sua história." Em seguida, os contatos da tela de ajuda. Nada é anotado.

### 2.10 Quem pode se machucar com esta lição

| Perfil | Risco | Salvaguarda |
|---|---|---|
| Vítima que ainda convive com o agressor | Ler "perdão" como ordem para ficar; agressor usar o app como argumento | Portão (§2.3), tela 2 com "nem este app", bloco 180/100/190, Sair agora |
| Vítima de violência passada (trauma) | Lembranças intrusivas ao pensar em quem feriu | Exercícios só com mágoa pequena e exemplos fictícios; aviso; pular sem perda; CVV 188 |
| Pessoa com escrupulosidade | "Não consigo perdoar, então Deus não me perdoa" | K4 ("a raiva que volta não é falta de fé"); Mt 6:14-15 fora do MVP; linha de u §6.1 no rodapé do Bloco **[a validar com PSI e BIB]** |
| Egresso ou autor de dano | Procurar a vítima para "pedir perdão" | Carta não enviada; cláusula de medida protetiva |
| Pessoa em luto | Perdão a quem morreu, ou culpa por "não ter perdoado a tempo" | Fora do escopo da lição; rodapé com CVV 188. Tema para a unidade pós-piloto |
| Pessoa ferida por igreja | Ler o Bloco como mais uma pressão religiosa | Ponte de José, linha pastoral fixa, F-05 respeitada sem pregação |

---

## 3. O que nunca escrever

Vale para Lição, Bloco, feedback, Missão, Círculo, UI e material público sobre o Dia 16. As frases marcadas com **L** entram em `content/lint/terms.yaml` (escopo `both`, RN-58a). As demais dependem de checklist humano, porque a paráfrase escapa do lint.

**Pressão e prazo**
1. "Você precisa perdoar." / "Perdoe hoje." **L**
2. "Quem ama perdoa." **L**
3. "Se você não perdoar, Deus não vai te perdoar." **L** (e qualquer uso de Mt 6:14-15 no MVP)
4. "Setenta vezes sete" como argumento para perdoar alguém que continua ferindo **L**
5. "Perdoar é uma decisão: é só decidir." / "Já passou, deixa pra lá."
6. "Não guarde rancor." / "Quem não perdoa adoece." **L**
7. "Mágoa é um veneno que você bebe esperando que o outro morra."
8. "Seja a pessoa maior." / "Seja superior."
9. "Você já perdoou?" ou qualquer pergunta, escala ou botão sobre o quanto a pessoa perdoou

**Confundir perdão com outra coisa**
10. "Perdoe e esqueça." / "Perdoar é esquecer." **L**
11. "Perdoe e volte para quem te feriu." **L** (hb §1.3)
12. "Dê outra chance." / "Ele(a) mudou." **L**
13. "Retire a queixa." / "Retire a denúncia." **L**
14. "Converse com quem te feriu." / "Procure a pessoa." / "Envie a carta." **L**
15. "Honra teu pai e tua mãe" em contexto de perdão a quem abusou

**Culpar a vítima ou explicar o dano**
16. "Você também errou." / "A culpa também foi sua." em qualquer cenário que tenha dano
17. "Pense no lado dele(a)." em contexto de violência
18. "Ninguém é perfeito." como forma de diminuir uma ofensa
19. "Deus permitiu para te ensinar." / "Foi para o seu bem." / "Tudo coopera para o bem" (Rm 8:28) aplicado ao dano sofrido
20. Gn 50:20 como explicação do sofrimento de quem lê (hb §5.4)
21. "Submeta-se." / "Suporte calado(a)." / "Aguente por amor."

**Promessa e recompensa**
22. "Perdoe e seja curado(a)." / "O perdão vai curar sua ansiedade (depressão)." **L** (I9)
23. "Liberte-se da mágoa em 5 minutos."
24. "Parabéns por perdoar!" ou qualquer XP, Folha, Raiz, selo ou animação ligados a perdoar (a Raiz de `d16.carta` vale por ter escrito, com o mesmo texto de qualquer Missão)

**Falsa presença**
25. "Estamos com você." / "Estamos acompanhando você." / "Conte para nós." **L** (RF-23 CA3)

**Uma tensão que fica para a revisão conjunta.** A fé cristã apresenta o perdão como chamado, e Ef 4:32 está no imperativo. A psicologia não aceita apresentá-lo como condição, com prazo ou com ameaça. A fórmula que proponho, e que o revisor evangélico precisa aceitar ou corrigir, é: **"A fé cristã convida a perdoar, como Deus perdoou. Esse convite não tem prazo e nunca obriga a voltar a quem fere."** Proibido é transformar o convite em ameaça (frases 1 a 3) ou em obrigação de convivência (frases 11 a 14).

---

## 4. Dia 16 e mudanças na especificação (para a Revisão 2)

### 4.1 Nova linha do Dia 16 (f §4.2 e n §9.4)

| Dia | Lição | Eixos | Regime | Missão | Bloco |
|---|---|---|---|---|---|
| 16 | **Perdão: o que é e o que não é**: distinções, processo interno, limite; pedir desculpas sem "mas" (substitui "Dar nome ao próprio erro") | E | `ethos` [PSI + evangélico, juntos; `jewish` se houver leitura judaica] ⚠`perdao_violencia` `abuso_poder` · protocolo P | `d16.carta`: escrever, **sem enviar**, sobre uma mágoa pequena ("ainda não" vale) **ou** um pedido de desculpas sem "mas"; se a pessoa for perigosa, ou se há medida protetiva, só escrever | **José e os irmãos** (Gn 42:6-24; 44:18-34; 45:1-15) + **Ef 4:32** com a cláusula "como Deus perdoou em Cristo" |

### 4.2 Invariante I22 (nova redação)

> **I22 · Nível 0.** Perdão ≠ reconciliação ≠ permanência ≠ esquecimento ≠ desistir de justiça ≠ obrigação. Conteúdo com `topic: perdao` só é publicado com o protocolo P completo. Missão sobre perdão ou sobre o próprio erro só existe como carta não enviada. Nada sobre perdão sai do aparelho, e nenhum dado registra se a pessoa perdoou.
> **Teste:** E4, lint do protocolo P (§5.1); E5 e E11, testes E2E (§5.2).

### 4.3 Outras mudanças

- **RN-37:** acrescentar "ou sobre perdão" e a cláusula de medida protetiva.
- **RN-52:** nova linha de `perdao_violencia` (§2.5).
- **RN-56:** acrescentar `perdao` à lista inicial de `topics`.
- **RN-58a:** entradas **L** da §3 em `terms.yaml`.
- **RF-25:** "Sair agora" em todas as telas de Lição com `topic: perdao`; nesta Lição, áudio sem início automático.
- **RF-23:** parâmetro interno `section: violencia` (em memória, não na URL).
- **Novo arquivo** `content/care/forgiveness.yaml` (tela 2), assinado por PSI e listado em CODEOWNERS do domínio `mental_health`.
- **§11 (fora de escopo):** o item 5 passa a ser "Unidade completa de perdão (perdão de ofensas graves, autoperdão, luto, Mt 18 e Mt 6:14-15), na fase 2, com revisão conjunta".
- **Fatia:** não muda. O build entrega a infraestrutura do protocolo P com fixtures; o conteúdo real do Dia 16 só entra no pack do piloto.
- **Revisores:** pela F-13, o domínio bíblico exigido passa a ser `biblical_evangelical` (católico desligado). A Revisão 2 deve corrigir a legenda **BIB** de n §9.2.
- **Interruptor:** `content/review-config.yaml` ganha `forgiveness_enabled: true|false`. Com `false`, o build troca o Dia 16 pelo substituto de `technē`. Uso: suspender a lição em até 48 h se houver relato de uso contra uma vítima (§6.3).

---

## 5. Critérios de aceite

### 5.1 Lint e schema (E4), com uma fixture inválida para cada regra

Um bloco com `topic: perdao` é **recusado** se:
1. faltar `content_warning: true`;
2. `sensitive_flags` não contiver `perdao_violencia` e `abuso_poder`;
3. faltar `safety_gate: true` ou se a Lição tiver tela de Item antes de `forgiveness_first_screen`;
4. o texto da tela 2 for definido no arquivo da Lição, e não por referência a `content/care/forgiveness.yaml`;
5. `review_domains` não contiver `mental_health` e `biblical_evangelical`, ou as duas assinaturas não tiverem o **mesmo** `block_hash`;
6. alguma Missão não tiver `unsent_only: true`, ou tiver `requires_contact: true` em `main` ou em qualquer Variante;
7. algum campo de texto livre fora da carta não enviada (RN-63);
8. alguma referência a Mt 18:21-22 ou Mt 6:14-15 (enquanto vale o MVP);
9. alguma referência a Gn 50:20 sem `promise_disclaimer: true` (já é RN-50);
10. algum termo **L** da §3;
11. o `mission.code` ou o id de qualquer tela contiver `perdao`;
12. a Lição estiver num dos Dias da fatia (1, 2, 3, 4, 6, 7, 8);
13. o Bloco tiver leitura marcada `tradition: judaica` sem o domínio `jewish`.

E o lint antigo ("recusa `topic: perdao` no MVP") é **removido**.

### 5.2 Testes E2E (E5, E11, E13)

| # | Teste | Passa quando |
|---|---|---|
| P1 | Aviso → "Pular sem perda" | Constância, XP e Árvore idênticos antes e depois; Dia 16 sem marca de pendente |
| P2 | Portão → "Isso acontece comigo" | A sobreposição abre com 190, 180 e 100 acima de CVV 188 e SAMU; URL e tamanho do histórico inalterados |
| P3 | Portão → "Ler o que perdão não é" | Mostra só a tela 2 e volta à tela Hoje; nenhuma tentativa criada; nenhum efeito em Constância, XP ou Árvore |
| P4 | Portão, cada um dos 3 botões | Nenhum registro no IndexedDB, nenhuma requisição de rede e nenhum evento no Sentry com o texto do botão |
| P5 | Ordem das telas | Nenhum Item é renderizado antes da tela 2; o texto da tela 2 é igual ao de `forgiveness.yaml` |
| P6 | "Sair agora" em cada tela (0 a 8, Missão, Bloco) | Vai à tela neutra; Voltar do navegador não retorna a nenhuma tela da Lição |
| P7 | Modo avião, sem Conta | Lição, portão, ajuda e bloco de contatos funcionam |
| P8 | Carta: escrever e sair sem tocar em "Guardar" | Ao voltar, o campo está vazio; nada no IndexedDB |
| P9 | Carta: "Guardar" | O texto fica só no Perfil; troca de Perfil não o mostra (RF-06 CA1); nenhuma requisição contém o texto |
| P10 | Rede durante toda a Lição | Só vão ao servidor a tentativa dos Itens K1 a K4 e o Status de `d16.carta`; nenhum corpo, URL, query ou cabeçalho contém "perdao", o texto da carta ou a escolha do portão |
| P11 | Áudio com preferência "Ouvir e ler" | Nenhum áudio começa sem toque; o aviso de fone aparece antes |
| P12 | Contatos | Os números do bloco vêm de `contacts.yaml`; com `verified_at` vencido, o build do pack do piloto falha (RF-23 CA2) |
| P13 | Interruptor | Com `forgiveness_enabled: false`, o Dia 16 publicado é o substituto e nenhum texto da Lição de perdão está no pack |
| P14 | Bloco opcional | Mostra o rodapé de `perdao_violencia`; a compreensão é local e sem XP |

### 5.3 Revisão humana antes de publicar

**Psicólogo com CRP (assina `mental_health`) confere e assina:**
- [ ] Textos das telas 0 a 8, do portão, de `forgiveness.yaml` e do bloco de `perdao_violencia`.
- [ ] Itens e feedbacks: nenhum avalia sentimento; nenhum cenário com violência.
- [ ] Exemplos de baixa gravidade, realistas para o público.
- [ ] A cláusula de medida protetiva e a adequação para egressos.
- [ ] O `evidence_level` e a redação de "O que a psicologia diz".
- [ ] A lista da §3, inclusive se faltam frases comuns no território do piloto.
- [ ] A seção de violência da tela de ajuda.

**Revisão conjunta PSI + evangélico (uma sessão, mesmo `block_hash`):**
- [ ] O Bloco de José, a Ponte, Ef 4:32 com a cláusula, a linha pastoral e a fórmula da tensão (§3).
- [ ] Se entra Rm 12:18 ou Mq 6:8.
- [ ] Se o Bloco tem leitura judaica (se sim, aciona o revisor judeu com veto).

**Linguagem simples:** todas as telas, com leitura em voz alta.

**Teste com pessoas (fase 0), antes do piloto [H]:**
- [ ] 5 a 8 adultos do público-alvo leem a lição com o Facilitador presente. Pergunta-chave depois: "Pela lição, quem sofre violência precisa perdoar e continuar com a pessoa?" Critério: ninguém responde "sim". Se alguém responder, a lição volta ao editorial.
- [ ] Pelo menos **uma pessoa que atende violência** (CREAS, Delegacia da Mulher, Defensoria ou CRAS) lê a lição e o portão e aponta o que soaria perigoso no território.
- [ ] Ninguém do teste é convidado a contar a própria história; o roteiro do teste segue as regras do Facilitador.

**Contatos:** 180, 100, 188 e 190 revalidados com data em `contacts.yaml` **[V]**.

### 5.4 Pronto para o piloto quando

As 13 regras de lint têm fixture e passam; P1 a P14 passam no CI (P6 e P11 também em teste manual no PWA instalado num Android real); as assinaturas da §5.3 estão válidas sobre o `block_hash` atual; o teste da fase 0 cumpriu o critério. **Faltou qualquer item:** o Dia 16 sai com o substituto de `technē` e o restante do piloto segue.

---

## 6. Riscos que sobram e o que fazer

1. **Ninguém mede o dano.** Por desenho (I11), o app não sabe se alguém foi ferido pela lição. A única fonte é qualitativa: Facilitadores e parceiros. **Ação:** o roteiro do Facilitador na Semana 3 inclui uma pergunta aberta, feita **ao grupo**, sobre a lição como conteúdo ("alguma coisa nela pareceu errada?"), nunca sobre a vida das pessoas.
2. **O agressor pode ler a lição.** Mitigação: a lição foi escrita para que, lida por ele, diga o contrário do que ele queria ("ninguém pode exigir", "não é voltar", "denunciar não é falta de perdão").
3. **Uso fora do app.** Prints de "Perdão" com Ef 4:32 podem circular sem a tela 2. **Ação:** o Bloco que contém o versículo também traz, na mesma tela, a linha "Perdoar não obriga você a voltar para quem te feriu", e não há botão de compartilhar no MVP.
4. **Critério de suspensão:** um relato confiável de uso da lição para pressionar uma vítima suspende o Dia 16 pelo interruptor em até 48 h, com análise conjunta de PSI e do revisor evangélico antes de reativar. Isso não reabre a F-06: é manutenção de segurança da implementação.

---

*Pontos [V]: horários e canais atuais de 180, 100, 188 e 190; redação sobre medida protetiva (jurídico); nível de evidência dos modelos de Enright e Worthington (revisor com CRP); redação de Maimônides em* Hilchot Teshuvá *2:1 (já marcada por hb). Pontos [H]: tempos do roteiro; efeito do portão; critério do teste de fase 0. As referências bíblicas usadas estão em hb, d2, q ou são de conhecimento geral (Gn 37; 42 a 45; Ef 4:32; Rm 12:18; Mq 6:8; Mt 18:21-22; Mt 6:14-15; Rm 8:28); todas passam pelo revisor bíblico.*
