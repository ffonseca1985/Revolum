# p · Revisão matemática do Trecho 1 das seis Regiões novas

- **Papel:** p, matemático e educador matemático do conselho Evolum.
- **Data:** 19/12/2026.
- **Pergunta respondida:** os números, as contas e os Itens do Trecho 1 escrito hoje estão certos? A dificuldade cabe na Dificuldade de cada Trilha?
- **Fontes lidas:** `content/days/{negociar,empresa}/01–06.yaml` (tudo); `content/days/{conexoes,nova_alianca}/01–06.yaml`, `content/days/{dez_palavras,alianca}/01–03.yaml` (Itens, moldura e pistas); `content/treasures/{ficha-de-preparo-de-reuniao,painel-do-dono}.yaml`; `content/missions/d0*.{negociar,empresa}_*.yaml` (só os números); `content/paths/*.yaml` (`difficulty`); `packages/content/src/domain/rules.ts` (`DIFFICULTY_LEVELS`, `difficultyLevelIssues`); `packages/content/src/domain/schemas.ts` (Item autoral, `bossFrameSchema`); `packages/items/src/templates/*` (forma e nível dos Templates); `p-matematico.md` §2 (N0–N6); spec RN-32 e RN-136; rodada `00-pergunta-e-decisoes.md`; propostas 12 §7 e 14 (Templates pedidos).
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. [H] hipótese; [V] conferir com Revisor; [F] decisão do fundador.
- **Não editei** nenhum arquivo de conteúdo nem de código. Os textos abaixo estão prontos para colar.

## 1. Diagnóstico honesto

1. **Nenhuma conta está errada e nenhum gabarito está errado.** Refiz as 22 contas dos Itens numéricos, as das molduras e das pistas, as das telas, dos Tesouros e das Missões de partida. Não há achado **B**.
2. **O problema está na coerência entre os Dias e no sentido das palavras.** O Guardião de Negócios usa números de clínica que contradizem o Dia 1. O Guardião de Empresa afirma que o caixa fica negativo "nos meses 2 e 3", mas ninguém faz a conta do mês 3. "Margem" tem dois sentidos nas duas Trilhas. E a conta do Dia 1 de Negócios trata faturamento como perda. Num conteúdo "de quem se prepara", esse é justamente o erro que um profissional não comete.
3. **O nível das contas fica abaixo da Dificuldade 3.** Quase todo Item numérico de `negociar` e `empresa` é N1: uma multiplicação ou uma subtração de números redondos. A Dificuldade 3 pede N2 a N6. O `content:check` não acusa nada, porque RN-136 só confere slot de Template (`difficultyLevelIssues` ignora `source: authored`). Não peço contas mais pesadas: o público precisa entrar. Peço **um passo de raciocínio a mais** por Dia com eixo M: arredondar para cima, comparar grupos, porcentagem, número negativo, prazo. Os Templates do §4 já nascem em N2 ou mais.
4. **RN-32 quase não se aplica hoje.** Os Itens são autorais. O Item `numeric` autoral não tem distrator, e só um Item de escolha (negociar d01 slot 1) tem `option_feedback` ligado a um erro. Nos Itens de escolha que dependem de conta, peço o `option_feedback` com o erro nomeado (achados N-08, E-06, E-07). Os erros nomeados de cada Template estão no §4.
5. **As pistas dos Guardiões estão bem feitas.** Nenhuma entrega a resposta no passo 1; o passo 3 resolve, como manda a moldura. Exceção: empresa d06 slot 3, em que o passo 2 praticamente entrega a resposta (E-01).

## 2. Contas refeitas

| Onde | Conta | Confere |
|---|---|---|
| negociar d01 slot 2 | 3 × 6.000 = 18.000 | sim |
| negociar d01 slot 3 | 18.000 − 9.000 = 9.000 | sim (mas ver N-01) |
| negociar d02 s3, slot 2 | 450 − 150 = 300 | sim |
| negociar d02 s4, slot 3 | 9.000 ÷ 300 = 30; lucro a partir da 31ª | sim |
| negociar d02 slot 4 | 40 × 300 = 12.000; 12.000 − 9.000 = 3.000; 10 × 300 = 3.000 | sim |
| negociar d05 slot 5 | 210 − 120 = 90 s | sim |
| negociar d06 slot 1 | 4 × 2 × 5.000 = 40.000 | sim (mas contradiz o Dia 1: N-02) |
| negociar d06 slot 2 | 32.000 − 14.000 = 18.000; 40.000 − 32.000 = 8.000 à frente | sim |
| Missão d02.negociar_numeros | preço 500 → margem 350 → 9.000 ÷ 350 = 25,7 → **26** visitas | a Missão não diz que se arredonda para cima (N-06) |
| empresa d01 slot 1 | 60 − 30 = 30 dias | sim |
| empresa d01 slot 2 | começo de março + 60 dias ≈ fim de abril ou começo de maio | aproximado (E-06) |
| empresa d01 slot 3 | 300.000 ÷ 3 = 100.000 | sim |
| empresa d02 slot 3 | 20.000 − 14.000 − 4.000 = 2.000 | sim |
| empresa d03 s2 alt, slot 1 | 5.000 + 3.000 − 2.500 − 4.000 = 1.500 | sim |
| empresa d03 slot 2 | 2 × 40.000 = 80.000 | sim |
| empresa d03 slot 3 | 3 × 12.000 = 36.000 | sim |
| Missão d03.empresa_fluxo | 5.000 − 1.000 por semana → zero na semana 5, **negativo na semana 6** | sim, e bate com a Descoberta ("sexta linha") |
| empresa d04 slot 1 | 50.000 − 30.000 − 12.000 = 8.000 | sim |
| empresa d04 slot 2 | 8.000 ÷ 50.000 = 16% | sim |
| empresa d04 s4, Painel do dono | saldo, entra, sai, vendas, a receber, margem, reserva = 7 | sim |
| empresa d06 (fluxo, mil reais) | m1 100 − 80 = 20; m2 −60; m3 −60 + 100 − 80 = −40; m4 60; m5 160; lucro 300 − 240 = 60; 100 + 300 − 240 = 160 | sim |
| empresa d06 slot 5 (30 dias) | m1 20; m2 40; m3 60; m4 160; nunca negativo | sim |
| conexoes d02 slot 2 | 6 + 5 = 11 | sim |
| conexoes d06 slot 1 | 120 ÷ 15 = 8 | sim |
| nova_alianca d04 slot 2 | 7 × 7 + 1 = 50 | sim, mas o enunciado permite contar errado (NA-01) |
| nova_alianca d06 slot 4 | 5 − 3 = 2 | sim |

