# Parecer r: revisão psicológica do Trecho 1 das seis Regiões novas

- **Papel:** r, psicólogo clínico do conselho (simulado). Não substitui psicólogo com CRP. Todo achado aqui precisa de um Revisor `mental_health` humano antes de o conteúdo sair de `draft`.
- **Data:** 19/12/2026.
- **Pergunta:** o Trecho 1 escrito hoje das seis Regiões (negociar, conexoes, empresa, dez_palavras, alianca, nova_alianca) tem risco psicológico para o público real? Faltam `sensitive_flags`, revisão `mental_health` ou proteção?
- **Público considerado:** adultos com pouca escola, renda baixa, às vezes com dívida, desemprego, história de igreja abusiva ou família difícil.
- **Fontes lidas:** `00-pergunta-e-decisoes.md` desta rodada; propostas 13 (§ Dias 5 e 10, riscos), 15 (§3 itens 3 e 5, tabela do Trecho 1, "A lei como arma"), 16 (§ riscos 1 e 8) e 17 (§ risco 5); `content/days/<Trilha>/*.yaml`, `content/words/<Trilha>/*.yaml` e `content/missions/d0*.<Trilha>*.yaml` das seis Trilhas; `content/treasures/mapa-da-minha-rede.yaml`; `content/care/flags.yaml` (blocos de `sensitive_flags`); `packages/content/src/domain/vocabulary.ts` (listas fechadas); `apps/web/lib/screens/lesson/word-talk.tsx` e `day/story-view.tsx` (onde `promise_disclaimer` aparece); spec RN-50 e RN-56.
- **Convenções:** `.claude/skills/evolum-conselho/references/convencoes.md`. Marcas [H], [V], [F], [D2]. Não editei nenhum arquivo de conteúdo nem de código.
- **Severidade:** **B** bloqueia (não sai de `draft` sem isto); **C** corrigir antes da assinatura; **S** sugestão.

---

## 1. Conclusão em uma página

O Trecho 1 está, no geral, bem cuidado. Os textos já evitam os erros mais comuns: não há pergunta aberta que leve a pessoa a revelar risco (I12), não há escala, não há texto livre no aparelho fora do papel, toda Missão tem Variante sem custo e sem contato (I21), e vários trechos já desarmam a culpa ("Nada disso quer dizer que você errou", "Pergunta não é falta de fé", "Quem usa o 16 para ameaçar esqueceu o 17", "a revisão não procura culpado").

Os riscos reais estão em quatro pontos:

1. **As Dez Palavras, Dia 3, nomeia o abuso espiritual sem proteção gerada.** A Lição mostra um líder que usa Deus para ameaçar o grupo e diz "você pode pedir ajuda", mas tem `sensitive_flags: []`. Quem vive isso hoje lê, reconhece a própria igreja e fica sem caminho. Precisa de `abuso_poder` (**B**). A Palavra do Mestre do mesmo Dia tem dois riscos: um `why` que vira cobrança de motivo puro (escrupulosidade) e José com a mulher de Potifar, que é assédio sexual de quem tem poder sobre um escravo, contado como prova de fidelidade sem cuidado com quem não conseguiu dizer não (**C**).
2. **A Nova Aliança, Dia 5, junta uma cura com "quem pede recebe".** O Dia narra a cura de Mc 9 e a Palavra do Mestre põe Mt 7:7-8 como mandamento. Para quem orou por um filho doente que não sarou, ou que morreu, a soma diz: faltou pedir, faltou fé. A frase automática de `promise_disclaimer` ("Não é promessa...") fica ao lado de um versículo que soa como promessa. Precisa trocar o mandamento (**B**) e dizer com todas as letras que muita gente ora e não é curada (**C**).
3. **Conexões pressupõe rede e família boas.** A Missão do Dia 2 pede "10 laços fortes e 10 fracos"; a Lição e o Tesouro dizem que laço forte é "família"; a Palavra do Dia 2 diz "não despreze nenhum laço". Quem saiu de igreja abusiva perde, muitas vezes, a rede inteira de uma vez; egressos, migrantes e quem fugiu de casa também. Para eles, o número fixo e a família como laço forte viram vergonha ou pressão para voltar a quem fere (**C**). O Dia 5 (mentor) precisa de uma linha de segurança contra "mentor" que cobra ou isola (**C**), e a Palavra do Dia 5 ("aceite a correção", "ouve até o que não agrada") pode servir a quem controla (**C**).
4. **"Aliança" e "voto" podem servir a quem prende.** A Aliança, Dia 2, diz que "família é aliança" e que "a aliança procura um caminho de volta", sem dizer que isso não vale para quem é ferido (**C**). A Palavra do Dia 3 cita Nm 30:2 ("cumpra tudo o que saiu da sua boca"), versículo usado em igreja abusiva para cobrar "voto" e "campanha", e liga quebra de aliança à queda da cidade (**C**).

