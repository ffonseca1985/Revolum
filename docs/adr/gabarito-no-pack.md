# Gabarito no pack e recorreção no servidor

## Contexto

O feedback imediato é o coração da Lição (RF-11), e a Lição precisa funcionar sem rede e sem conta (§4.8 da especificação). Se o gabarito ficasse só no servidor, não haveria feedback offline. Para múltipla escolha, esconder o gabarito protege pouco: basta testar as opções. O que precisa de proteção é o XP, e ele se protege com recorreção, idempotência e teto no servidor, não com segredo de gabarito (parecer b, conflito 1; RN-23). Isso substitui a frase do parecer p §4.1 "a resposta nunca vai ao cliente".

## Decisão

O aparelho tem tudo para corrigir: o pack de cada Dia traz o gabarito e as explicações dos Itens autorais, e o bundle do app traz o código de todos os Templates publicados (`@evolum/items`). O aparelho corrige na hora e mostra o feedback. O servidor **ignora** o veredito do cliente e recorrige cada resposta com o mesmo código.

Um Item gerado é definido só por `(template_code, template_version, seed)`. O motor é puro e determinístico: `mulberry32(seed)` como PRNG (RN-30), Semente `fnv1a32(attempt_id + ":" + slot)` (RN-24), normalização numérica brasileira (RN-31). O mesmo trio gera a mesma instância no aparelho e no servidor.

## Regras e invariantes

- `@evolum/items` não tem I/O, framework, banco nem `Math.random` (lint e `dependency-cruiser`, regra `items-is-pure`). O aparelho (player, E6) e o servidor (recorreção, E8) importam as mesmas funções da raiz do pacote: `getTemplate`, `gradeResponse`, `seedForSlot`, `normalizeNumber`.
- O servidor recalcula a Semente pela RN-24 e recusa a tentativa se a enviada for diferente. Depois chama `gradeResponse({ templateCode, templateVersion, seed }, response_raw)` e grava `is_correct`, `error_code` e `response_normalized` a partir do resultado. O campo "correto" do cliente nunca é lido (RN-23).
- Um Item autoral é recorrigido a partir da versão do conteúdo publicada, não do que o cliente enviar.
- O registro de Templates é só de inclusão (RN-34a): uma versão publicada nunca é apagada nem editada. Mudar um gerador é criar um arquivo novo com versão + 1. `content/templates/lock.json` guarda, por `code@version`, o hash do arquivo do Template e o hash das instâncias geradas para Sementes fixas; o teste `template-lock.test.ts` falha se um deles mudar ou se uma versão sumir. Para fixar uma versão nova: `pnpm --filter @evolum/items lock:templates` (só acrescenta; recusa reescrever uma versão fixada).
- Mudar código compartilhado do motor (PRNG, formatação, normalização) que altere a saída de uma versão publicada quebra o hash de saída. Isso não é permitido: tentativas antigas precisam ser reproduzíveis para sempre (RNF-16).
- Uma instância traz `prompt`, `answer` (forma canônica), `answerLabel`, `distractors` (cada um com `errorCode` de regra de erro nomeada, RN-32), `options` (múltipla escolha), `explanations` e `params`. Distrator igual à resposta é erro de geração: `generate` lança exceção, e os testes de propriedade rodam 10.000 Sementes por Template.
- A resposta numérica é comparada na forma canônica de `normalizeNumber` (sem ponto flutuante). "R$ 6,50", "6,5" e "6.50" são iguais; "1.050" é mil e cinquenta. Frações equivalentes e tolerância (RN-31) só existem quando um Template as declarar; nenhum dos 9 da fatia declara.

## Justificativa

Gabarito no aparelho dá feedback imediato offline, com uma só requisição em rede lenta. A recorreção no servidor com o mesmo código puro mantém o XP e o Domínio confiáveis: o cliente não consegue acertar por declaração. O motor determinístico torna toda tentativa auditável e reproduzível a partir de três valores.

## Quando revisar

Se o XP ou algum resultado passar a ter valor fora do app (benefício, certificado), ou se surgir avaliação de certificação, este ADR deve ser revisto: avaliação certificadora fica online, com banco de Itens não exposto (parecer b).
