# Parecer C (rodada 06/12/2026): de formulário a jogo, sem vício e sem culpa

> **Papel:** conselheiro (c), designer de UX/UI para educação inclusiva.
> **Data:** 06/12/2026.
> **Pergunta respondida:** decisões 1 a 6 do fundador (inclui a 6, "também é entretenimento", recebida durante a rodada); como o app passa a parecer jogo (mapa de mundos, chefe, tesouro, descoberta, personagens-guia, Trilhas com símbolo e cor, estética futurista) sem mecânicas que viciam ou culpam; telas para crianças, jovens e adultos; o onboarding "conhecer a pessoa"; aparelho fraco e acessibilidade; o que reaproveitar e o que redesenhar.
> **Fontes lidas:** `00-pergunta-e-decisoes.md` desta rodada; meu parecer anterior `projects/conselho/c-ux-ui.md` (§1, §2, §6, §8, §9, §10); `n-especificacao-implementacao.md` (glossário: Árvore, Jardim, Mapa das Sefirot; §2.2 I5, I6, I11, I27, I28; RF-40; RN-13, RN-16, RN-85, RN-94); código em `apps/web/lib/screens/**` (start/onboarding, today, learn/learn-list, lesson/lesson-end, profiles), `apps/web/lib/navigation/learn-nav.tsx`, `apps/web/app/(learn)/tree/page.tsx`, `packages/ui/src/**` (tokens.css, step-bar, feedback, button, option, card, listen-button, dialog, historyless-overlay, bottom-nav).
> **Convenções:** [H] hipótese a validar; [V] conferir com especialista ou fonte; [F] só o fundador decide; [D2] nasce do teólogo cristão. Não li os outros pareceres desta rodada porque ainda não existem; a integração (f) deve cruzar este com o do psicólogo (r), o do pedagogo/produto e o do cabalista (d1).

---

## 0. Resumo

1. **"Jogo" aqui é sensação de lugar, viagem e fechamento, não laço de recompensa.** O que dá cara de jogo é: um mundo que se vê, um caminho que se escolhe, um desafio que fecha o capítulo, um achado que fica guardado e um guia que conversa. Nada disso exige sorteio, vida, sequência ou pressa. Mantenho todos os padrões proibidos de §10.2 do meu parecer anterior.
2. **A Árvore é a casa; os mundos são viagens.** Proponho um hub com a Árvore da pessoa no centro e as Trilhas como mundos ao redor. Cada Trilha é um mundo; cada Lição é uma parada. **Todas as paradas aparecem e abrem desde o primeiro dia (I1).** Descoberta é o mundo ganhar cor e detalhe por onde a pessoa passou, nunca névoa que esconde conteúdo.
3. **Chefe vira "Guardião": um enigma que fecha o mundo, não um inimigo que tira vida.** Pode ser tentado a qualquer hora, pulado, repetido; "Não deu" não tira nada (I4). Sem barra de vida, sem cronômetro (I27), sem combate.
4. **Tesouro é fixo, anunciado antes e não se gasta.** É uma página ilustrada no "Caderno de descobertas", nunca baú com suspense, raridade ou moeda (I3, I33).
5. **Personagens-guia falam em balão e citam só com fonte.** Fala imaginada e citação real têm aparência diferente na tela; ninguém pode achar que Pitágoras disse o que nós escrevemos (I15, política de fontes). Guia nunca fica triste, nunca cobra, nunca notifica.
6. **Três faixas de tela, um só motor:** criança (6 a 9 e 10 a 12), jovem (13 a 17), adulto. Muda leitura, toque, áudio e tom; não muda regras nem conteúdo do Núcleo. Criança joga num perfil local, montado e guardado por um adulto.
7. **Onboarding "Monte sua mochila"**: no máximo 4 telas com "Pular", sem teste com nota, tudo no aparelho, termina numa sugestão de mundo com "por que sugerimos" e "escolher outro".
8. **Aparelho fraco manda:** SVG estático em camadas, CSS só com `transform` e `opacity`, nenhum motor de jogo, nenhuma biblioteca de animação (Motion já é proibida), sem música no MVP. O mapa sempre tem a versão "Ver como lista".
9. **Reaproveito quase todo o `packages/ui` e o player de Lição.** Redesenho Hoje, Aprender (vira Mundos), Minha Árvore (vira a casa), onboarding, fim de Lição e perfis. Tokens ganham uma camada de "mundo" sem mexer nos tokens de leitura.
10. **Decisão 6 (entretenimento) muda o tom, não as travas.** Aceito que a pessoa abra o app pelo prazer de jogar. O prazer tem de vir do **próprio jogar** (explorar, resolver, rir, descobrir), não de **puxões de volta** (sequência, sorteio, notificação, coisa que se perde). Proponho a regra "prazer dentro, nenhum anzol fora" e quatro mudanças concretas: modo "Explorar" sem Lição, enigmas de brincar fora do XP, humor e surpresa autorais (fixos, não sorteados) e brincadeiras em família fora da tela. Ver §1A.

---

## 1. Problemas e riscos (onde / problema / recomendação)

