# Evolum — da primeira entrada à volta para Casa

## Pedido ao Claude Code

Quero uma proposta de produto e experiência para o Evolum, com telas, mapas e a jornada jogável do início ao fim. Use este texto e o storyboard existente como ponto de partida. Consulte o projeto para distinguir o que já funciona, o que é protótipo e o que ainda precisa de decisão. Entregue um plano concreto para a primeira fatia antes de alterar o código da aplicação.

O problema que motivou este pedido é real. Minha filha entrou, andou pelo mapa e não entendeu para que o jogo servia nem o que fazer. Quero que a pessoa entenda a proposta, saiba para onde ir e sinta que está evoluindo. Também quero que o jogo tenha um fim claro, que deixe algo útil na vida dela.

## 1. Leia primeiro

- [CLAUDE.md](../../CLAUDE.md) carrega [AGENTS.md](../../AGENTS.md). Siga a hierarquia de decisões do projeto.
- Leia o [Manifesto](../../docs/foundation/manifesto.md), a [Declaração de Fé](../../docs/foundation/declaracao-de-fe.md) e as [Decisões do Fundador](../../docs/foundation/decisoes-do-fundador.md).
- Consulte a [especificação](../conselho/n-especificacao-implementacao.md), especialmente os invariantes, a entrada, o Mapa, a Árvore, as Missões e o Guardião do Dia 8.
- Compare a [proposta sobre o rumo do jogo](prompt-chatgpt-rumo-do-jogo.md) com o [storyboard navegável](storyboard-jornada.html).
- Consulte as skills `evolum-conselho`, `evolum-ux-ui`, `evolum-arte-e-movimento`, `evolum-guru`, `evolum-cristao`, `evolum-sabio-tora-talmud` e `evolum-filosofo-aplicabilidade` nos diretórios de skills do repositório. Use a direção visual A2 e a linguagem do projeto.

Os links acima são relativos a `projects/propostas/`. Se eu colar este conteúdo no chat, abra os mesmos arquivos a partir da raiz do repositório.

Inspecione o preview real como Visitante, se estiver disponível. Observe a entrada em Hoje, a chegada a Casa, o uso do minimapa, a entrada numa Região e o retorno. Na revisão anterior, o planeta já permitia andar e usar o minimapa. Ao chegar a Renovar a Mente, **Entrar** levava direto ao Dia 1. Verifique se isso ainda acontece.

## 2. Essência do jogo

**O Evolum é uma escola da vida gratuita, de identidade judaico-cristã e aberta a todos. A pessoa sai de Casa com uma pergunta, pratica uma decisão, experimenta uma ação na vida real e volta com uma ferramenta que consegue usar cada vez com mais autonomia.**

A evolução que interessa é concreta. A pessoa começa olhando o preço grande. Aprende a comparar pela mesma unidade. Depois reconhece essa escolha numa oferta diferente e consegue explicar seu raciocínio a alguém. A mesma estrutura vale para escutar melhor, fazer uma pergunta antes de concluir e procurar ajuda quando uma situação pede apoio.

A identidade orienta a jornada inteira:

- **Graça na chegada.** A Árvore já tem água. A pessoa já é bem-vinda antes da primeira ação.
- **Renovação no percurso.** O jogo oferece espaço para aprender, pedir pista, rever uma decisão e praticar de novo.
- **Cuidado na vida.** A pessoa pode usar o que aprendeu para si, para quem está perto ou junto de um Círculo. Reconheça barreiras materiais e os casos em que a ação depende de apoio coletivo.
- **Escritura e tradição judaica à vista.** Cada fonte aparece com sua própria voz, referência e revisão humana. A pessoa pode pular cada bloco sem perda. Fé, devoção e valor pessoal ficam fora de pontuação, certificação e indicadores.

A promessa do jogo é oferecer prática útil e ocasiões para agir. Use o vocabulário do Evolum: Casa, Região, Trecho, Parada, Guardião, Tesouro, Missão, Caderno, Árvore e Jardim.

## 3. Storyboard do início ao fim

