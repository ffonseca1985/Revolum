# Do planeta aos povos: o zoom que continua para fora

**Proposta 22 · 24/12/2026** · Base: pedido do fundador de 24/12/2026, AGENTS.md, especificação Revisão 3.1 (§2.2, §11), [ADR Muitos Mundos](../../docs/adr/muitos-mundos.md), [ADR Arte e movimento](../../docs/adr/arte-e-movimento.md) (seção "Exceção: a rua em 3D"), [proposta 18](18-2026-12-23-muitos-mundos.md), [pedido 19](19-2026-12-23-pedido-design-muitos-mundos.md), [proposta 21](21-2026-12-23-resposta-claude-jogos-educacionais-3d.md), decisões do fundador (F-03a, F-09), skills do conselho (d2, d1, t, m, r).

Marcas: **[H]** hipótese · **[V]** exige verificação (Revisor, conselheiro ou medida) · **[F]** pede decisão do fundador.

Estado: **nenhum arquivo de código foi alterado por esta proposta.** Um protótipo corre em paralelo em `apps/web/lib/screens/street/cosmos.ts` (níveis Rua, Planeta, Sistema e Povos, com dados de exemplo e do serviço local de Muitos Mundos). Esta proposta define o modelo para o protótipo convergir. Ela não muda a especificação nem os ADRs: só o fundador decide, por escrito, e o ADR do assunto é reescrito no mesmo PR.

Citações bíblicas: o repositório é público e não guarda texto bíblico licenciado (F-09, RN-53). Por isso cada versículo aparece em redação própria curta, com a marca "(adaptado)" e a referência, conferido com a Almeida Revista e Corrigida (ARC). Quando a numeração hebraica difere, as duas aparecem.

---

## 0. Parecer curto

1. **A ideia é boa e cabe no Evolum.** Ela leva para o céu o que o Muitos Mundos já diz no chão: cada pessoa é um mundo, ninguém manda no mundo do outro, e a luz que se dá não se perde.
2. **O centro de tudo não é o Sol. É a Fonte da luz.** Em Gênesis, a luz existe no primeiro dia (Gn 1:3) e os luminares só no quarto (Gn 1:14-19). O patriarca ilumina como criatura que recebe a luz, nunca como a origem dela. Essa ordem resolve o maior risco teológico, a idolatria do pai, e o maior risco de produto, o poder de um sobre os outros.
3. **Três correções do conselho mudam o desenho.** (a) **A Lua de cada pessoa** é a vida interior que reflete a luz recebida (2Co 3:18), não "intuição" nem "mundo emocional": essas palavras leem como astrologia e esbarram em I11. (b) **A mãe é um planeta, um mundo próprio**, ao lado do Sol; não um satélite dele. É a regra-mãe do Muitos Mundos (cada pessoa tem o seu mundo), não uma pauta ideológica. Fica como decisão **[F]**, com a leitura literal do sonho de José como alternativa. (c) **A Escada de Jacó liga a terra ao céu**, não dois mundos de lado: o desenho sobe até a luz e desce até o outro, sem anjos desenhados.
4. **O risco maior não é teológico. É de dados.** "Tribo" ou "igreja" no servidor é convicção religiosa, dado sensível na LGPD (art. 5º, II, e art. 11), e quebra o espírito de I11. Os grupos devem nascer das **Turmas** que já existem na especificação (igreja, ONG, CRAS ou escola, conduzidas por um Facilitador), sem campo de denominação.
5. **Nada de número, ranking, presença ou leitura do céu.** Sem contagem de pessoas, sem tamanho por importância, sem distância de órbita por intimidade, sem "está online", sem signo, sem data de nascimento.

## 1. Contexto e pedido

O `/learn` agora é um ambiente só, em 3D (three.js, só por `apps/web/lib/screens/street/gl.ts`): de perto, a rua em terceira pessoa; de longe, o planeta redondo, que é o mundo da pessoa ([ADR Arte e movimento](../../docs/adr/arte-e-movimento.md), "Um ambiente só"). O fundador pediu que o zoom continue para fora:

> "quando eu deer zoom mostrar os outros planetas das diferentes pessoas:
>
> No caso, o ideal ter a possibilidade de ter:
>
> 1 - Lua - Lua simboliza os ciclos da vida, a transformação interior, a intuição, o mundo emocional e a renovação. Diferentemente do Sol, que produz sua própria luz, a Lua reflete a luz que recebe — uma característica que possui um significado profundo em diversas tradições espirituais.
> 2 - Sol - Ilumina um sistema => Um patriaca
> 3 - Outros planetas no sistema solar => pessoas que de alguma forma se comunicam
> 4 - Sistema Solar => varios sistemas que colaboram entre si
> 5 - Galaxias
>
> 6 - Um buraco de minhoca, que consigo comunicar outros planetas de diferentes galaxias, mas que conseguem se comunicar
>
> O que vc acha?"

E, sobre o enquadramento:

> "sem feminismo por favor => foque em uma filosofia Judaica-Cristã"

> "Sim e implementa"

Esta proposta segue as duas instruções: leitura judaico-cristã, sem nenhum enquadramento feminista. Onde o conselho corrige algo sobre a mãe ou a família, a razão vem da Escritura e das regras já aprovadas do Muitos Mundos.

## 2. O modelo

### 2.1 Os níveis

| Nível do zoom | O que se vê | O que representa | Fundamento |
|---|---|---|---|
| **Rua** | O caminhante, em terceira pessoa | A pessoa andando no próprio mundo | Já existe |
| **Planeta** | O planeta inteiro e a sua Lua | **A pessoa: o seu mundo.** A Lua é a vida interior, que reflete a luz recebida | Gn 1:27; 2Co 3:18; Rm 12:2 |
| **Família** (sistema) | O Sol, os planetas da família e, numa órbita de fora, as pessoas com quem você tem ligação | **A casa paterna.** O Sol é o patriarca que ilumina; os planetas são pessoas | Gn 37:9-10; Nm 2:2 ("a casa de seus pais"); Js 24:15 |
| **Grupos** | Vários sistemas em volta de um centro de luz vazio | **Turmas que colaboram:** muitos membros, um só corpo | Nm 2:2; 1Co 12:12-26 |
| **Povos** | Galáxias ao longe | **Os povos**, sem conta | Gn 15:5; Gn 12:3 |
| **Escada** (em qualquer nível acima do Planeta) | Um arco que sobe até a luz e desce até outro mundo | A ligação, aceita pelos dois lados, entre pessoas de grupos diferentes | Gn 28:12-16 |
| **A Fonte** (acima de todos) | Luz serena ao fundo, sem forma | **Deus, Pai das luzes.** Nunca objeto, figura, nome na cena nem botão | Tg 1:17; Sl 84:11 (heb. 84:12); Is 60:19; Dt 4:15-19 |

