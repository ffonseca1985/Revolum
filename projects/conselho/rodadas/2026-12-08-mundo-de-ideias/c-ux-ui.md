# Parecer C (rodada 08/12/2026): céu de mundos, Abertura, andar no planeta e ajuda discreta

> **Papel:** conselheiro (c), designer de UX/UI para educação inclusiva.
> **Data:** 08/12/2026.
> **Pergunta respondida:** como o "mundo de ideias" (céu de pequenos mundos, viajante, andar num planeta) e a Abertura antes de toda tarefa ficam de pé para quem lê pouco, tem celular fraco e divide o aparelho, sem quebrar "uma metáfora só" (RN-139 item 1), o Mapa como "Árvore vista de longe" (glossário, RF-42), a meta de primeira lição em até 2 minutos (RF-02 CA3) e I10 (ajuda sempre visível).
> **Fontes lidas:** briefing `00-pergunta-e-decisoes.md` desta rodada; skills `evolum-ux-ui`, `evolum-arte-e-movimento` e `convencoes.md`; meu parecer `projects/conselho/c-ux-ui.md` (§3.1, §4.1) e o da rodada `2026-12-06-jogo-trilhas-criancas/c-ux-ui.md` (§1, §3, §5, §8); `n-especificacao-implementacao.md` por `grep` (glossário: Árvore, Mapa, Região, Parada, Protagonista, Jardim, Bloco opcional, Camada de fé, Microlição; I1, I5, I6, I7, I10, I15, I28, I36, I38, I41, I43; RF-01, RF-02, RF-03, RF-10, RF-23, RF-42 a RF-58; RN-114, RN-139, RN-140, RN-142, RN-145; RNF-01, RNF-04, RNF-18); código do protótipo `Ceu.dc.html`, `Planeta.dc.html`, `Mundo.dc.html` e `canvas.json`.
> **Não li:** os outros pareceres desta rodada (d1, d2, t, hb, r, a), porque correm em paralelo; `TodaAConversa.txt`; `Main.dc.html`, `Guardiao.dc.html` e `Acesa.dc.html` (fora do foco). A integração (f) deve cruzar este parecer com r (crianças, check-in, perdão) e com d2/t/d1 (conteúdo da Abertura).
> **Convenções:** [H] hipótese a validar; [V] conferir com especialista ou fonte; [F] só o fundador decide; [D2] nasce do teólogo cristão.

---

## 0. Resumo

1. **O céu de mundos cabe em "uma metáfora só" se o céu for o próprio Mapa, e não um mapa a mais.** Hoje os dois protótipos se contradizem: em `Planeta.dc.html` a Árvore e todas as Regiões ficam num planeta só; em `Ceu.dc.html` a Casa é um planeta e cada Trilha é outro. Proponho escolher o céu (escala melhor e é o desejo do fundador [F]) e usar o andar no planeta **dentro de cada mundo**, entre as Paradas. Nova frase do glossário: "o Mapa é a casa vista de longe: a Árvore e o Jardim no centro e, em volta, um mundo por Trilha".
2. **A casa do céu tem de ser a Árvore de verdade**, desenhada de `TreeState` (Água, Folhas, Jardim de `TreeState.garden`), e não um ícone fixo de árvore. Tocar nela abre Minha Árvore. "Casa" passa a ter um sentido só: não pode ser ao mesmo tempo aba e planeta.
3. **Visto de longe, nenhum mundo mostra progresso.** Um mundo não brilha mais porque tem mais Paradas feitas. Senão vira "Região concluída" disfarçada (I38, I41) e segundo medidor ao lado da Árvore.
4. **Para quem lê pouco e tem celular fraco:** da casa até o Dia em **2 toques** ("Continuar" no cartão), "Ver como lista" **sempre** visível (hoje some no Planeta e não existe no Céu), nada de número no Mapa ("Parada 4", "21 dias" e "ACESA" violam I5, RF-42 CA3 e I38), nada de mundo "em breve", nada de Google Fonts, e nunca `setState` a cada quadro.
5. **A Abertura não pode ser uma tela a mais.** Ela deve **ocupar a primeira tela que a Lição já tem**, a frase "para que serve isso na sua vida" (RF-10): fonte nomeada, ensinamento curto, a ponte para a vida, [Ouvir] e um botão só. Assim a meta de 2 minutos perde uns 10 a 15 segundos, e não uma tela inteira [H]. A Abertura mora no pack do Dia, dentro do player, e não no Mapa: assim aparece igual venha a pessoa de Hoje, do Mapa, da lista ou de um link.
6. **Andar no planeta é brinquedo, não caminho obrigatório.** Para idoso e criança: tocar no nome de uma Parada leva o viajante até ela; as setas, com um toque, pulam para a próxima Parada; segurar e arrastar ficam como diversão. No Modo calmo, o viajante pula de uma Parada para a outra, sem o mundo girar.
7. **Ícone só, sem palavra, não serve para a ajuda.** Proponho uma pílula branca, pequena, com ícone e a palavra **"Ajuda"** em vermelho de ajuda (`#b42318`, 6,57:1), com 48 px, sempre no mesmo lugar (WCAG 3.2.6) e nome acessível "Preciso de ajuda agora". Na tela de entrada, o texto inteiro, para a pessoa aprender o sinal. Dá ao fundador o que ele quer, sem bloco vermelho no topo, e mantém I10 [F, V r].

