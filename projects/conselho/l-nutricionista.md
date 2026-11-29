# Parecer (l) — Nutricionista: trilha de Alimentação do EVOLUM

> Papel: nutricionista com foco em saúde pública e alimentação de baixo custo no Brasil.
> Base: `01-evolum-historico-resumido.md`, `02-evolum-prompt-claude.md`, `arquitetura.md` e trechos de `TodaAConversa.txt` sobre alimentação, hidratação e rotina (diagnóstico pessoal, cardápio, lista de compras, metas de água).
> Referência técnica principal: **Guia Alimentar para a População Brasileira** (Ministério da Saúde, 2ª edição, 2014) e **Guia Alimentar para Crianças Brasileiras Menores de 2 Anos** (Ministério da Saúde, 2019). Onde digo "hipótese", ainda falta validar.

---

## 1. Diagnóstico do que já existe na conversa

O que está bom:
- A conversa já recusa dietas extremas, jejum prolongado e suplementação sem justificativa, e propõe "alimentos comuns de supermercado". Isso é coerente com o Guia.
- O prato "metade verduras e legumes" vem com o aviso de que é "referência visual, não prescrição calórica". Também é bom.
- A conversa já diz que "benefícios essenciais, como alimentação, não deveriam depender exclusivamente do desempenho". Concordo, e isso precisa virar regra de produto.

Contradições e premissas fracas que precisam ser corrigidas antes de virar conteúdo:

1. **Mediterrânea/MIND como referência é incompatível com o público.** A primeira versão cita peixes, frutas vermelhas, castanhas e azeite. Para quem não tem renda, isso é caro, de difícil acesso e culturalmente estranho. A referência do produto deve ser o **Guia Alimentar brasileiro**, que parte da comida real do país (arroz, feijão, mandioca, milho, ovos, frutas e verduras da estação). Mediterrânea/MIND pode aparecer, no máximo, como curiosidade numa lição avançada, nunca como base.
2. **O cardápio e a lista de compras do piloto foram feitos para o fundador, que tem renda e geladeira.** Iogurte natural, azeite de oliva, aveia, carne bovina todo dia e 21 itens na lista não são o mínimo viável de uma família em insegurança alimentar. O piloto pessoal não serve de modelo para o público-alvo, e o próprio histórico já admite isso.
3. **Metas de água fixas (1,5 → 1,8 → 2,0 L) não devem ser regra do app.** A necessidade de água varia com o corpo, o clima, a atividade e a alimentação. Além disso, para algumas pessoas (insuficiência cardíaca ou renal com restrição de líquidos) "beba mais água" pode ser contraindicado. O app deve ensinar a observar sinais (sede, cor da urina, calor, esforço) e não impor litros.
4. **"Consumir frutas e vegetais diariamente" como compromisso marcável cria culpa quando falta dinheiro.** Para o público do EVOLUM, não ter comido fruta muitas vezes é falta de acesso, não falta de disciplina. A missão precisa ter opções que caibam em qualquer orçamento e uma resposta sem julgamento para "não consegui".
5. **Premissa implícita de que o usuário tem comida e só precisa escolher melhor.** Para parte do público-alvo, o problema principal é ter comida. Uma trilha só de "escolhas saudáveis" sem tratar de acesso (direitos, equipamentos públicos, compras com pouco dinheiro, aproveitamento) seria tecnicamente correta e socialmente cega.
6. **Conflito com a privacidade.** A constituição diz que dados de saúde são sensíveis e devem ser evitados no MVP. Uma trilha com "cuidados para diabetes, hipertensão e gestantes" tende a querer perguntar a condição de saúde da pessoa. Proposta: **conteúdo por escolha, não por perfil**. A pessoa abre a lição "Vivo com pressão alta" se quiser; o app não registra que ela tem pressão alta (registra só que a lição foi concluída, se tanto). Ver seção 9.

---

## 2. Princípios da trilha (não negociáveis)