**Nomes na tela:** "Rua", "Planeta", "Família", "Grupos", "Povos". "Casa" não serve para o nível: já nomeia o lugar da Árvore no planeta (colisão de nome, como as da Regra de nomes do AGENTS.md). No código, em inglês: `street`, `planet`, `family`, `groups`, `peoples`. O protótipo hoje tem quatro níveis (`rua`, `planeta`, `sistema`, `povos`); "Grupos" pode nascer junto de "Família" na fase C0 e se separar depois.

### 2.2 O que cada um representa e por quê

**A Fonte da luz.** Antes de qualquer luminar, Deus diz "haja luz" (Gn 1:3); o Sol e a Lua vêm no quarto dia (Gn 1:14-19). Tiago chama Deus "Pai das luzes, em quem não há mudança nem sombra de variação" (Tg 1:17, adaptado). A imagem é astronômica: os luminares mudam e fazem sombra; a Fonte não muda. "O Senhor Deus é sol e escudo" (Sl 84:11, adaptado; heb. 84:12) e "o Senhor será a tua luz perpétua" (Is 60:19, adaptado). Na leitura cristã, a cidade final "não precisa de sol nem de lua" (Ap 21:23, adaptado). **Consequência de desenho:** toda luz da cena vem de cima e de trás, igual em todos os níveis, sem disco, sem rosto, sem ponto que se possa clicar. O Sol do sistema recebe dessa luz.

**O Sol: o patriarca.** No segundo sonho de José, "o sol, a lua e onze estrelas" se inclinam diante dele, e Jacó entende: "eu, tua mãe e teus irmãos" (Gn 37:9-10, adaptado). É a única passagem bíblica que identifica o sol com o pai. Josué diz pela casa inteira: "eu e a minha casa serviremos ao Senhor" (Js 24:15, adaptado); Jó oferece sacrifícios pelos filhos (Jó 1:5). Na tradição judaica, o pai deve ensinar ao filho a Torá e um ofício (Kiddushin 29a) **[V]** `jewish`: uma escola da vida dentro de casa, exatamente o que o Evolum é. **Limites:** o Sol é criatura (Gn 1:16, "luminar"), não se adora (Dt 4:19), e a autoridade dele é de serviço: o marido é cabeça "como Cristo, que se entregou" (Ef 5:23-25, adaptado), e quem quer ser o maior serve (Mc 10:42-45). No produto, o Sol **não tem nenhuma permissão** sobre o mundo de ninguém.

**A Lua: a vida interior de cada pessoa.** O texto diz "luminar menor" (Gn 1:16). A Lua não tem luz própria: reflete a que recebe. Os Pais da Igreja chamaram isso de *mysterium lunae*: a Igreja brilha com a luz de Cristo, não com a sua (Ambrósio, *Hexameron* IV **[V]** d2, local exato). Paulo diz o mesmo de cada pessoa: "refletindo como espelho a glória do Senhor, somos transformados" (2Co 3:18, adaptado). O verbo é o mesmo de Rm 12:2, o texto de "Renovar a Mente", a primeira Trilha do Evolum. Por isso **cada planeta tem a sua Lua**: o que a pessoa aprendeu, as Missões que fez fora da tela, a Palavra que recebeu. Ciclos sem cobrança: a fase da Lua é a do calendário real, igual para todos (como o céu pela hora do dia), nunca o retrato do que a pessoa fez ou deixou de fazer (I4, I46). No sonho de José, a lua é a mãe; a seção 2.3 trata disso.

**Os outros planetas: pessoas.** Cada planeta é um mundo do Muitos Mundos, com dono, regras da casa e Lei comum. No nível Família aparecem as pessoas que aceitaram estar na mesma família e, numa órbita de fora, as pessoas com quem você tem uma ligação aceita (convite ou pedido aprovado). Você nunca vê as ligações dos outros.

**Os grupos: muitos membros, um só corpo.** No deserto, cada tribo acampa "segundo a casa de seus pais, ao redor da tenda da congregação" (Nm 2:2, adaptado). No centro não está Moisés: está a Tenda. Paulo: "o corpo é um e tem muitos membros" (1Co 12:12, adaptado), e "os membros que parecem mais fracos são necessários" (1Co 12:22, adaptado). **Consequência:** o centro de um grupo é luz vazia; nenhuma pessoa, nem o Facilitador, nem um pastor, fica no meio. "Um só é o vosso Mestre, e todos vós sois irmãos" (Mt 23:8, adaptado).

**Os povos: sem conta.** "Olha para os céus e conta as estrelas, se puderes; assim será a tua descendência" (Gn 15:5, adaptado). Rashi lê ali que Deus tira Abraão de debaixo da leitura dos astros e o põe acima dela **[V]** `jewish`. E a bênção é para "todas as famílias da terra" (Gn 12:3, adaptado): as famílias são a unidade, e os povos são feitos delas. **Consequência:** galáxias são beleza, não categoria de dado. Nunca etnia, nacionalidade nem denominação.

**A Escada.** Jacó, sozinho e fugindo, sonha com uma escada "posta na terra, cujo topo tocava os céus" (Gn 28:12, adaptado), e acorda dizendo "o Senhor está neste lugar, e eu não o sabia" (Gn 28:16, adaptado). A escada é vertical: liga a terra ao céu. A leitura cristã a aplica a Cristo (Jo 1:51); a judaica fica no texto e no midrash (Bereshit Rabbah 68:12). **Consequência:** a ligação entre dois mundos distantes não passa "por baixo", como um túnel; sobe até a luz e desce até o outro. Duas pessoas longe uma da outra se encontram pela luz que vem de cima. Só abre com os dois lados de acordo.

