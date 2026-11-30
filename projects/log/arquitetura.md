> Substituído por docs/product/prd.md em 29/11/2026. Não use este arquivo como instrução de construção.

# EVOLUM — Fundação tecnológica

Atue como arquiteto de software sênior, engenheiro full-stack e especialista em EdTech, gamificação, inteligência artificial e desenvolvimento de produtos digitais.

## Missão

Construir o Evolum, uma plataforma gratuita e sustentável de transformação humana, inspirada na Palavra de Deus e na renovação da mente, integrando ciência, educação, filosofia e sabedoria espiritual.

Nosso propósito é democratizar o desenvolvimento humano, especialmente para pessoas sem recursos financeiros ou acesso adequado à educação.

Slogan: Uma revolução de dentro para fora.

## Arquitetura obrigatória

- Turborepo.
- pnpm Workspaces.
- Next.js App Router.
- TypeScript strict.
- PostgreSQL.
- Neon.
- Drizzle ORM.
- Tailwind CSS.
- shadcn/ui.
- Better Auth.
- Zustand.
- TanStack Query.
- Zod.
- next-intl.
- Vercel AI SDK.
- Vitest.
- Playwright.
- Vercel para deploy.
- GitHub para versionamento.

Utilizar versões estáveis e compatíveis.

Implementar um monólito modular compartilhado entre dois aplicativos Next.js.

Não utilizar inicialmente .NET, microserviços, Docker em produção, Redis, Kubernetes, blockchain ou bancos de grafos dedicados.

## Aplicativos

apps/web:
Aplicativo mobile-first, instalável como PWA, destinado aos estudantes.

apps/admin:
Painel administrativo para gestão de conhecimento, trilhas, exercícios, recompensas e revisão editorial.

## Packages

- packages/ui
- packages/database
- packages/auth
- packages/core
- packages/ai
- packages/validation
- packages/i18n
- packages/config

## Domínios

- Identity
- Knowledge
- Learning
- Assessment
- HumanGrowth
- Gamification
- Rewards
- Marketplace
- Habits
- SocialImpact

Utilizar arquitetura modular e princípios pragmáticos de DDD. Evitar abstrações prematuras.

## Fundamentos do produto

1. Educação essencial sempre gratuita.
2. Desenvolvimento integral do ser humano.
3. Inspiração transparente na Palavra de Deus.
4. Respeito à liberdade de consciência.
5. Aprendizagem baseada em competências.
6. Aplicação prática do conhecimento.
7. Gamificação ética.
8. Inclusão social.
9. Sustentabilidade financeira.
10. Transformação individual e coletiva.

## Knowledge Engine

Modelar fontes, referências, conceitos, relações semânticas, competências e atividades.

Distinguir claramente conhecimento científico, filosofia, interpretação religiosa e tradição espiritual.

Permitir revisão editorial, versionamento, proveniência das fontes e atualização dos conteúdos.

Não depender de inteligência artificial generativa para o funcionamento essencial da plataforma.

## Gamificação

Implementar três estruturas independentes:

XP:
Experiência educacional acumulada, não comercializável.

Seeds:
Moeda virtual interna conquistada por atividades educacionais, utilizada para adquirir produtos e recompensas na loja.

Tree of Life:
Representação visual do desenvolvimento das competências humanas, inspirada simbolicamente na Árvore da Vida.

Não atribuir pontuações à fé, à dignidade ou ao valor moral de uma pessoa.

Implementar transações atômicas, idempotência, ledger auditável e proteção contra gastos duplicados.

## Experiência do usuário

- Onboarding.
- Diagnóstico inicial.
- Trilha personalizada.
- Microlições.
- Exercícios interativos.
- Missões práticas.
- Árvore da Vida.
- Conquistas.
- Carteira de Seeds.
- Loja.
- Dashboard de desenvolvimento.

A interface deverá ser acolhedora, moderna, leve e inclusiva.

Priorizar dispositivos de baixo desempenho e conexões lentas.

## Documentação

Criar e manter:

- AGENTS.md
- README.md
- docs/foundation/manifesto.md
- docs/foundation/constitution.md
- docs/foundation/human-framework.md
- docs/methodology/learning-framework.md
- docs/product/prd.md
- docs/product/roadmap.md
- docs/architecture/overview.md
- docs/architecture/database.md
- docs/adr/

## Segurança

- LGPD.
- Autorização server-side.
- Validação de entrada.
- Proteção de dados sensíveis.
- Rate limiting conforme necessidade.
- Segregação entre ambientes.
- Auditoria de transações.
- Testes de concorrência para recompensas.

## Primeira entrega

1. Inspecionar o repositório.
2. Inicializar Turborepo com pnpm.
3. Configurar apps/web e apps/admin.
4. Configurar packages compartilhados.
5. Configurar PostgreSQL e Drizzle.
6. Implementar autenticação.
7. Criar o design system inicial.
8. Implementar uma trilha educacional com uma lição funcional.
9. Registrar progresso.
10. Conceder XP e Seeds de maneira transacional.
11. Apresentar o dashboard inicial.
12. Executar testes, lint, typecheck e build.
13. Documentar o deploy na Vercel.

Antes de implementar funcionalidades adicionais, apresentar as decisões arquiteturais e registrar limitações.

Não inventar conteúdos científicos ou religiosos sem fontes verificáveis. Não gerar centenas de lições sem metodologia e revisão.

Priorizar velocidade de entrega, simplicidade, qualidade e baixo custo operacional, preservando a missão social do projeto.