# Parecer (p) — Matemático e educador matemático · Rodada 2026-12-06 (jogo, Trilhas, crianças)

- **Papel:** matemático e educador matemático do conselho (p).
- **Data:** 06/12/2026.
- **Pergunta respondida:** como fica o eixo de dificuldade da matriz idade × assunto × dificuldade; como "conhecer a pessoa" (o que já sabe) sem teste adaptativo pesado; Templates por faixa etária; o que muda nos 9 Templates implementados e quais entram; Pitágoras como guia sem numerologia; o chefe de matemática como desafio de transferência; e a pendência `mult_decomposicao` × RN-33.
- **Fontes lidas:** `00-pergunta-e-decisoes.md` (esta rodada); meu parecer `p-matematico.md` §2, §3, §5, §8, §10; `n-especificacao-implementacao.md` RN-20, RN-30 a RN-34, RF-34 (pré-teste), §9 (Dia 1 e lista dos 9 Templates), §11 item 15; código em `packages/items/src/` (`template.ts`, os 9 arquivos de `templates/`, `templates.property.test.ts`, `template-lock.test.ts`, `scripts/template-lock.ts`); `content/templates/meta.yaml` e `content/days/01.yaml`.
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H] hipótese, [V] conferir na fonte, [F] decisão do fundador, [evidência] e [mito] como no parecer original.

---

## 0. Resumo em 9 pontos

1. **Dificuldade é N0 a N6 (matemática), idade é registro (contexto e linguagem).** São eixos diferentes. Um adulto de EJA e uma criança de 9 anos podem estar ambos em N1; o que muda é o cenário (boleto × lanche da escola), não a conta.
2. **Antes de N0, criar um nível "N−" (pré-numeracia)** para 6 a 8 anos: contar, agrupar em dezenas, "amigos do 10". Hoje o tipo `Level` não o comporta.
3. **"Conhecer a pessoa" sem teste adaptativo:** a pessoa (ou o adulto, para a criança) escolhe o ponto de partida por descrição concreta, e pode fazer uma **"prova de porta" opcional** de 3 Itens fixos. Nada bloqueia, nada vira nota, tudo fica no aparelho.
4. **Os 9 Templates continuam válidos para adultos.** Para crianças, o núcleo matemático é o mesmo e muda o conjunto de contextos e a faixa numérica. Proponho um campo `audience` no Template (ADR).
5. **Pendência resolvida: vale RN-33.** Erro meu em p §10: multiplicar R$ 4,90 é conta com decimal, que na minha própria tabela é **N2**, não N1. Corrigir com `mult_decomposicao` v2 em N2; a versão N1 da competência usa inteiros (6 × 49).
6. **Achado no código:** `troco_completar` está em **N0** no código e em **N1** em `content/templates/meta.yaml`. Precisa de uma só verdade e de uma checagem automática.
7. **Pitágoras serve como guia de padrões, formas e razões** (números figurados com pedrinhas, triângulo 3-4-5, razões da música). Nada de "tudo é número" como mística, número da sorte, metempsicose ou "números sagrados". Ele fala como figura da tradição ("conta-se que"), com fatos marcados.
8. **O chefe de matemática é um problema de várias etapas num cenário novo**, que junta competências já vistas. Sem cronômetro (I27), sem vidas, com dica, "Não sei" e nova instância. O tesouro vem por enfrentar o chefe, nunca pelo acerto, e é fixo (I3).
9. **Decisão 6 (entretenimento):** compatível com a missão se o prazer vier da própria matemática e da descoberta, com recompensa fixa e sucesso medido fora da tela; incompatível se justificar baú, streak ou métrica de tempo de uso (§8A).

---

## 1. Diagnóstico honesto da pergunta

- A decisão do fundador traz um risco que a matemática conhece bem: confundir **idade** com **nível**. A escola faz isso (série = conteúdo), e é exatamente por isso que o público adulto do Evolum ficou para trás. Se a matriz amarrar "Trilha de 9 anos" a "conteúdo de 4º ano", repetimos o erro com as crianças que estão atrasadas e com os adultos que estão em N0.
- "Conhecer o que a pessoa já sabe" é legítimo, mas meu parecer original propunha um diagnóstico adaptativo de 8 a 12 itens (p §5 item 6). A especificação **o tirou** do MVP (§11 item 15: "teste adaptativo além do pré-teste do Dia 1"). Eu aceito a retirada: com o motor atual, um teste adaptativo de verdade precisa de calibração (Elo/TRI) que não temos e que só o piloto daria [H]. A solução abaixo não é adaptativa; é escolha da pessoa com uma verificação curta e fixa.
- O piloto familiar tem poucas crianças. **Nenhum número que sair dele serve para calibrar dificuldade** [H]. Serve para ver se a criança entende o enunciado, se o adulto consegue acompanhar e se o chefe diverte sem frustrar.

