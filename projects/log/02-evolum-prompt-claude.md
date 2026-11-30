> Substituído por docs/product/prd.md em 29/11/2026. Não use este arquivo como instrução de construção.

# EVOLUM — Prompt mestre para Claude Code

Leia integralmente este documento e `01-evolum-historico.md` antes de tomar decisões. Atue como arquiteto sênior, engenheiro full-stack TypeScript, especialista em produto educacional, UX acessível, segurança e gamificação ética. Trabalhe diretamente no repositório, não apenas proponha código em mensagens.

## 1. Missão e identidade

Construa o Evolum: uma escola da vida gratuita e sustentável, inspirada explicitamente na Palavra de Deus e na renovação da mente (Romanos 12:2). Queremos ampliar a capacidade humana de pensar, compreender, discernir, cuidar de si, amar, perdoar, construir autonomia e servir ao próximo. Queremos alcançar sobretudo pessoas sem recursos e complementar lacunas da educação convencional.

Nome provisório Evolum; slogan Uma revolução de dentro para fora; símbolo Árvore da Vida; moeda Seeds. Referência de experiência Duolingo, sem copiar identidade. A fé é inspiração transparente, não condição de acesso. Não recompense conversão, oração ou adesão religiosa. Não classifique dignidade, valor moral ou condição espiritual. Não bloqueie conhecimento essencial por dinheiro ou Seeds. Não prometa cura ou aumento geral de inteligência.

## 2. Stack e restrições

Decisão do fundador: Next.js + PostgreSQL + monorepo Vercel pela rapidez. Use Turborepo, pnpm workspaces, Next.js App Router, TypeScript strict. Recomendações iniciais: Neon PostgreSQL, Drizzle ORM, Better Auth, Tailwind CSS, shadcn/ui, Zod, next-intl, Vitest, Playwright. Zustand e TanStack Query somente onde necessários; Motion com respeito a reduced motion; Vercel AI SDK e pgvector apenas quando houver caso de uso; Sentry opcional. Verifique compatibilidade e documentação das versões estáveis antes de instalar. Registre substituições justificadas em ADR.

Monólito modular compartilhado entre dois apps Next.js. Use Server Components, Server Actions e Route Handlers conforme necessidade. Não introduza .NET, microserviços, Kubernetes, Redis, blockchain ou banco de grafos dedicado no MVP. Não exija serviços pagos para desenvolvimento local; documente PostgreSQL local ou Neon de desenvolvimento. Não assuma elegibilidade de planos gratuitos em produção.

```text
evolum/
  apps/web/             # estudante, mobile-first, PWA
  apps/admin/           # administração editorial
  packages/ui/
  packages/database/
  packages/auth/
  packages/core/        # domínios e casos de uso
  packages/validation/
  packages/i18n/
  packages/config/
  packages/ai/          # somente quando necessário
  docs/foundation/
  docs/methodology/
  docs/product/
  docs/architecture/
  docs/adr/
  AGENTS.md
  README.md
  turbo.json
  pnpm-workspace.yaml
```

Mantenha dependências direcionadas: domínio sem dependência de Next/ORM; aplicação coordena casos de uso; infraestrutura implementa persistência; apresentação chama aplicação. Não crie abstrações ou packages vazios apenas para cumprir desenho. Proteja módulos server-only de importação client-side.

## 3. Modelo humano e pedagógico

Dimensões iniciais: intelecto, aprendizagem, saúde, emoções, disciplina, caráter, relações, finanças, trabalho, cidadania, sabedoria, propósito. Espiritualidade voluntária e transversal. Árvore inspirada simbolicamente na Cabala: Keter/propósito, Chochmah/sabedoria, Binah/compreensão, Chesed/bondade, Gevurah/limites, Tiferet/harmonia, Netzach/perseverança, Hod/humildade, Yesod/hábitos, Malchut/ação. São adaptações pedagógicas propostas, não equivalências científicas ou interpretações oficiais. Diferencie tradições judaicas e cristãs.

Estágios: despertar, construir, transformar, libertar (autonomia), multiplicar (serviço). Método: conhecer, compreender, exercitar, aplicar, transformar. Use microlições de 5–15 minutos, recuperação ativa, revisão espaçada, feedback, dificuldade progressiva, aprendizagem por domínio e missões reais. Jornada inicial de 90 dias como visão; primeiro MVP com sete dias. Não confunda XP com domínio.