| Cena | O que a pessoa vê | O que a pessoa faz |
| --- | --- | --- |
| **1. A porta** | “Aprenda coisas que ajudam na vida.” Uma frase diz o que se pratica e declara a identidade do projeto. | Escolhe **Experimentar uma situação** ou **Ver o Mapa**. A primeira lição respeita a entrada adulta já especificada. |
| **2. Casa e Mapa geral** | A Casa, a Árvore com água, os lugares e o que se pratica em cada um. | Escolhe um lugar, usa o minimapa ou segue pela Parada sugerida em **Hoje**. |
| **3. Rua das escolas** | Uma praça com setas até a **Escola da Feira** e o Guardião. As outras casas mostram na porta o que se aprende ali. | Entra na casa sugerida, explora outra casa ou volta para Casa. Cada interior oferece uma ação e saída para a praça. |
| **4. Primeira escolha** | Uma cena reconhecível. Na Feira, dois pacotes têm preços e pesos diferentes. | Escolhe, compara na mesma unidade, recebe uma pista ou tenta de novo. A cena explica o efeito da escolha. |
| **5. Descoberta e fonte** | Uma ferramenta clara e, na camada de fé, uma referência identificada. | Vê como usar a ferramenta. Pode abrir ou pular a leitura e seguir pelo mesmo percurso. |
| **6. Guardião** | Um caso diferente que pede a mesma habilidade. Para o Trecho adulto, use o Dia 8 previsto, **A promoção que engana**, com o aquecimento da especificação. | Tenta outra estratégia, pede ajuda ou responde **Não sei**. Ao concluir, guarda o Tesouro fixo anunciado antes. |
| **7. Tesouro e Caderno** | **Como ler uma promoção**, em formato de ferramenta que pode ser consultada depois. | Abre a Missão, revê a explicação ou volta para Casa. |
| **8. Missão fora da tela** | Uma ação com opção sem custo, em casa e sem contato obrigatório. | Faz, tenta ou deixa para outra ocasião. Pode voltar e registrar **Fiz**, **Tentei** ou **Não deu**. |
| **9. Volta para Casa** | A Árvore e o Caderno mostram o que foi praticado e, quando houver, a ação tentada ou feita. | Revê a ferramenta, encerra por hoje ou escolhe outro Trecho. |
| **10. O arco da Trilha** | O percurso completo em linguagem de vida. Experimente **Olhar com atenção → Escolher como agir → Cuidar na prática** como apresentação do currículo. | Entende onde está e para onde pode ir. Os títulos propostos precisam ser conferidos com a sequência editorial vigente. |
| **11. Chegada final** | “Você terminou Renovar a Mente. Estas ferramentas ficam com você.” | Abre o Caderno, escolhe um novo caminho ou encerra. O app distingue encerrar a jornada de qualquer indicador de ação relatada no piloto. |

### Casas dos sábios

Cada casa tem uma placa, uma pergunta, uma atividade e algo para levar. A referência religiosa tem voz própria, fica à vista e pode ser pulada. As casas laterais são propostas de espaços futuros e podem pertencer a outras Trilhas.

| Casa | Referência a revisar [V] | O que se aprende e se faz |
| --- | --- | --- |
| Escola da Feira | Torá · Levítico 19:35–36 | Medidas justas. Comparar dois pacotes pela mesma unidade antes de decidir. É a primeira casa da rota sugerida. |
| Casa da Escuta | Ben Zoma · Pirkei Avot 4:1, tradição judaica | Aprender com quem pensa diferente. Escolher uma pergunta para entender a explicação de outra pessoa. |
| Casa do Cuidado | O bom samaritano · Lucas 10:25–37 | Oferecer ajuda concreta e respeitar a resposta. Escolher como abordar um vizinho numa cena cotidiana. |
| Casa de Quem Vem Depois | Choni e a alfarrobeira · Taanit 23a, Talmud | Cuidar de quem ainda vai chegar. Organizar um material para a próxima pessoa que for usá-lo. |

Use fontes e recontos revisados, com revisão humana. O espaço de estudo da **Cabalá** segue o escopo adulto e a revisão judaica previstos no projeto. Localize-o conforme a especificação, fora da rota sugerida, sem objetivo de jogo ou recompensa.

### Dois mapas, uma jornada

- **Mapa geral.** Casa serve como ponto de saída e retorno. Uma seta com a legenda **Caminho sugerido** mostra o destino e o que se aprende antes do toque. Cada Região publicada informa uma capacidade. A Feira oferece comparação de preços, a Oficina oferece raciocínio e a Praça oferece perguntas e escuta, conforme o catálogo publicado e a faixa etária.
- **Mapa da Região.** Mostra o destino do Trecho e uma rua com portas. Setas e texto ligam praça → casa sugerida → Guardião. Casas publicadas podem ser visitadas em qualquer ordem. Cenários sem interior aparecem sem ação de entrada. Cada cenário ganha pelo menos uma ação que só faz sentido naquele lugar. Mostre o estado em texto e forma. Use contagem apenas onde a decisão vigente permite.
- **Planeta.** Encena a viagem. Caminhar, usar o minimapa e entrar direto conduzem aos mesmos destinos. Use a mesma projeção de fatos do Mapa plano e preserve o caminho acessível e o Modo calmo.

A Feira é um exemplo para testar a unidade de jogo. A evolução pessoal precisa aparecer também nas outras regiões e situações. Para um teste familiar fechado, desenhe uma porta equivalente de Raciocínio, com enigma e Convite apropriados à faixa. Respeite as condições vigentes para Perfis de menor.