1. **Comida é cultura, prazer e convivência, não só nutriente.** O Guia trata a alimentação dessa forma, e o EVOLUM deve fazer o mesmo.
2. **Regra de ouro do Guia:** prefira sempre alimentos in natura ou minimamente processados e preparações culinárias a alimentos ultraprocessados.
3. **Comida de verdade e barata primeiro:** arroz, feijão, ovos, mandioca, milho, batata, abóbora, banana, frutas e verduras da estação, sardinha, frango e miúdos quando der.
4. **Sem culpa, sem medo, sem "alimento proibido".** Ensinar a classificar e escolher, não moralizar. Ninguém é "bom" ou "ruim" pelo que comeu.
5. **Acesso antes de escolha.** Ensinar direitos e caminhos de acesso a alimento ao lado de nutrição.
6. **Educação, não prescrição.** O app não monta dieta individual, não calcula calorias, não prescreve suplemento, não trata doença.
7. **Encaminhar sempre que houver risco.** UBS/SUS, pré-natal, CRAS: o app aponta o caminho, não substitui o serviço.
8. **Ciência separada de tradição.** Se houver conteúdo bíblico (por exemplo, partilha do pão, jejum religioso), ele fica identificado como tradição, nunca como recomendação nutricional. Jejum religioso não deve ser incentivado como prática de saúde, e é preciso alertar quem tem diabetes, gestantes e pessoas com histórico de transtorno alimentar.

---

## 3. Base técnica: o que ensinar do Guia Alimentar

### 3.1 Classificação dos alimentos (classificação NOVA, usada pelo Guia)

| Grupo | Exemplos baratos | Mensagem |
|---|---|---|
| In natura / minimamente processados | arroz, feijão, ovos, mandioca, farinha de mandioca, milho, frutas, verduras, legumes, leite, frango, carne, peixe | Base da alimentação |
| Ingredientes culinários | óleo, sal, açúcar | Usar em pequenas quantidades ao cozinhar |
| Processados | pão francês, queijo, sardinha em lata, extrato de tomate | Limitar; usar como parte de refeições |
| Ultraprocessados | refrigerante, salgadinho de pacote, biscoito recheado, macarrão instantâneo, embutidos, suco em pó, nuggets | Evitar |

### 3.2 Os dez passos do Guia (base para microlições)
1. Fazer de alimentos in natura ou minimamente processados a base da alimentação.
2. Usar óleos, gorduras, sal e açúcar em pequenas quantidades.
3. Limitar alimentos processados.
4. Evitar alimentos ultraprocessados.
5. Comer com regularidade e atenção, em ambientes apropriados e, sempre que possível, com companhia.
6. Fazer compras em locais que ofertem variedade de alimentos in natura ou minimamente processados.
7. Desenvolver, exercitar e partilhar habilidades culinárias.
8. Planejar o uso do tempo para dar à alimentação o espaço que ela merece.
9. Dar preferência, quando fora de casa, a locais que servem refeições feitas na hora.
10. Ser crítico quanto a informações, orientações e mensagens sobre alimentação veiculadas em propagandas comerciais.

O passo 10 liga a trilha a **Cidadania e Proteção** (desinformação, golpes de "chá que emagrece", suplemento milagroso). É um ponto forte de integração entre escolas.

### 3.3 Rotulagem
Ensinar a ler a **lupa frontal** (alto em açúcar adicionado, gordura saturada, sódio) e a lista de ingredientes ("se tem nome que você não usaria na cozinha, provavelmente é ultraprocessado"). É uma habilidade prática, barata e verificável.

---

## 4. Alimentos acessíveis: a "despensa EVOLUM"

Não vou colocar preços: variam por região e mês, e o app não deve fixá-los. A lógica é custo por refeição e por porção, não por produto.

**Base (o que mais rende):**
- Arroz + feijão: combinação completa e barata. O feijão rende mais quando comprado cru e cozido em quantidade para congelar.
- Ovos: proteína de qualidade com custo por porção geralmente baixo.
- Raízes e tubérculos: mandioca, batata, batata-doce, inhame, conforme região.
- Farinha de mandioca, fubá e milho: energia barata e cultura regional (cuscuz, angu, polenta).

**Proteínas alternativas:** frango (partes mais baratas como coxa e sobrecoxa), miúdos (fígado, moela), sardinha em lata, carne moída de segunda, lentilha, grão-de-bico quando acessível.

**Frutas, verduras e legumes:** **da estação e da região**, que são mais baratos e melhores. Banana, laranja, mamão, melancia, abóbora, cenoura, repolho, couve, chuchu, tomate. Ensinar a usar talos, folhas e cascas quando forem comestíveis.

**Temperos naturais** (cebola, alho, cheiro-verde, colorau) no lugar de caldo em tabletes e temperos prontos, que costumam ter muito sódio.

