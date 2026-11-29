# Parecer C — UX e UI do EVOLUM

> Papel: designer de UX/UI especializado em apps educacionais inclusivos e em pessoas com pouca familiaridade digital.
> Fontes lidas: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e trechos de `TodaAConversa.txt` (mockups "Dia 1 de 90", "Duolingo para a vida", Evolum Store, Árvore da Vida, requisitos de identidade visual e de democratização).
> Convenção: **[H]** marca hipótese a validar com usuários ou medição. Não cito estudos nem números que eu não consiga sustentar.

---

## 0. Resumo executivo

1. **O público define o produto mais que o "Duolingo".** Quem não tem dinheiro costuma ter um Android de entrada, pouca franquia de dados, às vezes um celular dividido com a família e, muitas vezes, dificuldade de leitura. Cada decisão de UX deve passar por cinco filtros: **ler pouco, carregar pouco, errar sem vergonha, voltar sem culpa, aparelho dividido**.
2. **Três contradições nos documentos precisam de decisão antes do design final** (seção 1): a árvore que dá nota ao "Espírito", uma loja que vende "mentoria" com Seeds, e "Duolingo para a vida" junto com "não maximizar tempo de tela".
3. **Navegação proposta com 4 abas:** *Hoje · Aprender · Minha Árvore · Eu*. A loja **não** vira aba principal, fica dentro de "Eu → Carteira". Isso diminui o peso comercial e mantém o foco em aprender.
4. **Ritmo de lição menor do que o previsto:** 3 a 7 minutos por padrão, em vez de 5 a 15 **[H]**, com áudio em todo texto essencial e no máximo uma ideia nova por tela.
5. **Constância sem streak punitivo:** contar "dias praticados na semana", com meta semanal escolhida pela pessoa. Nada se perde quando ela some.
6. **Árvore = mapa de competências demonstradas**, nunca medida de valor, fé ou saúde. A dimensão espiritual aparece como **jardim pessoal sem números**, opcional.
7. **Desempenho é requisito de acessibilidade:** orçamento de JS e de dados por tela, ilustrações em SVG leve, nada de animação essencial, conteúdo de lição pré-baixável.

---

## 1. Premissas fracas e contradições que encontrei

| # | Onde | Problema | Recomendação |
|---|---|---|---|
| 1 | Mockup "Minha Árvore da Vida" na conversa: *Mente 65%, Corpo 40%, Alma 35%, Espírito 25%* | Contradiz a Constituição ("não atribuir nota ao valor humano, à dignidade ou à espiritualidade"). Para quem é religioso, um "Espírito 25%" é lido como julgamento, por mais que a legenda diga o contrário. | Retirar percentuais de Alma/Espírito. Usar a árvore só para **competências demonstradas** (ex.: "Orçamento doméstico: praticando"). Espiritualidade vira um espaço sem métricas. |
| 2 | Loja: "mentoria extra (120)", "sessão extra com IA", "biblioteca complementar (150)" | Se a mentoria ou a biblioteca ajudam a aprender, cobrar Seeds por elas é bloquear o essencial pelo desempenho. Isso cria desigualdade entre quem tem tempo e quem não tem, exatamente o que o projeto quer evitar. | No MVP, a loja tem **só itens cosméticos ou simbólicos** (temas, molduras, folhas da árvore). Conteúdo educacional fica sempre livre. |
| 3 | "Certificado físico comemorativo 300 Seeds" no protótipo | Promessa física sem orçamento nem logística. Para uma pessoa pobre, um item prometido que não chega destrói a confiança. | Não mostrar na UI até haver financiamento. Nenhum item "em breve" com preço visível. |
| 4 | "Duolingo para a vida" vs. "não otimizar tempo de tela" | O que o Duolingo tem de mais forte em engajamento (streak, ligas, notificações insistentes) é o que a Constituição proíbe. Copiar o ritmo sem esses mecanismos pode reduzir o retorno. | Assumir que a retenção vai ser menor **[H]** e compensar com valor prático percebido (a missão funcionou na vida real) e com vínculo comunitário (igreja, ONG, grupo). Medir "voltou porque quis", não minutos. |
| 5 | Microlições de 5–15 min | 15 min é longo para quem lê com dificuldade, estuda no ônibus ou tem pouco dado. | Padrão de 3 a 7 min, em blocos de 1 min que podem ser retomados **[H]**. |
| 6 | Níveis Semente → Aprendiz → … → Transformador → Mentor → Legado | "Transformador" e "Legado" soam como hierarquia de valor pessoal. "Mentor" sugere autoridade para orientar outros, o que um contador de XP não garante. | Nomear níveis como **fases da planta** (Semente, Broto, Muda, Árvore jovem, Árvore, Árvore frutífera…) e deixar claro que medem prática acumulada. "Mentor" deve ser papel concedido por critério, não nível de XP. |
| 7 | Sefirot como estrutura da árvore | Dez termos hebraicos são carga cognitiva alta para o público-alvo e uso sensível de tradição judaica. | Nomes em português na interface principal ("Propósito", "Compreensão"…). A camada simbólica/cabalística vira conteúdo de estudo opcional, com revisão de especialistas. |
| 8 | Mockup "Dia 1 de 90" com horário fixo (07h45 despertar, 08h00 devocional…) | Rotina de quem tem horário flexível. Trabalhador de turno, mãe solo ou desempregado não se reconhece nela. | A rotina é montada pela pessoa a partir de blocos ("de manhã / à tarde / à noite"), sem horários impostos. Devocional é um bloco opcional. |
| 9 | "Diagnóstico inicial" | Para quem foi humilhado na escola, um "teste" no primeiro minuto afasta. | Chamar de **"Por onde começar?"**, com poucas perguntas, botão "pular" sempre visível e sem nota no final. |
| 10 | Cadastro antes do onboarding (fluxo do prompt mestre) | E-mail e senha são barreira real para parte do público **[H]**: e-mail esquecido, senha perdida. | Primeira lição **antes** do cadastro (modo visitante, progresso local) e conta criada depois para "guardar sua árvore". Ver 4.1. |

