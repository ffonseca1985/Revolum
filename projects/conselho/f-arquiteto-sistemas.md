# Parecer (f): Arquiteto de sistemas. Síntese integrada do conselho (versão 2)

> Papel: arquiteto de sistemas sênior, com visão de produto, tecnologia, pedagogia, operação e sustentabilidade. Data: 29/11/2026.
> **Esta versão substitui a v1 deste arquivo.** A v1 integrava 11 pareceres. Esta integra os 21 (a, b, c, d1, d2, d3, e, h, i, j, l, p, q, r, t, u, hb, hb1, hb2, hb3, hb4) e a decisão do fundador, posterior aos documentos de origem, sobre as fontes espirituais.
> Fontes lidas: os 21 pareceres (os novos na íntegra ou nas seções de decisão, conclusão, regras e riscos; hb1 a hb4 pelas seções de produto e pela síntese hb, que os consolida); `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md`. Em `TodaAConversa.txt` busquei por Cabala, Torá, Talmud, budismo, confucionismo, Ubuntu, igreja e WhatsApp, e li o quadro "As grandes fontes de conhecimento do Evolum" (linhas ~4543–4580).
> **Pedido do usuário nesta rodada: "sim, inclua o agente 2".** As fontes não definem "agente 2". Sigo a leitura já adotada por hb3 e hb: é o **D2 (teólogo e pastor cristão)**. A voz dele está incorporada ao longo do texto e tem seção própria (§8), com os pontos em que concordo e os dois em que divirjo. **[H] Se "agente 2" for outro agente, só a §8 muda.**
> Convenções: **[H]** = hipótese a validar; **[V]** = verificar na fonte ou com jurídico antes de usar; **[D]** = minha decisão neste parecer; **[F]** = decisão que só o fundador pode tomar (§7).

---

## 0. Resumo executivo

1. **A decisão do fundador sobre as fontes simplifica o sistema, e não o empobrece.** A Bíblia é a norma espiritual. A tradição judaica entra como raiz das Escrituras, com voz própria e revisor judeu. A tradição cristã (Pais do Deserto, Agostinho, Bento, Inácio, reformadores) entra como *testemunha*, nunca como autoridade paralela. Filosofia (gregos, estoicos) e ciência entram como **método**, rotuladas, nunca como fé. Budismo, confucionismo e outras religiões saem. Isso fecha a incoerência que o parecer u apontou ("a Bíblia basta, mas o símbolo central é cabalístico"): **a Árvore passa a ter lastro bíblico próprio (Gn 2:9, Pv 3:18, Sl 1:3, Jr 17:7-8, Ap 22:2)**, e a Cabala, como parte da tradição judaica, só aparece como conteúdo daquela tradição, escrito ou revisado por judeus, nunca como estrutura do produto.
2. **O conselho converge em quase tudo.** São 30 invariantes (§2.1) sustentados por vários pareceres independentes: nada essencial pago, nenhum mecanismo de culpa, fé e saúde fora do servidor, revisor habilitado por domínio, IA fora do fluxo essencial, tela de ajuda offline, nenhuma promessa de cura, prosperidade ou inteligência.
3. **O conflito central continua sendo o que a moeda e a árvore recompensam, e agora está resolvido com mais precisão.** Quatro regimes de conteúdo: *technē* (habilidade verificável), *ēthos* (caráter, emoção, comunicação), *estudo de fé* e *prática de fé*. **Seeds** só por technē verificada no servidor. **XP** por lição concluída com compreensão verificada, fora da fé. A revisão de quem tem dificuldade vale o mesmo que o domínio de quem já sabe (Avot 5:23, parecer t). **Missões nunca geram moeda.** Elas fazem crescer as **raízes** da árvore (Avot 3:17 e Jr 17:8, pareceres t e hb3). **A água é dada a todos desde o dia 1** (Jr 17:7, d2). Oração, silêncio e leitura devocional não geram nada e não são registrados no servidor (d2, u, hb).
4. **O MVP é uma trilha integrada de 21 dias, "Renovar a Mente", com cerca de 5 minutos de núcleo prático por dia** e uma camada de fé visível por padrão, que pode ser ocultada no aparelho: a escola **"Gente que voltou"** (hb, nome provisório). São 13 histórias bíblicas de queda e retorno, mais a síntese de Jr 17, ligadas à habilidade do dia, além de 3 práticas contemplativas simples (u). A espinha é numeracia funcional, dinheiro e proteção (p, h). Emoções e comunicação entram em psicoeducação segura (r, q). Corpo e comida entram só como literacia (i, j, l). Direitos e acessos atravessam todas as semanas (e, h). **Perdão sai do MVP** (r), e no lugar dele entra "dar nome ao próprio erro", com carta não enviada.
5. **Arquitetura enxuta e verificável:** um app web/PWA, três packages e **cinco módulos de servidor** (identity, content, learning, economy, insights). Há também dois espaços **só no aparelho**: Espaço pessoal (caderno, jardim de fé, histórias lidas) e Cuidado (ajuda, check-in por botões). A constituição vira código: `regime`, `activity_kind` (`knowledge` | `discernment` | `contemplative_practice`), `religious_component`, `tradition`, `sensitive_flags` e `promise_disclaimer`. As regras de recompensa ficam atrás de *gates* testados.
6. **O caminho crítico não é software.** São três coisas: (a) ouvir o público; (b) nomear revisores habilitados, que agora são onze papéis (§5.1), incluindo **biblista católico e evangélico, educador judeu com poder de veto e psicólogo com CRP**; (c) **a licença da tradução bíblica**, porque sem ela não há texto bíblico na tela (hb).
7. **Um dado continua valendo da v1:** "igreja" e "WhatsApp" **não aparecem nenhuma vez** em `TodaAConversa.txt`. O canal comunitário é hipótese do conselho e precisa ser validado na fase 0.

### 0.1 O que mudou em relação à v1

| Tema | v1 | v2 | Motivo |
|---|---|---|---|
| Fontes | Cabala fora da UI; resto em aberto | Política de fontes fechada (§1.2), conforme decisão do fundador | Fundador; u; t |
| Árvore | Raízes fixas; frutos por missão | **Água** dada; **raízes** por ação fora da tela; galhos e folhas por competência; jardim local | t (Avot 3:17), hb3 (Jr 17), d2, r (sem regressão) |
| Camada de fé | Versículo do dia, opt-in | Escola "Gente que voltou" + 3 práticas, **visível por padrão e ocultável no aparelho**, sem registro no servidor | Fundador (a Bíblia é a fonte); hb; u; d2 |
| Perdão | Dia 16 do MVP | **Fora do MVP**; entra "dar nome ao próprio erro" (Jacó), com carta não enviada | r, q, u, hb |
| Detecção de risco | Detecção local em texto livre | **Removida**; check-in opcional por botões leva à tela de ajuda | r ("se perguntar, tem de saber responder"; palavra-chave não detecta risco) |
| Questões | Só corrigíveis | Dois tipos: `knowledge` e `discernment` (sem gabarito) | t (Eruvin 13b), d3 |
| XP | Por domínio | Por lição concluída; a revisão vale o mesmo que o domínio | t (Avot 5:23), r |
| Mente | Contas de cabeça genéricas | Motor *template + seed* com correção determinística; níveis N0–N6; começa em N0–N2; sem cronômetro | p |
| Comunicação | Ausente como trilha | "Comunicação e Relações", sem a marca PNL | q |
| Gamificação | Limites | Limites, **plano de saída** e **modo calmo** | t (escada de Maimônides), r |
| Loja | Cosmética, atrás de flag | Atrás de flag; Seeds compram **oportunidades de aprender e servir**, e cosmético é secundário | t (Avot 4:2) |

---

## 1. Visão integrada do sistema

### 1.1 O que o Evolum é

> **Uma escola da vida gratuita, no celular simples, de identidade cristã declarada e hospitalidade radical. A Palavra de Deus é a raiz, a filosofia e a ciência são método, e a tradição judaica é honrada como raiz das Escrituras. Em poucos minutos por dia, ela ensina habilidades verificáveis para a vida adulta, convida a práticas de caráter sem pontuá-las, oferece a Escritura sem medir a fé de ninguém e leva a pessoa para fora da tela: para a ação, para a comunidade e, no fim, para a autonomia em relação ao próprio app.**

A frase do histórico ("o aplicativo é o instrumento; a metodologia é o produto; a transformação fora da tela é o objetivo") só se sustenta se o sistema **medir e recompensar coisas diferentes de forma diferente**. A arquitetura inteira serve a isso.

### 1.2 Política de fontes (decisão do fundador, operacionalizada)

| Fonte | Papel no Evolum | Como entra | Regras de sistema | Revisor obrigatório |
|---|---|---|---|---|
| **Bíblia** (AT e NT) | **Norma espiritual** | Camada de fé: histórias, versículos com contexto, fundamento das práticas | Texto só de tradução licenciada, nunca gerado por IA; referência visível; numeração PT e hebraica quando diferem; versículo de promessa sempre com o contexto (Jr 29:10-11; Fp 4:11-13; Rm 12:1-2) | Biblista católico **e** evangélico |
| **Tradição judaica** (Tanakh lido em Israel, Mishná, Talmud, Midrash, Maimônides, Mussar; Cabala como parte dela) | **Raiz das Escrituras**, com voz própria | Bloco "Outras vozes", rotulado; método (estudo fixo, em dupla, pela pergunta, teshuvá como processo); no futuro, trilha "Ética dos Pais" (Avot) | A fonte judaica fala por si, sem frase final de "cumprimento" cristão; sem ritos, objetos, símbolos ou nomes divinos como enfeite; sem judeus como alvo de conversão; sem "fariseu" como insulto; **Cabala nunca como estrutura do produto** (Sefirot fora da UI, do modelo de dados e da loja) | Educador judeu, **com veto**; consulta rabínica sobre o escopo (t §6.3) |
| **Tradição cristã** (Pais do Deserto, Agostinho, Bento, Guigo II, Inácio, Teresa, Irmão Lourenço, Lutero, puritanos, Bonhoeffer) | **Testemunhas**, não autoridade | Práticas contemplativas, com nome simples na tela ("Ler devagar", "Revisar o dia") e nome técnico na lição | Cada prática se apoia primeiro num texto bíblico; equilíbrio entre católicos e evangélicos | Biblista católico e evangélico; pastor com experiência em periferia |
| **Filosofia** (Sócrates, Aristóteles, estoicos) | **Método** | Lição socrática, deliberação, meio-termo, dicotomia do controle, exame do dia | Rotulada como filosofia; nunca como espiritualidade concorrente; a dicotomia do controle **sempre junto** de direitos e caminhos coletivos (d3, e) | Editor com formação em filosofia (pode ser o mesmo da pedagogia) |
| **Ciência** (psicologia, educação matemática, saúde, nutrição, economia) | **Método e evidência** | Bloco "O que a ciência observa", separado do texto espiritual (u §7) | `evidence_level` obrigatório; nada de "a ciência comprova a oração", "neuroplasticidade", QI ou cura | Profissional habilitado do domínio |
| **Budismo, confucionismo, outras religiões** | **Fora** | — | Nenhum conteúdo, termo ou prática dessas fontes. *Mindfulness* não entra como espiritualidade; a respiração lenta entra como fisiologia (ciência) | — |
| **Ubuntu** | **Em aberto [F]** | É filosofia africana, não religião | Recomendo deixar fora do MVP. Se entrar, que seja como método de filosofia social, com fonte | — |

