# Parecer (m), segunda parte: verificação dos pedidos 10 a 13 na Revisão 3.2.1 (pendência E-52)

> **Papel:** guru de verificação de coerência (m) do conselho Evolum.
> **Data:** 08/12/2026. Rodada `2026-12-08-mundo-de-ideias`, etapa 8 (depois de `n-especificacao-revisao-3-2-1.md`). Complementa `m-guru-verificacao.md` e não o substitui.
> **Pergunta respondida:** os pedidos 10 a 13 do fundador (lição dinâmica; planeta 3D com ruas, casas e sábios que falam sozinhos quando a pessoa para perto; construtor de mundos e bloco `world`; frases guardadas), como a Revisão 3.2.1 os especificou, estão coerentes com a intenção do fundador, as decisões DF-1 a DF-8 e os acordos AM-01 a AM-28? O que manter, cortar ou corrigir; o que pode entrar na fase 0 e o que não; acordos AM-29 em diante.
> **Fontes lidas:**
> - `00-pergunta-e-decisoes.md` inteiro (palavras do fundador; pedidos 10 a 13); `01-decisoes-do-fundador.md` inteiro.
> - `n-especificacao-revisao-3-2-1.md`: §0 a §2, §5 (I5, I50, I53, I54, I58 a I61; RF-42, RF-46, RF-54, RF-56, RF-59 a RF-63), §6.2 e §6.3 (RN-155 a RN-176), §7 (RF-64 a RF-68), §8, §9, §10 (faixas e plano J), §11 a §17.
> - `n-especificacao-revisao-3-2.md` e `o-engenheiro-verificacao.md`: por busca (PM-10 a PM-12, E-52, MM-13, RN-155, RN-164).
> - `d1-cabalista.md`: CM-01 a CM-07, por busca.
> - Meu parecer anterior `m-guru-verificacao.md`: §0, §3.2, §3.3, §8, §10 (AM-01 a AM-28).
> - Especificação 3.1 (`projects/conselho/n-especificacao-implementacao.md`) só por `grep -n`: F-05 (Camada de fé sempre visível, cada bloco opcional), I7, verbete "Caderno de descobertas" (derivado, sem store própria).
> - Protótipos em `outputs/artifacts/781fa934-.../project/`: `Planeta.dc.html` (script inteiro: elenco, `greetLater`, `type`, ruas, casas, rótulos), `Construtor.dc.html` (por busca: campos, YAML gerado, valores de partida). `Licao.dc.html` pelo que n e o registraram.
> - **Não disponível:** `TodaAConversa.txt`. As palavras do fundador vêm só de `00`.
> **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas: **[H]** hipótese; **[V]** conferir; **[F]** só o fundador; **[D2]** nasce de recomendação do teólogo cristão (d2).
> **Hierarquia aplicada:** DF-1 a DF-8 (ditas, a assinar) acima de AM-01 a AM-28 onde divergem; a 3.2.1 acima dos protótipos. Não reabro nenhuma DF; onde uma DF revogou um AM, digo qual e registro.

---

## 0. Veredito

