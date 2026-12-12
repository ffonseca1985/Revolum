# Formato padrão de uma lição de herói

> Base: `hb-escola-herois-da-fe.md` §4. Logo abaixo do formato original está a seção **"O que mudou depois do hb"**, que prevalece.

## 4. Formato pedagógico padrão de uma lição de herói

Duração: 5 a 8 minutos. Áudio obrigatório (baixa alfabetização; a Escritura nasceu para ser lida em voz alta). Mesma estrutura em todas as lições, para o usuário aprender a forma.

| # | Bloco | Conteúdo | Avaliado? | Camada |
|---|---|---|---|---|
| 0 | **Aviso** (se houver bandeira) | Gerado pelo sistema a partir de `sensitive_flags` (CVV 188, Ligue 180, Disque 100). Não é digitado pelo autor | — | sistema |
| 1 | **Contexto** | 2-3 frases: quando, onde, quem, o que estava em jogo | não | `texto` |
| 2 | **O texto** | 4-8 versículos curtos, com referência visível e botão "ler o capítulo" | não | `texto` |
| 3 | **A virada** | O arco em 5 passos, contado com sobriedade, **incluindo a queda**. Se o texto não narra a volta, dizer isso | não | `texto` |
| 4 | **Compreensão** | 2 perguntas com gabarito, só sobre o texto e o contexto | **sim: XP** | `texto` |
| 5 | **Outras vozes** (opcional, expansível) | Leitura judaica / leitura cristã, sempre identificadas e sem fusão | não | `tradicao_judaica` / `tradicao_crista` |
| 6 | **Reflexão** | 1 pergunta pessoal. Não tem nota nem resposta certa e **não é armazenada no servidor por padrão** (LGPD, art. 5º, II) | não | `aplicacao` |
| 7 | **Missão fora da tela** | Ação secular de até 15 minutos, com alternativa segura ("se for seguro…"), autodeclarada | **Seeds**, 1 vez por missão e período | `aplicacao` |
| 8 | **Ponte** | Link para a lição prática da trilha (finanças, cidadania etc.) | — | — |

Regras do formato:
- **Ordem graça → prática.** A missão é convite depois do acolhimento ("você é bem-vindo; agora experimente"), nunca condição para ele (HB4 §1.3; D2 §2).
- **Oração nunca é missão premiada.** Quando a lição sugere oração, a alternativa secular equivalente (escrever, desabafar, ficar em silêncio) aparece lado a lado e vale o mesmo.
- **Voltar sem cobrança.** Ao voltar depois de dias fora, a primeira tela não fala em perda. Algo como "Elias também parou no deserto. Que bom que você voltou." Sem streak punitivo.
- **Sobre a linha "Para onde isso aponta" (HB4 propõe fechar toda lição com um gesto de Jesus).** Discordo de usá-la como padrão nas histórias do Antigo Testamento. HB1 e o agente T pedem que esses textos sejam lidos primeiro na tradição de Israel. Uma "linha de Jesus" fixa no fim de Agar ou de Jacó transforma a Escritura judaica em prefácio. **Proposta:** nas lições do Novo Testamento, a linha é natural. Nas do Antigo, a ligação cristã fica no bloco 5, identificada como leitura cristã e aberta por quem quiser.

Modelo pronto (Dia 4, Jacó), para o editorial usar como gabarito:

> **Contexto.** Jacó enganou o pai cego e roubou a bênção do irmão (Gn 27). Fugiu e passou vinte anos longe. Agora vai reencontrar Esaú e tem medo de morrer.
> **Texto.** Gn 32:24-28, 31; 33:4.
> **Virada.** Na noite antes do encontro, Jacó luta até o amanhecer. Perguntam o nome dele. Ele diz "Jacó", nome que lembra "o que passa a perna". Admite quem foi. Recebe um nome novo, Israel, e sai mancando. Esaú corre, abraça e chora.
> **Compreensão.** (1) Que nome Jacó recebe? (Israel) (2) O que Esaú faz quando o vê? (corre, abraça, beija e chora)
> **Reflexão (não salva).** Se alguém perguntasse o nome do seu pior hábito, o que você responderia?
> **Missão.** Escreva, sem enviar, uma mensagem a alguém que você feriu, dizendo o que fez sem se justificar. Depois decida se e quando enviar. Se essa pessoa for perigosa para você, a missão é só escrever.
> **Outras vozes (opcional).** Leitura judaica: Rashi identifica o lutador como o anjo de Esaú (Rashi a Gn 32:25) **[confirmar]**. A luta interior e a luta com o irmão são a mesma. Leitura cristã: a restauração passa por enfrentar quem você feriu (cf. Mt 5:23-24).
> **Ponte.** Trilha de emoções: culpa × vergonha. Trilha de relações: como pedir desculpas em três frases.

---


---

## O que mudou depois do hb (prevalece sobre a tabela acima)

Hierarquia: `n-especificacao-implementacao.md` (Revisão 1) > `m-guru-verificacao.md` (acordos) > `f-arquiteto-sistemas.md` (v2) > `hb`.

1. **Sem moeda no MVP** (m, acordo 14; n, I33). O bloco 7 do hb ("Seeds pela missão") não vale: não existe Seeds, carteira nem loja no MVP.
2. **Missão nunca gera XP nem moeda.** Gera só **raízes** na Árvore (Fiz ou Tentei, componente secular) (f §1.4; m acordo 17).
3. **Estudo de fé não gera XP no MVP** (f C18; m acordo 15). As 2 perguntas de compreensão dão **feedback local** (no aparelho), sem envio ao servidor. XP no estudo bíblico é decisão da fase 2, com consentimento explícito.
4. **Tudo da camada de fé é local** (I11): a História é estado de tela dentro da rota do Dia, sem URL própria; nenhum evento de fé chega ao servidor (n RF-17, §8.6).
5. **Um bloco opcional por Dia** (m X3): História **ou** Prática de fé **ou** Fechar o dia.
6. **"Outras vozes" desligadas em toda a fatia de 7 dias** (n, m X2). Na fase seguinte, só com revisor judeu e biblista assinados.
7. **Nome da coleção**: "Gente que voltou" × "Heróis da Fé" é decisão do fundador (F-14). Na fatia, a coleção fica sem nome na UI.
8. **Histórias no piloto de 21 dias**: 13 (Abraão, José, Agar, Amós, Isaque, Neemias, Elias, Moisés, Ezequias, Jacó, Zaqueu, Rute, Pedro) + síntese Jr 17 (f §4.2). Pendência E-01: reduzir para as 7 do MVP hb + Jr 17. Fatia de build (dias 1, 2, 3, 4, 6, 7, 8): Abraão, José, Agar, Amós, Isaque.
9. **Modo sem fé**: ocultar a camada custa um toque, nada de XP, e o pack é idêntico nos dois estados.
10. **Texto bíblico** só de tradução licenciada (pendência F-09). Sem licença, usa o modo "recontado + referência" (n RN-53) e o botão "Ler na sua Bíblia", que não faz requisição.
11. **Blocos de proteção** (`sensitive_flags`) e `promise_disclaimer` são gerados pelo sistema, nunca digitados pelo autor (I23).