---

## 2. O eixo de dificuldade da matriz

### 2.1 Três eixos, papéis distintos

| Eixo | O que define | Quem escolhe | Onde mora |
|---|---|---|---|
| **Assunto** (Trilha) | Competências (troco, padrão, porcentagem…) | A pessoa, a partir de interesses e objetivos | Conteúdo (`content/`) |
| **Dificuldade** | Nível N− a N6 da competência: o tamanho e o tipo do número, o número de passos | Ponto de partida pela pessoa; depois o Domínio (RN-20) sugere o próximo | Template (`level`) |
| **Idade** (registro) | Contexto do enunciado, vocabulário, faixa de valores monetários, apoio de áudio e de imagem | Declarado no Perfil local | Template (`audience`) e Microlição |

Regra: **o registro nunca rebaixa nem eleva a matemática por conta própria.** Uma criança de 11 anos em N2 recebe porcentagem-âncora com contexto infantil; um adulto em N0 recebe valor posicional com contexto adulto, sem nenhum desenho infantilizado. Infantilizar o adulto é a forma mais rápida de perdê-lo [H, coerente com h e com a experiência de EJA].

### 2.2 Escala de níveis (revisada para incluir crianças)

| Nível | Nome interno | Conteúdo | Faixa típica de quem começa aqui |
|---|---|---|---|
| **N−** (novo) | Pré-numeracia | Contar até 100, agrupar em dezenas, comparar quantidades, completar 10 ("amigos do 10"), dinheiro em cédulas inteiras (R$ 2, 5, 10) | 6 a 8 anos; adulto não alfabetizado em número |
| N0 | Raízes do número | Valor posicional até milhar ou milhão, vírgula no dinheiro, troco simples, estimar | 8+ e adultos |
| N1 | Operar com estratégia | 4 operações com inteiros e estratégias (completar, compensar, decompor, dobro/metade); tabuada com arranjo; dividir como repartir | 8+ e adultos |
| N2 | Partes e proporções | Decimais, frações, porcentagem-âncora, preço por unidade, regra de três | 10+ e adultos |
| N3–N6 | Como em p §2 | Juros, dados, álgebra funcional, lógica, prova | 12+ e adultos |

- **Os nomes de nível são internos.** §11 item 2 proíbe níveis nomeados como recompensa. Na interface, o que aparece são **mundos por assunto** ("Mundo do troco", "Vale dos padrões"), nunca "Nível 3" nem "Mestre". O mapa mostra lugares, não uma escada de status.
- **Mudança de código:** `Level` em `packages/items/src/template.ts` e o `CHECK item_template_level` em `packages/content/src/infra/schema.ts` aceitam só N0–N6. Incluir N− (sugiro o literal `"Nm"` ou `"N-1"`; decisão de nome para o arquivo de ADR) exige migration. Barato agora, caro depois.
- **Faixas de idade para conteúdo de matemática** (proposta; a idade mínima do piloto é [F]):
  - **A · 6 a 8 anos:** só com adulto ao lado; leitura em voz alta (áudio local) obrigatória como opção; contexto concreto com imagem; N− e N0.
  - **B · 9 a 11 anos:** joga só, adulto por perto; N0 a N2.
  - **C · 12 a 14 anos:** N1 a N4; contextos de mesada, celular, passeio.
  - **D · 15 a 17 anos:** contextos próximos dos adultos (primeiro emprego, Pix, golpe).
  - **Adulto:** o que já existe.