---

## 1. Problemas e recomendações (onde / problema / recomendação)

| # | Onde | Problema | Recomendação |
|---|---|---|---|
| 1 | `Planeta.dc.html` × `Ceu.dc.html` | Dois modelos de Mapa ao mesmo tempo: um planeta com Árvore e Regiões, e um céu com a Casa e um planeta por Trilha. Se os dois forem para o app, há dois mapas e quebra-se RN-139 item 1. | Um só: **céu = Mapa** (RF-42); **planeta = dentro de um mundo** (as Paradas ficam em volta do pequeno planeta). O planeta da casa não tem Regiões; tem a Árvore e o Jardim. |
| 2 | Glossário "Árvore", item 3: "o Mapa é a mesma Árvore vista de longe" | Com o céu, a Árvore ocupa só o centro, e a frase deixa de descrever a tela. | Trocar por "o Mapa é a casa (Árvore e Jardim) vista de longe, com um mundo por Trilha em volta". RN-139 item 1: "o Mapa desenha a casa e os mundos; nenhum segundo mapa de progresso". O desenho de RF-42 continua o mesmo: Árvore no centro, Regiões em volta, disposição orgânica (RN-140). Muda a pele, não a estrutura [F; texto final por n]. |
| 3 | `Ceu.dc.html`, planeta "Casa" | A árvore é um desenho fixo; não vem de `TreeState`. Na Casa, a Árvore do Mapa e a de `/tree` podem divergir. | A casa desenha a mesma projeção da Árvore em miniatura (IJ-10). Tocar na casa abre Minha Árvore. Teste de componente: mesmo `TreeState` → mesma casa. |
| 4 | Navegação do protótipo: "Casa · Mapa · Caderno · Eu" | "Casa" é a aba e também o planeta do centro. Some "Hoje" e some "Minha Árvore". Para quem lê pouco, uma palavra com dois sentidos é um beco. | Manter as quatro abas da especificação: **Hoje · Mapa · Minha Árvore · Eu** (rótulo "Mapa" já está decidido para J6). "Casa" só nomeia o planeta do centro. Caderno de descobertas fica em Eu (RF-45). Se o fundador quiser "Casa" como aba, ela **é** Minha Árvore, e o planeta do centro leva a ela [F, H]. |
| 5 | Céu: brilho e tamanho dos mundos | Se um mundo crescer ou brilhar conforme as Paradas feitas, isso é medidor de Região (I38, I41) e convite a "fechar o mundo". | Mundo visto de longe tem só dois estados visuais: normal e "Sugerido" (um brilho, RN-26). As Paradas acesas aparecem só dentro do mundo. |
| 6 | Céu: Corpo e Comida "em breve" | Mundo que ainda não existe aparece em traço tracejado: é silhueta de coleção (RN-139 item 6) e anzol de espera ("volte para ver"). | Mundo só aparece quando tem pack publicado para a Faixa do Perfil. Nada de "em breve" no Mapa. |
| 7 | Céu: tocar no mundo → cartão → "Pousar" → Abertura → primeira tela da Lição | São 4 toques e 2 telas de texto antes da Lição. O verbo "Pousar" é jargão. | Cartão com dois botões: **[Continuar: {nome da Parada sugerida}]** abre o Dia direto, e [Ver o mundo] mostra as Paradas. Da casa até o Dia: 2 toques. |
| 8 | `Planeta.dc.html`: "Parada 4 · Troco no mercado", "Parada 1"; `Ceu.dc.html`: "em 21 dias" | Número no Mapa fere I5 e RF-42 CA3. | Só o nome da Parada no desenho. O número fica na lista acessível, como posição ("terceira parada"), sem "X de Y". |
| 9 | `Planeta.dc.html`: "RACIOCÍNIO · ACESA" | A Região não tem estado "acesa" nem "concluída" (I38, I41). Só a Parada acende. | Tirar "ACESA" do rótulo da Região. Estado só na Parada: "nova", "em andamento", "feita", sempre em texto e forma (RF-42 CA2). |
| 10 | "Ver como lista" | No Planeta só aparece quando o viajante está perto de uma Região; no Céu não existe. RF-42 e RNF-04 exigem lista equivalente. | Botão "Ver como lista" sempre visível, no mesmo lugar, nas duas vistas. Com letra A++ ou zoom de 200%, a lista aparece sozinha. Proponho que a lista seja também uma **preferência de produção** ("Mostrar o Mapa como lista"), para aparelho fraco e para quem se perde no desenho; é a ideia de FJ-28, "modo sem moldura" [F]. |
| 11 | Abertura como tela própria (Céu) | Soma uma tela de 50 a 60 palavras **antes** da tela que a Lição já tem ("para que serve isso na sua vida", RF-10). Para quem lê devagar, isso dá 40 a 60 s a mais, e a pessoa ainda lê duas telas de "por quê" antes do "como" [H]. | **Fundir:** a Abertura é a primeira tela da Lição. A fonte e o ensinamento ficam em cima, e a frase "para que serve" vira a ponte. Um botão só, [Começar]. Não há o que pular, porque não há tela extra. Limite: até 40 palavras somando ensinamento e ponte, sem contar a fonte [H]. |
| 12 | Abertura no Céu, sem áudio | Texto essencial sem [Ouvir] fere o princípio "áudio em todo texto essencial" e RF-10 CA2. | [Ouvir] na Abertura, com a mesma regra de voz de RF-10 CA2 (voz local ou áudio humano). Em Texto recontado, o áudio humano é o preferido [V d2]. |
| 13 | Abertura renderizada sobre o Mapa (Céu) | Se ela fica no Mapa, quem entra por Hoje, pela lista ou pela retomada não a vê. E o Mapa passaria a carregar conteúdo de fé, mas `projectMap` não recebe fé e o Mapa não importa `lib/local/**` (RN-114, §8.5 regra 13). | A Abertura vem no pack do Dia e é desenhada pelo player. Aparece no começo da Lição; **não** reaparece na retomada no meio (RF-10 CA4) e em Praticar/Revisão avulsa. Na versão de 3 minutos, fica só o ensinamento, numa linha. |
| 14 | "Para pensar" (pergunta da Abertura) | É uma terceira coisa para ler antes de começar. Para criança, "Com quem você poderia fazer as pazes?" pergunta sobre a vida e a família, e o espírito de I43 manda não fazer isso. | Tirar a pergunta da Abertura. Se ficar, vai para o Fim natural, sem campo de resposta e sem nada gravado. Perguntas no Perfil de menor passam por r [V r]. |
| 15 | Abertura × check-in, Portão de segurança e Aquecimento | Lição de `ethos` começa com o check-in (RF-24); Lição de perdão, com o Portão de segurança (RN-100); Guardião com Aquecimento tem itens de pré-teste antes da moldura (RN-145). Uma Abertura antes deles pode pesar (Escritura antes de "Como você está?") ou dar a resposta do pré-teste (Lv 19 sobre pesos honestos antes do teste de troco). | Ordem que proponho: **check-in ou Portão primeiro, depois a Abertura**; em Lição de perdão, nenhuma Abertura antes do Portão [V r, D2]. No Dia com Aquecimento ou pré-teste, a Abertura vem **depois** dos itens medidos e não antecipa a resposta [V a, p]. |
| 16 | "Pular a abertura, sem perder nada" (Céu) | O texto é bom, mas o botão é menor e sem fundo, e o conceito (`Mundo.dc.html`) promete "do mesmo tamanho". | Com a fusão do item 11, não há "pular". Se o fundador quiser tela própria, os dois botões ficam com a mesma altura (48 px ou mais), lado a lado, e nada é gravado sobre pular (I7: pular fé não pode virar dado) [F]. |
| 17 | Andar segurando ou arrastando (`Planeta`) | Segurar exige força e precisão para soltar na hora certa (tremor, artrose). Arrastar exige coordenação. "Segure para andar ou arraste o chão" exige leitura. O teclado anda 8° por toque, cerca de 5 toques entre Regiões. | Três jeitos, do mais simples ao mais divertido: (a) **tocar no nome de uma Parada** leva o viajante até lá; (b) **seta com um toque** pula para a próxima Parada; (c) segurar e arrastar, para quem gosta. Texto de ajuda com ícone: "Toque numa parada". Teclado: seta = próxima Parada. |
| 18 | O mundo inteiro girando (`Planeta`) | Rotação de tela cheia é movimento vestibular. Com Modo calmo, hoje só param as pernas; o mundo continua girando enquanto se segura. | Com Modo calmo ou `prefers-reduced-motion`, o viajante **pula** de Parada em Parada, sem rotação contínua, e a troca é um corte. Sem calma, giro limitado [H: no máximo 90°/s] e com freio suave. |
| 19 | `Planeta`: `requestAnimationFrame` → `setState` a cada quadro | Em Android de entrada, isso redesenha o componente inteiro 60 vezes por segundo: trava e gasta bateria. O laço não pausa com `visibilitychange` nem com `IntersectionObserver` (RNF-18 item 3). | Laço único que escreve `transform` direto no grupo do mundo (ref ou Web Animations API); o estado do React muda só ao parar numa Parada. Pausa com a aba escondida. Teste: INP ≤ 200 ms em aparelho real (RNF-01). |
| 20 | `Planeta`: segurar o botão no Android | Toque longo abre o menu do sistema ou seleciona texto. | `-webkit-touch-callout: none` e `contextmenu` cancelado só nos botões de andar. |
| 21 | Rótulos dentro do mundo girado | Os rótulos inclinados (40°, 80°) ficam ilegíveis para quem lê devagar. | O rótulo é desenhado em pé (contra-rotação) ou só aparece quando a Parada está a menos de 30° do topo. O cartão de baixo, sólido, é a leitura principal. |
| 22 | Cartão "CAMINHANDO" sem botão (`Planeta`) | Longe de uma Parada, a pessoa fica sem ação: não sabe para onde ir. | O cartão sempre tem uma ação: longe, "[Ir até: {Parada sugerida}]"; perto, "[Entrar]". |
| 23 | Ícone discreto de ajuda (Céu e Planeta) | Boia sem palavra, 44 px, contorno com contraste de 1,47:1 sobre `#101a33`. Para quem tem pouca familiaridade digital, ícone sem rótulo é adivinhação, e na crise não há tempo para adivinhar [H]. RN-139 item 7 reserva vermelho e laranja para a ajuda, justamente para ela ser reconhecida sem leitura; o ícone branco perde isso. | Pílula **"Ajuda"** com ícone, fundo branco sólido, texto e ícone `#b42318` (6,57:1), altura de 48 px, canto superior direito em **toda** tela, fora do contêiner animado (RNF-18 item 2), por cima de qualquer folha ou sobreposição, inclusive a Abertura. Nome acessível: "Preciso de ajuda agora" (contém a palavra visível, WCAG 2.5.3). Na tela de entrada (RF-01), o botão com o texto inteiro. Decisão final [F]; texto e ícone com r [V r]. |
| 24 | Fonte Lexend do Google Fonts nos protótipos | Contradiz a skill de arte (privacidade e peso) e RNF-01. | Pilha do sistema até a fonte ser servida do próprio domínio, e só se couber no orçamento. |
| 25 | Letras de 10 a 12 px (rótulos de mundo, "SUGESTÃO", notas) e caixa alta espaçada | Para quem lê pouco, caixa alta com espaçamento é mais difícil; 10 a 11 px não se lê ao sol. | Mínimo de 14 px no Mapa e de 16 px em texto de leitura; nada de rótulo em caixa alta para informação. "SUGESTÃO" → "Sugerido para você". |
| 26 | Controles de 36 px ("Voltar ao céu", seletor de perfil) | Abaixo de RNF-04 (48 px). | 48 px. O seletor de perfil Adulto/Criança/Jovem é só da demonstração e não vai para o app (I41: nenhum progresso de dois Perfis lado a lado). |
| 27 | Viajante com lamparina em planeta minúsculo | Planeta pequeno com árvore, viajante e lamparina se aproxima de imagens conhecidas de *O Pequeno Príncipe* (o acendedor de lampiões, o menino de cachecol, o baobá). | Fora: cachecol, cabelo dourado, rosa, raposa, baobá, vulcão, poste com lampião. A lamparina na mão do viajante pode ficar, se o desenho final passar pelo jurídico [V jurídico]. |