## 3. Achados

### Negócios (`negociar`, Dificuldade 3)

**N-01 · C · `content/days/negociar/01.yaml`, `items[1].prompt` (slot 2) e tela `negociar-d01-s3`**
Problema: "atende R$ 6 mil em consultas por dia" é faturamento, não perda. Consulta remarcada não se perde, e a consulta perdida também deixa de gastar. Se a perda real for menor que R$ 9 mil, a frase "a clínica paga e ainda fica à frente" (slot 3) é falsa. Para uma Trilha que promete o método de quem se prepara, a conta honesta é parte da lição.
Correção (slot 2, `prompt`):
```yaml
    prompt: "Pela agenda da recepção, cada dia com a sala fechada faz a clínica central perder R$ 6 mil: são consultas que não voltam. No verão passado, ela ficou 3 dias fechada porque o ar quebrou. Quanto esse problema custou à clínica, em reais?"
```
Correção (tela s3, `text`):
```yaml
      text: "Quando o ar quebra no verão, a sala da clínica fecha. Algumas consultas são remarcadas; outras se perdem. O que se perde de verdade é o valor do problema. Conta honesta usa a perda, não tudo o que a clínica fatura. O preço justo fica entre o seu custo e esse valor."
```
[V FIN] se "perder R$ 6 mil por dia" é um número plausível para uma clínica (é perda, não faturamento).

**N-02 · C · `content/days/negociar/06.yaml`, slot 1 (`prompt`, `answer`, `explanation`), slot 2 (`explanation`), slot 4 (`options[0]`), `boss_frame.hints` slot 1 e comentário do cabeçalho**
Problema: no Dia 1, a clínica central perdeu 3 dias × R$ 6 mil = R$ 18 mil. No Guardião, "cada uma" das 4 clínicas ficou 2 dias fechada a R$ 5 mil, o que dá R$ 10 mil para a central. Quem fez o Dia 1 percebe a contradição. A correção abaixo mantém o Dia 1 e sobe o Item para N2: dois grupos, três passos.
Correção:
```yaml
  - slot: 1
    source: authored
    id: negociar.d06.perda_da_rede
    activity_kind: knowledge
    item_type: numeric
    competency: negocio.preco_por_valor
    prompt: "A rede tem 4 clínicas. No ano passado, a clínica central ficou 3 dias fechada por ar quebrado, e cada dia fechado fez ela perder R$ 6 mil, como no Dia 1. As outras 3 clínicas são menores: cada uma ficou 2 dias fechada, e lá cada dia fechado faz perder R$ 4 mil. Quanto o problema custou à rede no ano, em reais?"
    answer: 42000
    explanation: "Central: 3 × R$ 6 mil = R$ 18 mil. Cada uma das outras: 2 × R$ 4 mil = R$ 8 mil; as três: 3 × R$ 8 mil = R$ 24 mil. Rede: R$ 18 mil + R$ 24 mil = R$ 42 mil. Esse é o valor do problema para a rede."
```
Slot 2, `explanation`:
```yaml
    explanation: "R$ 32 mil − R$ 14 mil = R$ 18 mil de margem de contribuição. E a rede, que perdia R$ 42 mil, paga R$ 32 mil e fica R$ 10 mil à frente. O preço ficou entre o custo e o valor."
```
Slot 4, `options[0]`:
```yaml
      - "Proponho um plano anual de R$ 32 mil para as 4 clínicas, que evita cerca de R$ 42 mil por ano de perda com dias fechados."
```
Pistas do slot 1:
```yaml
    - slot: 1
      steps:
        - "Separe a clínica central das outras três. A conta da central você já fez no Dia 1."
        - "Central: 3 × R$ 6 mil = R$ 18 mil. Agora cada uma das outras três: 2 dias × R$ 4 mil."
        - "Outras três: 3 × R$ 8 mil = R$ 24 mil. Rede: R$ 18 mil + R$ 24 mil = R$ 42 mil."
```
Comentário do cabeçalho (linhas 10–12):
```yaml
# Números de partida [V FIN, MAT]: central 3 dias × R$ 6 mil = R$ 18 mil (Dia 1) + outras 3 clínicas × 2 dias × R$ 4 mil
# = R$ 24 mil; perda da rede R$ 42 mil por ano. Plano de R$ 32 mil por ano para a rede; custo variável de R$ 14 mil;
# margem de contribuição de R$ 18 mil. O preço fica entre o custo e o valor (Dia 1): a rede fica R$ 10 mil à frente.
```
Se o fundador preferir manter R$ 40 mil, a alternativa é tirar a central do grupo ("As outras 3 clínicas…") e somar os R$ 18 mil do Dia 1. Mas aí o total deixa de ser 40 mil. Recomendo os R$ 42 mil.