Consequência para o modelo de dados: todo bloco de conteúdo tem `tradition ∈ {biblia, judaica, crista, filosofia, ciencia, evolum}` e `layer ∈ {texto, tradicao_judaica, tradicao_crista, metodo, ciencia, aplicacao}`. Relações entre tradições são tipadas `inspira`, `analogia_parcial` ou `diverge_de`, **nunca** `equivale_a` (d1, hb).

### 1.3 Teoria de mudança

O slogan "de dentro para fora" recebe dois complementos, sem ser trocado:
- **"De fora para dentro" (d2).** A graça vem antes do esforço. Rm 12:2 está na voz passiva (*metamorphousthe*, "sede transformados") e só se lê com 12:1. Por isso a **água** da árvore é dada no dia 1.
- **"De baixo para cima, juntos" (e, h, t).** Parte do sofrimento é estrutural. Toda semana aponta um caminho coletivo ou institucional, e nenhuma frase de contentamento ou esforço é publicada sem que a mesma unidade trate de necessidade material e direitos (a regra "farinha e Torá" do parecer t, Avot 3:17).

```
Conteúdo revisado + app leve/offline + parceiro local
  → habilidade (technē, medida) + caráter (ēthos, convidado) + Escritura (oferecida, não medida)
    → missão fora da tela (raiz) + acesso a serviço/direito + conversa com alguém (chavruta/círculo)
      → autoeficácia, menos dívida cara, golpe evitado, vínculo comunitário
        → formatura: a pessoa segue precisando cada vez menos do app e do incentivo (sucesso, não churn)
```

O app **não promete** transformar o mundo, curar, aumentar a inteligência nem prosperidade (e, i, p, d2). "Vidas transformadas" só pode ser dito publicamente depois de uma avaliação externa (a, h).

### 1.4 Os quatro regimes (o coração do sistema)

| Regime | O que é | Tipo de atividade | XP | Seeds (se a flag estiver ligada) | Árvore | Onde fica o registro |
|---|---|---|---|---|---|---|
| **technē** | Habilidade verificável: números, dinheiro, golpes, direitos, literacia de corpo e comida | `knowledge` (corrigível) | Sim, por lição concluída e por revisão | Sim, com teto diário | Folhas e galhos por competência dominada | Servidor |
| **ēthos** | Caráter, emoções, comunicação: psicoeducação e deliberação | `knowledge` para conceitos; `discernment` para valores (sem gabarito; mostra posições e razões) | Sim, valor fixo por lição concluída; nunca pela resposta de discernimento | **Não** | Folhas de conceito | Servidor (só a tentativa; nunca texto livre) |
| **estudo de fé** | História bíblica, contexto, outras vozes | `knowledge` local (feedback imediato, sem envio) | **Não no MVP** (fase 2, com consentimento explícito: sim; Seeds nunca) | **Nunca** | Não | **Só no aparelho** |
| **prática de fé** | Oração, silêncio, Lectio, Examen, gratidão, descanso | `contemplative_practice` | **Nunca** | **Nunca** | **Nunca** (só o Jardim local, sem números) | **Só no aparelho** |
| *Missão* (atravessa os regimes) | Ação fora da tela, com variante sem custo e "Fiz / Tentei / Não deu" | — | **Nunca** | **Nunca** | **Raízes** (Fiz ou Tentei; só o componente secular) | Servidor: só o status |

Por que essa regra resolve as objeções do conselho de uma vez: não há moeda por ato moral (d3, anel de Giges); não há métrica de piedade (d2, u, Mt 6:1-6); não há incentivo a inventar sofrimento (r); não há prêmio por corpo ou ingestão (i, j, l); não há inferência de religião no servidor (b, u, LGPD art. 5º, II); e a ação fora da tela tem lugar visível e central (t), sem virar placar. **O custo aceito:** a retenção pode cair. Isso será medido no piloto.

### 1.5 Correções de base que entram na documentação fundadora

- **Romanos 12:1-2** sempre juntos. *Metamorphousthe* está na passiva, e *anakainōsis tou noos* é a renovação da mente. *Metanoia* é arrependimento, com dimensão moral e relacional, e não *mindset* (d2, d3). "Não vos conformeis" se lê como não conformação com a injustiça (e).
- **A Árvore é bíblica:** Gn 2:9; Pv 3:18; Sl 1:3; **Jr 17:7-8** (a água é dada e as raízes crescem até ela); Ez 47:12; Jo 15:4-5; Ap 22:2 (hb3, hb). Avot 3:17 entra como voz judaica rotulada, que converge com Jr 17 e Tg 1:22, sem fundir as tradições (t).
- **Fio da escola bíblica (hb):** "Deus vai ao encontro de gente comum onde ela está. Quem cai pode voltar. Quem volta é restaurado e enviado. A volta não apaga as marcas, mas muda a direção." Quando o texto não narra a volta (Salomão, Gideão, Jonas), a lição diz isso.
- **Método pedagógico** (d3, t, p): examinar → conhecer → compreender → exercitar → aplicar → revisar → **conversar com alguém**. "Transformar" é resultado, não etapa que o app executa.

---

## 2. Convergências e conflitos

### 2.1 Convergências que viram invariantes (vão para o `AGENTS.md`, para testes e para o checklist de PR)

| # | Invariante | Pareceres que sustentam |
|---|---|---|
| I1 | Conteúdo essencial nunca bloqueado por dinheiro, Seeds ou desempenho; nenhum conteúdo de fonte sagrada atrás de Seeds | todos; t (Nedarim 37a; Mt 10:8) |
| I2 | Sem streak punitivo, vidas, ligas, ranking, escassez falsa, loot box, confirmshaming, autoplay | a, c, d1, d2, d3, e, j, r, q |
| I3 | **Sem recompensa variável ou aleatória** (bônus surpresa, "Seeds em dobro", roleta) | r |
| I4 | Retorno sem perda e sem culpa ("Que bom te ver"); descanso semanal escolhido pela pessoa, que conta como cumprido; **hora fixa escolhida** no lugar de streak | c, d1, d2, t (keva), u, hb |
| I5 | **Árvore sem regressão**: nunca murcha, seca nem mostra "desequilíbrio" como nota | r, u, c |
| I6 | Sefirot, termos hebraicos, Nomes divinos, ritos e símbolos judaicos fora da UI, da navegação, da loja e do modelo de progresso | a, c, d1, d2, h, t, hb |
| I7 | Nenhuma recompensa, métrica individual, streak ou notificação de cobrança ligada à fé; sem KPI de conversão | d2, u, hb, c, a |
| I8 | Sem peso, IMC, calorias, foto de corpo, dieta, suplemento, **jejum alimentar proposto pelo app**, metas fixas de água; nunca recompensa por resultado corporal ou ingestão | i, j, l, u (Is 58) |
| I9 | Sem promessa de cura, de prosperidade, de aumento de inteligência ou QI, de "neuroplasticidade" nem de "frequências"; `promise_disclaimer` gerado pelo sistema em milagre de cura ou provisão | i, l, p, u, hb, d2 |
| I10 | Botão "Preciso de ajuda agora" sempre visível, sem login e offline (192, 188, 180, 100, 190, CAPS/UBS, CRAS; revalidar **[V]**); botão "Sair agora" nas telas de crise e violência | i, r, q, e, d2 |
| I11 | Diário, reflexões, check-in, preferência de fé, histórias lidas e práticas ficam **no aparelho**; o servidor não recebe esses dados no MVP | b, c, d2, d3, i, j, l, q, r, u, hb |
| I12 | **Se o app pergunta, precisa saber responder:** nenhuma pergunta aberta que provoque revelação de risco ("o que mais te machuca?") e nenhuma escala clínica no MVP | r |
| I13 | Todo bloco factual ou bíblico aponta para uma `reference`; `tradition`, `layer` e `evidence_level` obrigatórios; relações entre tradições nunca `equivale_a` | b, d1, d2, t, u, hb |
| I14 | Conteúdo de domínio sensível só é publicado com assinatura de revisor habilitado daquele domínio | b, d1, d2, i, j, l, r, t, u, hb |
| I15 | IA não gera versículo nem citação rabínica, não publica, não diagnostica, não prescreve, não simula pastor, rabino ou terapeuta; o fluxo essencial funciona sem IA; correção de matemática é código determinístico | b, d2, i, l, p, r, t, u, hb |
| I16 | Cliente nunca envia valor, preço ou quantidade; ledger append-only imposto pelo banco; idempotência por constraint | b, p, prompt mestre |
| I17 | Público adulto (18+) no MVP; menores exigem projeto próprio (ECA; LGPD art. 14; Lei 15.211/2025 **[V]**) | a, b, h, i, j, r |
| I18 | Sem patrocínio de ultraprocessados, bebidas açucaradas, suplementos ou "emagrecedores"; financiador não influencia conteúdo | l, h |
| I19 | Benefício real (comida, bolsa, bem) nunca por desempenho em Seeds; sempre por necessidade | h, l, histórico |
| I20 | Neutralidade político-partidária: religião declarada, partido nunca | e, hb3 |
| I21 | Toda missão tem variante sem custo, sem sair de casa, **sem contato obrigatório com outra pessoa**, com "Não deu desta vez" aceito sem perda | c, j, l, e, q, r |
| I22 | **Perdão ≠ reconciliação ≠ permanência ≠ desistir de justiça**: essas distinções vêm na primeira tela de qualquer conteúdo de perdão; nunca missão de contato com quem feriu; carta não enviada é a única forma aceita | r, q, u, d2, hb |
| I23 | Blocos de proteção gerados pelo sistema a partir de `sensitive_flags` (`suicidio`, `saude_mental`, `abuso_poder`, `perdao_violencia`, `luto`, `infertilidade`), e não digitados pelo autor | hb, hb2, r |
| I24 | Sofrimento nunca é apresentado como castigo, nem ansiedade e depressão como falta de fé; oração e tratamento não competem | d2, r, u, hb |
| I25 | Regra "farinha e Torá": nenhuma lição de esforço, disciplina ou contentamento sem tratar, na mesma unidade, de necessidade material e direitos | t, e, h, r, d3 |
| I26 | "PNL" não é marca, selo nem promessa; nenhuma técnica de influência sem o conhecimento do outro | q |
| I27 | Cronômetro desligado por padrão; modo velocidade só depois do domínio | p, r |
| I28 | **Modo calmo** disponível: esconde XP, Seeds, loja, sons e animações | r, u |
| I29 | A fonte judaica fala por si: sem supersessionismo, sem "fariseu" pejorativo, sem antijudaísmo involuntário | t, hb, hb4 |
| I30 | Métrica de sucesso nunca é tempo de tela; a pausa de telas inclui o próprio Evolum | a, r, u, t |