**Hipótese a validar:** o app pode ter um calendário de safra por região. Isso exige uma fonte confiável (CEAGESP, Conab ou centrais de abastecimento locais publicam informações de sazonalidade) e revisão editorial. Não inventar o calendário.

---

## 5. Planejamento de compras com orçamento curto

Conteúdo prático, em microlições:
- **Listar antes de sair** e comprar o que a lista diz. Prioridade: base (arroz, feijão, ovos, raiz) → frutas e verduras da estação → o resto.
- **Preço por quilo ou por unidade**, não preço da embalagem. Lição de matemática aplicada que conecta com a escola de **Mente/Cálculo mental**.
- **Onde comprar:** feiras (inclusive no fim da feira), sacolões, atacarejos para itens secos, hortas comunitárias.
- **Cozinhar em lote:** feijão cozido para a semana, porcionado e congelado (se houver freezer; ver acessibilidade abaixo).
- **Aproveitamento integral e redução de desperdício:** sobras viram outra refeição (arroz de ontem vira bolinho; feijão vira tutu ou caldo).
- **Ultraprocessado como "falsa economia":** comparar o custo por refeição de um macarrão instantâneo com arroz + ovo. **Atenção:** nem sempre a comida de verdade é mais barata por caloria. Não prometer isso; ensinar a fazer a conta.

**Acesso e direitos** (lição obrigatória da trilha, não opcional):
- **CRAS** como porta de entrada para benefícios socioassistenciais.
- **Restaurantes populares, cozinhas comunitárias e bancos de alimentos**, onde existirem no município.
- **Alimentação escolar (PNAE)**: a criança tem direito à merenda.
- **Farmácia Popular** para medicamentos de diabetes e hipertensão.
- Os nomes, regras e valores de programas mudam com governos. O conteúdo precisa de **data de revisão** e de um responsável editorial (o Knowledge Engine já prevê isso). Não colocar valores de benefício no app.

**Restrições reais do público, que o conteúdo deve considerar:** sem geladeira ou freezer, gás de cozinha caro, cozinha compartilhada, morar sozinho ou com muitas pessoas, trabalho com horário irregular, falta de água tratada. Cada receita deve ter variantes "sem geladeira" e "com pouco gás" (por exemplo, panela de pressão para o feijão; deixar o feijão de molho reduz o tempo de cozimento).

---

## 6. Hidratação

- Água é a bebida principal. Sede, urina escura, calor e esforço físico são sinais para beber mais.
- **Não fixar litros como meta universal.** Ver item 1.3. Se houver meta, ela é escolhida pela pessoa, com aviso: "se você tem orientação médica para limitar líquidos (coração, rins), siga seu médico".
- Refrigerante, suco em pó e suco de caixinha não substituem água.
- **Água segura** é tema de saúde pública para esse público: filtrar e ferver quando a água não é tratada; limpar a caixa d'água. Higienizar frutas e verduras com água sanitária própria para alimentos, seguindo a diluição do rótulo. (Confirmar texto com fonte oficial da Anvisa ou do Ministério da Saúde antes de publicar.)
- Bebida alcoólica: informar riscos sem moralismo e encaminhar para CAPS AD/UBS quando houver dependência. Integra com a trilha de Emoções.

---

## 7. Ultraprocessados

- Ensinar a **reconhecer** (lista de ingredientes, lupa) e **por que evitar**: costumam ter muito açúcar, sal e gordura, são feitos para comermos mais do que precisamos e substituem refeições de verdade.
- Mostrar a **publicidade como estratégia**, especialmente a dirigida a crianças, com conexão ao pensamento crítico.
- **Sem terrorismo.** Quem come salgadinho não "envenenou" o filho. A mensagem é "troque aos poucos", com uma troca possível por vez (por exemplo, trocar o refrigerante diário por água ou suco de fruta feito em casa em alguns dias da semana).
- Não demonizar o pão francês nem o óleo: são processados ou ingredientes culinários, não ultraprocessados.

---

## 8. Cuidados por condição (conteúdo educativo, nunca conduta individual)

Regra geral para todas: **o app educa e encaminha; o plano é feito na UBS com médico, nutricionista ou enfermeiro.** Cada lição tem um bloco fixo "Procure a UBS se...".

