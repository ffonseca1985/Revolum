# Decisões do fundador

> Registro para assinatura. Base: `projects/conselho/decisoes-fundador.md` (respostas de 29/11/2026) e a especificação §12.1 (Revisão 2.1). **Estas decisões prevalecem sobre a especificação.** Onde o fundador divergiu do conselho, a coluna "Salvaguardas" diz como a decisão se implementa com integridade.

## Regra fundamental

**"O sábio é aquele que aprende com todos."** Inspirada em Pirkei Avot 4:1, em harmonia com Provérbios 1:5 e 1 Tessalonicenses 5:21.

- **No produto:** o aprendiz aprende com todas as pessoas; o app valoriza aprender em dupla, a escuta e a humildade intelectual; ninguém é tratado como aluno inferior (I34).
- **No conselho e no desenvolvimento:** toda voz é ouvida antes de decidir; uma recomendação contrária não é descartada sem ser lida.
- **Limite:** aprender com todos não é adorar com todos. A fonte espiritual é a Escritura (1 Rs 11).

## 1. Decididas

| # | Tema | Decisão | Divergiu do conselho? | Salvaguardas e onde está na spec |
|---|---|---|---|---|
| F-01 | Identidade | Cristão declarado, aberto a todos (hospitalidade radical); raiz judaico-cristã | Não | §2.1; RF-01 CA5: texto de entrada assinado pelos revisores evangélico e judeu |
| F-02 | Fontes | Bíblia como norma; tradição judaica como raiz; budismo, confucionismo e outras religiões fora | Não | RN-57; I34. Ver `politica-de-fontes.md` |
| F-03 | Cabala | Manter. O app é judaico-cristão | **Sim** | §6.10 (RN-80 a RN-95), RF-40, I6. Mapa estático e igual para todos; só pares e nós da coluna do meio; sem pontuação por Sefirá; sem Nome divino; sem `equivale_a`; Veto `jewish`; sem Revisor judeu, o Mapa não sai |
| F-04 / F-07 | Moeda e gamificação | Piloto sem moeda, sem streak e sem níveis; moeda reavaliada com dados depois do piloto | Não | I33; §11 itens 1 e 2 |
| F-05 | Fé na tela | Visível sempre, sem opção de ocultar | **Sim** | Cada bloco de fé tem "Pular" sem custo; fé não é condição de acesso, não gera XP e não é registrada no servidor (I7, I11) |
| F-06 | Perdão | Entra no MVP, com protocolo | **Sim** | I22; §6.11 (Protocolo P); Ligue 180, CVV 188, Disque 100 e 190 na Lição; psicólogo com CRP assina antes de publicar |
| F-09 | Texto bíblico | Recontar + Versículo-chave com referência; sem licença no piloto | Não | RN-53 |
| F-13 | Revisão teológica | Comitê: evangélico tradicional e judeu (com Veto sobre conteúdo judaico, incluindo a Cabala) | Parcial: católico e pentecostal desligados | RN-54; RN-59. Credo de base em `declaracao-de-fe.md` |
| F-14 | Nome da coleção de Histórias | "Gente que voltou" | Não | Glossário; RF-17 |

## 2. Repositório público (decisão nova, 29/11/2026)

**O repositório do Evolum é público.** Esta decisão substitui o padrão "repositório privado" de F-11 e da spec §8.1.

Consequências obrigatórias:

1. **Nenhum texto bíblico licenciado entra no repositório.** No piloto só há Texto recontado + Versículo-chave "(adaptado)" (F-09). Se um dia houver licença, o texto fica num armazenamento privado e só entra no pack se a licença permitir distribuição pública (RN-53).
2. **Nenhum segredo entra no repositório:** chaves, `.env`, credenciais, tokens, dados de produção ou dados pessoais.
3. Conteúdo em `status: draft` e os pareceres do conselho ficam visíveis a qualquer pessoa.

A licença aberta do currículo continua a decidir (parte restante de F-11).

## 3. Seguem o conselho até nova ordem

| # | Tema | Padrão adotado |
|---|---|---|
| F-08 | Termo de parceria e código de conduta do Facilitador | Nenhuma ajuda condicionada à fé, presença ou desempenho; painel sem uso religioso ou comercial; dever de encaminhar crises; canal de denúncia independente; Sefirot só a partir do roteiro revisado; perdão não é tema de Círculo. Bloqueia E19 |
| F-11 | Licença do currículo | Licença aberta a decidir; cabeçalho `TBD` nos arquivos de `content/`. (A parte "repositório privado" foi substituída pela seção 2) |
| F-15 | Go/no-go e pivô do piloto | Fixados antes do piloto: 5 Missões distintas Fiz/Tentei para "formatura com ação relatada"; Visitantes não contados |
| F-18 | Decisões pós-piloto | Com dados: moeda; XP no estudo bíblico; núcleo laico para parceiros públicos; trilha judaica e consulta rabínica; Ubuntu |
| F-19 | Aprovação dos Revisores | Pelo GitHub; formulário só se algum Revisor recusar |

## 4. Abertas (precisam de informação do fundador)