### 2.2 Conflitos e minhas decisões

| # | Conflito | Posições | Decisão [D] e justificativa |
|---|---|---|---|
| C1 | **O que gera XP e Seeds** | Histórico: missão = 30 XP / 5 Seeds. hb, hb1, hb2, hb3: Seeds pela missão secular, uma vez por período. q: XP e Seeds pela reflexão depois da missão. t: rever o peso a favor da ação e do esforço. d3: ēthos nunca gera moeda (anel de Giges). r: zero para relato emocional. u: prática contemplativa, zero. c: "Tentei" = "Fiz". | **Quatro regimes (§1.4). Missões nunca pagam moeda; fazem crescer raízes.** Assim se atende o que t e hb querem (a ação no centro) sem o que d3, r e u temem (pagar ato moral, sofrimento ou piedade autodeclarados). Reflexão nunca paga (contra q, a favor de r): recompensar a reflexão incentiva inventar ou expor demais. *Custo aceito:* a missão perde um incentivo extrínseco. Medir no piloto a taxa de "Fiz/Tentei". |
| C2 | **Desenho da árvore** | v1: raízes fixas. d2: raízes independentes de desempenho. t: raízes = ações (Avot 3:17); mostrar o desequilíbrio como convite. hb3/hb: água dada a todos, raízes por missão (Jr 17:7-8). r: nenhum estado negativo. u: prática não aparece. c: competências demonstradas. j: galho Corpo por consistência. | **Água e solo:** dados no dia 1, nunca diminuem (d2, hb3). **Raízes:** crescem com missões Fiz/Tentei, só pelo componente secular (t, hb3). **Galhos e folhas:** competências dominadas (c, b). **Jardim:** espaço de fé local, sem números (u). **Rejeito** exibir desequilíbrio "muitos galhos, poucas raízes" como alerta, porque r tem razão sobre depressão. A ideia vai para uma lição (dia 21, Jr 17 + Avot 3:17 rotulado), não para a mecânica. **Rejeito** galho Corpo por consistência (j) no MVP. Sem percentuais. Lista acessível equivalente à imagem. |
| C3 | **Identidade e camada de fé** | a: cristão aberto a todos. d2: identidade declarada, hospitalidade radical. e: trilha secular de mesma qualidade. h: núcleo laico separável. Fundador: a Bíblia é a fonte espiritual. hb: modo sem conteúdo religioso, com o mesmo XP. u: não perguntar religião no onboarding. | Identidade cristã declarada na entrada. **A camada de fé fica visível por padrão** (muda em relação à v1, por causa da decisão do fundador) e **pode ser ocultada no aparelho** com um toque, sem perguntar religião e sem o servidor saber. Como o XP do dia vem da lição prática, ocultar a fé não custa nada (hb). O núcleo prático não tem conteúdo confessional. Isso mantém a possibilidade de um "pacote institucional" laico por filtro (`confessional = false`). Oferecê-lo a parceiros públicos é **[F]**. |
| C4 | **Cabala** | Conselho unânime: fora da UI. d1: no máximo trilha com autoria judaica. u: incoerente manter Cabala e excluir budismo por "a Bíblia basta". Fundador: a tradição judaica, com a Cabala, entra com respeito. t: ensinar Cabala a não judeus é questão haláchica real; provavelmente não. hb: só o mapeamento dos *ushpizin* é tradicional; o resto foi invenção do conselho. | **A Cabala sai da estrutura** (UI, `dimension`, `competency`, loja, progresso) e **entra só como conteúdo da tradição judaica**, rotulado, escrito ou revisado por judeus, **e só depois da consulta rabínica** sobre o escopo (t §6.3). Isso respeita a decisão do fundador (a tradição entra com respeito) e responde a u (o símbolo passa a ter lastro bíblico). Os mapeamentos personagem → sefirá dos pareceres hb1 a hb4 **não vão ao app**. Ficam em `docs/foundation/` como nota de inspiração, marcados como "criação do conselho, não tradição". |
| C5 | **Nome e existência da moeda** | a: teste A/B. c: "Sementes" é mais claro. d2, hb: "semente" é jargão da teologia da prosperidade. h: pode soar a golpe. t: Seeds devem comprar oportunidades de aprender e servir. Prompt mestre: carteira e loja são critério de aceite. | Ledger construído (XP precisa dele). **Carteira e loja atrás de feature flag**, com piloto A/B. A loja vende sobretudo **oportunidades** (desafio extra, material imprimível para ensinar alguém, certificado de "ensinou alguém"), e o cosmético é secundário (t). Aviso fixo: "não vale dinheiro, não é oferta e não tem valor espiritual" (hb). Nenhuma lição liga moeda a "plantar", "colher", oferta ou bênção. Recomendo um nome sem carga religioso-financeira. Nome e existência são **[F]**. |
| C6 | **Primeira trilha** | a: "Renovar a Mente". h: finanças e golpes. e: direitos. p: N0–N2 com dinheiro e casa. q: pelo menos "pensamento não é fato" e "pausa antes de responder". r: 7 dias de emoções. hb: 7 dias "De Abraão a Pedro". u: 7 dias contemplativos. i, j, l: literacia de baixo risco. | **Uma trilha integrada de 21 dias** (§4). Espinha: numeracia, dinheiro e proteção. Emoções e comunicação: 5 lições de psicoeducação, escolhidas entre as de menor risco de r e q. Corpo e comida: literacia. Fé: camada diária com as 7 histórias do MVP de hb, mais 6 e a síntese, e 3 das 7 práticas de u. Um só produto, e não quatro trilhas que competem pelos mesmos 5 minutos. |
| C7 | **Duração: 7, 21, 90 dias** | Prompt: 7. a: 21. j: 7. d3: "90 dias" vende transformação rápida. hb: 90 dias, 13 semanas de histórias. | **Build:** fatia vertical de 7 dias. **Piloto:** 21 dias. **Os 13 semanas de hb** viram a trilha bíblica da fase 2, não uma promessa de prazo. A comunicação fala em "começar práticas para a vida toda". |
| C8 | **Diagnóstico e pré-teste** | a: 5 a 8 perguntas + pré-teste. c: sem nota, com "Não sei". d3: pergunta aberta, sem rótulo. p: 10 questões adaptativas no dia 1, começando fácil. r: nenhuma pergunta que pareça rastreio clínico. | Onboarding em 3 telas (leitura/áudio, o que quer melhorar, tempo por dia), mais uma pergunta aberta opcional ("o que você gostaria que mudasse?"), guardada no aparelho e devolvida no dia 21. **O dia 1 usa as questões 1 a 10 de p como aquecimento** (sem nota exibida, com "Não sei"), e elas também servem de pré-teste. Nenhuma pergunta de humor, sono ou estresse em escala. |
| C9 | **Duração da lição** | Histórico: 5–15 min. a: 8–12. c: 3–7. p: ~10. r: 8–12. hb: 5–8. u: 2–10. | **Núcleo de cerca de 5 min** (microlição + 3 a 5 questões + 1 revisão) + missão fora da tela. **Camada de fé opcional de 3 a 5 min.** Sempre há uma versão de 3 min para dias difíceis. Sem autoplay. O teto diário de recompensa mostra "por hoje está ótimo" (r). |
| C10 | **Admin editorial** | Prompt e a: admin no MVP. b: conteúdo como código primeiro. | **Conteúdo como código** (YAML/MDX validado por Zod), com assinatura de revisão no arquivo (`reviewed_by`, papel, registro profissional, data). O CI bloqueia o merge se faltar revisor do domínio, se houver palavra proibida ou se faltar `tradition`/`layer`/`reference`. Revisores leem no preview da Vercel, no celular. Admin com RBAC na fase 2. |
| C11 | **Gabarito offline e motor de questões** | Prompt: gabarito fora do payload. b: gabarito no pack e recorreção no servidor. p: motor *template + seed*, correção determinística no servidor, sem LLM. | **Adoto b com o motor de p.** O gerador e o corretor ficam em `packages/core` (código isomórfico). O pack leva instâncias pré-geradas com resposta para feedback offline. O servidor recorrige pela seed e aplica os tetos. Começar com 15 a 20 templates revisados por um educador matemático (p). Escrever ADR, a revisar se a moeda ganhar valor real. |
| C12 | **Áudio** | a, c, h, hb, u: áudio em toda lição. b: pesa em banda. | TTS do aparelho em todas as lições. Áudio humano gravado só no núcleo e nas histórias bíblicas (a Escritura nasceu para ser lida em voz alta, hb), comprimido, baixável e desligado no modo economia. Qualidade do TTS em pt-BR em aparelho de entrada é **[H]**, a testar na fase 0. |
| C13 | **Comunidade, dupla e círculo** | a: modo turma. e: antecipar. d1, t: *chavruta*, o estudo em dupla, é a parte mais útil da tradição. d3: círculos de 3 a 6. d2: o caminho é a igreja local. h: braço "app + círculo". t: o *chavruta* não pode ser a IA. | Sem rede social interna. No MVP: **missão "com alguém"** em parte dos dias (t), código de turma, **roteiro de círculo semanal** offline e painel agregado do facilitador (k≥5 **[H]**). O círculo serve igreja, ONG e CRAS igualmente. IA como parceira de estudo: não. |
| C14 | **WhatsApp** | a, c, h: o público está lá. b: custo e fraude com OTP. | MVP: compartilhar por deep link e Web Push opt-in (no máximo 1 por dia, desligado por padrão, texto neutro). API oficial na fase 2, com teto de gasto **[V]**. |
| C15 | **Entrada e login** | Prompt: cadastro antes. a, b, c: primeira lição sem conta. r: uma conta por pessoa; PIN. | **Modo visitante** → primeira lição → "guardar minha árvore" (Google ou link mágico). Perfis no aparelho com PIN opcional (celular compartilhado, violência doméstica). Nunca um "perfil familiar" que mostre emoções de outro adulto. |
| C16 | **Stack "obrigatória"** | `arquitetura.md`: Zustand, TanStack Query, AI SDK, next-intl. Prompt mestre e b: só quando necessário. | Prevalecem o prompt mestre e b. Fora do MVP: Zustand, TanStack Query, AI SDK/`packages/ai`, Motion, next-intl. Três packages (`db`, `core`, `ui`). Serwist **[V]**. Driver Neon com transação no ledger **[V]**. |
| C17 | **Níveis com nome** | Histórico: Semente → Legado. d2, hb: soam como estatura espiritual. r: soam como avaliação pessoal. e: meritocracia. | **Sem níveis nomeados.** XP aparece só no fim da lição e no perfil. "Mentor" é um papel concedido por critério, não um nível. |
| C18 | **Estudo bíblico com XP no MVP** | d2, u, hb, hb1 a hb4: compreensão do texto pode gerar XP. b, u (LGPD): registro de lição de fé revela convicção religiosa por inferência. u: a alternativa conservadora (tudo fora da economia) também é aceitável. | **No MVP, a camada de fé é local:** as perguntas de compreensão dão feedback imediato no aparelho, sem envio e sem XP. Isso elimina a inferência de religião e mantém o "mesmo XP para quem oculta a fé" (hb). **Fase 2:** trilha bíblica de 13 semanas com XP por compreensão (nunca Seeds), com consentimento explícito e análise LGPD própria. *Custo aceito:* quem estuda a Bíblia no MVP não "ganha" por isso. Teologicamente é coerente (d2, Lc 15), e o fundador precisa aceitar de propósito. |
| C19 | **Descoberta antes ou depois do build** | a, c, h: antes. b: o build pode começar. | **Em paralelo.** Fundação técnica não depende das entrevistas; conteúdo de produção e piloto dependem. Nenhum conteúdo é escrito para produção antes de pelo menos 15 entrevistas. |
| C20 | **Missão autodeclarada** | j: verificar processo. d3: autodeclaração premiada cria o anel de Giges. a: métrica central. | Como a missão não paga, a autodeclaração vira **dado de aprendizagem**, honesto porque não tem prêmio. "Tentei" faz a raiz crescer igual a "Fiz" (c), para não incentivar a mentira. A métrica é agregada e interna. |
| C21 | **Perdão no MVP** | Fundador: "perdoar mais" (desejo pessoal). Histórico: semana de perdão; Ef 4:32. v1: dia 16. r: tirar do MVP; maior risco ético. q, u, hb: distinções obrigatórias e alternativa não enviada. | **Perdão fora do MVP.** Entra na fase 2 como unidade própria, com revisão conjunta de psicólogo e teólogo, as distinções de I22 na primeira tela e exercícios só com ofensas de baixa gravidade (r §5). No MVP fica a outra metade do arco: **reconhecer o próprio erro** (Jacó) e **reparar** (Zaqueu), sempre com carta não enviada e cláusula de segurança. |
| C22 | **Detecção de risco em texto livre** | v1: detecção local por lista revisada. r: nenhuma regra por palavra-chave detecta risco; camada 5 só com IA, e não no MVP. | **Removida.** No lugar: botão de ajuda sempre visível, rodapé fixo nas lições de emoção e relação, avisos antes de lições sensíveis e **check-in opcional por botões**, em que a opção "estou pensando em me machucar" leva direto à tela de ajuda, sem armazenar nada. Os prompts do caderno local evitam perguntas que provoquem revelação (I12). |
| C23 | **Múltipla escolha para ética** | Prompt: questões corrigidas no servidor. t: pergunta de valor com gabarito ensina a adivinhar o que o app quer (Eruvin 13b). d3: aporia, deliberação, meio-termo. q: testes de julgamento situacional. | Dois tipos: **`knowledge`** (corrigível) e **`discernment`** (sem gabarito, apresenta posições e razões e, quando cabe, consequências prováveis). Os testes de julgamento situacional de q (assertivo × agressivo × passivo) são `knowledge` **só** quando o critério é técnico e foi validado com 5 a 10 pessoas do público (q §8.4). Questões de valor são sempre `discernment`. |
| C24 | **Premiar domínio ou esforço** | Prompt: domínio demonstrado = 50 XP. t: "conforme o esforço, a recompensa" (Avot 5:23); hoje o modelo premia quem já sabe. p: Elo por competência, domínio em ≥2 sessões. | **XP igual por lição concluída e por revisão espaçada feita**, sem bônus por perfeição. O domínio aparece como **folha**, não como pontuação extra. Domínio no MVP = acerto em 2 sessões espaçadas (regra simples). Elo por competência na fase 2, calibrado com os dados do piloto. |
| C25 | **Linha cristológica no fim das lições do AT** | hb4: fechar toda lição com um gesto de Jesus. t, hb1, hb: o AT deve ser lido primeiro na tradição de Israel; a linha fixa transforma a Escritura judaica em prefácio. | Adoto hb: nas lições do NT, a linha é natural. Nas do AT, a leitura cristã fica no bloco "Outras vozes", rotulada e aberta por quem quiser, ao lado da leitura judaica. |
| C26 | **Fariseu e publicano** | d2 usa Lc 18:9-14 contra a gamificação de estatura espiritual. t: "fariseu" como insulto deforma a tradição judaica; Paulo se diz fariseu (At 22:3; Fp 3:5). | A parábola pode ser usada, porque o texto é canônico. A regra editorial é nunca usar "fariseu" como sinônimo genérico de hipócrita e incluir nota de contexto quando o termo aparecer (I29). |
| C27 | **Cálculo mental e "treino cerebral"** | Conversa de origem: diagnóstico de 12 questões de nível universitário, 30 min por dia, Soroban, Trachtenberg, "matemática védica". p: começar em numeracia funcional; transferência distante não se sustenta; cronômetro desligado. | Adoto p integralmente. O diagnóstico original vira **teto**, não piso. Soroban e Trachtenberg só como desafios opcionais, com o porquê algébrico. "Matemática védica" vira "atalhos algébricos", o que também cumpre a política de fontes. Nenhuma alegação de QI. |
| C28 | **PNL** | Pedido original: "doutor em PNL". q: não há doutorado; a marca associa o app ao coaching de "reprogramação". | A trilha se chama "Comunicação e Relações". O conteúdo útil entra com a fonte de melhor evidência (TCC, Entrevista Motivacional, CNV como método prático, Gottman, Fisher e Ury). A PNL vira lição de pensamento crítico na trilha de proteção (fase 2). |
| C29 | **Estoicos para o pobre** | d3: dicotomia do controle e *askesis* gradual. e: risco de resignação. r: suprimir emoção mantém a emoção. | Os estoicos entram **como método** (decisão do fundador), sempre em par com direitos e com o círculo "o que depende de mim, e o que depende de nós?". A *askesis* física passa por revisão médica. Fica proibida a linguagem de "dominar" ou "eliminar" emoções (r §3.3). |
| C30 | **Jejum** | d3: *askesis*. Tradição bíblica: jejum. u: só jejum de telas; Is 58. i, l: insegurança alimentar e risco clínico. | **O app não propõe jejum alimentar** (I8). A pausa de telas é uma prática de fé (sem registro) ou uma missão secular ("pausa de telas, inclusive deste app"), e o tempo liberado vai para alguém (Is 58:6-7). |
| C31 | **Nome da escola bíblica** | Pedido: "Escola dos Heróis da Fé". hb: Hb 11-12 fala de "testemunhas", e a lição deve dizer "gente comum, que caiu e foi buscada"; alternativa: "Gente que voltou". | Uso **"Gente que voltou"** como nome de trabalho, porque descreve o arco sem prometer heroísmo. O nome final vai para teste com usuários **[F]**. |