- **BNCC [V]:** a BNCC organiza Matemática dos anos iniciais em cinco unidades temáticas (Números, Álgebra, Geometria, Grandezas e medidas, Probabilidade e estatística) e prevê alfabetização até o 2º ano. Pela minha memória, contagem até 100 está no 1º ano, até 1.000 no 2º, até 10.000 no 3º; multiplicação aparece a partir do 2º–3º ano e porcentagens de 10%, 25%, 50%, 75% e 100% no 5º. **Conferir os códigos (EF01MA…, EF05MA…) no texto oficial antes de citar** em qualquer documento público. O alinhamento serve para o adulto que acompanha a criança reconhecer o conteúdo, não para virar trilho escolar.

---

## 3. "Conhecer a pessoa": ponto de partida sem teste adaptativo

### 3.1 Desenho

1. **Pergunta de interesse, não de desempenho.** "O que você quer conseguir fazer?" com cartões concretos: conferir troco, entender desconto, ajudar o filho na lição, comparar preço, gostar de enigmas. Isso escolhe o **assunto**.
2. **Autodescrição concreta para a dificuldade.** Em vez de "qual é seu nível?", três frases que a pessoa reconhece:
   - "Conto dinheiro, mas me confundo com troco." → começa em N0.
   - "Faço conta de cabeça de compras, mas porcentagem me trava." → começa em N1, com porta para N2.
   - "Desconto e preço por quilo eu faço; quero juros e parcelado." → começa em N2/N3.
   Para criança, o adulto escolhe junto com ela, e a idade sugere a frase padrão (não a impõe).
3. **"Prova de porta" opcional, fixa, de 3 Itens.** No mundo escolhido, o app oferece "Quer experimentar um desafio antes de entrar?". São 3 Itens do próprio nível, gerados pelos Templates com Sementes novas, sem cronômetro, com "Não sei". Regra **fixa** (não adaptativa):
   - 3 acertos → "Você já sabe isso. Quer começar pelo mundo seguinte?" (a pessoa decide);
   - 1 ou 2 → começa aqui;
   - 0 ou "Não sei" → "Quer começar um mundo antes?" (a pessoa decide).
   Nunca mais de 3 Itens. Nunca mostra nota, percentual nem "você está no nível X".
4. **Correção de rota a qualquer momento**, sem perda: "Isso está fácil demais" e "Isso está difícil" em todo mundo do mapa. Mudar de mundo nunca apaga Folha, Raiz nem nada conquistado (I4, I5).
5. **O pré-teste do Dia 1 continua** como está (RF-34). A prova de porta **não** é pré-teste e não alimenta a análise de pré e pós; misturar os dois contamina a medição.

### 3.2 Por que isso não é o "teste adaptativo" de §11 item 15

- Não estima habilidade, não escolhe o próximo Item pelo acerto anterior, não usa Elo nem TRI. É uma regra de 3 Itens com decisão final da pessoa.
- Ainda assim, é uma interpretação de §11. **Recomendo registrar como ADR curto e pedir confirmação [F].**

### 3.3 Dados e privacidade

- Idade (faixa), interesse, ponto de partida e resultado da prova de porta ficam **só no aparelho**, no Perfil local. Para menores, a decisão da rodada já é "tudo só no aparelho, sem Conta"; concordo e acrescento: **a faixa etária não entra em evento, URL, cabeçalho nem nome de pack** (mesma lógica de I11). Se o pack variar por `audience`, o aparelho baixa **todos** os registros, para que o pack seja idêntico para todos.
- A prova de porta não gera XP nem tesouro. Ela não é Lição.

---

## 4. Os 9 Templates: o que muda

### 4.1 Decisão de arquitetura do Template

Proposta: o Template ganha `audience` (`adult | child_a | child_b | teen`) além de `level`. O **núcleo matemático** (parâmetros, resposta, distratores por regra de erro, explicação passo a passo) é uma função pura compartilhada; o `audience` troca só o **cenário** (lista de bens, pessoas, lugares, faixa de preço) e a redação. Cada par `(code, audience)` é uma versão travada no `lock.json` como hoje (RN-34a), com assinatura própria do educador matemático (RN-34).

- Alternativa mais simples: códigos separados (`troco_completar_inf`). Funciona, mas duplica o núcleo e permite que as duas cópias divirjam. Prefiro o campo; a escolha vai para o arquiteto (b) com ADR.
- Os testes de propriedade (10.000 Sementes) rodam para cada `audience`, incluindo uma nova checagem: **faixa numérica por audience** (ex.: `child_a` nunca passa de 100; `child_b` nunca passa de R$ 100,00 em dinheiro).

