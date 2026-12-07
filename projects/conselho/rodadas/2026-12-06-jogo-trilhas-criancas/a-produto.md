# Parecer (a): Estrategista de produto. Rodada "jogo, Trilhas, crianças e personagens"

- **Papel:** estrategista de produto (a). Voz cética com escopo; toda feature responde "isso valida o quê?".
- **Data:** 06/12/2026.
- **Pergunta respondida:** com as cinco decisões do fundador de 06/12/2026, por onde começar: grau de complexidade do jogo, quantas e quais Trilhas, o que da matriz idade × assunto × dificuldade entra agora e o que fica para a fase 2, as personas novas, como medir sucesso no piloto familiar e como evitar que o volume de conteúdo trave o projeto.
- **Fontes lidas:** `00-pergunta-e-decisoes.md` desta rodada; `n-especificacao-implementacao.md` §2.2 (I1, I3, I4, I15, I17, I33), §3 (personas), §9 (fatia e revisores), §10 (plano), §11 (fora de escopo), §12.1 e §12.3 (riscos); `docs/foundation/decisoes-do-fundador.md`; meu parecer `a-produto.md`; `content/paths/renovar-a-mente.yaml` e `content/days/01.yaml` (estado do conteúdo); `AGENTS.md` (dependências proibidas e pacotes).
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H] hipótese, [V] conferir, [F] decisão do fundador.

---

## 1. Resumo executivo

1. **O piloto familiar é uma boa notícia, mas valida outra coisa.** São as primeiras pessoas reais a usar o Evolum, e isso vale mais que outro parecer. Só que filhas e sobrinhas do fundador não são a Jéssica (P1) nem a Dona Lúcia (P2). O piloto familiar testa **encanto, usabilidade e a camada de jogo**. Não testa impacto no público da missão. Precisamos dizer isso por escrito antes de começar, para ninguém ler o sucesso dele como prova do produto.
2. **A matriz é modelo de dados, não plano de conteúdo.** Idade × assunto × dificuldade, cheia, passa de 300 Lições revisadas (§5). Hoje temos uma, em rascunho, sem Revisor nomeado. Recomendo: a matriz entra no schema como etiquetas; o conteúdo preenche **quatro células**; a dificuldade sai dos parâmetros dos Templates, que já existem e custam quase nada.
3. **Duas Trilhas novas, não mais:** **Raciocínio com Pitágoras** (reusa o motor de Itens e os 9 Templates da E3) e **Perguntar bem com Sócrates** (filosofia para crianças e jovens, só texto autoral, sem tema sensível). A Trilha adulta "Renovar a Mente" vira o terceiro mundo do mesmo mapa. Assim a camada de jogo serve adultos e crianças, e o investimento converge em vez de bifurcar.
4. **Complexidade mínima de jogo que já dá encanto:** mapa com mundos (todos abertos), etapas, um chefe por mundo (uma Lição-desafio refazível, que nunca bloqueia), um tesouro fixo por mundo (uma descoberta escrita, nunca sorteada) e falas curtas do personagem-guia. SVG e CSS, sem motor de jogo e sem Motion (dependência proibida). Animação rica, som e personagens ilustrados por artista ficam para depois do primeiro teste.
5. **O piloto familiar cabe inteiro no aparelho.** Ele não precisa de Conta, servidor, XP no ledger nem Turma (E7 a E16). Precisa de: perfil local, mapa, duas Trilhas curtas e um caderno de observação do adulto. Isso encurta o caminho até o primeiro uso real em vez de alongá-lo, **desde que** a gente não construa nada de servidor para menores.

---

## 2. Hipóteses e testes

O fundador decidiu as cinco coisas; não reabro as decisões. Reformulo cada uma como hipótese, para que o piloto familiar ensine algo.

