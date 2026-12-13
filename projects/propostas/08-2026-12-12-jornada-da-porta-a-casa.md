# Da porta à volta para Casa: proposta da jornada jogável

Data: 12/12/2026. Base: Revisão 3.2.1 da especificação (rodada `2026-12-08-mundo-de-ideias`), o código em `master` com as mudanças ainda sem commit do planeta, o preview local e o [storyboard](09-2026-12-12-storyboard-jornada.html).

Marcas: **[H]** hipótese · **[V]** exige verificação (Revisor, conselheiro ou medida) · **[F]** pede decisão do fundador.

Nenhum arquivo de código foi alterado. Este documento é o plano. A construção começa quando o fundador aprovar a seção 4 e as decisões da seção 6.

---

## 0. O norte, em uma frase

> **Você sai de Casa com uma pergunta, pratica uma decisão, experimenta na vida e volta com uma ferramenta que é sua.**

A equipe repete essa frase. Cada tela responde a uma parte dela: **de onde saio** (Casa), **para onde vou** (o destino da Região), **o que faço agora** (a Parada sugerida), **o que levo** (Tesouro e Caderno) e **como volto** (a Missão e "Voltar para casa").

---

## 1. Diagnóstico: onde a pessoa perde o rumo

Verificado no preview local (`localhost:3000`, planeta ligado) e no código. O navegador já tinha progresso salvo, então não vi a primeira entrada de um aparelho limpo. A parte da primeira entrada vem do código.

| # | Onde | O que acontece hoje | Por que a pessoa se perde |
|---|---|---|---|
| 1 | **Porta** (`/`) | "Boas-vindas ao Evolum", uma linha de temas ("contas, dinheiro, direitos…"), identidade, "Começar agora" (`lib/copy/entry.ts:9-14`, `start-button.tsx:15`). | Diz **o que** se aprende, não **como** funciona. Ninguém explica que existe Casa, lugares, um destino e uma volta. O texto ainda é rascunho (TODO em `entry.ts:4`). |
| 2 | **Primeira entrada** | "Começar agora" → declaração de idade → letra e áudio → Dia 1 direto (`day-screen.tsx:146-150`). | Correto pela especificação (RF-02), mas a pessoa entra numa Lição sem ter visto o mundo. Quando chega ao Mapa depois, nada liga o que ela fez ao lugar onde está. **Não existe Mochila** no código (RF-47). |
| 3 | **Hoje** | "Olá! O caminho de hoje já está aceso." + "Continuar o Dia 2: Arredondar e devolver". | A frase não diz caminho **para onde**. A Parada sugerida vem da Trilha ativa, que muda quando a pessoa abre qualquer Dia. No preview, Hoje sugeria Raciocínio. Depois de uma visita a Renovar a Mente, o cartão "Sua jornada" passou a mostrar Renovar a Mente. |
| 4 | **Planeta** | Regiões são etiquetas soltas no chão. Ao chegar: "Você chegou · Renovar a Mente · **Entrar**". | **Confirmado: Entrar leva direto a um Dia** (`learn-map.tsx:104-109` → `openStop` → `/day/N`). No preview, abriu o **Dia 4**, golpes. Não existe vista da Região: sem destino, sem Trechos, sem Guardião, sem "faltam N" (`grep` por "capacidade" e "faltam" em `apps/web` não acha nada). A RF-61 da 3.2.1 pede exatamente essa vista. |
| 5 | **Enquanto está no lugar** | O cartão "Sua jornada" mostrava **Raciocínio** enquanto o viajante estava em Renovar a Mente. | Duas informações de lugar se contradizem na mesma tela. |
| 6 | **Volta** | "Voltar ao mapa" (`/learn`) põe o viajante em Casa. | O mapa abrir em Casa está certo (RN-158). Mas a pessoa perde o lugar de onde saiu, e nada mostra que algo mudou por causa do que ela fez. |
| 7 | **Fim natural** | "Lição concluída", "Você praticou", cartão da Missão, "Voltar ao Mapa" (`lesson-end.tsx:24-47`; TODO em :22 diz que Folhas, Descoberta e Tesouro não aparecem). | Diverge da RF-54 da 3.2.1 (só "Voltar para casa", Missão no retorno). Em Lição comum, a pessoa não leva nada visível. |
| 8 | **Árvore** | O desenho quase não muda. Os Galhos aparecem como lista de texto ("Mente e números (praticado: Valor posicional, …)"). | O lugar que devia mostrar a evolução fala como relatório. A pessoa não **vê** o que fez. |
| 9 | **Fim do jogo** | Não existe. Os Trechos se chamam "Primeiro trecho", "Segundo trecho", "Terceiro trecho" (`content/paths/renovar-a-mente.yaml`). Só o Trecho 1 tem Guardião. Não há Formatura no app. | Sem fim, não há "onde quero chegar". |
| 10 | **Conteúdo** | Renovar a Mente tem os Dias 1, 2, 3, 4, 6, 7 e 8, **todos `draft`**. Falta o Dia 5. O Tesouro "Como ler uma promoção" também está em `draft`. Build de produção não tem nenhum Dia (`scripts/pack-mode.ts`). | Nenhuma jornada pode ir a uma pessoa de fora sem Revisores assinando. É o gargalo real. |