Negócios e Empresa não têm risco clínico. O tom é de respeito ("cobra sem vergonha", "aperto não é fracasso", "Sem empresa ainda?"). O dado de que 6 em 10 empresas fecham em cinco anos **cuida** do jeito que está escrito, porque vem colado com "Nada disso quer dizer que você errou" e com a causa concreta (caixa). Deixo só sugestões (**S**).

Contagem: **2 B, 15 C, 16 S.** Nenhum achado exige mudar regra da spec; um pede conferência de código (`promise_disclaimer` na Lição).

---

## 2. Verificações pedidas

| Verificação | Resultado |
|---|---|
| I12: pergunta aberta que provoca revelação de risco | **Nenhuma.** Todos os Itens são fechados. As Missões escrevem no papel, fora do app, e nada pede que a pessoa conte sobre fé, saúde, dívida ou família. O discernimento "pergunta de fé guardada" (nova_alianca d05, slot 5) oferece "Guardo por enquanto" como resposta válida: correto. |
| I21: Missão com contato que pesa | **Sem violação.** Toda Missão com `requires_contact: true` (conexoes d03–d06, alianca d01, nova_alianca d03, d05, d06) tem `no_cost` e `solo` sem contato, sem custo e sem sair de casa. Ajustes de tom em conexoes d01, d02 e nova_alianca d03 (§3). |
| Tom que envergonha | Três pontos: conexoes d01 (rede herdada sem dizer "não é culpa sua"), conexoes d02 (número fixo de laços), alianca/02 Palavra (Mefibosete "não tinha nada para dar"). Ver §3. |
| `sensitive_flags` | Falta `abuso_poder` em dez_palavras d03 (Lição) e na Palavra do mesmo Dia. Falta um bloco para doença e cura: a lista fechada (`suicidio`, `saude_mental`, `abuso_poder`, `perdao_violencia`, `luto`, `infertilidade`) não tem nada para "orei e não fui curado" **[F]/n**. |
| Revisão `mental_health` | Já está em: dez_palavras d03 (Lição e Missão), nova_alianca d01–d05 (Lições) e d05 (Missão). Falta em: Palavras dez_palavras/03, nova_alianca/03, nova_alianca/05, alianca/03; Lições alianca d02 e conexoes d05. Ver §3. |

---

## 3. Achados

### As Dez Palavras

**DP-1 · B · `content/days/dez_palavras/03.yaml`, `sensitive_flags`**
Problema: a Lição nomeia "controle" e "arma" (s6, s7), traz no Item 3 um líder que diz "quem faltar está desobedecendo a Deus e vai ficar de fora" e termina com "você pode pedir ajuda". Quem vive isso hoje reconhece o próprio grupo na tela. Sem `sensitive_flags`, o sistema não gera bloco de proteção (I23, RN-52) e "pedir ajuda" fica sem endereço. O contato do bloco `abuso_poder` (Ligue 180, Disque 100, 190) cobre violência e violação de direitos; o abuso espiritual que vem com ameaça, isolamento ou exploração financeira cabe aí **[V mental_health]**.
Correção:
```yaml
sensitive_flags: [abuso_poder]
```

**DP-2 · C · `content/days/dez_palavras/03.yaml`, tela `dez-palavras-d03-s7`, `text`**
Problema: "você pode pedir ajuda" não diz a quem e não tira a culpa. Quem sai de grupo controlador costuma achar que o problema é a própria fé fraca. Também não deve parecer que o app manda sair da igreja hoje.
Texto pronto:
> "Repare: nesses quatro casos, o problema não é a regra. É o motivo e o uso. A mesma regra que protege nas mãos certas machuca nas mãos erradas. Se alguém usa uma regra ou a fé para mandar na sua vida, a culpa não é sua. Você pode conversar com alguém de confiança de fora desse grupo ou tocar em \"Preciso de ajuda agora\". Não precisa decidir nada hoje."

