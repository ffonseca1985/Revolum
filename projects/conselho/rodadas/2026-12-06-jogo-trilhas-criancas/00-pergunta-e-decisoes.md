# Rodada 2026-12-06: jogo, Trilhas, crianças e personagens (Revisão 3)

## Pergunta da rodada

Como o Evolum incorpora as cinco decisões do fundador de 06/12/2026 (crianças e jovens no piloto familiar, conhecer a pessoa antes de escolher a Trilha, Trilhas em matriz idade × assunto × dificuldade, cara de jogo com mapa, chefe, tesouro e descoberta, e personagens-guia históricos) sem quebrar o que precisa continuar inviolável, e qual é o novo plano de implementação a partir do que já está construído?

## Decisões do fundador (06/12/2026, ditas em conversa; a assinar)

1. **Crianças e jovens entram já**, num piloto familiar: o fundador vai testar com as filhas, as sobrinhas e a família. Isso revoga, para esse piloto, I17 (público 18+) e §11 item 12 da especificação.
2. **Conhecer a pessoa antes de tudo**: idade, o que já sabe, interesses e objetivos, para escolher a Trilha.
3. **Trilhas como matriz** de idade × assunto × dificuldade. Cada Trilha tem símbolo e cor próprios. Exemplos: uma pessoa foca em filosofia, outra em raciocínio.
4. **Cara de jogo, futurista, não de formulário**: mapa com mundos, chefe, tesouro, descobertas. Referência de encanto: *Castle of Illusion* / *World of Illusion* (Mega Drive). Inspiração de sensação, nunca cópia de personagem, cenário, música ou fase.
5. **Personagens-guia históricos**: Pitágoras na matemática; Sócrates, Platão e Aristóteles na filosofia; e assim por diante para outras Trilhas.

6. **O app também é entretenimento, não só lição de casa.** Dito pelo fundador depois do início da rodada. A pessoa deve querer abrir o app pelo prazer de jogar, não só por dever. Tensão a resolver na integração (f, g, m): a missão diz "sucesso é a pessoa agir fora da tela e precisar cada vez menos do app" (AGENTS.md, missão item 5), e os invariantes anti-vício (I3, sem streak) continuam de pé.

## Recomendação inicial do orquestrador (para o conselho confirmar ou derrubar)

- Manter os invariantes anti-vício: I3 (sem recompensa variável ou aleatória), sem streak, ranking, ligas nem níveis nomeados.
- O chefe nunca bloqueia conteúdo (I1) nem faz perder nada (I4). Tesouro sempre fixo, nunca sorteado.
- Menores: tudo só no aparelho, sem Conta, sob supervisão de um adulto; sem temas de crise, violência e perdão para crianças.
- Personagens com falas escritas e revisadas; nenhuma IA (I15).
- Começar com 2 ou 3 Trilhas, não com a matriz inteira.

## Estado do código

E0 a E6 implementadas na branch `implementacao/integracao`: banco com cinco schemas, motor de Itens com 9 Templates, conteúdo como código com Dia 1 em rascunho, app shell com ajuda offline, e player do Dia 1 jogável, local e sem Conta.

## Respostas do fundador ao parecer de entretenimento (06/12/2026, ditas em conversa; a assinar)

> Confirmado pelo fundador nesta rodada (06/12/2026): as três respostas abaixo são dele. **Exceção: o estilo visual (futurista × orgânico e feito à mão) ficou em aberto [F].** O fundador pediu propostas visuais para comparar, em `projects/propostas/`.

O parecer de entretenimento (assistente, 06/12) recomendou nove mudanças. O fundador respondeu às três primeiras:

1. **Adulto e criança no mesmo app.** O fundador recusou separar o produto. As filhas e as sobrinhas são o teste. Proposta para o conselho: um app só, com o tipo de Perfil decidindo o que aparece.
   - **Perfil adulto:** é o produto da spec. A Conta continua só para maiores de 18.
   - **Perfil criança:** um adulto cria no próprio celular, por cima dos Perfis locais que já existem. Não tem Conta, não sincroniza e não envia evento nenhum.
   - O conteúdo de cada Perfil sai de um filtro por faixa de idade.
   - Temas de crise, violência, perdão e emoção ficam fora do Perfil criança, e "Preciso de ajuda agora" leva a um adulto.
   - Uso público com menores fica para depois, com ECA, LGPD art. 14, psicólogo (r) e ADR.
2. **O XP sai da tela.** A pessoa vê só a Árvore. O ledger pode continuar como métrica interna. Isso muda RF-14, RN-11, E9 e RF-28 CA1. Pendente: decidir se o ledger continua.
3. **Uma metáfora só.** O mapa de mundos é o Jardim e a Árvore vistos de longe, e cada Trilha é uma região. O visual é orgânico, quente e feito à mão, não futurista. O Mapa das Sefirot continua como mapa de estudo, fora do progresso (I6).