**N-03 · C · `content/days/negociar/06.yaml`, slot 2, `prompt`**
Problema: "horas dos técnicos" entra no custo do contrato. O Dia 2 ensinou que salário é custo fixo e que a margem de contribuição só desconta o custo variável. Misturar os dois desfaz o conceito no dia em que ele é cobrado.
Correção:
```yaml
    prompt: "Camila vai propor o plano para as 4 clínicas por R$ 32 mil por ano. Cumprir o plano custa à empresa R$ 14 mil por ano em peças, gás e combustível, que são custos variáveis. Quanto o contrato deixa de margem de contribuição, em reais?"
```
A pista do slot 2, passo 1, fica "Margem de contribuição é o que entra menos o custo variável de entregar."

**N-04 · C · `content/days/negociar/02.yaml`, slot 3, `explanation`**
Problema: "com menos, falta dinheiro; com mais, sobra" confunde lucro e caixa. O slot 5 do mesmo Dia ensina que os dois são diferentes.
Correção:
```yaml
    explanation: "R$ 9.000 ÷ R$ 300 = 30 visitas. Esse é o ponto de equilíbrio: com menos visitas, o mês fecha no prejuízo; com mais, fecha no lucro."
```

**N-05 · C [V FIN] · `content/days/negociar/02.yaml`, custo fixo de R$ 9 mil**
Problema: a empresa tem três técnicos (Dia 1), aluguel de R$ 2 mil (slot 1) e a prestação da van (tela s2). Só os três salários, com encargos, passam de R$ 9 mil. A proposta pede "valores reais" [H, FIN confere]. Correção de partida com R$ 18 mil, que preserva o lucro de R$ 3 mil e as "10 visitas acima":
- tela s4: `"Ponto de equilíbrio é quantas vendas pagam todo o custo fixo. Em inglês, break-even. Com R$ 18 mil de custo fixo e R$ 300 por visita: 18.000 ÷ 300 = 60 visitas por mês. Da 61ª em diante, começa o lucro."`
- alt_text da s4: `"Pense num balde de R$ 18 mil que precisa encher todo mês. Cada visita põe R$ 300 dentro. Com 60 visitas, o balde enche. O que vem depois disso é lucro."`
- slot 3: `prompt: "O custo fixo da empresa é de R$ 18 mil por mês. Cada visita deixa R$ 300 de margem. Quantas visitas por mês pagam todo o custo fixo?"`, `answer: 60`, `explanation: "R$ 18.000 ÷ R$ 300 = 60 visitas. Esse é o ponto de equilíbrio: com menos visitas, o mês fecha no prejuízo; com mais, fecha no lucro."`
- slot 4: `prompt: "Em março, Camila fez 70 visitas. Cada uma deixou R$ 300 de margem, e o custo fixo foi de R$ 18 mil. Qual foi o lucro do mês, em reais?"`, `answer: 3000`, `explanation: "70 × R$ 300 = R$ 21 mil de margem. R$ 21 mil − R$ 18 mil de custo fixo = R$ 3 mil de lucro. As 10 visitas acima do ponto de equilíbrio fizeram o lucro."`
- `discovery.caption`: trocar "30 visitas" por "60 visitas".
- Missão `d02.negociar_numeros`, `variants.no_cost.text`: trocar "R$ 9 mil" por "R$ 18 mil" (ver N-06).
- Comentário do cabeçalho, linha 7: "ponto de equilíbrio de 60 visitas".
Se FIN mantiver R$ 9 mil, troque "três técnicos" por "um técnico" no Dia 1 (tela s1), no Tesouro e no slot 2 do Dia 6.