### 2.3 A mãe e a família sem pai **[F]**

**A mãe.** O sonho de José dá a mãe como lua. Mas o próprio texto pede cuidado: no sonho, o sol e a lua se inclinam diante do filho, e Jacó repreende José (Gn 37:10); Raquel já tinha morrido (Gn 35:19), e Rashi e o Talmud tiram daí que "não há sonho sem alguma coisa vazia" (Berakhot 55a **[V]** `jewish`). O sonho não é um organograma da família. Duas leituras:

- **A. Literal.** No nível Família, a mãe é a Lua do sistema, junto ao Sol.
- **B. Recomendada pelo conselho.** A mãe é um planeta, um mundo, como toda pessoa, na órbita mais próxima do Sol, com a sua própria Lua. Razões, todas de dentro da tradição: homem e mulher são imagem de Deus (Gn 1:27); marido e mulher são "uma só carne" (Gn 2:24) e "coerdeiros da graça da vida" (1Pe 3:7, adaptado); e a regra-mãe do Muitos Mundos, já aprovada, é que cada pessoa tem o seu mundo. Na leitura A, a mãe seria a única pessoa do céu sem mundo próprio, e "Lua" teria dois sentidos (vida interior e mãe).

**Família sem pai presente.** "Pai dos órfãos e juiz das viúvas é Deus" (Sl 68:5, adaptado; heb. 68:6). E logo depois: "Deus faz que o solitário viva em família" (Sl 68:6, adaptado; heb. 68:7). Sem Sol, o sistema recebe a luz direto da Fonte. **Regra de desenho:** um sistema sem Sol não é mais escuro, não tem órbita vazia, nem lugar reservado, nem texto de falta. É tão iluminado quanto os outros. Vale para quem nunca teve pai presente, para quem perdeu o pai, para quem se afastou de um pai violento e para quem está sozinho no app.

## 3. Regras de produto

Valem em todos os níveis. As do Muitos Mundos continuam valendo; estas as aplicam ao céu.

1. **Ninguém manda no mundo do outro.** O Sol, a mãe, um Facilitador ou qualquer membro não ganha nenhuma permissão por estar no mesmo sistema ou grupo. Entrar num mundo continua dependendo das regras da casa e da Lei comum. "Minha família" pode virar uma opção na lista fechada de "quem pode entrar", escolhida por cada dono.
2. **Cada um declara só o próprio papel.** Ninguém declara outra pessoa como pai, mãe ou filho. Entrar numa família é aceitar um convite de uso único, vendo antes quem já está nela. Sair é um toque, sem explicação e sem aviso a ninguém.
3. **A família não tem dono.** Quem a cria não ganha poder sobre ela. Ninguém expulsa ninguém; o bloqueio resolve: quem bloqueia some do céu do bloqueado e o bloqueado some do seu, com a mesma aparência de "não ligado" (regra do ADR: ninguém descobre que foi bloqueado).
4. **Sem números.** Nenhum dígito na cena nem nos rótulos: pessoas, visitas, presentes, ligações, membros de grupo, tamanho de galáxia. O desenho também não conta: grupos alheios aparecem com um número fixo e decorativo de luzes, igual para todos, nunca o tamanho real. A tradição evita contar pessoas diretamente (Ex 30:12; Yoma 22b **[V]** `jewish`), e a promessa de Gn 15:5 é justamente não poder contar.
5. **Sem ranking, nem disfarçado.** Todos os planetas têm o mesmo tamanho; só o Sol é maior, sempre do mesmo tamanho. A distância da órbita e a ordem vêm de um hash estável dos identificadores: nunca de intimidade, frequência de contato, data de entrada ou atividade.
6. **Sem presença.** Nada acende, pisca, aproxima ou muda de cor porque alguém abriu o app. Sem "está online", sem "visto por último", sem "entrou agora" (ADR, pendência "Presença ao vivo"; risco de vigilância por parceiro ou ex-parceiro).
7. **Só o que é seu.** Você vê a sua família (todos ali aceitaram se ver), as suas ligações e os grupos de que faz parte. Nunca as ligações de outra pessoa, nem a família de quem você visita. O céu não revela quem conhece quem.
8. **A Lua é privada.** O conteúdo da sua Lua fica no aparelho e só você o abre (I11). Visitantes veem uma Lua igual à de todo mundo. Nada de emoção, check-in, escala ou fé chega ao servidor (I7, I11, I12).
9. **A Fonte nunca é representada.** Sem pessoa, rosto, olho, mão, trono, pomba, nome divino, disco ou objeto. Não se clica, não se visita, não reage ao que a pessoa faz. Luz constante, igual para todos (Dt 4:15-19; §11 item 26; Tg 1:17). Não muda com progresso, fé ou ausência (I7, I44, I46).
10. **Nada de céu adivinho.** Sem signos, mapa astral, nomes de planetas do Sistema Solar, posições que "dizem" algo da pessoa ou do futuro, e sem data de nascimento (I45). Dt 18:10-12 condena a adivinhação, e Is 47:13 zomba dos que leem o destino nos astros.
11. **Sefirot longe do céu.** Nenhum objeto do céu é ligado às Sefirot que já estão na Árvore e no Mapa (F-03a, I6). Sem dez esferas em pilares, sem Sol como Tiferet, sem Lua como Malchut ou Shechiná.
12. **Menores nunca.** Nenhuma pessoa menor de 18 aparece em família, ligação, grupo ou Escada, nem como nome ou planeta decorativo posto pelo pai ou pela mãe (I17, I35, FJ-01 não assinada, LGPD art. 14). O tipo de dados não tem campo de idade (regra já vigente em `@evolum/worlds`).
13. **Modo calmo e movimento reduzido.** Zero `requestAnimationFrame`: nada orbita, nada cintila; cada toque de zoom troca de nível de uma vez e desenha um quadro parado (I28; padrão da rua). O botão de ajuda nunca espera a troca (I10).
14. **Ajuda sempre visível.** "Preciso de ajuda agora" no cabeçalho, acima da cena, em todos os níveis, também em visita e no nível Povos.
15. **Permissões vêm do serviço.** A tela não decide quem aparece nem o que se pode pedir: desenha a visão que o serviço manda (pedido 19, "A regra de permissão vem do serviço").
16. **Fé fora do jogo.** O céu não tem Guardião, Tesouro, Descoberta, selo nem progresso. Um texto curto "De onde vem esta imagem", com as passagens desta proposta, fica na Camada de fé, sempre visível, nunca condição de nada (I7, I44).