---

## 2. Princípios de experiência

1. **Ler pouco, entender tudo.** Uma ideia por tela, frases de até 15 palavras (meta), palavras do dia a dia. Todo texto essencial tem botão de ouvir.
2. **Errar é parte do caminho.** O erro gera explicação, não punição: sem vidas, sem corações, sem bloqueio.
3. **Voltar sem culpa.** Ausência não tira nada. Quem volta é recebido com "Que bom te ver", nunca com "Você perdeu sua sequência".
4. **A vida real é o objetivo.** Cada unidade termina numa missão prática curta, e a pessoa diz com honestidade se fez, se tentou ou se não deu.
5. **Fé transparente e livre.** A inspiração cristã aparece na entrada (missão declarada). Conteúdo religioso é uma trilha e um "versículo do dia" que dá para desligar. Nenhuma recompensa depende de fé.
6. **Funcionar no celular mais simples.** Se não funciona num Android de entrada com 3G instável, não está pronto.
7. **Dignidade antes de engajamento.** Nenhuma tela compara pessoas. Nenhuma métrica fala sobre o valor de alguém.
8. **Celular dividido.** Pode haver mais de uma pessoa no mesmo aparelho: perfis rápidos, sair fácil, nada íntimo visível na tela inicial.
9. **Explicar o porquê.** Toda recompensa diz de onde veio ("+5 Seeds porque você concluiu a lição"). Toda regra da economia pode ser lida numa tela simples.

---

## 3. Arquitetura de informação

### 3.1 Navegação principal (barra inferior, 4 itens, ícone + rótulo sempre)

```
┌────────────┬────────────┬──────────────┬────────────┐
│   Hoje     │  Aprender  │ Minha Árvore │     Eu     │
└────────────┴────────────┴──────────────┴────────────┘
```

| Aba | Conteúdo |
|---|---|
| **Hoje** | Próxima lição (1 botão grande), revisão do dia, missão em andamento, constância da semana, versículo do dia (opcional) |
| **Aprender** | Escolas/trilhas → unidades → lições; busca simples; conteúdos baixados |
| **Minha Árvore** | Visualização de competências, jardim pessoal (espiritualidade, sem números), histórico de frutos (missões feitas) |
| **Eu** | Carteira de Seeds → Loja; conquistas; preferências (áudio, tamanho de letra, contraste, fé on/off, notificações, dados); perfis do aparelho; privacidade (exportar/excluir); ajuda |

Por que a loja não é aba: aba principal sinaliza prioridade. Comprar não é o centro do produto. **[H]** Se nos testes as pessoas não acharem a loja, ela pode subir para atalho na carteira da tela Hoje, mas não vira aba.

### 3.2 Hierarquia de conteúdo (como aparece para o usuário)

`Escola` (ex.: Escola da Mente) → `Trilha` → `Unidade` → `Lição` → `Atividade`

Na interface, chamar School de **Escola**, Path de **Trilha**, Unit de **Etapa** e Lesson de **Lição**. "Currículo" e "Unidade" soam escolares demais para quem teve experiência ruim na escola **[H]**.

### 3.3 Mapa de telas do MVP

```
Entrada (missão transparente)
 ├─ Começar sem conta → Por onde começar? → Primeira lição → Feedback → "Guardar minha árvore" (cadastro)
 └─ Já tenho conta → Entrar
Hoje
 ├─ Lição → Atividades → Feedback por item → Fim da lição (XP/Seeds explicados) → Missão
 ├─ Revisão
 └─ Missão → "Fiz / Tentei / Não deu"
Aprender → Escola → Trilha → Etapa → Lição
Minha Árvore → Galho (competência) → o que já pratiquei / o que vem
Eu → Carteira (extrato) → Loja → Confirmar troca → Recibo
   → Preferências / Privacidade / Ajuda / Trocar perfil
```