**N-06 · C · `content/missions/d02.negociar_numeros.yaml`, `variants.no_cost.text`; S · `content/days/negociar/02.yaml`, slot novo**
Problema: a Missão manda subir o preço para R$ 500. Com custo fixo de R$ 9 mil, a conta dá 9.000 ÷ 350 = 25,7 (com R$ 18 mil, 51,4). Ninguém ensinou que se arredonda **para cima**. O erro "arredondou para baixo" é o erro clássico do ponto de equilíbrio, e é a conta que leva o Dia ao N2.
Correção da Missão (com R$ 18 mil):
```yaml
    text: "Faça a mesma conta com o caso pronto da Lição: R$ 18 mil de custo fixo, R$ 450 por visita e R$ 150 de custo em cada uma. Depois mude o preço para R$ 500 e veja o que acontece com o ponto de equilíbrio. Se a divisão não der exata, arredonde para cima: meia visita não paga conta."
```
Item novo (S), slot 6, em N2:
```yaml
  - slot: 6
    source: authored
    id: negociar.d02.arredondar_para_cima
    activity_kind: knowledge
    item_type: numeric
    competency: negocio.margem_e_equilibrio
    prompt: "Se Camila cobrar R$ 430 por visita, com os mesmos R$ 150 de custo, cada visita deixa R$ 280. Com R$ 18 mil de custo fixo, quantas visitas por mês, no mínimo, pagam todo o custo fixo?"
    answer: 65
    explanation: "R$ 18.000 ÷ R$ 280 ≈ 64,3. Com 64 visitas, entram 64 × R$ 280 = R$ 17.920: faltam R$ 80. Por isso se arredonda para cima: 65 visitas, que deixam 65 × R$ 280 = R$ 18.200."
```
Com custo fixo de R$ 9 mil: `answer: 33`; explicação "9.000 ÷ 280 ≈ 32,1. Com 32 visitas, entram R$ 8.960: faltam R$ 40. Por isso, 33 visitas."

**N-07 · S · `content/days/negociar/06.yaml`, slot 2, `explanation`**
Problema: no Dia 1 o plano custa R$ 9 mil para uma clínica; no Dia 6, R$ 32 mil para quatro, ou R$ 8 mil por clínica. Quem presta atenção estranha a diferença. Acrescente ao fim da explicação:
`" São R$ 8 mil por clínica, menos que os R$ 9 mil do Dia 1: contrato maior costuma ter preço menor por unidade."`

**N-08 · S · Itens `choice` de Negócios sem `option_feedback`**
Problema: só o slot 1 do Dia 1 tem `option_feedback`. Nos Itens de escolha ligados a conta ou a conceito (d02 slot 1, d06 slots 3 a 5), o retorno por opção é o RN-32 possível num Item autoral. Exemplo para d02 slot 1:
```yaml
    option_feedback:
      - "O gás só aparece quando há visita: é custo variável."
      - "Isso. O aluguel vem todo mês, com ou sem visita: é custo fixo."
      - "O combustível muda com o número de visitas: é custo variável."
```

### Empresa (`empresa`, Dificuldade 3)

**E-01 · C · `content/days/empresa/06.yaml`, slot 3 (Item inteiro), `boss_frame.hints` slot 3 e tela `empresa-d06-g3`**
Problema, em três partes. (a) Os slots 4 e 6 afirmam que o caixa fica negativo "nos meses 2 e 3", mas ninguém faz a conta do mês 3. (b) O slot 3 ("de −60.000 até zero faltam quanto?") é N0 e repete o slot 2. (c) A pista 2 ("o número que, somado a −60.000, dá zero") entrega a resposta. Não troquei o slot 3 por um Item numérico sobre o mês 3: o erro "esqueceu a saída" (−60 + 100 = +40) daria o mesmo número que a resposta certa, "faltam 40 mil". Isso quebra RN-32. A escolha abaixo evita a colisão e cobre os meses 3 e 4.
Correção do slot 3:
```yaml
  - slot: 3
    source: authored
    id: empresa.d06.meses_no_vermelho
    activity_kind: knowledge
    item_type: choice
    competency: gestao.fluxo_de_caixa
    prompt: "O mês 2 terminou em −R$ 60.000. No mês 3, entra a primeira parcela, R$ 100.000, e saem R$ 80.000. No mês 4, o trabalho já acabou: entra a segunda parcela, R$ 100.000, e não sai nada. Em quais meses o caixa fica negativo?"
    options:
      - "Só no mês 2."
      - "Nos meses 2 e 3."
      - "Nos meses 2, 3 e 4."
    answer: 1
    explanation: "Mês 3: −R$ 60.000 + R$ 100.000 − R$ 80.000 = −R$ 40.000, ainda negativo. Mês 4: −R$ 40.000 + R$ 100.000 = R$ 60.000, positivo. O caixa fica no vermelho nos meses 2 e 3. O maior buraco é o do mês 2, R$ 60.000: é quanto a empresa precisa achar."
    option_feedback:
      - "A primeira parcela entra no mês 3, mas sai o custo do mesmo mês. Faça a conta: −60.000 + 100.000 − 80.000."
      - "Isso. A primeira parcela não fecha o buraco do mês 3; só a segunda, no mês 4, põe o caixa no azul."
      - "No mês 4 não há custo e entra a segunda parcela: −40.000 + 100.000 = 60.000, positivo."
```
Pistas do slot 3:
```yaml
    - slot: 3
      steps:
        - "Comece pelo fim do mês 2: −R$ 60.000. O que entra e o que sai no mês 3?"
        - "Mês 3: −R$ 60.000 + R$ 100.000 − R$ 80.000. Ficou acima ou abaixo de zero? Depois faça o mês 4, que não tem custo."
        - "Mês 3: −R$ 40.000. Mês 4: −R$ 40.000 + R$ 100.000 = R$ 60.000. Negativo só nos meses 2 e 3."
```
Tela g3, para o mês 4 sem custo não chegar de surpresa:
```yaml
      text: "São 3 entregas, uma por mês, e cada mês de trabalho custa R$ 80 mil em equipe e fornecedores, pagos no próprio mês. O cliente paga cada entrega 60 dias depois. Monte o caixa mês a mês. Pode pedir pista e pode tocar em \"Não sei\". Ao concluir, você guarda: Painel do dono."
```
O slot 6 continua certo ("Faltam R$ 60.000 no mês 2").

