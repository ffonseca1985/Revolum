# Parecer (p) — Adendo · Público dos Templates, cobertura e Raciocínio para o teste familiar

- **Papel:** matemático e educador matemático do conselho (p).
- **Data:** 06/12/2026. Rodada `2026-12-06-jogo-trilhas-criancas`.
- **Pergunta respondida:** com FJ-02 (filha de 8, sobrinhas de 10 e 13; ninguém abaixo de 8), qual o público (`audience`) e o nível de cada Template; qual a regra de cobertura entre Template e Trilha; o que fazer com `estimativa_faz_sentido`; como compor Raciocínio Dificuldade 1 e Dificuldade 2; e se a pista do Guardião contamina o pré-teste do Dia 8.
- **Fontes lidas:** meu parecer `p-matematico.md` desta rodada (§2.2, §4, §5, §6, §8); `o-engenheiro-verificacao.md` §0, BJ-3, IJ-1, IJ-2, §3; `n-especificacao-revisao-3.md` RF-44, RN-110, RN-124, RN-126, RN-128, RN-129, RN-136, RN-137, §10.1 a §10.3, J11, lista de cortes; `n-especificacao-implementacao.md` (2.1) RF-34 e §9.2 (Dias 1 e 8), §7.1 (`lesson_slot`, `answer`); código `packages/items/src/template.ts` e os 9 arquivos de `templates/`; `content/templates/meta.yaml`.
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. [H] hipótese, [V] conferir, [F] fundador.
- **Esta peça complementa** `p-matematico.md`; onde divergirem, vale este adendo.

---

## 0. Decisões em 6 linhas

1. **Cobertura: leitura (a), ⊇.** O `audience` de cada versão de Template usada num Dia contém **todas** as Faixas do `audience` da Trilha. A Faixa do Perfil nunca escolhe Item. Uma Trilha tem uma só sequência de Dias para todas as suas Faixas.
2. **Faixas diferentes pedem Trilhas diferentes, não Dias por faixa.** Raciocínio vira duas Trilhas: **D1 "Primeiros passos"** `[child_6_9, child_10_12]` e **D2 "Caminhando"** `[child_10_12, teen_13_17, adult]`. A sobrinha de 13 entra na D2. A de 10 vê as duas. A D2 é a "versão adulta de Raciocínio" e sai da lista de cortes.
3. **`numeros_figurados` volta**, com `audience` das quatro Faixas, e entra nas duas Trilhas. Pitágoras precisa das pedrinhas.
4. **`estimativa_faz_sentido` vira dois códigos de nível único:** `estimativa_inteiros` (N1) e `estimativa_decimais` (N2), com núcleo puro compartilhado.
5. **`valor_posicional` e `troco_completar` (v1) ganham `child_10_12`, não `child_6_9`.** O motivo é numérico e testável: milhar com "R$ …,00" e centavos ",50" passam da faixa que proponho para 8–9.
6. **Pista e pré-teste: sim, contamina.** Correção: os dois slots `pre` do Dia 8 vão para um aquecimento **antes** da moldura do Guardião, e em todo slot com `assessment_role ≠ none` a pista só aparece depois da primeira resposta.

---

## 1. Regra de cobertura (resolve BJ-3, item 1)

**Texto proposto para RN-128 (linha "Template") e RN-137:**

> Para cada slot gerado de um Dia de Trilha, o `audience` da versão do Template contém todas as Faixas do `audience` da Trilha (⊇). A Faixa do Perfil ativo nunca escolhe Template, versão nem Semente. Quando uma Faixa precisa de outro conteúdo, isso é outra Trilha (outra célula da matriz), nunca um Dia por faixa.

Por quê:
- A leitura (b), Item escolhido pela Faixa em tempo de execução, faria a mesma Parada ter matemática diferente por idade. Isso fere AJ-21 e torna o Domínio da Competência incomparável entre Perfis.
- Com (a), o `content:check` decide tudo em tempo de build, e o pack é idêntico para todos (mesma lógica de I11).

**O que o `audience` do Template quer dizer:** "o contexto e a **faixa numérica** desta versão servem a estas Faixas". Para não ficar só no gosto do Revisor, cada Faixa tem um teto verificável nos testes de propriedade (10.000 Sementes), em J11:

| Faixa no `audience` | Teto numérico da versão [H, calibrar no teste] |
|---|---|
| `child_6_9` (8 e 9 anos) | Inteiros até 1.000; dinheiro só em reais inteiros (centavos `,00`); no máximo um fator de dois algarismos numa multiplicação |
| `child_10_12` | Até 10.000; centavos permitidos; porcentagem só 10%, 25%, 50% |
| `teen_13_17`, `adult` | Sem teto além de RN-33 |

Contexto proibido para qualquer Faixa de menor: boleto, multa, crédito, parcelamento, golpe (este segue RN-128).

---

## 2. Público e nível de cada Template

Legenda: ● serve; — não serve nesta versão. "Uso no teste" refere-se às Trilhas de §4.

| Template | Nível | 8–9 | 10–12 | 13–17 | Adulto | Motivo (curto) | Uso no teste |
|---|---|---|---|---|---|---|---|
| `valor_posicional@1` | N0 | — | ● | ● | ● | Valores de R$ 1.010,00 a R$ 9.900,00: passa do teto de 8–9 | D2 Dia 1 |
| `troco_completar@1` | N0 | — | ● | ● | ● | Preço sempre termina em ,50: centavos fora do teto de 8–9 | D2 Dias 1 e 2 |
| `adicao_compensacao@1` | N1 | ● | ● | ● | ● | Dois algarismos + dois, sem contexto; cabe aos 8 [V BNCC 2º–3º ano] | D1 Dia 1; D2 Dia 2 |
| `mult_decomposicao@1` | N1 | — | — | — | — | Retirada (J1) | — |
| `mult_decomposicao@2` | N2 | — | ● | ● | ● | Decimal (R$ 4,90) | D2 Guardião |
| `padrao_regra_dada@1` | N1 | ● | ● | ● | ● | Máximo R$ 500,00, sempre `,00`; regra no texto; "guardar toda semana" serve à mesada | D1 Dia 3; D2 Dia 4 |
| `raciocinio_inverso@1` | N1 | ● | ● | ● | ● | Múltiplos de R$ 5, sempre `,00`; total até R$ 155,00 (gasto ≤ R$ 60, sobra ≤ R$ 95, no código); feira e mercado servem a todos | D1 Dias 5 e 6; D2 Dias 5 e 6 |
| `condicional_reciproca@1` | N4 | — | — | ● | ● | Boleto e frete; N4 fica fora das Dificuldades 1 e 2 | Não entra |
| `preco_por_unidade@1` | N2 | — | ● | ● | ● | Preço por quilo com centavos | D2 Dia 5 e Guardião |
| `porcentagem_ancora@1` | N2 | — | ● | ● | ● | Só 10%, preços até R$ 200; roupas e panela servem a 10–12 | D2 Dia 5 |
| `dobro_metade` (novo) | N1 | ● | ● | ● | ● | Inteiros; contexto neutro (pães, lápis) | D1 Dias 2 e 3 |
| `repartir_igual` (novo) | N1 | ● | ● | ● | ● | Divisor de 2 a 5, dividendo até 50 | D1 Dias 4 e 5 |
| `estimativa_inteiros` (novo) | N1 | ● | ● | ● | ● | Ver §3 | D1 Dias 5 e 6; D2 Guardião (se `estimativa_decimais` faltar) |
| `estimativa_decimais` (novo) | N2 | — | ● | ● | ● | Ver §3 | D2 Guardião |
| `mult_decomposicao_inteiros` (novo) | N1 | — | ● | ● | ● | 6 × 49: fator de dois algarismos com estratégia; passa do que peço aos 8 | D2 Dia 3 |
| `numeros_figurados` (novo) | N1 | ● | ● | ● | ● | Ver abaixo | D1 Dias 1, 2 e 6; D2 Dia 4 |
| `amigos_do_dez` (novo) | Nm | ● | — | — | — | Completar 10 e 100 é conteúdo de 6–7 anos; aos 8 é fácil demais [H] | Fora (fase 2) |
| `agrupar_dezenas` (novo) | Nm | ● | — | — | — | idem | Fora (fase 2) |
| `area_quadradinhos` (novo) | N1 | ● | ● | ● | ● | Grade até 10 × 10 | Fora (fase 2) |
| `perimetro_cerca` (novo) | N1 | ● | ● | ● | ● | Lados inteiros até 20 | Fora (fase 2) |
| `tabuada_arranjo` (novo) | N1 | ● | ● | ● | ● | Fileiras × colunas até 10 × 10 | Fora (fase 2) |
| `ler_grafico_barras` (novo) | N1 | ● | ● | ● | ● | Versão N1: contagem até 50, "quantos a mais" | Fora (fase 2) |
| `parcelado_diferenca` (Dia 9) | N3 | — | — | ● | ● | Crédito: fora para menor de 13 | Renovar a Mente, Dia 9 |