---

## 4. Fluxos principais

### 4.1 Entrada e onboarding (meta: primeira lição em até 2 minutos **[H]**)

1. **Entrada:** quem somos em 3 linhas, inspiração cristã declarada, "gratuito para sempre no essencial", "não vendemos seus dados". Botão "Começar agora".
2. **Como prefere aprender?** [Ouvir e ler] [Só ler] e tamanho da letra (A / A+ / A++), com prévia imediata.
3. **O que você quer melhorar primeiro?** (escolhe 1, pode mudar depois): Pensar melhor · Cuidar do corpo · Lidar com emoções · Organizar o dinheiro · Ler e escrever melhor · Fé e propósito.
4. **Quanto tempo por dia?** 3 min · 5 min · 10 min · "Varia". Sem julgamento.
5. **Conteúdo de fé:** "O EVOLUM é inspirado na Bíblia. Quer receber um versículo por dia?" [Sim] [Agora não]. Dá para mudar depois e isso não afeta nada mais.
6. **Por onde começar?** (seção 4.2) ou "Pular, quero começar do básico".
7. **Primeira lição.**
8. **Depois da primeira lição:** "Quer guardar sua árvore? Crie sua conta." Opções em ordem: entrar com Google / número de celular / e-mail. **[H]** O código por SMS tem custo. Avaliar se entra no MVP ou se Google + e-mail com link mágico bastam. Seguir WCAG 2.2 SC 3.3.8 (autenticação acessível): sem CAPTCHA cognitivo, permitir colar senha e gerenciador de senhas.

Coleta mínima (LGPD): apelido e faixa etária (para confirmar que é adulto). Não perguntar religião, renda nem saúde no onboarding. A escolha "fé on/off" é preferência de exibição; tratar internamente como dado potencialmente sensível e não usar para segmentação.

### 4.2 "Por onde começar?" (diagnóstico não clínico)

- De 4 a 6 perguntas curtas sobre o tema escolhido, de dificuldade adaptativa simples (acertou → próxima mais difícil).
- Cada tela tem "Não sei" como resposta válida, sem penalidade. Isso evita chute e vergonha.
- Resultado **sem nota**: "Vamos começar pela Etapa 2: Contas do dia a dia. Você pode voltar para a Etapa 1 quando quiser."
- Nunca rotular a pessoa ("nível básico", "abaixo da média").

### 4.3 Lição

- Abre com 1 frase de "para que serve isso na sua vida".
- Sequência: **ver/ouvir (1 conceito) → praticar (2–4 atividades) → aplicar (1 situação real) → resumo em 1 frase**.
- Barra de progresso com passos discretos ("3 de 6"), não com tempo.
- Botões "Ouvir" e "Explicar de outro jeito" (conteúdo alternativo escrito por humanos; IA só em fase futura).
- Pode sair a qualquer hora e continuar depois do ponto exato onde parou.
- Tipos de atividade no MVP: múltipla escolha (2–4 opções), verdadeiro/falso, ordenar passos **com alternativa por toque** (WCAG 2.2 SC 2.5.7: não exigir arrastar) e completar com opções.

### 4.4 Feedback

- Acerto: confirmação curta + **por quê** em 1 frase. Som opcional, vibração leve opcional.
- Erro: "Ainda não. Veja por quê:" + explicação + [Tentar de novo] ou [Seguir]. A questão volta no fim da lição ou na revisão.
- Nunca vermelho como único sinal: usar ícone + texto + cor (SC 1.4.1).
- Feedback anunciado a leitor de tela com `aria-live="polite"`.
- Fim da lição: "Você praticou: *calcular troco de cabeça*". Logo abaixo, "+20 XP · +5 Seeds" com link "por que ganhei isso?".

### 4.5 Missão (prática fora da tela)

- Formato: o quê, quando e quanto tempo, em 2 linhas. Ex.: "Hoje, no mercado, some de cabeça o valor de 3 itens antes do caixa."
- No retorno: **[Fiz] [Tentei] [Não deu desta vez]**. As três respostas são aceitas sem culpa. "Tentei" vale a mesma recompensa que "Fiz" **[H — decisão de produto]**. Isso desincentiva mentir e premia esforço honesto.
- Reflexão opcional de 1 linha, por texto ou voz. Fica **só no aparelho por padrão**; não enviar ao servidor sem consentimento explícito.
- Recompensa de missão com limite diário para evitar farming (regra do ledger).

### 4.6 Árvore

Ver seção 6. Fluxo: toque num galho → mostra a competência, o que já foi praticado, o próximo passo e o botão "Praticar".

### 4.7 Carteira

- Saldo grande + frase "Seeds são moeda virtual do EVOLUM. Não valem dinheiro." (transparência; evita expectativa de troca real).
- Extrato em linguagem humana: "+5 · Lição: Contas do dia a dia · ontem".
- Link "Como ganhar Seeds" com a tabela de regras visível.