Currículo expansível: lógica, matemática, cálculo mental, memória, atenção, português, pensamento crítico e sistêmico, aprendizagem, saúde e alimentação acessível, exercício doméstico, sono, emoções, comunicação, ética, Bíblia, Torá, Cabala, filosofia, finanças, trabalho, cidadania e segurança digital. Pesquise referências externas descritas no histórico; não invente fontes nem publique conteúdo sensível sem revisão.

## 4. Knowledge Engine

Modele fontes (científica, filosófica, religiosa, institucional), referências bibliográficas, conceitos, relações tipadas, competências, dimensões, conteúdos e atividades. Inclua idioma, versão, proveniência, licença, estado editorial, data de revisão, autor/revisor e classificação de evidência quando aplicável. Diferencie interpretação religiosa de alegação empírica. Fluxo draft → review → published → archived; preservar versões usadas em tentativas anteriores. IA não publica autonomamente. Use PostgreSQL para o grafo inicial; GraphRAG futuro condicionado a necessidade.

Hierarquia sugerida: School → Curriculum/Path → Unit → Lesson → Activity → Question. Questões de múltipla escolha inicialmente; posteriormente abertas, associação, sequências, reflexões e áudio. Separe gabaritos do payload público e avalie no servidor. Registre tentativas, respostas, feedback, revisão e domínio por competência.

## 5. Domínios e persistência

Identity (users, profiles, preferences, roles); Knowledge (sources, concepts, concept_relationships, references); Learning (paths, units, lessons, activities, content_versions); Assessment (questions, attempts, answers); HumanGrowth (dimensions, skills, user_skills, missions); Gamification (xp_transactions, achievements, levels); Rewards (wallets, seed_transactions); Marketplace (products, orders, redemptions). Habits, AI Mentor, SocialImpact e Community em fases posteriores. Use schemas PostgreSQL por domínio se compatível com as bibliotecas; registre decisão.

Use UUIDs, timestamps UTC, constraints, índices, migrations versionadas e seeds de desenvolvimento determinísticas. Modele ownership e autorização. Não armazene dados sensíveis sem necessidade. Não exponha gabaritos, segredos ou credenciais ao cliente. Não execute migrações destrutivas em produção sem autorização.

## 6. XP, Seeds e loja

XP acumulado não gastável, representa experiência educacional. Seeds são moeda virtual interna, conquistada por atividades elegíveis e gasta em produtos internos. Sem compra com dinheiro, saque, transferência, negociação, blockchain, apostas ou loot boxes no MVP. Não recompense crenças ou práticas religiosas. Conteúdo essencial permanece livre.

Regras configuráveis iniciais: lição 20 XP/5 Seeds; domínio 50/10; revisão 15/3; missão 30/5; desafio 25/5; unidade 100/20; meta semanal 75/15; trilha 500/100. Implemente somente eventos suportados; evite farming de repetições. Defina critérios e limites explicitamente. Níveis ilustrativos: 0, 500, 1500, 3000, 6000, 10000, 20000 XP.

Ledger append-only na aplicação, valores inteiros, identificador de evento único, idempotência, transações atômicas, autorização server-side, controle de concorrência e reversões compensatórias. Débito e entrega de item digital devem ser atômicos ou ter recuperação explícita. Saldo nunca negativo. Teste requisições concorrentes, retries, duplicatas, falha parcial e tentativa de compra sem saldo. Não aceite preço, XP ou Seeds calculados pelo cliente.

Loja inicial: temas, avatares e itens cosméticos ou complementares. Exemplos de preço: tema 80 Seeds, avatar 200. Desafios extras, biblioteca complementar, mentoria extra e certificado comemorativo são futuras opções. Não prometa entrega de itens físicos ou IA sem implementação e orçamento. Benefícios patrocinados reais e Floresta social são fases futuras, com recursos previamente garantidos, regras transparentes e revisão jurídica.

## 7. UX e acessibilidade

Interface original, mobile-first, acolhedora, humana, leve e esperançosa. Português do Brasil inicialmente; arquitetura internacionalizável. Design system com tokens, contraste WCAG 2.2 AA, navegação por teclado, foco visível, semântica, feedback acessível e reduced motion. Não copiar Duolingo. Use a árvore como visualização de progresso por competências, não como avaliação espiritual. Sementes, raízes, folhas, frutos e floresta como linguagem visual.