## 4. Dados necessários

### 4.1 O que o serviço de mundos precisa guardar

| Coisa | Quem declara | Com o consentimento de quem | Observação |
|---|---|---|---|
| **Família** | Qualquer adulto a cria | Cada membro aceita entrar, por convite de uso único (mesmo mecanismo de `world_invitation`) | Sem dono, sem nome obrigatório. Uma pessoa pode estar em até duas famílias: a de origem e a que formou (Gn 2:24) **[F]** |
| **Papel na família** | A própria pessoa, numa lista fechada: pai, mãe, filho ou filha, avô ou avó, irmão ou irmã, outro da casa | Só dela | O Sol existe quando um membro se declara pai e aceita ser mostrado como Sol. Quem entra depois vê isso antes de aceitar |
| **Ligação** | Nasce de um convite aceito ou de um pedido de visita aprovado no Muitos Mundos | Dos dois | Só os dois a veem. Sem data visível, sem contagem |
| **Grupo** | É uma **Turma** (código de 6 caracteres do Facilitador, já na especificação) | De cada pessoa, ao entrar; e "mostrar minha família no grupo", desligado por padrão | Sem campo de tipo ("igreja", denominação). Só membros veem o nome |
| **Aliança entre grupos** | Os dois Facilitadores | Dos dois | Fase C4, se houver necessidade real |
| **Galáxia** | Ninguém, por enquanto | — | Decorativa. Se um dia for dado, só "rede de Turmas", nunca etnia, nação ou fé **[F]** |
| **Escada** | Ninguém a declara: é como se desenha uma ligação entre duas pessoas sem grupo em comum | Já consentida na ligação | Não é tabela nova. Bloqueio a apaga dos dois lados |

**Dado sensível.** Pertencer a um grupo de igreja revela convicção religiosa (LGPD art. 5º, II, e art. 11). A família revela vida privada. Por isso: consentimento específico ao entrar, nada disso em log, analytics ou Sentry, apagar a Conta apaga tudo, e parecer jurídico e do conselheiro b antes de qualquer pessoa real **[V]** jurídico, b.

### 4.2 Esboço de tipos (domínio puro, `@evolum/worlds/domain`)

```ts
// Nomes em inglês, texto em português (docs/adr/idioma-do-codigo.md). Sem campo de idade, de presença nem de contagem.

type PersonId = string;
type WorldId = string;
type FamilyId = string;
type GroupId = string;

/** Each person declares only their own role, from a closed list. */
type FamilyRole = "father" | "mother" | "child" | "grandparent" | "sibling" | "household";

interface Family {
  readonly id: FamilyId;
  // No owner: whoever created it has no power over it.
}

interface FamilyMembership {
  readonly familyId: FamilyId;
  readonly personId: PersonId;
  readonly role: FamilyRole;
  /** Only meaningful with role "father": he accepted to be shown as the sun. */
  readonly shownAsSun: boolean;
  readonly acceptedAt: Date;        // joining is consent; there is no "pending member" visible to others
  readonly leftAt: Date | null;     // leaving is silent
}

interface Connection {
  readonly a: PersonId;
  readonly b: PersonId;
  readonly origin: "invitation" | "approved_request";
  readonly endedAt: Date | null;    // either side may end it, silently
}

/** A group is a cohort (Turma). No kind, no denomination. */
interface GroupMembership {
  readonly groupId: GroupId;
  readonly personId: PersonId;
  readonly showFamilyInGroup: boolean; // off by default
}

/** What the service sends to one viewer. The screen draws it and decides nothing. */
interface CosmosView {
  readonly me: { readonly personId: PersonId; readonly worldId: WorldId };
  readonly family: {
    readonly sun: VisiblePerson | null;          // null: the light comes from the Fonte
    readonly members: readonly VisiblePerson[];  // stable hash order, never by closeness
  } | null;
  readonly connections: readonly VisiblePerson[];
  readonly groups: readonly {
    readonly id: GroupId;
    readonly mine: true;                         // other people's groups are not data, only decoration
    readonly label: string;                      // shown only to members
    readonly families: readonly { readonly id: FamilyId }[]; // only families that chose to show
  }[];
  readonly ladders: readonly { readonly to: VisiblePerson }[]; // connections with no shared group
}

interface VisiblePerson {
  readonly personId: PersonId;
  readonly displayName: string;  // as the person chose to show
  readonly color: string;
  readonly worldId: WorldId;
  /** Decided by the service under house rules, Common Law and blocks. */
  readonly entry: "visit" | "ask" | "closed";
}

/** Pure projection, tested like projectMap: same facts, same view; blocks remove both sides. */
declare function projectCosmos(viewer: PersonId, facts: CosmosFacts): CosmosView;
```

**Ausências de propósito:** `lastSeen`, `online`, `count`, `since` visível, `age`, `birthDate`, `denomination`, `ethnicity`, `orbitByCloseness`. Um teste de arquitetura pode recusar esses nomes no pacote, como a Regra de nomes de I33.

**Convergência com o protótipo** (`cosmos.ts`):