## 4. Evolução, mundo, dupla e indicadores

1. **Evolução percebida.** A cena é a primeira prova. A pessoa identifica o que consegue fazer. Depois a Árvore dá memória ao que aconteceu. Use frases proporcionais aos fatos, como “Você praticou comparar pela mesma medida”. Reserve “Você resolveu um caso diferente sem pista” para quando isso ocorrer. Preserve as regras existentes de Água, Galhos, Raízes e Folhas.
2. **Construção do mundo.** Faça uma Região ter função antes de ampliar o planeta. Uma Trilha publicada acrescenta um lugar, uma capacidade e interações que podem reaproveitar os componentes existentes. Proponha como o mundo comunica o avanço sem depender de tempo, ausência, sorte ou desempenho para liberar conteúdo.
3. **Evolução do viajante.** Mostre o viajante fazendo algo que antes precisava que o Guia demonstrasse. Depois da fase 0, avalie a aparência como escolha de identidade, dentro das decisões sobre avatar.
4. **Multiplayer.** Comece com uma experiência presencial em dupla, num aparelho só, com versão solo equivalente. Em um caso da Feira, uma pessoa lê os preços, outra confere os pesos e ambas explicam como chegaram à decisão. Troque os papéis no segundo caso. Teste no Círculo antes de programar um modo. Qualquer proposta online exige uma decisão explícita diante das regras atuais de conta e comunidade digital.
5. **Indicadores do piloto.** Observe se a pessoa explica para que serve e começa sozinha, se aplica a ferramenta num caso novo com ou sem pista e se fez ou tentou uma ação fora da tela quando a ocasião existiu. Observe também se ela consegue sair da Região e voltar a Casa em um Android de entrada. Use os critérios de privacidade, consentimento e agregação já estabelecidos. Fé, tempo de tela, tamanho da Árvore e pontuação pessoal ficam fora.

## 5. Primeira entrega e critérios de aceite

Priorize **uma jornada inteira em miniatura**: Casa → praça com setas → Escola da Feira → prática → Guardião → Caderno → Missão → volta a Casa. Use o conteúdo revisado disponível e declare o que ainda depende de assinatura. Compare com a versão sóbria prevista para a fase 0. A prioridade proposta é uma fatia coesa para o primeiro teste, mesmo que as demais frentes avancem em paralelo.

A fatia está pronta para ser testada quando:

- Uma pessoa nova consegue dizer o que o jogo oferece, onde tocar e para onde está indo, sem alguém lhe ensinar a navegar.
- A chegada pelo Mapa plano ou pelo planeta, quando habilitado, deixa claro o que a seta sugere, o que se aprende em cada casa e como voltar à praça ou à Casa. A indicação funciona com texto, teclado e Modo calmo.
- A prática tem escolha, consequência que faz sentido, pista e nova tentativa. O Guardião oferece um caso diferente e segue as regras de conclusão e Tesouro.
- Existe um fim natural, com ferramenta no Caderno e Missão fora da tela. As três respostas de Missão aparecem e levam a um retorno sem culpa.
- O percurso essencial funciona offline, sem conta e em Android de entrada, com alternativa ao gesto e Modo calmo. **Ajuda** fica visível e imediata.
- A camada de fé permanece identificada e pulável. A experiência de aprendizagem e os fatos de progresso seguem iguais para quem abre ou pula.
- O protótipo indica quais hipóteses vão à fase 0 e quais falhas pedem revisão. Se as pessoas ainda andarem sem entender o destino, pare a expansão do mapa e corrija a entrada.

## 6. O que quero que você me devolva

1. Um diagnóstico curto, baseado no que você verificou no preview ou no código, sobre onde a pessoa perde o propósito ou o rumo.
2. Uma proposta final de frase de entrada, primeira ação, destino e fim. Mostre as telas em wireframes textuais para cerca de 360 px, com os textos dos botões e os caminhos de voltar, pular, retomar e encerrar.
3. Os dois mapas e a ligação com o planeta. Mostre como as Paradas e a chegada se tornam legíveis sem comprometer o Modo calmo.
4. Uma primeira fatia com arquivos ou componentes candidatos, conteúdo que pode ser reaproveitado, dependências de revisão, custo relativo e três a cinco hipóteses para a fase 0.
5. Uma ordem para construção do mundo, evolução do viajante, dupla e indicadores. Marque com **[H]** o que é hipótese, **[V]** o que exige verificação e **[F]** o que pede decisão do fundador. Aponte qualquer divergência com a especificação e a menor decisão necessária para resolvê-la.

Quero sair da conversa com um norte que a equipe consiga repetir e um primeiro percurso que uma pessoa consiga experimentar do começo ao fim.