### 4.8 Loja

- Somente cosméticos/simbólicos no MVP (temas de cor, molduras de perfil, tipos de folha/flor para a árvore).
- Cada item: preço, prévia e **[Trocar]**. Tela de confirmação: "Trocar 80 Seeds por Tema Amanhecer? Saldo depois: 45". Botão de confirmação + cancelar com o mesmo destaque.
- Sem contagem regressiva, sem "últimas unidades", sem item surpresa e sem compra com dinheiro.
- Itens sem saldo aparecem com "Faltam 30 Seeds", sem cadeado dramático e sem sugestão de "estude mais para conseguir".
- Recibo + "Desfazer em até 24h" **[H]**: devolução por transação compensatória no ledger, o que alivia o arrependimento de quem toca sem querer.

---

## 5. Wireframes em texto (telas-chave, 360 px de largura)

### 5.1 Entrada

```
┌──────────────────────────────────┐
│          [ilustração: muda]      │
│            EVOLUM                │
│   Uma revolução de dentro        │
│   para fora.                     │
│                                  │
│  Aprenda coisas para a vida:     │
│  pensar, cuidar de você, lidar   │
│  com o dinheiro e com as         │
│  pessoas.                        │
│                                  │
│  ✓ Gratuito no essencial         │
│  ✓ Não vendemos seus dados       │
│  ✓ Inspirado na Palavra de Deus. │
│    Você não precisa ter fé       │
│    para usar.                    │
│                                  │
│ ┌──────────────────────────────┐ │
│ │      Começar agora           │ │
│ └──────────────────────────────┘ │
│        Já tenho conta            │
│  🔊 Ouvir esta página            │
└──────────────────────────────────┘
```

### 5.2 Hoje

```
┌──────────────────────────────────┐
│ Olá, Ana           🔊   ⚙        │
│                                  │
│ ┌──────────────────────────────┐ │
│ │ PRÓXIMA LIÇÃO · 5 min        │ │
│ │ Contas do dia a dia          │ │
│ │ Calcular troco de cabeça     │ │
│ │ ┌──────────────────────────┐ │ │
│ │ │       Continuar  ▶       │ │ │
│ │ └──────────────────────────┘ │ │
│ └──────────────────────────────┘ │
│                                  │
│ Revisão rápida · 2 min     [Ir]  │
│ Missão: somar no mercado   [Ver] │
│                                  │
│ Esta semana: ● ● ○ ○ ○ ○ ○       │
│ 2 de 3 dias da sua meta          │
│                                  │
│ Versículo do dia (opcional)      │
│ "…"  Romanos 12:2   [🔊] [Ocultar]│
├──────┬────────┬─────────┬────────┤
│ Hoje │Aprender│ Árvore  │   Eu   │
└──────┴────────┴─────────┴────────┘
```
Observação: o texto do versículo deve vir de tradução com licença verificada. Não colocar texto bíblico sem checar a licença da versão (ex.: algumas traduções em português têm direitos reservados).

### 5.3 Lição: atividade

```
┌──────────────────────────────────┐
│ ✕      ▰▰▰▱▱▱  3 de 6      🔊    │
│                                  │
│ Você comprou algo de R$ 7.       │
│ Pagou com R$ 20.                 │
│ Quanto volta de troco?           │
│                                  │
│ ┌──────────────────────────────┐ │
│ │  R$ 13                       │ │
│ └──────────────────────────────┘ │
│ ┌──────────────────────────────┐ │
│ │  R$ 12                       │ │
│ └──────────────────────────────┘ │
│ ┌──────────────────────────────┐ │
│ │  R$ 3                        │ │
│ └──────────────────────────────┘ │
│ ┌──────────────────────────────┐ │
│ │  Não sei                     │ │
│ └──────────────────────────────┘ │
│                                  │
│  [ Confirmar ] (ativo após toque)│
└──────────────────────────────────┘
```
Alvos de toque ≥ 48 px de altura (a WCAG 2.2 AA exige 24×24 CSS px no SC 2.5.8; adoto 48 por causa do público e dos aparelhos). Confirmar em separado evita erro de toque acidental.

### 5.4 Feedback de erro

```
┌──────────────────────────────────┐
│ ⓘ Ainda não.                     │
│                                  │
│ O troco é R$ 13.                 │
│ Pense assim: de 7 até 10 faltam  │
│ 3. De 10 até 20 faltam 10.       │
│ 3 + 10 = 13.                     │
│                                  │
│ 🔊 Ouvir explicação               │
│                                  │
│ [ Seguir ]   Explicar de outro   │
│              jeito               │
└──────────────────────────────────┘
```

### 5.5 Fim da lição

