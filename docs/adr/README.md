# Arquitetura vigente

Estes documentos descrevem a arquitetura que mantemos. O git guarda o histórico.

Cada assunto tem um arquivo estável, em kebab-case, sem número, sem campo de status e sem cadeia de substituição. Quando os fatos mudam, atualize o arquivo do assunto; junte decisões que se sobrepõem e apague as superadas.

Cada ADR tem as seções **Contexto**, **Decisão**, **Regras e invariantes** e **Justificativa**. Omita contexto ou justificativa quando não acrescentam nada. Toda regra deve poder ser conferida contra o código e os testes. Uma capacidade ainda não implementada é descrita como tal; registrá-la não autoriza implantá-la.

A especificação (`projects/conselho/n-especificacao-implementacao.md`) é a fonte do produto. Onde um ADR diverge dela por decisão do fundador, o ADR diz isso e prevalece.

## Fundamentos

- [Fronteiras de domínio](fronteiras-de-dominio.md): um pacote por domínio, camadas hexagonais, APIs públicas.
- [Persistência](persistencia.md): um banco, um schema por domínio, migrations e transações entre domínios.
- [Idioma do código](idioma-do-codigo.md): nomes em inglês, texto do usuário em português.
- [Stack](stack.md): versões, ferramentas, cadeia de suprimentos e deploy.

## Aplicação

- [Renderização do aprendiz](renderizacao-do-aprendiz.md): shell estático, telas sensíveis como estado de tela, ajuda sem histórico, proxy e offline.
- [Observabilidade](observabilidade.md): Sentry desligado sem DSN e limpeza de eventos (§8.9).
