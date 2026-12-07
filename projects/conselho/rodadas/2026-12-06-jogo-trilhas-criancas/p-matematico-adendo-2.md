# Parecer (p) — Adendo 2 · Pontos levantados pela J11 e IJ-20

- **Papel:** matemático e educador matemático do conselho (p).
- **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`.
- **Pergunta respondida:** (b) `audience` final dos 9 Templates antigos e o caso `padrao_regra_dada@1` × teto de `child_6_9`; (c) ajustes feitos na J11 (`dobro_metade`, `repartir_igual`, estimativa com dinheiro); (d) Competências novas; (e) IJ-20 / E-37, `condicional_reciproca` (N4) no Dia 4 de Renovar a Mente.
- **Fontes lidas:** meu `p-matematico-adendo.md` (§1, §2, §3); `n-especificacao-revisao-3-1.md` §7.3 e RN-33, RN-137, RN-143; `n-especificacao-implementacao.md` (Revisão 3.1) RN-136, IJ-20, E-37, §9.2 (Dia 4), RF-34; `p-matematico.md` §2 (tabela de níveis) e §10 (q9). Código: `packages/items/src/registry.ts`, `templates.property.test.ts` (`ceilingViolations`), `templates/pattern-with-given-rule.v1.ts`, `double-and-half.v1.ts`, `equal-sharing.v1.ts`, `estimation.ts`, `estimation-decimals.v1.ts`; `content/templates/meta.yaml`; `content/competencies.yaml`.
- **Conferência feita:** rodei o teto de RN-143 (cópia da função do teste, fora do repositório) em 10.000 Sementes de cada versão registrada. Resultado na §1.2.
- **Esta peça complementa** `p-matematico-adendo.md`; onde divergirem, vale esta.

---

## 0. Decisões em 7 linhas

1. **O fator 10 não conta como "fator de dois algarismos"** (nem 100). Multiplicar por 10 é valor posicional, não conta de multiplicação. `padrao_regra_dada@1` fica com `child_6_9`, como na 3.1 §7.3.
2. **`audience` dos 9 antigos:** igual ao meu adendo §2 e à 3.1 §7.3, sem mudança. `mult_decomposicao@1` (retirada) declara lista vazia.
3. **`dobro_metade@1` sem o modo ×5:** aceito.
4. **`repartir_igual@1` às vezes sem sobra:** aceito; é de propósito e é necessário.
5. **Estimativa com dinheiro em duas casas (RN-33):** aceito; RN-33 prevalece sobre os exemplos informais do meu adendo.
6. **Competências:** aceito `estimativa.ordem_de_grandeza`, `padrao.numeros_figurados` e `divisao.repartir`; troco `calculo.dobro_metade` por `numeros.dobro_metade`.
7. **IJ-20:** Renovar a Mente **fica em Dificuldade 2** e `condicional_reciproca` **fica no Dia 4**. A regra de faixa de RN-136 não se aplica a slots com `assessment_role ≠ none`. Rejeito o Padrão (Dificuldade 3) e a alternativa (tirar o Template).

---

## 1. (b) `audience` dos Templates antigos

### 1.1 `padrao_regra_dada@1` e o fator 10

O caso: a Semente 61 explica "Em 10 semanas: 10 × R$ 30,00 = R$ 300,00". O teste de RN-143 conta 10 e 30 como dois fatores de dois algarismos e reprova a versão para `child_6_9`.

**Decisão: o teto muda, a versão não.** No texto de RN-143, `child_6_9`:

> "no máximo um fator de dois algarismos numa multiplicação; **10 e 100 não contam** (multiplicar por 10 ou por 100 é valor posicional)."

Por quê:
- O que o teto quer barrar é a conta de dois algarismos por dois algarismos, como 12 × 34, que exige algoritmo ou decomposição dupla. "10 × 30" a criança resolve acrescentando um zero, ou somando 30 dez vezes. É matéria de valor posicional, anterior à tabuada completa [V BNCC, 3º e 4º ano; professora dos anos iniciais, FJ-08].
- O Item não pede a multiplicação: a regra está no texto, e a criança pode somar semana a semana. O "×" aparece só na explicação.
- O teto é [H] e foi escrito por mim. Corrigir uma régua que mediu o que não queria é mais honesto que tirar a Faixa de uma versão que serve, e evita mexer nas Trilhas: `padrao_regra_dada` está em Pedrinhas D3 e D4.
- A versão está travada (`lock.json`). Mudar o teste não muda o gerador.

**Para b:** em `ceilingViolations`, ao contar fatores de `child_6_9`, ignorar 10 e 100. Fixtures: "10 × 30" passa; "12 × 34" continua falhando; "10 × 100" passa (valor ≤ 1.000 já é outra regra). Na minha conferência, com essa troca `padrao_regra_dada@1` passa em `child_6_9` nas 10.000 Sementes (sem ela, 3.603 textos falhavam, todos com o fator 10).

**O que a regra não muda:** o `audience` é teto **e** juízo. Passar no teste é necessário, não suficiente. `mult_decomposicao_inteiros` passa no teto numérico de `child_6_9` e continua fora dessa Faixa, por juízo (adendo §2: 6 × 49 pede estratégia que não peço aos 8). O mesmo vale para `porcentagem_ancora`, que passa no teto numérico e fica fora porque porcentagem não é conteúdo de 8 e 9 anos.

### 1.2 Conferência do teto (10.000 Sementes por versão)

| Versão | `child_6_9` (teto atual) | `child_6_9` (10 e 100 isentos) | `child_10_12` |
|---|---|---|---|
| `valor_posicional@1` | falha: acima de 1.000 | falha | passa |
| `troco_completar@1` | falha: centavos | falha | passa |
| `adicao_compensacao@1` | passa | passa | passa |
| `mult_decomposicao@1` | falha: centavos | falha | passa |
| `mult_decomposicao@2` | falha: centavos | falha | passa |
| `padrao_regra_dada@1` | falha: fator 10 | **passa** | passa |
| `raciocinio_inverso@1` | passa | passa | passa |
| `condicional_reciproca@1` | falha: boleto e multa | falha | falha: boleto e multa |
| `preco_por_unidade@1` | falha: centavos | falha | passa |
| `porcentagem_ancora@1` | passa | passa | passa |

Toda Faixa que dou abaixo passa no teste; nenhuma Faixa que nego depende só do teste.

### 1.3 `audience` final dos 9 Templates antigos

| Versão | `audience` | Constante em `registry.ts` |
|---|---|---|
| `valor_posicional@1` | `child_10_12`, `teen_13_17`, `adult` | `FROM_10` |
| `troco_completar@1` | `child_10_12`, `teen_13_17`, `adult` | `FROM_10` |
| `adicao_compensacao@1` | as quatro | `ALL_BANDS` |
| `mult_decomposicao@1` (retirada) | **nenhuma** (`[]`) | — |
| `mult_decomposicao@2` | `child_10_12`, `teen_13_17`, `adult` | `FROM_10` |
| `padrao_regra_dada@1` | as quatro (com §1.1) | `ALL_BANDS` |
| `raciocinio_inverso@1` | as quatro | `ALL_BANDS` |
| `condicional_reciproca@1` | `teen_13_17`, `adult` | nova (`FROM_13`) |
| `preco_por_unidade@1` | `child_10_12`, `teen_13_17`, `adult` | `FROM_10` |
| `porcentagem_ancora@1` | `child_10_12`, `teen_13_17`, `adult` | `FROM_10` |

- **`mult_decomposicao@1` com lista vazia, não indefinida.** Ela é retirada: nenhum Dia aponta para ela. Lista vazia declara isso e permite um teste simples: "toda versão registrada declara `audience`". Com `[]`, a regra ⊇ reprova qualquer Dia que a use, o que reforça RN-34b.
- `condicional_reciproca@1` fala de boleto e multa: fora de toda Faixa de menor (RN-143, contexto proibido). Serve a `teen_13_17` porque 13–17 não tem teto além de RN-33, e o contexto não é proibido para essa Faixa.
- Depois disso, `templateAudience` não devolve mais `undefined` para versão registrada. Peço a b que o teste de registro passe a exigir `audience` em toda versão.

---

## 2. (c) Ajustes da J11

### 2.1 `dobro_metade@1` sem o modo ×5

**Aceito.** "Vezes 5 = metade de vezes 10" é boa estratégia, mas não é dobro nem metade: é uma terceira Competência. O v1 ficou coeso: metade de pares de 12 a 98 e dobro de 15 a 49 com "vai um". Os distratores têm nome e causa (`dobrou_em_vez_de_dividir`, `dividiu_cada_algarismo` só com dezena ímpar, `esqueceu_o_vai_um`, `dividiu_em_vez_de_dobrar`); conferi as contas.

Nota: com a isenção de §1.1, "10 × 14" passaria no teto. Isso **não** reabre o ×5 no v1 (versão travada). Se o piloto pedir, o ×5 entra como Template próprio na fase 2 [H].

### 2.2 `repartir_igual@1` às vezes sem sobra

**Aceito, e é necessário.** A sobra é sorteada de 0 a divisor − 1; em 10.000 Sementes, 3.265 (33%) saem sem sobra. Se toda conta tivesse sobra, a criança aprenderia que "sempre sobra", e o distrator `ignorou_sobra` perderia a função. É a mesma lógica da estimativa com metade das contas certas (adendo §3).

Achado menor, sem ação no v1: quando não há sobra e cada um ganha exatamente o número de pessoas (ex.: 4 × 4 = 16), o Item tem só 2 opções. Acontece em 214 de 10.000 Sementes (2,1%). Chance de acerto no chute sobe para 50% nesses casos. Se houver `repartir_igual@2`, acrescentar um terceiro distrator nesse caso (por exemplo, `sobrou_demais` com duas rodadas a menos).

### 2.3 Estimativa com dinheiro em duas casas

**Aceito.** RN-33 diz "valores monetários sempre com duas casas", sem exceção; meu exemplo "quase R$ 5; 6 × 5 = 30" era informal e perde. A saída real ("R$ 4,90 é quase R$ 5,00; 3 × R$ 5,00 = R$ 15,00") lê bem. O distrator de ordem de grandeza ("quase R$ 50,00") também lê bem. `estimativa_decimais` é só de 10 anos para cima, então os centavos não esbarram em `child_6_9`. `estimativa_inteiros` não usa dinheiro e passa no teto de `child_6_9`.

---

## 3. (d) Competências novas

O padrão de `content/competencies.yaml` é `<tema>.<habilidade>`, com o tema sendo assunto ou operação (`numeros`, `soma`, `multiplicacao`, `padrao`…).

| Código | Decisão | Rótulo proposto | Templates |
|---|---|---|---|
| `estimativa.ordem_de_grandeza` | **Aceito** (da spec) | "Isso faz sentido?" | `estimativa_inteiros@1`, `estimativa_decimais@1` (uma Competência; o nível vem da versão) |
| `padrao.numeros_figurados` | **Aceito** | "Pedrinhas que formam figuras" | `numeros_figurados@1` |
| `calculo.dobro_metade` | **Ajustado para `numeros.dobro_metade`** | "Dobro e metade" | `dobro_metade@1` |
| `divisao.repartir` | **Aceito** | "Repartir em partes iguais" | `repartir_igual@1` |

- **Por que não `calculo.`:** criaria um tema que só uma Competência usa, e "cálculo" serve a quase todas (soma por compensação também é cálculo mental). Dobro e metade são relações entre números, não uma operação só (dobro é ×2, metade é ÷2); `numeros` já guarda sentido de número (`numeros.valor_posicional`).
- **Por que `padrao.numeros_figurados` separado de `padrao.regra_dada`:** a habilidade é outra (crescimento de figura: quadrado, triângulo), e Pedrinhas precisa de uma Competência nova por Dia (adendo §4.2).
- **`divisao`** é tema novo, par de `multiplicacao`; vai receber mais Templates na fase 2.
- **`mult_decomposicao_inteiros@1`** usa a Competência existente `multiplicacao.decomposicao`, como `mult_decomposicao@2`. Não crio outra: a habilidade é a mesma, e o nível vem da versão.
- Os rótulos são de partida; confirmar com a professora dos anos iniciais (FJ-08) e com a revisão de linguagem simples.

---

## 4. (e) IJ-20 / E-37 · `condicional_reciproca` (N4) no Dia 4

### 4.1 O problema

Renovar a Mente tem Dificuldade 2 (N0 a N3, BJ-4). O Dia 4 usa `condicional_reciproca@1`, N4, como q9 do pré-teste (slot `pre`). Dificuldade 3 (N2 a N6) recusaria o N0 do Dia 1. O Padrão da spec: RN-136 vira regra só de teto e a Trilha vai para Dificuldade 3. A alternativa: tirar o Template do Dia 4.

### 4.2 O nível está certo

N4 não é engano de classificação. Na minha tabela (`p-matematico.md` §2), N4 é "Lógica e incerteza: conectivos, contrapositiva × recíproca". Afirmar o consequente é exatamente isso. Criar `condicional_reciproca@2` com N3 seria rotular errado para passar no build.

### 4.3 Por que rejeito as duas saídas

- **Dificuldade 3 (Padrão):** "Indo longe" é o rótulo errado para a Trilha de entrada de quem a escola deixou para trás. A Dificuldade serve para recomendar (RN-136); com 3, a recomendação afastaria justamente o público de Renovar a Mente. O rótulo não aparece na Região adulta hoje, mas a recomendação usa o número. E o motivo seria um único Item de medida.
- **Tirar o Template do Dia 4:** o Dia 4 é "Golpes de Pix e do falso parente + se… então não é então… se". A lógica condicional é o núcleo do Dia, e q9 é um dos 10 Itens do pré e pós-teste (RF-34). Sem ela, o par pré × pós perde a única medida de lógica, e a ponte N4 ↔ golpes (meu §2) some.

### 4.4 Decisão

O pré e pós-teste é um **instrumento fixo** que vai de N0 a N4 de propósito: mede até o teto, não ensina na faixa (meu §10: "o diagnóstico passa a ser o teto, não o piso"). A faixa da Dificuldade governa a progressão de ensino, não a régua de medida.

**Texto proposto para RN-136 (acréscimo):**

> "A faixa de níveis da Dificuldade vale para os slots com `assessment_role: none`. Slots com `assessment_role` `pre` ou `post` (RF-34) ficam fora dela: são o instrumento fixo de medida, de N0 a N4. Esses slots continuam sob a regra ⊇ de `audience` (RN-128, RN-137), RN-33 e RN-143."

Consequências:
- Renovar a Mente **fica em Dificuldade 2**. `condicional_reciproca@1` **fica no Dia 4**, como q9 `pre`.
- A faixa de RN-136 **mantém o piso**. Nada pede tirá-lo agora; o piso segue [H] até P9.
- A exceção não vaza para Trilha de criança: slots `pre`/`post` só existem em `renovar-a-mente` (RF-34; 3.1 §7.1 proíbe `pre`/`post` em Raciocínio), e o `audience` de `condicional_reciproca` (`teen_13_17`, `adult`) já é barrado por ⊇ em qualquer Trilha com criança.
- Se o Dia 4 quiser Itens de **ensino** de lógica gerados por Template (não `pre`), eles precisam de um Template N3 ou menor. Hoje os 3 Itens de ensino do Dia 4 são autorais, então nada muda [V com n na grade de §9.2].

**Para b (regra do `content:check`):** antes de comparar o `level` com a faixa da Dificuldade, filtrar os slots por `assessment_role = none`. Fixtures:
1. Slot N4 com `assessment_role: pre` em Trilha de Dificuldade 2: **passa**.
2. O mesmo slot com `assessment_role: none`: **falha**.
3. Slot `pre` em Trilha que não é `renovar-a-mente`: **falha** (regra já existente; manter a fixture).
4. Slot `pre` com Template cujo `audience` não contém a Faixa da Trilha: **falha** (⊇ continua valendo).

**Pedido a n:** fechar E-37 e IJ-20 com este texto; retirar de RN-136 o Padrão "só teto + Dificuldade 3" e a alternativa; registrar em `trilhas-e-catalogo.md` (b).

---

## 5. Pedidos

| A quem | O quê |
|---|---|
| b (código, J11) | `AUDIENCE` dos 9 antigos conforme §1.3; teste "toda versão registrada declara `audience`"; isenção de 10 e 100 em `ceilingViolations` com as fixtures de §1.1; filtro `assessment_role = none` na regra de faixa de RN-136 com as 4 fixtures de §4.4; `competency` dos 6 novos em `meta.yaml` e as 4 Competências de §3 em `competencies.yaml` |
| n | RN-143 com a isenção de §1.1; RN-136 com o acréscimo de §4.4; fechar E-37 e IJ-20 |
| o | Conferir que a exceção de `assessment_role` não abre brecha para Trilha com menor |
| Professora dos anos iniciais (FJ-08) | Validar a isenção do fator 10 e os rótulos de §3 [V BNCC] |
