# Rodada 2026-12-08: mundo de ideias e Aberturas

## Pergunta da rodada

Como o Evolum incorpora duas vontades do fundador de 08/12/2026 sem quebrar o que é inviolável:

1. **Aberturas.** "As tarefas devem antes de tudo falar sobre algo transformador e depois ir para o aprendizado: primeiro chamar a atenção, captar através de ensinamentos da Torá, Bíblia, Talmud, Cabalá." Cada tarefa (Dia/Parada) começaria com uma Abertura curta de fonte religiosa, antes da Microlição. Incluir a Cabalá exige mudar a constituição (item 6: Cabala só no Mapa das Sefirot e nos Blocos da tradição judaica, sob Veto do Revisor judeu) e o I6? Como fica o Perfil de menor (RN-130, duas chaves)? Como fica I7 (fé nunca medida), I15 (sem versículo gerado por IA), I29 (sem supersessionismo), RN-53 (texto recontado)?
2. **Mundo de ideias.** "Quero que seja um mundo esse projeto, a ideia, tipo o Pequeno Príncipe. Ele vai descobrindo as coisas a partir de um mundo de ideias." Proposta do assistente: o Mapa deixa de ser "a Árvore vista de longe" e vira "a casa (Árvore + Jardim) com um céu de pequenos mundos de ideias em volta", um mundo por Trilha, e o Protagonista (RN-142, E-27) é o viajante que vai de mundo em mundo e sempre volta para casa (Missão fora da tela). Três tipos de mundo: Quem eu sou (casa: Árvore e Jardim), Quem eu me torno (caráter: Conviver, Perguntar, Comunicação), Como eu penso (raciocínio: Raciocínio, Renovar a Mente, Antes de clicar). O Pequeno Príncipe é só inspiração de sensação; nome, desenhos e frases da obra não são usados.

## Palavras do fundador (08/12/2026, ditas em conversa; a assinar)

- "Agora quero que seja um mundo esse projeto, a ideia, tipo o pequeno príncipe. No caso, ele vai descobrindo as coisas, a partir de um mundo de ideias. Ver as skills que são os consultores, os que analisam o sistema, e para onde ele deve ir."
- "Veja também que a ideia é judaico-cristã, ou seja, o sistema é ajudar as pessoas a se acharem, se tornarem melhores, e também saberem raciocinar."
- "As tarefas devem antes de tudo falar sobre algo transformador e depois ir para o aprendizado, primeiro chamar a atenção, captar através de ensinamentos da Torá, Bíblia, Talmud, Cabalá."
- Pediu também: tirar o botão vermelho "Preciso de ajuda agora" do topo (o assistente o trocou por um ícone discreto, por causa de I10; decisão final [F]); tela interativa em que a pessoa anda num pequeno planeta (inspiração: Messenger, da Abeto).

## Protótipo de referência (Claude Design)

Canvas "Evolum · A3 Pequeno planeta vivo": https://claude.ai/artifact/FqLW8wLchjhPRWJ4c79Nx6
- Quadro "Um mundo de ideias · conceito" e celular "0 · Céu de ideias" (perfis Adulto, Criança 10, Jovem 13; mundos com sugestão, nunca tranca; viajante com lamparina acesa desde o início; Abertura antes da lição, pulável, fonte nomeada, texto recontado marcado como rascunho).
- Exemplos de Abertura no protótipo (rascunho do assistente, NÃO revisado): Lv 19:35-36 antes do troco; Pv 14:15 antes de golpes; Pirkei Avot 4:1 (Ben Zoma) antes de Perguntar; Pirkei Avot 1:12 (Hillel) antes de Conviver; Pv 22:3 antes de Antes de clicar. Para menor sem a fé ligada pelo Responsável, a Abertura vira "uma história para começar", sem fonte religiosa.
- Movimento só com CSS e SVG; sem bibliotecas proibidas.

## Pedidos novos do fundador durante a rodada (08/12/2026, 20:48, ditos em conversa; a assinar)

> "O céu pode ser algo 3D? As pessoas podem ter perfil de roupa e etc.? Quando ela entra, ao invés de aparecer um texto para eu ler, não pode ser um sábio falando através de um tooltip no formato de nuvem já aberto? Algo que chame a atenção. Quantos pontos ganho, qual o objetivo, cadê as fases, onde quero chegar e quanto falta para eu estar lá... preciso de algo assim."