| # | Onde | Problema | Recomendação |
|---|---|---|---|
| 1 | Decisão 4: "chefe" | Chefe clássico bloqueia a passagem e tira vida. Isso fere I1 (bloqueio por desempenho) e I4 (perda). Para criança, "derrotar" um personagem também traz metáfora de violência. | **Guardião do mundo**: enigma integrador no fim do mundo. Aberto sempre, opcional, sem vida, sem tempo. Resolver mostra o tesouro; não resolver mostra "Você pode voltar quando quiser" e o tesouro **continua visível com o nome** (só a página completa espera). Ver §3.3. [V] pedagogo: o tesouro pode ser entregue também a quem tentou? Minha preferência: entregar a quem **terminou o enigma**, com qualquer número de erros e com "Não sei" contando como passo. |
| 2 | Decisão 4: "tesouro" | Baú que abre com suspense é recompensa variável (I3). Tesouro que se troca vira moeda (I33). | Tesouro **fixo e anunciado**: a parada do Guardião diz antes o que se ganha. Abre sem animação de suspense. Não tem raridade, não se troca, não se gasta, não tem número. |
| 3 | Decisão 4: "descoberta" + coleções | Coleção incompleta é gatilho de compulsão ("só falta uma"). Silhueta misteriosa é sorteio disfarçado. | Caderno mostra as lacunas **com nome e onde achar** ("Na parada 4 do Mundo dos Números"). Sem total geral, sem porcentagem, sem "x de 100" na tela principal. Contagem só por mundo e só dentro do Caderno [H]. |
| 4 | Decisão 4: "névoa" de mapa | Esconder paradas até a pessoa chegar é bloqueio disfarçado (I1) e quebra a liberdade de começar por onde quiser. | Todas as paradas visíveis, nomeadas e tocáveis. A descoberta é **visual**: parada visitada ganha cor, luz e um detalhe desenhado. Parada não visitada fica em traço, nunca em cinza "morto" e nunca com cadeado. |
| 5 | Decisão 5: falas dos personagens | Pôr frase na boca de Sócrates ou Pitágoras faz a pessoa (sobretudo criança) achar que é citação histórica. Fere a política de fontes e o espírito de I15. Muito do que circula como "frase de Pitágoras" é apócrifo [V]. | Duas formas visuais fixas: **balão** = fala imaginada do guia ("Eu sou Pitágoras, como o imaginamos"); **bloco de citação com fonte** = texto atribuído, só com referência conferida pelo Revisor. Nenhuma citação sem fonte. Falas escritas, revisadas, sem IA. |
| 6 | Decisão 5: elenco | Só homens gregos como guias. Para as filhas e sobrinhas que vão testar, isso pesa. | Pedir ao conselho de conteúdo pelo menos uma guia mulher por Trilha quando houver figura histórica sólida (ex.: Hipátia na matemática [V]) e uma figura brasileira onde couber [F]. É decisão de conteúdo; o impacto de UX é identificação. |
| 7 | Mapa de mundos × Cabala | Um mapa de 10 mundos em 3 colunas com linhas entre eles vira, sem querer, o desenho das Sefirot. RN-85 proíbe desenhar a Árvore sobre o Mapa das Sefirot; o mesmo risco vale para o mapa de mundos (I6). | Disposição **orgânica e assimétrica** (arquipélago ou órbitas em volta da Árvore), número de mundos que não seja 10, nada de 3 colunas nem 22 ligações. Revisor `jewish` olha o desenho final antes do build [V]. |
| 8 | Decisão 3: eixo "dificuldade" | Rótulo "Difícil/Fácil" na pessoa vira nota de valor e vergonha ("estou no fácil"). | Dificuldade é do **caminho**, não da pessoa: "Primeiros passos · Caminhando · Indo longe". Troca livre a qualquer hora, sem confirmação. Nunca aparece como selo no perfil. |
| 9 | Decisão 3: cor da Trilha | Cor como único sinal fere WCAG 1.4.1 e daltonismo. Vermelho de Trilha confunde com o botão de ajuda. | Toda Trilha = **símbolo + nome + cor**. Nenhuma Trilha em vermelho ou laranja (ficam para ajuda e "Sair agora"). Paleta com contraste medido em §6.3. |
| 10 | Decisão 4: "futurista" | Tema escuro com neon fino é bonito no monitor e ilegível no sol, em tela barata. Brilho e partículas custam bateria. | Futurista **na moldura** (mapa, hub, Guardião), leitura **clara por padrão** nas telas de Lição. Tema "Noite" é escolha. Linhas de luz em SVG estático, sem partículas. |
| 11 | Decisão 1: crianças × I10 | "Preciso de ajuda agora" leva a conteúdo de crise adulta (CVV etc.). Para criança, a mesma tela é inadequada; tirar o botão fere I10. | Botão continua sempre visível. No perfil criança, ele abre **"Chame um adulto de confiança"** em primeiro lugar, com o canal de proteção à criança (Disque 100 [V]) e, depois, o conteúdo adulto. Texto e fluxo pelo psicólogo (r) [V]. |
| 12 | Decisão 1: crianças × aparelho dividido | Criança no celular do adulto pode cair no perfil adulto e ver Lições de emoção, dinheiro de adulto ou o Dia 16. | Perfil criança com **trava de adulto** para sair dele (segurar o botão 3 s e responder o ano de nascimento do adulto, ou o PIN de E12). Perfil criança não mostra Dias com `sensitive_flags` de crise, violência, perdão [V r]. |
| 13 | Jogo × "precisar menos do app" (missão, linha 5) | Jogo bom puxa para a tela. A missão do Evolum é agir fora dela. | Cada mundo termina com uma **Missão fora da tela** e o Guardião vem **depois** dela no mapa. Toda sessão tem fim natural ("Por hoje, o mundo descansa"). Sem "mais uma parada" automática, sem autoplay. |
| 14 | Mecânicas ainda tentadoras | Avatar personalizável, roupas, temas desbloqueáveis: abrem a porta de volta para loja e comparação. | No MVP, **sem avatar** e sem cosmético desbloqueável. A pessoa escolhe um apelido e uma cor de mochila, que nada custam e nada provam. |
| 15 | XP na tela da criança | Número de XP para criança de 7 anos é abstrato e vira placar entre irmãos. | Perfil criança **não vê número de XP** (o ledger local continua igual, I16). Vê o mundo ganhar cor e a página do Caderno. Jovem e adulto seguem RN-11 (XP só no fim da Lição e em Eu). |
| 16 | Tensão "conhecer antes de tudo" × "primeira Lição em 2 minutos" | Quatro telas de perguntas antes de jogar matam a primeira impressão de quem não lê bem. | Adulto sozinho: mantém Lição primeiro e mochila depois (RF-03 atual). Família/criança: o adulto monta a mochila em até 60 s [H] e a criança já entra numa parada. |

