# Resposta do Claude à proposta 10 — a travessia

**13/12/2026 · crítica, plano e o que já foi implementado no preview**

Legenda: **[H]** hipótese · **[V]** exige verificação ou revisão humana · **[F]** pede decisão do fundador.

## 1. Diagnóstico: onde a pessoa perde o rumo

Verificado no preview (localhost:3000) e no código, antes das mudanças desta rodada:

1. **Entrada.** A frase diz o que se pratica, mas nada diz que existe um caminho com começo, meio e fim. A pessoa cai no planeta sem saber o destino.
2. **Planeta.** Andar é gostoso, mas não havia uma resposta para "o que eu faço agora?". O "Entrar" levava direto ao Dia 1. **Já não acontece:** desde 12/12, Entrar (ou parar perto do marco) abre a vista da Região (DF-10).
3. **Região.** A rua mostrava "1 · Contas de cabeça", "Fase 1" e "Continuar: Dia 4". Contrariava a 3.2.2 (CA10: nenhum dígito fora de `data-remaining`). Faltavam a praça "Você está aqui" e a seta "Caminho sugerido" (DF-11, CA8). Uma porta abria o Dia no primeiro toque, sem o passo "o viajante chega e aparece Entrar".
4. **Fim.** Não havia saída visível "por hoje". O fim da lição dizia "Por hoje está bom?" sem um botão para encerrar.
5. **Propósito.** O jogo nunca dizia, numa frase, que a travessia é: sair de Casa, praticar, voltar com uma ferramenta.

## 2. Crítica da proposta

**O que está certo e foi seguido.** O problema da sua filha é de orientação, não de conteúdo: a resposta é uma rua legível, uma seta e um fim claro. Também estão certos a ideia de uma jornada inteira em miniatura antes de ampliar o mapa, a bancada com cartões antes de programar o modo em dupla e os indicadores sem fé, sem tempo de tela e sem tamanho da Árvore.

**Onde discordo ou peço cuidado.**

1. **O prólogo pode piorar o problema que quer resolver [H].** A queixa é "não entendeu o que fazer". Uma história antes da primeira ação adiciona leitura. Por isso implementei o prólogo com duas falas curtas do Mestre, "Pular a história" na primeira tela e uma frase-ponte explícita: "Essa é a história de Israel. A sua travessia é outra." Se no teste a pessoa confundir a Missão com episódio bíblico, o prólogo sai da entrada e vai para o Jardim.
2. **"Chegada prometida" esbarra em RN-50 [V].** Josué 3–4 narra uma promessa cumprida a Israel. Apresentada como "a sua chegada prometida", vira promessa de resultado para a pessoa. Proposta: na tela, chamar de **Chegada** e manter a Formatura da RF-62 ("Você terminou {Região}. Estas ferramentas ficam com você"). A referência a Josué entra só como reconto identificado.
3. **Conflito com a F-20, decidida por você ontem [F].** A proposta 10 pede que toda leitura de fé seja pulável e que não mude nada. A F-20 diz que a Palavra do Mestre fecha todos os Dias e que o foco é a obediência. **Implementei os dois de forma compatível:** a Palavra aparece em todo Dia, sem ser escondida atrás de um convite, e ganhou o botão "Pular a leitura". Pular não muda acesso nem progresso. A menor decisão que resolve: **"A Palavra do Mestre aparece sempre e pode ser pulada."** Se você preferir que não se possa pular, o botão sai e a proposta 10 fica desatendida nesse ponto.
4. **A Casa da Escuta não pode ser uma porta da rua.** A 3.2.2 (CA7) proíbe porta sem Dia e porta "de exemplo". Fiz a Casa da Escuta como **bancada**, em `/bancada/escuta`, fora do Mapa: sem Guardião, sem Tesouro, sem registro. Para virar porta de verdade, ela precisa de Trilha e Dia [F/V].
5. **Duas casas da Feira.** O Dia 8 (preço por quilo, Guardião "A promoção que engana") já é a Feira. A "banca de prática" da proposta repete o Dia 8 com outros números. Não criei um segundo jogo de Feira: a rua leva ao Dia 8 pelo Caminho sugerido. Os casos novos de transferência (R$ 9 por 750 g contra R$ 11 por 1 kg) ficam para a bancada oral [V `math_education`].
6. **Público.** A sua filha é menor. A rota adulta (Renovar a Mente) não é para ela (Perfil de menor: FJ-01). Para o teste familiar, a porta equivalente é Raciocínio (pedrinhas ou caminhos), como a própria proposta diz. O prólogo do Egito para 6 a 9 anos pede revisão de tom [V `mental_health`, `biblical_evangelical`].
7. **Entrada automática na Região (C-3).** A spec deixava "abrir ao parar perto, sem toque" como não decidido. Você pediu em 12/12 que entrasse automaticamente, com efeito, e está assim. Registre como decisão para fechar C-3 [F].