**E-02 · C · `content/days/empresa/04.yaml` (alt_text da s4, slot 2, s4), `content/treasures/painel-do-dono.yaml` (`sentences[2]`) e Negócios (d02, d06)**
Problema: "margem" tem dois sentidos. Em Negócios, é R$ por venda (margem de contribuição). Em Empresa, é lucro ÷ venda, em % (margem de lucro). A spec exige glossário de sentido único, e quem faz as duas Trilhas vai confundir.
Correção em Empresa:
- s4: "…as contas a receber, a **margem de lucro** do mês e os meses de reserva."
- alt_text: `"Margem de lucro é quanto sobra de cada R$ 100 vendidos. Se vendeu R$ 100 e sobraram R$ 16, a margem de lucro é de 16%."`
- slot 2: `prompt: "A empresa vendeu R$ 50.000 e teve lucro de R$ 8.000. Qual é a margem de lucro, em porcentagem? Responda só o número, sem o sinal de %."`
- Tesouro: `"Fôlego: a margem de lucro do mês e quantos meses de custo fixo a reserva paga."`
Em Negócios, use sempre "margem de contribuição" na primeira menção de cada Dia (d02 já usa; d06 com N-03).

**E-03 · S · `content/days/empresa/04.yaml`, slot 2**
Erros a nomear quando virar Template (`margem_percentual`): `esqueceu_x100` (0,16), `inverteu_divisao` (50.000 ÷ 8.000 = 6,25), `usou_margem_bruta` ((50 − 30) ÷ 50 = 40), `usou_lucro_em_reais` (8.000). [V] confirmar que o campo numérico aceita "16" e recusa "16%" com mensagem clara.

**E-04 · S · `content/days/empresa/06.yaml`, comentário do cabeçalho**
"pagos no próprio mês (prazo de 30 dias)" se contradiz: com prazo de 30 dias, o custo do mês 1 seria pago no mês 2, e o fluxo mudaria. Correção: "pagos no próprio mês".

**E-05 · S · `content/days/empresa/06.yaml`, slot 6, terceira opção**
Problema: a empresa começou com R$ 100 mil e já os gastou. Não há "reserva" separada no caso.
Correção:
```yaml
      - "Pedir aos sócios um aporte de R$ 60.000 e devolver quando o cliente pagar."
```
Posição:
```yaml
      - text: "Pedir aos sócios um aporte de R$ 60.000 e devolver quando o cliente pagar."
        reasons: "Não paga juros a banco e o dinheiro volta nos meses 4 e 5."
        consequences: "Combine por escrito quando e como o dinheiro volta. Sócio que empresta sem combinar vira briga depois."
```

**E-06 · S · `content/days/empresa/01.yaml`, slot 2**
Problema: "começo de março + 60 dias" cai entre 30 de abril e 4 de maio. Deixe a data exata e nomeie os erros:
```yaml
    prompt: "Você entregou o serviço e emitiu a nota no dia 10 de março. O cliente paga em 60 dias. Em que mês o dinheiro deve entrar na conta?"
    option_feedback:
      - "A nota é de março, mas o dinheiro só chega 60 dias depois. Vender não é receber."
      - "Isso. 10 de março + 60 dias = 9 de maio."
      - "60 dias são cerca de 2 meses, não o ano inteiro."
```
A explicação passa a ser: "60 dias depois de 10 de março é 9 de maio. Vender em março não põe dinheiro na conta em março."

**E-07 · S · `content/days/empresa/06.yaml`, slot 2, `option_feedback` (novo)**
```yaml
    option_feedback:
      - "No mês 1 sobram R$ 20.000: é pouco, mas ainda é positivo."
      - "Isso. R$ 20.000 − R$ 80.000 = −R$ 60.000."
      - "No mês 3 entra a primeira parcela. O caixa já tinha ficado negativo antes, no mês 2."
```

**E-08 · S · nível · `content/days/empresa/03.yaml`, slot 3**
Problema: 3 × 12.000 é N1. A pergunta inversa, "quantos meses a reserva paga", é N2, usa decimal e é um dos 7 números do Painel do dono.
```yaml
    prompt: "A empresa guardou R$ 30.000 de reserva. O custo fixo é de R$ 12.000 por mês. Quantos meses de custo fixo a reserva paga?"
    answer: 2.5
    explanation: "R$ 30.000 ÷ R$ 12.000 = 2,5: dois meses e meio. Fica abaixo dos 3 meses da regra comum; vale guardar mais R$ 6.000."
```
[V] confirmar que o campo numérico aceita "2,5" (vírgula) e "2.5".