**Diabetes**
- Educação: regularidade das refeições, preferir comida de verdade, cuidado com bebidas açucaradas e doces, fibra (feijão, verduras, frutas inteiras em vez de suco).
- Riscos que o app **não pode** provocar: sugerir jejum, cortar carboidrato por conta própria, mexer em horário de refeição sem considerar a medicação (há risco de hipoglicemia com insulina e alguns comprimidos). Nenhuma missão deve pedir "pule o lanche" ou "fique sem doce por 7 dias" para essa pessoa.
- Sinais de alerta (hipoglicemia e hiperglicemia) em linguagem simples, com encaminhamento. **Conteúdo precisa de revisão de médico ou nutricionista antes de publicar.**

**Hipertensão**
- Reduzir sal e alimentos com muito sódio (embutidos, temperos prontos em tablete, salgadinhos, macarrão instantâneo); temperar com ervas, alho e cebola.
- A OMS recomenda menos de 5 g de sal por dia para adultos. Ensinar o conceito ("cerca de uma colher de chá rasa por dia, somando tudo") apenas depois da revisão técnica, porque medidas caseiras variam.
- Não suspender remédio por conta própria; Farmácia Popular.

**Gestantes**
- O pré-natal no SUS é o lugar da orientação, incluindo a suplementação que a equipe indicar. O app reforça: "vá ao pré-natal", "não tome suplemento ou chá por conta própria".
- Segurança dos alimentos: carnes e ovos bem cozidos, higiene de frutas e verduras, evitar álcool.
- Sem metas de peso e sem restrição. **Revisão obrigatória por profissional.**

**Crianças** (o MVP é para adultos; conteúdo dirigido aos pais e cuidadores)
- Guia de menores de 2 anos: aleitamento materno exclusivo até os 6 meses e continuado até 2 anos ou mais; introdução de comida de verdade amassada (não batida no liquidificador) a partir dos 6 meses; **não oferecer açúcar nem ultraprocessados antes dos 2 anos**.
- Crianças maiores: comer em família, não usar comida como prêmio ou castigo, merenda escolar como direito.
- Nunca: dieta para criança, comentários sobre o peso da criança, metas de emagrecimento.

**Outras situações** que precisam de pelo menos um aviso: idosos (perda de apetite, dificuldade de mastigar), doença renal, alergias e intolerâncias, e **transtornos alimentares** (ver seção 9).

---

## 9. O que o app NÃO deve fazer

1. **Não montar dieta, cardápio individual ou plano para emagrecer.** Isso é atribuição de nutricionista, e fazer isso em escala sem avaliação é risco.
2. **Não contar calorias, macros ou "pontos" de comida.** Não pedir foto de prato, não ter "diário alimentar" com nota.
3. **Não pedir peso, IMC, medidas ou fotos do corpo**, e não ter metas de peso. Isso também protege a regra de minimização de dados sensíveis.
4. **Não premiar com Seeds/XP o "comer certo" autodeclarado** ("comi fruta hoje", "não tomei refrigerante"). Três motivos: (a) moraliza a comida e pune quem não tem acesso; (b) é trivialmente burlável e vira farming; (c) em pessoas vulneráveis, recompensar restrição alimentar pode alimentar transtornos alimentares. **Recompensar aprendizagem e prática de habilidades** (aprendeu a ler a lupa, fez uma lista de compras, cozinhou o feijão da semana), nunca ingestão ou restrição.
5. **Sem streak de alimentação** e sem perda de Seeds por "deslize".
6. **Não recomendar suplementos, chás emagrecedores, "detox", jejum intermitente ou dietas da moda.** Não vender nada disso na Loja, nem por patrocínio.
7. **Não aceitar patrocínio da indústria de ultraprocessados ou bebidas açucaradas** para a trilha de alimentação. É conflito de interesse direto com o conteúdo. Recomendo que isso vire cláusula da constituição.
8. **Não vincular acesso a comida (cestas, vales) ao desempenho no app.** Já está no histórico; precisa virar regra técnica do Marketplace/Floresta. Benefício alimentar real, se um dia existir, é por necessidade, não por Seeds.
9. **Não usar linguagem de culpa ou medo** ("veneno", "lixo", "você está se matando").
10. **Não armazenar condição de saúde** sem necessidade. As lições por condição são abertas por escolha da pessoa e não alimentam perfil. Se no futuro houver personalização por condição, é dado sensível na LGPD: exige consentimento específico e outra análise jurídica.
11. **A IA (mentor futuro) não responde pergunta clínica individual** ("posso comer X com meu remédio?", "quanto de insulina?"). Ela redireciona para a UBS. Isso deve ser guardrail técnico testado, não só texto de política.