1. **Os quatro pedidos estão coerentes com o fundador e com DF-1 a DF-8 na forma em que n os escreveu, com seis correções.** Nenhum deles exige servidor, dado novo fora do aparelho, ponto, número de progresso ou medida de fé. A 3.2.1 leu bem as duas palavras mais fáceis de ler mal: no pedido 12, "de acordo com o que **formos** evoluindo" é a equipe que evolui (o mundo cresce com Trilhas publicadas, nunca com o progresso da pessoa: I61, AM-03); no pedido 13, "só coloque os filósofos" quer dizer que nenhuma outra pessoa anda na rua, e a DF-2 depois acrescentou rabinos e figuras bíblicas na forma estreita.
2. **Manter, com correções:** RF-64 (lição dinâmica), RF-65 + I61 (camada do planeta), RF-66 (construtor como comando), RF-67 + I60 (Encontros), RF-68 (frases guardadas), RN-163 a RN-176 e a regra das faixas (RN-166). **Cortar:** nada da especificação; do protótipo, o que n já listou. **Corrigir (§3):** o Encontro de **fé** não abre sozinho, só por toque (C-1); sem "Para levar" no Encontro de fé até d2 responder (C-2); nenhuma figura perto da casa e nenhum Encontro na volta para casa (C-3); um dito por figura na fase 0 (C-4); redação de RN-164 × RF-42 CA14 (C-5); contagem CM-01 como teste barato (C-6).
3. **Achado que a 3.2.1 não viu, e que pesa mais:** "fala sozinho quando para perto" foi pedido para os filósofos. Aplicado às figuras de fé, ele põe a Escritura na tela de quem só estava andando para achar uma Região. Isso contraria F-05 lido inteiro (a Camada de fé é sempre **visível**, e cada bloco é **opcional**), AM-09 (a fé é porta, não isca) e a lógica que a própria 3.2.1 usou para o áudio de fé (RN-174: falar a Escritura sem pedido expõe a fé de quem está perto). A figura de fé continua visível na rua; o dito abre com um toque. Não contraria DF-2: a forma estreita é sobre **o que** a figura diz, e esta correção é sobre **quando**.
4. **Fase 0 (§4):** podem entrar, se verdes até o corte de 25/01/2027 e conferidos por mim no build (E-52b): a lição dinâmica nos dois braços; a camada do planeta e os Encontros de **filósofo** (Pitágoras e Sócrates, um dito cada) com as frases guardadas, só no braço "jogo". Não entram: Encontros e retratos de fé, filósofos da fase 2, nada para menor, nada criado pelo construtor depois do corte, áudio automático.
5. **Três AM foram revogados ou reescritos por decisão do fundador** e precisam ficar registrados como tais, e não esquecidos: AM-16 (sábio judeu nunca personagem) e AM-17 (figura bíblica nunca personagem de mundo), por DF-2; AM-26 (congelamento "uma entra, uma sai"), por DF-7. AM-01 e AM-06 mudam de objeto por DF-4 (o céu saiu; vale para a camada do planeta). AM-27 perdeu o objeto. Tabela em §5.
6. **Esta verificação fecha E-52 no nível da especificação.** O merge no artefato `fase0` continua dependendo de uma segunda conferência, no build, no dia do corte (E-52b, §7).

---

## 1. Alinhamento com o fundador

| Palavras do fundador (`00`) | O que a 3.2.1 fez | Fiel? |
|---|---|---|
| "Ajudar as pessoas a se acharem, se tornarem melhores, e também saberem raciocinar." | Lição dinâmica serve ao "raciocinar" (technē, medido como sempre). Encontros servem ao "se tornarem melhores" (ēthos, convidado, nada gravado: I60). Casa no centro serve ao "se acharem". | Sim. Os três regimes ficam onde estavam. |
| "As lições também podem ser dinâmicas, estão muito pouco dinâmicas." | Só Itens `numeric` de dois Templates (`troco_completar`, `adicao_compensacao`), com `number_line` e `money`. | **Em parte.** O fundador falou de todas as lições. Para a fase 0, a restrição é certa (é onde o pré-teste existe e onde se mede). Lições de caráter "dinâmicas" ficam para depois da fase 0, sem correção nem pontuação de virtude (AM-33). |
| "O Mapa deve ser 3D e hoje está 2D." | DF-4: base plana primeiro, planeta 3D como camada desligável, medida em Android fraco. | Sim, por decisão dele. |
| "Faça uma forma de construirmos um mundo por demanda, de acordo com o que formos evoluindo no sistema." | Comando `content:new-path`, que gera rascunho; página visual fora do repositório. | Sim. "Formos" é a equipe; o mundo nunca cresce com o progresso da pessoa (I61). |
| "Ruas, casas, pessoas (só coloque os filósofos, que a cada vez que aparece pode dar uma lição de vida, aprendizado etc.)." | Cenário determinístico, não tocável (RN-170); figuras paradas; fala ao parar perto (RN-169); "Para levar". | Sim para filósofos. Para figuras de fé, a fala automática vai além do que ele pediu (§0 item 3, C-1). |
| "Algo que chame a atenção." (pedido 7) e "primeiro chamar a atenção" (pedido 1) | Balão já aberto do filósofo, texto inteiro de uma vez. | Sim. Chamar a atenção não é segurar a atenção: a frase de ordem (F-M19) vale para todo PR de faixa P. |

