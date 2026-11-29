# Parecer (r): Psicólogo clínico

> **Papel:** psicólogo clínico (PhD), com prática em conflitos conjugais e familiares, psicologia forense e egressos do sistema prisional, infância e adolescência, TDAH, TOD, ansiedade, depressão, luto, dependência química, trauma e violência doméstica.
> **Fontes lidas:** `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e trechos de `TodaAConversa.txt`, buscados por emoção, medo, raiva, perdão, culpa, ansiedade, depressão, psicólogo, crianças, menores, família, dependência, compulsão, diário, mentor e ranking/streak. Linhas consultadas: ~680–760, 1100–1130, 1340–1400, 1795–1935, 2000–2030, 2200–2400, 2860–2880, 3175–3225, 4810–4835 e 5135–5210.
> **Aviso:** isto é orientação de desenho de produto e de conteúdo. Não é um protocolo clínico validado. Antes de publicar qualquer coisa, o conteúdo emocional e os fluxos de segurança precisam ser revisados por psicólogo com CRP ativo, de preferência com experiência em saúde pública e crise, e por advogado com experiência em LGPD e direito da criança. As normas citadas estão marcadas onde convém conferir o texto vigente.

---

## 0. Conclusão em uma página

1. **Hoje o projeto não tem nenhum protocolo de segurança psicológica.** Os documentos falam de medo, raiva, perdão, culpa, diário, "mentor IA" e pessoas sem recursos, mas não dizem nada sobre risco de suicídio, violência doméstica, abuso infantil ou uso de substâncias. Isso precisa entrar no MVP como **critério de aceite**. Deixar para "fase posterior" não é aceitável. Um app que convida pessoas em sofrimento a refletir sobre a dor vai receber pessoas em crise já na primeira semana.
2. **O Evolum pode fazer psicoeducação, treino de habilidades e encaminhamento. Não pode fazer terapia.** A fronteira prática é esta: o app ensina conceitos gerais e propõe exercícios gerais. Ele não interpreta a história de uma pessoa, não avalia risco individual de forma clínica e não "acompanha" ninguém. O texto de marketing tem de dizer isso.
3. **O tema do perdão é o de maior risco ético no currículo.** No Brasil, o discurso religioso do perdão é usado com frequência para manter mulheres, crianças e idosos em convivência com quem os agride. Perdoar não é reconciliar, não é retirar denúncia e não é voltar a conviver. Isso precisa aparecer **antes** de qualquer exercício de perdão. Recomendo tirar perdão da trilha do MVP e lançá-lo depois, com revisão clínica e teológica conjunta.
4. **A gamificação aplicada às emoções é perigosa.** Não pode haver XP, Seeds, "domínio" ou nota para conteúdo emocional, para o que a pessoa relata ou para "check-in" de humor. Também não pode haver streak que gere culpa. Pessoas com TDAH, compulsão ou depressão são exatamente o público mais vulnerável a esses mecanismos.
5. **A linguagem fundadora tem premissas que a psicologia contradiz:** "não lembrar do passado", "não ter medo", "Domine seus medos", "combater o medo/ódio". Suprimir pensamentos e emoções tende a mantê-los. A trilha deve ensinar a reconhecer, nomear, aceitar e agir conforme valores, e não a eliminar emoções.
6. **Família e menores:** em celular compartilhado, o diário emocional vira risco de segurança, porque o agressor lê. Menores só devem entrar depois de um projeto próprio (ECA, LGPD art. 14, ECA Digital) e com conteúdo escrito por especialistas em infância.
7. **Trilha do MVP:** sete dias de psicoeducação baseada em TCC, ACT e regulação emocional, sem texto livre armazenado no servidor, com rodapé fixo de ajuda e uma camada espiritual opcional e separada (proposta na seção 7).

---

## 1. O que um app pode e não pode fazer pela saúde emocional

### O que a evidência sustenta (com cautela)

- **Psicoeducação** (explicar o que são ansiedade, raiva, luto e o ciclo pensamento–emoção–comportamento) reduz o estigma, aumenta a procura por ajuda e dá vocabulário. É barata e segura quando o conteúdo é bem escrito.
- **Autoajuda estruturada baseada em TCC** tem evidência para sintomas **leves a moderados** de ansiedade e depressão em adultos. A evidência é mais forte quando há algum suporte humano ("autoajuda guiada") do que no uso totalmente autônomo. O Evolum, no MVP, é autônomo, então não deve prometer efeito terapêutico.
- **Treino de habilidades** (nomear emoções, respiração lenta, pausa antes de reagir, resolução de problemas, ativação comportamental com pequenas ações, comunicação assertiva) é ensinável em microlições e combina com o formato "conhecer, compreender, exercitar, aplicar".
- **Adesão é o calcanhar de Aquiles** de todos os apps de saúde mental: a maioria dos usuários abandona cedo. Não cito números porque variam muito entre estudos. Isso explica por que a tentação de usar gamificação agressiva é grande, e por que ela precisa ser contida (seção 4).

### O que um app não pode fazer, e o Evolum não deve tentar

- **Diagnosticar.** Nada de "você tem ansiedade/TDAH/depressão". O "diagnóstico não clínico" previsto no onboarding não pode ter perguntas de sintoma que pareçam rastreio clínico.
- **Tratar trauma, luto complicado, transtornos graves, dependência química ou violência.** Esses casos exigem vínculo humano, avaliação de risco e manejo individual.
- **Avaliar risco de suicídio de forma confiável.** Nenhuma regra por palavra-chave faz isso. O app pode **oferecer caminhos de ajuda**, mas não pode garantir que detectou ou "cuidou" de alguém.
- **Responder 24 horas por dia.** Sem equipe humana de plantão, o app não pode dar a entender que alguém está lendo. Frases como "estamos com você" ou "conte para nós" criam uma expectativa falsa e perigosa.
- **Substituir o vínculo.** A conversa de origem acertou ao dizer que, "se os pensamentos sobre o passado [...] continuarem interferindo significativamente, o acompanhamento de um psicólogo poderá complementar". Essa frase precisa virar regra do produto, e não ficar como exceção.

### Fronteira legal e profissional

Serviço psicológico (avaliação, orientação individual, psicoterapia), inclusive online, é ato de profissional com CRP, regulado pelo Conselho Federal de Psicologia. A resolução de serviços online que conheço é a Resolução CFP nº 11/2018; **conferir se há versão posterior**. Portanto:
- O Evolum não pode se apresentar como "terapia", "tratamento", "cura emocional" ou "psicólogo de bolso".
- O "Mentor IA" futuro não pode fazer aconselhamento individualizado sobre sofrimento psíquico (ver seção 2.5).
- Se um dia o Evolum oferecer psicólogos voluntários, isso será um serviço clínico com responsabilidade técnica, prontuário e sigilo. É outro produto.

---

## 2. Protocolos de segurança (obrigatórios no MVP)

### 2.1 Princípio de desenho

**Se perguntar, tem de saber responder.** Se o app não tem como responder a uma revelação de risco, não deve fazer perguntas que a provoquem. Isso derruba, no MVP: diário livre salvo no servidor, perguntas abertas como "o que mais te machuca?" e escalas clínicas com item de suicídio (por exemplo, o item 9 do PHQ-9).

### 2.2 Camadas de proteção

| Camada | O que é | MVP? |
|---|---|---|
| 1. Botão permanente "Preciso de ajuda agora" | Sempre visível em toda a trilha de emoções e no menu. Leva a uma tela estática (funciona offline) com os contatos abaixo. | **Sim** |
| 2. Rodapé de ajuda em cada lição emocional | "Se isso estiver pesado demais, você não precisa passar por isso sozinho(a)", seguido dos contatos. | **Sim** |
| 3. Avisos de conteúdo antes de lições sensíveis | Luto, culpa, raiva, perdão: aviso curto, opção de pular sem penalidade. | **Sim** |
| 4. Check-in de bem-estar opcional, por botões | "Como você está hoje?" com opções fixas. Se a pessoa escolher "Estou pensando em me machucar / não quero mais viver", vai direto para a tela de crise. Nada disso dá Seeds, e não é obrigatório armazenar a resposta. | Recomendado |
| 5. Detecção em texto livre | Só existe se houver texto livre e IA. Não usar no MVP. | Não |
| 6. Revisão humana de casos | Exige equipe, protocolo e responsabilidade técnica. | Não; e por isso nada de prometer acompanhamento |

### 2.3 Recursos de encaminhamento (Brasil)

Revalidar a disponibilidade e os horários antes de publicar. Os serviços abaixo existem e são gratuitos, mas detalhes operacionais mudam.

| Situação | Para onde encaminhar |
|---|---|
| Risco imediato de vida (tentativa em curso, ferimento, intoxicação) | **SAMU 192**; **Polícia 190** se houver violência em curso; pronto-socorro/UPA |
| Pensamentos suicidas, desespero, crise emocional | **CVV 188** (ligação gratuita; também há chat e e-mail em cvv.org.br) |
| Sofrimento psíquico persistente, transtorno mental, crise sem risco imediato | **UBS** (porta de entrada do SUS) e **CAPS**; **CAPS AD** para álcool e outras drogas; **CAPSi** para crianças e adolescentes |
| Violência contra a mulher | **Ligue 180** (Central de Atendimento à Mulher); **190** em emergência; Delegacia da Mulher; CREAS |
| Violência contra criança, adolescente, idoso, pessoa com deficiência, ou violações de direitos humanos | **Disque 100**; **Conselho Tutelar** (criança/adolescente) |
| Vulnerabilidade social (fome, moradia, benefícios) | **CRAS / CREAS** |

Regras de redação para a tela de crise:
- Frases curtas, legíveis por quem lê mal, em tamanho grande e com botão de ligar direto (`tel:188`).
- Validar sem dramatizar: "O que você está sentindo é real e merece cuidado. Falar com alguém agora pode ajudar."
- Não descrever métodos, não romantizar, não dizer "pense na sua família". Culpa aumenta a vergonha em quem já se sente um peso. Seguir as recomendações da OMS para comunicação responsável sobre suicídio.
- Não dizer "estamos acompanhando você".
- Incluir uma linha de **plano de segurança simples** (adaptado do modelo de Stanley e Brown): "Quem é uma pessoa para quem posso ligar? Que lugar seguro posso ir agora? Afaste do alcance aquilo que poderia usar para se machucar." Essa linha **não é salva** no servidor.

### 2.4 Violência doméstica: requisitos específicos

O público-alvo (pessoas pobres, celular compartilhado, família) torna isto crítico:
- **Saída rápida:** botão "Sair agora" nas telas de violência e de crise, que leva a uma tela neutra (por exemplo, uma lição de matemática).
- **Discrição:** notificações push **nunca** mencionam emoção, violência, perdão ou crise. "Sua lição de hoje está pronta" e nada mais.
- **Nada de conteúdo sensível em cache compartilhado nem em histórico visível** (o prompt mestre já proíbe cache de dados privados; estender isso a "dados sensíveis visíveis na tela").
- **Bloqueio por PIN opcional** para a área pessoal.
- **Não sugerir "conversar com o parceiro"** como exercício de comunicação sem antes perguntar se a pessoa se sente segura. Técnicas de comunicação assertiva aplicadas a um agressor podem aumentar o risco.
- **Plano de segurança para violência** é diferente do plano para suicídio: rede de apoio, documentos e um local seguro. Encaminhar ao 180 e ao CREAS; o app não deve montar esse plano sozinho.

### 2.5 Mentor IA (fase futura): linhas vermelhas

- Não conduz conversa "terapêutica" livre sobre sofrimento.
- Diante de sinais de risco, interrompe o fluxo educacional e mostra a tela de crise. Não "conversa" sobre o risco.
- Não interpreta sofrimento como falta de fé, castigo, possessão, fraqueza ou "mente não renovada".
- Não dá conselhos sobre medicação, diagnóstico ou se a pessoa deve ficar ou sair de um relacionamento.
- Os registros de conversas emocionais são dados sensíveis (LGPD, art. 11). Precisam de retenção mínima e de opção de não guardar.
- Exige avaliação com casos de teste (red teaming) escritos por clínicos antes de ir ao ar.

---

## 3. Como trabalhar emoções sem fazer terapia por app

### 3.1 Regras editoriais

1. **Geral, nunca individual.** "Muitas pessoas sentem raiva quando..." em vez de "Você sente raiva porque...".
2. **Habilidade, não história.** Exercícios treinam uma habilidade (nomear, pausar, reavaliar, agir) com exemplos fictícios ou situações cotidianas de baixa carga (fila, trânsito, vizinho barulhento). **Não pedir que a pessoa revisite o trauma**, escreva a cena de abuso ou "confronte" alguém.
3. **Quiz avalia conhecimento, nunca sentimento.** Pode-se perguntar "qual destas é uma distorção de pensamento?". Não se pode perguntar "qual é a resposta certa para o que você deveria sentir?". Emoção não tem gabarito.
4. **Separar camadas e rotular cada uma:** "O que a psicologia diz" (com nível de evidência), "Uma reflexão da tradição bíblica/judaica" (opcional, desligável) e "Para praticar".
5. **Toda lição emocional termina com rodapé de ajuda.**
6. **Revisão por psicólogo (CRP) obrigatória** no fluxo editorial (`draft → review → published`) para conteúdos da escola de emoções. O fluxo do Knowledge Engine já permite isso; falta definir o papel "revisor clínico" no RBAC.

### 3.2 Emoção por emoção: o que ensinar e o que evitar

**Medo e ansiedade**
- Ensinar: o medo é um alarme útil que às vezes dispara demais. A evitação alivia agora e aumenta o medo depois. Pequenos passos graduais de aproximação funcionam melhor que "coragem" abstrata. Respiração lenta e aterramento ajudam a baixar a ativação.
- Evitar: "Domine seus medos" e "não ter medo" (meta impossível, que gera fracasso). Não propor exposição a traumas ou fobias graves sem profissional. Não tratar ataque de pânico como falta de fé (2 Timóteo 1:7 é frequentemente usado assim).
- Encaminhar quando: o medo impede trabalhar, sair de casa ou dormir por semanas; há ataques de pânico recorrentes.

**Raiva**
- Ensinar: a raiva sinaliza limite violado ou injustiça e não é pecado nem defeito. Diferença entre sentir e agir. Pausa ("sair por 20 minutos e voltar"). Assertividade versus agressão versus passividade.
- Evitar: "descarregar a raiva" batendo em almofada ou gritando (catarse tende a manter a agressividade, não a reduzir). Não posicionar a trilha como tratamento para quem agride. Programas para autores de violência são grupos reflexivos com profissionais; a Lei Maria da Penha prevê o comparecimento do agressor a programas de recuperação e acompanhamento psicossocial (conferir redação vigente do art. 22).
- Encaminhar quando: há agressão física, ameaças, destruição de objetos ou medo da própria reação.

**Culpa e vergonha**
- Ensinar: a culpa ("fiz algo errado") pode ser útil, porque leva à reparação. A vergonha ("sou errado") tende a paralisar e isolar. Reparar não é se punir. Autocompaixão não é autoindulgência.
- Evitar: misturar culpa psicológica com pecado sem rótulo. Para quem tem escrupulosidade (TOC de tema religioso), conteúdo sobre pecado e culpa pode piorar o quadro. Não usar culpa como motivador do produto ("você abandonou sua árvore"), o que a constituição já proíbe.
- Ponto específico para **egressos do sistema prisional**: a vergonha e o estigma são enormes. O conteúdo deve separar o ato da pessoa, falar de responsabilização e reparação sem moralismo e apontar caminhos concretos (documentos, trabalho, rede). Testemunhos de "conversão milagrosa" criam uma régua impossível.
- Encaminhar quando: a culpa vem acompanhada de pensamentos de punição a si mesmo ou de desesperança.

**Luto**
- Ensinar: o luto não tem fases obrigatórias nem prazo. O modelo de "cinco fases" é popular, mas não descreve bem a maioria dos enlutados. Oscilar entre a dor e a vida cotidiana é normal.
- Evitar: "já devia ter superado"; consolo religioso que apressa ("Deus quis assim").
- Encaminhar quando: há incapacidade persistente de funcionar muito tempo depois da perda, desejo de morrer para reencontrar a pessoa, ou luto por morte violenta ou suicídio.

**Perdão:** ver a seção 5.

**Ruminação ("não lembrar do passado")**
- O desejo do fundador na entrevista inicial, "quero não lembrar do passado", é humano e muito comum, mas a meta está mal formulada. Tentar suprimir pensamentos tende a aumentar sua frequência (pesquisa clássica de Wegner sobre supressão). A conversa de origem já acertou na técnica: "Não tentaremos impedir que pensamentos apareçam. Treinaremos a capacidade de não sermos conduzidos automaticamente por eles." Essa formulação deve ser o padrão do produto. A meta é "lembrar sem ser arrastado", e não "esquecer".
- Observação de privacidade: o histórico já diz para não expor dados do fundador no produto. Reforço que a jornada pessoal dele não deve virar persona nem exemplo identificável nas lições.

### 3.3 Linguagem a corrigir nos documentos atuais

| Atual | Problema | Sugestão |
|---|---|---|
| "Domine seus medos" (tela de exemplo) | Meta de eliminação; gera fracasso | "Entenda seus medos" / "Dê um passo apesar do medo" |
| "Controle dos impulsos", "Domínio dos impulsos" | Aceitável, mas sugere força de vontade pura | "Pausa entre o impulso e a ação" |
| Problema "Medo" → instrumento (tabela "O que queremos combater") | Trata uma emoção normal como inimiga | Combater a **desesperança** e a **desinformação**, não emoções |
| "Agir mais do que pensar, falar menos" (meta pessoal) | Em pessoas impulsivas ou com TDAH, piora | "Pensar o suficiente e então agir" |
| "Domínio demonstrado: 50 XP" aplicado a qualquer trilha | Domínio emocional não é mensurável por quiz | Restringir "domínio" a conhecimento conceitual |
| "Equilíbrio emocional" como item de avaliação quinzenal | Vira nota de bem-estar | Autorrelato opcional, sem nota e sem ranking |

---

## 4. Riscos da gamificação para TDAH, compulsão e depressão

A constituição já tem boas intenções ("sem punição por ausência", "sem dependência digital", "autonomia, não compulsão"). O risco está nos detalhes de implementação, que copiam o Duolingo, cuja força é justamente a retenção agressiva.

### 4.1 Por perfil

**TDAH**
- Busca de novidade: XP, sons e conquistas geram engajamento inicial intenso, às vezes hiperfoco, seguido de abandono quando a novidade passa. O abandono vira mais uma prova de "eu nunca termino nada", e a vergonha cresce.
- Streaks e metas diárias rígidas são exatamente o que pessoas com TDAH quebram. Perder uma sequência longa costuma levar ao abandono total, não à retomada.
- O que ajuda: tarefas curtas e claras, lembretes que a pessoa configura, retomada sem custo ("bem-vindo de volta, continue de onde parou"), progresso cumulativo (o que foi feito nunca se perde) e nenhuma perda por pausa.
- Cuidado com a promessa: o currículo de "atenção e concentração" não pode sugerir que trata TDAH. Treino cognitivo por app não tem evidência de tratar TDAH. Pais de crianças com TDAH ou TOD vão procurar exatamente isso.

**Compulsão (jogo, compras, uso problemático de telas e substâncias)**
- A loja com Seeds, as conquistas e os possíveis "baús" são primos dos mecanismos de jogo. O prompt já veta loot boxes e apostas; manter esse veto. Também vetar **recompensas variáveis** (bônus aleatório, "Seeds em dobro hoje", roleta), que são o mecanismo mais associado a comportamento compulsivo.
- Pessoas em recuperação de jogo patológico ou de dependência podem ter recaída de padrão com moedas e "ganhos". Oferecer **modo sem gamificação**: esconder XP, Seeds e loja, deixando só o conteúdo.
- Limite diário de recompensas (o prompt já pede "evitar farming"): definir teto de Seeds por dia e mostrar, depois de X minutos, um "por hoje está ótimo, vá viver o que aprendeu".

**Depressão**
- Anedonia e falta de energia tornam a meta diária uma fonte de culpa. Notificação insistente ("Sua árvore está murchando!") é cruel para quem está deprimido. **Nunca** usar metáforas de árvore morrendo, murchando ou secando por ausência. A árvore só cresce; parada não é regressão.
- Os rótulos de nível ("Semente", "Aprendiz") podem soar como avaliação pessoal para quem já se sente inferior. Manter o aviso de que níveis não equivalem a valor, e evitar comparações sociais.
- A ativação comportamental (pequenas ações prazerosas ou significativas) é uma das intervenções com melhor evidência para depressão. As "missões reais" podem servir a ela se forem minúsculas, opcionais e sem penalidade.

### 4.2 Regras concretas de produto

1. **Zero XP e zero Seeds para conteúdo emocional que a pessoa relata** (check-in, humor, reflexões). Recompensar a revelação cria incentivo para inventar ou expor demais e transforma o sofrimento em moeda. Pode haver recompensa fixa e pequena por **concluir a lição de psicoeducação**, igual a qualquer outra lição.
2. **Sem streak visível**, ou streak "semanal flexível" com dias de descanso automáticos e sem mensagem de perda.
3. **Sem ranking**, nem entre amigos, na escola de emoções.
4. **Sem recompensa variável ou aleatória** em nenhuma parte do app.
5. **Notificações:** padrão desligado ou no máximo uma por dia, texto neutro e horário escolhido pela pessoa; nada de culpa ("O Evolum sente sua falta").
6. **Modo calmo:** desliga XP, Seeds, sons e animações.
7. **Métrica de sucesso:** a constituição já diz que tempo de tela não é objetivo. Concretizar: medir **aplicação fora da tela** (missão feita) e **pedido de ajuda quando necessário** (cliques no botão de ajuda podem ser um sinal bom, não ruim), e não o DAU.

---

## 5. Perdão sem expor vítimas a abusadores

### 5.1 O problema

O fundador quer "perdoar mais", o currículo tem uma semana inteira de perdão e Efésios 4:32 é referência fundadora. Isso é legítimo como valor. O risco concreto: **o discurso de perdão é uma das ferramentas mais frequentes de manutenção de vítimas em situação de violência**, inclusive em contextos religiosos ("você precisa perdoar seu marido", "honra teu pai" para quem foi abusado, "retire a queixa, ele mudou"). Para o público do Evolum, um app que diga "perdoe" sem esses cuidados pode ser usado contra a vítima, inclusive pelo próprio agressor ("até o app diz que você tem de me perdoar").

### 5.2 Distinções obrigatórias (primeira tela de qualquer conteúdo de perdão)

- **Perdoar não é reconciliar.** É possível perdoar e não conviver.
- **Perdoar não é esquecer**, nem dizer que "não foi nada".
- **Perdoar não é desistir de justiça.** Denunciar, pedir medida protetiva e se proteger não contradiz o perdão.
- **Perdoar não tem prazo e não é obrigatório para ser uma boa pessoa.** Ninguém deve ser pressionado a perdoar.
- **Se você ainda está em risco, a prioridade é a segurança, não o perdão.** Logo em seguida vêm o 180, o 190, o Disque 100 e o Conselho Tutelar.

### 5.3 Base técnica

Há modelos de intervenção em perdão com pesquisa razoável, como o modelo de processo de Enright e o REACH de Worthington, com efeitos modestos em raiva, ressentimento e bem-estar. Nessas intervenções, o perdão é um processo **interno**, voluntário e separado da reconciliação. Usar esses modelos como fonte, com revisão, em vez de construir a lição apenas sobre o texto bíblico.

### 5.4 Recomendações

1. **Retirar o perdão da trilha de 7 dias do MVP.** Lançar como unidade própria depois, com revisão conjunta de psicólogo e teólogo.
2. Exercícios de perdão **apenas com ofensas de baixa gravidade** (fofoca, injustiça no trabalho, briga de vizinho), deixando explícito: "Se o que aconteceu com você foi violência ou abuso, este exercício não é para isso. Procure apoio especializado."
3. **Nunca** sugerir mensagem, carta enviada, encontro ou conversa com quem feriu. Carta **não enviada** é aceitável.
4. Incluir o **autoperdão** com cuidado: em vítimas, a culpa costuma ser deslocada ("a culpa foi minha"). Nomear isso: "a responsabilidade pela violência é de quem a pratica".
5. Na camada espiritual, citar também os textos sobre justiça, proteção e limites, para não apresentar só o perdão. Quem escolhe os textos é o revisor teológico, não eu.

---

## 6. Uso por famílias e, futuramente, por menores

### 6.1 Famílias (adultos que dividem o celular ou a conta)

- **Uma conta por pessoa**, mesmo no mesmo aparelho, com troca de perfil protegida por PIN. Nunca um "perfil familiar" que mostre o progresso emocional de todos.
- **Nenhuma visão "do responsável"** sobre o conteúdo emocional de outro adulto.
- Conteúdo de "Educação dos filhos" (já previsto no currículo) é valioso: disciplina positiva, limites sem violência, regulação emocional dos pais. Deve dizer de forma explícita que **castigo físico não é recomendado** e, no Brasil, é vedado pela Lei 13.010/2014 (Lei Menino Bernardo, que alterou o ECA). Também deve trazer sinais de alerta de abuso e o caminho Conselho Tutelar / Disque 100.
- Conflito conjugal: lições de comunicação são úteis para casais **sem violência**. Toda lição de casal deve abrir com: "Se você sente medo do seu parceiro(a), estas técnicas não são para você agora: veja Ajuda."

### 6.2 Menores: recomendação de **não** abrir antes de um projeto próprio

Pré-requisitos mínimos antes de qualquer usuário menor de 18 anos:
1. **Base legal:** ECA; LGPD art. 14 (tratamento no melhor interesse da criança e do adolescente, com consentimento específico de um dos pais ou responsável para crianças); e o **Estatuto Digital da Criança e do Adolescente (Lei 15.211/2025)**, que trata de produtos digitais acessados por menores, verificação de idade e mecanismos de engajamento. **Conferir texto, regulamentação e vigência com advogado.**
2. **Verificação de idade** compatível com a lei; hoje o MVP não tem nenhuma.
3. **Conteúdo escrito por especialistas em desenvolvimento infantil**, por faixa etária (6–9, 10–12, 13–17). Adaptar o conteúdo adulto não basta.
4. **Gamificação ainda mais restrita:** sem moeda e sem loja para crianças, ou com moeda puramente cosmética. A legislação de proteção de menores tende a mirar exatamente esses mecanismos de engajamento.
5. **Sem texto livre** para crianças. Para adolescentes, só com protocolo de revelação.
6. **Protocolo de revelação de abuso:** se uma criança ou adolescente revelar abuso (por exemplo, em texto ou numa escolha de resposta), o app precisa saber o que mostrar (Disque 100, Conselho Tutelar, "conte para um adulto de confiança fora de casa: professor(a), avó, agente de saúde") e **não** pode notificar o responsável automaticamente, porque o responsável pode ser o agressor.
7. **Equilíbrio entre controle parental e privacidade do adolescente:** responsáveis veem progresso educacional, não conteúdo emocional. Isso deve ser comunicado aos dois lados.
8. **Ética e pesquisa:** pilotos com menores exigem termo de consentimento dos responsáveis, assentimento do menor e, se houver publicação ou pesquisa, aprovação em comitê de ética.

### 6.3 TDAH e TOD em crianças

Pais vão procurar o Evolum para "ajudar meu filho com TDAH" ou "filho desobediente". O app não deve prometer isso. O que tem melhor evidência para TOD e para comportamento disruptivo em crianças é o **treino parental** conduzido por profissionais. O Evolum pode oferecer psicoeducação para **pais** (rotina, elogio específico, instruções curtas, consequências previsíveis e não violentas), com encaminhamento para UBS/CAPSi e escola.

---

## 7. Trilha de emoções do MVP (7 dias)

**Premissas:** adultos; microlições de 8 a 12 minutos; sem texto livre armazenado no servidor (reflexões ficam só no aparelho, ou não são salvas); quizzes apenas sobre conceitos; rodapé de ajuda em todas as lições; camada espiritual opcional e rotulada; revisão por psicólogo com CRP antes da publicação. Abordagens: **psicoeducação, TCC (modelo cognitivo, reestruturação, ativação comportamental, resolução de problemas), ACT (aceitação, desfusão, valores, ação comprometida) e habilidades de regulação emocional** (inspiradas nas habilidades da DBT, sem chamar o conteúdo de DBT, que é um tratamento).

Nome sugerido: **"Entender o que sinto"** (em vez de "Domine suas emoções").

| Dia | Tema | Conteúdo (psicoeducação) | Exercício no app | Missão fora da tela | Camada opcional de fé |
|---|---|---|---|---|---|
| 0 | **Antes de começar** | O que esta trilha é e não é (não é terapia). Quando procurar ajuda. Onde fica o botão de ajuda. | Encontrar o botão de ajuda (sem pontuação) | Salvar o 188 no celular (opcional) | — |
| 1 | **Para que servem as emoções** | Emoções são sinais, não defeitos; não existem emoções "proibidas"; sentir ≠ agir | Associar emoção à sua função (medo → proteger; raiva → limite; tristeza → perda) | Perceber uma emoção hoje e só nomeá-la | Texto sobre emoções em personagens bíblicos (ex.: Jesus chorando, Jo 11:35), a validar pelo revisor |
| 2 | **Dar nome e intensidade** | Granularidade emocional; escala de 0 a 10; corpo como pista | Roda de emoções; distinguir "irritado/frustrado/com raiva" em exemplos fictícios | Duas vezes no dia: "o que sinto, quanto (0–10)?" | — |
| 3 | **Acalmar o corpo** | Ativação fisiológica; respiração lenta; aterramento 5-4-3-2-1; sono e cafeína como fatores | Prática guiada de 2 minutos (com aviso: se a respiração trouxer mal-estar, pare) | Usar a respiração uma vez num momento de tensão | Oração/silêncio como prática voluntária, sem prometer efeito |
| 4 | **Pensamento não é fato** | Ciclo situação–pensamento–emoção–ação; "fato, lembrança, medo ou suposição?" (técnica que já está na conversa de origem); desfusão ("estou tendo o pensamento de que...") | Classificar frases como fato ou interpretação; reescrever um pensamento rígido em exemplo fictício | Pegar um pensamento repetitivo e rotulá-lo, sem brigar com ele | Filipenses 4:8 como reflexão, rotulada como tradição, não como técnica |
| 5 | **Medo e evitação** | Evitação mantém o medo; passos graduais; coragem = agir com medo, não sem medo | Montar uma "escada" de exemplo (fictício) do mais fácil ao mais difícil | Um passo minúsculo em algo que vem evitando (não traumático) | 2 Timóteo 1:7, com o aviso de que ansiedade não é falta de fé |
| 6 | **Raiva sem destruição** | Raiva como sinal de limite; agressivo × passivo × assertivo; pausa de 20 minutos; "eu sinto... quando... eu preciso..." | Classificar respostas como agressiva, passiva ou assertiva; montar uma frase assertiva em cenário fictício (vizinho, trabalho) | Usar a pausa uma vez | Tiago 1:19 e Provérbios 16:32 |
| 7 | **Valores e próximos passos** | ACT: valores como direção; pequenas ações; rede de apoio; quando e onde buscar ajuda (UBS, CAPS, CVV, CRAS) | Escolher 1–2 valores numa lista; montar um "mapa de apoio" (quem procurar) salvo só no aparelho | Uma ação pequena ligada a um valor | Reflexão sobre serviço/amor ao próximo |

Unidades **posteriores** ao MVP, com revisão clínica reforçada: culpa e vergonha; luto; perdão (seção 5); autocompaixão; ansiedade e preocupação (com Mateus 6:25–34 como reflexão); estresse financeiro e emoções; emoções na família e educação dos filhos; uso de álcool e drogas (psicoeducação e redução de danos, com CAPS AD); emoções e reinserção (egressos).

### Avaliação da trilha

- **Medir:** conhecimento (quiz de conceitos), autoeficácia ("Sinto que sei o que fazer quando fico com muita raiva", de 1 a 5, opcional) e missão relatada como feita (sim/não). Usar escalas de sintomas validadas (PHQ-9, GAD-7) só num estudo de piloto formal, com consentimento, tratamento como dado sensível e protocolo de resposta ao item de suicídio.
- **Não medir** "equilíbrio emocional" como nota, nem exibir evolução emocional em gráfico competitivo.
- O piloto pessoal do fundador **não valida** a trilha. Testar com pessoas de diferentes realidades e incluir, entre os testadores, profissionais de CAPS e CRAS, que conhecem o público.

---

## 8. Contradições e premissas fracas que precisam de decisão

1. **"Sem medo, culpa" (constituição) × "ser temente a Deus" (meta pessoal) × conteúdo sobre pecado.** É possível conciliar, mas os editores precisam de uma regra: o produto nunca usa medo ou culpa **como mecanismo de motivação ou retenção**, ainda que o conteúdo religioso fale desses temas.
2. **"Transformação de dentro para fora" × determinantes sociais.** Grande parte do sofrimento do público-alvo vem de pobreza, violência e falta de acesso. Conteúdo que sugere que "basta mudar a mente" culpa a vítima de condições estruturais. O histórico já cita Amartya Sen e Nussbaum (capacidades); levar isso para a escola de emoções: "nem tudo depende de você, e pedir ajuda faz parte da autonomia".
3. **"Duolingo para a vida" × saúde emocional.** O motor de retenção do Duolingo (streak, liga, notificação insistente) é incompatível com uma escola de emoções segura. Assumir que a escola de emoções tem **regras de gamificação próprias, mais restritas**.
4. **"Diagnóstico não clínico" no onboarding.** Sem perguntas de humor, sono e estresse formuladas como rastreio. Se o onboarding perguntar "nível de estresse 0–10" (como na entrevista original, que registrou 7/10), definir o que acontece com respostas extremas e evitar armazenar isso como dado de saúde sem necessidade.
5. **"Diário de transformação" e "Mentor IA com diário inteligente"** aparecem na conversa como diferencial. Do ponto de vista clínico e de segurança, são os dois recursos de maior risco do projeto. No MVP: diário só local ou inexistente; IA ausente da escola de emoções.
6. **Árvore da Vida e Sefirot como mapa de progresso emocional.** Associar Gevurah a "disciplina e limites" e Chesed a "bondade" é pedagógico, mas uma árvore "desequilibrada" exibida a alguém deprimido pode ser lida como avaliação espiritual. A constituição já proíbe isso. Garantir que a árvore não tenha estados negativos.
7. **Responsabilidade:** quem é o responsável técnico pelo conteúdo emocional? Hoje ninguém. Recomendo nomear um psicólogo (voluntário ou contratado) como revisor responsável antes do lançamento público da escola de emoções.

---

## 9. Checklist de aceite (para o MVP)

- [ ] Botão "Preciso de ajuda agora" acessível em até um toque em todas as telas da escola de emoções, funcionando offline.
- [ ] Tela de crise com SAMU 192, CVV 188, 190, 180, Disque 100, CAPS/UBS e CRAS, com números clicáveis, revisada por psicólogo e com contatos revalidados.
- [ ] Botão "Sair agora" nas telas de crise e violência.
- [ ] Notificações sem conteúdo emocional; padrão conservador.
- [ ] Nenhum texto livre emocional armazenado no servidor; nenhuma escala clínica no MVP.
- [ ] Zero XP/Seeds por relatos emocionais; nenhuma recompensa variável; sem streak punitivo; sem ranking; modo calmo disponível.
- [ ] Árvore sem estados de regressão ou murchamento.
- [ ] Perdão fora da trilha do MVP; quando entrar, com as distinções da seção 5.2 na primeira tela.
- [ ] Papel "revisor clínico" no RBAC; conteúdo emocional só é publicado com aprovação desse papel.
- [ ] Texto público dizendo claramente que o Evolum não é terapia nem serviço de emergência e que ninguém monitora as respostas.
- [ ] Bloqueio de cadastro de menores de 18 anos até existir o projeto específico da seção 6.2.
- [ ] Teste E2E do fluxo de crise (do check-in à tela de ajuda) como teste obrigatório do CI.

---

*Pontos marcados para conferência:* número e vigência da resolução do CFP sobre serviços online; texto e vigência da Lei 15.211/2025 (ECA Digital); redação atual do art. 22 da Lei Maria da Penha sobre programas para autores de violência; horários e canais atuais do CVV, do 180 e do Disque 100. As citações bíblicas foram retiradas da lista já presente nos documentos (exceto Jo 11:35, sugerida como exemplo e a validar pelo revisor teológico).
