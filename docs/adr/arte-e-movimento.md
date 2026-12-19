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