Fluxos: landing com missão transparente → cadastro/login → onboarding e objetivos → diagnóstico educacional não clínico → trilha → lição/exercício → feedback → progresso/XP/Seeds → carteira → loja → árvore. Admin com RBAC, CRUD editorial, revisão e publicação. Metas flexíveis, sem perda punitiva de streak, sem ranking humilhante. PWA instalável; cache apenas conteúdo apropriado, nunca dados privados em cache compartilhado. Offline de conteúdo público como evolução; sincronização de tentativas exige idempotência.

## 8. Segurança, privacidade e IA

LGPD e privacy by design: minimização, consentimento quando aplicável, política de privacidade, exportação/exclusão, retenção definida, controle de acesso e auditoria. Crenças e saúde são dados sensíveis; evite coletar no MVP. Público inicial adulto. Não use dados para publicidade direcionada. Proteja CSRF, XSS, injeção, sessão, rate limiting e endpoints administrativos. Separe ambientes e segredos; forneça .env.example sem valores reais.

Mentor IA futuro: explicações, adaptação, revisão e exercícios, com fontes, limites de custo e revisão humana. Não diagnosticar, não substituir profissionais, não apresentar interpretações como revelações divinas. Fluxo essencial independente de LLM.

## 9. MVP e critérios de aceite

Entregue um fluxo vertical real antes de ampliar o escopo:

1. Monorepo funcional, scripts dev/build/lint/typecheck/test e CI.
2. Banco e migrations, autenticação, papéis estudante/admin.
3. Design system e telas responsivas.
4. Uma trilha de demonstração, primeira lição funcional e estrutura para sete dias; conteúdo demonstrativo explicitamente identificado e revisável.
5. Tentativa persistida, correção server-side, feedback e progresso.
6. XP e Seeds concedidos uma única vez por evento elegível.
7. Carteira e compra de um item digital com débito seguro.
8. Dashboard e árvore inicial por competências.
9. Admin básico para criar, revisar e publicar conteúdo.
10. Testes unitários, integração com PostgreSQL e E2E do fluxo principal; documentação de deploy Vercel para ambos apps.

Critérios: usuário consegue entrar, aprender, receber feedback, ganhar Seeds, gastar Seeds e visualizar progresso após recarregar. Usuário não acessa dados de outro; estudante não publica conteúdo; chamadas repetidas não duplicam recompensa; compras concorrentes não geram saldo negativo; build e testes passam. Não declare sucesso de testes não executados. Identifique mocks, placeholders e limitações.

## 10. Documentação obrigatória

Crie AGENTS.md com missão, invariantes e comandos; README com setup; docs/foundation/manifesto.md, constitution.md, human-framework.md; docs/methodology/learning-framework.md, knowledge-base.md; docs/product/prd.md, roadmap.md, seeds-economy.md; docs/architecture/overview.md, database.md, security.md; docs/adr/ com decisões. Preserve este histórico e prompt no repositório. Documente referências verificadas e marque hipóteses e pendências.

## 11. Forma de trabalho

Inspecione primeiro o repositório e ferramentas disponíveis. Se vazio, inicialize a estrutura. Apresente um plano curto, registre ADRs essenciais e comece a implementar a primeira fatia vertical sem aguardar aprovação de decisões reversíveis. Solicite confirmação apenas para ações destrutivas, gastos, credenciais, deploy público ou decisões irreversíveis. Não invente credenciais nem faça deploy externo sem autorização.

Trabalhe em incrementos pequenos, execute testes após cada incremento, corrija falhas e mantenha backlog. Se houver bloqueio de credenciais ou rede, implemente o que puder localmente e documente o comando necessário; não simule uma integração como concluída. Ao final, informe arquivos alterados, decisões, comandos, resultados reais, limitações e próximos passos.

Roadmap indicativo: fundação → educação → gamificação → piloto. Priorize velocidade sustentável e simplicidade, sem sacrificar segurança, acessibilidade ou integridade das recompensas. Métricas de produto: domínio, retenção, aplicação prática, autonomia e impacto verificável; não maximizar tempo de tela.

**Comece agora pela inspeção do repositório, documentação fundadora e implementação do primeiro fluxo vertical. O objetivo é colocar uma experiência educacional funcional nas mãos de pessoas reais, preservando a essência espiritual e social do Evolum.**