| # | Hipótese [H] | Quem | Evidência que confirma | Evidência que derruba |
|---|---|---|---|---|
| H-J1 | A cara de jogo (mapa, chefe, tesouro, guia) faz a criança **querer voltar** sem recompensa variável, streak ou ranking | Crianças e jovens da família | A criança pede para jogar de novo em pelo menos 3 dias distintos em 2 semanas, sem lembrete do adulto | Só joga quando o adulto manda; ou larga no primeiro chefe |
| H-J2 | Mecânica anti-vício e encanto convivem | Idem | Nenhum episódio de briga ou choro para continuar; a criança aceita parar quando a etapa acaba | Pedido compulsivo, irritação ao parar, "só mais uma" repetido. **Isso é sinal de alarme, não de sucesso** |
| H-J3 | O aprendizado sai da tela | Idem | A criança faz fora do app algo que aprendeu (confere um troco, faz uma pergunta socrática à mesa) ou ensina a um adulto | Acerta no app e não reconhece a mesma ideia fora dele |
| H-J4 | Conhecer a pessoa antes (idade, interesse, objetivo) escolhe uma Trilha que ela aceita | Toda a família | A pessoa fica com a Trilha sugerida, ou troca uma vez e fica | Troca várias vezes; ou ignora a sugestão e explora ao acaso |
| H-J5 | O personagem-guia histórico ajuda e não confunde | Idem | A criança sabe dizer quem foi Pitágoras ou Sócrates em uma frase verdadeira | Acha que as falas são citações reais; ou acha o guia chato e pula sempre |
| H-J6 | A mesma camada de jogo serve um adulto da família | Adultos da família | Um adulto completa um mundo e diz que não se sentiu infantilizado | Adulto acha "coisa de criança" (risco para P1 e P2, que já se sentem tratados como inferiores, I34) |

H-J6 é a que mais importa para a missão. Se o jogo encanta a criança e afasta o adulto, temos dois produtos, e não temos braço para dois.

---

## 3. Escopo: o que entra agora (MoSCoW)

Referência: piloto familiar em seguida a E6. A fatia adulta de 7 dias e o piloto de 21 dias continuam no plano; o que muda é a ordem.

### Must (sem isso o piloto familiar não ensina nada)

1. **Perfil local** no aparelho: apelido, faixa de idade, até 3 interesses escolhidos por ícone, um objetivo escolhido numa lista curta. Nada vai ao servidor. Vários perfis no mesmo aparelho (a família divide celular ou tablet).
2. **Sugestão de Trilha por tabela fixa** (faixa × interesse → Trilha). A pessoa pode trocar a qualquer momento. Nada de recomendador nem teste adaptativo (§11 item 15 continua valendo). "O que já sabe" vem do pré-teste curto que já existe no Dia 1, adaptado por faixa.
3. **Mapa com mundos**, todos abertos (I1). O mapa mostra um caminho sugerido, não uma tranca.
4. **Mundo 1: Raciocínio com Pitágoras.** 5 etapas + 1 chefe, gerados pelos Templates da E3 com faixas de parâmetro por idade.
5. **Mundo 2: Perguntar bem com Sócrates.** 5 etapas + 1 chefe, autorais.
6. **Chefe** = Lição-desafio que mistura as Competências do mundo. Refazível sem perda (I4). Não bloqueia o próximo mundo (I1). Sem vida, sem tempo, sem cronômetro (I27).
7. **Tesouro fixo** ao terminar o chefe: uma descoberta escrita (uma curiosidade verdadeira, uma pergunta para levar à mesa da família). Mesmo tesouro para todos, sempre (I3).
8. **Salvaguardas de menor** (ver §6): sem Conta, sem servidor, sem temas de crise, violência, perdão e emoção profunda; adulto responsável presente na configuração; "Preciso de ajuda agora" continua visível.
9. **Caderno de observação do adulto**, em papel ou planilha do fundador, fora do app (§7).

### Should (se couber sem atrasar o Must)

1. O mundo adulto "Renovar a Mente" aparece no mesmo mapa, com o Dia 1 que já existe. Serve para testar H-J6.
2. Duas faixas de linguagem por mundo (criança e jovem/adulto) com o mesmo esqueleto de etapas.
3. Áudio nas falas do guia para quem ainda lê devagar.
4. Símbolo e cor própria por Trilha (decisão 3 do fundador). É barato e ajuda a criança a se orientar.