1. `Group.planets` hoje é um número fixo de exemplo. Deve continuar fixo e decorativo; nunca vir de dado real (regra 4).
2. `FamilySystem.patriarch` precisa vir de `shownAsSun` aceito pelo próprio pai, nunca declarado por outro.
3. No modo de exemplo, a Escada aponta para uma pessoa **ainda não ligada**. Com dados reais, a Escada só existe sobre uma ligação já aceita pelos dois.
4. As ligações hoje vêm de pedidos de visita aprovados. Serve para o protótipo; o modelo final usa `Connection`, que nasce do mesmo fato.
5. `lunarPhase` pelo calendário real está certo e deve ficar assim (regra 8 e seção 2.2).
6. Os rótulos dos níveis devem trocar "Sistema" por "Família" e ganhar "Grupos" quando houver Turmas.

## 5. Interação

O zoom é o mesmo de hoje: botões + e −, roda do mouse, gesto de pinça no touchpad e no celular, teclas. Arrastar gira a vista. Cada nível tem a sua palavra junto aos botões de zoom.

| Nível | Tocar ou clicar em… | Faz |
|---|---|---|
| **Rua** | Lugar, Região, Casa | Como hoje ("Entrar" abre a Região; Casa abre a Árvore) |
| **Planeta** | O próprio planeta | Aproxima até a Rua |
| | **A própria Lua** | Abre "Minha Lua", um painel calmo com três portas: **O que aprendi** (Caderno de descobertas), **Missões** (as que fiz fora da tela) e **A Palavra** (Camada de fé). Sem número, sem barra, sem "faltam" |
| **Família** | Um planeta (inclusive o Sol) | Cartão com o nome que a pessoa escolheu mostrar e um botão conforme `entry`: "Visitar", "Pedir para visitar" ou "Este mundo está fechado." O Sol abre o mesmo cartão: nada a mais |
| | O centro sem Sol | Nada. Não há lugar vazio para clicar |
| | "Sair desta família" (no menu da família) | Sai na hora, sem aviso a ninguém |
| **Grupos** | A sua Turma | O nome dela e as famílias que escolheram aparecer |
| | Outro grupo | Nada; é luz ao longe |
| **Povos** | — | Só contemplar. Nada é clicável |
| **Escada** | O arco | O mesmo cartão da pessoa do outro lado |
| **Qualquer nível** | "De onde vem esta imagem?" (texto pequeno junto à palavra do nível) | Abre a leitura curta na Camada de fé |

A Fonte não tem clique em nível nenhum. Bloquear e denunciar ficam no cartão da pessoa, como no Muitos Mundos; a denúncia vai à equipe, nunca a outro membro da família ou do grupo.

## 6. Arte

Segue o [ADR Arte e movimento](../../docs/adr/arte-e-movimento.md): paleta "Seiva e Luz" (noite `#1a1a3d`, seiva `#0b7a6e`, luz `#ffcc4d`, você `#3b5bdb`), luz do alto à direita, um laço só, three.js só por `gl.ts`, cena montada depois da primeira pintura, shaders assíncronos.

| Nível | Como parece |
|---|---|
| **A Fonte** | Um brilho quente e difuso no alto e atrás de tudo, da cor da luz `#ffcc4d` muito clara, sem borda nem centro visível. Não é um astro. Todos os outros objetos têm o lado iluminado voltado para ela |
| **Planeta** | O de hoje |
| **Lua** | Pequena, cinza-pérola, com a fase do calendário. O lado claro sempre voltado para a luz. Sem rosto |
| **Sol** | Maior que os planetas, luz amarela branda, sem raios agressivos e sem rosto. Um fio de luz desce da Fonte até ele: ele recebe para dar |
| **Planetas da família** | Mesmo tamanho, a cor de cada pessoa, órbitas desenhadas como fios finos, sem setas nem linhas entre pessoas |
| **Família sem Sol** | Os planetas em roda, banhados direto pela luz da Fonte. Mesma claridade de um sistema com Sol |
| **Grupos** | Sistemas pequenos em volta de um centro de luz vazio, como as tribos em volta da Tenda. Sem tenda desenhada, sem símbolo religioso, sem estandarte |
| **Povos** | Galáxias em espiral suave sobre a noite. Brilho parado com Modo calmo |
| **Escada** | Um arco de luz fino que sobe em direção à Fonte e desce até o outro mundo. Sem degraus figurativos, sem anjos (§11 item 26), sem pessoas subindo |

**Proibido na arte:** rosto em astro; olho, mão ou trono na luz; símbolos de signos; Estrela de Davi, menorá ou cruz como decoração (t, d2); dez esferas em pilares (I6); hebraico como enfeite; qualquer luz que acenda por presença ou progresso.

**Desempenho.** Cada nível novo entra no orçamento da cena 3D já medido para a rua; objetos simples (esferas de poucos polígonos, sprites para galáxias), sem textura nova pesada. Medir em três Androids de entrada antes de C2 **[V]** medida.

## 7. Fases

| Fase | Entrega | Pronto quando |
|---|---|---|
| **C0. Protótipo no motor** (em curso) | Níveis no `gl.ts` com dados de exemplo marcados "(exemplo)" e ligações do serviço local | Zoom contínuo da Rua aos Povos; com Modo calmo, cada toque troca de nível de uma vez e não há `requestAnimationFrame`; "Preciso de ajuda agora" responde durante a troca; nenhum dígito na cena (teste E2E); a Fonte não é objeto clicável; a Lua segue o calendário; o protótipo só aparece com `NEXT_PUBLIC_WORLDS=on` em desenvolvimento |
| **C1. Regras puras** | `family.ts`, `connection.ts` e `projectCosmos` em `@evolum/worlds/domain`, com testes | Teste de propriedade: mesmos fatos, mesma visão; bloqueio some dos dois lados com a mesma aparência de "não ligado"; sair não gera evento para outros; ninguém declara papel de outro; o Sol não tem nenhuma operação a mais que um membro; nenhum campo proibido (seção 4.2) |
| **C2. Serviço local** | `GET /cosmos` no `scripts/worlds-service`, com famílias e Turmas fictícias | Duas abas, duas pessoas da mesma família, veem a mesma família e não veem as ligações uma da outra; a tela não recalcula permissão |
| **C3. Leitura na Camada de fé** | Texto "De onde vem esta imagem" | Escrito pelo editor, assinado pelo Revisor evangélico e, nas partes de Talmud e Rashi, pelo Revisor judeu (I14, Veto `jewish`) |
| **C4. Turmas como grupos e alianças** | Grupos reais | E7 e E8 retomadas (pausadas até P9); quem lê denúncias definido (pendência do ADR); parecer jurídico sobre dado sensível; avaliação do conselheiro r |
| **C5. Galáxias como dado** | Só se houver necessidade real | Decisão escrita do fundador |

