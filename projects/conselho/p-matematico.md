# Parecer do Matemático — Trilha Mente, Lógica e Matemática

> Conselho EVOLUM · papel: matemático (resolução de problemas, lógica, educação matemática) · 29/11/2026
> Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md`, trechos de `TodaAConversa.txt` (diagnóstico inicial de 12 questões, cálculo mental, Soroban/Trachtenberg, treino de 30 min, públicos-alvo, estrutura pedagógica).
> Convenção: **[evidência]** = resultado com literatura consolidada que conheço com segurança; **[hipótese]** = proposta minha a validar; **[verificar]** = dado que precisa ser conferido antes de publicar.

---

## 1. Diagnóstico honesto do que existe hoje

1. **A trilha de mente nasceu para outra pessoa.** Todo o material de raciocínio da conversa de origem (diagnóstico de 12 questões, 48 × 52, sequência 1, 2, 6, 15, 31, 56, cordas que queimam, mentirosos A/B/C, ângulo do relógio às 3h15) foi desenhado para um adulto **formado em Matemática, de 41 anos, preparando concurso**. O público declarado do Evolum é outro: jovem que "terminou a escola com dificuldades em matemática e interpretação", mãe com 20 minutos por dia, idoso. Para esse público, aquele diagnóstico é uma parede: a pessoa erra 10 de 12 no dia 1 e não volta. **A trilha precisa começar em numeracia funcional, não em quebra-cabeça.**

2. **"Cálculo mental rápido" foi a porta de entrada do projeto, mas não deve ser o centro da trilha.** Velocidade aritmética é útil e motivadora, porém o que muda a vida de quem tem pouca escolaridade é: sentido de número, proporção, porcentagem, juros, estimativa, leitura de dados e raciocínio condicional ("se… então…"). Técnicas de velocidade entram como ferramenta, não como fim.

3. **O treino de 30 min/dia (5+5+5+10+5) é do piloto pessoal.** Para o produto, a unidade tem de ser a microlição de 5–15 min já prevista no histórico. Proposta: sessão padrão de ~10 min (seção 5).

4. **Questões de "qual o próximo número?" são matematicamente mal postas.** Qualquer sequência finita admite infinitas continuações (existe sempre um polinômio que passa pelos termos dados e por qualquer valor seguinte). Em teste de "QI" isso se resolve por convenção implícita ("a regra mais simples"), o que penaliza justamente quem tem menos repertório escolar. No Evolum, sequências devem vir **com contexto que fixa a regra** ("Ana guarda R$ 15 por semana…") ou como **múltipla escolha de regras** ("qual regra gera 2, 6, 12, 20?"). Isso também torna a correção automática inequívoca.

5. **Coerência com a Constituição.** O histórico já proíbe prometer "aumento geral de inteligência". A trilha precisa honrar isso em microcopy, marketing e métricas: nada de "QI", "idade cerebral", "ative 100% do cérebro". Ver seção 3.

---

## 2. Progressão: do zero ao raciocínio abstrato

Princípio: **cada nível tem um "piso funcional" (o que a pessoa consegue fazer na vida real ao dominá-lo)**. A árvore mostra essas competências, não notas.

| Nível | Nome sugerido | Conteúdo central | Piso funcional (o que a pessoa passa a fazer) |
|---|---|---|---|
| N0 | Raízes do número | Ler/escrever números até milhões, valor posicional, vírgula decimal e dinheiro (cédulas/moedas), comparar, arredondar, estimar ordem de grandeza | Conferir troco, ler preço, conta de luz e saldo |
| N1 | Operar com estratégia | 4 operações com estratégias mentais (completar, compensar, decompor, dobro/metade), tabuada com compreensão (não decoreba pura), divisão como repartir e como "quantas vezes cabe" | Calcular compras, dividir conta, conferir parcelas |
| N2 | Partes e proporções | Frações como parte e como divisão, decimais, porcentagem (10%, 1%, 5%, 25%, 50%), regra de três, razão, preço por unidade, conversão de medidas | Comparar ofertas, calcular desconto e reajuste, receita de cozinha |
| N3 | Padrões e álgebra como balança | Expressões com "caixa vazia", equações de 1º grau como balança, sequências com regra dada, gráficos e tabelas simples, média | Planejar orçamento, entender gráfico de notícia |
| N4 | Lógica e incerteza | Conectivos (e/ou/não/se…então), contrapositiva vs. recíproca, quantificadores (todo/algum/nenhum), falácias comuns, contagem sistemática, probabilidade básica, risco | Desconfiar de golpe, ler contrato e promessa, avaliar "chance" |
| N5 | Resolver problemas novos | Heurísticas de Pólya, trabalhar de trás para frente, casos particulares, desenhar, invariantes, paridade, casa dos pombos, princípio do extremo, decomposição de problemas (pensamento computacional) | Atacar um problema que nunca viu, com método |
| N6 | Abstração e prova | Generalizar, argumentar por que algo é sempre verdade, demonstrar, modelar situações, juros compostos e crescimento exponencial | Explicar e defender um raciocínio; modelar decisões |

Observações:
- **N0–N2 é onde está o maior impacto social** e onde a maioria dos usuários-alvo deve passar meses. **[hipótese]** O INAF (Indicador de Alfabetismo Funcional) mostra historicamente uma fração grande de adultos brasileiros em níveis rudimentares de numeracia **[verificar o número da edição mais recente antes de citar]**.
- N4 conversa diretamente com a trilha "Aprenda a se proteger" (golpes, desinformação). Recomendo que os mesmos itens de lógica sejam reutilizados lá: um só motor, dois contextos.
- N5–N6 é onde entram olimpíadas. A OBMEP tem acervo grande de problemas e material gratuito (Portal da Matemática, bancos de questões) **[verificar licença de reutilização antes de importar qualquer item]**.
- Não há "fim": o usuário formado pode ser posicionado direto em N4–N6 pelo diagnóstico.

---

## 3. Cálculo mental, "treino cerebral" e QI: o que é evidência e o que é mito

| Afirmação | Status | Comentário |
|---|---|---|
| Prática de recuperação (testar-se) melhora retenção mais que reler | **[evidência]** forte | Roediger & Karpicke (2006) e literatura de *retrieval practice*. Base do formato "pergunta antes de explicação". |
| Espaçamento das revisões melhora retenção de longo prazo | **[evidência]** forte | Meta-análise de Cepeda et al. (2006). |
| Intercalar tipos de problema (interleaving) melhora a escolha de estratégia em matemática | **[evidência]** boa | Rohrer & Taylor (2007) e trabalhos seguintes. Atenção: ao aluno parece mais difícil; não confundir desconforto com fracasso. |
| Exemplos resolvidos ajudam iniciantes; para avançados, problemas abertos são melhores | **[evidência]** boa | Efeito do exemplo resolvido / teoria da carga cognitiva (Sweller) e *expertise reversal*. Justifica começar N0–N2 com exemplo resolvido e N5 com problema aberto. |
| Fluência em fatos básicos (somas, tabuada) libera memória de trabalho para raciocinar | **[evidência]** razoável | Por isso a tabuada entra, mas com estratégias (dobro, 5× = metade de 10×), não decoreba punitiva. |
| Treino de cálculo mental torna a pessoa mais rápida **naquilo que treinou** | **[evidência]** | Transferência próxima é real. |
| Treino cognitivo (jogos, n-back, cálculo) aumenta inteligência geral / QI | **mito / não sustentado** | Revisões como Simons et al. (2016, *Psychological Science in the Public Interest*) e as meta-análises de Melby-Lervåg & Hulme (2013, memória de trabalho) e de Sala & Gobet (xadrez, música, treino cognitivo) não encontram transferência distante robusta. O ganho de inteligência fluida com dual n-back (Jaeggi et al., 2008) não se replicou de forma consistente. A FTC dos EUA multou a Lumos Labs (Lumosity) em 2016 por alegações enganosas. **O Evolum não deve prometer nada disso.** |
| Soroban/Anzan produz calculistas muito rápidos | **[evidência]** para crianças com treino longo | Resultados expressivos exigem anos de prática, em geral começando na infância. Transferência para matemática geral é **controversa**. Para adulto com pouca escolaridade, custo de entrada alto e retorno funcional baixo. **Recomendação: módulo opcional/avançado, não núcleo.** |
| Método Trachtenberg | **sem evidência educacional rigorosa que eu conheça** | São algoritmos corretos e curiosos. Ótimos como "desafio" para quem gosta; não para alfabetização numérica. |
| "Matemática védica" | **cuidado com o nome** | Os truques são válidos (são álgebra disfarçada), mas o rótulo "védico" é contestado por historiadores e matemáticos: o livro de 1965 de Bharati Krishna Tirthaji não deriva os sutras dos Vedas de forma demonstrada. Se usar, chamar de "atalhos algébricos" e mostrar **por que** funcionam. |
| Truques (quadrado de terminados em 5, (100−a)(100−b)) | válidos | Ensinar **sempre com a justificativa algébrica**: (10a+5)² = 100·a(a+1) + 25. O truque vira porta para álgebra (N3/N6). Truque sem porquê é decoreba. |
| Ansiedade matemática prejudica desempenho; cronômetro visível pode piorá-la | **[evidência]** para a ansiedade; **[hipótese plausível]** para o cronômetro | Ashcraft e colegas documentam o efeito. Decisão de produto: **cronômetro desligado por padrão**; modo "velocidade" é opcional e só após domínio. |

**Mensagem para o usuário (sugestão de microcopy):** "Você vai ficar mais rápido e mais seguro com números e com raciocínio nos tipos de problema que praticar. Isso não mede sua inteligência nem seu valor."

**Técnicas de cálculo mental que eu priorizaria (ordem):** completar até a dezena/centena (troco), compensar (48 + 29 = 48 + 30 − 1), decompor (6 × 4,90 = 6 × 5 − 6 × 0,10), dobro/metade (×5 = ×10 ÷ 2; ×25 = ×100 ÷ 4), porcentagens-âncora (10%, 1%, 50%, 25%, 5% = metade de 10%), estimativa por arredondamento e verificação por ordem de grandeza, produto notável (48 × 52 = 50² − 2²). Só depois: quadrados terminados em 5, Trachtenberg, Soroban.

---

## 4. Tipos de questão e geração/correção automática no servidor

### 4.1 Princípio de engenharia

**Questão = template paramétrico + seed.** O banco não guarda milhares de questões escritas à mão; guarda **templates revisados por humanos**, cada um com um gerador determinístico em TypeScript puro (sem dependência de Next/ORM, coerente com `packages/core`). A instância é reproduzida a partir de `(template_id, versão, seed)`. A resposta **nunca** vai ao cliente: o servidor recalcula o gabarito a partir da seed na correção.

Isso resolve de uma vez: volume de questões, "problemas novos vs. repetição", correção server-side exigida no prompt mestre, auditoria (qualquer tentativa é reproduzível) e a regra "IA não publica autonomamente" (IA pode **sugerir** templates; humano aprova; instâncias são código, não texto gerado).

### 4.2 Tipos

| Tipo | Uso | Correção automática |
|---|---|---|
| Resposta numérica | Padrão para cálculo (preferir à múltipla escolha: chute em 4 opções acerta 25%) | Normalizar entrada BR: vírgula decimal, ponto de milhar, "R$", espaços; aceitar frações equivalentes; tolerância só quando declarada no template |
| Múltipla escolha com distratores diagnósticos | Lógica, conceitos, comparação | Cada distrator é ligado a um **erro conceitual nomeado** (ex.: "somou porcentagens sucessivas"); o feedback explica aquele erro |
| Ordenar / associar | Valor posicional, etapas de resolução, conectar situação a operação | Comparação de permutação/pares |
| Verdadeiro/Falso com justificativa escolhida | Lógica (recíproca, contrapositiva) | Ambos precisam estar certos |
| Estimativa | "Mais perto de 30, 300 ou 3.000?" | Faixa |
| Passo a passo guiado | Pólya em N5 | Cada passo numérico corrigido; reflexão final não pontuada |
| Problema aberto/reflexão | "Explique como pensou" | **Não pontuar automaticamente no MVP**; vale XP de participação, não de domínio |
| Lógica com solução única (mentirosos, grade de dedução) | N4–N5 | Gerador + **resolvedor por força bruta** garante solução única antes de publicar a instância |

### 4.3 Requisitos do gerador (checklist para o engenheiro)

- PRNG com seed (determinístico), nunca `Math.random()`.
- Restrições explícitas nos parâmetros (resultado inteiro quando o nível exige, valores monetários com 2 casas, sem números "feios" em N0–N1).
- Distratores calculados a partir de regras de erro e **deduplicados** (distrator igual à resposta é bug clássico).
- Contextos de texto em PT-BR simples, com variantes (nomes, produtos, cidades) e versão em áudio.
- **Testes baseados em propriedades** (ex.: `fast-check`): para 10.000 seeds, a resposta confere com uma implementação independente, distratores são distintos, números dentro da faixa.
- Versionamento: mudar gerador cria nova versão; tentativas antigas apontam para a versão usada (o prompt mestre já exige preservar versões).

### 4.4 Esboço de dados (encaixa no domínio Assessment)

- `skills` (competência atômica, ex.: `pct.10.de.valor`, `troco.completar`), com pré-requisitos.
- `item_templates` (skill_id, versão, generator_key, faixa de parâmetros, dificuldade inicial, estado editorial).
- `item_instances` (template_id, versão, seed, params JSON, user_id, created_at) — gabarito **não** persiste em coluna exposta.
- `attempts` (instance_id, resposta bruta, resposta normalizada, correto, latência_ms, dicas usadas, erro_diagnosticado).
- `user_skill_state` (rating, nº de acertos espaçados, próxima revisão, status de domínio).

---

## 5. Dificuldade adaptativa e domínio

**Recomendação para o MVP: simples, transparente e testável.**

1. **Rating tipo Elo por competência** (usuário × item/template). Literatura de aplicação educacional: Pelánek (2016) revisa o uso de Elo em sistemas adaptativos. É barato, online, sem treino de modelo. Alternativas mais sofisticadas (Knowledge Tracing bayesiano — Corbett & Anderson, 1995; IRT) ficam para quando houver dados.
2. **Alvo de acerto ~75–85%** na prática diária. **[hipótese/heurística]** Há um resultado teórico (Wilson et al., 2019, *Nature Communications*) sugerindo ~85% como ótimo para certos aprendizes, mas foi derivado para modelos de aprendizado de máquina; usar como ponto de partida e calibrar com dados reais.
3. **Domínio** (o "Domínio demonstrado" que paga 50 XP / 10 Seeds) **[hipótese a calibrar]**: rating acima do limiar da competência **e** acertos em pelo menos 2 sessões separadas por ≥ 1 dia, com instâncias diferentes. Domínio no mesmo minuto não é domínio, é memória de curto prazo.
4. **Revisão espaçada** por competência, não por item: intervalos crescentes após acerto (ex.: 1, 3, 7, 16, 35 dias) e reinício curto após erro. Algoritmos maduros (SM-2, FSRS) podem substituir depois.
5. **Regra de recuo**: 2 erros seguidos na mesma competência → oferecer exemplo resolvido e item mais fácil de pré-requisito. Nunca punir; nunca mostrar "você regrediu".
6. **Diagnóstico inicial** = teste adaptativo curto (8–12 itens) que começa em N1 e sobe/desce. Não é avaliação de inteligência; o resultado mostrado é "por onde começar".

**Sessão padrão (~10 min) [hipótese]:** 2 itens de revisão espaçada → 1 exemplo resolvido da competência nova → 4–5 itens novos com dificuldade adaptativa → 1 problema aplicado (finanças/vida) → 1 pergunta de metacognição ("qual estratégia você usou?", não pontuada).

---

## 6. Problemas novos vs. repetição

São coisas diferentes e as duas são necessárias:

- **Repetição espaçada** constrói fluência (fatos, procedimentos). Aqui repetir *o mesmo tipo* é desejável, com instâncias novas.
- **Problemas novos** constroem transferência e flexibilidade. Aqui o problema precisa ter **estrutura** diferente, não só números diferentes.

Regras práticas:
- Mesmo template com nova seed = **isomorfo** (bom para prática e para avaliar sem decorar a resposta). Não chamar isso de "problema novo".
- "Problema novo" = template de outra família ou contexto não treinado. Avaliações dos dias 15/30/45… usam **formas paralelas** + **itens de transferência** (mesma matemática em contexto nunca visto), como a própria conversa de origem já intuiu.
- **Anti-farming**: Seeds/XP por domínio e por item novo; repetir itens já dominados no mesmo dia rende pouco ou nada (o prompt mestre já pede "evite farming de repetições").
- Recompensa por **acerto individual** em múltipla escolha incentiva chute. Recompensar sessão concluída e domínio demonstrado, não cada clique certo.

---

## 7. Aplicação às finanças do dia a dia

A matemática da trilha deve ser **o motor** da trilha de autonomia financeira, com o mesmo banco de competências. Famílias de templates prioritárias:

| Situação | Matemática | Erro comum a diagnosticar |
|---|---|---|
| Troco, conferir cupom | adição/subtração com decimais | esquecer centavos, alinhar vírgula errado |
| Atacado vs. unidade | preço por unidade, divisão | achar que embalagem maior é sempre mais barata |
| Promoção "leve 3 pague 2" vs. "30% off" | porcentagem e razão | comparar descontos nominais |
| À vista vs. parcelado | multiplicação, diferença, juros embutidos | olhar só o valor da parcela |
| Aumento seguido de desconto | porcentagens sucessivas (1,2 × 0,8 = 0,96) | achar que +20% −20% volta ao início |
| Dívida no cartão/cheque especial | juros compostos, crescimento exponencial | pensar em juros simples; ignorar tempo |
| Poupar pouco por mês | progressão aritmética, depois juros compostos | subestimar efeito do tempo |
| Orçamento | soma, proporção da renda, média | não separar fixo de variável |
| Golpe "dobre seu dinheiro" | razão, probabilidade, lógica condicional | confiar em retorno garantido alto |

Cuidados: **taxas reais de juros mudam**; templates usam taxas **parametrizadas e rotuladas como ilustrativas**, com um painel editorial para atualizar referências (ex.: Selic, taxas médias do Banco Central) **[verificar fonte oficial ao publicar]**. Nada de recomendação de investimento individual; isso é ensino de cálculo e de critério.

---

## 8. Heurísticas de resolução de problemas (Pólya, para todos)

Pólya ("A arte de resolver problemas") propõe quatro fases: **compreender o problema → elaborar um plano → executar o plano → retrospecto** (verificar e generalizar). Adaptação em linguagem simples para o app:

1. **Entender:** "O que eu quero descobrir? O que eu já sei?"
2. **Planejar:** "Já vi algo parecido? Dá para desenhar? Dá para começar pelo fim? Dá para testar com um número menor?"
3. **Fazer:** com calma, um passo de cada vez.
4. **Conferir:** "A resposta faz sentido? O troco é menor que a nota? Dá para resolver de outro jeito?"

O passo 4 (estimativa e conferência) é o de maior retorno para o público N0–N2 e o mais negligenciado na escola. Toda questão aplicada deveria ter, às vezes, a pergunta "essa resposta faz sentido?".

Pensamento computacional (decompor, reconhecer padrão, abstrair, criar passo a passo) entra em N3–N5 como linguagem comum com a trilha de trabalho/tecnologia, sem exigir programação.

---

## 9. Riscos e contradições a resolver

1. **Público vs. material**: o conteúdo existente é de nível universitário; o público é de baixa escolaridade. Sem N0–N2 bem feitos, o produto falha com quem mais precisa.
2. **Baixo letramento**: questão de matemática que exige ler parágrafo vira teste de leitura. Exigir áudio, imagens de cédulas/produtos e frases curtas; medir separadamente leitura e matemática.
3. **Cronômetros e ranking**: risco de ansiedade e humilhação; contradiz a Constituição. Desligados por padrão.
4. **Alegações de efeito**: "melhore seu raciocínio" é defensável para habilidades treinadas; "fique mais inteligente" não é. Revisão de copy por alguém com esse critério.
5. **Medição do piloto**: pré/pós sem grupo de comparação não prova eficácia (efeito de prática, regressão à média, seleção de quem continua). Usar formas paralelas, itens de transferência e, quando possível, comparação com lista de espera. O histórico já reconhece que o piloto pessoal não prova nada populacional; isso vale também para o piloto do app.
6. **Gabarito no cliente / cálculo de recompensa no cliente**: proibido (já está no prompt mestre); o modelo template+seed torna isso natural.
7. **Itens importados (OBMEP, livros)**: licença e atribuição antes de usar.
8. **LLM corrigindo matemática**: não usar para correção no MVP; LLMs ainda erram aritmética e lógica em casos de borda. Correção é código determinístico.

---

## 10. Dia 1 — exemplo concreto de 10 questões

Perfil: adulto com pouca escolaridade, sem diagnóstico ainda. Funciona como **sessão de boas-vindas + início do diagnóstico adaptativo**: começa fácil (garantir uma primeira experiência de acerto) e sobe. Todas são instâncias de templates; os números abaixo são uma seed de exemplo. Sem cronômetro. Áudio disponível em todas.

| # | Competência | Tipo | Enunciado | Resposta | Distratores diagnósticos / feedback |
|---|---|---|---|---|---|
| 1 | Valor posicional (N0) | Múltipla escolha | Qual valor é **maior**: R$ 1.050 ou R$ 1.500? | R$ 1.500 | Escolher 1.050 indica leitura dígito a dígito ("tem 5 no fim"). Feedback mostra milhar, centena, dezena com cédulas. |
| 2 | Troco por completar (N0–N1) | Numérica | Você comprou R$ 13,50 e pagou com uma nota de R$ 20. Qual é o troco? | R$ 6,50 | 7,50 (erro de "empresta 1"), 6,00 (ignora centavos). Estratégia: 13,50 → 14 (+0,50) → 20 (+6) = 6,50. |
| 3 | Adição por compensação (N1) | Numérica | Quanto é 48 + 29? | 77 | 67 (esqueceu o "vai 1"). Dica: 48 + 30 = 78, tira 1. |
| 4 | Multiplicação por decomposição (N1) | Numérica | Um pacote de café custa R$ 4,90. Quanto custam 6 pacotes? | R$ 29,40 | 24,54 / 29,00. Estratégia: 6 × 5 = 30, menos 6 × 0,10 = 0,60 → 29,40. |
| 5 | Padrão com regra dada (N1–N3) | Numérica | Ana guarda R$ 15 toda semana. Depois de 1 semana tem R$ 15; de 2, R$ 30. Quanto terá depois de 6 semanas? | R$ 90 | 75 (contou 5 semanas), 105. A regra está no texto: sem ambiguidade de "próximo número". |
| 6 | Preço por unidade (N2) | Múltipla escolha | Arroz: pacote de 5 kg por R$ 27,50 ou pacote de 1 kg por R$ 6,20. Qual sai mais barato **por quilo**? | O de 5 kg (R$ 5,50/kg) | "O de 1 kg porque o preço é menor" → feedback explica preço total vs. preço por quilo. |
| 7 | Porcentagem-âncora (N2) | Numérica | Uma blusa custa R$ 80 e tem 10% de desconto. Quanto você paga? | R$ 72 | 8 (calculou só o desconto), 70 (tirou 10 reais). Estratégia: 10% = dividir por 10. |
| 8 | Raciocínio inverso (N1–N3) | Numérica | Maria gastou R$ 35 na feira e ficou com R$ 65. Quanto ela tinha antes? | R$ 100 | 30 (subtraiu). Feedback: "começar pelo fim" — primeira heurística de Pólya apresentada. |
| 9 | Lógica condicional (N4) | Múltipla escolha | Regra: "Todo boleto pago até o dia 10 não tem multa." O boleto de João **não teve multa**. Podemos ter **certeza** de que ele pagou até o dia 10? (a) Sim (b) Não, pode haver outro motivo (c) Não, ele pagou atrasado | (b) | (a) = erro da recíproca (afirmar o consequente). (c) conclui demais. Ponte direta com a trilha de golpes e desinformação. |
| 10 | Problema aplicado + conferência (N2) | Numérica + reflexão | Uma geladeira custa R$ 500 à vista ou 10 parcelas de R$ 60. Quanto você paga **a mais** no parcelado? Depois: "Essa resposta faz sentido? Em quais situações ainda poderia valer a pena parcelar?" | R$ 100 | 10 (comparou só uma parcela: 60 − 50), 600 (deu o total, não a diferença). A reflexão não é pontuada (XP de participação). |

**Ramificação adaptativa [hipótese]:** se a pessoa acerta 1–4 com facilidade, o diagnóstico já salta para itens de N2–N4; se acerta 9–10 sem esforço, o dia 2 oferece itens como 48 × 52 (produto notável), +20% −20% (porcentagens sucessivas), contagem de cumprimentos entre 10 pessoas (45) e o problema dos mentirosos com solução única verificada por resolvedor — ou seja, o diagnóstico da conversa de origem passa a ser **o teto**, não o piso.

**Fechamento do dia 1:** mostrar as competências que brotaram na árvore ("Troco", "Desconto de 10%"), não uma nota. Missão do mundo real opcional: "Na próxima compra, calcule o troco antes do caixa e confira."

---

## 11. Recomendações objetivas (ordem de prioridade)

1. Reescrever a trilha de mente a partir de **N0–N2 com contexto de dinheiro e casa**; mover o diagnóstico de 12 questões da conversa para o topo da escala.
2. Implementar o **motor template + seed + correção server-side** em `packages/core`, com testes de propriedade, antes de escrever conteúdo em massa. É a peça técnica que destrava todo o resto (finanças, lógica, golpes).
3. Começar com **~15–20 templates** cobrindo as competências do dia 1 a 7, revisados por um educador matemático, em vez de centenas de questões escritas à mão.
4. **Elo por competência + revisão espaçada + domínio em ≥ 2 sessões** como regra inicial; calibrar com dados do piloto.
5. **Nenhuma promessa de QI**; cronômetro opcional; Soroban/Trachtenberg como módulos opcionais de "desafio", sempre com o porquê algébrico.
6. Definir com o pedagogo e o responsável pela trilha financeira um **catálogo único de competências** (`skills`) compartilhado entre trilhas.
7. Plano de avaliação do piloto com formas paralelas e itens de transferência, declarando de antemão o que conta como sucesso.

**Pendências [verificar]:** dado atual do INAF; licença do material OBMEP; fontes oficiais para taxas de juros ilustrativas; revisão das microcopies por alguém de educação de jovens e adultos (EJA), que tem experiência com o público-alvo real.