---

## 1A. Decisão 6: "também é entretenimento, não só lição de casa"

### O que muda nas minhas recomendações

O meu parecer anterior tratava o prazer como efeito colateral do valor prático ("assumir que a retenção vai ser menor e compensar com valor percebido", §1 item 4 de `c-ux-ui.md`). A decisão 6 muda isso: **o prazer passa a ser objetivo de desenho.** Concordo, com uma distinção que vira regra de revisão:

- **Prazer intrínseco (permitido e desejado):** o que é bom *enquanto* se joga. Explorar um cenário, resolver um enigma, rir de uma cena, descobrir um detalhe, ouvir uma boa história, brincar junto.
- **Anzol extrínseco (proibido, como já era):** o que puxa a pessoa *de volta* ou *para ficar* sem que o jogar em si seja bom. Sequência, sorteio, notificação, perda por ausência, contagem regressiva, coleção feita para ficar incompleta, "só mais uma" automático.

**Regra proposta (checklist de PR e de arte): "prazer dentro, nenhum anzol fora".** Pergunta de teste para cada mecânica: *se a pessoa fechar o app agora e só voltar daqui a um mês, ela perdeu alguma coisa ou sente que deve algo?* Se sim, é anzol. Se a resposta é "não, mas foi bom enquanto durou", é prazer.

### Quatro mudanças concretas por causa da decisão 6

| # | Mudança | Como fica ético |
|---|---|---|
| E1 | **Modo "Explorar"**: tocar no cenário do mundo e achar coisas (um bicho, uma janela que acende, uma fala curta do guia), sem Item, sem XP, sem lição. | Achados são **fixos e autorais**: o mesmo toque mostra sempre a mesma coisa (I3). Não contam para nada, não entram no Caderno com número, não têm lacuna. Explorar acaba quando o cenário acaba: não é infinito. |
| E2 | **Enigmas de brincar** (quebra-cabeças de lógica, padrões, charadas) fora do caminho principal, pelo prazer de pensar. | Fora do ledger de XP (XP segue só por Lição e Revisão, como hoje). Quantidade **finita** por mundo [H: 3 a 5]; acabaram, acabou. Motor determinístico (I15); "Não sei" e "Ver resposta" sempre. |
| E3 | **Humor e surpresa autorais**: cenas engraçadas, um guia que tropeça numa ideia, uma ponte que faz barulho de gato quando erra. | Surpresa **escrita**, não sorteada: a mesma situação produz a mesma graça. Sem humor que ridicularize a pessoa ou o erro dela. Revisada como qualquer conteúdo. |
| E4 | **Brincadeiras para fazer em casa, longe da tela** ("Desafio da cozinha: meça a mesa com palmos"), sobretudo no perfil família. | É a ponte entre entretenimento e missão: o jogo mais divertido acontece fora do celular. Tela só explica e depois sai do caminho. |

Também revejo, à luz da decisão 6:
- **Som:** continua sem música no MVP por peso e bateria, mas efeitos curtos e engraçados passam a valer a pena para criança. Ficam **ligados por padrão só no perfil criança** escolhido pelo adulto [H], desligados para jovem e adulto.
- **Personagens-guia:** ganham mais personalidade e humor; continuam sem tristeza, cobrança ou notificação.
- **Sessão:** o fim natural continua, mas sem tom de "dever cumprido". "Foi bom jogar com você. O mundo fica aqui." no lugar de "Lição concluída".

### Onde a decisão 6 entra em tensão