## 3. Norte em uma frase

**"Você sai de Casa, pratica uma situação da vida e volta com uma ferramenta."** Essa é a frase que a equipe repete. Ela já está na entrada, no prólogo e na chegada a Casa.

## 4. Telas (wireframes de 360 px)

```
┌──────────── A porta ────────────┐  ┌──────── Prólogo · Egito ────────┐
│ Aprenda coisas que ajudam       │  │ [cena: tijolos sob sol forte]   │
│ na vida.                        │  │ Mestre: Antes de começar, uma   │
│ Contas, dinheiro, golpes...     │  │  história antiga...             │
│ Você sai de Casa, pratica e     │  │ Mestre: O povo de Israel vivia  │
│ volta com uma ferramenta.       │  │  como escravo... (Êx 1:13-14)   │
│ [ Experimentar uma situação ]   │  │ Mestre: Deus viu... (Êx 3:7-8)  │
│   Já tenho conta                │  │ Você: [Continuar a história]    │
│ Grátis · Não vendemos dados     │  │       [Pular a história]        │
└─────────────────────────────────┘  └─────────────────────────────────┘
┌──────── Saída · a passagem ─────┐  ┌──────── Esta é a sua Casa ──────┐
│ [cena: mar aberto, caminho seco]│  │ [Mestre + Árvore jovem, 10 luzes]│
│ Mestre: O mar se abriu...       │  │ Sua Árvore já tem água...       │
│  (Êx 14:21-22)                  │  │ Daqui você sai para os lugares  │
│ Mestre: Essa é a história de    │  │ do mapa e volta para cá. A seta │
│  Israel. A sua travessia é      │  │ "Caminho sugerido" mostra por   │
│  outra: sair de Casa, praticar, │  │ onde começar.                   │
│  voltar com uma ferramenta.     │  │ [ Continuar ]                   │
│ Mestre: A passagem já está      │  └─────────────────────────────────┘
│  aberta para você.              │
│ Você: [ Atravessar ]            │
└─────────────────────────────────┘
┌──────────── Planeta ────────────┐  ┌──────────── Região (rua) ───────┐
│ ilhas: Hoje · Mapa · Árvore · Eu│  │ ‹ Casa                          │
│ "Você está em casa"   (minimapa)│  │ VOCÊ CHEGOU · RENOVAR A MENTE   │
│        [Árvore com luzes]       │  │ Cuidar do dinheiro e da cabeça  │
│   viajante  · casas · portais   │  │ Faltam N paradas (data-remaining)│
│ [🧭 O que fazer agora]          │  │ ┌ Você está aqui · Praça ──────┐│
│ [Sua jornada]       [↑][←↓→]    │  │ │ ➜ Caminho sugerido: {título} ││
│ perto da Árvore: "A sua Árvore  │  │ └──────────────────────────────┘│
│  da Vida · Ver de perto"        │  │ PRIMEIRA FASE · A feira         │
│ perto do portal: entra sozinho  │  │ ✓ Contas de cabeça   feita      │
│  ("Entrando em {Região}...")    │  │ ○ {título} [Sugerida] nova      │
└─────────────────────────────────┘  │   [ Entrar ]  ← após o toque    │
                                     │ ◇ Guardião · {título}           │
┌──────── Dia: abertura ──────────┐  │ Ao concluir, você guarda: {T}   │
│ Mestre: Que bom te ver. Hoje eu │  │ SEGUNDA FASE · ...              │
│  quero te ensinar: {título}.    │  │ [ Continuar: {título} ]         │
│ Mestre: {para que serve}        │  │ [ Voltar para casa ]            │
│ Mestre: No fim, você vai ter    │  │ [ Encerrar por hoje ]           │
│  praticado {competências}.      │  └─────────────────────────────────┘
│ Mestre: E no fim eu te mostro o │
│  que a Bíblia manda sobre isso. │  ┌──────── Palavra do Mestre ──────┐
│ Você: [Começar a lição]         │  │ Mestre: Agora veja o que a      │
│       [Versão de 3 minutos]     │  │  Bíblia manda. (mandamento,ref.)│
└─────────────────────────────────┘  │ Mestre: Olhe {pessoa}... (ref.) │
                                     │ Mestre: Por isso você age assim.│
┌──────── Fim da lição ───────────┐  │ Você: [Entendi. Vou obedecer]   │
│ Você voltou para Casa           │  │       [Pular a leitura]         │
│ Você praticou: ...              │  └─────────────────────────────────┘
│ MISSÃO DO DIA · fora da tela    │
│ [ Ver a missão ]                │  ┌──────── Formatura (RF-62) ──────┐
│ [ Voltar para casa ]            │  │ Você terminou {Região}. Estas   │
│ [ Encerrar por hoje ]           │  │ ferramentas ficam com você:     │
│ → "Por hoje, a travessia para   │  │ {Tesouros} · arco → arco → arco │
│    aqui..."                     │  │ [Seguir sem o app] [Escolher    │
└─────────────────────────────────┘  │  outro caminho] [Abrir Caderno] │
                                     └─────────────────────────────────┘
```