Observações:
- As mudanças nos 9 existentes são **só de `meta.yaml`** (RN-137: `audience` não muda código nem `lock.json`). Nenhum enunciado atual precisa mudar para as Faixas marcadas.
- **`numeros_figurados`, especificação mínima:** formas quadrado e triângulo; lados de 2 a 6 (máximo 36 pedrinhas); mostra as figuras 1 a *k* e pergunta pela figura *k* + 1 ou *k* + 2; a regra vem no texto ("cada lado tem uma pedrinha a mais") ou como escolha entre regras, nunca adivinhada (p original §1 item 4). Distratores: `contou_so_o_lado` (*n*), `somou_em_vez_de_multiplicar` (2*n*), `parou_uma_figura_antes`. Os `params` carregam forma e lado; o player desenha as pedrinhas em SVG a partir dos `params`. Sem desenho pronto, o texto "1, 4, 9, 16…" basta para o teste. Nada de "número perfeito", "sagrado" nem "seu número" (checklist de Pitágoras, p §7.2).
- Para 8–9 **sem** `valor_posicional` e `troco_completar`, a fase 2 pode criar `troco_inteiros` (notas de R$ 2 a R$ 20, preço inteiro) e `valor_posicional` v2 até 999. Não entram no teste.

---

## 3. `estimativa_faz_sentido` (resolve BJ-3, item 2)

**Decisão: dois códigos, cada um com um `level`.** Não duas versões do mesmo código: no nosso `lock.json`, uma versão nova substitui a anterior (foi o caso de `mult_decomposicao@2`, que aposentou a @1). Duas versões vivas com níveis diferentes confundiriam esse contrato.

| Código | Nível | Item | Exemplo | Resposta |
|---|---|---|---|---|
| `estimativa_inteiros` | N1 | `choice` com razão (3 opções) | "Lia somou 48 + 31 e achou 709. Faz sentido?" | "Não: 48 + 31 fica perto de 50 + 30 = 80" |
| `estimativa_decimais` | N2 | idem | "Ana disse que 6 pacotes de R$ 4,90 dão R$ 294,00. Faz sentido?" | "Não: R$ 4,90 é quase R$ 5; 6 × 5 = 30" |

- Competência compartilhada: `estimativa.ordem_de_grandeza`. O Domínio é por Competência; o nível de cada slot vem da versão.
- Gerador: metade das Sementes traz a conta **certa** (resposta "Sim, faz sentido: fica perto de …"), metade traz um erro de ordem de grandeza (juntou os algarismos, esqueceu ou trocou a vírgula). Sem isso, a pessoa aprende que a resposta é sempre "não".
- Distratores: `aceitou_sem_conferir` ("Sim" quando está errada), `recusou_conta_certa` ("Não" quando está certa), `razao_errada` (diz "não", mas com a estimativa errada).
- Núcleo puro único; os dois códigos só mudam o gerador de parâmetros. `estimativa_inteiros` respeita o teto de 8–9 (§1).
- Ordem de autoria em J11: `estimativa_inteiros` antes de `estimativa_decimais`.

---

## 4. Raciocínio no teste familiar

### 4.1 Duas Trilhas, um Guia