| Tensão | Por quê | Como eu resolveria |
|---|---|---|
| **Missão item 5: "precisar cada vez menos do app"** | Entretenimento bom faz a pessoa querer voltar. "Querer voltar" e "precisar menos" puxam em sentidos opostos. | Distinguir **querer** de **precisar**. O app pode ser desejado como um bom livro, e ainda assim a pessoa precisa menos dele para *agir* (fazer conta, cuidar do dinheiro, conversar). Métrica: Missões feitas fora da tela e dias praticados por escolha, **nunca** minutos de uso nem sessões por dia (mantém §10.3 do parecer anterior). Se o tempo de tela sobe e as Missões caem, o entretenimento está vencendo a missão e corta-se o entretenimento [H]. Essa é a palavra final da integração (f, g, m) [F]. |
| **I3: sem recompensa variável ou aleatória** | A forma mais barata de "diversão" em jogo é a surpresa sorteada (baú, roleta, drop). | Toda surpresa é **autoral e fixa** (E1, E3). Surpresa de narrativa (o que a história revela) é permitida; surpresa de recompensa (o que eu ganho) é proibida. Teste de E9 continua: nenhuma `reward_rule` sem valor fixo; acrescentar teste de que achados do modo Explorar são função pura do lugar tocado. |
| **Sem streak / constância sem culpa** | Entretenimento costuma vir com "volte amanhã para…" (evento diário, recompensa de login). | Nada de evento diário, recompensa por entrar, conteúdo "só hoje" ou que some. Todo conteúdo novo fica para sempre. Pode existir "chegou um mundo novo" **dentro** do app; nunca como notificação (push está fora do MVP, §11 item 10). |
| **Criança e compulsão** | Criança tem menos freio para "só mais um pouco"; a família do fundador é o piloto. | Perfil criança com **fim de sessão sugerido** depois de 1 parada ou ~15 min de Explorar [H], que o adulto ajusta. Não é trava nem castigo: é a cena se pondo ("O sol se pôs no Mundo dos Números"), e o botão de continuar fica, menor. [V r] |
| **"Só mais um" enigma (E2)** | Enigma bom é exatamente o que se quer repetir. | Finitos por mundo; sem "próximo" automático; sem contador de enigmas resolvidos na Casa. |
| **Conteúdo de fé e emoção** | Entreter onde há oração, luto ou perdão banaliza. | Mundos ou blocos de fé, emoção e cuidado **não recebem** humor de cena, Explorar com graça, Guardião nem efeito sonoro [D2, V r]. |

**Minha posição honesta:** a decisão 6 é boa para o público (gente que a escola deixou para trás merece algo que dê prazer, não mais dever), mas é a decisão desta rodada com mais chance de deslizar para o vício, porque cada pequeno anzol parece inofensivo sozinho. Por isso peço que a regra "prazer dentro, nenhum anzol fora" entre como item de checklist de PR e de revisão de arte, ao lado de §10.2 do parecer anterior.

---

## 2. Direção de arte em palavras: "Futuro de papel e luz"

**O que pegamos de Castle of Illusion / World of Illusion: só a sensação.** Entrar num livro de histórias que virou mundo; cada fase com identidade de material e cor muito forte; cenário em camadas que dá profundidade; a curiosidade de "o que tem depois daquela porta"; humor gentil; o vilão como teatro, não como ameaça. **O que não pegamos:** nenhum castelo de ilusão, rato, mago, cartas, brinquedos gigantes, floresta encantada daquele jeito, paleta, trilha sonora, nome ("Ilusão" fora), estrutura de fases ou chefe daqueles jogos. Nenhuma referência visual a personagem da Disney ou da Sega. Quem desenhar não usa capturas desses jogos como base [V jurídico, se houver dúvida].

**A ideia:** um futuro esperançoso feito à mão. Papel recortado em camadas (2 ou 3 planos), com **linhas finas de luz** que ligam as paradas, como constelações desenhadas a nanquim e iluminadas por dentro. Futurista porque é limpo, geométrico e luminoso; humano porque o traço é de mão, com papel, textura leve e gente brasileira no cenário.

**Princípios visuais:**
- **Formas:** geometria simples (círculo, triângulo, arco, hexágono) para os símbolos; formas orgânicas para paisagem e Árvore. A Árvore continua bíblica e orgânica (Jr 17:7-8; Sl 1:3, conforme o glossário), nunca geométrica nem em diagrama.
- **Luz, não brilho:** a "recompensa visual" é luz que acende onde a pessoa passou. Sem confete, sem explosão, sem moedinha pulando.
- **Cada mundo, um material:** Mundo dos Números em vidro e luz azul; Mundo das Perguntas (filosofia) em pedra clara e céu violeta; Mundo da Vida Prática (Renovar a Mente) em madeira, folhas e terra. Material dá identidade sem depender só da cor.
- **Gente real no cenário:** feira, ônibus, cozinha, oficina, quintal, mas num futuro bom: painéis solares no telhado, bicicletas, hortas verticais. Nada de cidade cromada distópica nem "coach de luxo".
- **Guias desenhados com respeito:** não temos retrato verdadeiro de Pitágoras ou Sócrates. Desenho estilizado, mesmo traço para todos, sem caricatura étnica, com legenda "como o imaginamos". Expressões só de **curiosidade, calma e alegria**. Proibido: triste, decepcionado, bravo, chorando.
- **Movimento:** máximo 300 ms; só `transform` e `opacity`; tudo some com `prefers-reduced-motion`, com o Modo calmo (I28) e no interruptor "Menos movimento". Nenhuma informação só em animação.
- **Som:** sem música no MVP. Efeitos curtos e opcionais, **desligados por padrão** em todos os perfis. Nunca som de moeda, caça-níquel ou "perdeu".

**O que não pode aparecer (lista de revisão de arte):** cadeado; caveira; coração/vida; contagem regressiva; baú fechado com "?"; roleta; ranking; personagem triste; mundo murcho, seco ou apagado (I5 vale também para o mapa: o que acendeu não apaga); diagrama de 10 nós em 3 colunas (I6); letra hebraica decorativa (RN-87); símbolo de Trilha que lembre insígnia militar ou patente.

---

## 3. Mecânicas de jogo, uma a uma

### 3.1 Mapa de mundos

