# Muitos Mundos

## Contexto

Cada pessoa tem um mundo, convida outras e troca com elas o que sabe. O desenho completo está na [proposta 18](../../projects/propostas/18-2026-12-23-muitos-mundos.md). Este ADR registra as decisões do fundador de 23/12/2026. **Existem só as regras puras, em `packages/worlds`.** Não há banco, API nem tela de produto, e nenhum app usa o pacote. O serviço local `pnpm worlds:service` (`scripts/worlds-service/`) liga vários navegadores com perfis fictícios, só em `127.0.0.1` e em memória; não tem tela nem entra em build. A tela de teste existe desde 23/12/2026 (`apps/web/lib/screens/planet/worlds/`): escolher a pessoa da aba, convite, Lei comum antes de entrar, os outros bonecos no planeta, falas prontas e "Voltar para casa". Só aparece em desenvolvimento com `NEXT_PUBLIC_WORLDS=on` e com o serviço no ar; sem isso o planeta fica igual ([pedido](../../projects/propostas/19-2026-12-23-pedido-design-muitos-mundos.md)).

## Decisão

- **Um produto só.** Muitos Mundos é parte do Evolum: domínio `@evolum/worlds`, com schema `worlds` quando houver banco. É exceção do fundador à §11 da especificação, itens 11 (comunidade digital) e 19 (compartilhar), limitada ao que este ADR descreve. Chat, fórum, comentários e texto livre continuam fora.
- **Aberto a qualquer pessoa.** Entra-se num mundo por convite do dono ou por afinidade.
- **Recomendação por afinidade.** O app recomenda um mundo quando os temas marcados pelas duas pessoas batem, ou quando uma ensina o que a outra quer aprender. É opcional, começa desligada e mostra o motivo. A visita depende do aceite do dono. Detalhes na seção 2.1 da proposta.
- **No teste, qualquer pessoa convida qualquer pessoa.** Não se verifica idade nem vínculo com responsável. É decisão provisória, só para teste; ver "Limite do teste".
- **Conversa por falas prontas.** Os bonecos usam frases de uma lista fechada. Não há texto livre nem chat, e nenhuma IA fala pelo boneco.
- **Lei comum acima das regras da casa.** O dono manda no mundo; não desliga a saída, o bloqueio, a denúncia nem a ajuda.
- **Presente é cópia.** Só existe depois de oferta e aceite; o original fica com quem ofereceu.

## Regras e invariantes

- **Limite do teste.** O convite sem restrição vale com perfis fictícios. I17, I35 e FJ-01 não mudaram: o produto público é 18+, Perfil de menor não gera requisição e não se escreve código para ele antes de FJ-01 assinada. Por isso `@evolum/worlds` não tem nenhum campo de idade.
- Um mundo nunca expõe progresso, erros, fé, emoção, saúde nem uso da ajuda (I7, I11).
- Toda leitura de mundo alheio exige, no servidor, visita ativa e nenhum bloqueio.
- O convidado não tem operação de escrita no mundo do dono.
- A recomendação é função pura sobre temas de lista fechada, sem IA e sem sorteio. Não lê fé, saúde, emoção, política, renda nem comportamento de uso.
- Quando existir Perfil de menor em mundos, ele não é recomendado nem recebe recomendação. Bloqueio entre duas pessoas exclui as duas das recomendações uma da outra.
- Depois de um pedido de visita ou de uma oferta, repetir dá sempre a mesma resposta, esteja pendente ou recusada: ninguém insiste nem descobre que foi recusado.
- Só quem bloqueou desfaz o bloqueio.
- Uma cópia entra escondida no mundo de quem recebeu. O dono pode mostrá-la, mas só o autor original pode dá-la. O visitante vê que ela veio de outra pessoa, sem o nome.
- "Me ensina isso?" sobre um item é só uma pergunta: a cópia continua dependendo de oferta e aceite.
- O boneco do dono está sempre no mundo dele, com o dono presente ou não.
- A fala guarda o identificador da frase, nunca texto digitado.
- Bloqueio e mundo fechado dão a mesma resposta: ninguém descobre que foi bloqueado.
- O código do convite é de uso único, tem validade, é guardado como hash e não aparece em URL nem em log.

## Justificativa

Um produto só aproveita a Conta, o conteúdo e as proteções que o Evolum já define. As falas prontas retiram o maior risco, a conversa livre com desconhecidos. As regras ficam em funções puras para serem testadas antes de haver banco, tela ou pessoas reais.

## Pendências

- **Quem lê as denúncias: adiado pelo fundador (23/12/2026).** Definir a pessoa responsável, o prazo de resposta, o que ela pode ver e o que acontece com o mundo denunciado. **A visita entre pessoas reais, por convite ou por afinidade, não vai ao ar antes disso.** Regras puras, testes e protótipo com dados sintéticos podem avançar.
- **Menores.** Antes de uma criança ou adolescente real entrar: FJ-01 assinada, revisão de I17 e I35, parecer jurídico (ECA, LGPD art. 14, Lei 15.211/2025), verificação de idade e regra definitiva de quem pode convidar um menor. Recomendação: só o responsável.
- **Banco, API e tela** dependem de E7 e E8, pausadas até P9.
- **Nome:** `world` já nomeia o cenário de conteúdo em `@evolum/content` (`worldSchema`). A especificação precisa de um termo próprio para cada um.
- **Presença ao vivo.** O boneco do dono sempre em casa evita mostrar se ele está com o app aberto. Restam dois sinais: o boneco que se mexe ou fala, e o visitante, que só aparece conectado. O conselheiro r avalia antes de levar a presença ao produto.
