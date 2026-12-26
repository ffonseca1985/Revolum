# Evolum — Plataforma de Jogos Educacionais 3D

**Proposta 20 · 23/12/2026** · Pedido do fundador, enviado com a frase "em paralelo considere colocar essas info no projeto". O texto abaixo da linha é o original, sem edição. A resposta, com a análise do repositório, os conflitos, os contratos e o plano, está na [proposta 21](21-2026-12-23-resposta-claude-jogos-educacionais-3d.md). Nada deste pedido vira código antes das decisões da seção 13 da resposta.

---

Atue como um arquiteto de software sênior, game designer e desenvolvedor especializado em jogos educacionais 3D para aplicações web.

## 1. Objetivo

Evoluir o Evolum para uma plataforma de aprendizado imersivo, permitindo que os usuários adquiram conhecimentos por meio de jogos, simulações, exploração de ambientes, histórias interativas e tomada de decisões.

Não quero apenas quizzes com elementos de gamificação. Quero experiências que tenham aparência e comportamento de jogos reais, com personagens, cenários tridimensionais, animações e interações.

## 2. Direção visual

Adote uma identidade visual baseada em:

- Ambientes 3D estilizados.
- Modelos low-poly com acabamento visual refinado.
- Perspectiva isométrica ou câmera ortográfica.
- Personagens carismáticos e animados.
- Iluminação suave, sombras e profundidade.
- Cenários coloridos, modernos e imersivos.
- Transições fluidas.
- Interfaces integradas à identidade visual existente do Evolum.
- Experiência responsiva para computadores, tablets e celulares.

O resultado não deve parecer um dashboard convencional com componentes 3D adicionados, mas uma experiência genuinamente interativa.

Evite modelos excessivamente realistas ou complexos que comprometam o desempenho.

## 3. Stack tecnológica recomendada

Avalie a arquitetura atual do Evolum antes de introduzir novas dependências.

Considere:

- Three.js.
- React Three Fiber.
- React Three Drei.
- React Three Rapier, quando houver necessidade de física.
- Zustand para gerenciamento de estado, caso seja compatível com a arquitetura existente.
- GLTF/GLB para modelos tridimensionais.
- TypeScript.
- WebGL.

Utilize as seguintes skills quando estiverem disponíveis:

- `react-three-fiber-game`
- `react-three-fiber`
- `build-isometric-arpg`

Adapte as práticas dessas skills ao contexto educacional do Evolum.

## 4. Arquitetura modular de jogos

Não desenvolva jogos como componentes isolados e sem padronização.

Projete um Game SDK reutilizável que permita criar novos jogos sem reimplementar funcionalidades comuns.

O SDK deverá considerar:

- Ciclo de vida dos jogos.
- Carregamento de assets.
- Gerenciamento de cenas.
- Movimentação de personagens.
- Sistema de câmera.
- Detecção de colisões.
- Interação com objetos.
- Sistema de diálogos.
- Objetivos e missões.
- Pontuação.
- Níveis de dificuldade.
- Recompensas.
- Persistência do progresso.
- Eventos de gameplay.
- Métricas de aprendizado.
- Pausa, retomada e reinicialização.
- Suporte a teclado, mouse e touchscreen.

Separe a lógica de domínio da renderização tridimensional.

A engine de jogos não deve ser responsável diretamente pelas regras de negócio da plataforma.

## 5. Contratos de integração

Defina interfaces TypeScript padronizadas para representar:

- GameDefinition.
- GameSession.
- GameProgress.
- GameObjective.
- GameEvent.
- GameResult.
- LearningOutcome.
- DifficultyLevel.
- Reward.
- Mission.

Cada jogo deverá informar quais competências desenvolve, quais objetivos educacionais possui e como o desempenho do usuário será avaliado.

A conclusão de um jogo não deve ser medida exclusivamente pela pontuação, mas também pela compreensão e aplicação dos conhecimentos.

## 6. Tipos de jogos

A arquitetura deverá permitir a criação de diferentes categorias:

### Simulações

- Administrar um orçamento.
- Realizar compras em um supermercado.
- Gerenciar uma empresa.
- Organizar recursos.
- Tomar decisões financeiras.

### Aventuras

