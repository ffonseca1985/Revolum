---
name: evolum-arte-e-movimento
description: "Guia de arte e movimento do Evolum: interface futurista e animada com cara de jogo (vetor, luz, camadas em profundidade, parallax, transições, partículas, brilho), sem pixel art, feita só com CSS, SVG, Canvas 2D e Web Animations API nativos. Use antes de desenhar, animar ou revisar qualquer tela, mapa, guia (personagem), Guardião, tesouro ou transição do app, e para revisar PR que toque visual ou movimento. Gatilhos: 'animação', 'animar', 'sprite', 'parallax', 'transição', 'efeito', 'mapa', 'personagem', 'guia', 'Guardião', 'tesouro', 'cara de jogo', 'futurista', 'Modo calmo', 'reduzir movimento'."
---

# Arte e movimento do Evolum

## Para que serve

O Evolum também é entretenimento (decisão do fundador de 06/12/2026): a pessoa deve querer abrir pelo prazer de jogar. A tela se mexe, tem vida e encanto de jogo, para adultos e crianças. Esta skill diz **como** fazer isso sem quebrar o que é inviolável: leveza em celular de entrada, acessibilidade e nenhum anzol de vício.

Regra-mãe: **movimento de vida, nunca de recompensa.** O que se mexe é o mundo (vento, luz, respiração do guia, cenário). O acerto não explode, não treme, não sorteia nada.

## Estado da direção de arte

- O estilo visual ainda é decisão do fundador [F]. As propostas estão em `projects/propostas/` (A futurista, B feita à mão, C terra de luz, D pixel vivo). Quando ele escolher, registre a escolha, a paleta e as fontes na seção "Direção escolhida" abaixo e no ADR `docs/adr/arte-e-movimento.md`.
- **O fundador recusou pixel art (06/12/2026):** "não é Minecraft". Quer futurista com animação: vetor, luz, camadas em profundidade, movimento fluido. A direção em evolução é a A (Futuro de papel e luz), versão animada em `projects/propostas/05-2026-12-06-visual-a2-futurista-animada.html`. Não proponha pixel, 8/16-bit, voxel nem blocos.
- As regras desta skill valem para **qualquer** estilo.

### Direção escolhida

**A2, "Futuro de papel e luz, animada"** (`projects/propostas/05-2026-12-06-visual-a2-futurista-animada.html`). O fundador respondeu "ok" em 06/12/2026 à pergunta "se você disser 'pode ser a A2', começo já", e pediu um time de agentes para implementar. Assinatura formal de FJ-20 pendente.
- Paleta: tinta `#14203a`, texto suave `#4a5570`, papel `#f6f8fc`, cartão `#ffffff`, névoa `#e6edfa`, linha `#d5def0`, noite `#101a33`, neon `#6fe3ff`, sol `#ffb547` (acerto, luz acesa), sol suave `#fff1d6`, ajuda `#b42318`, foco `#3b5bdb`. Cores de Trilha: Mente `#1f5f3f`/`#86d1a8`, Raciocínio `#2f45a3`/`#9fb2ff`, Perguntar `#6b3e91`/`#d2aef0`.
- Fonte: Lexend na proposta; no app, só se for servida do próprio domínio (nada de Google Fonts: privacidade e peso). Até lá, pilha do sistema arredondada.
- Identidade "Seiva e Luz" (19/12/2026, pedido do fundador): `apps/web/app/identity.css` manda sobre a paleta e as fontes acima. Duas vozes: Fraunces (SOFT 100) para o Mestre, a história e os títulos; Atkinson Hyperlegible Next para a interface, os rótulos e as respostas. Canto de folha (`--ev-folha`) em botões, respostas, placas e cartões. Cores: noite `#1a1a3d`, seiva `#0b7a6e` (o que se aperta), luz `#ffcc4d` (o que acende e fica aceso), você `#3b5bdb`, pergaminho `#fffaf1`. Fontes servidas do próprio domínio (`apps/web/public/fonts`, OFL 1.1).
- Linguagem: camadas de papel recortado em profundidade, céu noturno com estrelas, linhas de luz da Árvore às regiões, brilho de holograma no cartão, pulso de luz no acerto (sem confete, moeda ou número).

## Inegociáveis (bloqueiam PR)