---

## 2. Verificação por pedido

### 2.1 Pedido 10 · Lição dinâmica (RF-64, RN-163) · **manter**

Coerente com AM-22 (nada de pontos nem contagem de acertos), RN-28 (primeira resposta no "Conferir", MM-13), I7 (não toca a fé) e com o teste da moldura (é conteúdo, vai aos dois braços, RF-56). O cuidado decisivo está lá: nunca em slot de medida (CA2), e o pré-teste do Dia 1 fica em `keypad`.

Dois pontos para registrar, sem mudar a especificação:
- **H-L1 não tem contraste.** Como os dois braços recebem o mesmo `input_mode`, a fase 0 só pode ler H-L1 por observação ("contei para cima" dito fora da tela). O pré-registro deve dizer isso, para ninguém atribuir à lição dinâmica uma diferença entre braços que ela não causa **[H]**.
- **Transferência.** O pós-teste e o Guardião continuam em `keypad`. Se a pessoa monta o troco com notas e não consegue no teclado, isso é dado útil, não defeito. Também vai ao pré-registro.

Entre as faixas P, esta é a mais alinhada à missão e a mais barata. Sem contrariar DF-7, ela vem primeiro na fila de tempo de engenheiro das faixas P (AM-32).

### 2.2 Pedido 11 e parte do 13 · Camada do planeta (RF-65, RN-164, RN-170, I61) · **manter, corrigir C-3, C-5, C-6**

Coerente com DF-4, AM-02 (sem número na vista de longe, agora I5), AM-04 (abas; "Voltar para casa" e "Ver como lista": CA7), AM-06 (só CSS e SVG; sai primeiro se J6 atrasar: §10.2 item 6), AM-24 (a pílula nunca é coberta: CA6) e com §11 item 43 (o cenário não cresce, não se compra, não se ganha). A medição em Android de entrada com desligamento automático (CA5) é exatamente o "medido em Android fraco" da DF-4.

O "mais real, igual ao Messenger" puxa para longe da sensação de *O Pequeno Príncipe* (planeta pequeno, vazio, de uma pessoa só). As duas imagens são do fundador; a 3.2.1 concilia bem ao proibir porta, placa, número e gente além das figuras. Nada a cortar.

Correções:
- **C-3 · Casa sem figura e volta sem Encontro.** O viajante começa na casa (RF-42 CA14). Se uma figura estiver a menos de 9° da casa, o balão abre sozinho a cada vez que a pessoa abre o Mapa; e, na tela de volta (RF-60), uma figura no caminho compete com o cartão "Agora, fora da tela". AM-05 diz que a volta termina no convite à Missão. Regra: nenhuma figura, de qualquer tipo, a menos de 15° de arco da casa **[H no número]**; nenhum Encontro abre ao abrir o Mapa nem durante a tela de volta.
- **C-5 · Redação de RN-164 × RF-42 CA14.** RN-164 diz que a casa "não é o topo fixo sob o viajante"; RF-42 CA14 diz que o Mapa abre com o viajante na casa. Na camada do planeta, o viajante fica sempre no topo da tela, e por isso as duas frases se contradizem ao pé da letra. Ficam assim: "Na coordenada da esfera, a casa não é o polo nem o ponto mais alto do desenho em repouso (CM-04); ao abrir, a esfera gira até a casa ficar sob o viajante."
- **C-6 · CM-01 como teste barato.** RN-155 é Nível 1 até P9. Mas a contagem "número de Regiões visíveis ≠ 10 por Faixa" custa uma linha em `projectMap`, e o construtor (RF-66) torna fácil chegar à décima Trilha. Essa contagem sobe para Nível 0 em J6 e vira aviso do comando `content:new-path`. O resto da geometria continua checklist.