### 4.2 Tabela

| Template (código) | Nível hoje | Adulto | Criança: o que muda | Faixa |
|---|---|---|---|---|
| `valor_posicional` | N0 | Mantém | `child_a`: dezenas e unidades (34 × 43) com palitos/figurinhas; `child_b`: até 9.999 sem "R$" | A, B |
| `troco_completar` | **N0 no código, N1 no meta.yaml** | Mantém; corrigir divergência (§6) | Cantina, mesada; cédulas R$ 2, 5, 10, 20; primeiro só reais inteiros (N−/N0), depois ,50 | A (inteiros), B |
| `adicao_compensacao` | N1 | Mantém | Sem mudança matemática; números de dois dígitos já cabem no 2º–3º ano [V]; contexto de pontos de jogo ou figurinhas | B |
| `mult_decomposicao` | N1 (errado) | **v2 em N2** (§5) | Nova variante N1 só com inteiros: 6 × 49 figurinhas, 4 × 19 lápis | B (N1 inteiros), C |
| `padrao_regra_dada` | N1 | Mantém | Cofrinho e mesada; a regra continua no texto (p §1 item 4) | B |
| `raciocinio_inverso` | N1 | Mantém | "Gastou na cantina e sobrou…"; valores até R$ 50 | B |
| `condicional_reciproca` | N4 | Mantém | Cenas infantis: "Se chove, o pátio fica molhado. O pátio está molhado. Choveu com certeza?" É ótima para 10+; exige revisão do texto de "outro motivo" | B (fim), C |
| `preco_por_unidade` | N2 | Mantém | Pacote de bala grande × pequeno; números redondos | C |
| `porcentagem_ancora` | N2 | Mantém | Desconto em brinquedo, só 10%, 50% e 25% | B (fim), C |

### 4.3 Templates novos (priorizados para 2 ou 3 Trilhas no piloto)

Prioridade 1 (sem eles, a faixa A não tem o que jogar):

| Código proposto | Nível | Competência | Exemplo | Distratores nomeados |
|---|---|---|---|---|
| `amigos_do_dez` | N− | Completar 10 e 100 | "Você tem 7 figurinhas. Quantas faltam para 10?" | `contou_o_que_tem`, `errou_por_um` |
| `agrupar_dezenas` | N− | Dezenas e unidades | "3 pacotes de 10 lápis e 4 soltos. Quantos lápis?" | `juntou_digitos` (7), `trocou_ordem` (43) |
| `dobro_metade` | N1 | Dobro e metade | "Metade de R$ 14" / "×5 = ×10 ÷ 2" | `dobrou_em_vez_de_dividir` |
| `repartir_igual` | N1 | Divisão como repartir, com sobra | "17 balas para 3 crianças. Quantas cada uma e quantas sobram?" | `ignorou_sobra`, `dividiu_ao_contrario` |
| `estimativa_faz_sentido` | todos | Conferência por ordem de grandeza (Pólya passo 4) | "Ana disse que 6 pacotes de R$ 4,90 dão R$ 294. Faz sentido?" (escolha com razão) | `aceitou_sem_conferir` |

Prioridade 2 (ligam ao guia Pitágoras, §7, e à geometria, ausente hoje):

| Código proposto | Nível | Competência | Exemplo |
|---|---|---|---|
| `numeros_figurados` | N1 | Padrão com regra visível | Pedrinhas em quadrado: 1, 4, 9, 16. "Quantas para o lado 6?" A regra (lado × lado) é mostrada ou escolhida entre opções, nunca adivinhada |
| `area_quadradinhos` | N1 | Área por contagem e por linhas × colunas | Piso de 4 × 6 lajotas |
| `perimetro_cerca` | N1 | Perímetro | Cerca em volta da horta |
| `tabuada_arranjo` | N1 | Multiplicação como arranjo retangular | 3 fileiras de 8 cadeiras |
| `ler_grafico_barras` | N1–N2 | Leitura de dados | Votação da turma; "quantos a mais?" |

Prioridade 3 (adulto, já previsto): `parcelado_diferenca` (Dia 9).

Cada novo Template segue o método de sempre: parâmetros com restrição explícita, distrator por regra de erro nomeada (RN-32), explicação passo a passo, oráculo independente nos testes de propriedade, revisão de microcopy com alguém de EJA **e, para crianças, com uma professora dos anos iniciais** [H: perfil de Revisor ainda não existe; ver §9].