**DP-3 · C · `content/words/dez_palavras/03.yaml`, `why`**
Problema: "Por isso você obedece por amor, e não por medo de castigo nem para ganhar prêmio" é ordem sobre um estado interior. Para a pessoa escrupulosa, e para quem veio de igreja que pregava medo, vira nova cobrança: "o meu amor não é puro o bastante, então ainda estou errado". A Lição do mesmo Dia diz que motivação muda com o tempo e que prêmio pode servir para começar (slot 6); a Palavra precisa dizer o mesmo.
Texto pronto:
> "Por isso você pode obedecer por amor, e não só por medo de castigo ou para ganhar prêmio. No amor não há medo: Deus amou primeiro. Se ainda existe medo em você, isso não afasta você dele. O amor cresce com o tempo."

**DP-4 · C · `content/words/dez_palavras/03.yaml`, `person.text`, `sensitive_flags` e `review_domains`**
Problema: Gn 39 é assédio sexual de uma pessoa com poder sobre um escravo. O texto conta a recusa de José como prova de fidelidade ("ele obedeceu porque era fiel"). Quem sofreu abuso e não conseguiu recusar pode ler: "quem é fiel consegue dizer não; eu não consegui". O cabeçalho do arquivo já prevê `mental_health` "se o Revisor pedir"; eu peço. Mantenho José, porque a história é boa contra a leitura de prosperidade (D2), mas o texto precisa pôr o peso em quem tinha o poder.
Texto pronto (`person.text`):
> "José era escravo na casa de um oficial do Egito. A mulher do patrão, que mandava nele, insistiu com ele muitas vezes, num dia em que não havia ninguém em casa. José recusou e saiu. Foi acusado sem culpa e preso. Ser fiel não lhe deu prêmio naquela hora. O errado da história é quem usou o poder para pressionar."

E:
```yaml
review_domains: [biblical_evangelical, plain_language, jewish, mental_health]
sensitive_flags: [abuso_poder]
```
**[V]** se o schema de Palavra aceita `sensitive_flags` não vazio e se `word-talk` renderiza o bloco; se não, o engenheiro (o) diz o caminho. Enquanto isso não existir, o `abuso_poder` da Lição (DP-1) cobre o Dia.

**DP-5 · S · `content/care/flags.yaml`, `flags.abuso_poder`**
Problema: o bloco só tem telefones. Falta a frase que tira a culpa, como os blocos `luto` e `infertilidade` já têm. Vale para todo uso de `abuso_poder`, inclusive Agar e Renovar a Mente d03. Revisão de PSI.
Texto pronto (primeira linha do bloco):
```yaml
    - { text: "Quem sofre abuso não tem culpa. Ninguém pode usar Deus ou a fé para mandar na sua vida." }
```

**DP-6 · S · `content/missions/d03.dez_palavras_tres_razoes.yaml`, `main.text`**
Problema: para o escrupuloso, "por medo, por prêmio ou porque acho certo?" pode virar exame de motivo repetido o dia todo. A Missão já diz "não precisa anotar"; falta dizer que qualquer resposta está bem e que é uma vez só.
Texto pronto:
> "Na próxima regra que você seguir, no trânsito, em casa ou no trabalho, pense uma vez: estou seguindo por medo, por prêmio ou porque acho certo? Qualquer resposta serve: é só para reparar. Não precisa anotar nem contar para ninguém."

**DP-7 · S · `content/words/dez_palavras/03.yaml`, `sages`**
Problema: "E que o temor do Céu esteja sobre vocês" logo antes de "No amor não há medo" pode confundir quem veio de pregação de medo ("devo ter medo ou não?"). Não se mexe na fonte. Peço a t e d2 uma linha de leitura, se o schema permitir, ou que o Facilitador saiba explicar que "temor do Céu" é reverência, não pavor **[V jewish, D2]**.

**DP-8 · S · `content/days/dez_palavras/02.yaml`, `review_domains`**
Problema: o Dia absorveu parte do antigo "As correntes de hoje" (dívida, impulso de comprar, celular; tela s4, Item de Carlos). A proposta 15 previa `mental_health` nesse tema. O texto atual é leve e não acusa ninguém; basta o Revisor olhar.
Correção: `review_domains: [plain_language, history, finance, mental_health]`.

**DP-9 · S · `content/days/dez_palavras/03.yaml`, Item `dez_palavras.d03.lider_controle`, `options[2]`**
Problema: "Descanso." como distrator é estranho e quebra o tom sério do Item que mais toca em abuso.
Texto pronto: `"Medo: o líder tem medo de ficar sozinho."`

### A Nova Aliança

