# Arte e movimento

## Contexto

A direção visual A2, “Futuro de papel e luz, animada”, está registrada como escolha provisória na especificação. A confirmação formal de FJ-20 segue pendente.

## Decisão

- O Mapa identifica cada Região por símbolo, nome e cor. O catálogo de símbolos fica em `packages/content/src/domain/path-look.ts`. O Mapa usa o mesmo conjunto para os desenhos em SVG.
- O tema claro A2 usa a cor de cada Trilha para o nome da Região sobre papel e desenha o símbolo em branco sobre essa cor na ilha. No fundo noturno, a luz da Região usa um tom mais claro. A identidade "Seiva e Luz" (19/12/2026) fica em `apps/web/app/identity.css`: duas vozes (Fraunces com eixo SOFT para o Mestre, a história e os títulos; Atkinson Hyperlegible Next para a interface e as respostas), o canto de folha em botões, respostas, placas e cartões, e a paleta noite `#1a1a3d`, seiva `#0b7a6e`, luz `#ffcc4d`, você `#3b5bdb`. As fontes são servidas do próprio domínio, em `apps/web/public/fonts`, sob a OFL 1.1.
- Os retratos dos Guias são SVGs originais em `content/art/guides/`. A compilação inclui no manifesto apenas os arquivos de arte referenciados pelos Guias do artefato. O manifesto aponta para o hash do arquivo. O app baixa a arte sem credenciais e a guarda para uso offline. A inicial identifica o Guia quando o retrato está indisponível.

## Regras e invariantes

- RN-138. O `content:check` exige contraste de pelo menos 4,5:1 da cor da Trilha sobre as superfícies claras e do branco sobre a cor da Trilha. A cor também serve para texto, por isso a mesma verificação cobre o mínimo de 3:1 para componentes. Matiz HSL de 0° a 40°, inclusive, com saturação acima de 40% fica reservado para ajuda.
- RNF-18. O movimento usa CSS, SVG e Web Animations API. Modo calmo e a preferência do sistema por movimento reduzido desligam as animações. O botão de ajuda fica fora da área de transição.
- RNF-01. O limite de arte é de 150 KB gzip por Trilha e 12 KB gzip por pose. O JavaScript da Moldura tem limite de 15 KB gzip. A licença fica em `content/art/LICENSES.md` e o orçamento de bundle está detalhado no [ADR da stack](stack.md).

## Exceção: a rua em 3D (23/12/2026)

O fundador pediu em 23/12/2026: "quero estar andando em uma rua, em terceira pessoa, poder ver o mapa de forma alta e de forma detalhada a rua, o pasto, como se fosse uma rua real mesmo".

- A rua do bairro, em `/rua`, usa three.js (WebGL), na versão 0.187.0 fixa. É uma exceção explícita à regra "sem motores de jogo nem bibliotecas de animação" (RNF-18 e §11, item 23), só para essa tela.
- Isolamento: só `apps/web/lib/screens/street/**` usa three, por uma única porta (`gl.ts`). A página carrega a cena com `next/dynamic` e `ssr: false`. Nenhuma outra página leva three no bundle.
- Sem WebGL, a tela mostra um aviso em português e o botão "Voltar ao mapa".
- Modo calmo e movimento reduzido (I28): nenhum `requestAnimationFrame`. Cada toque de tecla ou empurrão no controle anda um passo e desenha um quadro parado. A vista do alto troca de uma vez. Ninguém anda sozinho.
- "Ajuda" fica no cabeçalho, acima da cena. A cena é montada depois da primeira pintura e os shaders compilam de forma assíncrona (I10).
- Os dados da rua são os do Mapa (`readMap`, `readTree`): nada é gravado (I38). "Entrar" abre a vista da Região como no Mapa (RF-61), e Casa abre a Árvore.
- O fundador aprovou a exceção em 24/12/2026 ("pode fazer"). As guardas continuam proibindo `three` em todo o repositório, com uma única saída: o arquivo `apps/web/lib/screens/street/gl.ts` pode importá-lo, e só `apps/web/package.json` pode declará-lo (constantes `STREET_3D_*` em `packages/eslint-config/restrictions.js`, usadas pelo ESLint, pelo dependency-cruiser e pelo teste de arquitetura). Os outros motores e bibliotecas de animação continuam proibidos inclusive nesse arquivo.
- Rua redonda (fundador, 24/12/2026: "a rua seria um zoom in"): a rua é um planeta pequeno com o mesmo desenho do planeta do Mapa (Casa, as Regiões e as ruas nas mesmas latitudes e longitudes). Um zoom contínuo vai da câmera atrás do caminhante até o planeta inteiro.
- Um ambiente só (fundador, 24/12/2026: "tem que ser um ambiente só"): o Mapa em `/learn` é esse mundo 3D, de longe o planeta e de perto a rua; `/rua` leva a `/learn`. O planeta 2D (`planet-layer.tsx`) fica só como reserva, quando o aparelho não desenha WebGL; com Modo calmo ou movimento reduzido continua o Mapa plano.
- O lugar do caminhante fica só no `sessionStorage` da aba enquanto a pessoa visita um Dia, a Árvore ou uma Região (`lib/screens/planet/zoom-link.ts`): nada vai ao servidor e nada fica depois de fechar a aba.
- Zoom cósmico (fundador, 24/12/2026: "Sim e implementa"; proposta 22): o mesmo zoom continua para fora do planeta, em níveis Rua · Planeta (com a Lua da pessoa) · Família (a família que a pessoa formou, com a família de origem ao lado) · Grupos · Povos. Os dados ficam em `lib/screens/street/cosmos.ts` e o desenho em `cosmos-scene.ts`. Cada pessoa vê só a própria família e os próprios vínculos. A ordem das órbitas vem de um hash estável, nunca da proximidade. Os planetas têm todos o mesmo tamanho. Nada mostra presença. Menores não aparecem.
- O Sol de um sistema é uma pessoa só se ela mesma aceitou aparecer assim, e não tem poder sobre o mundo de ninguém. A Escada de Jacó só aparece entre duas pessoas que já aceitaram o vínculo.
- A Fonte nunca é desenhada como objeto: não tem forma, disco, figura nem nome, e não se clica nela. É só uma luz difusa ao fundo, no zoom mais distante.