---

## 5. Pendência: `mult_decomposicao` N1 com 6 × R$ 4,90 contra RN-33

**Decisão recomendada: vale RN-33.** O erro é meu, em p §10 q4, ao rotular o Item como N1.

Raciocínio:

1. **Hierarquia.** RN-33 está na especificação (nível 2 da hierarquia de verdade); p §10 é parecer de domínio (nível 5). A exceção declarada no código (`CENT_STEP = { mult_decomposicao: 10 }` em `templates.property.test.ts`) inverte essa ordem.
2. **Coerência com a minha própria escala.** Em p §2, N1 é "4 operações com estratégias" e N2 é "decimais". Multiplicar R$ 4,90 é operar com decimal, mesmo com a estratégia de compensação. Logo, o Item é N2. RN-33 está certa: em N0 e N1, centavos "quebrados" aumentam a carga sem ensinar a estratégia.
3. **O valor do exemplo se mantém.** R$ 4,90 é o preço psicológico mais comum do Brasil e merece ficar. Ele só muda de nível.

O que fazer (nenhum arquivo alterado por mim; recomendação para a etapa de implementação):

- Criar **`mult_decomposicao` v2 em N2**, idêntico ao v1 exceto `level: "N2"` (o `lock.json` trava v1 mesmo em rascunho, e o teste de RN-34a manda nova versão em vez de editar).
- Remover a exceção `CENT_STEP` dos testes de propriedade para v2; RN-33 passa a valer sem lista de exceções.
- Atualizar `content/templates/meta.yaml` (v2, N2) e `content/days/01.yaml` (slot q4 → v2). Se o time preferir, v1 pode ser retirada do registro **antes da primeira assinatura**, mas isso exige mudar a política do lock: decisão do arquiteto (b), não minha.
- **Dia 1 continua com 6 × R$ 4,90.** Ter um Item N2 no pré-teste do Dia 1 é bom: é o Item "teto", que separa quem já opera decimal. O pré-teste ganha poder de discriminação sem custo para quem erra ("Não sei" existe e não há nota).
- **A competência "decompor" em N1 ganha uma variante só com inteiros** (6 × 49, 4 × 19, 7 × 99), que serve a adultos em N1 e à faixa B. Pode ser o mesmo código com `level` N1 e parâmetros inteiros, ou código próprio (`mult_decomposicao_inteiros`); decidir junto com §4.1.
- Texto da Microlição do Dia 1 ("Multiplicar preço quebrado também…") não muda.

---

## 6. Achado: nível de `troco_completar` diverge

- Código (`change-by-completing.v1.ts`): `level: "N0"`. Metadados (`content/templates/meta.yaml`): `level: N1`. O importador usa o nível do `meta.yaml` (`import-plan.ts`), e o teste de RN-33 usa o do código.
- **Qual vale:** **N0.** Troco com nota e preço terminado em ,50 é o caso-base de dinheiro; em p §10 eu escrevi "N0–N1", o que gerou a ambiguidade. Recomendo N0 nos dois lugares.
- **Prevenção:** `pnpm content:check` deve falhar quando o `level` do `meta.yaml` diferir do `level` declarado no Template registrado com o mesmo `code@version`. É uma regra de uma linha e evita que o pré-teste seja analisado com nível errado.

---

## 7. Pitágoras como guia, sem numerologia

### 7.1 O que é história, o que é lenda, o que é mística

| Afirmação | Estatuto | Como usar |
|---|---|---|
| Pitágoras de Samos viveu no século VI a.C. e fundou uma comunidade em Crotona | Tradição antiga, aceita em linhas gerais [V nas datas] | "Conta-se que…" |
| Não deixou nada escrito; o que sabemos vem de discípulos e de autores séculos depois | Consenso entre historiadores [V] | Dizer isso com honestidade às crianças: é uma boa lição sobre fontes |
| O "teorema de Pitágoras" | A relação já era conhecida na Babilônia (tabletes como Plimpton 322) e na Índia antes dele [V]; a prova atribuída à escola pitagórica é incerta | "A ideia é mais antiga que ele; a escola dele ficou famosa por querer **provar**" |
| Números figurados (triangulares, quadrados) com pedrinhas | Atribuídos aos pitagóricos [V]; matemática legítima | Excelente: é padrão com regra visível. E "cálculo" vem do latim *calculus*, pedrinha [V] |
| Razões da música (oitava 2:1, quinta 3:2) | Tradição pitagórica sobre cordas [V]; a história dos martelos do ferreiro é **fisicamente falsa** | Usar a corda (monocórdio), nunca os martelos |
| "Tudo é número", números masculinos/femininos, número perfeito como sagrado, tabus (feijões), transmigração das almas | Mística e religião pitagórica | **Fora.** Choca com a identidade judaico-cristã declarada e com a política de fontes; e é a porta de entrada da numerologia |
| Morte de Hipaso por revelar os irracionais | Lenda tardia [V] | Não usar |

