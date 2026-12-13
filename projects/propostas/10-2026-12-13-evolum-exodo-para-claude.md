# Evolum — a travessia, da saída à chegada

**Proposta 10 · 13/12/2026**

## Pedido ao Claude Code

Quero uma proposta de produto e experiência para o Evolum, com telas, mapas e uma jornada inspirada no Êxodo, do prólogo sobre a escravidão no Egito até a chegada prometida. Use este texto e o storyboard existente como ponto de partida. Consulte o projeto para distinguir o que já funciona, o que é protótipo e o que ainda precisa de decisão. Entregue um plano concreto para a primeira fatia antes de alterar o código da aplicação.

O problema que motivou este pedido é real. Minha filha entrou, andou pelo mapa e não entendeu para que o jogo servia nem o que fazer. Quero que a pessoa entenda a proposta, saiba para onde ir e sinta que está evoluindo. Também quero que o jogo tenha um fim claro, que deixe algo útil na vida dela.

## 1. Leia primeiro

- [CLAUDE.md](../../CLAUDE.md) carrega [AGENTS.md](../../AGENTS.md). Siga a hierarquia de decisões do projeto.
- Leia o [Manifesto](../../docs/foundation/manifesto.md), a [Declaração de Fé](../../docs/foundation/declaracao-de-fe.md) e as [Decisões do Fundador](../../docs/foundation/decisoes-do-fundador.md).
- Consulte a [especificação](../conselho/n-especificacao-implementacao.md), especialmente os invariantes, a entrada, o Mapa, a Árvore, as Missões e o Guardião do Dia 8.
- Compare a [proposta sobre o rumo do jogo](06-2026-12-12-prompt-chatgpt-rumo-do-jogo.md) com o [storyboard navegável](09-2026-12-12-storyboard-jornada.html).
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

### Arco narrativo inspirado no Êxodo [F/V]