- **Hub ("Casa"):** a Árvore da pessoa no centro, os mundos ao redor como ilhas ligadas por linhas de luz. A Árvore continua sendo projeção de competências e missões (E10), sem regredir (I5). O mapa é **navegação**, não medida.
- **Mundo:** uma Trilha numa faixa de idade e num caminho (dificuldade). Dentro dele, 5 a 8 paradas [H] em trilha sinuosa e assimétrica. Última parada antes do Guardião = Missão fora da tela.
- **Estados de parada** (sempre texto + forma, nunca só cor): `nova` (traço, nome visível), `em andamento` (meia-luz + "Continuar"), `feita` (acesa + pequeno desenho). Não existe estado "bloqueada", "atrasada" ou "perdida".
- **Sugestão:** um único brilho suave na parada sugerida (RN-26). Não é seta piscando nem "faça agora".

### 3.2 Descoberta e Caderno

- Cada parada feita acende e revela **um detalhe fixo e conhecido** do cenário (uma planta, uma janela, uma estrela). Determinístico: a mesma parada revela sempre o mesmo detalhe para todo mundo.
- **Caderno de descobertas** (em Eu ou na Casa): páginas ilustradas, cada uma com uma ideia aprendida dita em uma frase, mais o guia. Lacuna aparece com nome e onde achar.
- O Caderno é no aparelho, como o progresso local. Páginas de mundos de fé ou emoção, se existirem, seguem I11 (não saem do aparelho) e não entram em contagem nenhuma [V r, D2].

### 3.3 Guardião do mundo (no lugar de "chefe")

- **O que é:** um enigma de 3 a 5 Itens que mistura o que o mundo ensinou, contado como pequena história ("A ponte de luz só acende com as medidas certas"). Itens do motor determinístico (I15), mesmo XP de uma revisão, nunca bônus maior por ser "chefe".
- **Regras de tela:** sem barra de vida dele nem da pessoa; sem cronômetro (I27); "Não sei" sempre disponível; erro mostra explicação (Feedback atual); pode sair a qualquer momento e voltar de onde parou.
- **Final:** ao terminar (com quaisquer erros), a ponte acende e o tesouro anunciado vai para o Caderno. Se sair antes: "O Guardião espera sem pressa. Seu caminho até aqui está guardado."
- **Quem é o Guardião:** uma figura de cenário (uma ponte, um farol, uma porta que fala), **nunca** um personagem histórico e **nunca** um "mau". Nada de fé no Guardião (I7).
- **Mundos de fé, emoção e cuidado não têm Guardião.** Não se "vence" oração, luto ou perdão [D2, V r].

### 3.4 Tesouro

- Anunciado na parada do Guardião antes de começar: "Ao acender a ponte, você guarda: **A régua de Pitágoras** — uma página sobre medir com as mãos."
- É conhecimento em forma de objeto ilustrado. Não tem valor, raridade, número, troca nem uso como moeda (I33). Não desbloqueia nada (I1).

### 3.5 Personagens-guia

- **Função:** apresentar o mundo, contar a história da parada, dar a pista quando a pessoa toca "Me dá uma pista". Não avaliam a pessoa, não elogiam "você é inteligente"; elogiam o esforço e o caminho ("Você tentou de dois jeitos. Isso é pensar.").
- **Fala imaginada:** balão de fala com o nome do guia e o rótulo discreto "fala imaginada" na primeira aparição de cada guia e no "Quem é este guia?".
- **Citação real:** bloco com aspas, recuo, fonte embaixo ("Platão, *A República*, livro VII [V]"). Só com assinatura do Revisor.
- **Nunca:** notificação, "senti sua falta", cara triste, voz sintética fingindo ser a voz dele, fala gerada por IA (I15).
- **Áudio do guia:** TTS do aparelho no MVP, identificado como "leitura do celular". Voz humana, se vier, é de narrador, não "a voz de Sócrates".
- **Fé:** figuras bíblicas como guias de Trilha de fé exigem decisão própria [F, D2]; não proponho aqui.

### 3.6 Trilhas com símbolo e cor (proposta para começar com 3)

| Mundo (Trilha) | Símbolo | Cor clara | Cor no tema Noite | Guia |
|---|---|---|---|---|
| Vida Prática (Renovar a Mente, atual) | broto de três folhas | `#1f5f3f` | `#86d1a8` | sem guia histórico no MVP; narrador "a Árvore" [H] |
| Números (raciocínio) | triângulo com três pontos | `#2f45a3` | `#9fb2ff` | Pitágoras (+ guia mulher [V]) |
| Perguntas (filosofia) | lamparina | `#6b3e91` | `#d2aef0` | Sócrates, Platão, Aristóteles |
| reserva: Dinheiro | círculo com traço | `#5c5a12` | `#d9d36a` | a definir |
| reserva: Conversa (comunicação) | dois balões | `#0b5f6b` | `#7fd6e0` | a definir |
| reserva: Corpo | figura em movimento | `#8a3f63` | `#f3a9c8` | a definir |

Contraste calculado (WCAG 2.x): cada cor clara sobre o fundo `#f7f5f0` fica entre 6,49:1 e 7,71:1, e texto branco sobre ela entre 7,07:1 e 8,40:1. Cada cor de Noite sobre o fundo `#101a33` fica entre 8,45:1 e 11,07:1, e texto `#1b1f23` sobre ela acima de 8:1. Todas passam AA (e AAA para texto grande). Evitei de propósito vermelho/laranja (ajuda) e o âmbar `#7a4a00`, que já é `--color-attention` no feedback de erro. A distinção entre Trilhas para daltonismo depende do **símbolo**, não da cor [H: testar com simulador e com 1 ou 2 pessoas daltônicas].

---

## 4. Três públicos, um motor