---

## 3. Módulos, domínios e como se conectam

### 3.1 Princípio de corte

A fronteira entre módulos não segue a taxonomia de DDD. Ela segue **onde o dado pode morar**:
- **Servidor:** só o necessário para aprender, recompensar com segurança e medir de forma agregada.
- **Aparelho:** tudo o que é íntimo (emoção, saúde, fé, reflexão, relações).

Isso transforma a LGPD (b, i, r, u, d2) em arquitetura, e não só em política.

### 3.2 Módulos

| Módulo | Onde roda | Responsabilidade | Entidades-chave (MVP) |
|---|---|---|---|
| **identity** | servidor | Conta, visitante → conta, papéis, consentimentos versionados, exportação e exclusão; bloqueio de menor de 18 | `user`, `session`, `account`, `profile` (apelido, ≥18 declarado, modo de dados, tamanho de letra, modo calmo), `role_assignment`, `consent` |
| **content** | servidor + CDN | Fontes, referências, trilhas, lições, missões, versões imutáveis, revisão por domínio, publicação de packs | `source` (`tradition`, `license`, `translator`, `numbering_edition`), `reference` (`book/chapter/verse`, `he_numbering`; ou `tractate/folio`, `mishna`), `concept`, `concept_relation` (`inspira`, `analogia_parcial`, `diverge_de`), `competency`, `path → unit → lesson → block → activity → item`, `item_template` (+ `seed`), `mission` (`religious_component: none \| optional`, `variants`), `content_version` (`regime`, `confessional`, `layer`, `review_domains`, `evidence_level`, `sensitive_flags`, `promise_disclaimer`, `review_due_at`), `review`, `lesson_pack` |
| **learning** | servidor | Tentativas idempotentes, recorreção por seed, domínio por competência, revisão espaçada, pré/pós, status de missão | `attempt` (UUIDv7 do cliente), `answer` (só de `knowledge`), `competency_mastery`, `mission_log` (status `fiz/tentei/nao_deu`, **sem texto**, só para `religious_component` do componente secular), `assessment_item_result`, `learning_event` (outbox) |
| **economy** | servidor | Ledger XP/Seeds; regras versionadas com *gates*; tetos; loja atrás de flag; **projeção da árvore** (água, raízes, folhas) | `ledger_entry`, `balance`, `reward_rule` (`allowed_regimes`, `allowed_activity_kinds`), `reward_grant`, `tree_state` (projeção de `competency_mastery` + `mission_log`), `product` (tipo `oportunidade` ou `cosmetico`), `order`, `entitlement` |
| **insights** | servidor | Eventos agregáveis sem conteúdo, sem fé e sem saúde; painel de turma (k≥5); reconciliação do ledger | `product_event`, `cohort`, views de métricas |
| **cuidado** | **aparelho** (texto empacotado no app shell) | Tela "Preciso de ajuda agora", "Sair agora", check-in por botões, blocos de `sensitive_flags`, autotriagem de movimento | Nada persiste no servidor, exceto um contador anônimo de "ajuda exibida" |
| **espaço pessoal** | **aparelho** (IndexedDB) | Caderno, fechar o dia, mapa de apoio, resposta aberta do dia 1, **camada de fé** (histórias lidas, respostas locais, práticas, Jardim), preferência "ocultar fé" | Exportação manual; PIN opcional por perfil; apagar tudo com um toque |