- Explorar ambientes.
- Resolver enigmas.
- Encontrar objetos.
- Interagir com personagens.
- Desbloquear novas regiões.

### Jogos de estratégia

- Construir uma cidade.
- Administrar recursos naturais.
- Resolver problemas de infraestrutura.
- Equilibrar necessidades econômicas e sociais.

### Histórias interativas

- Conversar com personagens.
- Escolher diferentes caminhos.
- Compreender as consequências das decisões.
- Desenvolver competências emocionais, sociais e éticas.

### Desafios cognitivos

- Raciocínio lógico.
- Memória.
- Matemática.
- Resolução de problemas.
- Reconhecimento de padrões.

## 7. Mundo explorável

Considere a possibilidade de criar um mundo central tridimensional que funcione como um hub educacional.

Cada região ou estabelecimento pode representar uma área de conhecimento:

- Banco: educação financeira.
- Biblioteca: literatura e filosofia.
- Laboratório: ciências.
- Mercado: matemática e economia.
- Praça: ética e relações sociais.
- Escola: conhecimento geral.

O usuário poderá explorar esses ambientes, interagir com personagens e iniciar missões.

O mundo deverá ser expansível sem exigir alterações estruturais significativas.

Não implemente um mundo aberto completo na primeira etapa.

## 8. Metodologia educacional

Cada experiência deverá seguir, quando aplicável, o seguinte ciclo:

1. Apresentação de uma situação concreta.
2. Exploração do ambiente.
3. Tomada de decisão.
4. Visualização das consequências.
5. Feedback contextualizado.
6. Aplicação do conhecimento em um novo desafio.
7. Registro da evolução do usuário.

Priorize aprendizado por experiência, e não memorização isolada.

As recompensas devem incentivar o desenvolvimento de competências, evitando mecanismos manipulativos ou punitivos.

## 9. Performance

Considere que o Evolum será executado em navegadores e dispositivos com capacidades diferentes.

Implemente ou planeje:

- Lazy loading dos jogos.
- Carregamento progressivo de assets.
- Reutilização de modelos e materiais.
- Instanced meshes quando apropriado.
- Compressão de modelos e texturas.
- Controle adaptativo de qualidade gráfica.
- Liberação de recursos ao sair de uma cena.
- Tratamento de falhas gráficas.
- Isolamento da renderização 3D do restante da aplicação.

Não introduza um servidor dedicado para processamento gráfico sem necessidade comprovada.

## 10. Primeira prova de conceito

Desenvolva uma experiência inicial chamada **O Mercado Inteligente**.

O cenário será um pequeno supermercado tridimensional, com:

- Prateleiras.
- Produtos.
- Caixa.
- Personagens.
- Carrinho ou cesta de compras.
- Câmera isométrica.
- Movimentação e interação com objetos.

O jogador receberá um orçamento, uma lista de necessidades e objetivos.

Ele deverá selecionar produtos, comparar preços, respeitar o orçamento e tomar decisões de compra.

Ao finalizar, receberá feedback sobre as decisões e os conhecimentos aplicados.

Essa experiência deverá validar a arquitetura do Game SDK e servir como referência para futuros jogos.

## 11. Testes

Valide:

- Movimentação e controles.
- Interações com objetos.
- Regras de pontuação.
- Conclusão de objetivos.
- Persistência do progresso.
- Reinicialização de sessões.
- Desempenho em dispositivos móveis.
- Integração com os sistemas existentes.
- Correção dos conceitos educacionais.

## 12. Processo de implementação

Antes de alterar o código:

1. Analise a organização atual do repositório.
2. Identifique os padrões arquiteturais existentes.
3. Verifique quais funcionalidades já estão disponíveis.
4. Identifique riscos, limitações e dependências.
5. Proponha uma estrutura de diretórios.
6. Defina os contratos de integração.
7. Apresente um plano de implementação incremental.

Não reestruture toda a aplicação nem substitua tecnologias existentes sem justificativa.

Comece com uma prova de conceito funcional, visualmente refinada e de escopo controlado. Evite abstrações prematuras.

O objetivo final é transformar o Evolum em uma plataforma capaz de receber continuamente novos jogos educacionais, preservando consistência visual, qualidade pedagógica, desempenho e manutenção do código.