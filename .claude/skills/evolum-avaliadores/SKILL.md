---
name: evolum-avaliadores
description: "Painel de avaliadores do Evolum: pessoas simuladas, de criança de 8 anos a idosa de 62, que usam o app de verdade no navegador (fazem uma Lição, andam no Mapa, enfrentam o Guardião, abrem a ajuda) e dizem se gostaram, o que travou, o que encantou e o que corrigir. Use depois de cada etapa que mude tela, fluxo, conteúdo ou arte, antes de mostrar ao fundador, e em ciclo (avaliar → corrigir → reavaliar) até o painel gostar sem quebrar nenhum invariante. Gatilhos: 'avaliar o app', 'testar com as personas', 'as crianças gostariam?', 'está divertido?', 'painel de avaliadores', 'teste de usuário simulado', 'validar a experiência'."
---

# Painel de avaliadores do Evolum

## Para que serve

Antes de o fundador ver, e antes de qualquer pessoa real usar, um painel de avaliadores simulados joga o app como ele está e responde duas perguntas:

1. **Gostou?** Quer abrir de novo por prazer, não por obrigação ("querer, sim; precisar, não", decisão 6 de 06/12/2026).
2. **Funcionou?** Entendeu sem ajuda, conseguiu terminar, saiu da tela com algo para fazer na vida.

O objetivo do ciclo é chegar ao ponto em que **todos os avaliadores gostam** e **nenhum invariante quebrou**. Se o único jeito de agradar alguém for quebrar um invariante (streak, sorteio, XP na tela, punição, pressão para voltar), o invariante vence e o achado vira nota, não correção.

## Limite honesto

O painel é **simulado**. Ele acha defeito de fluxo, texto confuso, tela feia, chato e desconforto previsível. Ele **não** substitui:
- as crianças reais do teste familiar, observadas por adulto (r, h);
- os 5 a 8 adultos do público real (fase 0, P9 do plano J);
- psicólogo com CRP, revisor teológico ou jurista.

Nunca apresente o resultado do painel como "validado com usuários". Diga "avaliado pelo painel simulado".

## Os avaliadores

Fichas completas em `references/personas.md`. Resumo:

| Código | Avaliador | Representa |
|---|---|---|
| A1 | **Bia**, 8 anos, filha | P7 criança leitora, faixa 8–9, com adulto junto |
| A2 | **Lara**, 10 anos, sobrinha | P7, faixa 10–12, adulto por perto |
| A3 | **Malu**, 13 anos, sobrinha | P8 jovem, compara com jogos comerciais, detecta "coisa de criança" |
| A4 | **Davi**, 16 anos | P8 jovem que não gosta de escola, gosta de desafio |
| A5 | **Jéssica**, 31 anos | P1 mãe solo, caixa, Android de entrada, 5 min no ônibus, evangélica |
| A6 | **Carlos**, 20 anos | P3 entregador, dificuldade de leitura e conta, sem religião |
| A7 | **Dona Lúcia**, 62 anos | P2 aposentada, lê devagar, alvo de golpe, católica |
| A8 | **Responsável** (pai ou tia) | P9 configura o aparelho, quer confiar no que a criança vê |
| A9 | **Rafael**, 24 anos, TDAH | Público vulnerável a compulsão e frustração (r) |

Escolha o subconjunto conforme o que mudou: tela de criança → A1, A2, A3, A8; Lição adulta → A5, A6, A7; jogo e Mapa → todos; ajuda → todos, com A8 e A9 obrigatórios.

## Método (um ciclo)