**Resumo.** O jogo tem as peças, mas **o lugar não existe entre o planeta e a Lição**. A pessoa anda, chega e é jogada numa aula. Ninguém lhe diz para que serve o lugar, para onde ele leva ou o que muda quando ela volta. A especificação 3.2.1 já resolve boa parte disso (RF-61, RF-54, RF-60, RF-62, RN-161). **O código ainda não alcançou a especificação.**

**Sobre o teste com a sua filha.** O sinal é valioso e vale para adultos também: ela não entendeu o propósito nem o destino. Mas, se ela tem menos de 18 anos, o produto público não é para ela (I17). O lugar dela é o teste familiar fechado, que só começa depois de **FJ-01 assinada**. Até lá, use a observação como hipótese para a fase 0 adulta, não como teste com menor. **[F]**

---

## 2. Entrada, primeira ação, destino e fim

### 2.1 Frase de entrada

Proposta (rascunho; a identidade exige assinatura `biblical_evangelical` e `jewish`, RF-01 CA5) **[V]**:

> **Aprenda coisas que ajudam na vida.**
> Contas, dinheiro, golpes, direitos e emoções, em minutos por dia.
> Você sai de Casa, pratica e volta com uma ferramenta.
> *Um projeto cristão, com raiz judaica declarada, aberto a todas as pessoas.*

São quatro linhas, como pede a RF-01. A terceira linha é a novidade: ela diz **como o jogo funciona**.

### 2.2 Primeira ação

O storyboard propõe dois botões, **Experimentar uma situação** e **Ver o Mapa**. Recomendo **um botão principal e um link**:

- **[Experimentar uma situação]**: declaração de idade → letra e áudio (pulável) → **chegada a Casa** (uma tela, 3 segundos de leitura) → vista da Região de Renovar a Mente → Dia 1. São quatro toques até o primeiro Item. RF-02 pede cerca de 2 minutos **[H]**.
- **Ver o Mapa primeiro** (link): declaração de idade → Mapa em Casa.

Isso diverge da RF-01 e da RF-02, que fixam "Começar agora" e mandam direto ao Dia 1. A menor decisão é: **trocar o texto do botão e inserir a chegada a Casa e a vista da Região entre a declaração e o Dia 1** **[F]**, escrita por n.

### 2.3 Destino

Cada Região mostra um destino escrito como capacidade na vida (RN-161: até 10 palavras, sem "ser", "vencer" ou "dominar"). Cada Trecho ganha nome de lugar e destino próprio. Proposta para Renovar a Mente, a conferir com a sequência editorial **[V]**:

| Trecho | Dias | Nome de lugar **[V]** | Destino **[V]** | Guardião |
|---|---|---|---|---|
| 1 · Olhar com atenção | 1–8 | A feira | Conferir se uma oferta vale a pena | Dia 8 · A promoção que engana → Tesouro "Como ler uma promoção" |
| 2 · Escolher como agir | 9–15 | (a definir) | (a definir com a grade dos Dias 9–15) | Nenhum hoje **[F]** |
| 3 · Cuidar na prática | 16–21 | (a definir) | (a definir; o Dia 16, de perdão, nunca tem Guardião) | Nenhum hoje |

O destino da Região inteira: **"Cuidar do dinheiro e da cabeça com calma"** **[V]**.

Atenção: o Trecho 1 não é só feira. Os Dias 3 e 6 são de emoção, e o 7 é descanso. "A feira" é o nome do lugar porque o Guardião acontece ali, não porque todo Dia seja de compra. Se isso confundir, o Trecho fica com o nome do arco ("Olhar com atenção") e a feira vira só a cena do Guardião **[F]**.

### 2.4 Fim

Há três fins, e cada um tem nome:

1. **Fim do Dia.** Volta para Casa com o que praticou (RF-54).
2. **Fim do Trecho.** Guardião e Tesouro no Caderno.
3. **Fim da Trilha: Formatura** (RF-62 da 3.2.1). "Você terminou Renovar a Mente. Estas ferramentas ficam com você." O primeiro botão, com o mesmo peso dos outros, é **"Seguir sem o app"**.

A Formatura local **não é** o indicador "formatura com ação relatada" (RF-38), que exige Conta. A divergência entre a RF-35 (3.1) e a RF-62 (3.2.1) precisa de uma linha de n **[V]**.

---

## 3. Telas a 360 px

Convenções: `[Botão]` é um alvo de pelo menos 48 px. `(Ajuda)` é a pílula branca, sempre no mesmo lugar. `‹` é voltar. Cada tela tem uma ação principal.

### T1 · A porta