| Aspecto | Criança 6 a 9 | Criança 10 a 12 | Jovem 13 a 17 | Adulto |
|---|---|---|---|---|
| Quem configura | adulto | adulto | adulto cria; jovem ajusta | a própria pessoa |
| Leitura | frases de até 8 palavras [H]; 1 frase por tela; palavra difícil com desenho | até 12 palavras | até 15 palavras (padrão atual) | até 15 palavras |
| Áudio | **ler em voz alta ao abrir a tela**, ligado pelo adulto (acessibilidade, não autoplay de conteúdo seguinte) | botão Ouvir em destaque | botão Ouvir | botão Ouvir (atual) |
| Toque | alvos ≥ 56 px [H]; 2 a 3 opções por Item; sem arrastar | ≥ 48 px; até 4 opções | ≥ 48 px (RNF-04) | ≥ 48 px |
| Tipos de Item | escolher, tocar na imagem, ordenar com botões (sem arrastar) | + número no teclado grande | todos | todos |
| Sessão | 1 parada, ~5 min [H], fim com "Agora vai brincar lá fora?" | 1 a 2 paradas | livre, fim natural | livre, fim natural |
| XP | não vê número | não vê número [H] | vê no fim e em Eu | vê no fim e em Eu (RN-11) |
| Tom do guia | brincalhão, concreto | curioso | de igual para igual, sem infantilizar | vizinho sábio (atual) |
| Conteúdo sensível | fora (crise, violência, perdão, dinheiro de dívida) [V r] | fora [V r] | por decisão de r e do fundador [F] | como hoje |
| Ajuda | "Chame um adulto de confiança" primeiro [V r] | idem | ajuda adulta + canal para jovens [V r] | como hoje (I10) |
| Modo calmo | ligado por padrão [H] | escolha | escolha | escolha (I28) |

**Jovem não é criança grande.** Visual igual ao do adulto, com o mapa; sem bichinho, sem letra "fofa". Testar com jovens se o mundo de papel e luz parece "coisa de criança" [H].

**Privacidade dentro da família:** o adulto vê, no perfil da criança, só quais paradas foram feitas. Nunca respostas, reflexões, Jardim ou Caderno de mundos de fé/emoção. Para jovens, o que o adulto vê é decisão de r e do fundador [F, V r].

---

## 5. Wireframes em texto (360 px)

### 5.1 Casa (substitui Hoje como primeira tela) — adulto e jovem

```
┌──────────────────────────────────┐
│ [Preciso de ajuda agora]   (Eu)  │  ← ajuda sempre visível (I10)
│                                  │
│  Olá, Ana!                       │
│        ·  Números  ·             │
│   ·            ▲            ·    │  ← ilha com símbolo + nome
│  Perguntas    🌳     Vida Prática│  ← Árvore no centro
│   (lamparina)  (sua árvore)      │
│                                  │
│ ┌──────────────────────────────┐ │
│ │ ▶ Continuar: Vida Prática    │ │  ← um botão grande (RN-26)
│ │   Parada 3 · O preço justo   │ │
│ └──────────────────────────────┘ │
│ Missão em andamento: …           │
│ [Contar como foi]                │
│ Ver os mundos como lista         │  ← alternativa acessível
├──────────────────────────────────┤
│ Casa │ Mundos │ Minha Árvore │ Eu│
└──────────────────────────────────┘
```

Navegação continua com 4 abas, só troca rótulos: **Casa · Mundos · Minha Árvore · Eu** [H: testar "Casa" × "Hoje"].

### 5.2 Mundo (substitui a lista de Aprender)

```
┌──────────────────────────────────┐
│ ← Casa     Mundo dos Números  ▲  │
│ Caminho: Primeiros passos [trocar]│
│                                  │
│   (1)●──(2)●──(3)◐               │  ● feita  ◐ em andamento  ○ nova
│                  \               │  (cada uma com nome embaixo)
│          (5)○──(4)○              │
│           |                      │
│   (6) Missão fora da tela ○      │
│           |                      │
│   (7) Guardião: a ponte de luz ○ │
│       Tesouro: A régua de        │
│       Pitágoras                  │
│                                  │
│ [Ver como lista]                 │
└──────────────────────────────────┘
```

No DOM, as paradas são uma lista ordenada de links (`<ol>`), e o desenho é `aria-hidden`. Leitor de tela ouve: "Parada 3 de 7, O preço justo, em andamento".

### 5.3 Parada (Lição com moldura de jogo; o player atual por dentro)

```
┌──────────────────────────────────┐
│ ✕ Sair          Passo 2 de 5     │  ← StepBar atual, sem tempo
│ ▬▬▬▬▬▬░░░░░░░░                   │
│ ┌──────┐                         │
│ │guia  │  ╭───────────────────╮  │
│ │desenho│ │ Na feira, 3 maçãs │  │  ← balão = fala imaginada
│ └──────┘  │ custam 6 reais.   │  │
│  Pitágoras╰───────────────────╯  │
│           [🔊 Ouvir]             │
│ Quanto custa 1 maçã?             │
│ [ 2 reais ]                      │
│ [ 3 reais ]                      │
│ [ Não sei ]                      │
│ Me dá uma pista                  │
└──────────────────────────────────┘
```

A moldura (guia, cenário de fundo) é leve e some no Modo calmo; o Item fica igual ao de hoje.

### 5.4 Guardião

```
┌──────────────────────────────────┐
│ ✕ Sair                           │
│  [desenho: ponte apagada]        │
│  A ponte de luz                  │
│  Ela acende com três medidas     │
│  certas. Sem pressa.             │
│                                  │
│  Ao acender, você guarda:        │
│  [página] A régua de Pitágoras   │  ← tesouro anunciado (I3)
│                                  │
│ [ Começar ]                      │
│ [ Agora não ]                    │  ← sem confirmshaming
└──────────────────────────────────┘
```