### Decisão sobre o XP (delegada ao assistente pelo fundador, 06/12/2026)

> **Superada em parte pela "Confirmação do fundador sobre o XP", no fim deste arquivo: congelar, não remover.**

O fundador disse "faça o que achar melhor". O assistente decidiu: **o XP sai do MVP**, da tela e do servidor.

- **Progresso:** a Árvore é a única progressão. O que mede sucesso são as Missões feitas ou tentadas e a formatura com ação relatada, que nunca dependeram de XP.
- **Por que tirar também do servidor:** um ledger que ninguém vê é custo sem função, e "medir sem mostrar" não ajuda a decidir nada.
- **Moeda:** quando ela for reavaliada depois do piloto (F-18), o ledger pode voltar com dados.
- **Código:** o schema `economy` e `packages/economy/src/domain/rewards.ts` já existem. O arquiteto (b) avalia o custo de remover ou congelar.
- **O que continua:** as regras que protegem a pessoa (I1, I3, I4, I5, I7, I33) continuam valendo para a Árvore, os tesouros e os chefes.
- **Afeta:** I16, RN-01 a RN-11, RF-14, RN-11, RF-28 CA1 e a E9, que viraria só a projeção da Árvore.

## Pergunta da rodada (atualizada)

Como incorporar as decisões de 06/12, que são as cinco originais mais as respostas ao parecer de entretenimento (`x-entretenimento.md`):

- adulto e criança no mesmo app, com Perfil criança só local;
- XP fora do MVP;
- uma metáfora só, com mundos dentro do Jardim e da Árvore;
- chefe-golpista, tesouro fixo, descoberta determinística e personagens-guia.

Tudo isso sem quebrar o que precisa continuar inviolável. E qual é o novo plano de implementação, a partir de E0 a E6 já construídas?

## Confirmação do fundador sobre o XP (06/12/2026, dita em conversa)

O fundador confirmou a saída do XP com uma ressalva: **congelar, não remover**. O XP sai da tela para todos os Perfis, e nenhum fluxo novo grava XP. O schema `economy`, as migrations já aplicadas e `packages/economy/src/domain/rewards.ts` ficam no repositório, congelados e sem uso nas telas, até o piloto mostrar se fazem falta. A etapa E9 fica suspensa, não apagada. A Árvore é a única progressão visível.

## Respostas do fundador às decisões FJ do guru (06/12/2026, ditas em conversa na sessão evolum-8e; a assinar)

- **FJ-03 (primeira fatia): aceito.** Há duas portas no mesmo mapa. Para adultos, a região Renovar a Mente com o chefe-golpe. Para crianças e jovens, a região Raciocínio com Pitágoras. Perguntar, com Sócrates, fica sob a regra de corte (m §3.6).
- **FJ-22 (chefe): aceito.** O chefe é o golpe, não o golpista: uma armadilha sem rosto, só no mundo adulto. Para criança, o chefe é um enigma (m §3.4).
- **FJ-02 (idades): uma filha de 8 anos e sobrinhas de 10 e 13.**
  - Ninguém tem menos de 8, então o modo "junto, com áudio", pensado para 6 e 7 anos, não é necessário.
  - Faixas de r: 8 (6–9: sem tema de golpe), 10 (10–12: só "desconfie de quem pede senha ou foto"), 13 (13–17: golpes comuns, sem sextorsão nem aliciamento).
  - As sobrinhas puxam o degrau A′: conferência jurídica rápida antes da primeira sessão delas.
- **FJ-06 (elenco): aceito, com acréscimo.** O protagonista também pode ser um menino, ou haver os dois.
  - Intenção do fundador: alguém que hoje está na escuridão e precisa encontrar a luz e se encontrar.
  - Cuidados que o assistente propõe para o conselho (d2, r, c) confirmar:
    1. A "escuridão" é estar perdido ou sem saber, não pecado, depressão nem falta de fé (I24, I34).
    2. A luz cresce com o que ele aprende e faz, mas já é dada antes de qualquer acerto, como a Água (RN-13).
    3. O arco não pode ser de conversão nem insinuar que quem não crê está nas trevas (hospitalidade radical; I7, I32).
    4. Na Camada de fé, a imagem pode encontrar Jo 8:12 ou Sl 119:105, oferecida e pulável.
    5. Nunca é o mecanismo de progresso.
- **Em explicação ao fundador (respostas pendentes): FJ-21, FJ-23, FJ-15/FJ-10.**