```
┌────────────────────────────────────┐
│ Evolum                     (Ajuda) │
│                                    │
│   [ilustração: Casa e Árvore]      │
│                                    │
│ Aprenda coisas que                 │
│ ajudam na vida.                    │
│ Contas, dinheiro, golpes, direitos │
│ e emoções, em minutos por dia.     │
│ Você sai de Casa, pratica e volta  │
│ com uma ferramenta.                │
│ Um projeto cristão, com raiz       │
│ judaica declarada, aberto a todas  │
│ as pessoas.                        │
│                                    │
│ [   Experimentar uma situação   ]  │
│        Ver o Mapa primeiro         │
│        Já tenho conta              │
│ Grátis para sempre. Não vendemos   │
│ seus dados.                        │
└────────────────────────────────────┘
```

Toda saída passa pela declaração de idade (RF-04). "Tenho menos de 18" leva à Ajuda e nunca a uma Lição.

### T2 · Chegada a Casa (só na primeira vez)

```
┌────────────────────────────────────┐
│ Casa                       (Ajuda) │
│        [Árvore com água]           │
│                                    │
│ Esta é a sua Casa.                 │
│ Sua Árvore já tem água: você já    │
│ tem lugar aqui antes de fazer      │
│ qualquer coisa.                    │
│                                    │
│ Daqui você sai para um lugar,      │
│ pratica e volta com o que          │
│ aprendeu.                          │
│                                    │
│ [   Ir para Renovar a Mente     ]  │
│        Ver todos os lugares        │
└────────────────────────────────────┘
```

O texto evita marcar gênero ("você já tem lugar aqui", não "bem-vinda") **[V linguagem simples]**. Esta tela não grava nada além da preferência local "já viu a chegada". Volta a aparecer só quando a pessoa tocar na Árvore no Mapa.

### T3 · Mapa geral (Casa)

```
┌────────────────────────────────────┐
│ Mapa      Você está em Casa (Ajuda)│
│                                    │
│          ○ Raciocínio              │
│          resolver um problema      │
│                                    │
│   ● Renovar a Mente   [Sugerida]   │
│   cuidar do dinheiro e da cabeça   │
│                                    │
│          [ CASA · Árvore ]         │
│                                    │
│          ○ Perguntar               │
│          perguntar antes de        │
│          concluir                  │
│                                    │
│ [ Continuar: Dia 2 · Para onde vai │
│   meu dinheiro                   ] │
│  Ver como lista                    │
│ Hoje · Mapa · Minha Árvore · Eu    │
└────────────────────────────────────┘
```

Cada Região mostra **nome e capacidade**, nunca número nem estado de longe (CA11, I55). Só uma tem "Sugerida". "Continuar" chega ao Dia em dois toques. No planeta, a mesma informação aparece no cartão "Você chegou". O minimapa e as setas levam aos mesmos destinos.

### T4 · Vista da Região (nova; RF-61)

```
┌────────────────────────────────────┐
│ ‹ Casa      Renovar a Mente (Ajuda)│
│ Destino: cuidar do dinheiro e da   │
│ cabeça com calma.                  │
│ Faltam 19 paradas para o fim deste │
│ caminho.                           │
│ ────────────────────────────────── │
│ FASE 1 · A feira                   │
│ Conferir se uma oferta vale a pena │
│  ✓ 1 Contas de cabeça              │
│  ◐ 2 Para onde vai meu dinheiro    │
│     [Sugerida]                     │
│  ○ 3 Para que servem as emoções    │
│  ○ 4 Golpes de Pix e do falso      │
│      parente                       │
│  …                                 │
│  ◇ 8 Guardião · A promoção que     │
│     engana                         │
│     Ao concluir, você guarda:      │
│     Como ler uma promoção          │
│ FASE 2 · …                         │
│                                    │
│ [  Continuar: Dia 2              ] │
│  Voltar para casa                  │
└────────────────────────────────────┘
```

- O estado de cada Parada aparece em **texto e forma** (✓ feita, ◐ em andamento, ○ nova), nunca só por cor.
- Tocar numa Parada a seleciona e mostra `[Entrar]`. Todas abrem (I1, I38).
- "Faltam N" só aqui dentro (DF-1, RN-175). Publicar um Dia novo pode aumentar o número, e isso está previsto.
- No Modo calmo, a vista é a mesma, sem movimento. No planeta, "Entrar" no cartão "Você chegou" **abre esta vista**, não o Dia.

### T5 · Abertura e Microlição (já existem; ajustes de texto)

```
┌────────────────────────────────────┐
│ ‹ Renovar a Mente · Dia 8  (Ajuda) │
│ Para que serve isso na sua vida    │
│ Não pagar mais caro achando que é  │
│ promoção.                          │
│ [Guia: Pitágoras, fala com fonte]  │
│                                    │
│ [      Começar a lição          ]  │
│  Versão de 3 minutos               │
└────────────────────────────────────┘
```

A Abertura de fé, quando houver, fica num quadro simples com a referência e "Pular" ao lado do mesmo próximo passo (I52 proíbe Abertura de fé no Dia do Guardião; no Dia 8 a Abertura é `evolum`).

### T6 · Primeira escolha (o Item como cena)