---

## 2. "Uma metáfora só": minha posição

**A favor do céu, com condições.** O céu resolve um problema real do Mapa: um planeta só aperta a partir de 6 Trilhas, e o protótipo já tem 5 Regiões a 40° umas das outras. No céu, cada mundo tem espaço para as próprias Paradas. E o céu fala a língua da vontade do fundador ("ele vai descobrindo as coisas a partir de um mundo de ideias").

**O que precisa ser verdade para continuar sendo uma metáfora só:**

1. **O céu é o Mapa (RF-42) e não existe outro.** A aba se chama "Mapa"; o título da tela também ("Céu de ideias" pode ficar como subtítulo [H]).
2. **O centro é a Árvore real.** A casa é a mesma Árvore de `/tree`, vista de longe; o Jardim, de `TreeState.garden` (IJ-10, RF-42 CA8 e CA9).
3. **Progresso só em dois lugares, como hoje:** a Árvore (competências e Missões) e as Paradas acesas dentro de cada mundo. O mundo visto de longe e a luz do viajante não medem nada (RN-142 item 5).
4. **A profundidade de navegação não aumenta:** Mapa → mundo → Parada → Dia, como em RF-42 (Mapa → Região → Parada → Dia). A entrada no mundo é um zoom de câmera na mesma tela (receita "transição com profundidade", 250 a 400 ms), não uma nova página.
5. **"Voltar ao centro" (RF-42 CA7) vira "Voltar para casa"**, sempre visível dentro do mundo, e a casa aparece pequena no céu, ao fundo.
6. **RN-140 vale para o céu:** número de mundos diferente de 10, nada de três colunas, nada de 22 linhas; as linhas de luz ligam a casa a cada mundo, nunca os mundos entre si em grade [V `jewish`].