### 2.3 Pedido 12 · Construtor e bloco `world` (RF-66, RN-165) · **manter**

Coerente: o comando gera só `draft`, com campos de texto vazios (CA3, I15, AM-13), recusa cores da faixa reservada (CA2) e não gera `landmark` nem `opening_ref` (o mundo não tem versículo próprio: AM-10, I55). O bloco `world` no schema (`kind`, `destination`, `arrival`) é o que DF-1 e AM-21 pedem.

Duas observações:
- O protótipo nasce com texto de gancho já preenchido ("Com 50 reais dá para comer bem a semana inteira") e com o exemplo "Comida de verdade". A página visual, se continuar como ferramenta da equipe, abre com os campos vazios, como o comando. O exemplo não é promessa de Trilha de nutrição: Trilha nova precisa de pareceres de domínio (l, i) e de Revisores, e nunca de um formulário.
- **Nada criado pelo construtor depois do corte entra no catálogo do `fase0`** (AM-34). "Por demanda" não pode virar "mais uma Trilha antes do teste".

### 2.4 Pedido 13 · Encontros e fala automática (RF-67, RN-167 a RN-169, I60) · **manter, corrigir C-1, C-2, C-4**

O desenho é bom e, no essencial, cumpre DF-2: só o próprio dito ou a passagem, com a fonte; nenhuma fala `imagined` de figura de fé; uma pessoa, uma figura; quadro sóbrio (não nuvem) para a fé; nenhum Guia na mesma tela (I43); áudio nunca automático; nada gravado salvo "Levar comigo" (I60); Encontros de fé fora do `fase0` e de menor. RF-67 CA5 é a decisão mais importante da 3.2.1 para esta rodada: sem ela, a moldura mudaria a exposição à fé entre os braços e o teste perderia a leitura.

Correções:
- **C-1 · Encontro de fé abre só por toque** **[D2 por analogia]**. A fala automática de RN-169 item 1 vale para filósofos. Perto de uma figura de fé, aparece o nome dela e um botão "Ver o que {nome} disse"; o quadro abre só com o toque. Fundamentos: F-05 (visível, mas cada bloco opcional), AM-09 (porta, não isca), RN-174 (Escritura sem pedido expõe a fé de quem está perto) e a tensão que o próprio n registrou em §15 (a fé não vira cenário, D2-M5 a M8). Se o fundador quiser a fala automática também para a fé, a decisão é dele **[F]**, depois de d2 (E-62).
- **C-2 · Sem "Para levar" no Encontro de fé até d2 responder** **[D2 por analogia]**. Para o filósofo, "Para levar" é a ação fora da tela que a constituição pede (item 16). Debaixo de Mq 6:8 ou Tg 1:19, uma tarefa escrita pelo editor transforma a Escritura em dica de autoajuda e põe desempenho onde d2 pede graça. O quadro de fé mostra o dito, a linha de contexto, a referência e "Ler na sua Bíblia" ou "Onde ler". Se d2 aceitar, o "Para levar" de fé é convite, assinado por `biblical_evangelical` (ou `jewish`), e passa pelo lint `take-terms`.
- **C-4 · Um dito por figura na fase 0** **[H]**. RN-169 item 5 dá a cada abertura o próximo dito da figura (de 1 a 5). É determinístico, mas cria o motivo "volte para ver se ele diz outra coisa", e esse é o começo da caça que H-L3 quer derrubar. Na fase 0, um dito por figura; a rotação volta depois de P9, se H-L3 não for derrubada. De quebra, E-60 e E-70 ficam com metade do trabalho.