| Trilha | `audience` | Dificuldade | Níveis usados | Quem do teste |
|---|---|---|---|---|
| `raciocinio-pedrinhas` · "Primeiros passos" | `[child_6_9, child_10_12]` | 1 | N1 (Nm disponível, sem uso no teste) | Filha de 8; sobrinha de 10 |
| `raciocinio-caminhos` · "Caminhando" | `[child_10_12, teen_13_17, adult]` | 2 | N0 a N2 | Sobrinha de 13; sobrinha de 10 por escolha; qualquer adulto |

- Pitágoras é o Guia das duas Regiões. O Protagonista também.
- Resolve IJ-1: a jovem de 13 tem uma Trilha que é dela, sem infantilizar (RN-139 item 10). "Isso está difícil" na D2 cai nos Dias 1 e 2, que são N0. A sobrinha de 10 tem para onde ir quando D1 ficar fácil.
- A filha de 8 não tem próxima Trilha no teste. Repetir com Sementes novas basta; se ela pedir mais, é achado para a fase 2 [H].
- **Convite, não Missão, nas duas.** A D2 contém Faixas de menor e de adulto. Para a Trilha não variar por Perfil, seus Dias usam `invitation` (RN-129), não `mission`. O adulto ganha Raízes em Renovar a Mente. Pedido a n: estender RN-129 para "Trilha cujo `audience` contém alguma Faixa de menor".
- Guardião das duas: enigma, nunca golpe (FJ-22). `topics: [dinheiro]` é permitido; `golpe`, não.
- Falas de Guia nas duas pedem assinatura com `child_specialist` (RN-128), porque as duas têm menor.

### 4.2 D1 "Primeiros passos" (8–12): Trecho 1

Cada Dia: 3 Itens `knowledge` (RN-25), uma Competência nova e uma retomada.

| Dia | Tema (Pitágoras) | Slots |
|---|---|---|
| 1 | "Pedrinhas que contam" | `numeros_figurados` ×2, `adicao_compensacao` ×1 |
| 2 | "Dobrar o jardim" | `dobro_metade` ×2, `numeros_figurados` ×1 |
| 3 | "A regra que cresce" | `padrao_regra_dada` ×2, `dobro_metade` ×1 |
| 4 | "Partes iguais" | `repartir_igual` ×2, `padrao_regra_dada` ×1 |
| 5 | "Voltar pelo caminho" | `raciocinio_inverso` ×2, `estimativa_inteiros` ×1 |
| 6 · **Guardião-enigma** "O jardim que não fecha a conta" | Conferir a conta de alguém | `estimativa_inteiros` ×1, `numeros_figurados` ×1, `repartir_igual` ×1, `raciocinio_inverso` ×1 |

- Guardião: só Competências já vistas no Trecho, em cenário novo (p §8). Tesouro fixo por concluir, mesmo só com "Não sei" (RF-44 CA5).
- Se `repartir_igual` não ficar pronto: Dia 4 = `dobro_metade` ×1 + `padrao_regra_dada` ×2; no Guardião, troque por `dobro_metade`.
- Mínimo para a D1 existir: `numeros_figurados`, `dobro_metade`, `estimativa_inteiros` + 3 existentes.

### 4.3 D2 "Caminhando" (13+, adulto, e 10–12 por escolha): Trecho 1

| Dia | Tema | Slots |
|---|---|---|
| 1 | "O lugar de cada algarismo" | `valor_posicional` ×2, `troco_completar` ×1 |
| 2 | "Arredondar e devolver" | `adicao_compensacao` ×2, `troco_completar` ×1 |
| 3 | "Quebrar para multiplicar" | `mult_decomposicao_inteiros` ×2, `adicao_compensacao` ×1 |
| 4 | "Pedrinhas e regras" | `numeros_figurados` ×2, `padrao_regra_dada` ×1 |
| 5 | "Partes de um todo" | `porcentagem_ancora` ×1, `preco_por_unidade` ×1, `raciocinio_inverso` ×1 |
| 6 · **Guardião-enigma** "A feira dos números" | Conferir e escolher | `estimativa_decimais` ×1, `mult_decomposicao@2` ×1, `preco_por_unidade` ×1, `raciocinio_inverso` ×1 |