```
┌──────────────────────────────────┐
│     [ilustração: folha nova]     │
│ Lição concluída                  │
│ Você praticou: calcular troco    │
│ de cabeça.                       │
│                                  │
│ +20 XP   +5 Seeds                │
│ Por que ganhei isso? ›           │
│                                  │
│ Sua missão de hoje:              │
│ No mercado, some 3 itens de      │
│ cabeça antes do caixa.           │
│ [ Aceitar missão ]  [ Agora não ]│
│                                  │
│ [ Voltar para Hoje ]             │
└──────────────────────────────────┘
```
Sem "mais uma lição!" automático. O fim é um ponto de parada saudável.

### 5.6 Minha Árvore

```
┌──────────────────────────────────┐
│ Minha Árvore                 ⓘ   │
│                                  │
│           (copa com folhas       │
│        por competência praticada)│
│      Dinheiro ╲    ╱ Mente       │
│      Emoções   ╲  ╱   Corpo      │
│      Relações   ││   Aprender    │
│                 ││               │
│   ~~~~~ raízes: valores ~~~~~    │
│                                  │
│ Lista acessível (mesma info):    │
│ • Mente — 3 competências         │
│   praticadas · próxima: memória  │
│ • Dinheiro — 1 praticada         │
│ • Corpo — ainda não começou      │
│                                  │
│ 🌱 Meu jardim (fé e propósito)   │
│    Só seu. Sem números.     ›    │
│                                  │
│ ⓘ A árvore mostra o que você     │
│ praticou no app. Não mede quem   │
│ você é.                          │
└──────────────────────────────────┘
```
A ilustração é decorativa e fica com `aria-hidden`. A informação real está na lista, que leitor de tela e quem tem baixa visão conseguem usar.

### 5.7 Carteira e Loja

```
┌──────────────────────────────────┐
│ Carteira                         │
│   🌰 125 Seeds                   │
│ Moeda virtual do EVOLUM.         │
│ Não vale dinheiro.               │
│ [ Ir à loja ]  Como ganhar ›     │
│                                  │
│ Últimos movimentos               │
│ +5  Lição: Troco       ontem     │
│ +5  Missão: mercado    ontem     │
│ −80 Tema Amanhecer     seg       │
└──────────────────────────────────┘
┌──────────────────────────────────┐
│ Loja            Saldo: 125       │
│ Tudo aqui é decoração.           │
│ Aprender é sempre de graça.      │
│ ┌────────────┐ ┌────────────┐    │
│ │ Tema       │ │ Flor de    │    │
│ │ Amanhecer  │ │ ipê (árv.) │    │
│ │ 80 Seeds   │ │ 60 Seeds   │    │
│ │ [Ver]      │ │ [Ver]      │    │
│ └────────────┘ └────────────┘    │
└──────────────────────────────────┘
```

---

## 6. Linguagem visual: árvore, sementes, raízes, frutos (sem copiar o Duolingo)

### 6.1 O que evitar (para não ficar com cara de Duolingo)

- Mascote animal falante e com expressões de culpa.
- Trilha vertical de círculos alternando esquerda/direita como mapa principal.
- Verde-limão saturado como cor de marca; tipografia arredondada bold idêntica; sons de "ding" característicos.
- Corações/vidas, baús, ligas.

### 6.2 Direção proposta

- **Metáfora espacial:** o progresso **cresce para cima** (da semente à copa), em vez de "andar por um caminho". A tela Aprender usa lista de etapas com um ícone de broto que evolui (semente → broto → folha → flor → fruto) e indica o estado de cada etapa.
- **Estilo:** ilustração plana, orgânica, traço simples em SVG (poucos KB), com pessoas brasileiras diversas em situações reais (mercado, ônibus, cozinha, oficina). Evitar estética "coach de luxo".
- **Símbolos e significados fixos** (consistência = menos aprendizado de interface):

| Símbolo | Significa na UI | Não significa |
|---|---|---|
| Semente 🌰 | Seeds (moeda) | — |
| Folha | Lição/conhecimento praticado | — |
| Galho | Competência/dimensão | Nível de inteligência |
| Fruto | Missão aplicada na vida real | Mérito moral |
| Raízes | Valores e fundamentos (estático, não "cresce" por XP) | Grau de fé |
| Floresta | Impacto coletivo (fase futura) | Doação real, enquanto não houver financiamento |

- **Raízes não crescem com pontos.** Elas sempre existem inteiras, porque a dignidade não é conquistada. Essa é uma decisão visual com peso teológico e ético e deve ser validada com os conselheiros religiosos.