### 5.5 Fim de parada (substitui "Lição concluída")

```
┌──────────────────────────────────┐
│  [a parada acende]               │
│  Você praticou: dividir preços.  │
│  +10 XP guardado neste celular   │  ← XpLines atual; some p/ criança
│  Por que ganhei isso?            │
│                                  │
│  Achado novo no Caderno:         │
│  "Dividir é repartir igual."     │
│                                  │
│ [ Voltar ao mundo ]              │
│  Por hoje está bom? Até a próxima│  ← fim natural, sem autoplay
└──────────────────────────────────┘
```

### 5.6 Onboarding "Monte sua mochila" (até 4 telas, todas com Pular)

1. **Quem vai jogar?** `[Eu]` `[Uma criança]` `[Um jovem]` (+ "Para criança e jovem, um adulto ajuda a montar.") Faixa por botão, nunca data de nascimento.
2. **Do que você gosta?** cartões com desenho e nome: Números · Perguntas sobre a vida · Coisas do dia a dia · Dinheiro · Conversar melhor. Escolhe até 3.
3. **O que quer conseguir?** "Fazer contas sem medo" · "Pensar melhor antes de decidir" · "Cuidar do dinheiro" · "Só explorar". Escolhe até 2.
4. **Aquecimento (opcional):** "Quer mostrar o que já sabe? São 3 perguntas, sem nota." `[Quero]` `[Pular]`. Resultado só ajusta o caminho sugerido; nunca diz "nível" nem acerto.

Saída: **"Sugerimos começar pelo Mundo dos Números, Primeiros passos, porque você escolheu Números e Fazer contas sem medo."** `[Começar]` `[Escolher outro mundo]`. Tudo grava só no aparelho (prefs do perfil), nada vai ao servidor. Nenhuma pergunta sobre fé, renda, saúde, humor ou escola (mesma regra de RF-03 CA1).

Mais: escolha de **tamanho da letra** e **Ouvir e ler / Só ler** (tela atual) entra na tela 1, sem tela extra.

### 5.7 Perfil criança: trava para sair

```
┌──────────────────────────────────┐
│ Trocar de perfil                 │
│ Esta parte é para um adulto.     │
│ Segure o botão por 3 segundos.   │
│ [ ●  Segure aqui ]               │
│ (depois: PIN do adulto, E12)     │
└──────────────────────────────────┘
```

A trava **nunca** se aplica ao botão "Preciso de ajuda agora".

---

## 6. Microcopy

| Situação | Escreva | Nunca |
|---|---|---|
| Voltar depois de dias | "Que bom te ver. Seu mundo está como você deixou." | "Você sumiu", "Sua sequência acabou" |
| Guardião, ao sair | "O Guardião espera sem pressa. Seu caminho está guardado." | "Desistir?", "Você perdeu" |
| Erro no Guardião | "Ainda não. Veja por quê: …" | "Errou!", "−1 vida" |
| Tesouro | "Você guardou: A régua de Pitágoras." | "Tesouro raro!", "Surpresa!" |
| Fim de sessão (criança) | "Por hoje chega. Que tal brincar lá fora?" | "Só mais uma!" |
| Lacuna no Caderno | "Esta página está na Parada 4 do Mundo dos Números." | "???", "Página secreta" |
| Trocar caminho | "Quer um caminho com mais passos curtos? [Trocar]" | "Muito difícil para você?" |
| Guia, elogio | "Você tentou de dois jeitos. Isso é pensar." | "Você é um gênio!" |
| Rótulo de fala | "Fala imaginada" | (nada: fala sem rótulo) |

---

## 7. Acessibilidade e desempenho

### 7.1 WCAG 2.2 afetados

- **1.1.1 / 1.3.1:** mapa = lista ordenada no DOM; desenho `aria-hidden`; cada parada com nome, posição e estado em texto.
- **1.4.1:** estado de parada e Trilha nunca só por cor (forma + texto + símbolo).
- **1.4.3 / 1.4.11:** paleta de §3.6 medida; linhas de luz são decorativas, mas bordas de botão e foco mantêm 3:1.
- **1.4.10 / 1.4.4:** mapa reflui a 320 px e com letra A++; em zoom alto, vira lista automaticamente.
- **2.2.2:** nenhum movimento automático com mais de 5 s; nada pisca.
- **2.3.3:** "Menos movimento" + `prefers-reduced-motion` + Modo calmo desligam parallax e brilhos.
- **2.5.7 (arrastar):** nenhum Item exige arrastar; "ordenar" (`sequence`) com botões subir/descer.
- **2.5.8 (tamanho de alvo):** ≥ 48 px (atual), ≥ 56 px no perfil criança 6 a 9 [H].
- **3.3.x:** "Não sei" e "Me dá uma pista" sempre.

### 7.2 Orçamento (soma ao de §9 do parecer anterior; a meta de rota de Lição ≤ 150 KB JS gzip continua)

| Peça | Meta [H] |
|---|---|
| Arte da Casa (SVG, 3 camadas) | ≤ 40 KB gzip |
| Arte de um mundo (SVG) | ≤ 40 KB gzip, baixada com o pack do mundo |
| Desenho de um guia | ≤ 12 KB gzip, reaproveitado em todas as paradas |
| JS extra da moldura de jogo | ≤ 15 KB gzip (sem dependência nova) |
| Página do Caderno | ≤ 8 KB |
| Áudio | TTS do aparelho; sem música; efeitos opcionais ≤ 10 KB cada, baixados só se ligados |