- Sem Template novo, a D2 já roda com: Dia 3 usando `mult_decomposicao@2` no lugar de `mult_decomposicao_inteiros`; Dia 4 com `padrao_regra_dada` ×2 + `adicao_compensacao` ×1; Guardião com `estimativa_inteiros` ou sem estimativa (4º slot = `troco_completar`). É a opção mais barata do teste.
- Nenhum slot `pre`/`post` nas Trilhas de Raciocínio (RF-34: o pré-teste é só de `renovar-a-mente`).

### 4.4 Ordem de autoria em J11 e lista de cortes

Ordem: (1) `estimativa_inteiros`, (2) `numeros_figurados`, (3) `dobro_metade`, (4) `repartir_igual`, (5) `mult_decomposicao_inteiros`, (6) `estimativa_decimais`.
Lista de cortes de n §11.5, nova ordem proposta: (1) Perguntar; (2) `estimativa_decimais` e `mult_decomposicao_inteiros` (a D2 tem substitutos); (3) `repartir_igual`; (4) RF-51 para 13–17; (5) arte final. **Saem da lista** `numeros_figurados` e a D2 (versão adulta de Raciocínio).

---

## 5. Pista do Guardião e pré-teste do Dia 8 (IJ-2)

**Diagnóstico: contamina, por dois caminhos.**
1. **Pista antes da primeira resposta** (o ponto de o). Só a primeira resposta é gravada (2.1, B3). Se ela vier depois de "Me dá uma pista", não mede o ponto de partida.
2. **A moldura também ensina** (ponto que acrescento). "A promoção que engana" e telas de abertura sobre o "leve 3, pague 2" que sai mais caro por quilo entregam o método antes de `preco_por_unidade` e `porcentagem_ancora`. O Dia 1 mede a frio e o Dia 21 mede sem moldura. O Dia 8 mediria com aviso. A comparação pré × pós deixa de ser entre formas paralelas.

**Correção (as duas juntas):**
- **(a) Regra geral, todo slot com `assessment_role ≠ none`, em qualquer Dia:** "Me dá uma pista" só aparece depois de gravada a primeira resposta, inclusive "Não sei". Depois disso, pista, explicação e "Tentar de novo" seguem normais e locais. Teste em J6 (como pediu o): no slot `pre`, o botão de pista não existe antes da primeira resposta.
- **(b) Dia 8: aquecimento antes da moldura.** Os dois slots `pre` (`preco_por_unidade` q6 e `porcentagem_ancora` q7) abrem o Dia como "Duas contas antes do Guardião", sem título nem telas da moldura e sem Microlição antes. Depois abre o `boss_frame` com novas Sementes dos mesmos Templates (`assessment_role: none`) e os 2 de revisão (troco e decomposição). Versão curta: os 2 `pre` + 2 Itens da moldura.
- **Mudança no modelo:** `boss_frame.starts_at_slot` (o primeiro slot dentro da moldura). Regra do `content:check`: num Dia com `boss_frame`, todo slot `pre` fica antes de `starts_at_slot`. Fixture que falha: slot `pre` dentro da moldura. Pedido a n (RF-44 e §10.2) e a b (campo no pack).
- **O que não resolve e fica registrado:** quem pula o Guardião já respondeu o aquecimento, então (b) também reduz dado faltante. Quem não chega ao Dia 8 continua sem pré de q6 e q7; a análise por Item de RF-34 CA3 já trata isso. Pré de q6/q7 tende a vir de quem persistiu até o Dia 8, o que enviesa para cima [H]; relatar o *n* por Item.

---

## 6. Pedidos

| A quem | O quê |
|---|---|
| n (rodada 6b) | Texto de RN-128/RN-137 (§1); tetos por Faixa (§1); duas Trilhas de Raciocínio em §10.1 (§4.1); §10.3 com a tabela de §2; RN-129 estendida; RF-44 e §10.2 com aquecimento e `starts_at_slot` (§5); nova lista de cortes (§4.4) |
| b | `boss_frame.starts_at_slot` no pack; teto por Faixa como teste de propriedade em `@evolum/items` |
| o | Conferir que a cobertura ⊇ com as duas Trilhas passa no `content:check` sem exceção |
| Professora dos anos iniciais (FJ-08) | Validar o teto de 8–9 e os enunciados da D1 [H, V BNCC] |