Se o fundador preferir **não** mudar o glossário, a alternativa barata é ficar com o planeta único (`Planeta.dc.html`) até 5 ou 6 Trilhas e decidir o céu depois do teste da moldura. Minha preferência é o céu, mas é decisão de produto [F].

---

## 3. Wireframes em texto (360 px)

### 3.1 Mapa: céu de mundos (adulto)

```
┌──────────────────────────────────┐
│ Mapa                 [♥ Ajuda]   │ ← pílula branca, texto vermelho, 48 px, nunca se mexe
│ Todos os mundos abertos          │
│                                  │
│   ( ) Renovar          ( ) Raciocínio
│   a Mente  ✦Sugerido      ·      │ ← mundos: símbolo + nome + cor
│        ╲               ╱         │
│          ╲   🌳 ⌂   ╱            │ ← casa = Árvore real + Jardim
│            Sua casa              │
│        ╱                         │
│   ( ) Perguntar                  │ ← disposição assimétrica, ≠ 10, sem colunas
│                                  │
│ ┌──────────────────────────────┐ │ ← cartão sólido, texto fora do fundo animado
│ │ Renovar a Mente              │ │
│ │ Dinheiro e golpes do dia a dia│ │
│ │ [ Continuar: O preço justo ] │ │ ← 1 toque até o Dia
│ │ [ Ver o mundo ]              │ │
│ └──────────────────────────────┘ │
│ Ver como lista                   │ ← sempre visível
├──────────────────────────────────┤
│ Hoje │ Mapa │ Minha Árvore │ Eu  │
└──────────────────────────────────┘
```