Família e ligações entre pessoas reais seguem a mesma trava do ADR: **nada vai ao ar antes de alguém ler as denúncias**. C0 a C3 podem avançar com dados sintéticos. Tudo isso fica atrás do piloto: o gatilho D-5 (06/03/2027) vale também aqui.

## 8. Riscos

1. **Ler o céu como horóscopo.** No Brasil, sol, lua e planetas por pessoa lembram mapa astral. Mitigação: regra 10, tirar "intuição" e "mundo emocional" da Lua, texto da Camada de fé que diz de onde vem a imagem. **[V]** teste com o público (avaliadores).
2. **Culto ao patriarca.** Um pai que se vê como "sol" pode cobrar reverência. Mitigação: a Fonte visivelmente acima; o fio de luz que desce até o Sol; zero permissão; Mc 10:42-45 no texto da Camada de fé.
3. **Controle e violência doméstica.** Um pai ou marido abusivo pode usar a família para vigiar. Mitigação: regras 1, 2, 3, 6 e 7; sair e bloquear sem rastro; a família não mostra nada além do nome e da cor. **[V]** r.
4. **Vergonha de quem não tem família.** Muita gente que o Evolum atende está só, longe da família ou saiu da prisão. Mitigação: sem órbita vazia, sem lugar de pai, sistema sem Sol com a mesma luz; Sl 68:6. **[V]** h, r.
5. **Dado religioso no servidor.** Mitigação: grupos são Turmas, sem tipo; consentimento específico; nada em log. **[V]** jurídico, b.
6. **Revelar a rede de contatos.** Mitigação: regra 7, visão só do que é seu.
7. **Confusão com as Sefirot** já explícitas na Árvore e no Mapa (F-03a). Mitigação: regra 11. **[V]** d1, Revisor judeu.
8. **Peso em aparelho fraco.** Mitigação: objetos simples, medição em C0. **[V]** medida.
9. **Desvio de foco.** O piloto ainda não aconteceu. Mitigação: C0 a C3 são leves; C4 depende de P9.

## 9. Pareceres do conselho

Os conselheiros são simulados. Não substituem os Revisores reais (evangélico e judeu, com Veto `jewish` sobre conteúdo judaico).

### 9.1 Teólogo e pastor cristão (d2)

**Veredito.** Aprovo com quatro correções. A imagem é bíblica e pode ensinar muito, desde que a luz tenha dono e não seja o pai.

**Leitura no contexto.**

- **Gn 37:9-10.** O sonho é sobre José, não sobre a hierarquia da casa: o sol e a lua se inclinam diante do filho, e o pai repreende. Usar o sonho para "sol = pai" é legítimo, porque é o próprio Jacó quem faz a identificação; usar o sonho para provar a autoridade do pai é ler contra o texto. Corrigi a proposta para dizer isso. E as onze estrelas são **os irmãos** de José, não "os filhos" em geral.
- **Js 24:15 e Jó 1:5** sustentam o pai que responde pela casa diante de Deus. "Sacerdote do lar" é expressão evangélica popular; a tradição católica fala de "igreja doméstica". O app não toma partido: a proposta usa "cabeça que serve" (Ef 5:23-25; Mc 10:42-45). **Ef 5:23 nunca sem 5:25.**
- **Tg 1:17** está bem usado e é mais rico do que parece: "sombra de variação" é linguagem de astros. A Fonte não tem fases; a Lua tem. Isso deve aparecer no texto da Camada de fé.
- **Sl 84:11** na Almeida é 84:12 no hebraico; a proposta marca as duas.
- ***Mysterium lunae*** é tradição patrística real (Ambrósio e outros; Hugo Rahner reuniu os textos). Confirmar o lugar exato em Ambrósio antes de citar.
- **Gn 28:12 e Jo 1:51.** Para o cristão, a escada é Cristo. Chamar de "Escada de Jacó" um recurso de ligar pessoas pode soar como banalizar uma imagem cristológica. Aceito o nome com duas condições: o desenho sobe até a luz (a ligação passa por cima, não é atalho por baixo), e a leitura cristã aparece na Camada de fé ao lado da judaica, nunca como "o verdadeiro sentido".

**Riscos.** Idolatria do pai (Dt 4:19 proíbe inclinar-se diante do sol, da lua e das estrelas; uma tela onde todos giram em volta de um homem precisa da Fonte acima dele). Prosperidade e mérito: o Sol não pode ser "conquistado". Ferida de quem teve pai ausente ou violento: Sl 27:10 ("se meu pai e minha mãe me abandonarem, o Senhor me acolherá", adaptado) deve entrar no texto da Camada de fé junto com Sl 68:5-6.

**Correções concretas.**

1. A Fonte nunca desenhada como pessoa, pomba, olho, mão ou nome; nem como Cristo (§11 item 26). Luz sem forma, como em Dt 4:15 ("não vistes forma alguma", adaptado).
2. Trocar "sacerdote do lar" por "cabeça que serve" em todo texto de tela.
3. A Lua com 2Co 3:18 e Rm 12:2, não com "intuição" e "mundo emocional".
4. Sem anjos na Escada.
5. Revisor evangélico assina o texto da Camada de fé (C3).

**[F] para o fundador.** A mãe como planeta (B) ou como Lua (A). Minha recomendação é B, pelas razões de Gn 1:27, Gn 2:24 e 1Pe 3:7: não é pauta moderna, é a dignidade que a própria Escritura dá a quem é "coerdeiro da graça".

### 9.2 Estudioso judeu da Cabala (d1)

**Veredito.** Pode seguir, desde que o céu do Evolum fique na Escritura e no Talmud, e não importe o Zohar. Falo como voz simulada, não em nome do judaísmo.