**E-09 · S · nomes · `content/days/empresa/02.yaml` (Carla, manutenção de ar-condicionado)**
Problema: Negócios tem a Camila, também com manutenção de ar-condicionado, e Conexões d04 tem uma Carla em compras. Quem faz as três Trilhas confunde as pessoas. Correção na tela s1: `"Pense na Rosana. Ela vai abrir um salão de beleza. Antes de vender, ela precisa de um CNPJ, o número da empresa na Receita Federal. Com ele, emite nota fiscal e abre uma conta só da empresa."` Depois, troque "Carla" por "Rosana" nos slots 1, 3 e 5. As contas não mudam.

**E-10 · S · `content/missions/d06.empresa_painel_do_dono.yaml`, `variants.no_cost.text`**
Problema: o caso do contrato não tem vendas da semana, contas a receber em data nem reserva. Quatro dos 7 números ficam sem dado. Correção: `"Monte o Painel do dono com os números do fim do mês 2 do caso do contrato: saldo de −R$ 60.000, contas a receber de R$ 200.000 (duas entregas feitas), margem de lucro do contrato de 20% (R$ 60 mil de R$ 300 mil) e nenhuma reserva. Os números que faltam no caso, escreva \"não tenho\" e onde você o acharia."` [V FIN]

### Conexões (`conexoes`, Dificuldade 2: N0 a N3)

Sem achado de conta. d02 slot 2 (N1, com classificação antes da soma) e d06 slot 1 (N1–N2, com conversão de hora em minuto) cabem na Dificuldade 2. As pistas do Guardião (d06) levam à resposta sem entregá-la no passo 1. **S:** a explicação do d06 slot 1 já diz que se perde tempo entre as conversas. É uma boa pergunta de Pólya ("essa resposta faz sentido?"), e merece um Item próprio no Trecho 2.

### As Dez Palavras (`dez_palavras`) e A Aliança (`alianca`), Dificuldade 2

Sem Item numérico. Gabaritos conferidos: todos certos.

**DP-01 · S · `content/days/dez_palavras/03.yaml`, slot 3, `options`**
Problema: "Descanso" não é um dos quatro desvios, então o distrator não engana ninguém. Um distrator bom é outro desvio, com retorno que separa quem obedece de quem usa a regra:
```yaml
    prompt: "Um líder diz ao grupo: \"Quem faltar à reunião está desobedecendo a Deus e vai ficar de fora.\" O que o líder faz com a regra?"
    options:
      - "Controle: usa a regra para mandar na vida das pessoas."
      - "Conta: obedece para juntar pontos."
      - "Nenhum desvio: é só um convite."
    option_feedback:
      - "Isso. Ele usa o nome de Deus e a ameaça de exclusão para mandar no grupo."
      - "Conta é de quem obedece para ser visto. Aqui é o líder que usa a regra sobre os outros."
      - "Convite não ameaça deixar ninguém de fora."
```

**DP-02 · S · Itens `true_false_reason` de todas as seis Trilhas**
Problema: as justificativas erradas costumam ser absurdas ("Cobrar pelo valor é proibido por lei", "Na Bíblia, ninguém nunca fez pergunta"). Assim, acerta quem nunca leu a lição. Na revisão do Trecho 2, ao menos uma justificativa errada por Item deveria ser o erro real que a lição combate. Exemplo para negociar d01 slot 4: `"Está certo: se o cliente consegue pagar, cobrar menos é deixar dinheiro na mesa."`

### A Nova Aliança (`nova_alianca`, Dificuldade 2)

**NA-01 · C [V `jewish`, `history`] · `content/days/nova_alianca/04.yaml`, slot 2 e tela `nova_alianca-d04-s2`**
Problema: "contar sete semanas a partir da Páscoa e fazer a festa no dia seguinte" permite contar a Páscoa como dia 1. Nessa leitura, a festa cai 49 dias depois. É o erro da cerca, e o gabarito 50 só vale se a contagem começa no dia seguinte. Lv 23:15 diz "desde o dia seguinte ao sábado". Qual é esse sábado foi disputado na tradição (fariseus × saduceus) [V `jewish`]. O enunciado precisa fixar onde a contagem começa.
Correção do slot 2:
```yaml
    prompt: "A contagem começa no dia seguinte à Páscoa e vai por sete semanas inteiras. A festa é no dia seguinte ao fim da contagem. Quantos dias depois da Páscoa vem Pentecostes?"
    answer: 50
    explanation: "O primeiro dia da contagem é 1 dia depois da Páscoa. Sete semanas são 7 × 7 = 49 dias: a contagem acaba 49 dias depois da Páscoa. A festa vem no dia seguinte, 50 dias depois. Por isso o nome grego quer dizer \"quinquagésimo\"."
```
Tela s2:
```yaml
      text: "A Torá manda contar sete semanas, a partir do dia seguinte à Páscoa, e fazer uma festa no dia cinquenta (Lv 23:15-16). Era a festa da colheita do trigo. Na tradição judaica, ela também lembra o dia em que a lei foi dada no Sinai."
```