### 6.3 Paleta inicial (proposta, contraste calculado)

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `--bg` | #FAF7F0 | fundo claro (papel) | — |
| `--text` | #1F2A24 | texto principal | 13,87:1 sobre bg |
| `--text-muted` | #5C6B63 | texto secundário | 5,25:1 sobre bg |
| `--primary` | #2F6B4F | verde-folha (botões, links) | 5,88:1 sobre bg; branco sobre ele 6,29:1 |
| `--earth` | #8A5A2B | raízes, detalhes | 5,49:1 sobre bg |
| `--error` | #A63D2F | erro (sempre com ícone + texto) | 5,89:1 sobre bg |
| `--seed` | #C98A1B | Seeds/destaque (usar com texto escuro) | 5,04:1 com #1F2A24 |
| dark `--bg` | #14201A | fundo escuro | — |
| dark `--text` | #E8F0EA | texto | 14,45:1 |
| dark `--primary` | #7FC4A0 | ação | 8,24:1 |
| dark `--seed` | #E3B261 | Seeds | 8,64:1 |

Todos acima de 4,5:1 (AA para texto normal). É proposta de partida; a identidade final precisa de designer de marca e teste com usuários. Oferecer também **modo alto contraste** (preto/branco puro).

### 6.4 Tipografia

- Fonte do sistema (Roboto no Android) por padrão: custo zero de download. **[H]** Avaliar uma fonte de alta legibilidade (ex.: Atkinson Hyperlegible, licença OFL) só se o ganho compensar o peso; se usar, um único peso variável, subset latino, `font-display: swap`.
- Corpo de texto em 18 px por padrão, com opções de 20 e 24 px; entrelinha 1,5; até ~60 caracteres por linha. Sem justificar, sem itálico longo, sem CAIXA ALTA em parágrafos.

### 6.5 Movimento

- Animações curtas (≤ 300 ms), só decorativas, desligadas com `prefers-reduced-motion` e por um interruptor no app.
- A folha nova crescendo é a "celebração". Sem confete em tela cheia e sem som por padrão.

---

## 7. Tom de voz

**Personalidade:** um vizinho sábio e paciente. Fala de igual para igual, não de cima para baixo. Não é um coach eufórico nem um pastor dando sermão.

| Regra | Em vez de | Escreva |
|---|---|---|
| Frases curtas, palavras comuns | "Desenvolva sua metacognição" | "Aprenda a perceber como você aprende" |
| Erro sem culpa | "Errado!" | "Ainda não. Veja por quê." |
| Ausência sem cobrança | "Você perdeu sua sequência de 12 dias!" | "Que bom te ver. Vamos continuar de onde parou?" |
| Sem promessa exagerada | "Turbine seu cérebro!" | "Pratique o cálculo de cabeça." |
| Fé com convite, não pressão | "Deus quer que você estude hoje" | "Versículo do dia (opcional)" |
| Sem infantilizar | "Parabéns, campeão!!! 🎉🎉" | "Lição concluída. Você praticou X." |
| Recompensa explicada | "+5 🌰" | "+5 Seeds por concluir a lição" |
| Notificação respeitosa | "Sentimos sua falta 😢" | "Sua lição de 3 minutos está pronta, quando quiser." |

- Tratamento: **você**. Gênero neutro quando der ("Que bom te ver" em vez de "Bem-vindo/a").
- Separar no texto o que é **ciência**, **filosofia** e **tradição religiosa**, com selos discretos na lição ("O que a pesquisa diz", "O que pensadores disseram", "O que a Bíblia ensina"). Isso cumpre a Constituição na interface.
- Revisão de linguagem simples em todo conteúdo. **[H]** Avaliar índice de legibilidade adaptado ao português como métrica auxiliar, nunca como único critério; testar com leitores reais.

---

## 8. Acessibilidade (WCAG 2.2 AA + necessidades do público)

### 8.1 Critérios WCAG 2.2 com impacto direto aqui

| Critério | Aplicação |
|---|---|
| 1.1.1 Conteúdo não textual | Ilustrações decorativas com `alt=""`; a árvore tem lista equivalente |
| 1.4.1 Uso de cor | Acerto/erro com ícone + texto |
| 1.4.3 / 1.4.11 Contraste | Texto ≥ 4,5:1; componentes e foco ≥ 3:1 |
| 1.4.4 / 1.4.10 Redimensionar / Reflow | Layout funciona com zoom de 200% e fonte do sistema grande, sem rolagem horizontal |
| 1.4.12 Espaçamento de texto | Não quebrar com espaçamento aumentado |
| 2.1.1 Teclado | Todo o fluxo operável por teclado e switch |
| 2.2.1 Tempo ajustável | **Sem cronômetro** nas atividades padrão; desafio cronometrado é opcional e tem "sem tempo" |
| 2.4.7 / 2.4.11 Foco visível / não obscurecido | Foco evidente e nunca coberto pela barra inferior fixa |
| 2.5.7 Movimentos de arrastar | Ordenar/associar também por toque sequencial |
| 2.5.8 Tamanho do alvo (mínimo) | AA pede 24×24 px; adotar 48×48 |
| 3.2.6 Ajuda consistente | Botão "Ajuda" sempre no mesmo lugar |
| 3.3.7 Entrada redundante | Não pedir de novo o que já foi informado |
| 3.3.8 Autenticação acessível | Sem quebra-cabeça cognitivo; permitir colar e usar gerenciador de senhas; link mágico ou login social |
| 4.1.3 Mensagens de status | Feedback via `aria-live` |