Ponto confirmado: a fala `imagined` de Pitágoras dando "lição de vida" é a mesma regra de Guia que já vale (RN-120, `imagined_allowed`), com o rótulo. Não abre exceção nova.

### 2.5 Frases guardadas (RF-68) · **manter**

Coerente com I60, I35 e I44: só no aparelho, nunca lido por projeção, sem contagem, sem lacuna. Uma precisão de nome: o protótipo diz "Guardado no Caderno" e "Caderno (3)". Na 3.1, o **Caderno de descobertas** é derivado do progresso e não tem store própria (RN-118); "Frases guardadas" é escolha da pessoa e tem store. Os dois nunca se fundem e nunca dividem o nome "Caderno" na interface (AM-35), senão o próximo engenheiro conclui que guardar frase é progresso.

### 2.6 Faixas paralelas (RN-166, DF-7) · **manter**

DF-7 contrariou a recomendação do conselho, e a 3.2.1 a cumpriu sem furar D-5 nem D-2: flags `off` por padrão, pasta própria, chunk fora do build com a flag desligada, reversão no mesmo dia de PR que quebra a faixa C, fila dos Revisores com a faixa C primeiro, corte datado. É a forma mais fiel possível de "tudo junto" que ainda protege o caminho crítico. Uma lacuna: o corte de 25/01/2027 é **[H]** e cabe ao fundador; n diz que ele pode antecipar, nunca adiar além do que permite a fase 0 antes de 06/03/2027. Fica assim.

---

## 3. Correções para n (lista única)

| # | Onde | Correção | Nível |
|---|---|---|---|
| **C-1** | RN-169 item 1; RF-67 | Fala automática só em Encontro de filósofo. Encontro de fé: nome visível + "Ver o que {nome} disse"; abre por toque. Teste em J7b: parar perto de figura de fé não abre quadro. **[D2 por analogia]**; reverter é [F] depois de E-62 | 0 |
| **C-2** | RN-167 (`take`); RN-169 item 7 | `take` proibido em `kind: biblia | judaica` até E-62; se d2 aceitar, só com assinatura do domínio e lint `take-terms` | 0 no schema |
| **C-3** | RN-164; RN-169; RF-60 | Nenhuma figura a menos de 15° da casa **[H]**; Encontro não abre ao abrir o Mapa nem na tela de volta. Teste em J12a e J7b | 0 |
| **C-4** | RN-167 (`sayings`); RN-169 item 5 | No artefato `fase0`, `sayings` com exatamente 1 item por figura; rotação só depois de P9 | 0 no `content:check` do `fase0` |
| **C-5** | RN-164 × RF-42 CA14 | Redação de §2.2 | Texto |
| **C-6** | RN-155; RF-66 CA2 | CM-01 (≠ 10 Regiões por Faixa) vira teste Nível 0 em `projectMap` (J6) e aviso do comando | 0 |
| **C-7** | DF-8; RN-151; J14 | AM-28 não foi revogado por DF-8 ("os dois" pressupõe o grupo não confessional). Repor como regra de pré-registro: Aberturas de fé só vão a público fora da fase 0 depois de o grupo não confessional rodar; se só o grupo de igreja rodar, H-A2 fica "não lida" e não "confirmada" | 1 |
| **C-8** | RF-59 CA3 / AM-20 | Registrar que RN-174 (áudio de fé desligado por padrão, [D2], E-63) reescreve AM-20 para a Abertura de fé; AM-20 continua valendo para a Abertura sem fé | Texto |

---

## 4. Fase 0: o que entra e o que não

**Pode entrar no artefato `fase0`**, se verde até o corte (25/01/2027), medido e conferido por mim no build (E-52b):