| # | Tema | Padrão enquanto não há decisão | O que bloqueia |
|---|---|---|---|
| F-10 | Nomes dos Revisores: evangélico, judeu, psicólogo com CRP, saúde, educação (e matemática, finanças, linguagem simples) | Conteúdo fica `draft`; sem Revisor judeu, flag `sefirot_map` desligada; sem psicólogo com CRP, Dias 3 e 6, Cuidado e Dia 16 não saem | E18 |
| F-12 | Orçamento mínimo da fatia e data do primeiro uso real | Ordem de cortes da spec §10. Estimativa de código [H]: 10 a 16 semanas, mais 1 a 2 | Primeiro uso real |
| F-16 | Estrutura jurídica e política de financiamento | Nada a construir; I18 vale | Captação |
| F-17 | Cofundador ou responsável por conteúdo e comunidade | Nada a construir | Capacidade de execução (spec §12.3 item 1) |

## Assinatura

Declaro que as decisões acima são minhas e valem para o Evolum até nova decisão escrita.

Nome: ______________________________________

Assinatura: ______________________________________

Data: ____/____/________

## Atualização de 29/11/2026 (noite)

- **Nomes dos Revisores públicos: autorizado pelo fundador.** `content/reviewers.yaml` pode conter nome, conta do GitHub e domínio de cada Revisor. Cada Revisor deve ser informado disso e consentir ao aceitar o papel.
- **Orçamento e data do primeiro uso real (F-12):** o fundador decide em 30/11/2026.
- **Credo de base da declaração de fé (F-13):** em decisão; recomendação do assistente: Credo Apostólico.

## Atualização de 12/12/2026

- **F-03a, Sefirot na Árvore: decidido pelo fundador.** "O app é judaico-cristão; as Sefirot têm de ficar explícitas na Árvore." Emenda F-03, RN-85 e RN-94 (constitution.md, acréscimo F-03). Como fica: as dez Sefirot (sem Da'at) nos três pilares, com os 22 caminhos, nome e sentido em português na tela Minha Árvore e só as esferas no Mapa; inteiras desde o primeiro dia, iguais para todos, nunca acesas por progresso nem perdidas (I5, I6). RN-88 a RN-90 continuam valendo. Os textos aguardam o Revisor judeu (F-10) antes do lançamento. Aviso registrado: o parecer d1 (cabalista) e o d2 (cristão) recomendavam o contrário; esta decisão os supera.
- **F-20, a Bíblia como autoridade: decidido pelo fundador.** "É um jogo judaico-cristão: se a Bíblia manda, então é lei. A Bíblia é o foco, a obediência." Na conversa do Mestre, o fechamento da lição apresenta o que a Escritura manda como mandamento a obedecer, não como opinião ou inspiração. Como fica: o Mestre cita o texto que de fato ordena (livro, capítulo e versículo, no contexto), mostra um personagem que obedeceu ou desobedeceu e o que aconteceu, e conclui "por isso você age assim". A prática da vida (por exemplo, ligar antes de pagar) é apresentada como o jeito de obedecer ao mandamento, sem atribuir à Bíblia o que ela não diz. Continuam valendo: o Revisor evangélico aprova cada citação bíblica; texto da Torá e do Talmud fala por si e passa pelo Veto do Revisor judeu (RN-89); obediência nunca vira pontuação, XP ou cobrança (I5, I6). Fica em aberto (o fundador não mudou): a parte das Escrituras como convite no fim da lição ("Quero ver" / "Agora não"), por causa da entrada "aberto a todas as pessoas" e de F-18.
- **F-20a, a lembrança do deserto: decidido pelo fundador (13/12/2026).** "Toda nova tarefa tem que passar por uma referência do Deserto antes, porque é ali que a alma se eleva." O mundo continua na grama; o deserto aparece no começo do jogo (a travessia, proposta 10) e no começo de cada Dia, com uma passagem bíblica do deserto (campo `desert` da Palavra do Mestre), em redação própria marcada "(adaptado)", aguardando o Revisor evangélico.
- **F-21, cenário pintado por Região: decidido pelo fundador (13/12/2026).** "Beleza, faça", em resposta à proposta de uma pintura por Região sob uma camada viva (placas, seta, viajante, portas). Emenda o guia de arte: cada Região pode ter **uma** pintura em WebP, até cerca de 250 KB (versão de 800 px para celular, até cerca de 100 KB), com o resto em vetor; a lista acessível da rua continua embaixo, e nada depende da imagem. Pedido junto: "sem muitos detalhes". Protótipo: a Feira usa a imagem de referência do fundador, suavizada (`public/art/regioes/feira-*.webp`); a arte final vem de ilustrador, com direito de uso claro [F]. **Ajuste no mesmo dia:** "eu quero um mundo redondo, um mini-mundo; só coloquei a imagem para dar mais dimensão". A pintura chapada saiu da rua; a imagem vira referência de profundidade e luz para o planeta redondo (sombra de esfera, névoa no horizonte, sombra sob cada casa e árvore). Os arquivos `feira-*.webp` e `painted-street.tsx` ficam guardados, sem uso.