### 8.2 Além da WCAG (público específico)

- **Leitura difícil / alfabetização funcional baixa:** áudio em todo texto essencial (enunciado, opções, feedback); ícones sempre com rótulo; perguntas com imagem quando ajudarem. **[H]** Áudio: começar com Web Speech API (TTS do aparelho, custo zero, qualidade variável em pt-BR) e gravar áudio humano para as lições principais conforme houver orçamento. Testar a qualidade da voz em aparelhos reais antes de decidir.
- **Baixa visão:** respeitar a fonte do sistema, modo alto contraste, nada de informação só em imagem.
- **Daltonismo:** estados nunca só por cor (já coberto).
- **Cognitivo/atenção:** uma ação principal por tela, progresso visível, retomar de onde parou, nada de pop-ups empilhados.
- **Surdez:** nenhum conteúdo essencial só em áudio; vídeos (se houver) legendados. Libras como evolução futura (precisa de intérpretes e orçamento).
- **Leitores de tela:** testar com TalkBack (Android) como prioridade, já que é o sistema dominante no público-alvo **[H, provável]**.

---

## 9. Desempenho em aparelhos fracos e dados caros

O stack escolhido (Next.js + Tailwind + shadcn/ui) **pode** ser leve, mas não é leve por padrão. Proponho metas como contrato. Os números são hipóteses de partida, a calibrar com medição real:

| Meta **[H]** | Valor inicial |
|---|---|
| JS inicial da rota de lição (gzip) | ≤ 150 KB |
| Peso total da primeira visita (sem cache) | ≤ 500 KB |
| Peso de uma lição baixada (texto + SVG, sem áudio) | ≤ 100 KB |
| LCP em Android de entrada, 3G simulado | ≤ 2,5 s |
| INP | ≤ 200 ms |

Práticas:
- Server Components por padrão; cliente só nas atividades interativas. Evitar Motion/Framer nas rotas de lição (CSS basta). Zustand/TanStack só onde houver necessidade comprovada, como o prompt mestre já diz.
- shadcn/ui: importar só os componentes usados e conferir o bundle (Radix tem custo por componente).
- Imagens: SVG inline otimizado; foto só quando indispensável, em AVIF/WebP com dimensão fixa.
- **Modo economia de dados** (respeitar `Save-Data` e um interruptor): sem áudio automático e sem imagens decorativas.
- **Offline:** service worker com cache das próximas 3 lições da trilha **[H]** e fila de tentativas no IndexedDB com ID idempotente (alinhado ao ledger). Interface clara: "Sem internet. Você pode continuar; vamos salvar quando voltar." Nunca colocar em cache dados de outro perfil do aparelho.
- **iOS:** PWA no iOS tem limitações conhecidas (instalação menos descoberta, armazenamento que pode ser removido). O público é majoritariamente Android **[H]**, mas é preciso testar.
- Testar em aparelho físico de entrada (2–3 GB RAM), não só em emulador. Incluir no CI um teste de orçamento de bundle e Lighthouse com throttling.
- **Canal complementar [H]:** para parte do público, o WhatsApp é a "internet". Avaliar no futuro lembretes ou lição curta via WhatsApp, considerando custo, LGPD e regras da plataforma. Fora do MVP.

---

## 10. Gamificação ética: o que fazer e o que proibir

### 10.1 Mecânicas adotadas

| Mecânica | Desenho ético |
|---|---|
| **Constância** | "Dias praticados nesta semana" com meta escolhida pela pessoa (1 a 7). Zera toda semana sem drama. Nunca exibir "dias perdidos". |
| **XP** | Mostrado no fim da lição e no perfil. Não é o número principal da tela Hoje. |
| **Seeds** | Ganho explicado, extrato claro, uso só cosmético, aviso "não vale dinheiro". |
| **Árvore** | Progresso por competência demonstrada (domínio), não por tempo de uso. |
| **Conquistas** | Por marcos de aprendizagem e de aplicação ("primeira missão feita"), nunca por tempo de tela ou dias seguidos longos. |
| **Notificações** | Desligadas por padrão até a pessoa escolher; no máximo 1 por dia; horário escolhido; sem culpa; silêncio automático após 3 ignoradas seguidas **[H]**. |
| **Fim natural** | Cada sessão tem um fim claro. Sem autoplay de lição seguinte. |
| **Social (futuro)** | Cooperação (grupo que cuida de uma "floresta" comum, desafio em dupla), nunca ranking individual público. |

### 10.2 Padrões proibidos (lista para PR review / critério de aceite)