### 7.2 Regras para o personagem (proposta de checklist editorial)

1. Pitágoras **pergunta e mostra**; não revela segredos, não "inicia" ninguém, não fala de alma, destino ou harmonia do cosmos.
2. **Proibido:** número da sorte, número pessoal, número de nascimento, "seu número", significado de números, sequências "sagradas", qualquer cálculo sobre nome ou data de nascimento da pessoa. Isso vale também para gematria e qualquer leitura de número de outras tradições (coerente com a fronteira de d1 e I6).
3. Toda fala histórica traz o verbo de tradição ("conta-se", "dizem os antigos") quando não for fato estabelecido. Fato com [V] só vai para produção conferido.
4. Falas escritas, revisadas e assinadas; nenhuma IA (I15). O guia não corrige: a correção é do Template.
5. **Sugestão:** um segundo guia para a parte de dinheiro, mais fiel ao conteúdo: **Leonardo de Pisa (Fibonacci)**, que trouxe os algarismos indo-arábicos à Europa num livro cheio de problemas de mercadores (*Liber Abaci*, 1202 [V]). Ele combina com troco, preço e juros muito melhor que Pitágoras, que combina com padrão, forma e razão. Evitar a "sequência de Fibonacci na natureza" como mística (girassol "perfeito", proporção áurea no corpo): grande parte é exagero [evidência de que muitas alegações sobre proporção áurea são mal fundamentadas; V]. Decisão de elenco: [F].

---

## 8. O chefe de matemática: transferência, não velocidade

### 8.1 O que a evidência diz

- Transferência é difícil e não acontece sozinha [evidência]: aprender um procedimento num contexto raramente se aplica a outro sem que a pessoa reconheça a estrutura comum. Problemas que **misturam** tipos (prática intercalada) ajudam a escolher a estratégia [evidência moderada, V a revisão citada]. Pressão de tempo aumenta a ansiedade matemática em quem já tem dificuldade [evidência; V a referência exata].
- Portanto o chefe testa **escolher e juntar estratégias num cenário novo**, não fazer rápido.

### 8.2 Desenho

- **Forma:** um problema de 3 a 4 etapas num cenário inédito para a pessoa, que só usa competências que ela já viu no mundo. Exemplo adulto (mundo do troco e das compras): "Você tem R$ 50. Precisa de 2 pacotes de arroz (R$ 12,90 cada) e 1 de café (R$ 14,50). (a) Dá para comprar? (b) Quanto sobra? (c) Com a sobra, o pacote de 5 kg de açúcar a R$ 19 ou o de 1 kg a R$ 4,20: qual vale mais por quilo?" Exemplo faixa B (mundo dos padrões, com Pitágoras): "O jardim de pedrinhas cresce em quadrado: 1, 4, 9… (a) Quantas pedrinhas no lado 5? (b) Você tem 30; dá para o lado 6? (c) Quantas faltam?"
- **Tipos de etapa:** numérica, escolha, **escolha com razão** (`true_false_reason`) e **encontrar o erro na conta de alguém**. Esta última é a tarefa de transferência mais barata e mais útil (conferir a conta do caixa, conferir a lição do filho).
- **Geração:** um "Template composto" que chama os núcleos puros dos Templates já existentes com sub-Sementes derivadas da Semente do chefe (determinístico, RN-30; nada de `Math.random`). Cada etapa é corrigida por código, com regra de erro nomeada. É trabalho novo em `@evolum/items` (ADR).
- **Andaime:** se errar uma etapa, o chefe oferece dica em dois degraus (1º: "o que a pergunta pede?"; 2º: a sub-conta pronta para completar), no espírito de Pólya. "Não sei" sempre disponível.
- **Proibições:**
  - cronômetro, contagem regressiva, barra de energia do tempo, bônus por rapidez (I27; também nada de "combo");
  - vidas, perder progresso, recomeçar o mundo (I4);
  - chefe como porta: o mundo seguinte está aberto antes, durante e depois (I1);
  - tesouro sorteado ou maior para quem acerta mais (I3). **O tesouro é fixo e vem por enfrentar o chefe até o fim**, com ou sem acerto, como o XP de Lição concluída;
  - nota, estrelas por desempenho ou "perfeito!" comparativo.