**NA-1 · B · `content/words/nova_alianca/05.yaml`, `commands`**
Problema: no Dia que narra uma cura (`topics: [milagre_cura]`), o mandamento é Mt 7:7-8: "quem pede recebe". O `word-talk` coloca "Não é promessa de que vai acontecer igual com você" na mesma conversa, e as duas frases brigam. Para quem pediu cura de um filho e não recebeu, a leitura é "pedi errado" ou "faltou fé". É o dano que RN-50 quer evitar, por outra porta. O `why` fala de levar a pergunta a Deus; o mandamento tem de falar disso, não de receber.
Texto pronto (troca de mandamento; **[V D2]** na escolha e na redação):
```yaml
commands:
  - reference: { book: PSA, chapter: 62, verse_start: 8 }
    text: "Confiem nele em todo tempo; abram diante dele o coração. Deus é o nosso refúgio."
    adapted: true
```
E em `references`, trocar `MAT 7:7-8` por `PSA 62:8`.

**NA-2 · C · `content/days/nova_alianca/05.yaml`, tela `nova_alianca-d05-s5`, `text`**
Problema: a Lição conta o pedido de cura, mas não diz nada a quem não foi curado. O pai de Mc 9 é o modelo de quem confessa dúvida, e a dúvida, para quem perdeu alguém, vira explicação: "o meu filho morreu porque eu duvidei". A frase precisa estar na tela, não só no rodapé.
Texto pronto:
> "Em Marcos 9, um pai pede a Jesus que cure o filho e diz: \"Eu creio! Ajuda a minha falta de fé\" (Mc 9:24, adaptado). Jesus não o manda embora por ter dúvida. O texto conta uma cura. Não promete que toda doença será curada. Muita gente ora com fé e não é curada, e isso não é falta de fé."

**NA-3 · C · `content/words/nova_alianca/05.yaml`, `review_domains`**
Problema: a Palavra tem `milagre_cura` e não tem `mental_health`; a Lição do mesmo Dia tem.
Correção: `review_domains: [biblical_evangelical, plain_language, mental_health]`.

**NA-4 · C · `apps/web/lib/screens/lesson/*` (conferência, não edição) [V o]**
Problema: `promise_disclaimer` da **Lição** não aparece em lugar nenhum do player. A frase só é renderizada em `word-talk.tsx` (Palavra) e `story-view.tsx` (História). A Lição nova_alianca d05 tem `promise_disclaimer: true` e o aviso não chega à tela. O engenheiro (o) confere se RN-50 exige a frase na Lição; se exigir, é falta de código, não de conteúdo. Até lá, NA-2 resolve o Dia.

**NA-5 · S · `content/care/flags.yaml` e `vocabulary.ts`, `SENSITIVE_FLAGS` [F]/n**
Problema: não há bloco para doença e cura. O padrão de `infertilidade` ("Muitas pessoas oram e não têm filhos. Isso não é falta de fé.") é exatamente o que falta para `milagre_cura`. Proponho ao linguista (n) uma flag `doenca` com o texto "Muita gente ora e não é curada. Isso não é falta de fé." e os contatos de UBS e CVV. Mudança de lista fechada: decisão do fundador e da spec, não minha.

**NA-6 · C · `content/words/nova_alianca/03.yaml`, `commands[1]`, `why` e `review_domains`**
Problema: 1Co 11:28 ("examine a si mesmo antes de comer") é um dos textos que mais disparam escrupulosidade: a pessoa deixa de comungar por medo de "comer indignamente" (1Co 11:29). O `why` repete "examinando a si mesmo antes". A Lição do Dia tem `mental_health`; a Palavra não. Peço revisão conjunta r + d2 + u (parecer u §6, escrupulosidade).
Texto pronto (`why`):
> "Por isso você guarda a memória da mesa do Senhor como a sua igreja ensina, e não esquece de onde vem a aliança: da mesa da Páscoa e do Sinai. Examinar a si mesmo não é provar que merece: a mesa lembra um presente, não um prêmio."

E: `review_domains: [biblical_evangelical, plain_language, mental_health]`.

**NA-7 · S · `content/words/nova_alianca/01.yaml`, `why`**
Problema: "deixa Deus fazer nascer de novo o que você não consegue mudar sozinho" é bom, mas, para quem tem dependência ou depressão, pode soar como "só Deus resolve, tratamento é falta de fé".
Texto pronto:
> "Por isso você não fica só na frase solta: vai até Jesus com a sua pergunta, como Nicodemos, e deixa Deus fazer nascer de novo o que você não consegue mudar sozinho. Pedir ajuda a pessoas e a serviços também faz parte do caminho."

**NA-8 · S · `content/missions/d03.nova_alianca_memoria_da_mesa.yaml`, `main.text` e `variants.*.text`**
Problema: pressupõe família e lembrança boa de família. Quem está de luto, sozinho ou rompido com a família fica de fora.
Texto pronto (`main`):
> "Na próxima refeição com alguém, da família, de amigos ou do grupo, conte uma lembrança que se repete: uma data, uma receita ou uma história de quem veio antes."