| Etapa | História de referência | Tradução para o jogo |
| --- | --- | --- |
| Escravidão | O povo de Israel vive sob trabalho forçado no Egito. [Êxodo 1](https://www.sefaria.org/Exodus.1) | Prólogo breve, narrado e pulável. Mostre a situação sem transformar o sofrimento em desafio. |
| Saída | O povo sai do Egito e atravessa. [Êxodo 12–14](https://www.sefaria.org/Exodus.12) | O primeiro gesto do viajante é atravessar uma passagem já aberta. A Árvore já tem água em Casa. |
| Deserto | A travessia envolve necessidades, provisão e vida em comunidade. [Êxodo 16](https://www.sefaria.org/Exodus.16) | A rua do povoado fictício é a primeira parada. Depois vêm escolhas sobre repartir recursos, combinar decisões e cuidar de quem vai junto, conforme o currículo revisado. |
| Chegada prometida | A entrada pela travessia do Jordão é narrada em [Josué 3–4](https://www.sefaria.org/Joshua.3). | O viajante chega a um destino original. Um caso novo permite usar uma ferramenta. A mesma Árvore aparece na despedida, com o Caderno disponível. |

Mantenha identificados o reconto bíblico de Israel e o mundo original do viajante. A escravidão pertence ao prólogo e fica fora de mecânicas de desempenho. Dívida, ansiedade e dificuldade escolar mantêm seus nomes e contextos. A passagem está aberta desde o começo. A chegada encerra o percurso de jogo e deixa uma ferramenta para a vida. Qualquer texto de fé, interpretação ou reconto vai à revisão humana aplicável. As leituras continuam visíveis e opcionais, sem mudar acesso ou progresso.

## 3. Storyboard do início ao fim

| Cena | O que a pessoa vê | O que a pessoa faz |
| --- | --- | --- |
| **1. A porta** | “Aprenda coisas que ajudam na vida.” Uma frase diz o que se pratica e declara a identidade do projeto. | Escolhe **Experimentar uma situação** ou **Ver o Mapa**. A primeira lição respeita a entrada adulta já especificada. |
| **Prólogo. Escravidão no Egito** | Um reconto breve situa o povo de Israel e o trabalho forçado. | Lê ou pula para a primeira rua. |
| **Saída. A passagem se abre** | A história bíblica apresenta a saída. A cena seguinte identifica o mundo original do viajante. | Atravessa a passagem já aberta e vê o mapa da travessia. |
| **2. Casa e Mapa geral** | A Casa, a Árvore com água, os lugares e o que se pratica em cada um. | Escolhe um lugar, usa o minimapa ou segue pela Parada sugerida em **Hoje**. |
| **3. Primeira rua do deserto** | Uma praça do povoado fictício com seta para **Escola da Feira** e **Casa da Escuta** aberta para exploração. | Escolhe a primeira casa, pratica e volta à praça. Pode encerrar depois de qualquer uma. |
| **4. Primeira escolha** | Uma cena reconhecível. Na Feira, dois pacotes têm preços e pesos diferentes. | Escolhe, compara na mesma unidade, recebe uma pista ou tenta de novo. A cena explica o efeito da escolha. |
| **5. Descoberta e fonte** | Uma ferramenta clara e, na camada de fé, uma referência identificada. | Vê como usar a ferramenta. Pode abrir ou pular a leitura e seguir pelo mesmo percurso. |
| **6. Guardião** | Um caso diferente que pede a mesma habilidade. Para o Trecho adulto, use o Dia 8 previsto, **A promoção que engana**, com o aquecimento da especificação. | Tenta outra estratégia, pede ajuda ou responde **Não sei**. Ao concluir, guarda o Tesouro fixo anunciado antes. |
| **7. Tesouro e Caderno** | **Como ler uma promoção**, em formato de ferramenta que pode ser consultada depois. | Abre a Missão, revê a explicação ou volta para Casa. |
| **8. Missão fora da tela** | Uma ação com opção sem custo, em casa e sem contato obrigatório. | Faz, tenta ou deixa para outra ocasião. Pode voltar e registrar **Fiz**, **Tentei** ou **Não deu**. |
| **9. Volta para Casa** | A Árvore e o Caderno mostram o que foi praticado e, quando houver, a ação tentada ou feita. | Revê a ferramenta, encerra por hoje ou escolhe outro Trecho. |
| **10. O restante da travessia** | Do deserto à chegada, as decisões passam de comparar e escutar a repartir recursos e cuidar em conjunto. | Vê a próxima etapa e mantém a liberdade de voltar para Casa ou parar. |
| **11. Chegada prometida** | Uma última situação inédita pede uma das ferramentas da jornada. Na despedida, aparece a mesma Árvore. | Usa uma ferramenta, abre o Caderno, escolhe algo para levar à vida ou encerra. A conclusão da Trilha segue a especificação. |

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

Priorize **uma jornada inteira em miniatura**: prólogo → passagem aberta → mapa do deserto → praça com setas → Feira ou Escuta → prática → caso novo → ferramenta → Missão → volta a Casa. A chegada prometida aparece como prévia da jornada completa. O Guardião do Dia 8 segue sendo da Feira. Use o conteúdo revisado disponível e declare o que ainda depende de assinatura. Compare com a versão sóbria prevista para a fase 0. A prioridade proposta é uma fatia coesa para o primeiro teste, mesmo que as demais frentes avancem em paralelo.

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

## 7. Plano de teste — primeira rua, duas casas

**Pergunta da rodada [H]:** alguém que chega sozinho entende o que pode fazer, pratica algo diferente em cada casa e consegue usar pelo menos uma ferramenta em outro contexto?

### 7.1 A história que junta as duas portas

**Título provisório [H]: A primeira parada da travessia.** Depois da saída, o viajante chega a um povoado fictício no deserto. Um pequeno grupo está organizando um encontro na praça. A banca tem ofertas em embalagens diferentes. Duas pessoas sugerem horários distintos. O viajante escolhe se quer ajudar a conferir uma oferta, entender os horários ou fazer as duas coisas. As duas casas têm começo, meio e fim próprios. A pessoa pode encerrar depois de qualquer uma. Feche a sessão com “A primeira etapa termina aqui”. O restante da travessia e a chegada prometida ficam como prévia do arco completo.

**Tela da praça:** “O que você quer praticar?” → **Escola da Feira · Compare duas ofertas** e **Casa da Escuta · Entenda dois pontos de vista**. A legenda **Caminho sugerido** e a seta apontam para a Feira na entrada inicial. Cada porta tem seu próprio botão **Entrar**. O retorno da casa leva à mesma praça, com **Voltar para Casa** e **Encerrar por hoje** à vista. A ida direta por Hoje oferece a primeira prática sem passeio obrigatório. Na bancada, use uma rua plana e legível em 360 px. Depois confira o mesmo fluxo no planeta, quando habilitado. Faça as setas funcionar também sem animação, com rótulo em texto, foco visível e controles que não dependam de arrastar.

### 7.2 Escola da Feira — Missão “Confira a mesma medida”

| Momento | Cena e ação | O que a pessoa leva |
| --- | --- | --- |
| **Início · Casa e placa** | “Dois pacotes parecem boas ofertas. Qual sai mais barato por quilo?” A pessoa entra e escolhe qual etiqueta quer conferir primeiro. | Um motivo claro para entrar. |
| **Meio · Banca de prática** | Dois produtos equivalentes, em embalagens de 500 g por R$ 8 e 1 kg por R$ 14. A pessoa toca nas etiquetas e compara. Se escolher pelo menor preço do pacote, mostre: “R$ 8 compram meio quilo. Dois meios quilos custam R$ 16.” Ofereça pista, nova tentativa e **Não sei**. | A diferença entre preço do pacote e preço por quilo. Referência opcional a medidas justas em Levítico 19:35–36 [V]. |
| **Fim no jogo · Outro caso** | Compare 3 pacotes de 400 g por R$ 18 no total com 1 kg por R$ 14. A promoção equivale a R$ 15/kg. O Guardião adulto permanece o Dia 8, com seu aquecimento e moldura quando se usar a versão curricular. Este caso fictício é uma simulação de bancada a validar [V]. | **Como ler uma promoção**, ferramenta anunciada antes e entregue por conclusão conforme a especificação, inclusive com **Não sei**. |
| **Fim na vida · Missão e volta** | Compare duas embalagens equivalentes em casa. Se faltarem rótulos, use duas etiquetas fictícias em papel, separadas para levar da sessão. Também vale aproveitar uma ocasião de compra, se surgir, sem precisar comprar nada. Ao voltar, **Fiz / Tentei / Não deu**. | A ferramenta fica disponível. Observe também se a pessoa distingue menor preço por quilo de preço que cabe no seu orçamento ou da quantidade que consegue aproveitar. |

**Frase de bolso:** “Olhe preço e quantidade. Compare pela mesma unidade. Escolha o que cabe para você.”

### 7.3 Casa da Escuta — Missão “Pergunte antes de decidir”

| Momento | Cena e ação | O que a pessoa leva |
| --- | --- | --- |
| **Início · Casa e placa** | “Duas pessoas sugeriram horários diferentes para o encontro. Que pergunta pode ajudar?” Uma sugere cedo. A outra, mais tarde. A cena ainda não informa por quê. | Um desacordo comum, com espaço para perguntar. |
| **Meio · Converse na cena** | A pessoa escolhe entre perguntar qual horário cada um consegue e por quê, resumir o que já ouviu e pedir confirmação, ou sugerir um horário imediatamente. Perguntar revela as duas necessidades: uma pessoa precisa sair cedo para trabalhar e a outra depende do ônibus. Resumir após ouvir permite confirmar os dois pontos. Sugerir cedo demais deixa uma necessidade por conhecer e permite voltar à pergunta. | A experiência de ouvir informação nova e confirmar se entendeu. Referência opcional a Ben Zoma, Pirkei Avot 4:1 [V]. |
| **Fim no jogo · Outro caso** | Duas pessoas querem usar a mesma mesa em momentos diferentes. A pessoa escolhe ou formula oralmente uma pergunta que ajude a entender o que cada uma precisa e diz o que ainda gostaria de confirmar. A versão individual tem alternativas e devolutivas por consequência. | Um resumo de bolso em linguagem simples. Trate a atividade como discernimento. Observe ações de escuta sem dar nota de empatia ou declarar que existe uma única solução. |
| **Fim na vida · Missão e volta** | Numa conversa tranquila, faça uma pergunta para entender melhor e confirme em uma frase o que ouviu. Variante individual, sem contato: use dois cartões fictícios em papel, pratique a pergunta e diga em voz alta o que entendeu. A pessoa pode escolher outra ocasião. No retorno, **Fiz / Tentei / Não deu**. | “Você praticou perguntar e confirmar.” Nenhum texto livre, relato de conflito pessoal ou dado de terceiros entra no app ou na ficha de observação. |

**Frase de bolso:** “Pergunte. Ouça. Confirme o que entendeu.” A ficha de bancada pode chamar essa saída de **Para levar**. A associação da Casa da Escuta a uma Trilha adulta, a apresentação no Caderno e o registro de Missão no produto seguem o regime, o catálogo e a revisão aplicáveis [F/V]. O protótipo pode ilustrar a ação sem criar um novo Guardião, Tesouro ou evento de progresso para essa casa.

### 7.4 Passo a passo da rodada

1. **Confira o que existe.** Rode o preview no fluxo de Visitante. Identifique o ponto exato de entrada em Hoje, no Mapa e em cada Parada. Confira `content/days/renovar-a-mente/08.yaml`, o template `preco_por_unidade@1`, os componentes de Lição, Caderno e Missão e os revisores exigidos. Preserve o Dia 8 do currículo. Use cartões fictícios em bancada quando a versão editorial estiver pendente e siga os portões de revisão do projeto para uso com participantes.
2. **Escreva o pré-registro de uma página [H].** Fixe hipóteses, tarefas, fichas, versões, prazo, leitor externo e decisões antes de receber o primeiro participante. Use os 5 a 8 adultos do público previstos para a fase 0, como Visitantes, com recrutamento e remuneração conforme a especificação. Registre consentimento pelo procedimento já previsto. Mantenha separado o teste familiar.
3. **Monte duas versões a partir do mesmo roteiro.** A versão jogável usa praça, setas, portas e cena. A jornada sóbria tem acesso por lista e apresenta os mesmos objetivos, opções, pistas, fontes e ações externas. Prepare casos equivalentes com números e histórias diferentes. Alterne a ordem de apresentação das versões e a ordem das casas ao longo das sessões. A primeira reação espontânea vale apenas para a primeira versão que cada pessoa vê. Registre qual foi.
4. **Faça um ensaio interno completo.** Comece na porta, entre nas duas casas, use **Não sei**, pule a leitura, volte à praça, encerre, reabra e encontre o material. Confira recuperação após interrupção, texto a 360 px, foco, toque, Ajuda, Modo calmo e Android de entrada com o conteúdo necessário disponível offline. Conteúdo de rascunho segue o processo previsto de preview e revisão.
5. **Abra a sessão com uma tarefa neutra.** Observe se a abertura ajuda a entender o destino, se é possível pulá-la sem perder orientação e se a pessoa distingue o prólogo de Israel do mundo original do viajante. “Imagine que alguém te mostrou este app. Explore como faria sozinho.” Observe antes de perguntar propósito, primeiro passo, próximo destino e como voltar. Se a pessoa parar, pergunte “O que você esperava encontrar aqui?” e marque se precisou intervir. Depois, ofereça as duas casas em ordem alternada, inclusive a que ela não escolheu espontaneamente. Ao final, peça que feche por hoje sem apontar o botão.
6. **Avalie o uso em outro caso.** Antes da demonstração, proponha um caso curto para registrar repertório inicial. Depois da prática, use um caso equivalente novo com a mesma habilidade. Exemplo da Feira: R$ 9 por 750 g versus R$ 11 por 1 kg. São R$ 12/kg e R$ 11/kg. Na Escuta, faça uma nova cena de baixo risco: alguém sugeriu trocar o local do encontro e ainda não explicou por quê. Observe se a pessoa pede a informação que falta e como confirma o que ouviu. Registre independência, pista ou ajuda. Apresente os casos oralmente quando isso reduzir a barreira de leitura.
7. **Feche no mundo real.** Entregue a ferramenta de bolso e combine um retorno no encontro de pesquisa, em 3 a 7 dias [H], dentro do calendário da fase 0. Pergunte se houve oportunidade de usar a ferramenta. Registre **houve/não houve ocasião**, **Fiz/Tentei/Não deu** ou **sem retorno**, sem nomes e sem detalhes pessoais. Ofereça um último caso novo. Se houver dupla no Círculo, uma pessoa traz uma informação e a outra pergunta ou traz a segunda informação. Troquem os papéis e observem se as duas conseguem explicar uma decisão. Faça isso com cartões antes de programar multiplayer.
8. **Decida antes de ampliar.** Agrupe as dificuldades por tela e ação, leve os resultados ao leitor externo conforme a fase 0 e encaminhe a decisão para P9. Com este grupo pequeno, apresente contagens, situações observadas e hipóteses para a próxima rodada. Resultado promissor orienta uma iteração e ainda precisa de avaliação mais ampla.

### 7.5 Ficha e critérios de decisão [H]

Use uma linha por sessão e por versão. Campos: **código anônimo | primeira versão/ordem | propósito entendido sem ajuda | primeira ação | seta entendida como sugestão | encontrou a outra casa e a saída | Feira: comparou na mesma unidade e explicou | Escuta: perguntou e confirmou | sem pista/com pista/com ajuda | oportunidade e ação relatadas | barreira observada | decisão**. Use **não observado** quando a tarefa não acontecer. Guarde a ficha fora do repositório e do app, com acesso restrito. Reporte totais e denominadores por tarefa. Fé, tempo de sessão e tamanho da Árvore ficam fora.

| Hipótese | Sinal que vale observar | Se falhar |
| --- | --- | --- |
| O prólogo dá sentido à travessia | Ao ver o prólogo, a pessoa explica de onde saiu, por que chegou àquele povoado e para onde a jornada continua. Quem pula encontra uma primeira ação clara. | Se a abertura virar uma leitura longa ou se a pessoa confundir as missões atuais com episódios bíblicos, encurte o prólogo e revise os rótulos. |
| A rua orienta | Pelo menos 4 de 5, 5 de 6, 6 de 7 ou 6 de 8 explicam a proposta e iniciam uma ação útil sem ajuda na primeira versão observada. Reporte também o resultado por versão, sem aplicar esse corte ao subgrupo pequeno. | Se duas pessoas tratarem uma seta como bloqueio ou precisarem de resgate no mesmo ponto, revise a placa, a seta ou a saída e repita o teste desse ponto. |
| A Feira ensina algo utilizável | Em caso novo, a pessoa compara na mesma unidade e explica o que o resultado significa. Compare com o repertório inicial. | Quando o mesmo erro persistir após a pista em duas sessões, simplifique a comparação ou mude a interação antes de expandir. |
| A Escuta permite praticar | Num caso novo, a pessoa faz uma pergunta que revela informação e confirma o que entendeu. | Se a atividade virar adivinhação da frase “certa”, reescreva as consequências e aceite estratégias que realmente abram espaço para ouvir. |
| A Missão cabe na vida | Entre quem teve oportunidade, observe quais ações foram feitas ou tentadas e em que contexto geral. Distinga uso espontâneo de ensaio com cartões. | Revise uma Missão quando a mesma barreira de custo, deslocamento, contato ou leitura se repetir. Se só houve ensaio, trate o uso cotidiano como pergunta em aberto. |

### 7.6 Referências e habilidades para as próximas rodadas

- **A Short Hike.** Um destino reconhecível comporta trilha marcada e exploração livre. Teste se a seta orienta e se a pessoa se sente livre para entrar na outra casa. [Site oficial](https://ashorthike.com/)
- **Keep Talking and Nobody Explodes.** Cada participante tem uma parte da informação. Aproveite os papéis complementares para testar escuta no Círculo, com cartões e troca de papéis. [Site oficial](https://keeptalkinggame.com/)
- **Valerie J. Shute, “Focus on Formative Feedback”.** Use retorno curto e específico sobre a escolha, com pista que ajude a pensar. Na Feira, mostre a mudança de unidade. Na Escuta, mostre qual informação ficou faltando. [Review of Educational Research](https://journals.sagepub.com/doi/10.3102/0034654307313795)
- **National Research Council, “Learning and Transfer”.** Use um problema novo para observar se a pessoa leva a ideia a outro contexto. Mude números e rótulos na Feira e situação e personagens na Escuta. [How People Learn](https://www.nationalacademies.org/read/9853/chapter/6)
- **Weger et al., estudo sobre escuta ativa em interações iniciais.** Referência para desenhar perguntas e reformulação do que se ouviu em um caso controlado. A utilidade da cena para o público do Evolum continua como hipótese. [University of Central Florida](https://stars.library.ucf.edu/scopus2010/9657/)
- **GOV.UK Service Manual.** Adapte a sessão moderada: dê uma tarefa neutra, deixe a pessoa agir e registre as intervenções. [Guia de teste de usabilidade moderado](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)

| Quando | Skills do projeto | Pedido ao Claude |
| --- | --- | --- |
| Antes de desenhar | `evolum-ux-ui`, `evolum-arte-e-movimento`, `evolum-produto` | Desenhar porta, praça e duas casas em 360 px. Checar rótulos, acessibilidade e escopo. |
| Antes de testar conteúdo | `evolum-matematico`, `evolum-comunicacao-pnl` | Validar exemplos equivalentes, consequências e opções de saída. Tratar PNL como objeto de análise. |
| Antes de publicar a camada de fé | `evolum-cristao`, `evolum-sabio-tora-talmud`, `evolum-guru` | Examinar coerência, referências e voz própria de cada tradição. Encaminhar a revisão humana. |
| Pré-registro, síntese e decisão | `evolum-analista-social`, `evolum-filosofo-aplicabilidade`, `evolum-conselho` | Conferir público real, indicadores, critérios de parada e o que os resultados permitem concluir. |

**Próximo artefato pedido ao Claude:** devolver o roteiro de telas e a ficha de uma página com os critérios acima. Liste os componentes e itens editoriais que podem ser reaproveitados e os pontos [F/V] antes de implementar.