No DOM: lista de links na ordem de RF-42 CA6 (Árvore; Jardim; mundos na ordem do catálogo); o desenho é `aria-hidden`. Toque na casa: abre Minha Árvore.

### 3.2 Dentro de um mundo (andar no planeta)

```
┌──────────────────────────────────┐
│ ← Voltar para casa   [♥ Ajuda]   │
│ Renovar a Mente                  │
│        · casa ao fundo ·         │
│      O preço    Golpe do         │
│      justo ◐     Pix ○           │ ← rótulos em pé, estado em texto e forma
│   ╭─────────────────────────╮    │
│  ╱      🧍 viajante          ╲   │ ← planeta gira só quando a pessoa anda
│ ┌──────────────────────────────┐ │
│ │ Você chegou: O preço justo   │ │
│ │ Em andamento                 │ │
│ │ [ Continuar ]                │ │
│ └──────────────────────────────┘ │
│  (◀)   Toque numa parada   (▶)   │ ← setas: um toque = próxima Parada
│ Ver como lista                   │
├──────────────────────────────────┤
│ Hoje │ Mapa │ Minha Árvore │ Eu  │
└──────────────────────────────────┘
```

Segurar a seta ou arrastar o chão continuam funcionando, como brinquedo. Modo calmo: o viajante aparece na Parada escolhida, sem giro.