**Sinalização de risco de transtorno alimentar:** se o diagnóstico inicial ou os textos livres indicarem restrição severa, compensação (vômito, laxante) ou medo intenso de comer, a trilha deve mostrar acolhimento e caminho de ajuda (UBS/CAPS) e **não** oferecer missões de restrição. **Hipótese:** sem moderação humana, detectar isso em texto livre é pouco confiável. No MVP, o mais seguro é não ter texto livre sobre comida e ter um aviso fixo visível.

---

## 10. Estrutura da trilha "Comida de verdade, do jeito que dá"

Formato: microlições de 5 a 10 minutos, seguindo o método do produto (conhecer → compreender → exercitar → aplicar → transformar). Cada unidade termina com **uma** missão prática com variações para orçamentos diferentes e com uma resposta válida para "não consegui", sem perda.

| Unidade | Microlições (exemplos) | Missão prática |
|---|---|---|
| 1. Comida é mais que nutriente | O que é comer bem segundo o Guia; comida, cultura e família; comer com atenção | Fazer uma refeição sem tela, com alguém se possível, e dizer como foi |
| 2. Os quatro grupos (NOVA) | In natura; ingredientes; processados; ultraprocessados; exercícios de classificação | Classificar 5 itens da própria despensa (sem foto, sem registro do que tem) |
| 3. Rótulo e propaganda | A lupa; ler ingredientes; como a propaganda age | Achar um produto com lupa no mercado ou em casa; identificar um truque de propaganda |
| 4. Feijão com arroz | Por que a combinação funciona; cozinhar feijão; congelar; variações regionais | Cozinhar feijão para mais de um dia (variante: sem geladeira, cozinhar menos e com mais frequência) |
| 5. Proteína barata | Ovos, frango, miúdos, sardinha, leguminosas; segurança no preparo | Preparar uma refeição com proteína de baixo custo |
| 6. Frutas e verduras possíveis | Estação e região; feira e xepa; aproveitamento integral; higienização | Comparar o preço de 2 frutas da estação com 1 fora da estação |
| 7. Compras com pouco dinheiro | Lista; preço por kg; prioridades; ultraprocessado como falsa economia | Montar uma lista para o orçamento que a pessoa definir (o valor não é salvo) |
| 8. Água | Sinais de hidratação; água segura; bebidas açucaradas | Ter água acessível durante o dia (garrafa reutilizada) e observar sinais |
| 9. Sal, açúcar e óleo | Pouca quantidade; temperos naturais | Preparar um tempero caseiro com alho, cebola e ervas |
| 10. Direitos e acesso | CRAS, restaurante popular, PNAE, banco de alimentos, Farmácia Popular | Descobrir um equipamento público de alimentação no seu bairro ou cidade |
| 11. Cuidados especiais (por escolha) | Diabetes; pressão alta; gestação; crianças pequenas; idosos | Anotar perguntas para levar à próxima consulta na UBS |
| 12. Multiplicar | Ensinar uma receita; cozinhar junto; partilhar | Ensinar a alguém uma receita barata (liga com o estágio "multiplicar") |

**Para o MVP de sete dias** (se Alimentação entrar no primeiro corte): unidades 2, 4 e 7. Classificar alimentos, cozinhar feijão e fazer a lista de compras são habilidades concretas, avaliáveis por múltipla escolha e com missão prática clara. Não começar por condições de saúde, que exigem revisão profissional antes.

**Exemplos de questões** (múltipla escolha, gabarito no servidor, como prevê a arquitetura):
- "Qual destes é ultraprocessado? (a) feijão cru (b) farinha de mandioca (c) macarrão instantâneo (d) ovo" → feedback explicando a lista de ingredientes.
- "Você tem pouco dinheiro e precisa de proteína para a semana. Qual compra tende a render mais refeições?" → feedback sobre preço por porção, sem afirmar que existe uma resposta universal quando o preço varia por região. **Cuidado:** questões com "resposta certa" sobre preço podem ficar erradas em certas regiões. Prefira questões sobre o método (calcular preço por kg) a questões sobre o resultado.