**Premissa questionada.** Sol como homem e Lua como mulher que recebe a luz não é só uma leitura do sonho de José. **[Fonte]** É também um dos eixos do simbolismo do Zohar: o sol corresponde a Tiferet, a lua a Malchut, também chamada Shechiná, e a "lua diminuída" é o exílio da Shechiná. **[Interpretação]** Quem conhece a Cabala vai reconhecer o par Sol e Lua da leitura A como estrutura sefirótica. Como as Sefirot já estão explícitas na Árvore e no Mapa (F-03a), o risco de uma leitura cruzada é real.

**Termo a termo.**

- **Chullin 60b, a lua diminuída.** **[Fonte]** É agadá talmúdica, não Cabala: a lua reclama que dois reis não podem usar a mesma coroa, Deus manda que ela diminua e depois a consola, dizendo que os justos serão chamados pelo nome dela ("Jacó, o pequeno", "Davi, o pequeno"). **[Interpretação]** Serve bem para a Lua de cada pessoa: a humildade de receber, e a promessa de Is 30:26 de que a luz da lua será como a do sol. **Nunca aplicar à mãe.** Lido sobre a mulher, o texto vira "ela quis a coroa e foi castigada": é uma leitura errada da agadá e ofende.
- **Sl 84:11, "sol e escudo".** Bíblico, comum às duas tradições. Bom.
- **"Pai das luzes".** Tiago, só cristão. Na Camada de fé, ponha ao lado Gn 1:3 e Is 60:19, que são comuns.
- **Escada de Jacó.** **[Fonte]** O midrash lê os anjos que sobem e descem como os anjos que acompanham Jacó dentro e fora da terra (Rashi sobre Gn 28:12) e, em outro lugar, como os impérios que sobem e caem (Vayikra Rabbah 29:2 **[V]**). Nada impede o uso, desde que não seja apresentado como prefiguração de Cristo.
- **"Intuição", "mundo emocional", "ciclos da vida".** **[Interpretação]** Isso é linguagem de astrologia e de espiritualidade popular, não da tradição. "Ein mazal le-Israel": Israel não está sob os astros (Shabbat 156a **[V]**).

**Legítimo × apropriação.** Legítimo: Gn 1, Gn 15, Gn 28, Gn 37, Nm 2, Salmos, e agadá talmúdica atribuída e revisada. Apropriação: Shechiná, Tiferet, Malchut, "tikun da lua", Kiddush Levaná (a bênção da lua nova) como enfeite, hebraico decorativo, Nome divino na luz.

**Correções concretas.**

1. Regra 11 da proposta (Sefirot longe do céu), com teste de arquitetura: nenhum nome sefirótico em `cosmos*` e nenhuma disposição de dez esferas em pilares.
2. Recomendo a leitura B para a mãe também por este motivo: ela desfaz o par sefirótico Sol e Lua.
3. Chullin 60b só no texto da Camada de fé, sobre a Lua de cada pessoa, com atribuição e assinatura `jewish`.
4. Nenhum termo hebraico na tela do céu.

**Revisor necessário.** Educador ou rabino real, com Veto, para todo trecho de Talmud, Rashi e midrash. Pergunta a fazer: "Usar a agadá de Chullin 60b sobre a humildade de cada pessoa, sem ligação com gênero, é aceitável para você?"

### 9.3 Sábio da Torá e do Talmud (t)

**Veredito.** A estrutura é mais judaica do que parece, e isso é uma qualidade: a casa do pai, a tribo e o povo em volta da Tenda são a ordem de Números. Mas cuidado com o que se conta e com quem fica no centro.

**Premissas questionadas.** Quem está no centro do acampamento? Nm 2:2: as tribos acampam "ao redor da tenda da congregação", cada uma "segundo a casa de seus pais". O centro é a Presença, não um líder. E a unidade de base é a *beit av*, a casa paterna: a família é o tijolo do povo, exatamente o que a proposta faz.

**O que a tradição diz.**

- **Bava Batra 75a [Fonte].** Os anciãos disseram: o rosto de Moisés era como o sol; o de Josué, como a lua. A lua é o discípulo que recebe e passa adiante. Já está no parecer hb1 com **[confirmar]**; mantenho a marca até o Revisor confirmar. Serve à Lua de cada pessoa: não há vergonha em ser segundo.
- **Rashi sobre Nm 11:17 [Fonte].** Moisés passa do seu espírito aos setenta anciãos como uma vela que acende outras e não diminui. É a melhor imagem para a regra do Muitos Mundos "presente é cópia", e para a luz que o Sol recebe e dá.
- **Kiddushin 29a [Fonte].** O pai deve ao filho ensinar Torá e um ofício. O patriarca da tradição é, antes de tudo, quem ensina. Isso dá ao Sol um conteúdo de serviço, não de mando.
- **Contar pessoas [Fonte].** Israel é contado pelo meio-siclo, não por cabeça (Ex 30:12); Yoma 22b traz a proibição de contar o povo diretamente; o censo de Davi (2Sm 24) traz a praga. A regra "sem números" da proposta tem raiz na Torá, não só em boas práticas de produto. Atenção: Nm 1 e 2 são um censo; usar Nm 2 sem os números do capítulo.
- **Gn 15:5 e Rashi [Fonte].** "Sai da tua astrologia": Abraão via nos astros que não teria filho, e Deus o põe acima deles. A galáxia do Evolum não prevê nada.
- **Gn 2:24 [Fonte].** O homem deixa pai e mãe e forma a sua casa. Uma pessoa vive duas casas na vida: a de origem e a que formou. O modelo precisa disso (decisão **[F]** da seção 4.1).
- **Gn 37:10 e Berakhot 55a [Fonte].** "Tua mãe já morreu": Rashi explica pela Bilá, que criou José, ou pela regra de que todo sonho tem algo vazio. O sonho não é lei de família.