### 3.3 Primeira tela da Lição = Abertura (fundida com "para que serve")

```
┌──────────────────────────────────┐
│ ✕ Sair       Passo 1 de 6  [♥ Ajuda]
│ ▬░░░░░░░░░░░                     │
│ ┌──────────────────────────────┐ │ ← cartão claro, leitura ao sol
│ │ Na Bíblia · Provérbios 14:15 │ │ ← fonte sempre nomeada
│ │ (recontado)                  │ │
│ │                              │ │
│ │ Quem acredita em tudo cai    │ │ ← ensinamento, até ~20 palavras
│ │ fácil. Quem é prudente olha  │ │
│ │ onde pisa.                   │ │
│ │                              │ │
│ │ Hoje: como perceber um golpe │ │ ← ponte = frase "para que serve" (RF-10)
│ │ antes de cair nele.          │ │
│ │ [🔊 Ouvir]                   │ │
│ └──────────────────────────────┘ │
│                                  │
│ [        Começar a lição       ] │ ← botão único
└──────────────────────────────────┘
```

Perfil de menor sem a fé ligada pelo Responsável (RN-130): o cartão diz "Uma história para começar", sem fonte religiosa, com o mesmo formato. Nada desta tela é gravado (I7).

### 3.4 Pílula de ajuda: três estados

```
Entrada (RF-01):  [♥ Preciso de ajuda agora]   ← texto inteiro, a pessoa aprende o sinal
Demais telas:     [♥ Ajuda]                    ← 48 px, branco + #b42318, mesmo lugar
Ajuda aberta:     sem animação, "Sair agora", versão por Faixa (I36)
```

---

## 4. Microcopy

| Lugar | Texto |
|---|---|
| Título do Mapa | "Mapa" · subtítulo "Todos os mundos abertos" |
| Casa | "Sua casa" (leitor de tela: "Sua casa: sua Árvore e o Jardim") |
| Marca de sugestão | "Sugerido para você" |
| Cartão do mundo | "[Continuar: {Parada}]" · "[Ver o mundo]" |
| Dentro do mundo | "Voltar para casa" · "Toque numa parada" · longe: "[Ir até: {Parada}]" · perto: "Você chegou: {Parada}" + "[Continuar]" ou "[Começar]" |
| Lista | "Ver como lista" · "Ver como desenho" |
| Abertura, com fé | "Na Bíblia · {referência} (recontado)" · "Na Torá · …" · "Na tradição judaica · {obra} ({autor})" |
| Abertura, menor sem fé | "Uma história para começar" |
| Botão da Abertura | "Começar a lição" |
| Ajuda | visível "Ajuda"; nome acessível "Preciso de ajuda agora" |
| Evitar | "Pousar", "ACESA", "em breve", "SUGESTÃO", "Céu de ideias" como título único, qualquer número no desenho |

---

## 5. Acessibilidade e desempenho

**WCAG 2.2 afetados:**
- **1.1.1 / 1.3.1:** céu e planeta `aria-hidden`; lista de links equivalente no DOM (RF-42 CA6).
- **1.4.3 / 1.4.11:** texto só em cartão sólido; pílula de ajuda a 6,57:1; o contorno atual do ícone (1,47:1) não serve como única pista.
- **1.4.4 / 1.4.10:** com A++ ou 200%, a lista substitui o desenho, sem rolagem horizontal.
- **2.1.1:** setas do teclado = próxima Parada; Enter = entrar.
- **2.2.2:** estrelas que piscam sem parar por mais de 5 s precisam de controle para parar: o Modo calmo, que precisa ser fácil de achar (em Eu > Preferências e na primeira tela, "Como prefere aprender?") [H].
- **2.3.3 e RNF-18:** giro do mundo desligado com Modo calmo e `prefers-reduced-motion`.
- **2.5.1 / 2.5.7:** arrastar e segurar sempre com alternativa de um toque (nome da Parada, setas).
- **2.5.3:** o nome acessível da ajuda contém a palavra visível "Ajuda".
- **2.5.8 e RNF-04:** alvos de 48 px; setas de 64 px, como no protótipo.
- **3.2.6 (ajuda consistente):** a ajuda fica no mesmo lugar em toda tela, inclusive na Abertura e dentro do mundo.
- **4.1.3:** cartão do viajante com `aria-live="polite"`, como no protótipo; anunciar só ao parar, não a cada grau.