(Variantes):
> "Escolha uma lembrança que volta numa data ou numa receita, da sua família ou de quem cuidou de você, e escreva no papel por que ela é guardada."

### Conexões

**CX-1 · C · `content/missions/d02.conexoes_mapa_da_rede.yaml`, `main.text` e `variants.*.text`**
Problema: "10 laços fortes e 10 laços fracos" é meta fixa. Quem saiu de igreja abusiva, de casa violenta ou da prisão pode não chegar a três. O número vira prova de fracasso na primeira Missão da Região.
Texto pronto (as três):
> "Desenhe o mapa da sua rede numa folha: você no meio, perto quem você confia, mais longe quem você conhece e vê pouco. Escreva quantos nomes lembrar, sem meta. Marque quem pode ser ponte."

**CX-2 · C · `content/days/conexoes/02.yaml`, tela `conexoes-d02-s2`, `text`; Item `conexoes.d02.passos_do_mapa`, `steps[1]`; `content/treasures/mapa-da-minha-rede.yaml`, `page.sentences[0]`**
Problema: laço forte = "família" põe no centro do mapa quem talvez machuque. A definição técnica (Granovetter) é proximidade e confiança, não sangue.
Textos prontos:
- s2: "Laço forte é quem está perto e em quem você confia: amigos próximos, alguém da família, quem você vê toda semana. Laço fraco é quem você conhece, mas vê pouco: um ex-colega, um vizinho, alguém do curso ou da igreja."
- `steps[1]`: "Perto do nome, escreva os laços fortes: quem está perto e em quem você confia."
- Tesouro: "No meio, você. Perto, os laços fortes: quem está perto e em quem você confia. Mais longe, os laços fracos: colegas, vizinhos, gente do curso e da igreja."

**CX-3 · C · `content/words/conexoes/02.yaml`, `why`**
Problema: "inclusive os amigos da sua família... Não despreze nenhum laço" pressiona a manter laço que fere.
Texto pronto:
> "Por isso você olha com cuidado para quem já conhece, inclusive os amigos da sua família: a porta de Rute veio por gente que já estava no campo. Cuide dos laços bons que você tem. Laço que machuca não precisa entrar no seu mapa."

**CX-4 · C · `content/days/conexoes/01.yaml`, tela `conexoes-d01-s5`, `text`**
Problema: s4 mostra quem "recebe uma rede pronta" à mesa de jantar. O público real é justamente quem não recebeu. Sem uma frase que tire a culpa, a Lição soa meritocrática: "se não tenho rede, é porque não construí".
Texto pronto:
> "Quem não recebeu uma rede pronta não tem culpa disso. E pode construir. Rede não é puxar saco nem viver pedindo favor. É conhecer gente de propósito, ajudar primeiro e cuidar das relações com o tempo. Nos próximos dias, você vai aprender o método."

**CX-5 · S · `content/words/conexoes/01.yaml`, `why`**
Problema: Ec 4:10 ("Ai de quem está sozinho e cai") com "a Bíblia não chama ninguém para andar sozinho" pode soar como condenação de quem hoje está só.
Texto pronto:
> "Por isso você cuida da sua rede de propósito: a Bíblia não chama ninguém para andar sozinho. Se hoje você está só, isso não é castigo: rede começa com uma pessoa. Rede não é usar gente. É gente que trabalha junto e levanta quem cai."

**CX-6 · C · `content/days/conexoes/05.yaml`, tela `conexoes-d05-s5`, `text`, e `review_domains`**
Problema: o público é alvo de "mentoria" paga, coach de dinheiro fácil, pirâmide e de quem usa a posição de mentor para assédio. Ensinar a procurar mentor sem um sinal de alerta deixa a porta aberta. Liga com a trilha de golpes.
Texto pronto:
> "Para pedir mentoria, não pergunte \"quer ser meu mentor?\". Peça pouco e concreto: 20 minutos, uma pergunta clara. Depois, volte contando o que você fez com o conselho. Cuidado: mentoria de verdade não começa com cobrança, promessa de dinheiro fácil ou convite para encontro a sós em lugar fechado."

E: `review_domains: [plain_language, mental_health]`.