**O que não apropriar.** Rosh Chodesh e Kiddush Levaná como mecânica ou enfeite da Lua; a Tenda, a menorá ou estandartes das tribos desenhados; "doze tribos" como nome de grupos de usuários (Israel não é metáfora de rede social); supersessionismo na Escada ("Jesus completou a escada").

**Correções concretas.**

1. Centro de grupo vazio: nenhuma pessoa no meio (a proposta já adota).
2. Sem números em nenhum nível, inclusive no desenho (já adotado).
3. Duas famílias por pessoa (origem e formada) no modelo de dados.
4. As duas leituras da Escada lado a lado, como a proposta 16 fez com a nova aliança.
5. Toda citação de Talmud, Rashi ou midrash só de texto-fonte verificado e com assinatura `jewish`; nada gerado.

**Pergunta ao fundador.** O texto "De onde vem esta imagem" serve para conhecer a leitura judaica ou só para enriquecer a cristã? A resposta muda o que entra.

### 9.4 Guru de coerência (m), breve

- **Duas luas.** O pedido usa "Lua" para a vida interior e, pelo sonho de José, para a mãe. Um símbolo, dois sentidos, numa tela sem legenda, confunde. A leitura B resolve.
- **Dois centros.** "O sistema" pode ser a família do pai ou "eu e as pessoas com quem falo". A proposta junta os dois sem trair nenhum: a família no centro, as ligações numa órbita de fora, e você só vê o que é seu.
- **A Lua e o Jardim.** A Lua não pode virar um segundo lugar de fé com estado. Ela é uma porta para o que já existe (Caderno, Missões, Camada de fé), sem estado próprio.
- **Estrelas.** No sonho, estrelas são irmãos; em Gn 15:5, descendentes. No Evolum, pessoas são planetas (cada uma é um mundo) e estrelas ficam só para os povos ao fundo. Coerente, desde que a Camada de fé explique.

### 9.5 Psicólogo clínico (r), breve

- **Pai violento.** A família não pode ser um canal de controle. Sair e bloquear sem rastro, sem aviso e sem "saiu da família". Nenhum sinal de presença.
- **Ausência.** Órbita vazia, "lugar do pai" ou texto como "convide seu pai" ferem quem perdeu o pai, foi abandonado ou fugiu dele. Proibido.
- **Pressão.** Recusar um convite de família não pode avisar o outro (regra já vigente para visitas).
- **Egressos e solitários.** O nível Família de quem está sozinho deve ser bonito por si: o próprio planeta, a Lua e a luz da Fonte. Sl 68:6 diz que Deus faz o solitário viver em família e solta os presos; isso pode entrar no texto da Camada de fé, nunca na tela como promessa.

## 10. Decisões abertas para o fundador

1. **[F] A mãe:** planeta ao lado do Sol, com a sua própria Lua (B, recomendada por d2, d1, m), ou Lua do sistema (A, literal do sonho de José)?
2. **[F] "Intuição" e "mundo emocional":** tirar do sentido da Lua e ficar com "reflete a luz recebida, ciclos e renovação" (recomendado por todos)?
3. **[F] Duas famílias por pessoa** (a de origem e a que formou, Gn 2:24): qual aparece como "minha família" no nível Família? Recomendação: a que a pessoa formou, se houver; a de origem ao lado, como sistema vizinho.
4. **[F] Quem pode ser o Sol:** só quem se declara pai? E o avô que criou os netos sem o pai? Recomendação: "pai" ou "quem fez as vezes de pai", sempre declarado pela própria pessoa e aceito por quem entra.
5. **[F] Grupos = Turmas** (recomendado), em vez de "igreja" ou "tribo" declaradas, por causa do dado sensível?
6. **[F] Galáxias:** só beleza por enquanto (recomendado) ou um dado real ("rede de Turmas") em fase futura?
7. **[F] Nome na tela:** "Escada" (recomendado, com a história na Camada de fé) ou "Escada de Jacó" escrito na cena?
8. **[F] Texto "De onde vem esta imagem":** escrever e para que leitor (pergunta de t, seção 9.3)?

## 11. Próximos passos

1. Fundador responde às decisões da seção 10.
2. O protótipo aplica a convergência da seção 4.2 e as regras de C0.
3. C1 (regras puras) em `@evolum/worlds`, com testes.
4. Emenda do [ADR Muitos Mundos](../../docs/adr/muitos-mundos.md) com família, ligação e céu, no mesmo PR que as regras puras.
5. Conselho: r (família e controle), h (quem está só), b e jurídico (dado sensível), c (a Lua e os cartões), avaliadores (horóscopo ou não?).
6. Editor escreve o texto da Camada de fé; Revisor evangélico e Revisor judeu assinam (C3).

## Decisões tomadas (24/12/2026)

O fundador delegou as decisões abertas ("as decisões pode fazer depois você me fala"). Foram tomadas seguindo as recomendações do conselho e valem até ele dizer outra coisa.

1. **A mãe é um planeta ao lado do Sol, com a própria Lua (opção B).** Cada pessoa tem a sua Lua, então usar a Lua também para a mãe seria incoerente.
2. **"Intuição" e "mundo emocional" saem do significado da Lua.** A Lua é a vida interior que reflete a luz recebida (2Co 3:18), sem leitura astrológica (I11).
3. **"Minha família" é a família que a pessoa formou, com a família de origem ao lado** (Gn 2:24). Quem ainda não formou família vê a de origem.
4. **Pode ser o Sol o pai, ou quem fez o papel de pai (avô, padrasto, tio),** sempre declarado por ele mesmo e aceito por cada membro. Ninguém é posto como Sol por outra pessoa.
5. **Os grupos são as Turmas que já existem,** sem campo de tipo ou denominação (LGPD, dado religioso sensível).
6. **As galáxias ficam só como decoração** até existir comunidade real. Nenhum tamanho vem de dados.
7. **O nome na tela é "Escada de Jacó".** A referência fica no texto de origem (item 8).
8. **Haverá um texto curto "De onde vem esta imagem"** na seção de fé, para o adulto curioso do público (não para teólogos), com as leituras cristã e judaica lado a lado. Ele é escrito na fase C2 e revisado pelos conselheiros d2, d1 e t antes de publicar.