1. **Sem bibliotecas de animação ou de jogo.** Proibidas: Motion (`motion`, `framer-motion`), GSAP, Phaser, Pixi, Three, Lottie, Rive, anime.js e afins. Use CSS (transitions, keyframes, `steps()`), SVG, Canvas 2D, Web Animations API. Não use a View Transitions API: ela congela a página durante a troca, inclusive "Preciso de ajuda agora" (IJ-11). Se algo parecer exigir biblioteca, abra ADR antes.
2. **Nada pisca mais de 3 vezes por segundo** (WCAG 2.3.1). Nada de flash de tela inteira, nem alternância rápida de vermelho saturado.
   As telas de ajuda, crise e "Sair agora" não têm animação nenhuma.
3. **Modo calmo e `prefers-reduced-motion` param tudo** sem perder função nem informação: o estado final aparece direto. O Modo calmo (I28) vem de `prefs.calm_mode` do Perfil; o sistema operacional vem da media query. Os dois têm o mesmo efeito.
4. **"Preciso de ajuda agora" nunca se mexe**, nunca fica atrás de animação, nunca espera transição terminar (I10). As telas de ajuda, crise e "Sair agora" não têm animação nenhuma.
5. **Texto sempre legível:** texto de leitura fica sobre cartão sólido, nunca direto sobre fundo animado. Contraste AA (4,5:1 para texto, 3:1 para ícone e componente). Fonte de título pode ser geométrica; texto corrido sempre em fonte muito legível.
6. **Sem padrões de vício** (c §10.2, I3, I46): sem streak, contador de dias, vidas, cronômetro (I27), ranking, sorteio, baú com suspense, roleta, "volte amanhã", guia triste ou cobrando, confete explosivo, tela tremendo no acerto, autoplay infinito. Nenhum número de XP nem a palavra "XP" na tela (XP congelado, decisão de 06/12/2026).
7. **A Árvore e o mapa nunca regridem** (I5, I38): nada apaga, murcha, escurece ou some por inatividade. **Parada feita** acende e fica acesa. O estado vem sempre da projeção pura dos fatos locais (RN-114); **nada do Mapa é gravado**. A animação de acender roda só na transição vista na sessão, em memória; ao voltar, o estado final aparece direto.
8. **Sefirot só na Árvore, como estrutura fixa** (F-03a, 13/12/2026, emenda I6 e RN-85): as dez luzes nos três pilares, inteiras desde o primeiro dia e iguais para todos; nunca acendem com progresso, nunca pontuam, nunca viram mapa de jogo. Fé nunca vira fase de jogo: o Jardim é cantinho de descanso, sem chefe, tesouro, contagem ou objetivo.
9. **Nada copiado** de jogo, personagem, sprite, cenário, música ou paleta existente (Castle of Illusion, World of Illusion, Disney, Nintendo etc.). Inspiração de sensação, desenho 100% original.
10. **Guias** (Pitágoras, Sócrates e os próximos): sem caricatura, nunca tristes, nunca cobram, nunca dizem "senti sua falta", nunca pedem segredo. Fala imaginada sempre marcada como tal. Nunca aparecem na tela de ajuda.

## Orçamento (celular de entrada)

- Anime só `transform` e `opacity`, ou desenhe em Canvas. Nunca anime `width`, `height`, `top`, `left`, `box-shadow`, `filter` em loop.
- Filtros SVG pesados (`feTurbulence`, `feDisplacementMap`, `blur`) só "assados" em imagem estática, nunca ao vivo em loop.
- No máximo um laço `requestAnimationFrame` por tela, que **pausa** em `visibilitychange` (aba escondida) e quando a tela sai de vista (`IntersectionObserver`).
- Partículas: no máximo 12 por tela. Parallax: no máximo 3 camadas.
- Peso: manda o RNF-01 da Revisão 3 (≤ 150 KB de arte por Trilha, ≤ 12 KB por pose de guia, ≤ 15 KB de JS da Moldura), verificado no CI (J4). O ADR `arte-e-movimento.md` fixa um conjunto só de números. Arte em SVG vetorial, com uma exceção (F-21, 13/12/2026): uma pintura por Região em WebP, até cerca de 250 KB (800 px para celular, até cerca de 100 KB), sempre sob uma camada viva em vetor e com a lista acessível embaixo. Nada de PNG.
- `stroke-dashoffset` (linha de luz correndo) só em animação de uma vez, nunca em laço, um caminho por vez, medido em aparelho real; em laço contínuo, use máscara com `transform`. Decisão final no ADR.
- Teste num Android de entrada antes de dar a arte como pronta.

## Receitas

### Guia vivo (respirar, piscar, olhar)