- **Proibido:** motor de jogo (Phaser, Pixi, Three), canvas/WebGL para o mapa, Lottie, vídeo de fundo, biblioteca de animação (Motion já está nas dependências proibidas). Se alguém propuser, abre ADR.
- **Aparelho fraco:** se `prefers-reduced-motion`, Modo calmo ou memória baixa (`navigator.deviceMemory` ≤ 2 quando existir), servir só a camada da frente, sem parallax [H].
- **Offline:** mapa, guias e Caderno entram no cache do Serwist com o pack; o mundo abre sem rede como o Dia 1 abre hoje.
- **CI:** teste de orçamento por arquivo SVG e Lighthouse com throttling (já previsto), mais teste de componente: parada nunca renderiza cadeado/estado "bloqueado"; Guardião nunca renderiza contador de tempo; tesouro tem texto anunciado antes de começar.

---

## 8. O que reaproveitar e o que redesenhar

**Reaproveitar como está (ou quase):**
- `packages/ui`: `Button`, `Option`, `Card`, `Feedback` (tom calmo no erro, já sem vermelho), `StepBar` (sem tempo, I27), `ListenButton`, `Dialog`/`Modal`, `HistorylessOverlay` (telas sensíveis sem URL), `BottomNav`, `StatusMessage`.
- `tokens.css`: tokens de leitura, foco, toque e `prefers-reduced-motion`. **Acrescentar** uma camada `--world-*` (cor, cor Noite, símbolo) e o tema Noite; não mexer nos tokens de texto.
- Player de Lição (`lesson-player`, `item-view`, `microlesson-screen`, `review-session`, `discernment-view`): é o "dentro da parada". Recebe uma moldura (guia + fundo) por fora.
- `lib/care/*` (ajuda offline, Sair agora): igual; só ganha o primeiro passo "Chame um adulto" no perfil criança.
- `lib/local/*` (perfis com banco próprio, prefs, progresso local): base certa para perfil criança e mochila. Prefs ganham `age_band`, `interests`, `goals`, `path_pace`, `kid_lock`.
- `lesson-end` / `XpLines`: a explicação "Por que ganhei isso?" fica; a tela vira "Fim de parada".

**Redesenhar:**
- `today-screen` → **Casa** (hub com Árvore e mundos).
- `learn-list` → **Mundos** (mapa + "Ver como lista", que é a lista atual reaproveitada).
- `tree/page` → a Árvore no centro da Casa e tela própria em Minha Árvore (E10 continua dona da projeção).
- `onboarding` → **Mochila** (absorve as telas atuais de leitura e letra).
- `profiles` → perfis com faixa etária, trava de adulto e cor de mochila.
- `learn-nav` → rótulos Casa · Mundos · Minha Árvore · Eu e ícones novos.
- Novo: Caderno de descobertas, Guardião, guia (componente de balão + citação com fonte).

**Ordem sugerida:** (1) protótipo em papel/Figma do hub, de um mundo e do Guardião; (2) teste com a família; (3) só então tokens e componentes; (4) arte final com ilustrador. A identidade visual atual está marcada como `fase0-instavel` no próprio `tokens.css`, então a mudança cabe no plano.

---

## 9. O que testar

- **Com quem:** o piloto familiar é ótimo para crianças e jovens, mas é viés forte (família do fundador, com adulto engajado). Somar 5 a 6 crianças e 5 a 6 adultos fora da família, de periferia, com Android de entrada [H]. Duas rodadas de protótipo antes de código de arte.
- **Compreensão:** "Casa", "Mundo", "Parada", "Guardião", "Caderno", "fala imaginada", "caminho" — cada termo entendido sem explicação? Criança entende que o guia "não disse isso de verdade"?
- **Ética do jogo:** a criança pede "só mais uma"? Fica ansiosa com a lacuna do Caderno? Compara XP ou páginas com a irmã? Se sim, corta a mecânica, não a criança.
- **Fim natural:** quantas sessões terminam no "Por hoje está bom" por escolha.
- **Fora da tela:** a Missão antes do Guardião é feita ou pulada? Se pulada sempre, o jogo está engolindo a missão.
- **Aparelho:** abrir a Casa e um mundo em aparelho de 2 GB, 3G simulado, sol forte; medir tempo até a primeira parada.
- **Acessibilidade:** leitor de tela no mapa (TalkBack), zoom 200%, simulação de daltonismo nas 3 Trilhas, uso com uma mão.
- **Jovem:** o visual parece infantil? Se sim, ajustar tom e moldura antes de abrir para jovens fora da família.

---

## 10. Decisões que preciso do fundador [F]

1. Faixas etárias do piloto (proponho 6 a 9, 10 a 12, 13 a 17) e se há criança abaixo de 6 (proponho não).
2. Quais 2 ou 3 Trilhas abrem primeiro (proponho Vida Prática + Números + Perguntas).
3. Tesouro do Guardião: só ao terminar o enigma (minha recomendação) ou também a quem tentou.
4. O que o adulto vê no perfil do jovem (com r).
5. Elenco de guias com pelo menos uma mulher por Trilha e figuras brasileiras.
6. Figuras bíblicas como guias, se algum dia houver mundo de fé [D2].
7. Decisão 6: aceitar a regra "prazer dentro, nenhum anzol fora" como checklist de PR e de arte, e o critério de corte "tempo de tela sobe e Missões caem → corta-se entretenimento".