Voltar, pular, retomar e encerrar: "‹ Casa" e "Voltar para casa" em toda Região; "Pular a história" no prólogo; "Pular a leitura" na Palavra; a lição retoma do passo salvo (RF-10 CA4); "Encerrar por hoje" na rua e no fim da lição.

## 5. Os dois mapas e o planeta

- **Mapa geral (planeta ou Mapa plano):** Casa no centro, Regiões com nome e cor. **Sem seta aqui**: a 3.2.2 (CA8) permite uma só seta no Mapa inteiro, e ela mora na rua. A orientação no mapa geral vem do botão "O que fazer agora" (próximo passo com "Ir agora", como funciona em quatro linhas e cada caminho com o estado em palavras) e do cartão "Sua jornada".
- **Mapa da Região (rua):** praça → seta "Caminho sugerido" → porta sugerida → Guardião no fim da fase. Estado em texto e forma (✓ ◐ ○), ordinais por extenso, nenhum número de Dia.
- **Modo calmo e movimento reduzido:** a seta fica parada; o planeta já cai no Mapa plano (I61); o "O que fazer agora" aparece igual nos dois.

## 6. A primeira fatia: o que foi implementado nesta rodada

| Peça | Arquivos | Estado |
| --- | --- | --- |
| Prólogo e passagem (Êxodo 1, 3, 14), pulável | `lib/screens/start/travessia.tsx`, `travessia.css`, `onboarding.tsx` | Feito, rascunho [V EVG] |
| Chegada a Casa com o norte e a seta explicada | `onboarding.tsx` | Feito |
| Rua da Região conforme a 3.2.2: praça, seta única, portas sem número, toque → Entrar, ordinais, "Continuar: {título}", "‹ Casa", "Encerrar por hoje", Formatura com arcos | `lib/screens/region/region-view.tsx`, `.css` | Feito |
| "Encerrar por hoje" no fim da lição | `lib/screens/lesson/lesson-end.tsx` | Feito |
| Palavra do Mestre pulável | `lib/screens/lesson/word-talk.tsx` | Feito, aguarda [F] item 2.3 |
| Casa da Escuta, bancada sem registro (dois casos, consequências, Para levar, Missão, Ben Zomá opcional) | `lib/screens/bancada/escuta.tsx`, `app/(learn)/bancada/escuta/page.tsx` | Feito, rascunho [V `plain_language`, `jewish`] |
| Testes E2E do novo início ("Pular a história") | `e2e/helpers.ts`, `e2e/lesson.spec.ts` | Ajustados, não rodados |