```
┌────────────────────────────────────┐
│ ‹ Dia 8 · Aquecimento      (Ajuda) │
│ Qual sai mais barato por quilo?    │
│                                    │
│ ┌──────────────┐ ┌──────────────┐  │
│ │ Pacote A     │ │ Pacote B     │  │
│ │ 500 g        │ │ 1 kg         │  │
│ │ R$ 8,00      │ │ R$ 14,00     │  │
│ └──────────────┘ └──────────────┘  │
│                                    │
│ [Conferir]  Pista   Não sei        │
└────────────────────────────────────┘
 Depois de conferir:
│ Meio quilo por R$ 8 é um quilo por │
│ R$ 16. O B sai mais barato.        │
│ [Seguir]          Tentar de novo   │
```

Isso é o Item `preco_por_unidade` que já existe, com outra apresentação (cartões tocáveis em vez de lista). A pista tem três degraus e só aparece depois da primeira resposta no aquecimento. Nada indica certo ou errado com ✓ verde (J12). O resultado explica o efeito da escolha.

### T7 · Guardião

```
┌────────────────────────────────────┐
│ ‹ A promoção que engana    (Ajuda) │
│ Ao concluir, você guarda:          │
│ Como ler uma promoção              │
│ ────────────────────────────────── │
│ No mural do mercado, um folheto    │
│ grita: "Leve 3, pague 2!"…         │
│                                    │
│ [   Desmontar a armadilha       ]  │
│  Pular o Guardião                  │
└────────────────────────────────────┘
```

Esta tela já existe (`boss-player.tsx`). Não há vidas nem derrota. Concluir só com "Não sei" também guarda o Tesouro (I39, I40).

### T8 · Volta para Casa (Fim natural do Guardião e de todo Dia; RF-54 e RF-60)

```
┌────────────────────────────────────┐
│ Você voltou para Casa      (Ajuda) │
│   [Árvore: um galho novo, sem      │
│    número]                         │
│ Você praticou: comparar pela mesma │
│ medida; calcular 10%.              │
│ ────────────────────────────────── │
│ Tesouro guardado no Caderno:       │
│ Como ler uma promoção    [Abrir]   │
│ Descoberta: pela lupa, a etiqueta… │
│ ────────────────────────────────── │
│ Agora, fora da tela                │
│ Compare o preço por quilo de dois  │
│ itens antes de escolher.           │
│ Sem sair de casa: compare dois     │
│ rótulos da sua despensa.           │
│ [       Ver a missão            ]  │
│  Por hoje está bom. Até a próxima. │
└────────────────────────────────────┘
```

Esta tela não tem botão para outra Parada nem autoplay. "Ver a missão" abre a T9. "Por hoje está bom" fecha.

### T9 · Missão (responder agora ou depois)

```
┌────────────────────────────────────┐
│ ‹ Casa         Missão      (Ajuda) │
│ Compare o preço por quilo de dois  │
│ itens antes de escolher.           │
│ Sem custo: dois rótulos de casa.   │
│                                    │
│ Conte quando quiser:               │
│ [ Fiz ]  [ Tentei ]  [ Não deu ]   │
│  Contar depois                     │
└────────────────────────────────────┘
 "Não deu": "Tudo bem. A missão continua
 aqui quando quiser." [Voltar para casa]
```

As três respostas têm o mesmo peso. "Fiz" ou "Tentei" fazem nascer uma Raiz na primeira vez (RN-12). Hoje mostra a Missão em andamento até ela ser respondida.

### T10 · Arco da Trilha e Formatura (RF-62)

```
┌────────────────────────────────────┐
│ Renovar a Mente            (Ajuda) │
│ Você terminou este caminho.        │
│ Estas ferramentas ficam com você:  │
│ · Como ler uma promoção            │
│ · …                                │
│ Olhar com atenção → Escolher como  │
│ agir → Cuidar na prática           │
│                                    │
│ [ Seguir sem o app ]               │
│ [ Escolher outro caminho ]         │
│ [ Abrir o Caderno ]                │
└────────────────────────────────────┘
```

A tela não mostra selo nem porcentagem. Os três botões têm o mesmo peso. A Formatura aparece quando a última Parada da Trilha for concluída.

### Caminhos de voltar, pular, retomar e encerrar

| Ação | Onde | Para onde vai |
|---|---|---|
| Voltar | `‹` em toda tela | Uma camada acima: Dia → Região → Casa |
| Voltar para casa | Região, planeta, T8, T9 | Casa, com o viajante lá |
| Pular | Abertura de fé, Guardião, onboarding, Mochila | Mesmo próximo passo, sem perda |
| Retomar | Hoje e Região: "Continuar: {Parada}" | O Dia em andamento, na tela onde parou |
| Encerrar | T8 "Por hoje está bom", T10 "Seguir sem o app" | Fecha sem empurrar para outra Parada |
| Ajuda | Pílula, em todas as telas | A tela de ajuda, offline, sem esperar animação |

---

## 4. Os dois mapas e o planeta

