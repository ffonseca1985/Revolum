# Muitos Mundos: cada pessoa tem o seu e recebe convidados

Data: 23/12/2026. Base: AGENTS.md, especificação Revisão 3.1 (§2.2, §10.1, §11), decisões do fundador.

Marcas: **[H]** hipótese · **[V]** exige verificação (Revisor, conselheiro ou medida) · **[F]** pede decisão do fundador.

Estado: regras puras (M1) escritas e testadas em `packages/worlds`. Sem banco, API, tela ou conteúdo.

---

## 0. O pedido

O fundador pediu um sistema de muitos mundos, com muitos usuários, em que:

1. cada pessoa tem o seu mundo e pode convidar outras;
2. o convidado aprende sobre as coisas do dono e leva coisas boas para o próprio mundo;
3. cada mundo tem uma ética estabelecida antes;
4. os bonecos conversam;
5. quem manda no mundo é quem o fez;
6. o convidado pode compartilhar informações e dados, mas nunca tomar;
7. o conjunto é cooperativo.

**Decidido (23/12/2026):** é parte do Evolum, um produto só. Ver o [ADR](../../docs/adr/muitos-mundos.md).

## 1. Parecer curto

**Vale a pena, e dá para fazer por etapas.** A ideia põe em prática a regra fundamental: "O sábio é aquele que aprende com todos". Hoje a pessoa só aprende com o app. Aqui ela também ensina.

**A parte difícil não é o mapa nem o servidor. É gente falando com gente.** Conversa livre entre desconhecidos traz golpe, assédio e exposição de quem já é vulnerável, e exige moderação humana todos os dias. Por isso o plano começa por convite, visita e presente, e deixa a conversa livre para o fim, se houver quem modere.

**É uma exceção à §11 da especificação**, itens 11 (comunidade digital) e 19 (compartilhar), aberta pelo fundador e limitada a esta proposta. Chat e texto livre continuam fora. A visita real depende de Conta e sincronização (E7 e E8), pausadas até P9.

## 2. Como funciona

1. **Meu mundo.** A pessoa escolhe o que mostrar: um ofício que conhece, uma lição que a ajudou, uma dica prática. Nada aparece sozinho; todo mundo começa vazio e fechado.
2. **Duas entradas.** **Convite:** o dono gera um código de uso único, com validade, e o entrega a quem conhece. **Afinidade:** se as ideias batem, o app recomenda um mundo ao outro (seção 2.1). Não há busca de pessoas nem lista pública.
3. **Porta.** Antes de entrar, o convidado lê a ética do mundo e aceita ou volta.
4. **Visita.** O convidado anda, vê o que o dono expôs e conversa pelo boneco. A visita funciona mesmo com o dono ausente: o boneco dele apresenta o que ele deixou preparado.
5. **Presente.** O dono oferece algo; o convidado aceita e leva uma **cópia**, com o nome de quem ensinou. O convidado também pode oferecer; só entra se o dono aceitar.
6. **Volta para casa.** O presente fica no mundo de quem o recebeu.

### 2.1 Entrada por afinidade (decidida em 23/12/2026)

1. **Quem participa:** só quem liga "Meu mundo pode ser recomendado". Começa desligado.
2. **O que se compara:** temas que a pessoa marcou numa lista fechada, em dois campos: "O que sei e posso ensinar" e "O que quero aprender".
3. **Quando bate:** temas em comum, ou um ensina o que o outro quer aprender. O segundo caso pesa mais: só juntar iguais fecha a pessoa na própria bolha, e a ideia é aprender com todos. **[H]**
4. **O que aparece:** o mundo e o motivo ("Ensina marcenaria, que você quer aprender"). Não aparecem nome, idade nem cidade. Nunca uma nota ou porcentagem.
5. **Os dois dizem sim:** quem recebe a recomendação pede para visitar, e o dono aceita ou não. A recusa não é avisada ao outro.
6. **O que nunca entra na conta:** fé, saúde, emoção, política, renda, tempo de uso e comportamento no app. O app não deduz nada: usa só o que foi marcado.
7. **Como se calcula:** regra fixa e explicável, sem IA e sem sorteio.
8. **Menores ficam fora:** não são recomendados nem recebem recomendação. Entram só por convite, nas condições do ADR.

**Por que é cooperativo:** o que se dá é copiado, não transferido. Quem ensina continua com o que tinha, e ninguém fica mais pobre por dar.