Ficam fora do MVP: Habits (vira `mission` recorrente na fase 2), Body (`exercise`, `workout_session`, `screening_result` de j, na fase 2), Community digital, AI Mentor, Floresta/SocialImpact, trilha judaica.

### 3.3 Diagrama

```mermaid
flowchart TB
  subgraph Device["Celular (PWA, Android de entrada, offline)"]
    UI["UI: Hoje · Aprender · Minha Árvore · Eu<br/>TTS, letra grande, alvos de 48px, modo calmo"]
    SW["Service Worker<br/>cache de lesson_packs por hash"]
    Q["Fila offline de tentativas e status de missão<br/>(idempotency key)"]
    GEN["core/items: gerador template+seed<br/>feedback offline"]
    subgraph Local["Só no aparelho (nunca vai ao servidor)"]
      FE["Camada de fé<br/>Gente que voltou · práticas · Jardim<br/>(visível por padrão, ocultável)"]
      ESP["Espaço pessoal<br/>caderno · fechar o dia · mapa de apoio"]
      CUI["Cuidado<br/>Preciso de ajuda · Sair agora · check-in por botões<br/>blocos de sensitive_flags"]
    end
    UI --- SW
    UI --- Q
    UI --- GEN
    UI --- Local
  end

  subgraph Repo["Conteúdo como código"]
    YAML["YAML/MDX + Zod<br/>regime · activity_kind · tradition · layer<br/>sensitive_flags · religious_component · referências"]
    CI["CI: assinatura do revisor por domínio<br/>palavras proibidas · gates de recompensa<br/>orçamento de bundle"]
    PREV["Preview Vercel<br/>revisores leem no celular"]
    YAML --> CI --> PREV
  end

  subgraph Server["apps/web: Route Handlers / Server Actions"]
    ID["identity<br/>visitante→conta · consent · 18+"]
    CT["content<br/>versões imutáveis · revisão · packs"]
    LE["learning<br/>tentativa · recorreção por seed · domínio · revisão · pré/pós · status de missão"]
    EC["economy<br/>ledger XP/Seeds · gates por regime · tetos<br/>árvore: água/raízes/folhas · loja (flag)"]
    IN["insights<br/>eventos agregados · turma k≥5 · reconciliação"]
  end

  PG[("PostgreSQL (Neon)<br/>schemas: identity · content · learning · economy · insights")]
  CDN["CDN: lesson_pack/{hash}.json<br/>(inclui camada de fé para todos)"]

  CI -->|import idempotente no deploy| CT
  CT -->|publica| CDN
  SW -->|GET| CDN
  Q -->|POST em lote| LE
  LE -->|learning_event + regime + activity_kind| EC
  LE -->|evento sem conteúdo| IN
  EC -->|XP · saldo · árvore| UI
  CT -.->|textos de ajuda no build| CUI
```

Ponto de desenho importante: **a camada de fé vai no mesmo pack para todo mundo.** Assim, baixar o pack não revela nada. O que a pessoa lê, responde e pratica fica no aparelho.

### 3.4 Regras de conexão (verificáveis por lint e teste)

1. `economy` não conhece pedagogia. Recebe fatos (`lesson_completed`, `review_done`, `mastery_reached`, `mission_status`) **com `regime`, `activity_kind` e `confessional` carimbados pelo content**. Testes falham se: (a) alguma regra de SEED aceitar `regime ≠ techne`; (b) alguma regra de XP ou SEED aceitar `contemplative_practice`, `discernment`, conteúdo `confessional` ou origem `mission`; (c) alguma regra ler `mission.religious_component` (hb2).
2. `learning` nunca recebe texto livre nem resposta de `discernment`. `mission_log` guarda só o status.
3. `insights` nunca recebe evento de conteúdo `confessional`, de `ethos` com identificador de usuário, nem de saúde.
4. O módulo Cuidado funciona sem rede e sem login. Seus textos são empacotados no app shell, não num pack opcional. Um teste E2E do fluxo check-in → tela de ajuda roda no CI (r).
5. Os blocos de `sensitive_flags` e `promise_disclaimer` são renderizados pelo sistema. O CI rejeita uma lição com milagre de cura ou provisão sem `promise_disclaimer` e uma lição de perdão sem as distinções de I22.
6. Fronteiras de import impostas por lint (b). `core/<módulo>/domain` não importa Next nem Drizzle. `core/items` (gerador e corretor) é puro e coberto por testes de propriedade (p).
7. Um teste E2E inspeciona a rede e falha se alguma requisição carregar texto do Espaço pessoal ou da camada de fé.

---

## 4. Currículo do MVP: trilha "Renovar a Mente" (21 dias)

### 4.1 Formato de um dia

| Bloco | Duração | Regime / tipo | Registro |
|---|---|---|---|
| **Microlição prática**: 1 conceito, áudio, uma ideia por tela, exemplo resolvido para iniciantes (p) | 2–3 min | technē ou ēthos | tentativa no servidor |
| **Prática**: 3 a 5 itens `knowledge` com feedback explicado e "Não sei", + 1 revisão espaçada; em ēthos, 1 item `discernment` quando couber | 2 min | idem | idem (exceto `discernment`) |
| **Missão** fora da tela, com variante sem custo e sem contato obrigatório; "Fiz / Tentei / Não deu" | — | — | só o status → raízes |
| **Gente que voltou** (camada de fé, ocultável): contexto em 2–3 frases → texto curto com referência → a virada, incluindo a queda → 2 perguntas de compreensão (feedback local) → "Outras vozes" (judaica e cristã, rotuladas, opcional) → 1 pergunta de reflexão (não salva) → ponte com a lição do dia (hb §4) | 3–5 min | estudo de fé | **local** |
| **Prática de fé** (quando houver): Parar e ouvir, Revisar o dia ou Descanso possível (u), sempre com versão reflexiva lado a lado | 2–5 min | prática de fé | **local**, nada |
| **Fechar o dia** (opcional): 3 perguntas (o que aprendi, o que fiz, o que levo amanhã), na forma do Examen curto (u), do exame de Sêneca (d3) ou do *cheshbon hanefesh* (d1); modo curto sem o passo da culpa (escrupulosidade, u §6.1) | 2 min | ēthos ou fé | local |

Rodapé fixo nas lições de emoção e relação (r, q). Bloco de proteção automático quando houver `sensitive_flags` (hb). O versículo nunca é usado em lição de saúde como se fosse alegação.

### 4.2 Grade

Legenda: **$** dinheiro e proteção · **M** mente e números · **E** emoções e comunicação · **C** corpo e saúde · **A** comida acessível · **D** direitos e acessos. Revisor obrigatório entre colchetes. ⚠ = `sensitive_flags`. Todas as histórias passam por biblista católico e evangélico; as "Outras vozes" judaicas, por educador judeu.

**Semana 1: Despertar. Olhar a vida como ela é ("ser encontrado")**

| Dia | Lição prática | Eixos | Regime | Missão (com variante sem custo) | Gente que voltou / prática (camada de fé) |
|---|---|---|---|---|---|
| 1 | Contas de cabeça: valor posicional, troco, compensação (questões 1–5 de p, como aquecimento e pré-teste) | M | technē [educador matemático] | Calcular o troco antes do caixa, ou com um folheto em casa | **Abraão** (Gn 12:1-4): sair sem ver o caminho inteiro; quem tem fé também tem medo. Abertura com Rm 12:1-2. Prática: *Parar e ouvir*, 2 min (Sl 46:10) |
| 2 | Para onde vai meu dinheiro: anotar gastos, raciocínio inverso (questão 8 de p) | $ M | technē [finanças] | Anotar todos os gastos de um dia | **José** (Gn 41:33-36): guardar nos anos bons, mesmo R$ 1. `promise_disclaimer`: o texto narra; não é promessa |
| 3 | Para que servem as emoções; dar nome e intensidade (r, dias 1–2) | E | ēthos [psicólogo CRP] | Perceber uma emoção hoje e só nomeá-la | **Agar** ⚠`abuso_poder` (Gn 16:7-13): "Tu és Deus que me vê"; a mulher invisível é vista |
| 4 | Golpes de Pix e do falso parente + lógica condicional: "se… então" não é "então… se" (questão 9 de p) | $ D M | technē [finanças] | Combinar uma palavra-senha com a família | **Amós** (Am 8:4-6): a balança enganosa; o leitor é o defendido, não o acusado (hb3) |
| 5 | Seu corpo, sua casa: UBS, UPA, SAMU 192, CAPS e a tela "Preciso de ajuda" | C D | technē [médico] | Descobrir e anotar a sua UBS; salvar o 188 no celular (opcional) | — (sem texto bíblico em lição de saúde) |
| 6 | **Pensamento não é fato**: fato, lembrança, medo ou suposição; ler uma mensagem com 3 perguntas (q unidade 1; r dia 4) | E M D | ēthos [psicólogo] | Checar uma mensagem recebida: quem diz, qual a fonte, o que ganha | Fp 4:8, rotulado como tradição e não como técnica |
| 7 | **Descanso possível** + revisão leve opcional + **círculo semanal** ("o que é ser livre?") | — | — | Marcar um bloco de descanso, do tamanho possível (pode fechar o Evolum também); conversar sobre a semana com alguém | Prática: *Descanso possível* (Dt 5:12-15; Mc 2:27) |

**Semana 2: Construir. Fidelidade no pequeno**