### 4.1 Regras comuns

As duas vistas e o planeta leem a **mesma projeção** (`projectMap` e `projectTree`). Não guardam estado próprio além da posição do viajante em memória (RN-158). Caminhar, tocar no minimapa, tocar na lista e tocar em "Continuar" levam aos **mesmos destinos**.

### 4.2 Mapa geral: Casa e lugares

- Casa no centro, com Árvore e Jardim. O Jardim fica fora do percurso.
- Cada Região publicada para a faixa do Perfil aparece com **nome e capacidade**. De longe, tem só dois estados: normal e "Sugerida" (CA11, I55).
- A Região **não acende** de longe com o progresso. A ideia do "bairro que se acende" fere a I55 se aparecer na vista geral. Ela cabe **dentro** da vista da Região, como mudança da cena do Trecho **[F]**, depois de passar pelo conselho.
- "Continuar: {Parada}" e "Ver como lista" sempre à vista.

### 4.3 Mapa da Região: o lugar

- Topo: destino da Região e "faltam N paradas".
- Fases (Trechos) com nome de lugar e destino próprio.
- Paradas em caminho, cada uma com estado em texto e forma.
- Guardião com o Tesouro anunciado.
- **Uma ação que só faz sentido naquele lugar** **[H]**. Na feira, a etiqueta de prateleira: tocar mostra o preço do pacote e o preço do quilo, lado a lado. É a Descoberta do Dia 8 ("a lupa no folheto") desenhada como objeto da cena. Não grava nada e repete igual para todos (I3, I40).
- Dentro da Região, as Paradas feitas aparecem acesas no caminho. Isso já é permitido (RN-114: `done`).

### 4.4 Planeta

- É uma camada sobre o Mapa geral. Chegar a uma Região mostra o cartão "Você chegou · {nome} · {capacidade}" com **[Entrar]**, que **abre a vista da Região**.
- "Voltar para casa" volta ao centro. "Ver como lista" fica sempre visível.
- **Minimapa:** já existe no código, mas **não está na especificação**. A menor decisão é registrá-lo como atalho equivalente aos marcos, sem estado e sem número, oculto no Mapa plano **[F]**.
- Com Modo calmo, "reduzir movimento" ou "Mapa simples", aparece o Mapa plano. Ele tem as mesmas informações e zero `requestAnimationFrame` (I28).
- Medir em Android de entrada antes de levar a alguém de fora: INP até 200 ms e JS do planeta até 15 KB (RN-164) **[V]**.

### 4.5 Como o mundo cresce

Uma Trilha publicada com bloco `world:` (RN-165) ganha:

1. uma Região na faixa certa, com nome e capacidade;
2. Trechos com nome de lugar e destino;
3. a ação de lugar, montada com componentes existentes;
4. um marco no planeta (cenário fixo; RN-170 proíbe o cenário de crescer com o progresso).

O mundo comunica avanço **só dentro da Região**: Paradas acesas, Guardião vencido, Tesouro guardado. Nada depende de data, ausência, sorte ou acerto.

---

## 5. Primeira fatia

### 5.1 O que é

Uma jornada inteira em miniatura, **só adulta**:

**Porta → Casa → seta "Caminho sugerido" → rua de Renovar a Mente (praça) → Escola da Feira (Dia 1 ou 2, Levítico como Abertura pulável) → porta do Guardião (Dia 8, sem fé) → Tesouro no Caderno → Missão → volta a Casa.** (Desenho da rua na seção 7.2.)

Os Dias 1 e 2 entram como Paradas comuns antes do Guardião. Os Dias 3, 4 e 6 aparecem na vista da Região como "Em breve" até terem Revisor. Assim a fatia testa a jornada **sem** depender do psicólogo (Dias 3 e 6). O Dia 4, de golpe, depende de Revisor `finance` **[V]**.

### 5.2 Arquivos e componentes candidatos

| Mudança | Arquivos | Custo | Precisa de decisão? |
|---|---|---|---|
| Vista da Região (RF-61): destino, fases, Paradas com estado, Guardião, "faltam N", "Continuar", "Voltar para casa" | novo `lib/screens/region/region-view.tsx`; reaproveitar `map/map-drawing.tsx` e `map/map-list.tsx`; estado local em `/learn`, sem rota nova (a Trilha nunca vai na URL) | Médio | Não (está na 3.2.1) |
| "Entrar" no planeta abre a Região | `lib/map/learn-map.tsx:104-109` (`enterRegion`), `planet/planet-layer.tsx:432-435` | Baixo | Não |
| "Sua jornada" mostra a Região em que o viajante está | `world/world.tsx:47-58`, `learn-map.tsx` | Baixo | Não |
| Destino e Trechos no conteúdo | `content/paths/renovar-a-mente.yaml` (bloco `world:` com `destination`; `title` de lugar em cada `segment`) | Baixo | Texto **[V]** |
| Volta para Casa (RF-54, RF-60): Folhas, Descoberta, Tesouro, Missão, um botão | `day/lesson-end.tsx`, `boss/boss-player.tsx:430-478`, `day/day-screen.tsx:170-175` | Médio | Não |
| Missão no retorno | `day/mission-view.tsx` | Baixo | Não |
| Porta e chegada a Casa | `lib/copy/entry.ts`, `start/start-button.tsx`, nova `start/arrival-home.tsx` | Baixo | **[F]** (RF-01, RF-02) |
| Item de comparação em cartões | `lesson/item-view.tsx` (apresentação de `choice` com dois cartões) | Baixo | Não |
| Ação de lugar da feira (etiqueta) | novo componente em `lib/screens/region/` | Médio | **[H]**, conselho c e arte |
| Árvore: desenho que muda com os fatos, texto curto | `tree/tree-text.ts`, desenho da Árvore | Médio | Não |
| Formatura (RF-62) | nova `lib/screens/graduation/` | Médio | Reconciliar RF-35 e RF-62 **[V]** |