**NA-02 · S · `content/days/nova_alianca/06.yaml`, slot 4, `prompt`**
Problema: o enunciado dá os números prontos (5 e 3), e a conta vira 5 − 3. O Guardião pede achar, nas anotações, o que ficou sem dono. O Item deveria cobrar essa leitura, e assim ganha um passo de classificação (N1, dentro da Dificuldade 2):
```yaml
    prompt: "As 5 decisões da reunião: mutirão no dia 14/6, às 8h (Rita abre o depósito); cartaz (Jorge, até quarta); lâmpada do poste (Ana liga para a prefeitura até sexta); sacos de lixo; aviso da próxima reunião, dia 30/6. Quantas decisões ficaram sem dono?"
```
A resposta continua 2. As pistas passam a ser: "Procure, em cada decisão, o nome de quem faz." / "Rita, Jorge e Ana têm tarefa. Quais decisões não têm nome?" / "Sacos de lixo e aviso da próxima reunião: 2 decisões sem dono."

## 4. Templates: quais Itens autorais devem virar Template

Regra para as Trilhas de Dificuldade 3: todo Template ensinado nelas declara nível **N2 ou mais**, senão RN-136 recusa. Os Itens autorais de hoje ficam como exemplo resolvido (o primeiro contato). O Template entra como prática, Revisão e Prova de porta. Seguem o molde de `packages/items` (código em `snake_case`, como `preco_por_unidade`), com oráculo independente nos testes de propriedade e assinatura MAT.

| Template | Nível | Substitui ou gera | Parâmetros e restrições | Resposta | Erros nomeados (RN-32) |
|---|---|---|---|---|---|
| `preco_por_valor` v1 | N2 | negociar d01 slots 2–3; d06 slot 1 | `grupos` ∈ {1, 2}; por grupo: `n_unidades` 1–4, `dias` 2–5, `perda_dia` R$ 2–8 mil (passo de R$ 500); `preco` R$ 5–40 mil, com `custo_var < preco < perda_total` (o cliente sempre fica à frente); números inteiros em mil ou meio mil | `perda_total` ou `perda_total − preco` (duas variantes de pergunta) | `so_um_grupo`; `somou_em_vez_de_multiplicar` (dias + perda); `esqueceu_unidades` (não multiplicou pelo número de clínicas); `inverteu_subtracao` (preço − perda); `deu_a_perda_e_nao_a_folga` |
| `ponto_de_equilibrio` v1 | N2 | negociar d02 slots 2–4; Missão d02 | `preco` 200–900, `custo_var` 20–60% do preço, `custo_fixo` R$ 5–40 mil; **metade das instâncias com divisão não exata**; `margem = preco − custo_var > 0` | `ceil(custo_fixo ÷ margem)`; variante N3: visitas para lucro L = `ceil((custo_fixo + L) ÷ margem)` | `dividiu_pelo_preco` (CF ÷ preço); `esqueceu_custo_variavel`; `arredondou_para_baixo`; `somou_lucro_depois` (CF ÷ m + L) |
| `fluxo_de_caixa_buraco` v1 | N3 | empresa d06 slots 1–3; d03 slot 1; Missão d03 | `caixa0` 0–150 mil; `custo_mes` 20–100 mil; `n_entregas` 2–4; `parcela` com `n × parcela > n × custo_mes` (o contrato sempre dá lucro, para que a lição "lucro ≠ caixa" valha); `prazo_receber` ∈ {0, 1, 2, 3} meses; múltiplos de 5 mil; **o mínimo do saldo é único**; ao menos 1 de cada 4 instâncias sem buraco (opção "nenhum mês") | (a) primeiro mês negativo (escolha); (b) maior buraco = −min(saldo) (numérico); (c) meses no vermelho (escolha) | `mes_do_primeiro_recebimento`; `buraco_do_ultimo_mes_negativo` (não o maior); `usou_lucro_total`; `recebeu_no_mes_da_entrega` (prazo 0); `esqueceu_a_saida_do_mes`. Teste de propriedade: nenhum distrator com o valor da resposta (a colisão de E-01) |
| `ciclo_operacional` v1 | N2 | empresa d01 slot 1; Missão d01 | `prazo_estoque` 0–60, `prazo_receber` 0–90, `prazo_pagar` 0–60 (dias, múltiplos de 5); ciclo de caixa ≥ 0 | `prazo_estoque + prazo_receber − prazo_pagar` | `somou_tudo`; `esqueceu_estoque`; `inverteu_sinal` (pagar − receber) |
| `margem_percentual` v1 | N2 | empresa d04 slots 1–2 | `receita` 20–200 mil; `custo` e `despesa` com lucro de 5–30% da receita, **porcentagem inteira** | `lucro ÷ receita × 100` | `esqueceu_x100`; `inverteu_divisao`; `usou_margem_bruta`; `usou_lucro_em_reais` |
| `meses_de_reserva` v1 | N2 | empresa d03 slots 2–3 | `custo_fixo` 5–30 mil; `reserva` com quociente em meios (x,0 ou x,5); variante inversa: reserva para k meses | `reserva ÷ custo_fixo` ou `k × custo_fixo` | `inverteu_divisao`; `arredondou_para_mes_inteiro`; `somou` |