5. **Céu 3D.** Com as bibliotecas proibidas (Three etc.), o assistente propõe 3D de CSS: mundos numa órbita inclinada em perspectiva, girada pelo dedo. WebGL só por ADR.
6. **Avatar com roupa.** Personalização cosmética do viajante (roupa, cor, chapéu), toda grátis, sem loja nem moeda (I33), sem nada ganho por desempenho.
7. **Sábio falando em balão de nuvem já aberto**, em vez de texto para ler. Conflito a decidir: hb, t e d2 pedem que a Abertura de fé não seja dita por personagem do jogo. Proposta do assistente: o Guia do mundo (Pitágoras, Sócrates, falas `imagined` rotuladas) fala o gancho no balão; a fonte da Escritura ou da tradição judaica fica num cartão ao lado, aberto por um toque, nunca na boca do personagem.
8. **Pontos, objetivo, fases, destino e "quanto falta".** Reverte em parte a decisão de 06/12 (XP fora da tela, I48) e a regra "nada tem número" do Mapa. Proposta do assistente para o fundador comparar: (A) jornada com destino (formatura da Trilha), fases (Trechos), Guardião no fim de cada fase e "faltam N Paradas", sem pontos; (B) a mesma coisa mais pontos por Lição concluída (igual para todos, nunca por acerto, nunca por fé), o que reabre I48. Em nenhuma das duas: streak, ranking, vidas, perda, sorteio.

9. **Personagem bíblico falando a fonte (20:57).** "O ideal é aparecer um sábio falando, pode ser um personagem da Bíblia, Torá etc." O assistente prototipou: depois do gancho do Guia, um toque no cartão da fonte faz um retrato original de personagem bíblico (Salomão em Pv 1:4, Moisés em Lv 19:35-36, Tiago em Tg 1:19, Paulo em 1 Ts 5:21) dizer no balão **só o texto recontado da passagem**, com a referência visível e a marca "texto recontado" (camada `source` de RN-120, nunca `imagined`). Sábios judeus (Pirkei Avot) não viram personagem, por causa da objeção de t; ali a frase fica no cartão com o nome de quem a disse. Conflita com hb ("a Abertura não leva personagem do jogo"), d2 (personagem bíblico não vira mascote) e I15/I43. Exemplos de Pv 14:15 e Pv 22:3 trocados por Pv 1:4 e 1 Ts 5:21, por causa do risco de culpar a vítima apontado por r. Precisa de posição de d2, hb, t e m.

10. **Lições mais dinâmicas (21:03).** "As lições também podem ser dinâmicas, estão muito pouco dinâmicas." Protótipo: `Licao.dc.html` (contar para cima pulando numa reta numérica; montar o troco tocando em notas e moedas; "Não sei, me mostra"; pista; Missão no fim). Sem número de acerto, sem relógio.
11. **Mapa em 3D (21:03).** "O Mapa deve ser 3D e hoje está 2D." Protótipo: `Planeta.dc.html` agora é uma esfera em 3D projetada em CSS e SVG (sem WebGL), com o viajante fixo no topo e o mundo girando sob os pés em qualquer direção (cruz de direção e arrasto), marcos de cada Trilha na superfície e "Ver como lista".
12. **Mundo construído por demanda (21:03).** "Faça uma forma de construirmos um mundo por demanda, de acordo com o que formos evoluindo no sistema." Protótipo: `Construtor.dc.html` (ferramenta da equipe): preencher nome, tipo, cor, símbolo, Guia, público, gancho e referência da Abertura; o mundo entra na órbita; gera o YAML de `content/paths/` com um bloco `world:` proposto (kind, landmark, hook, opening_ref). O Mapa continua projeção pura das Trilhas publicadas.

13. **Mundo mais real, com ruas, casas e filósofos (21:21).** "O mundo pode ser mais real, igual ao do Messenger, com ruas, casas, pessoas (só coloque os filósofos, que a cada vez que aparece pode dar uma lição de vida, aprendizado etc.)." Protótipo: `Planeta.dc.html` com céu de dia, ruas em volta da esfera, casas, árvores e cinco filósofos parados na rua (Pitágoras, Sócrates; Aristóteles, Sêneca e Epicteto marcados "elenco da fase 2", RJ §11 item 28). Perto de um, "Ouvir": lição de vida no balão (Pitágoras só fala imaginada; os outros só frase da obra recontada, com a referência), "Para levar" e "Levar comigo" (Caderno, só no aparelho). Pendente de m e n.

## Convocados

Etapa 1 (paralelo): d1 cabalista, d2 cristão, t sábio da Torá e do Talmud, hb guru bíblico, r psicólogo, c UX/UI, a produto.
Etapas 2 a 6 (em sequência): f → g → m → n → o.