### Could (fase 2, depois do piloto familiar)

1. Terceiro e quarto assuntos da matriz (Escritura em histórias, português e leitura, dinheiro para jovens).
2. Terceira faixa de dificuldade autoral (a dificuldade por parâmetro de Template já vem no Must).
3. Personagens ilustrados por artista, animação do mapa, trilha sonora original.
4. Mais personagens-guia (Platão, Aristóteles e os de outras Trilhas).

### Won't (agora)

1. Conta, login, sincronização ou qualquer dado de menor no servidor.
2. Matriz inteira, recomendador, teste adaptativo, "nível" da criança.
3. Recompensa variável, baú sorteado, streak, ranking entre irmãos e primas, comparação de progresso entre perfis na mesma tela.
4. IA dando voz ao personagem (I15).
5. Abrir o piloto para crianças fora da família. Isso exige outra rodada, jurídico (LGPD art. 14 [V]) e psicólogo nomeado.

---

## 4. Personas novas

Arquétipos [H], como as de §3 da spec. Ficam marcadas como **personas do piloto familiar**, não como público da missão.

| Código | Persona | Contexto | O que precisa | Barreiras que o produto trata |
|---|---|---|---|---|
| **P7** | **Criança leitora**, 8 a 11 anos | Lê frases curtas; usa o tablet ou o celular de um adulto; motivada por história e descoberta | Sentir que está numa aventura; entender sem pedir ajuda a cada tela | Frase curta, áudio opcional, alvo grande, "Não sei" sem vergonha, chefe que não pune |
| **P8** | **Jovem**, 12 a 17 anos | Tem celular próprio ou quase; compara tudo com jogos comerciais; detecta "coisa de criança" na hora | Ser tratado como capaz; desafio de verdade; algo que sirva na escola ou na vida | Faixa jovem/adulto de linguagem; dificuldade por parâmetro; nada infantilizado |
| **P9** | **Adulto responsável** (pai, mãe, tio, tia) | Configura o aparelho, cria os perfis, acompanha | Confiar no que a criança vê; saber se ajudou, sem vigiar | Configuração com adulto presente; nenhum dado sai do aparelho; caderno de observação |
| **P10** | **Família testando** (o fundador como operador do teste) | Conhece o produto por dentro; quer que dê certo | Aprender o que funciona antes de levar ao público | Roteiro de observação fixado antes; limiares fixados antes (§7) |

Alerta, coerente com o meu parecer anterior: **o fundador não é persona**, e aqui ele é ao mesmo tempo operador do teste e pai ou tio de quem testa. É o observador mais enviesado possível. Mitigação: limiares fixados por escrito antes (§7), e pelo menos uma sessão observada por outro adulto da família que não construiu o app.

Faixa de idade de entrada: recomendo **8 anos ou mais** no primeiro ciclo. Abaixo disso, a criança ainda não lê com fluência, e o produto teria de ser todo áudio e imagem; isso é outro produto [H]. Depende da idade real das meninas: **[F] informar idades**.

---

## 5. O risco do volume de conteúdo

### A conta

Uma matriz modesta: 3 faixas de idade × 6 assuntos × 3 dificuldades = 54 células. Com 6 Lições por mundo (5 etapas + chefe), são **324 Lições**, cada uma com revisor de domínio e de linguagem simples. Hoje: **uma** Lição, em rascunho, depois de semanas de trabalho, com F-10 (Revisores) em aberto. No ritmo atual, a matriz cheia leva anos. Ela trava o projeto se for tratada como plano.

### Como desmontar o risco