Reaproveitado: conversa do Mestre (`mestre-talk.tsx`), arte realista, Dia 8 e o Tesouro "Como ler uma promoção", Missão Fiz/Tentei/Não deu, Formatura, "O que fazer agora".

Ainda não feito, por custo ou por decisão pendente:
- versão sóbria por lista para a comparação da fase 0 (já existe para Modo calmo; falta o roteiro com os mesmos objetivos) [H];
- porta de Raciocínio equivalente para o teste familiar [F: qual Trilha];
- casos novos de transferência dentro do app (hoje só na bancada oral).

Custo relativo do que falta: lista sóbria P; porta de Raciocínio M (conteúdo já existe); Casa da Escuta como Trilha G (conteúdo novo, revisão, Guardião).

## 7. Hipóteses para a fase 0

1. **[H]** Com a praça e a seta, pelo menos 4 de 5 pessoas dizem para onde estão indo sem ajuda.
2. **[H]** O prólogo curto ajuda mais do que atrapalha: quem lê explica "sair, praticar, voltar"; quem pula encontra a primeira ação.
3. **[H]** Depois do Dia 8, a pessoa compara pela mesma unidade num caso novo (R$ 9/750 g contra R$ 11/1 kg).
4. **[H]** Na Escuta, a pessoa faz uma pergunta que revela informação antes de propor solução.
5. **[H]** "Encerrar por hoje" é encontrado sem apontar o botão.

## 8. Ordem do que vem depois

1. Rodar a bancada (seção 7 da proposta) com 5 a 8 adultos, usando a ficha abaixo. **Se as pessoas ainda andarem sem entender o destino, parar a expansão do mapa.**
2. Construção do mundo: cada Trilha publicada acrescenta um lugar com uma ação própria (banca, oficina, praça) [H].
3. Evolução do viajante: o viajante faz sozinho o que o Mestre demonstrou antes; aparência como escolha só depois da fase 0 [F].
4. Dupla: cartões no Círculo antes de qualquer modo programado; online exige decisão de conta e comunidade [F].
5. Indicadores: os da proposta 10, seção 4.5, sem fé, tempo de tela nem Árvore.

## 9. Ficha de uma página (uma linha por sessão e versão)

`código anônimo | primeira versão/ordem | propósito entendido sem ajuda | primeira ação | seta entendida como sugestão | achou a outra casa e a saída | Feira: comparou na mesma unidade e explicou | Escuta: perguntou e confirmou | sem pista / com pista / com ajuda | ocasião e ação relatadas | barreira observada | decisão`

"Não observado" quando a tarefa não acontecer. A ficha fica fora do repositório e do app.

## 10. Decisões pedidas a você

1. **[F]** A Palavra do Mestre aparece sempre e pode ser pulada? (Implementado assim.)
2. **[F]** Fechar C-3: a entrada na Região ao parar perto do portal, sem toque, vira regra.
3. **[F]** "Chegada" na tela, em vez de "chegada prometida".
4. **[F]** Qual porta de Raciocínio usar no teste com a sua filha.
5. **[V]** Revisor evangélico para o prólogo e as Palavras; Revisor judeu para Ben Zomá e o Talmud do Dia 4.

## 11. Atualização (13/12, 12h40): a travessia abre o jogo

Pedido do fundador: "isso não deveria ser quando eu começo o jogo, a primeira fase?". Agora:
- a primeira visita ao Mapa leva a `/travessia` (prólogo + saída); "Atravessar" ou "Pular a história" marcam `travessia_seen` neste aparelho e levam a Casa;
- quem entra pela primeira lição vê a mesma travessia antes de "Esta é a sua Casa", uma vez só;
- "O que fazer agora" tem "Rever a travessia do começo";
- o mundo continua na grama (fundador, 13/12): o deserto é lembrança, no começo do jogo e antes de cada tarefa, com uma passagem bíblica do deserto dita pelo Mestre.
Testes E2E que abrem `/learn` sem passar pela lição vão parar na travessia: precisam de "Pular a história" [V].