- **O que conta para aprendizagem:** os acertos das etapas entram no Domínio da competência (RN-20) como qualquer Item; o chefe não cria regra própria de XP.
- **Tom:** o chefe é um enigma com personagem, não um inimigo que pune. "Derrotar" é resolver; errar mostra o caminho e oferece outra instância com nova Semente.

---

## 8A. Decisão 6: "também é entretenimento, não só lição de casa"

### 8A.1 Onde a matemática ganha com isso

Concordo com a decisão, e por um motivo da minha área: **matemática bem feita é divertida por natureza**. O prazer vem do enigma resolvido, do padrão descoberto e da sensação de "agora eu entendi" [evidência: a literatura de motivação separa prazer intrínseco da tarefa de recompensa externa; V a revisão a citar]. Isso não precisa de nenhum mecanismo de vício. O que muda nas minhas recomendações:

1. **Um modo "Brincar" fora do currículo**, só de enigmas com regra clara: quadrados mágicos pequenos, balanças com pesos (álgebra sem letras), quebra-cabeças de palitos, Torre de Hanói, padrões de pedrinhas (Pitágoras), Kakuro e Sudoku pequenos, problemas de lógica tipo "quem mente". Todos com solução única verificada por código (I15) e sem cronômetro (I27).
2. **Descoberta em vez de exercício:** a pessoa mexe e o padrão aparece (arrastar pedrinhas até formar o quadrado seguinte; dobrar a corda e ouvir a oitava). Isso pede tipos de Item interativos novos (arrastar, montar), além de `numeric` e `choice`. Entram como Templates com correção determinística.
3. **Variedade fixa, não sorteada de recompensa:** o enigma varia pela Semente, mas o que se ganha não varia. A novidade está no problema, nunca no prêmio. Essa é a fronteira com I3.
4. **O chefe (§8) passa a ser o momento mais divertido do mundo**, não a prova. Reforça o que já recomendei: tesouro fixo por enfrentar, dica, sem tempo.
5. **Estímulo ao "levar para fora":** desafios de família feitos à mesa, com papel e pedrinhas, sem tela ("Monte com feijões o número triangular de lado 5 e mostre para alguém"). Isso é entretenimento que diminui a tela.

### 8A.2 Onde há tensão, dito com franqueza

| Tensão | Por que é real | Como resolver |
|---|---|---|
| **Missão: "precisar cada vez menos do app"** × "querer abrir pelo prazer" | Se o sucesso for medido por aberturas e tempo de uso, o produto passa a otimizar o contrário da missão. Todo jogo comercial chega a isso por esse caminho | **Medir sucesso por ação fora da tela e por Domínio, nunca por tempo de tela ou retorno diário.** O prazer é meio, não KPI. Nenhuma métrica de engajamento (sessões por dia, minutos) entra como meta de produto [F] |
| **Prazer × fim natural** | Jogo de entretenimento tende a não terminar; a missão quer que a pessoa saia | Cada sessão tem **fim claro e bom** (o mundo de hoje acabou, o enigma está resolvido). Nada de "só mais um" automático, fila infinita ou autoplay do próximo enigma. O modo Brincar oferece um conjunto finito por mundo |
| **I3 (sem recompensa variável)** × gosto por surpresa | Surpresa é parte do encanto (*Castle of Illusion*); baú sorteado é o mecanismo central do vício | A surpresa pode estar no **cenário e na descoberta** (um caminho escondido que se acha resolvendo um enigma, sempre o mesmo para todos), nunca no **valor** do que se recebe. Segredo determinístico ≠ caixa de sorte |
| **Sem streak** × hábito | Entretenimento costuma puxar retorno diário com sequência | Nenhum contador de dias seguidos, nenhum aviso de "você vai perder". Pode haver "o que você descobriu até agora" (acumulado, nunca regride, I5) |
| **Crianças** | Criança é mais sensível a mecanismos de retorno compulsivo [evidência geral sobre design persuasivo e infância; V com r] | Para menores, sessão sugerida curta com fim marcado e "Agora vá brincar fora" como encerramento padrão; o adulto vê quanto tempo foi usado no próprio aparelho |
| **Entretenimento × aprendizagem** | Diversão com pouca matemática vira passatempo (e o mito do "treino cerebral" volta pela porta dos fundos, I9) | Todo enigma do modo Brincar se liga a uma competência nomeada e não promete "deixar mais inteligente". Nenhum texto de "treine seu cérebro" |