| O quê | Braço | Condições |
|---|---|---|
| Lição dinâmica (`number_line`, `money`) nos dois Templates | Os dois | Nunca em slot de medida; alvos ≥ 48 px; leitor de tela; pré-registro com a nota de H-L1 (§2.1) |
| Camada do planeta | Só "jogo" | E17 com RF-65 CA5 aprovado em pelo menos um Android de entrada; "Mapa simples" disponível; C-3, C-5, C-6; sem `setState` por quadro; sem texto letra a letra |
| Encontros de filósofo: Pitágoras e Sócrates | Só "jogo" | Um dito cada (C-4); Sócrates depois de E-70; "Quem é este guia?" antes; declarados no pré-registro como Moldura |
| Frases guardadas | Só "jogo" (vem com os Encontros) | Sem número em barra ou aba; sem o nome "Caderno" |
| Construtor | Não é artefato | Uso pela equipe, já. Nada criado depois do corte entra no catálogo do `fase0` |

**Não entra na fase 0:**
- Encontros de fé, retratos e Voz da fonte em Encontro (RF-67 CA5; I59 item 9; E-42, E-59, E-62).
- Aristóteles, Sêneca e Epicteto (fase 2, §11 item 28).
- Qualquer faixa P em Perfil de menor (D-2, FJ-01).
- Lição dinâmica em lições de caráter ou de fé.
- Rotação de ditos (C-4).
- Áudio automático em Encontro (RN-169) ou Abertura de fé (RN-174).
- Roupa, pontos e Cabalá (DF-6, DF-1, DF-3, PC-01).

**Se nada de faixa P estiver verde no corte, a fase 0 roda sem elas e sem mudar data.** Isso já está em §10.2 item 3. Repito aqui porque é a frase que segura D-5.

---

## 5. Estado de AM-01 a AM-28 depois de DF-1 a DF-8 e da 3.2.1

| AM | Estado | Por quê |
|---|---|---|
| AM-01 | **Reescrito por DF-4** | "O Mapa é o céu" sai; fica "casa no centro, uma Região por Trilha; base plana primeiro, planeta como camada" (RF-42) |
| AM-02 a AM-05 | Mantidos | I5, I55, RF-42 CA7 e CA14, RF-60, E-49 |
| AM-06 | **Muda de objeto por DF-4** | As mesmas regras (só CSS, sem giro automático, plano no Modo calmo, alternativa de toque, sai primeiro) valem para a camada do planeta |
| AM-07 a AM-15 | Mantidos | AM-14 continua para menor; para adulto, PC-01 (DF-3) |
| AM-16 | **Revogado por DF-2** | Sábio judeu pode aparecer como Voz da fonte, com Veto do Revisor judeu por figura (I54) |
| AM-17 | **Reescrito por DF-2** | Figura bíblica nunca é Guia, avatar, mascote nem fala `imagined`; pode ser figura de Encontro na forma estreita (I54, I59). Jesus, Deus e anjos continuam sem rosto, voz ou balão |
| AM-18 | Mantido e ampliado | Vale também para Encontros de fé (E-62) |
| AM-19 | Mantido | RF-46 CA4, RN-169 item 6 |
| AM-20 | **Reescrito por RN-174 [D2]** | C-8 |
| AM-21 a AM-25 | Mantidos | DF-1, DF-6, DF-5 os confirmaram; AM-25 se estende às faixas P (§10.2 item 7) |
| AM-26 | **Revogado por DF-7** | Substituído pela regra das faixas (RN-166). D-5 e D-g3 continuam |
| AM-27 | **Sem objeto** | A 3.2.1 saiu antes de 22/12 |
| AM-28 | Mantido (C-7) | DF-8 não o revoga |

---

## 6. A voz do D2

- **Entram como [D2 por analogia]:** C-1 (fé por toque) e C-2 (sem "Para levar" de fé). Nascem da mesma recomendação que gerou RN-174 e D2-M5 a M8: a fé não é cenário nem anúncio.
- **Só d2 pode fechar:** E-62 (Encontros de fé no Mapa, agora com C-1 e C-2 na pergunta) e E-63. Se d2 recusar Encontros de fé no Mapa, a DF-2 continua valendo na Abertura (RF-63), e o fundador decide se o planeta fica só com filósofos **[F]**.

---