1. Perda punitiva de streak ou de progresso.
2. Vidas/corações que bloqueiam o estudo.
3. Rankings, ligas ou comparação pública entre pessoas.
4. Escassez falsa ("só hoje", contagem regressiva, estoque limitado artificial).
5. Recompensa variável aleatória (loot box, baú surpresa, roleta).
6. Notificações de culpa, emojis tristes, mascote decepcionado.
7. Confirmshaming ("Não, prefiro continuar ignorante").
8. Recompensa por oração, leitura religiosa, profissão de fé ou conversão. Conteúdo de fé dá XP de **aprendizagem** como qualquer lição (por compreensão do texto), nunca por prática devocional. **[H — validar com conselheiros: até isso pode ser lido como "pontuar fé"; alternativa é a trilha de fé não dar Seeds.]**
9. Métricas de valor pessoal ("você é 40% disciplinado").
10. Compra com dinheiro de qualquer coisa ligada à moeda.
11. Infinite scroll e autoplay.
12. Dark patterns de privacidade (consentimento pré-marcado, excluir conta escondido).

### 10.3 Métricas de UX compatíveis com a missão

- Taxa de conclusão da primeira lição (onboarding funciona?).
- Pessoas que voltam em 7 e 30 dias **por escolha** (sem notificação insistente, isso é sinal honesto).
- Domínio por competência (acerto na revisão espaçada).
- Missões marcadas "Fiz/Tentei" + reflexão opcional.
- Autonomia percebida (pergunta curta e opcional a cada 30 dias).
- **Não** usar minutos por dia nem sessões por dia como meta.

---

## 11. Pesquisa com usuários (o que falta e é bloqueante)

O fundador desenhou o produto a partir da própria jornada de 90 dias, e o próprio histórico reconhece que isso não prova eficácia para a população. Para UX, é o maior risco: **o público-alvo ainda não foi ouvido**.

Proposta mínima antes de fechar o design:
1. **Entrevistas** com 8 a 12 pessoas do público (via igreja, ONG ou associação de bairro), sobre celular, dados, rotina, leitura, relação com escola e fé.
2. **Teste de protótipo** (papel ou Figma) da entrada → primeira lição → árvore, em 2 rodadas de 5 pessoas cada **[H: tamanho comum em teste qualitativo, não estatístico]**.
3. **Teste de compreensão de ícones e termos:** "Seeds", "XP", "Trilha", "Missão", "Árvore". **[H]** "XP" e "Seeds" podem não ser entendidos por quem não fala inglês nem joga. Testar alternativas em português ("Sementes", "Pontos de prática").
4. **Teste em aparelho real** com o plano de dados real da pessoa.
5. Incluir quem **não** é cristão no teste, para checar se a camada de fé parece convite ou imposição.

Pergunta em aberto de alto impacto: **"Seeds" em inglês**. Para o público-alvo brasileiro, "Sementes" é mais claro e reforça a metáfora. Se a marca exigir "Seeds", explicar na primeira vez ("Seeds são sementes").

---

## 12. Entregáveis de UX para o MVP (ordem sugerida)

1. Princípios + lista de padrões proibidos (este documento) no `docs/product/`.
2. Tokens (cores, tipografia, espaçamento, raio, foco, movimento) em `packages/ui`, com claro, escuro e alto contraste.
3. Componentes base acessíveis: Botão, Opção de resposta, Barra de progresso em passos, Feedback, Card de lição, Botão Ouvir, Barra inferior, Diálogo de confirmação, Extrato.
4. Protótipo navegável dos fluxos 4.1–4.8 → 2 rodadas de teste.
5. Ilustrações SVG: estados da planta (5), árvore base, 6 cenas de vida real.
6. Guia de escrita (seção 7) + checklist editorial no admin (linguagem simples, áudio, selo ciência/filosofia/fé, licença do texto bíblico).
7. Orçamento de desempenho no CI + checklist de acessibilidade por PR (axe automatizado + teste manual com TalkBack).

---

## 13. Riscos principais (UX)

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| Público não entende termos (XP, Seeds, trilha) | Média **[H]** | Alto | Teste de termos; nomes em português |
| Retenção baixa sem mecânicas compulsivas | Alta **[H]** | Médio | Valor prático, missões, canais comunitários; aceitar trade-off conscientemente |
| Árvore lida como "nota da alma" | Média | Alto | Sem percentuais em fé/alma; aviso fixo; raízes estáticas |
| Loja gera expectativa de benefício real | Média | Alto | Só cosmético; aviso "não vale dinheiro"; nada "em breve" com preço |
| App pesado em aparelho de entrada | Alta se não houver orçamento | Alto | Metas de desempenho no CI |
| Áudio TTS ruim em pt-BR | Média **[H]** | Médio | Testar em aparelhos; áudio humano nas lições centrais |
| Percepção de proselitismo por não cristãos | Média | Médio | Fé opcional e declarada; selos de origem do conteúdo; testar com não cristãos |
| Celular compartilhado expõe reflexões | Média | Médio | Reflexões locais por padrão; perfis; sair fácil; PIN opcional por perfil **[H]** |
