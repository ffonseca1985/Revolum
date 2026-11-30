# Idioma do código

## Contexto

O produto é em português, mas misturar idiomas nos nomes obriga quem lê a traduzir nos dois sentidos, e uma busca pelo termo em um idioma perde o arquivo nomeado no outro. A especificação usa alguns segmentos de rota em português (`hoje`, `aprender`, `dia/[n]`, `arvore`, `eu`); esta decisão os substitui.

## Decisão

Tudo o que um desenvolvedor nomeia é em **inglês**: pastas, arquivos, segmentos de rota, identificadores, parâmetros de query, comentários e nomes de teste. Só o texto que o usuário lê é em **português do Brasil**.

## Regras e invariantes

- Pastas e arquivos em `apps/` e `packages/` têm nome em inglês. Rotas do aprendiz: `(learn)/today`, `learn`, `day/[n]`, `tree`, `me`.
- Texto da interface, mensagens de erro mostradas à pessoa e conteúdo em `content/` ficam em português.
- Valores de dados do negócio mantêm a grafia definida na especificação (ex.: status de missão `fiz`, `tentei`, `nao_deu`; nomes de regime `techne`, `ethos`, `estudo_fe`, `pratica_fe`). A regra vale para nomes no código, não para dados.
- Documentos em `docs/` e na pasta `projects/` são escritos em português.
- Os termos do glossário da especificação (§1) têm um identificador em inglês ou o código indicado entre parênteses no próprio glossário; use sempre o mesmo.

## Justificativa

Um idioma só para nomes torna cada funcionalidade localizável de ponta a ponta e coincide com as bibliotecas e com os agentes que trabalham no código. O usuário continua vendo tudo em português.