**Integração com outras trilhas:** Cálculo mental (preço por kg, porcentagem de desconto); Finanças (orçamento doméstico); Cidadania (direitos, desinformação); Corpo (exercício e sono, com pareceres do professor de educação física e do médico); Espiritualidade, de forma voluntária e separada (gratidão à mesa, partilha, Mateus 6:25–34 sobre a preocupação, já listado no histórico, como reflexão, não como argumento nutricional).

---

## 11. Governança de conteúdo

- **Todo conteúdo de saúde e nutrição passa por revisão de nutricionista com registro no CRN** antes de publicar; as lições de condição clínica também passam por médico. O fluxo editorial draft → review → published já existe e precisa de um papel "revisor de saúde" no RBAC do admin.
- Cada lição tem campo de fonte (Guia Alimentar com seção, Ministério da Saúde, Anvisa, OMS) e data de revisão. Programas sociais têm revisão a cada 6 meses (hipótese de periodicidade; definir com a equipe).
- Classificação de evidência: separar "recomendação oficial", "consenso científico" e "dica prática".
- Regionalização: o Brasil tem culinárias muito diferentes. Exemplos regionais (cuscuz nordestino, mandioca, açaí na região Norte, angu) precisam de validação com pessoas daquela região.
- IA não gera conteúdo de nutrição publicado sem revisão humana (já previsto na constituição).

---

## 12. Como medir sem violar privacidade

- **Medir aprendizagem:** domínio nas questões de classificação, rótulo e compras.
- **Medir aplicação por autorrelato agregado e opcional**, sem dado individual de saúde: "Nesta semana você cozinhou feijão em casa?" (sim/não/não deu), com resultado só agregado.
- **Não medir peso, glicemia, pressão ou ingestão.**
- **Hipótese de pesquisa futura:** usar perguntas curtas validadas (por exemplo, itens de marcadores de consumo usados pelo SISVAN/Ministério da Saúde) em um estudo com consentimento específico, desenho ético e parceiro acadêmico. Não fazer isso no app aberto.
- Afirmar impacto em saúde exige estudo. O app pode afirmar "aprendeu a ler o rótulo", não "melhorou a saúde".

---

## 13. Riscos principais (resumo)

| Risco | Severidade | Mitigação |
|---|---|---|
| Conteúdo de elite (MIND, azeite, castanhas) para público sem renda | Alta | Guia Alimentar como base; variantes de orçamento |
| Gamificar ingestão gera culpa, fraude e risco de transtorno alimentar | Alta | Recompensar habilidade, não ingestão; sem streak alimentar |
| Orientação que conflita com medicação (diabetes) ou restrição hídrica | Alta | Sem conduta individual; aviso fixo; revisão médica |
| Coleta de dado de saúde sem base legal | Alta | Conteúdo por escolha, não por perfil; nada salvo |
| Patrocínio da indústria de ultraprocessados | Média-alta | Cláusula de conflito de interesse |
| Informação de programa social desatualizada | Média | Data de revisão e responsável editorial |
| Ignorar a fome real (focar em escolha, não em acesso) | Alta | Unidade de direitos e acesso obrigatória; benefício por necessidade |
| Mistura de fé com recomendação nutricional (jejum) | Média | Separar tradição de recomendação; alertas |

---

## 14. Recomendações objetivas para o conselho

1. Adotar o **Guia Alimentar para a População Brasileira** como referência oficial da trilha e retirar Mediterrânea/MIND da base.
2. Proibir na especificação técnica: contagem de calorias, peso/IMC, foto de prato, streak alimentar e Seeds por ingestão ou restrição.
3. Tornar obrigatória a unidade "Direitos e acesso" e a regra "benefício alimentar por necessidade, nunca por Seeds".
4. Incluir no RBAC do admin o papel "revisor de saúde" (nutricionista com CRN e médico), bloqueando a publicação de conteúdo de saúde sem essa revisão.
5. Na constituição, proibir patrocínio de ultraprocessados, bebidas açucaradas, suplementos e "emagrecedores".
6. Se Alimentação entrar no MVP de sete dias, usar as unidades 2, 4 e 7 (classificar, feijão, compras).
7. Substituir metas fixas de água por educação sobre sinais e água segura.
8. O guardrail da IA futura ("não responde conduta clínica individual") deve ser testado por testes automatizados de recusa, não apenas descrito.