O que **não** entra na fatia: Encontros novos, roupa do viajante, planeta maior, Mochila completa e Regiões novas.

### 5.3 Conteúdo que dá para reaproveitar

- Dia 8 inteiro: aquecimento (`preco_por_unidade`, `porcentagem_ancora`), moldura "A promoção que engana", pistas em três degraus, Descoberta "lupa no folheto" e falas de Pitágoras com fonte.
- Tesouro "Como ler uma promoção" (três frases) e Missão `d08.preco_quilo`.
- Dias 1 e 2 de Renovar a Mente.
- O Dia 6 de Raciocínio "Caminhando", "Conferir a feira", serve de molde para a porta de Raciocínio do teste familiar (depois de FJ-01).

### 5.4 Dependências de revisão

| Peça | Domínio do Revisor | Situação |
|---|---|---|
| Dias 1, 2, 8 e Tesouro | `math_education`, `finance`, `plain_language` | Tudo `draft`; Revisores ainda não nomeados (F-10) |
| Texto de identidade da porta | `biblical_evangelical`, `jewish` | `draft` |
| Destinos e nomes dos Trechos | `plain_language` | A escrever |
| Dia 4 (golpe) | `finance` (e `mental_health`?) **[V]** | `draft` |
| Dias 3 e 6 (emoção) | `mental_health` | `draft`; ficam "Em breve" na fatia |

Sem esses Revisores, a fatia roda no preview, mas **não vai a ninguém de fora**.

### 5.5 Hipóteses para a fase 0 **[H]**

Observação em papel, sem tempo de tela, sem fé e sem tamanho da Árvore (I46, I49).

1. **Primeiro minuto.** Depois da porta e da chegada a Casa, a pessoa diz com as próprias palavras para que serve e toca no primeiro passo sem ajuda. *Mata a ideia se:* metade ou mais precisa de instrução do Facilitador.
2. **Orientação.** Na vista da Região, a pessoa aponta o destino e a próxima Parada, e consegue voltar para Casa. Compara Mapa plano e planeta em Android de entrada. *Mata o planeta se:* alguém não acha a Região em 10 s, ou relata tontura (P-g5).
3. **Transferência.** No Guardião, a pessoa resolve o caso diferente e explica a escolha. Anotar se usou pista. *Revisar o Dia 8 se:* a maioria acerta o aquecimento e não explica o Guardião.
4. **Volta da Missão.** Quando surgiu ocasião, a pessoa fez ou tentou e voltou para contar. *Revisar a Missão se:* ninguém lembra dela na semana seguinte.
5. **Sóbria × jogo.** Na versão "jogo", a pessoa acha o destino e volta para Casa pelo menos tão bem quanto na "jornada sóbria". *Pare de expandir o mapa se:* o jogo orienta pior. Nesse caso, corrija a entrada primeiro.

---

## 6. Ordem de construção e divergências

### 6.1 Ordem

1. **Alinhar o código à 3.2.1** (sem decisão nova): vista da Região, "Entrar" abre a Região, volta para Casa no Fim natural, Missão no retorno, "Sua jornada" coerente. *É o que mais resolve o "não entendi para que serve".*
2. **Escrever destinos e Trechos** e **conseguir as assinaturas** da fatia (pessoas, não código).
3. **Porta e chegada a Casa**, depois da decisão D1.
4. **Árvore que se vê crescer** (desenho, não lista).
5. **Ação de lugar** na Região da feira **[H]**.
6. **Evolução do viajante** **[H]**: na vista da Região, depois do Guardião, o viajante segura a ferramenta do Tesouro (a lupa). Na Lição seguinte, a primeira pista vem como "Use a sua lupa" em vez da fala do Guia. Só depois da fase 0 se fala de aparência (DF-6).
7. **Dupla**, primeiro em papel, no Círculo: um caso da feira com dois papéis (uma pessoa lê os preços, a outra confere os pesos) e troca no segundo caso, com versão solo igual. Nada de código antes de ver funcionar. Modo online exige decisão explícita diante do §11, itens 11 e 24 **[F]**.
8. **Indicadores** da seção 5.5, no pré-registro de J14.
9. **Planeta maior, mais Encontros e Regiões novas**, só depois de P9.