1. **Dificuldade sai do parâmetro, não do texto.** Os Templates da E3 geram Itens por PRNG dentro de faixas. "Fácil, médio, difícil" no mundo de Pitágoras é uma tabela de faixas por Template (números até 100, até 1.000, com centavos). Custo de conteúdo perto de zero; custo de revisão: o educador matemático revisa a tabela, não cada Item.
2. **Idade sai do registro de linguagem, com só dois registros:** criança (8 a 11) e jovem/adulto (12+). O esqueleto da etapa é o mesmo; muda o texto das telas e das falas.
3. **Assunto é o único eixo caro.** Por isso só dois assuntos novos agora.
4. **Resultado do Must:** 2 assuntos × 2 registros = **4 células**, cerca de 24 Lições, das quais as 12 de Pitágoras são quase todas geradas. O trabalho autoral real é o de Sócrates (12 Lições curtas) mais falas do guia e tesouros. Estimativa [H]: 2 a 4 semanas de escrita para uma pessoa, fora revisão.
5. **Schema aceita a matriz inteira desde já** (campos `age_band`, `subject`, `difficulty` no conteúdo, ou nomes equivalentes que o engenheiro definir). Assim a fase 2 é só conteúdo, sem migração. O CI pode listar as células vazias, para o editor ver o buraco sem ninguém prometer preenchê-lo.

### Regra de corte

Se, ao fim de 3 semanas, o mundo de Sócrates não estiver escrito, o piloto familiar começa **só com Pitágoras** e o mundo adulto. Não se adia o teste para esperar conteúdo.

---

## 6. Condições para o jogo não quebrar o que é inviolável

O orquestrador já listou as principais; confirmo e acrescento o que é de produto.

1. **Chefe nunca bloqueia (I1) nem faz perder (I4).** Errar no chefe mostra a explicação e oferece "tentar de novo" ou "seguir no mapa". Nada de vida, energia ou espera.
2. **Tesouro fixo (I3).** Nada de baú com conteúdo sorteado, raridade, coleção incompleta para "completar o álbum". Coleção que pede para completar é a mesma alavanca da loot box, com outra roupa.
3. **Sem moeda (I33).** O tesouro não é moeda, não se acumula, não compra nada. Cuidado com nomes: "tesouro" é tela, não tabela `treasure_balance`.
4. **Sem comparação entre perfis.** O mapa de cada perfil só mostra o próprio caminho. Num aparelho da família, "a prima já está no mundo 2" é ranking sem nome.
5. **Personagens sem citação inventada.** As falas de Pitágoras e Sócrates são **ficção declarada** ("o Pitágoras deste jogo"), revisadas por pessoa, sem IA (I15). Nenhuma fala entre aspas é atribuída ao personagem real como se fosse dele. As informações históricas no tesouro e nas apresentações seguem a regra de não inventar (convenções §1) [V].
6. **Pitágoras tem um lado religioso.** A escola pitagórica misturava matemática com crenças sobre números e alma [V com o filósofo grego]. F-02 deixa outras religiões fora. O guia ensina matemática; não ensina a mística dos números. Peço parecer do filósofo grego e do teólogo sobre isso antes de escrever as falas.
7. **Fé continua visível (F-05) e opcional.** Nos mundos novos, um Bloco de fé opcional por mundo, não por etapa, adequado à idade e revisado pelo EVG. Para criança, a História curta já existe como formato. Sem Bloco de fé no chefe nem no tesouro (fé não é prêmio, I7).
8. **Cara de jogo inspirada, nunca copiada.** *Castle of Illusion* é referência de sensação (mundo de fantasia, descoberta, leveza), não de personagem, fase, música ou paleta [V propriedade intelectual]. O UX/UI escreve o brief visual com essa regra.
9. **"Precisar cada vez menos do app" vale para criança também.** Cada mundo termina com uma missão fora da tela para fazer com um adulto (conferir um troco juntos; fazer uma pergunta de Sócrates no jantar). É o equivalente infantil da Missão, e é o que testa H-J3.

---

## 7. Como medir sucesso no piloto familiar

### Princípio

Nenhuma telemetria de menor. Tudo é observação do adulto, registrada fora do app. O app só guarda progresso local, como hoje.

### Desenho