### 8A.3 Minha posição

A decisão 6 é compatível com a missão **se** o prazer vier da própria matemática e da descoberta, e **se** nada no produto medir sucesso por tempo de tela. Ela é incompatível com a missão se virar justificativa para baú, streak, notificação de retorno ou métrica de engajamento como meta. Proponho que a integração (f, g, m) registre isso como regra: **"o prazer está na tarefa e na descoberta; a recompensa é fixa; o sucesso é medido fora da tela"**.

---

## 9. Riscos

1. **Infantilizar o adulto ou "escolarizar" a criança.** Mitigação: idade só muda registro; nível vem de escolha da pessoa e do Domínio.
2. **Criança de 6 a 8 sem leitura autônoma.** Sem áudio local e adulto ao lado, a faixa A vira frustração. [F] idade mínima do piloto; eu recomendaria **8 anos** se o áudio não estiver pronto.
3. **Sem Revisor para conteúdo infantil.** RN-34 exige assinatura do educador matemático; para crianças, falta perfil de Revisor de anos iniciais (e, pela rodada, de proteção infantil, com o psicólogo r). Até lá, tudo `draft`, o que no piloto familiar só funciona em build de desenvolvimento [V com o engenheiro o].
4. **Pitágoras abrir a porta da numerologia** por meio de conteúdo de terceiros ou de quem completa o personagem. Mitigação: checklist de §7.2 como regra de lint de termos (lista de palavras: "número da sorte", "numerologia", "seu número", "vibração", "número sagrado").
5. **O chefe virar prova.** Mitigação: tesouro por enfrentar, não por acertar; sem nota; dica sempre.
6. **Explosão combinatória da matriz.** 9 Templates × 4 audiences × revisão = 36 assinaturas. Começar com 2 Trilhas e 2 audiences (adulto e faixa B) e só depois abrir A, C e D.

---

## 10. Recomendações priorizadas

1. **Corrigir `mult_decomposicao`:** v2 em N2, sem exceção a RN-33; Dia 1 aponta para v2; criar a variante N1 com inteiros.
2. **Corrigir `troco_completar` para N0** no `meta.yaml` e adicionar a checagem `meta.level == template.level` em `content:check`.
3. **ADR "eixo de dificuldade":** N0–N6 + N−, `audience` no Template, níveis internos e mundos por assunto na interface.
4. **ADR "ponto de partida":** autodescrição + prova de porta fixa de 3 Itens, opcional, local, sem nota; confirmar com o fundador que não fere §11 item 15 [F].
5. **Templates novos, prioridade 1:** `amigos_do_dez`, `agrupar_dezenas`, `dobro_metade`, `repartir_igual`, `estimativa_faz_sentido`. Prioridade 2: `numeros_figurados`, `area_quadradinhos`, `perimetro_cerca`, `tabuada_arranjo`, `ler_grafico_barras`.
6. **Template composto para o chefe**, com sub-Sementes, etapas corrigidas por código, dica em dois degraus e tesouro fixo por conclusão.
7. **Checklist editorial de Pitágoras** (§7.2) e decisão de elenco sobre Fibonacci como guia do dinheiro [F].
8. **Revisor de anos iniciais** para conteúdo infantil de matemática; conferir BNCC [V] antes de citar códigos.
9. **Decisão 6 (entretenimento):** modo "Brincar" com enigmas finitos e de solução única, descoberta determinística, desafios de família fora da tela; sucesso medido por ação fora da tela e Domínio, nunca por tempo de uso [F] (§8A).