## 3. A ética, em duas camadas

"Quem manda é quem fez" vale para o mundo, nunca para a pessoa do convidado. São duas camadas, e a primeira vence.

**Lei comum, igual em todos os mundos. O dono não pode desligar:**

1. Ninguém toma: nada sai de um mundo sem oferta do dono e aceite de quem recebe.
2. Ninguém humilha, ameaça, engana, vende nem pede dinheiro, senha ou documento.
3. Cada um sai quando quiser, sem explicar e sem perder nada.
4. A fé pode ser mostrada e nunca imposta nem cobrada (I7).
5. "Preciso de ajuda agora" está sempre visível, também na visita (I10).
6. Denúncia vai para a equipe do Evolum, nunca para o dono do mundo.

**Regras da casa, escolhidas pelo dono numa lista fechada:** quem pode entrar, se o mundo pode ser recomendado, quais salas estão abertas, se aceita presentes, se aceita conversa, quando a visita termina. A lista é fechada para que nenhum mundo invente regra abusiva.

## 4. Quem pode o quê

| Ação | Dono | Convidado | Equipe |
|---|---|---|---|
| Mudar o mundo e as regras da casa | Sim | Não | Não |
| Ver o que está exposto | Sim | Sim, durante a visita | Só o denunciado |
| Ver o que não está exposto | Sim | Não; o app nem avisa que existe | Não |
| Oferecer algo | Sim | Sim | Não |
| Colocar algo no mundo | Sim | Só com aceite do dono | Não |
| Encerrar a visita ou bloquear | Sim | Sim | Sim |
| Mudar a Lei comum | Não | Não | Só por decisão escrita do fundador |

**Limite honesto:** o app impede copiar sem oferta dentro dele, mas não impede uma foto da tela. A tela de exposição precisa dizer isso com clareza.

## 5. O que nunca aparece numa visita

- Fé, emoção, saúde, perdão, reflexão e uso da ajuda (I11).
- Progresso, erros, Domínio, faltas, última vez no app, "está online", localização.
- Número de visitas, de amigos ou de presentes; ranking de mundos; popularidade (I3, I46).
- Idade, escola, foto e contato de qualquer pessoa. As condições para aceitar menores estão pendentes no ADR **[V]** jurídico e r.

"Última vez no app" e "está online" ficam fora também por segurança: permitem que um parceiro ou ex-parceiro vigie a pessoa. **[V]** com r.

## 6. A conversa dos bonecos

| Nível | Como é | Risco | Quando |
|---|---|---|---|
| **A. Falas prontas** | O boneco usa frases de uma lista: "Me ensina isso?", "Obrigado", "Posso te mostrar uma coisa?" | Baixo | Primeira versão |
| **B. Pergunta e resposta curta** | Texto curto sobre um item exposto, revisado antes de chegar ao outro | Médio; exige revisor humano | Depois, com moderação paga ou voluntária |
| **C. Conversa livre** | Chat | Alto; exige plantão, denúncia e resposta rápida | Só com equipe; talvez nunca |

**Decidido (23/12/2026): A.** Quem se conhece já tem telefone e WhatsApp para a conversa longa. O app serve para mostrar, ensinar e dar. Nenhuma IA fala pelo boneco (I15).

## 7. O que muda no sistema (regras e backend; a tela é da sessão de design)

Domínio `@evolum/worlds`, schema `worlds`, hexagonal como os outros. As tabelas abaixo ainda não existem.

| Tabela | Guarda |
|---|---|
| `world` | dono, estado (`closed`, `open_to_invited`), regras da casa |
| `world_exhibit` | item exposto: tipo, referência ao catálogo, `position` |
| `world_invitation` | hash do código, validade, uso, revogação |
| `world_topic` | tema marcado da lista fechada: `teach` ou `learn` |
| `world_visit_request` | pedido vindo de recomendação e a resposta do dono |
| `world_visit` | dono, convidado, versão da ética aceita, início e fim |
| `world_gift` | item oferecido, quem ofereceu, estado (`offered`, `accepted`, `declined`), cópia e autoria |
| `world_block` | quem bloqueou quem |
| `world_report` | denúncia, visível só à equipe |

**Regras com teste automatizado:**

