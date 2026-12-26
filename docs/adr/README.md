# Arquitetura vigente

Estes documentos descrevem a arquitetura que mantemos. O git guarda o histórico.

Cada assunto tem um arquivo estável, em kebab-case, sem número, sem campo de status e sem cadeia de substituição. Quando os fatos mudam, atualize o arquivo do assunto; junte decisões que se sobrepõem e apague as superadas.

Cada ADR tem as seções **Contexto**, **Decisão**, **Regras e invariantes** e **Justificativa**. Omita contexto ou justificativa quando não acrescentam nada. Toda regra deve poder ser conferida contra o código e os testes. Uma capacidade ainda não implementada é descrita como tal; registrá-la não autoriza implantá-la.

A especificação (`projects/conselho/n-especificacao-implementacao.md`) é a fonte do produto. Onde um ADR diverge dela por decisão do fundador, o ADR diz isso e prevalece.

## Fundamentos

- [Fronteiras de domínio](fronteiras-de-dominio.md): um pacote por domínio, camadas hexagonais, APIs públicas.
- [Persistência](persistencia.md): um banco, um schema por domínio, migrations, papéis e transações entre domínios.
- [Driver e transações](driver-e-transacoes.md): `node-postgres` em todo lugar, pooler do Neon, READ COMMITTED.
- [Identificador de pessoa](identificador-de-pessoa.md): `user.id` em `text` do Better Auth, tabelas de autenticação em `identity`.
- [Idioma do código](idioma-do-codigo.md): nomes em inglês, texto do usuário em português.
- [Stack](stack.md): versões, ferramentas, cadeia de suprimentos e deploy.

## Aprendizagem

- [Trilhas e catálogo](trilhas-e-catalogo.md): a matriz como metadado, layout de `content/`, manifesto v2 para todos, Trilha ativa fora da URL, chaves do aparelho por Trilha e a migração v1 → v2.
- [Gabarito no pack](gabarito-no-pack.md): correção no aparelho, recorreção no servidor com o mesmo motor de Itens, registro imutável de Templates.
- [XP congelado](xp-congelado.md): XP fora da tela e sem leitor; schema, migrations e `rewards.ts` ficam no repositório; como descongelar.

## Aplicação

- [Arte e movimento](arte-e-movimento.md) — identidade visual das Trilhas, retratos dos Guias e controles de movimento.
- [Renderização do aprendiz](renderizacao-do-aprendiz.md): shell estático, telas sensíveis como estado de tela, ajuda sem histórico, proxy e offline.
- [Observabilidade](observabilidade.md): Sentry desligado sem DSN e limpeza de eventos (§8.9).

## Comunidade

- [Muitos Mundos](muitos-mundos.md): cada pessoa tem um mundo e recebe visitas por convite ou afinidade, com falas prontas. Só regras puras; limites do teste e pendências de denúncia e menores.