### FJ-21, FJ-23 e FJ-15/FJ-10 (06/12/2026, ditas em conversa na sessão evolum-8e; a assinar)

- **FJ-21 (Jardim e mapa).**
  - Palavras do fundador: "esse app é cristão-judaico e estamos em uma época do mundo que não podemos fazer concessões."
  - Leitura do assistente, para d2 confirmar:
    1. A fé não fica na periferia do mapa. A Árvore bíblica (Sl 1, Jr 17:7-8) está no centro, e o Jardim fica junto dela, no coração do mapa, e não num canto. A fé é visível a partir de toda região, para adultos (F-05).
    2. As Trilhas são regiões do terreno em volta da Árvore, conforme m §3.3.
    3. "Sem concessões" vale também para a graça: a fé não vira fase, chefe, tesouro nem progresso (I7, I44). Medir a fé seria a concessão à cultura do desempenho (Ef 2:8-9; parecer d2). O fundador **não** pediu que a fé virasse mecânica de jogo.
  - O que ficou para decidir depois:
    - Se o fundador quiser fé com progresso, isso muda I7 e pede nova rodada com d2 e u.
    - A fé no Perfil criança segue como FJ-05 e FJ-07. Para a filha do fundador, o responsável pode escolher. Para as sobrinhas, quem decide são os pais delas.
- **FJ-23 (qual propósito ganha a hora).**
  - Palavras do fundador: "vamos fazer os dois, vai dar tempo sim. Deus vai me honrar. Deus vai trazer um parceiro bom, Ele vai prover."
  - Decisão: sem prioridade entre os dois; a escola de adultos e o jogo da família andam juntos.
  - A salvaguarda contra a deriva continua no plano, abaixo.
- **FJ-15/FJ-10 (plano e público real).** O fundador delegou ao assistente: "veja 1 e 3 e faça o que achar melhor." O assistente decidiu:
  1. **Pausar E7 a E9** até P9. Construir antes o que se vê e roda só no aparelho: P1 a P7, com a fatia adulta e o mundo Raciocínio em paralelo.
  2. **5 a 8 adultos do público real** usam a mesma build no período do teste familiar. Sem eles, P9 não decide nada sobre o rumo do produto (g D-1). O parceiro, que o fundador espera ser provido, é procurado já: EJA, CRAS, ONG ou igreja de periferia, nunca funcionários do fundador.
  3. **Data de revisão: 06/03/2027.** Se nenhum adulto do público real tiver usado uma Lição até lá, o desenvolvimento novo pausa até isso acontecer (g D-5). D-2, D-3 e D-4 valem. D-6, o indicador de 60%, não vale, porque o fundador decidiu fazer os dois sem prioridade.


## Estilo visual (FJ-20), 06/12/2026

O fundador respondeu "ok" à proposta de seguir a A2 ("Futuro de papel e luz, animada") e pediu um time de agentes para implementar. Registrado como escolha provisória de FJ-20, a assinar. Detalhes na skill `evolum-arte-e-movimento`, seção "Direção escolhida".

## Respostas do fundador à revisão de conteúdo (m), 06/12/2026

1. **Platão e Aristóteles:** fase 2. O piloto começa com Pitágoras e Sócrates; os dois entram depois do teste familiar (P1-5).
2. **Perguntar (filosofia, Sócrates):** priorizar já, em rascunho, para não cair na regra de corte (P1-6, E-33).
3. **Mochila:** ok como está. Adulto faz a Lição curta primeiro e a Mochila logo depois; criança faz a Mochila antes, montada pelo Responsável (P1-7).
4. **Guia na Região adulta:** Pitágoras aparece nos Dias de conta de Renovar a Mente, só com falas de camada `source` ou `biographical` (P1-8, I42).

## Mais conteúdo espiritual e social (06/12/2026)

O fundador observou: "muitos testes lógicos e pouco conteúdo espiritual, social e etc". Decidiu acrescentar, para crianças e jovens:
1. **Heróis da fé no Jardim** (Histórias bíblicas para criança), só com a fé do Perfil ligada pelo Responsável; sem nota, sem fase de jogo (I7).
2. **Trilha "Conviver"** (social, 8 a 13): amizade, emoções básicas, briga e acordo, ajudar alguém, dinheiro de mesada. Sem perdão, crise, violência, luto ou corpo (I22 e regras de menor); revisão de psicólogo infantil.
3. **Golpes para jovens** (13+): link falso, jogo que pede Pix, perfil falso.
Para adultos, entram já os Dias 2, 3, 4, 6 e 7 de Renovar a Mente (§9.2) com José, Agar, Amós, Isaque e as Práticas de fé. Tudo em rascunho; nada roda para menor antes de FJ-01 assinada.