## 7. Acordos finais (AM-29 em diante)

29. **AM-29** Os pedidos 10 a 13, na forma da Revisão 3.2.1 e com C-1 a C-8, estão coerentes com o fundador, com DF-1 a DF-8 e com AM-01 a AM-28 na forma da tabela de §5. Esta verificação fecha E-52 no nível da especificação.
30. **AM-30** Fala automática só para filósofo. Figura de fé fica visível na rua e só diz o dito quando a pessoa toca. Mudar isso é [F] depois de d2 (E-62). **[D2 por analogia]**
31. **AM-31** Encontro de fé não tem "Para levar" até d2 responder; se voltar, é convite assinado pelo domínio da fonte. **[D2 por analogia]**
32. **AM-32** Entre as faixas P, a lição dinâmica tem prioridade de tempo de engenheiro; a camada do planeta vem depois, e os Encontros, por último. A faixa C continua à frente de todas (RN-166).
33. **AM-33** "Lição dinâmica" na fase 0 é só para Itens `numeric` de technē. Lições de caráter dinâmicas só depois da fase 0, como cenas sem correção, sem nota e sem nada que meça virtude (I7, regime ēthos) **[H]**.
34. **AM-34** O mundo cresce com o que a equipe publica, nunca com o que a pessoa faz (I61). Nada criado pelo construtor depois do corte entra no catálogo do `fase0`.
35. **AM-35** "Frases guardadas" e "Caderno de descobertas" são telas distintas; "Caderno" não nomeia frases guardadas na interface.
36. **AM-36** Nenhuma figura perto da casa; nenhum Encontro ao abrir o Mapa nem na volta para casa. A volta termina no convite à Missão (AM-05).
37. **AM-37** Na fase 0, um dito por figura, sem rotação.
38. **AM-38** AM-16 e AM-26 ficam registrados como revogados pelo fundador (DF-2 e DF-7), e AM-01, AM-06, AM-17 e AM-20 como reescritos, para que nenhum parecer futuro cite a forma antiga como vigente.
39. **AM-39** O merge de qualquer faixa P no `fase0` depende de E-52b: no dia do corte, m confere no build C-1 a C-6, I60, I61, RF-65 CA5 (relatório de E17), RF-67 CA5 e a lista de §4. O leitor de fora registra.

---

## 8. Pendências novas (para n numerar)

1. **E-52b** · m confere o build no dia do corte (AM-39). Bloqueia o merge das faixas P no `fase0`.
2. **E-62 ampliada** · d2 responde também sobre C-1 (abrir por toque) e C-2 ("Para levar" de fé). Bloqueia qualquer Encontro de fé, mesmo fora do `fase0`.
3. **Pré-registro (J14, E-67)** · acrescentar: H-L1 lida só por observação (sem contraste entre braços); transferência `money` → `keypad`; leitura de H-A2 condicionada ao grupo não confessional (C-7).
4. **c e n** · forma das lições de caráter dinâmicas para depois da fase 0 (AM-33). Não bloqueia nada.
5. **Assinatura DF-1 a DF-8 (E-68)** continua sendo o que libera o código que contraria regra anterior, inclusive os Encontros de fé (DF-2) e as faixas (DF-7).

---

## 9. Síntese

A 3.2.1 transformou quatro pedidos ditos em uma noite em requisitos que cabem no Evolum sem tocar no que não se toca: nada vai ao servidor, nada se conta, nada mede a fé, e o mundo só cresce quando a equipe publica. A lição dinâmica é o pedido mais fiel à missão e deve ir primeiro. O planeta com ruas e filósofos pode entrar na fase 0 como parte do braço "jogo", medido no celular do público. A única correção de princípio está nos Encontros de fé: o fundador pediu que os filósofos falassem sozinhos, não a Escritura. A figura bíblica fica na rua, visível, e diz a passagem quando a pessoa pede. O caminho crítico não mudou: Revisores, parceiros e um adulto do público real usando uma Lição antes de 06/03/2027.