Guia em SVG vetorial, com grupos separados (corpo, cabeça, olhos). Respiração: `transform: scale()` de 1 a 1,02 no corpo, 4 s, `ease-in-out`. Piscar: `scaleY` dos olhos a cada 4 a 7 s, em ordem fixa. Sem sprite de pixel.

### Parallax lento do cenário

Camadas com `transform: translate3d()` animadas por keyframes longos (20 a 60 s) ou ligadas ao arrasto do mapa. Camada de fundo mais lenta, de frente mais rápida.

### Região acendendo (e ficando acesa)

Quando uma Parada é feita nesta sessão, a luz corre uma vez pelo caminho da Árvore até ela (`stroke-dashoffset` de uma vez só, ou máscara com `transform`) e a região ganha brilho de dentro para fora (gradiente radial com `opacity`), em ordem fixa, nunca aleatória. Nada é gravado: ao reabrir, a projeção já diz que está acesa e ela aparece acesa, sem animar.

### Transição de tela com profundidade

A tela nova entra com `translateZ`/`scale` e `opacity` (como aproximar a câmera de uma camada do mapa) por 250 a 400 ms. Nunca atrasa a ação: o conteúdo novo já está pronto e responde ao toque.

### Luz e brilho

Brilho com gradiente estático; a pulsação, se houver, é lenta (2 s ou mais por ciclo) e suave.

### Desligar tudo (Modo calmo e reduzir movimento)

```css
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
html[data-calm="true"] *, html[data-calm="true"] *::before, html[data-calm="true"] *::after { animation: none !important; transition: none !important; }
```

O atributo `data-calm="true"` fica no `<html>` e só existe quando o Modo calmo está ligado. No JS, cheque `matchMedia("(prefers-reduced-motion: reduce)")` e `prefs.calm_mode` antes de iniciar qualquer laço de Canvas; com qualquer um ligado, desenhe o estado final e não chame `requestAnimationFrame`. O teste de Modo calmo verifica `getAnimations().length === 0` **e** zero chamadas a `requestAnimationFrame`.

## Onde fica no código

- Componentes de movimento reutilizáveis em `packages/ui` (por exemplo `Parallax`, `LightPath`, `GlowReveal`, `ScreenTransition`, `Guide`), cada um respeitando o Modo calmo por padrão.
- Arte (guias, cenários) em `content/art/**`, com hash no manifesto v2 (`art`), licença em `content/art/LICENSES.md` e verificação de tamanho no `content:build` (Revisão 3, J4).
- Telas do Mapa em `apps/web/lib/screens/map/**` (estado de tela; o mapa é projeção pura do progresso local, sem estado "bloqueado").

## Revisão (checklist de PR visual)

- [ ] Nenhuma biblioteca proibida no `package.json` nem no lockfile.
- [ ] Nada acima de 3 flashes por segundo.
- [ ] Modo calmo e `prefers-reduced-motion` testados: tudo parado, nada perdido, zero `requestAnimationFrame` (teste E2E com `reducedMotion: "reduce"` no Playwright).
- [ ] Telas de ajuda, crise e "Sair agora" sem nenhuma animação ativa.
- [ ] Nada do Mapa gravado; estado vindo da projeção.
- [ ] "Preciso de ajuda agora" parado e visível em toda tela.
- [ ] Texto sobre cartão sólido, contraste AA medido; axe sem violações.
- [ ] Nenhum padrão de vício (item 6) e nenhum "XP" na tela.
- [ ] Nada regride; região acesa continua acesa.
- [ ] Sem desenho de Sefirot; Jardim sem objetivo.
- [ ] Arte original, sem cópia.
- [ ] Laço de animação pausa com a aba escondida; peso dentro do orçamento.

## Fontes do projeto

- Decisões da rodada: `projects/conselho/rodadas/2026-12-06-jogo-trilhas-criancas/00-pergunta-e-decisoes.md`; regras de estilo em `m-guru-verificacao.md`; direção de arte em `c-ux-ui.md`; orçamento e libs proibidas em `b-arquitetura.md`; jogo para crianças em `r-psicologo.md`.
- Propostas visuais: `projects/propostas/`.
- Invariantes: `AGENTS.md` (I3, I5, I6, I10, I27, I28) e `projects/conselho/n-especificacao-implementacao.md` §2.2.
- Para decidir o desenho de uma tela, combine com `evolum-ux-ui`; se tocar criança, emoção ou crise, com `evolum-psicologo`.