| Dia | Lição prática | Eixos | Regime | Missão | Camada de fé |
|---|---|---|---|---|---|
| 8 | Porcentagem e desconto; preço por quilo (questões 6–7 de p) | M A $ | technē [educador matemático] | Comparar o preço por quilo de dois itens no mercado ou num folheto | **Isaque** (Gn 26:17-22): cavar outro poço; mansidão não é passividade |
| 9 | Juros e parcelado: quanto custa a dívida (questão 10 de p; CET) | $ M | technē [finanças] | Descobrir os juros de uma conta ou cartão que você tem | **Neemias** (Ne 5:1-13): juros abusivos também são injustiça; orar e agir |
| 10 | Comida de verdade: classificação por grau de processamento (Guia Alimentar para a População Brasileira **[V]**) | A | technē [nutricionista CRN] | Classificar 5 itens da despensa, sem foto nem registro | — |
| 11 | Sono possível (turno, casa cheia, ônibus) | C | technē [médico] | Escolher um horário para deitar ou deixar o celular longe da cama por uma noite | **Elias** ⚠`suicidio` (1 Rs 19:3-8): depois da vitória, o vazio; primeiro sono e comida, depois a voz. **Só vai ao ar com assinatura do psicólogo e bloco CVV**; sem isso, a camada fica vazia neste dia |
| 12 | **Pausa antes de responder**: agressivo, passivo, assertivo; "eu sinto… quando… eu preciso…" (q unidade 2; r dia 6) | E | ēthos [psicólogo] | Usar a pausa uma vez num momento de tensão | Tg 1:19; Pv 16:32. **Moisés** (Êx 18:13-24): aceitar conselho e limite |
| 13 | Movimento seguro: qualquer movimento conta, regras de parada, autotriagem local | C | technē [CREF + médico] | Caminhar 10 min, **ou** marchar no lugar, **ou** alongar 5 min; ninguém perde por escolher o mais leve | — |
| 14 | **Descanso** + círculo ("o que depende de mim, e o que depende de nós?": dicotomia do controle como método, d3, junto com Ne 5, ação coletiva) | E D | ēthos | Levar a pergunta para alguém | Prática: *Revisar o dia* (Examen curto, u) |

**Semana 3: Voltar e multiplicar**

| Dia | Lição prática | Eixos | Regime | Missão | Camada de fé |
|---|---|---|---|---|---|
| 15 | **Medo e evitação**: um passo pequeno; abrir a carta que dá medo (r dia 5) | E $ | ēthos [psicólogo] | Abrir um boleto ou carta adiada, **ou** dar um passo minúsculo em algo que vem evitando (não traumático) | **Ezequias** (2 Rs 19:14): abrir a carta diante de Deus. 2 Tm 1:7, com o aviso fixo "ansiedade não é falta de fé" |
| 16 | **Dar nome ao próprio erro**: culpa × vergonha; pedir desculpas sem "mas" (substitui o perdão da v1) | E | ēthos [psicólogo + teólogo, juntos] ⚠`perdao_violencia` | Escrever, **sem enviar**, a alguém que você feriu, dizendo o que fez sem se justificar. Se a pessoa for perigosa para você, a missão é só escrever | **Jacó** (Gn 32:24-31; 33:4): dizer o próprio nome; sair mancando (modelo pronto em hb §4) |
| 17 | Dívidas: listar, renegociar, onde buscar ajuda (Procon, Defensoria; Lei 14.181/2021, do superendividamento **[V jurídico]**) | $ D | technē [finanças + jurídico] | Listar as dívidas com valor, prazo e juros | **Zaqueu** (Lc 19:1-10): chamado pelo nome antes de mudar; o arrependimento mexe no bolso. `promise_disclaimer` |
| 18 | Direitos e acessos: CRAS/CadÚnico, Farmácia Popular, restaurante popular, alimentação escolar (curadoria por território) | D A C | technē [assistente social + jurídico] | Descobrir um equipamento público perto de você | **Rute e Boaz** (Rt 2:2-3, 15-16): a lei que protege o pobre (Lv 19:9-10); ajudar sem humilhar |
| 19 | Feijão da semana: cozinhar em lote, variantes sem geladeira e com pouco gás | A | technē [nutricionista] | Cozinhar feijão para mais de um dia (ou a versão sem geladeira) | — |
| 20 | **Caso de deliberação** (`discernment`): "renda fácil", agiota ou empréstimo com a família + **ensinar alguém** | $ E | ēthos + technē | Ensinar uma conta, um golpe ou uma receita a alguém (missão "com alguém", t) | **Pedro** (Lc 22:31-32, 61-62; Jo 21:15-17): restaurado na mesma cena da queda e enviado para "fortalecer os irmãos" |
| 21 | Revisão + pós-teste (os mesmos itens dos dias 1–2, em forma paralela, p) + "o que mudou fora do app?" (local) + mapa de apoio (local, r dia 7) + **formatura**: próxima trilha **ou** seguir sem o app | todos | — | Ler de novo a resposta aberta do dia 1 | **A árvore junto às águas** (Jr 17:7-8; Sl 1:3; Ap 22:2): por que o Evolum é uma árvore. "Outras vozes": Avot 3:17 (judaica, rotulada) e Jo 15:4-5 (cristã) |

### 4.3 Balanço e regras do currículo

- **Distribuição:** números em 6 dias (1, 2, 4, 8, 9, 20); dinheiro e proteção em 8; emoções e comunicação em 6 (3, 6, 12, 15, 16, 20), mais os 3 círculos; corpo e saúde em 4 (5, 11, 13, 18); comida em 4 (8, 10, 18, 19); direitos e acessos em 8. Camada de fé em 17 dos 21 dias, com 13 histórias (Abraão, José, Agar, Amós, Isaque, Neemias, Elias, Moisés, Ezequias, Jacó, Zaqueu, Rute, Pedro) mais a síntese de Jr 17, 3 práticas contemplativas e só **2 protagonistas mulheres** (Agar, Rute), o que é pouco. Na fase 2, entram Ana, Débora, Ester, Maria, Tabita e Madalena (hb).
- **Gate de publicação:** os dias 3, 5, 6, 10–13, 15–18 só vão ao ar com o revisor habilitado assinado. **Há substitutos prontos** (mais numeracia, orçamento mensal, leitura de conta de luz, preço por unidade). A trilha nunca publica saúde ou emoção sem assinatura (I14).
- **Teste estrutural do editorial** (e, t), como checklist obrigatório em toda lição de comportamento: (1) continua verdadeira e respeitosa para o leitor mais pobre? (2) reconhece os limites que não dependem da pessoa? (3) aponta um caminho coletivo ou institucional? (4) "farinha e Torá": se fala de esforço ou contentamento, trata da necessidade material na mesma unidade?
- **Versículos e histórias:** só de tradução licenciada **[V]**, conferidos por pessoa, nunca gerados por IA. Os versículos marcados na v1 com **[V]** (Pv 22:7, Ef 4:26, Pv 3:5-6) saíram da grade. Lista de textos que nunca viram "Deus promete isso a você": Gn 50:20, Js 1:9, Jr 29:11, Fp 4:13, 2 Rs 4:1-7, Jó 42:10, Ml 3:10 (hb §5.1).
- **Linguagem a corrigir** (r §3.3, u, q): nada de "domine seus medos", "combater a raiva", "não lembrar do passado", "neuroplasticidade", "mindfulness cristão", "reprogramar a mente".
- **Fatia de 7 dias para o build:** dias **1, 2, 3, 4, 6, 7 e 8**. Ela exercita todos os mecanismos (technē numérica com motor de templates, finanças, ēthos com psicólogo, descanso e círculo, camada de fé com bloco de `sensitive_flags` em Agar e `promise_disclaimer` em José) e não depende de médico nem de nutricionista. O dia 5 entra assim que o médico assinar.

### 4.4 Depois do dia 21 (para orientar o conteúdo, não o build)

Trilhas da fase 2, todas com o mesmo formato e as mesmas regras: **Mente e Números** (N0–N4 de p, com Elo), **Comunicação e Relações** (8 unidades de q), **Entender o que sinto** (r, incluindo culpa e vergonha, luto, autocompaixão e, por último, perdão), **Gente que voltou** completa (39 histórias + síntese em 13 semanas, hb), **Práticas** (as 7 de u, como "regra de vida" escolhida pela pessoa), **Corpo** (j), **Comida** (l), **Direitos e acessos** (por território) e **Proteção** (golpes, PNL como mito, exploração financeira, inclusive religiosa, com tato: Amós e Neemias, hb).

---

## 5. Escopo do MVP e fases

### 5.1 Fase 0: escuta e fundação (6 a 8 semanas, em paralelo)

**Pessoas e decisões (não é software):**
- 15 a 30 entrevistas e 2 rodadas de teste de protótipo com 5 pessoas cada, incluindo não cristãos, evangélicos e católicos, idosos e pessoas com pouca leitura (a, c, h, u). Validar: celular, dados, tempo, leitura, **canal** (igreja? ONG? CRAS? WhatsApp?), termos (XP, moeda, trilha, missão, árvore, "Gente que voltou"). As perguntas "isso parece igreja? parece golpe?" e "a prática te deixou mais em paz ou mais cobrado?" (u) são obrigatórias.
- **Painel de revisores com nome de pessoa** (11 papéis): biblista católico; biblista evangélico; pastor ou agente pastoral com experiência em periferia; educador judeu (com veto sobre conteúdo judaico); psicólogo com CRP; médico; nutricionista com CRN; profissional de educação física com CREF; educador matemático com experiência em EJA; assistente social; finanças e jurídico. Mais **pessoas do público-alvo**.
- **Consulta rabínica** sobre o escopo do conteúdo judaico (t §6.3).
- **Licença da tradução bíblica** (ARA, NVI, NAA e NTLH têm dono; a viabilidade de uma Almeida em domínio público é **[V]**). Sem isso, a camada de fé não vai ao ar. **É o item de maior risco de bloqueio do MVP.**
- Jurídico: LGPD (fé, saúde e emoção como dado sensível), ANVISA RDC 657/2022 **[V]**, CREF, Lei 5.768/1971 para prêmios **[V]**, CFP 11/2018 **[V]**, Lei 15.211/2025 **[V]**, INPI e marca, licenças de OBMEP e Sefaria **[V]**.
- Decisões do fundador da §7, registradas por escrito.
- Teste de TTS pt-BR em 3 aparelhos de entrada reais.

**Software (não depende das entrevistas):** repositório (Turborepo, `apps/web`, `packages/{db,core,ui}`), CI com orçamento de bundle e gates editoriais, Postgres com 5 schemas, ledger com `REVOKE UPDATE/DELETE` e testes de concorrência contra Postgres real, auth com visitante, pipeline conteúdo-como-código → `lesson_pack` → CDN, **motor de itens template+seed** com testes de propriedade, tela de ajuda, service worker.