**Orçamento (RNF-01, RNF-18):**
- O céu é SVG estático de poucos KB; a arte de cada mundo entra nos ≤ 150 KB da Trilha.
- O código de andar no planeta entra nos ≤ 15 KB de JS da Moldura, carregado por `import()` só em `/learn` [H: medir].
- O player não carrega código do Mapa. A Abertura é texto do pack, sem arte própria além do símbolo da tradição; o áudio é baixado sob demanda (RF-29).
- Um laço de `requestAnimationFrame` por tela, com pausa; no máximo 6 estrelas animando `opacity`; nenhum `box-shadow` animado; `stroke-dashoffset` só de uma vez.
- Primeira pintura: o cartão com o botão "Continuar" aparece antes da arte (LCP é texto) [H].

---

## 6. O que testar (fase 0) e com quem

**Quem [H]:** 8 a 12 pessoas em 2 rodadas: 3 adultos de 55 anos ou mais (pelo menos 1 com tremor ou pouca força nas mãos), 2 adultos com leitura difícil, 2 crianças de 8 a 10 anos da família, 2 jovens de 13 a 17, 1 adulto não religioso. Num Android de entrada real, ao sol, com letra A+.

| Tarefa | Sucesso [H] |
|---|---|
| Da tela de entrada até o primeiro Item do Dia 1, **com** a Abertura fundida | mediana ≤ 2 min; comparar com uma versão sem Abertura. Se passar, a Abertura do Dia 1 da primeira visita fica com uma linha |
| "Ache onde pedir ajuda" partindo do Mapa, de dentro de um mundo e da Abertura | ≤ 5 s em todas as telas; comparar a pílula "Ajuda" com o ícone sem palavra |
| "Vá até a parada O preço justo" dentro do mundo | idosos e crianças conseguem sem ajuda; registrar qual dos três jeitos cada um usa |
| "Volte para a sua casa" e "Abra sua Árvore" | entende que a casa é a Árvore; ninguém procura uma segunda casa |
| Contar com as próprias palavras o que é um "mundo" e a "casa" | sem confusão entre aba e planeta |
| Ler a Abertura e dizer o que ela pede | adulto não religioso não se sente pregado nem excluído [V h, d2]; ninguém acha que precisa responder |
| Com Modo calmo, mesmas tarefas | tudo funciona sem giro; ninguém relata enjoo no modo normal |
| "Ver como lista" | acha em ≤ 10 s; ninguém fica preso no desenho |

**Medir no aparelho:** INP do andar segurando, uso de CPU com o céu parado por 60 s e queda de quadros na entrada do mundo.

---

## 7. Pontos para o fundador e para a integração

- **[F]** Céu como Mapa, com a frase nova do glossário e de RN-139 item 1 (§2), ou planeta único até o teste da moldura.
- **[F]** Abertura fundida com a primeira tela da Lição (minha recomendação) ou tela própria com "Pular" do mesmo tamanho.
- **[F, V r]** Pílula "Ajuda" com palavra e cor de ajuda, no lugar do ícone sem palavra.
- **[F]** Lista do Mapa como preferência de produção (FJ-28).
- **[V r]** Ordem check-in → Abertura; nenhuma Abertura antes do Portão de segurança; perguntas da Abertura fora do Perfil de menor.
- **[V a, p]** Abertura depois dos itens de pré-teste e do Aquecimento, sem antecipar resposta.
- **[D2, V d1, t]** Conteúdo, fonte e recontagem de cada Abertura; a interface só garante a forma (fonte nomeada, tradição com voz própria, nada gerado por IA, I15, I29).
- **[V jurídico]** Distância visual de *O Pequeno Príncipe* (item 27).