### 6.2 Divergências com a especificação e a menor decisão

| # | Divergência | Menor decisão |
|---|---|---|
| D1 | A porta com "Experimentar uma situação" e a chegada a Casa divergem da RF-01 ("Começar agora") e da RF-02 (direto ao Dia 1) | **[F]** Trocar o texto do botão e inserir duas telas antes do Dia 1. n escreve; o confere o alvo de 2 minutos |
| D2 | O storyboard trata a Feira como Região; a especificação diz que Região = Trilha | **[F]** A Feira é o lugar da Fase 1 de Renovar a Mente, não uma Região |
| D3 | O storyboard tem uma "Parada de exemplo" que não é Dia | Não criar Parada sem Dia. A primeira escolha é o aquecimento do Dia 8 (ou um Item do Dia 1) |
| D4 | O minimapa existe no código e não na especificação | **[F]** Registrar como atalho sem estado, ou retirar |
| D5 | Encontros na fase 0: o (BM-5) proíbe, m permite na versão "jogo" | **[F]** Recomendo **fora** da fatia, para testar a jornada sem ruído |
| D6 | "Bairro que se acende" × I55 (sem brilho de progresso visto de longe) e RN-170 (cenário fixo) | **[F]** Só dentro da vista da Região. Nada muda na vista geral nem no planeta |
| D7 | Formatura: RF-35 (3.1, Dia 21, servidor, Conta) × RF-62 (3.2.1, por Trilha, local) | n reconcilia: RF-62 é a tela; RF-35 continua sendo o indicador com Conta, pausado até P9 |
| D8 | "Você resolveu um caso diferente sem pista" depende de registrar o uso de pista | **[V]** o confere se a frase fere I3 ou I40. Proposta: frase só descritiva, nunca acompanhada de recompensa |
| D9 | Trechos 2 e 3 sem Guardião e sem nomes | **[F]** Nomes de lugar agora; Guardião do Trecho 2 depois da grade dos Dias 9 a 15 |
| D10 | DF-1 a DF-8 ditas em conversa e não assinadas (E-68) | **[F]** Assinar DF-1 (destino e "faltam N") antes de construir a vista da Região |
| D11 | Teste com a filha × I17 e FJ-01 | **[F]** Menor só no teste familiar, depois de FJ-01 assinada |

### 6.3 Quem do conselho revisa o quê

- **c (UX/UI):** T1 a T10, alvos de 48 px, texto sem marca de gênero.
- **Arte e movimento:** ação de lugar, Árvore, planeta no Modo calmo.
- **m (guru):** D1, D2 e D6, contra a intenção original.
- **g (filósofo da aplicabilidade):** hipóteses e critérios de parada da seção 5.5.
- **d2 e t:** texto da porta e qualquer Abertura de fé.
- **n e o:** D1, D4, D7 e D8 na especificação e nos testes.

---

## 7. Revisão de 12/12: rua das escolas e casas dos sábios

Resposta à versão nova do pedido (`07-2026-12-12-evolum-prompt-claude.md`) e do storyboard, que trouxeram a praça com setas, as Casas dos sábios e o espaço da Cabalá.

### 7.1 Decisões do fundador (12/12/2026, ditas em conversa; a assinar)

| # | Decisão | Consequência |
|---|---|---|
| R-1 | **A placa da porta diz a capacidade, não a fonte.** | "Escola da Feira · Comparar pela mesma medida". A fonte (Torá, Talmud, Evangelho) fica dentro, como Abertura ou bloco pulável (I44, F-05). |
| R-2 | **As casas de Escuta, Cuidado e Quem Vem Depois entram agora.** | Ver 7.3: entram como Dias em rascunho de Renovar a Mente, não como Regiões novas. **[F] confirmar.** |
| R-3 | **Choni fica como fonte da Casa de Quem Vem Depois.** | Só entra depois de duas leituras: o Revisor judeu (Veto `jewish`, com t e d1) aceita o recorte, e o psicólogo (r) aprova o tratamento do final (ver 7.4). Até lá, `draft`. |

### 7.2 A tela da Região vira uma rua com portas

Substitui o desenho em lista da T4. As regras da T4 continuam: estado em texto e forma, "faltam N" só aqui, "Continuar" e "Voltar para casa".

```
┌────────────────────────────────────┐
│ ‹ Casa      Renovar a Mente (Ajuda)│
│ Destino: cuidar do dinheiro e da   │
│ cabeça com calma.                  │
│ Faltam 19 paradas para o fim deste │
│ caminho.                           │
│ ────────────────────────────────── │
│ PRAÇA · Você está aqui             │
│ ↓ Caminho sugerido                 │
│ ┌────────────────────────────────┐ │
│ │ ◐ Escola da Feira              │ │
│ │ Comparar pela mesma medida     │ │
│ │ [Entrar]                       │ │
│ └────────────────────────────────┘ │
│ ↓ Depois, experimente na feira     │
│ ┌────────────────────────────────┐ │
│ │ ◇ Guardião · A promoção que    │ │
│ │ engana. Você guarda: Como ler  │ │
│ │ uma promoção        [Entrar]   │ │
│ └────────────────────────────────┘ │
│ Outras portas desta rua            │
│ ✓ Contas de cabeça                 │
│ ○ Para onde vai meu dinheiro       │
│ ○ Golpes de Pix · Em breve         │
│                                    │
│ [  Continuar: Escola da Feira    ] │
│  Voltar para casa                  │
└────────────────────────────────────┘
```