1. Toda leitura do mundo alheio exige visita ativa e nenhum bloqueio; a checagem é no servidor.
2. Só existe cópia com `world_gift` aceito. O teste tenta copiar sem oferta e tem de falhar.
3. O convidado não tem nenhuma operação de escrita no mundo do dono.
4. Tipos de item expostos vêm de lista fechada; item sensível é recusado pelo schema.
5. O código do convite não vai na URL nem em log.
6. Bloquear encerra a visita na hora, e o outro lado vê apenas "Este mundo está fechado".
7. Presente não gera pontos nem moeda.
8. Só há recomendação entre mundos com a opção ligada, sem bloqueio entre eles e sem menor em nenhum dos lados. A mesma entrada dá sempre o mesmo resultado, com o motivo.
9. Apagar a Conta apaga o mundo. As cópias já aceitas ficam sem o nome do autor **[V]** LGPD, com b.

**Tempo real fica fora da primeira versão.** A visita funciona como uma casa aberta, sem os dois precisarem estar juntos. Isso evita servidor de presença e serve melhor a quem tem internet ruim.

## 8. Etapas

| Etapa | O que entrega | Precisa de |
|---|---|---|
| **M0. Teste em papel** | Num Círculo, cada um mostra três coisas que sabe; cada visitante leva uma. Sem código. | Facilitador e 5 a 8 adultos |
| **M1. Regras puras** (feita em 23/12/2026) | Domínio `worlds`: ética, permissões, visita, presente, afinidade. Testes, sem banco e sem tela. | — |
| **M2. Visita com convite** | Banco, API, exposição só com itens do catálogo, falas prontas, bloqueio e denúncia. | E7 e E8 retomadas; tela da sessão de design; alguém que leia denúncias; condições para menores |
| **M2b. Afinidade** | Temas, recomendação com motivo, pedido e aceite. | M2 em uso; denúncias sendo lidas; mundos suficientes para haver o que recomendar |
| **M3. Ensino próprio** | A pessoa escreve o que sabe em passos curtos, com revisão antes de publicar. | Moderação funcionando em M2 |
| **M4. Juntos ao mesmo tempo** | Os dois bonecos no mundo, ao vivo. | Prova de que M2 é usado |

**O que M0 responde [H]:** as pessoas querem mostrar algo? Têm vergonha? O visitante usa em casa o que levou? Se ninguém quiser mostrar nada, o sistema não resolve isso.

## 9. Riscos

1. **Mundo vazio.** Quem se acha "sem nada para ensinar" pode se sentir menor. Mitigação: começar por ofício e experiência de vida, com exemplos simples. **[V]** com h.
2. **Golpe e assédio.** A afinidade aproxima desconhecidos, então o risco é maior que só com convite. Mitigação: os dois aceitam, falas prontas, sem texto livre, sem link externo, limite de pedidos por dia, bloqueio que também tira os dois das recomendações.
3. **Pressão religiosa ou familiar.** Mitigação: Lei comum, itens 3 e 4; recusar convite não avisa o outro.
4. **Desvio de foco.** O piloto do Evolum ainda não aconteceu. M0 e M1 são leves; M2 disputa tempo com ele.
5. **Menores e adultos no mesmo mundo.** Um adulto poderia convidar uma criança. Mitigação: falas prontas e definir quem pode convidar um menor antes de aceitar a primeira Conta de menor. **[V]** com r e jurídico.

## 10. Decisões do fundador

**Respondidas em 23/12/2026:**

1. É parte do Evolum: um produto só.
2. Aberto a qualquer pessoa. No teste, qualquer pessoa convida qualquer pessoa, com perfis fictícios; menor real só depois das condições do ADR.
3. Conversa por falas prontas (nível A).
   - Entrada por convite **ou por afinidade**: se as ideias batem, o mundo pode ser recomendado (seção 2.1).
4. Quem lê as denúncias: adiado, registrado como pendência no [ADR](../../docs/adr/muitos-mundos.md). Bloqueia a visita entre pessoas reais (M2), não M0 nem M1.
5. Lei comum da seção 3: aprovada.

**Abertas:**

1. **[F]** Quem lê as denúncias?
2. **[F]** Regra definitiva para convidar um menor. Recomendação: só o responsável por ele.

## 11. Próximos passos

1. Fundador responde às decisões abertas da seção 10.
2. Conselho: r (segurança e controle), h (vergonha e acesso), b e f (arquitetura e LGPD), c (visita e porta), d2 e t (a Lei comum), a (produto).
3. Especificação (n) e verificação (o).
4. Depois de P9: banco e API (M2); pedido de tela à sessão de design.