- **Duração fixada antes:** 3 semanas [F].
- **Participantes:** as crianças e jovens que o fundador indicar, mais pelo menos 2 adultos da família.
- **Sessões observadas:** a primeira sessão de cada pessoa é observada em silêncio por um adulto, com o protocolo "pensar em voz alta" (a criança diz o que está pensando; o adulto não ajuda, só anota onde travou).
- **Caderno do adulto** (uma linha por dia, por perfil): jogou hoje? pediu para jogar ou foi chamado? onde travou? aceitou parar? fez algo fora da tela? disse algo sobre o guia?
- **Conversa de saída** de 10 minutos com cada participante, com 5 perguntas fixas, escritas antes (ex.: "o que você descobriu?", "o que foi chato?", "quem era o Pitágoras?").

### Limiares (fixados antes; ajuste os números com o fundador, não depois de ver o resultado)

| Hipótese | Indicador | Sucesso | Alarme |
|---|---|---|---|
| H-J1 | Crianças que voltam por iniciativa própria em ≥ 3 dias distintos em 2 semanas | ≥ 2 de cada 3 | ≤ 1 de cada 3 |
| H-J2 | Episódios de resistência forte a parar (briga, choro, "só mais uma" repetido) | 0 | **Qualquer episódio** reabre o desenho do chefe e do tesouro antes de seguir |
| H-J3 | Participantes com pelo menos 1 ação fora da tela relatada pelo adulto | ≥ metade | Nenhuma |
| H-J4 | Ficam com a Trilha sugerida ou trocam uma vez e ficam | ≥ 2 de cada 3 | Maioria troca 2+ vezes |
| H-J5 | Dizem uma frase verdadeira sobre o guia; nenhuma criança acha que as falas são citações reais | ≥ 2 de cada 3 e 0 confusões | Qualquer confusão sobre o que é ficção |
| H-J6 | Adultos que completam um mundo sem se sentir infantilizados | ≥ 1 de 2 | Os dois rejeitam |
| Usabilidade | Etapas concluídas sem pedir ajuda ao adulto na primeira sessão | ≥ 80% das telas | < 60% |

Com 4 a 8 participantes, os números são de usabilidade, não de estatística. Nenhum deles vira argumento de captação ou de impacto.

### O que o piloto familiar **não** mede

Impacto na vida de adultos de baixa renda, retenção no "modo sozinho" do público P1, aceitação da Camada de fé por quem não tem religião, distribuição por Facilitador. Isso continua com a fase 0 de escuta e o piloto de 21 dias (h).

---

## 8. Ordem de trabalho sobre o que já existe (E0 a E6)

O que já está pronto ajuda: o motor de Itens com 9 Templates é exatamente o que torna o mundo de Pitágoras barato; o player local e sem Conta é exatamente o que o piloto familiar precisa.

| Passo | O que | Depende de | Observação |
|---|---|---|---|
| J1 | Spec: Revisão 3 (linguista n) com personas P7–P10, invariantes de jogo, exceção de idade só no piloto familiar e só local | Esta rodada | I17 continua valendo para tudo que tiver Conta |
| J2 | Schema de conteúdo: etiquetas da matriz, `kind` de etapa-chefe, tesouro, guia, faixa de parâmetros por Template | J1 | Testes de I1, I3 e I4 estendidos ao chefe e ao tesouro |
| J3 | Perfil local, vários perfis por aparelho, sugestão por tabela | J2 | Nada vai ao servidor; teste de rede como o de I11 |
| J4 | Mapa com mundos, SVG e CSS | J2 | Telas `fase0-instavel`; acabamento mínimo |
| J5 | Conteúdo: mundo Pitágoras (2 registros) | J2 | Revisão: educador matemático e linguagem simples |
| J6 | Conteúdo: mundo Sócrates (2 registros) | J2 | Revisão: linguagem simples; filósofo para conferir o lastro histórico [V] |
| J7 | Piloto familiar (3 semanas) | J3–J5 (J6 se pronto) | Roda num build de preview, só para a família; o build de produção continua sem `draft` |
| J8 | Rodada curta do conselho com os resultados; decidir fase 2 da matriz e retomar E7 | J7 | — |