- Cada porta é um Dia da Trilha. Porta sem Dia não existe.
- A seta é a marca "Sugerida" (uma só, RN-114). No Modo calmo, a seta é estática e o texto "Caminho sugerido" basta.
- Todas as portas abrem, em qualquer ordem (I1, I38). De cada interior, "Voltar à praça".
- A placa mostra a capacidade. Nenhuma placa leva nome de livro sagrado, retrato ou fala de sábio (R-1, DF-2, I54).
- Levítico 19:35-36 entra como Abertura pulável num Dia antes do Guardião (Dia 1 ou 2), nunca no Dia 8 (I52).

### 7.3 Onde entram as três casas novas (R-2)

Conviver (8 a 17) e Perguntar (10 a 17) são Trilhas de menor. Pôr as casas lá deixaria o adulto sem elas e esbarraria em FJ-01. A forma de ter as casas **agora**, para adulto e sem mudar a RN-110, é escrevê-las como **Dias em rascunho dos Trechos 2 e 3 de Renovar a Mente**, que ainda não têm grade. O Trecho 3 já se chama "Cuidar na prática".

| Casa (placa = capacidade) | Trecho proposto | Fonte, dentro, pulável | Revisores | Cuidado |
|---|---|---|---|---|
| Casa da Escuta · Perguntar antes de concluir | 2 · Escolher como agir | Ben Zoma, Pirkei Avot 4:1 | `jewish`, `plain_language`; q (comunicação) | Sábio sem retrato nem fala (t, DF-2) |
| Casa do Cuidado · Oferecer ajuda e ouvir a resposta | 3 · Cuidar na prática | O bom samaritano, Lc 10:25-37 | `biblical_evangelical`, `plain_language` | Missão com variante solo e sem contato obrigatório (RN-36, I21) |
| Casa de Quem Vem Depois · Deixar pronto para quem chega | 3 · Cuidar na prática | Choni e a alfarrobeira, Taanit 23a (R-3: mantido, sujeito às duas leituras) | `jewish` (Veto), r | Ver 7.4 |

- Uma unidade de fé por Dia (I50). Sem fé em Dia de emoção, relação ou Guardião (I52).
- A grade dos Dias 9 a 21 é de n, com a, p e q. Essas três casas reservam lugar nela, não a substituem.
- Ficam `draft` até a assinatura. Na fatia da fase 0, aparecem como "Em breve" ou não aparecem (D5).

### 7.4 Choni

Choni HaMe'aguel ("Choni, o que traça círculos") foi um sábio judeu do século I a.C. A Mishná (Taanit 3:8) conta que, numa seca, ele traçou um círculo no chão e disse a Deus que não sairia dali até chover.

A história da alfarrobeira está no Talmud (Taanit 23a). Choni vê um velho plantando uma alfarrobeira, árvore que leva 70 anos para dar fruto, e pergunta por que planta o que não vai comer. O velho responde: encontrou alfarrobeiras plantadas pelos pais e planta para os filhos. Choni dorme 70 anos. Ao acordar, vê o neto do velho colhendo os frutos.

O fim da história é o risco. Ninguém o reconhece, nem na casa de estudo. Choni, sozinho, pede para morrer, e o Talmud registra o ditado "ou companhia, ou morte". Para um público com gente em sofrimento, esse final exige a leitura do psicólogo (r). Usar só a primeira metade é um recorte que o Revisor judeu precisa aceitar (Veto `jewish`, I14).

### 7.5 Fica de fora por agora

- **Cabalá:** coerente com DF-3, mas bloqueada até F-10 (Revisor judeu nomeado) e a mudança no item 6 da constituição e na I6. Não entra na fatia nem na fase 0.
- **Bloco de fé na volta para Casa** (Pirkei Avot 4:1 no storyboard): sai. A volta tem um botão (RF-54), e o Dia já teve sua unidade de fé (I50).

---

## 8. O que levar desta conversa

- **Norte:** "Você sai de Casa com uma pergunta, pratica uma decisão, experimenta na vida e volta com uma ferramenta que é sua."
- **Causa principal do "não entendi":** falta a vista da Região. O planeta joga a pessoa direto numa Lição.
- **Primeira entrega:** alinhar o código à 3.2.1 e montar a jornada miniatura da feira até o Tesouro, a Missão e a volta para Casa.
- **Gargalo:** Revisores assinando os Dias 1, 2, 8 e o Tesouro.