**CX-7 · C · `content/words/conexoes/05.yaml`, `why`**
Problema: Pv 19:20 ("aceite a correção") com "ouve o que eles dizem, até o que não agrada" serve a quem controla: o líder abusivo também se apresenta como conselheiro. A Lição do mesmo Dia ensina o contrário ("Conselho se pesa pelas razões"); a Palavra deve dizer o mesmo.
Texto pronto:
> "Por isso você procura mentores e conselheiros e pesa o que eles dizem, até o que não agrada. Até Moisés precisou de alguém que lhe dissesse: assim não está bom. Conselho bom ajuda você a decidir; ninguém de confiança decide por você."

**CX-8 · S · `content/days/conexoes/04.yaml`, tela `conexoes-d04-s4`, `text`**
Problema: o Dia é para quem tem ansiedade social, e s1 já reconhece a vontade de voltar. Falta a saída honrosa: dá para ir embora cedo e uma conversa basta.
Texto pronto:
> "Para lembrar nomes, repita o nome na hora: \"Prazer, Jorge\". Ao sair, anote o nome e um detalhe da conversa. Uma conversa boa já vale o evento. Se cansar, pode ir embora: voltar outro dia também é método."

**CX-9 · S · `content/words/conexoes/04.yaml`, `why`**
Problema: "deixe que o seu trabalho fale e que os outros chamem você para cima" junto de Lc 14:11 pode reforçar a passividade de quem já se acha menor, e contradiz a Lição ("Vou até ela agora").
Texto pronto:
> "Por isso você chega num lugar novo ouvindo mais do que falando e sem disputar o primeiro lugar. Humildade não é se esconder: você se apresenta com calma, diz o que sabe fazer e deixa que o seu trabalho fale."

**CX-10 · S · `content/missions/d01.conexoes_tres_capitais.yaml`, `main.text` e `variants.no_cost.text`**
Problema: "uma coisa que você já tem" na coluna dinheiro pode doer para quem está endividado.
Texto pronto:
> "Num papel, faça três colunas: dinheiro, saber e rede. Em cada uma, escreva uma coisa que você quer construir este ano e, se lembrar, uma que você já tem, mesmo pequena."

### A Aliança

**AL-1 · C · `content/days/alianca/02.yaml`, tela s4 ("Caminho de volta não é fingir...") e Item 3 (`explanation`); `review_domains`**
Problema: "Família é aliança" e "a aliança procura um caminho de volta" podem ser lidos por quem vive violência em casa como "tenho de voltar" ou "tenho de ficar". A tela já diz "Nem aguentar tudo calado", o que é bom, mas não diz que segurança vem primeiro. A proposta 16 (risco 8) e o parecer r §5 (perdão ≠ reconciliação) pedem isso.
Texto pronto (s4):
> "Caminho de volta não é fingir que nada aconteceu. Nem aguentar tudo calado. Restaurar começa por reconhecer o dano, consertar o que dá e combinar o que muda. Quando há violência, ficar em segurança vem primeiro: aliança não obriga ninguém a ficar onde é ferido."

Texto pronto (Item 3, `explanation`):
> "Fingir não conserta nada. A aliança chama para restaurar: reconhecer o que aconteceu, reparar o que der e combinar o que muda. Se há violência, a primeira coisa é a segurança, não a volta."

E: `review_domains: [biblical_evangelical, plain_language, history, mental_health]`.

**AL-2 · C · `content/words/alianca/03.yaml`, `why` e `review_domains`**
Problema: Nm 30:2 ("cumpra tudo o que saiu da sua boca") é o versículo usado em igreja abusiva para cobrar "voto" financeiro e "campanha" (proposta 16, risco 1). Junto da história de Jeremias 34 ("a cidade caiu"), quem deixou de pagar dívida, saiu de casamento ou rompeu com um voto feito sob pressão lê: "Deus castiga quem quebra palavra".
Texto pronto:
> "Por isso você lembra o que já recebeu e cumpre o que combinou com justiça, mesmo quando o aperto passa. Promessa arrancada por pressão, medo ou engano não é aliança. Se você não conseguiu cumprir, diga a verdade e combine de novo. E a aliança com Deus não é barganha: ele deu primeiro, de graça."

E: `review_domains: [biblical_evangelical, plain_language, mental_health]`. **[V D2]** se Nm 30:2 deve ficar como mandamento ou sair para outra passagem (por exemplo, Mt 5:37, que já está na Palavra do Dia 2).