1. **Suba o app** a partir do checkout em teste: `pnpm dev` (porta 3000) ou um build em porta livre. Com packs de rascunho (`EVOLUM_INCLUDE_DRAFT=1`). Não mate um servidor que outra sessão esteja usando.
2. **Joguem de verdade.** Cada avaliador percorre o roteiro de `references/roteiro.md` (entrada → Mochila ou onboarding → Mapa → uma Lição inteira → Missão → Guardião se houver → Árvore → abrir e fechar a ajuda → sair e voltar).
   - Na sessão principal, use o navegador (Claude in Chrome): clique, digite, tire print de cada tela.
   - Em subagente, escreva um script Playwright temporário em scratchpad que percorre o roteiro com o viewport do aparelho do avaliador (360×740 para celular de entrada; 768×1024 para tablet da criança), salva print de cada passo, e **leia os prints** (Read) antes de opinar. Opinião sem ter visto a tela não vale.
   - Viva a persona: Dona Lúcia erra de propósito e toca "Não sei"; Carlos pula o texto longo; Bia toca em tudo que brilha; Malu procura o que é "coisa de bebê"; Rafael abre e fecha rápido; Jéssica tem 5 minutos.
3. **Cada avaliador responde** pela rubrica de `references/rubrica.md`: notas de 1 a 5 em sete critérios, uma frase na voz dele ("eu achei…"), o melhor momento, o pior momento, e achados com severidade:
   - **P0**: impede terminar, machuca (culpa, medo, vergonha, exposição), quebra invariante.
   - **P1**: confunde, cansa, parece golpe, igreja ou "coisa de criança" para quem não é criança, chato.
   - **P2**: acabamento.
4. **Consolide** num relatório em `projects/avaliacoes/<AAAA-MM-DD>-<etapa>.md`: tabela de notas por avaliador, veredito por avaliador (gostou / gostou com ressalvas / não gostou), achados deduplicados por severidade com o print e a tela, e a lista de correções propostas, cada uma conferida contra os invariantes (`AGENTS.md`, I1–I48) e a skill `evolum-arte-e-movimento`.
5. **Corrija** os P0 e P1 que não quebram invariante (em branch, com testes verdes), e **reavalie** só com os avaliadores afetados. Repita até:
   - nenhum P0;
   - todos os avaliadores com veredito "gostou" ou "gostou com ressalvas", e média de **Encanto** e **Vontade de voltar** ≥ 4;
   - nenhum invariante tocado.
   No máximo 3 ciclos por etapa; se não convergir, pare e leve ao fundador o que o painel não conseguiu resolver.
6. **Aprenda:** quando um achado se repetir em dois ciclos ou em duas etapas, transforme-o em regra durável na skill certa (`evolum-arte-e-movimento` para visual e movimento, `evolum-ux-ui` para fluxo e texto, esta skill para o método). Registre a mudança no relatório.

## Regras do painel

- O painel nunca pede streak, prêmio sorteado, XP na tela, ranking, vidas, cronômetro, notificação de "volte amanhã", nem guia triste. Se um avaliador "pedir", registre como desejo e responda com a alternativa permitida (surpresa escrita, história que continua, descoberta nova).
- As crianças avaliadoras nunca veem nem comentam conteúdo de crise, violência, perdão, luto ou corpo; se aparecer no Perfil criança, é **P0**.
- A ajuda é avaliada por todos: tem de ser achada em até 2 segundos, entendida, e nunca envergonhar.
- Fé: A5 e A7 avaliam se a fé está presente com respeito; A6 avalia se se sente pressionado ("parece igreja?"). Fé nunca é medida nem recompensada.
- Nenhum dado real de criança: as fichas são fictícias.

## Fontes

- Personas da spec: `projects/conselho/n-especificacao-implementacao.md` §3 (P1–P6) e `projects/conselho/rodadas/2026-12-06-jogo-trilhas-criancas/a-produto.md` (P7–P10).
- Jogo, crianças e limites: `r-psicologo.md`, `h-analista-social.md`, `m-guru-verificacao.md` na mesma pasta; decisões em `00-pergunta-e-decisoes.md`.
- Arte e movimento: `.claude/skills/evolum-arte-e-movimento/SKILL.md`.
