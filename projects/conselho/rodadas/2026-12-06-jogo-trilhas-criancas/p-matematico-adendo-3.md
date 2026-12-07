# Parecer (p) — Adendo 3 · Ordem do pré-teste, primeiro minuto e Guardião do Dia 8

- **Papel:** matemático e educador matemático do conselho (p).
- **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`.
- **Pergunta respondida:** P1-2 e P1-1 da revisão de conteúdo (`m-revisao-conteudo.md` §3.2, §3.3, §4.1): a ordem pré-teste × Microlição nos Dias 1 e 8; o "primeiro minuto" de x item 7; o slot 5 do Dia 8 e o Tesouro.
- **Fontes lidas:** `m-revisao-conteudo.md` §2.5, §3.1 a §3.3, §4.1; `p-matematico-adendo.md` §5; `x-entretenimento.md` item 7; spec RF-10, RF-34, RN-25, RN-144, RN-145, §9.2 (Dias 1 e 8), §9.5; `content/days/renovar-a-mente/01.yaml` e `08.yaml`; `lessonSteps` (`apps/web/lib/screens/lesson/playable.ts`); `mult_decomposicao@2`.
- **Esta peça complementa** os adendos 1 e 2; onde divergirem, vale esta.

---

## 0. Decisões em 5 linhas

1. **O pré-teste mede a frio, em todo Dia.** Nenhuma tela que ensine vem antes de um slot `pre` ou `post`. Vale para os Dias 1, 2, 4, 8, 9 e 21.
2. **Dia 1:** convite curto (não ensina) → os 5 Itens `pre` e o `discernment` → Microlição como "quatro atalhos para essas contas" → fim. Feito no conteúdo com o marcador `kind: items`, que o player já entende.
3. **Primeiro minuto (x item 7):** aceito o gancho, a primeira vitória e o pré-teste vestido de desafio. Recuso só a Água antes do pré-teste: ela vem da conclusão, e uma vitória antes do pré exigiria ensinar antes de medir.
4. **Dia 8:** Aquecimento (slots 1 e 2, `pre`) → Microlição (três ferramentas) → moldura do Guardião → slots 3 a 5 com pista.
5. **Slot 5 do Dia 8:** sai `troco_completar@1`, entra `mult_decomposicao@2` (N2). A moldura anuncia só o que os Itens praticam; o Tesouro lista as três ferramentas praticadas.

---

## 1. Ordem no Dia 1

**[evidência]** Pré-teste depois da explicação mede a explicação, não o ponto de partida. O ganho pré × pós fica subestimado, e a comparação com o Dia 21 (formas paralelas, sem Microlição antes) deixa de ser justa. As telas `d01-s1` a `d01-s4` ensinam exatamente q1 a q4.

**Decisão.** O Dia 1 mede a frio. A ordem fica:

1. frase "para que serve" (RF-10), que não ensina;
2. `d01-s0`: "Cinco contas rápidas, do dia a dia. Faça do seu jeito, de cabeça. Não sabe uma? Toque em "Não sei" e siga." Sem "não é prova": a frase põe a prova na cabeça de quem lê;
3. `kind: items`: os 5 `pre` (q1 a q5) e o `discernment`;
4. Microlição: "Agora, quatro atalhos para essas contas", em `d01-s1` a `d01-s4`. Explicar depois de tentar dá sentido ao atalho [hipótese: efeito de tentar antes; conferir no piloto].

Versão curta: convite, `short_slots` [1, 2], `d01-c1` e `d01-c2`, na mesma ordem.

**Não é decisão nova de código.** `lessonSteps` já põe os Itens no lugar da tela `kind: items`. O conteúdo resolve o Dia 1 sem mexer no player.

**Pedido a n.** RF-10 ganha a exceção: "num Dia com slot `pre` ou `post`, a Prática vem antes da Microlição (pré-teste a frio)". RF-34 troca "aquecimento e pré-teste" por "pré-teste a frio, vestido de desafio". O teste de E6 sobre a ordem de RF-10 passa a cobrir os dois casos.

**Limite registrado.** O marcador `kind: items` move todos os Itens juntos. Nos Dias 2 e 4, onde o `pre` convive com Itens autorais de ensino, isso não basta: o player precisa pôr só os slots `pre`/`post` antes da Microlição (o mesmo Aquecimento de RN-145, generalizado). Pedido ao engenheiro, antes de os Dias 2 e 4 serem escritos.

## 2. Primeiro minuto (x item 7)

x pede: gancho, primeira vitória, Água e só então o pré-teste, vestido de desafio.

| Pedido de x | Decisão de p | Como |
|---|---|---|
| Gancho | Aceito | Frase "para que serve" + convite `d01-s0`, sem ensinar |
| Primeira vitória | Aceito | O slot 1 é o mais fácil (`valor_posicional`, escolha, N1). "Não sei" conta como resposta |
| Água antes do pré | **Recusado** | A Água vem da conclusão da Lição. Antecipar exigiria um Item não medido antes do pré, que ou ensina (contamina) ou passa de 5 `knowledge` (RN-25) |
| Pré-teste vestido de desafio | Aceito | "Cinco contas rápidas … faça do seu jeito". Nunca "prova", "teste" nem "nota" |

c confere o texto do convite com o painel de avaliadores.

## 3. Dia 8

**Ordem.** Aquecimento "Duas contas antes do Guardião" (slots 1 e 2, `pre`, nada antes) → Microlição (`d08-s1` preço por quilo, `d08-s2` 10%, `d08-s3` "leve 3, pague 2") → moldura (título, telas, Tesouro anunciado) → slots 3 a 5 com pista em três degraus. As ferramentas vêm antes da luta; a medida vem antes das ferramentas. O player ainda não monta essa ordem (revisão m, P0-1): é trabalho de J6.

`d08-s3` deixou de prometer "pode pular o Guardião". Esse texto é da interface (RF-44), não da Microlição.

**Slot 5.** Concordo com m §4.1. "Leve 3, pague 2" é quantidade × preço. `mult_decomposicao@2` (N2, dentro da Dificuldade 2) treina isso com preço quebrado ("2 × R$ 4,90 = 2 × R$ 5 − R$ 0,20"). Troco não tem relação com promoção; volta pela Revisão espaçada quando estiver devido. Ficam 5 `knowledge` (RN-25). A soma de §9.2 e §9.5 (2 + 2 + 2 = 6) está errada; pedido a n: "1 gerado de revisão (decomposição)".

**Moldura e Tesouro.** A moldura anunciava "40% de desconto" e um desconto sobre preço inflado, que nenhum Item pratica. Fica: "Pacote gigante!", "Leve 3, pague 2!" e "10% de desconto!". O Tesouro "Como ler uma promoção" fica com as três ferramentas praticadas: preço por quilo, conta do total no "leve 3, pague 2" (só vale se você ia usar os 3) e 10% de desconto. A frase "desconto sobre o preço de antes" sai até existir um Template que a pratique [hipótese: `desconto_preco_inflado`, N3, fase 2]. Pedido a n: ajustar a descrição da moldura em §9.5.

## 4. Pedidos

| A quem | O quê |
|---|---|
| n | RF-10 com a exceção do pré-teste a frio; RF-34 sem "aquecimento"; §9.2 e §9.5 do Dia 8 com 5 Itens e a moldura sem "desconto sobre preço inflado" |
| Engenheiro (J6) | Ordem do Dia 8 (§3); generalizar o Aquecimento (slots `pre`/`post` antes da Microlição) antes dos Dias 2 e 4 |
| c | Conferir o convite `d01-s0` e o Dia 8 com o painel de avaliadores |
| MAT, FIN, LS (E-25) | Revisar Dias 1 e 8 e o Tesouro; tudo continua `draft` |