**AL-3 · S · `content/words/alianca/02.yaml`, `person.text` e `why`**
Problema: Mefibosete "não podia andar e não tinha nada para dar" liga deficiência a não ter valor. O `why` repete "mesmo quando elas já não têm o que dar".
Textos prontos:
- `person.text`: "...Achou Mefibosete, filho de Jônatas, que não podia andar e tinha perdido as terras da família. Davi devolveu a ele as terras e o sentou à sua mesa para sempre."
- `why`: "Por isso você cumpre o combinado no contrato e cuida das pessoas na aliança, também quando a vida delas aperta: a Bíblia manda guardar o amor e a fidelidade e ter uma palavra só."

### Negócios e Empresa

**EM-1 · S · `content/days/empresa/01.yaml`, tela s3 (dado do IBGE)**
Problema: o dado cuida, do jeito que está, porque explica a causa (caixa) e a tela seguinte diz "Nada disso quer dizer que você errou". Para quem já teve empresa fechada e ficou com dívida, falta uma frase que separe o fechamento do caráter. **[V finance]** no número.
Texto pronto (fim de s3):
> "...Muitas fecham vendendo bem, porque o dinheiro acabou antes de o cliente pagar. Se uma empresa sua já fechou, isso não diz quem você é: quase sempre foi o caixa, não o caráter."

**EM-2 · S · `content/days/empresa/03.yaml`, tela s4 (reserva)**
Problema: "3 a 6 meses de custo fixo" parece inalcançável para quem começa sem nada, e meta inalcançável desanima.
Texto pronto (fim de s4):
> "...aluguel, salários, contador. Se isso parece longe, comece com uma semana. Cada semana guardada já protege."

**NG-1 · S · `content/days/negociar/05.yaml`, tela s3 (pré-mortem)**
Problema: para quem tem ansiedade, "imagine que deu errado" pode virar ruminação. A tela já limita ("o primeiro motivo"); vale dizer que é um só.
Texto pronto:
> "Antes, dá para fazer um pré-mortem, técnica do psicólogo Gary Klein: imagine que a reunião deu errado e pergunte por quê. Pegue só o primeiro motivo que aparecer e prepare isso hoje. Um basta."

Sem outros achados em Negócios e Empresa. A Missão de ensaio ("grave e ouça uma vez") e a revisão "sem culpado" estão bem calibradas para o perfeccionista.

---

## 4. Palavras do Mestre: culpa, escrupulosidade, "Deus cobra"

Li os 30 `why` e `commands`. Resumo:

- **Protegem bem** (não mexer): negociar/01 ("cobra sem vergonha"), empresa/01 ("não como sinal de fracasso"), empresa/03 ("prever o aperto... não falta de fé"), empresa/06 ("não garantia de lucro"), dez_palavras/01 ("não para comprar o amor de Deus"), conexoes/03 ("não porque rende"), nova_alianca/02 ("sem precisar merecer primeiro"), alianca/03 (fim: "ele deu primeiro, de graça").
- **Precisam de correção:** dez_palavras/03 (DP-3, DP-4), nova_alianca/05 (NA-1), nova_alianca/03 (NA-6), alianca/03 (AL-2), conexoes/02 (CX-3), conexoes/05 (CX-7).
- **Sugestão:** conexoes/01 (CX-5), conexoes/04 (CX-9), nova_alianca/01 (NA-7), alianca/02 (AL-3).
- **Observação sem ação:** empresa/04 usa Lc 16:2 ("Preste contas"), que no texto é fala de um patrão que demite. Para o pequeno dono ansioso pode soar como cobrança. O `why` desarma bem ("quem administra o que é de outros presta contas"). Deixo para d2.

Padrão a fixar para as próximas Regiões **[H]**: todo `why` que fala de obedecer, cumprir ou examinar-se termina com uma frase de graça ou de saída ("se não conseguiu...", "isso não afasta você..."). É a mesma regra que a proposta 15 (§3 item 3) já pede para culpa e ameaça.

---

## 5. O que o conselho simulado não substitui

- Nenhum destes textos sai de `draft` sem um Revisor `mental_health` humano com CRP (I14). Este parecer orienta o Revisor; não assina.
- DP-1, DP-4, NA-1, NA-6, AL-1 e AL-2 tocam fé e sofrimento juntos: revisão conjunta r + d2 (e u em NA-6), como o parecer r pede.
- **[V]** os contatos do bloco `abuso_poder` para abuso espiritual (Disque 100 cobre violação de direitos; confirmar o alcance) e a vigência de todos os números.
- **[F]/n** a flag `doenca` (NA-5).
- **[V o]** `promise_disclaimer` na Lição (NA-4).

---

## 6. Tabela resumo