### 5.2 Fase 1: MVP e piloto de usabilidade

**Must (o piloto não valida sem isso):**
1. Modo visitante → primeira lição em cerca de 2 min **[H]** → conta Google ou link mágico; bloqueio de menor de 18; perfis no aparelho com PIN opcional.
2. Trilha "Renovar a Mente": fatia de 7 dias no build, 21 dias no piloto; quatro regimes; `knowledge` e `discernment`; TTS; letra grande; modo economia de dados.
3. Motor de itens com correção determinística, tentativa idempotente, recorreção no servidor, feedback explicado, revisão espaçada simples, pré/pós em forma paralela; cronômetro desligado.
4. Missão com "Fiz / Tentei / Não deu" (só o status vai ao servidor), variante sem custo e sem contato obrigatório.
5. Árvore: água dada, raízes por missão, folhas por domínio, Jardim local; sem regressão; lista acessível equivalente.
6. Constância semanal com hora escolhida, descanso semanal e retorno sem perda.
7. XP com ledger; gates de regime e de `activity_kind` testados.
8. **Camada de fé local**: "Gente que voltou" com os blocos de hb, 3 práticas de u, "ocultar fé" com um toque, `sensitive_flags` e `promise_disclaimer` gerados pelo sistema, tradução licenciada.
9. Espaço pessoal local: fechar o dia (com modo curto), caderno, mapa de apoio, resposta aberta do dia 1 devolvida no dia 21.
10. **Cuidado** (critério de aceite, não opcional, r): ajuda e "Sair agora" offline e sem login; rodapé fixo; avisos de conteúdo com opção de pular sem perda; check-in por botões com rota de crise; texto público dizendo que o Evolum não é terapia nem serviço de emergência e que ninguém monitora as respostas; teste E2E do fluxo de crise no CI.
11. Modo calmo.
12. Código de turma, roteiro de círculo semanal (PDF/áudio) e painel agregado (k≥5).
13. Instrumentação própria e agregada (§6.2); Sentry com scrubbing.
14. LGPD: termos simples, consentimento versionado, exportar e excluir conta.
15. PWA com cache de packs e fila offline; teste em aparelho de entrada com rede lenta.

**Should:** carteira e loja atrás de flag (A/B), com produtos do tipo "oportunidade"; compartilhar no WhatsApp por deep link; Web Push opt-in; desfazer compra em até 24h (c).

**Não entra:** admin com RBAC, níveis nomeados, perdão, sessões de treino guiadas, trilha bíblica com XP, Cabala, trilha judaica, IA, Floresta, benefícios reais, comunidade digital, menores, app nativo, i18n, contador de passos, câmera, escalas clínicas.

**Piloto de usabilidade:** n ≈ 60–100 **[H]**, 2 a 3 territórios com tipos diferentes de parceiro, 4 semanas. Objetivo: uso, retorno, consumo de dados, barreiras e percepção de pressão religiosa. Sem pretensão causal.

**Critérios de aceite técnicos, além dos do prompt mestre:** a lição funciona num Android de entrada em 3G simulado dentro do orçamento; uma tentativa offline sincroniza e paga uma única vez; o banco recusa saldo negativo e alteração no ledger; nenhuma regra paga Seeds fora de technē nem XP/Seeds por `contemplative_practice`, `discernment`, missão ou conteúdo confessional (teste automatizado); nenhuma requisição carrega texto do Espaço pessoal ou da camada de fé (teste E2E com inspeção de rede); o pack é idêntico para quem oculta ou não a fé.

### 5.3 Fase 2: piloto avaliativo e aprofundamento

- **Piloto com lista de espera randomizada** e três braços: só o app; app + círculo presencial; lista de espera. Pré-registro, limiares de go/no-go fixados antes (§7, D12) e avaliador independente (h, p). Escalas clínicas só dentro do estudo formal, com consentimento e protocolo para o item de suicídio (r).
- **Admin editorial** com RBAC: `author`; `reviewer:{biblical_catholic, biblical_evangelical, pastoral, jewish, mental_health, health, nutrition, physical, math_education, social_work, finance, legal}`; `publisher`; regra de dois pares; `review_due_at`; canal "achei um erro".
- Trilhas do §4.4. **Trilha bíblica com XP por compreensão** (nunca Seeds), com consentimento explícito e análise LGPD própria. **Perdão** com revisão conjunta.
- Elo por competência; Corpo com PAR-Q+ (licença **[V]**); Play Store via TWA; WhatsApp oficial com teto de gasto.
- **Plano de saída da gamificação** (t): depois da formatura, o modo calmo passa a ser sugerido por padrão **[H]**, e o perfil destaca raízes e "ensinou alguém", não XP.
- Decidir pelos dados: moeda sim ou não, nome final, efeito do círculo, nome da escola bíblica.

### 5.4 Fase 3: expansão condicionada

Trilha **"Ética dos Pais"** (Pirkei Avot, as 15 microlições de t) e "Conhecer a tradição judaica", só com autoria ou revisão judaica e o escopo aprovado na consulta rabínica. A Cabala só entra se essa consulta a admitir para não judeus, o que t considera improvável. Também nesta fase: pares e círculos digitais com moderação; mentor IA com guardrails testados por red team (sem simular pastor, rabino ou terapeuta; sem citar Talmud ou Bíblia sem recuperar de base revisada); benefícios reais e "Floresta" só com recurso garantido, critério de necessidade e revisão jurídica; menores com projeto próprio; jornada de 90 dias como trilha avançada.

---

## 6. Riscos principais e mitigação

### 6.1 Riscos

| # | Risco | Prob. | Impacto | Mitigação | Dono |
|---|---|---|---|---|---|
| R1 | **Gargalo editorial**: 11 papéis de revisor, e sem eles não há conteúdo | Alta | Alto | Uma trilha só; grade com substitutos; revisores nomeados na fase 0; orçar revisão antes de infraestrutura; revisão no preview, no celular | Fundador |
| R2 | **Tradução bíblica sem licença**: a camada de fé não vai ao ar | Média | Alto | Resolver na fase 0; plano B com tradução em domínio público **[V]** ou licença institucional | Fundador + jurídico |
| R3 | **Construir para o fundador, não para o público**: a origem é o plano pessoal de 90 dias de cálculo mental, com diagnóstico de nível universitário (p) | Alta | Alto | Fase 0 obrigatória; N0–N2; nenhum conteúdo de produção antes de 15 entrevistas; persona primária escrita | Produto |
| R4 | **Canal não validado**: igreja e WhatsApp são hipóteses do conselho | Alta | Alto | Validar na fase 0; código de turma; kit de círculo; mais de um tipo de parceiro | Fundador |
| R5 | **Efeito Mateus**: quem já tem mais é quem usa e progride | Alta | Alto | Áudio, 5 min, offline, círculos; métrica de equidade como guardrail; benefício por necessidade | Produto |
| R6 | **Ambiguidade de identidade**: proselitismo para laicos, sincretismo para cristãos, apropriação para judeus, "catolicismo" para evangélicos e vice-versa | Média-alta | Alto | Política de fontes (§1.2); fé ocultável sem custo; Cabala fora da estrutura; nomes simples; revisão católica e evangélica; teste com não cristãos | Fundador |
| R7 | **Antijudaísmo ou apropriação involuntários** (supersessionismo, "fariseu", símbolos, alvo de conversão) | Média | Alto | I6, I29; veto do educador judeu; consulta rabínica | Conteúdo |
| R8 | **Dano a pessoa vulnerável**: crise de saúde mental, perdão lido como obrigação de ficar com o agressor, escrupulosidade no Examen, trauma no silêncio, exercício em cardiopata, culpa alimentar | Média | Muito alto | Cuidado como critério de aceite; perdão fora do MVP; modo curto do Examen; olhos abertos como padrão; movimento em literacia; `sensitive_flags` | Conteúdo + psicólogo |
| R9 | **Teologia da prosperidade por contágio**: moeda "semente", histórias de provisão, "tudo posso" | Média | Alto | `promise_disclaimer`; lista de textos-promessa; nome da moeda testado; loja longe de qualquer texto de oferta | Conteúdo + produto |
| R10 | **Individualizar o estrutural** ("pobre por falta de disciplina ou de fé") | Média | Alto | Teste estrutural com "farinha e Torá"; direitos em toda semana; estoicos sempre com direitos | Conteúdo |
| R11 | **Citações inventadas** (Talmud apócrifo, estudos, versículos) | Média | Alto | I15; texto só de base verificada; `reference` obrigatória; marcas **[V]** dos pareceres conferidas antes de publicar | Conteúdo |
| R12 | **Retenção baixa** sem mecanismos compulsivos | Alta | Médio | Aceitar conscientemente; valor prático imediato; círculo; lembrete gentil; medir "voltou por escolha" | Produto |
| R13 | **App pesado ou caro em dados** | Alta se não medido | Alto | Orçamento de bundle no CI; packs por hash; TTS local; modo economia de dados | Engenharia |
| R14 | **LGPD por inferência** (fé, saúde, emoção) | Média | Alto | Camada de fé e Espaço pessoal locais; pack igual para todos; analytics agregado; fornecedores documentados **[V]** | Engenharia + jurídico |
| R15 | **Regulatório**: software como dispositivo médico, "terapia", exercício como prescrição, prêmio como promoção, ECA Digital | Média | Alto | Ficar em literacia e psicoeducação; texto "não é terapia"; 18+; nada de benefício real no MVP | Jurídico |
| R16 | **Capacidade do fundador** e dependência de uma pessoa só | Alta | Alto | Escopo enxuto; cofundador de conteúdo e comunidade **[F]**; conteúdo como código | Fundador |
| R17 | **Captura pelo financiador** (uma denominação ou um doador dominante) | Média | Médio-alto | Diversificação; independência editorial na constituição; I18 | Fundador |
| R18 | **Over-engineering** antes do primeiro usuário | Média | Médio | Corte de stack; 5 módulos; motor de itens só com 15–20 templates; nada de admin, IA ou comunidade digital no MVP | Engenharia |
| R19 | **"Mindfulness batizado"**: a oração reduzida a técnica de bem-estar | Média | Médio | Linguagem relacional (u §1.1); bloco "O que a ciência observa" separado; efeitos como fruto, não como meta | Conteúdo |

### 6.2 Métricas e guardrails