Não precisam de Template: negociar d05 slot 5 (conversão de tempo, contexto único); conexoes d02 e d06; nova_alianca d04 e d06. São contas de contexto, sem família de problemas que valha um gerador.

Propostas 12 e 14 pedem também `comparar_estruturas`, `valor_da_participacao`, `custo_do_empregado`, `diluicao_por_rodada`, `pre_post_money` e `crescimento_vs_caixa`. Esses entram com os Trechos 2 a 4 e ficam fora desta revisão. `custo_do_empregado` depende de tabela de encargos com data, revisada por FIN [V].

## 5. Nível por Trilha

| Trilha | Dificuldade (níveis) | Itens numéricos hoje | Nível estimado | Cabe? |
|---|---|---|---|---|
| negociar | 3 (N2–N6) | 8 | 7 em N1, 1 em N2 (d05 slot 5) | abaixo do piso; com N-02 e N-06, cada Dia com eixo M ganha um Item N2 |
| empresa | 3 (N2–N6) | 10 | 8 em N1, 1 em N2 (d04 slot 2), 1 em N0 (d06 slot 3) | abaixo do piso; com E-01 e E-08, sobe |
| conexoes | 2 (N0–N3) | 2 | N1 | sim |
| nova_alianca | 2 (N0–N3) | 2 | N1 (com a armadilha da cerca, N2), N0 | sim |
| dez_palavras, alianca | 2 | 0 | — | — |

Recomendação [H]: não aplicar RN-136 a Item autoral por lint. Ele é o exemplo resolvido, e pode ser mais fácil que a Trilha. Em troca, adotar como checklist editorial de MAT: **"todo Dia com eixo M numa Trilha de Dificuldade 3 tem ao menos um Item de N2 ou mais"**. Calibrar no piloto.

## 6. Tabela resumo

| Código | Sev. | Arquivo | Campo | Problema em uma linha |
|---|---|---|---|---|
| N-01 | C | negociar/01.yaml | slot 2 `prompt`; tela s3 | faturamento tratado como perda; "fica à frente" pode ser falso |
| N-02 | C | negociar/06.yaml | slots 1, 2, 4; pistas slot 1; cabeçalho | Guardião contradiz o Dia 1 (central: 3 × 6 mil); corrigido para R$ 42 mil, em N2 |
| N-03 | C | negociar/06.yaml | slot 2 `prompt` | "horas dos técnicos" (custo fixo) dentro da margem de contribuição |
| N-04 | C | negociar/02.yaml | slot 3 `explanation` | "falta dinheiro" confunde lucro e caixa |
| N-05 | C [V FIN] | negociar/02.yaml; Missão d02 | s4, slots 3–4, Descoberta | custo fixo de R$ 9 mil irreal para 3 técnicos; proposta de R$ 18 mil |
| N-06 | C / S | Missão d02.negociar_numeros; negociar/02.yaml | `no_cost.text`; slot 6 novo | ponto de equilíbrio não exato sem regra de arredondar para cima |
| N-07 | S | negociar/06.yaml | slot 2 `explanation` | R$ 8 mil por clínica × R$ 9 mil do Dia 1, sem explicação |
| N-08 | S | negociar/02–06 | `option_feedback` | escolhas sem retorno por erro |
| E-01 | C | empresa/06.yaml | slot 3; pistas slot 3; tela g3 | mês 3 nunca calculado; slot 3 em N0; pista entrega a resposta; colisão de distrator |
| E-02 | C | empresa/04.yaml; painel-do-dono.yaml; negociar | s4, alt, slot 2 | "margem" com dois sentidos |
| E-03 | S | empresa/04.yaml | slot 2 | formato da resposta em % e erros nomeados |
| E-04 | S | empresa/06.yaml | cabeçalho | "no próprio mês (prazo de 30 dias)" se contradiz |
| E-05 | S | empresa/06.yaml | slot 6, opção 3 | "reserva" que o caso não tem |
| E-06 | S | empresa/01.yaml | slot 2 | data aproximada; sem `option_feedback` |
| E-07 | S | empresa/06.yaml | slot 2 | `option_feedback` com erro nomeado |
| E-08 | S | empresa/03.yaml | slot 3 | N1 → N2 com "quantos meses a reserva paga" |
| E-09 | S | empresa/02.yaml | Carla | nome e negócio repetidos entre Regiões |
| E-10 | S | Missão d06.empresa_painel_do_dono | `no_cost.text` | caso sem dados para 4 dos 7 números |
| DP-01 | S | dez_palavras/03.yaml | slot 3 | distrator "Descanso" não é desvio |
| DP-02 | S | seis Trilhas | `true_false_reason` | justificativas erradas absurdas |
| NA-01 | C [V jewish] | nova_alianca/04.yaml | slot 2; tela s2 | erro da cerca: o início da contagem não está fixado |
| NA-02 | S | nova_alianca/06.yaml | slot 4 | números prontos; o Item não cobra a leitura da ata |

**Totais:** 0 B, 9 C (contando N-06 como C), 13 S. Nenhuma conta nem gabarito errado. Os C são coerência entre Dias, sentido único de termo e um enunciado ambíguo, e devem ser corrigidos antes de o Revisor MAT assinar.