| Código | Arquivo · campo | Sev. | Problema em uma linha |
|---|---|---|---|
| DP-1 | `days/dez_palavras/03.yaml` · `sensitive_flags` | **B** | Nomeia abuso espiritual sem bloco de proteção: falta `abuso_poder` |
| DP-2 | `days/dez_palavras/03.yaml` · s7 | C | "Pedir ajuda" sem endereço e sem tirar a culpa |
| DP-3 | `words/dez_palavras/03.yaml` · `why` | C | Ordem de "obedecer por amor" vira cobrança de motivo puro (escrupulosidade) |
| DP-4 | `words/dez_palavras/03.yaml` · `person`, flags, revisão | C | Assédio a José contado como prova de fidelidade; falta `mental_health` |
| DP-5 | `care/flags.yaml` · `abuso_poder` | S | Bloco sem frase que tira a culpa |
| DP-6 | `missions/d03.dez_palavras_tres_razoes.yaml` · `main` | S | Exame de motivo pode virar ruminação |
| DP-7 | `words/dez_palavras/03.yaml` · `sages` | S | "Temor do Céu" ao lado de "no amor não há medo" confunde |
| DP-8 | `days/dez_palavras/02.yaml` · `review_domains` | S | Toca dívida e impulso; falta `mental_health` |
| DP-9 | `days/dez_palavras/03.yaml` · Item 3, opção 3 | S | Distrator "Descanso." quebra o tom |
| NA-1 | `words/nova_alianca/05.yaml` · `commands` | **B** | "Quem pede recebe" ao lado de uma cura: culpa em quem não foi curado |
| NA-2 | `days/nova_alianca/05.yaml` · s5 | C | Falta dizer que muita gente ora e não é curada |
| NA-3 | `words/nova_alianca/05.yaml` · `review_domains` | C | `milagre_cura` sem `mental_health` |
| NA-4 | player da Lição · `promise_disclaimer` | C | A marca da Lição não aparece na tela [V o] |
| NA-5 | `care/flags.yaml` / `SENSITIVE_FLAGS` | S | Não há bloco para doença e cura [F]/n |
| NA-6 | `words/nova_alianca/03.yaml` · `commands`, `why`, revisão | C | 1Co 11:28 dispara escrupulosidade; falta `mental_health` |
| NA-7 | `words/nova_alianca/01.yaml` · `why` | S | "Só Deus muda" pode afastar de tratamento |
| NA-8 | `missions/d03.nova_alianca_memoria_da_mesa.yaml` | S | Pressupõe família e lembrança boa |
| CX-1 | `missions/d02.conexoes_mapa_da_rede.yaml` | C | Meta fixa de 10 + 10 laços envergonha quem está só |
| CX-2 | `days/conexoes/02.yaml` s2, Item 5; Tesouro | C | Laço forte = família põe no centro quem pode ferir |
| CX-3 | `words/conexoes/02.yaml` · `why` | C | "Não despreze nenhum laço" pressiona a manter laço que fere |
| CX-4 | `days/conexoes/01.yaml` · s5 | C | Rede herdada sem dizer "não é culpa sua" |
| CX-5 | `words/conexoes/01.yaml` · `why` | S | "Ai de quem está sozinho" sem acolher quem está só |
| CX-6 | `days/conexoes/05.yaml` · s5, revisão | C | Falta alerta contra "mentor" que cobra, promete ou isola |
| CX-7 | `words/conexoes/05.yaml` · `why` | C | "Aceite a correção" serve a quem controla |
| CX-8 | `days/conexoes/04.yaml` · s4 | S | Falta saída honrosa para quem tem ansiedade social |
| CX-9 | `words/conexoes/04.yaml` · `why` | S | Reforça passividade e contradiz a Lição |
| CX-10 | `missions/d01.conexoes_tres_capitais.yaml` | S | "O que você já tem" de dinheiro dói em quem deve |
| AL-1 | `days/alianca/02.yaml` · s4, Item 3, revisão | C | "Família é aliança / caminho de volta" sem dizer "segurança primeiro" |
| AL-2 | `words/alianca/03.yaml` · `why`, revisão | C | Nm 30:2 e "a cidade caiu" servem à cobrança de voto abusivo |
| AL-3 | `words/alianca/02.yaml` · `person`, `why` | S | Deficiência ligada a "nada para dar" |
| EM-1 | `days/empresa/01.yaml` · s3 | S | Falta separar empresa fechada de caráter [V finance] |
| EM-2 | `days/empresa/03.yaml` · s4 | S | Reserva de 3–6 meses parece inalcançável |
| NG-1 | `days/negociar/05.yaml` · s3 | S | Pré-mortem pode virar ruminação |

Total: 2 B, 15 C, 16 S. I12 e I21 sem violação.