- **North Star:** aprendizes praticantes semanais, isto é, pessoas com pelo menos 3 lições **e** pelo menos 1 missão relatada (Fiz/Tentei) na semana (a).
- **Aprendizagem:** ganho pré/pós em formas paralelas; acerto na revisão D+7; itens de transferência (p, q).
- **Aplicação:** ações-chave relatadas (orçamento feito, juros verificados, dívida listada ou renegociada, golpe recusado, serviço público encontrado, ensinou alguém).
- **Autonomia e vínculo:** autoeficácia (escala validada em PT-BR **[V]**); conectou-se a uma comunidade ou serviço real; escolheu "seguir sem o app" na formatura; **queda da dependência do incentivo** (uso do modo calmo depois do dia 21, t).
- **Equidade (guardrail):** razão de retenção no D21 entre menor e maior escolaridade (h).
- **Dano (guardrail):** ajuda exibida (contador anônimo; um aumento pode ser bom sinal, r); relatos de culpa, cobrança ou pressão religiosa (pesquisa qualitativa); consumo de dados por sessão; tempo diário subindo sem ganho de aprendizagem.
- **Não usar como sucesso:** minutos de tela, sessões por dia, XP, saldo, tamanho da árvore e qualquer coisa sobre a camada de fé.

---

## 7. Decisões em aberto que só o fundador pode tomar

Ordenadas pelo quanto bloqueiam o resto. Para cada uma deixo minha recomendação, mas a decisão é dele.

| # | Decisão [F] | Opções | Recomendação | O que bloqueia |
|---|---|---|---|---|
| D1 | **Identidade**: ministério cristão que usa a educação, ou plataforma educacional de identidade cristã | (A) ministério; (B) plataforma pluralista; (C) cristão declarado, hospitalidade radical (d2) | (C), coerente com a decisão sobre fontes, com núcleo prático não confessional e fé ocultável sem custo | Funding, canais, conteúdo, onboarding |
| D2 | **Camada de fé visível por padrão ou opt-in** | padrão visível e ocultável (v2) / opt-in (v1) | Visível por padrão: a Bíblia é a fonte declarada, e ocultar custa um toque e nada de XP | Onboarding, UX |
| D3 | **Cabala**: (a) só como conteúdo da tradição judaica, com autoria judaica e após consulta rabínica; (b) nota histórica interna; (c) fora | — | (a) para o futuro e (b) agora; **nunca como estrutura**. Confirmar que a Árvore se apoia em Gn 2, Pv 3, Sl 1, Jr 17 e Ap 22 | Símbolo, modelo de dados, narrativa de origem |
| D4 | **A trilha judaica serve para conhecer a tradição judaica ou para enriquecer a leitura cristã?** (pergunta de t) | — | Conhecer a tradição, com voz própria; a leitura cristã fica em bloco separado. Misturar os dois é o caminho mais curto para a apropriação | Fase 3, governança |
| D5 | **Ubuntu** e outras filosofias não ocidentais como método | dentro como método / fora | Fora do MVP; reavaliar depois com o mesmo critério aplicado aos estoicos | Fontes |
| D6 | **Moeda**: existe no MVP? Com qual nome? | "Seeds", "Sementes", nome neutro, sem moeda | Ledger pronto, loja atrás de flag, nome sem carga religioso-financeira, loja de "oportunidades"; decisão final pelos dados do piloto | Critério de aceite do prompt mestre, UX |
| D7 | **Árvore com raízes feitas de ações** (t, hb3) e citação de Avot 3:17 | sim / não | Sim, como no §1.4, sem alerta de desequilíbrio; Avot 3:17 só no bloco judaico, com revisor judeu | Economia, UX |
| D8 | **O que é sucesso**: XP acumulado ou independência do incentivo (t) | — | Independência; a formatura e o "seguir sem o app" contam como sucesso | Métricas, plano de saída |
| D9 | **Perdão**: aceitar que fique fora do MVP, mesmo sendo um desejo pessoal do fundador | — | Sim. Entra na fase 2 com revisão conjunta | Currículo |
| D10 | **Nome da escola bíblica**: "Heróis da Fé", "Gente que voltou" ou outro | — | Testar com o público; recomendo "Gente que voltou" | Marca, conteúdo |
| D11 | **Escopo confessional da revisão**: um biblista católico e um evangélico? Pentecostal também? Declaração de fé mínima (credos)? | — | Credos ecumênicos como base mínima; revisão católica + evangélica (incluindo pentecostal) + pastor de periferia | Publicação de qualquer conteúdo de fé |
| D12 | **Critérios de go/no-go do piloto** (ativação, D21, ganho pré/pós, missões, equidade, relatos de pressão) | — | Fixar os limiares **antes** do piloto e publicar os resultados, inclusive os negativos | Fase 2 |
| D13 | **Núcleo laico para parceiros públicos** (CRAS, EJA, escolas) | sim / não / depois | Depois do piloto, com a arquitetura já pronta | Estratégia de canal |
| D14 | **Promessa pública e slogan** | manter "Transforme o mundo" / reescrever | Manter o slogan e reescrever a promessa ("Renove sua mente. Cuide da sua vida. Cuide de quem está perto. Não se conforme.") | Comunicação |
| D15 | **Estrutura jurídica**: associação/instituto ou empresa social | — | Decidir com advogado | Funding |
| D16 | **Política de financiamento** e teto de concentração por financiador | — | Adotar I18, independência editorial e teto **[H]** | Sustentabilidade |
| D17 | **Orçamento e tempo**: revisão, áudio humano, licença bíblica; cofundador de conteúdo e comunidade | — | Orçar revisão e licença antes de infraestrutura; buscar cofundador | Ritmo de tudo |
| D18 | **Nome "Evolum"**: INPI, domínio e lojas | — | Busca no INPI antes de qualquer material público | Marca |

---

## 8. A voz do agente 2 (D2, teólogo e pastor cristão), incluída a pedido

O D2 é o parecer que mais mudou o desenho do sistema, porque nomeou a tensão de origem: **graça × motor de desempenho × sincretismo simbólico**. Onde cada tese dele foi parar:

| Tese do D2 | Onde está no sistema |
|---|---|
| Rm 12:2 se lê com 12:1; a transformação é dom e cooperação (*metamorphousthe*, voz passiva) | §1.3 e §1.5; **água dada no dia 1** (C2); "transformar" é resultado, não etapa |
| O valor da pessoa vem antes do progresso | I4, I5; árvore sem regressão; sem níveis nomeados (C17) |
| Devoção fora de qualquer métrica (Mt 6:1-6) | Regime **prática de fé**: nada gerado, nada registrado no servidor (§1.4; regras de conexão 1 e 7) |
| Níveis "Transformador / Mentor / Legado" soam como estatura espiritual (Lc 18:9-14) | C17: sem níveis nomeados. Ressalva editorial: usar a parábola sem "fariseu" como insulto (C26) |
| "Semente" é jargão da teologia da prosperidade no Brasil | C5, R9, `promise_disclaimer`, D6 |
| Sefirot mapeadas em competências = sincretismo | C4: a Cabala sai da estrutura; a Árvore ganha lastro bíblico |
| Evangelizar sem manipular nem condicionar acesso; sem KPI de conversão | I1, I7; fé ocultável sem custo; métricas sem nada da camada de fé |
| O app não faz discípulos; o caminho é a comunidade real | C13: círculo semanal, código de turma, "conectou-se a uma comunidade ou serviço real" como métrica |
| Dia de descanso sem meta (Êx 20:8-11; Mc 2:27) | Dias 7 e 14; I4; prática "Descanso possível" |
| Governança teológica com nomes | §5.1, D11 |

**Onde divirjo do D2, e por quê:**
1. **Raízes "independentes de desempenho".** Concordo com o princípio, mas a forma vem de Jr 17:7-8, como hb propôs: o que é independente é a **água**, que é dada; as raízes crescem a partir dela, com a ação. Isso atende o D2 e o agente T ao mesmo tempo.
2. **"O estudo bíblico pode gerar XP."** Concordo no mérito (é compreensão, não piedade), mas adio para a fase 2 (C18). No MVP, o custo LGPD da inferência de religião e o valor de "mesmo XP para quem oculta a fé" pesam mais.

---

## 9. Entregáveis para os próximos agentes (guru, linguista/analista, engenheiro)

1. **ADRs a escrever:** quatro regimes e gates de recompensa (§1.4, §3.4); árvore água/raízes/folhas como projeção; política de fontes e campos `tradition`/`layer`; conteúdo como código com assinatura por domínio; motor de itens template+seed e gabarito no pack com recorreção; dado local × servidor (fé, emoção, saúde, reflexão; pack idêntico para todos); `sensitive_flags` e `promise_disclaimer` gerados pelo sistema; stack cortada e 5 módulos; visitante → conta; moeda atrás de flag e loja de oportunidades; tradução bíblica e licenças; IA fora do MVP; PNL fora como marca; práticas contemplativas fora da economia (u).
2. **Invariantes I1–I30** traduzidos em testes quando verificáveis por código (I1, I3, I5, I7, I11, I13, I14, I16, I17, I21 parcial, I23, I27, I28, I30) e em checklist de PR quando não forem.
3. **Schema de conteúdo** (Zod) com `regime`, `activity_kind`, `confessional`, `tradition`, `layer`, `review_domains`, `epistemic_basis`, `evidence_level`, `sensitive_flags`, `promise_disclaimer`, `review_due_at`, `references[]` (com numeração PT e hebraica) e `mission.variants` + `religious_component`.
4. **Roteiro editorial dos 21 dias** a partir da grade do §4.2, depois da fase 0, usando o modelo de lição de Jacó (hb §4) como gabarito da camada de fé, o modelo de microlição de q (§3.3) para comunicação e as 10 questões de p (§10) para o dia 1.
5. **Conferência de referências:** todas as marcas **[V]**, **[confirmar]** e **[verificar]** dos 21 pareceres entram numa planilha única de checagem antes de qualquer publicação. A tabela de correções do hb §8 já resolve 15 delas.

> **Síntese:** o Evolum fica coerente quando separa quatro coisas. O que se ensina (technē) pode ser medido e premiado com moderação. O que se pratica (ēthos) se convida e não se pontua. A Escritura que se estuda é oferecida a todos e não é medida. A oração não se registra. Por cima disso, a ação fora da tela vira raiz, e a graça vira água dada no primeiro dia. A decisão do fundador sobre as fontes dá ao símbolo uma base bíblica e tira do produto a pior contradição que ele tinha. O software disso é simples. O difícil é ouvir o público, nomear onze revisores e licenciar a tradução bíblica, e é aí que devem ir o tempo e o dinheiro iniciais.