E7 a E19 ficam pausadas, não canceladas. A pausa tem prazo: o fim de J8.

Uma advertência honesta: rodar o piloto familiar num build de preview, com conteúdo sem assinatura de Revisor, é aceitável **só** porque o público é a família do fundador, com adulto presente e sem temas sensíveis. É exatamente o que não pode virar hábito quando o público for de fora.

---

## 9. Riscos e mitigação

| Risco | Gravidade | Mitigação |
|---|---|---|
| **Deriva de missão:** o Evolum vira jogo educativo infantil e o adulto que a escola deixou para trás sai do centro | Alta | Mundo adulto no mesmo mapa (Should 1); H-J6 medida; J8 com prazo para retomar E7; missão de 5 linhas intocada até decisão escrita |
| Matriz trava o projeto | Alta | §5: 4 células, dificuldade por parâmetro, regra de corte em 3 semanas |
| Viés do observador (o fundador avalia as próprias filhas usando o próprio app) | Alta | Limiares antes; segundo observador; caderno com fatos, não opiniões |
| Jogo encanta criança e infantiliza adulto | Média | Dois registros de linguagem; teste com adultos da família; UX/UI cuida do tom visual |
| Personagem histórico confundido com citação real, ou Pitágoras puxando mística de números | Média | Ficção declarada; parecer do filósofo grego e do teólogo [V] |
| Mecânica de jogo escorregando para compulsão (coleção, baú, "mais uma") | Média | Itens 1 a 4 de §6 viram testes; alarme de H-J2 para o piloto |
| Expansão informal: amigos da família pedem o link | Média | Build de preview com acesso restrito; nenhum menor fora da família sem nova rodada e jurídico (LGPD art. 14 [V]) |
| Capacidade: o mesmo fundador escreve, constrói, testa e decide | Alta | F-17 continua aberta; o piloto familiar é a primeira chance de convidar alguém da família para o papel de editor |

---

## 10. Vozes contrárias que li e respondo

- **Meu próprio parecer anterior** disse que "gamificação estilo Duolingo engaja esse público" era premissa fraca. Mantenho para o adulto P1. Mas o piloto familiar é um jeito barato de testar a camada de jogo com quem mais responde a ela; se não encantar nem as crianças, sabemos cedo.
- **A spec (§11 item 12) e I17** tiraram menores do MVP por razão boa: risco legal e psicológico. A decisão do fundador revoga isso só para o piloto familiar. A forma de respeitar as duas coisas é: menor nunca toca o servidor, nunca tem Conta, nunca vê tema sensível, e o piloto não se abre sem nova rodada.
- **O orquestrador** propôs 2 ou 3 Trilhas. Concordo com 2 novas mais o mundo adulto existente; uma terceira Trilha autoral nova dobraria o trabalho de escrita sem testar hipótese nova.

---

## 11. Decisões que cabem ao fundador [F]

1. **Idades e número** de crianças e jovens no piloto familiar; confirmar a entrada a partir de 8 anos no primeiro ciclo.
2. **Duração** do piloto familiar (recomendo 3 semanas) e **data** para retomar E7 (fim de J8).
3. **Assuntos dos dois primeiros mundos:** confirmar Raciocínio (Pitágoras) e Perguntar bem (Sócrates), ou trocar o segundo.
4. **Mundo adulto no mesmo mapa** (recomendo sim): a camada de jogo é do Evolum inteiro, não de uma versão infantil.
5. **Limiares de §7**, assinados antes de começar.
6. **Segundo observador** da família, que não participou da construção.
7. **Piloto em build de preview** com conteúdo `draft`, restrito à família, aceitando o risco descrito em §8.
8. **Escrita do conteúdo:** quem escreve o mundo de Sócrates e as falas dos guias (o fundador, alguém da família, ou um editor convidado; ligado a F-17).
