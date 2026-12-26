# Pedido à sessão de design: ver o outro no planeta

Data: 23/12/2026. Base: [proposta 18](18-2026-12-23-muitos-mundos.md) e [ADR](../../docs/adr/muitos-mundos.md).

O fundador quer abrir o Evolum em dois navegadores, com uma pessoa em cada, e ver uma na tela da outra. O backend está pronto e é só local. **Falta a tela, que é decisão da sessão de design. O visual atual não muda:** o outro boneco entra no planeta que já existe.

## O que a tela precisa ter

**Primeiro (o que o fundador quer ver):**

1. Escolher quem é a pessoa neste navegador, entre as quatro fictícias.
2. Criar convite e entrar com um código, aceitando a Lei comum (seção 3 da proposta 18) antes.
3. Desenhar no planeta os bonecos de `characters` e atualizar quando andam.
4. Mostrar a fala pronta sobre o boneco.
5. "Voltar para casa".

**Depois:** itens com passo a passo, "Me ensina isso?", presentes, afinidade, bloquear e desbloquear, denunciar, regras da casa.

## Regras que a tela não pode quebrar

- Só em desenvolvimento, atrás de flag desligada por padrão. Nunca em build de produção nem com Perfil de menor.
- "Preciso de ajuda agora" sempre visível, também na visita (I10).
- Não dizer "está online", nem quando a pessoa entrou pela última vez.
- Mundo fechado e bloqueio têm o mesmo texto: "Este mundo está fechado."
- Pedido repetido mostra "Você já fez este pedido.", sem dizer que houve recusa.
- Sem número de visitas, amigos ou presentes.
- Modo calmo e `prefers-reduced-motion`: o outro boneco muda de lugar sem animação.
- A regra de permissão vem do serviço. A tela não a recalcula.

## Como ligar

`pnpm worlds:service` sobe em `http://127.0.0.1:4180`. Aceita só páginas locais. O estado some ao desligar.

O `fetch` precisa de `credentials: "omit"` (regra do ESLint). O token vai no cabeçalho `authorization`, nunca na URL; guardado em `sessionStorage`, cada aba pode ser uma pessoa.

| Rota | Uso |
|---|---|
| `GET /people` | `{ people: [{ id, name, color }], phrases: [id], lawVersion }` |
| `POST /login` | corpo `{ personId }`, devolve `{ token }` |
| `GET /events` | fluxo aberto: uma linha JSON com a visão completa a cada mudança |
| `POST /act` | corpo é uma ação; devolve `{ ok: true, code? }` ou `{ ok: false, reason }` |

**Posição:** `at: [x, y, z]`, ponto na esfera unitária, o mesmo formato de `Vec3` em `planet-math.ts`. O começo é `P0`. Ao andar, mande no máximo uma posição a cada 70 ms.

**Visão (`/events`):**

| Campo | Conteúdo |
|---|---|
| `me`, `role` | quem sou; `owner` em casa, `visitor` em visita |
| `place` | `{ worldId, name, hostId, color }` |
| `may` | `{ talk, gift }`: o que mostrar como disponível |
| `characters` | `[{ id, name, color, at, phrase, phraseAt }]`, inclui a própria pessoa |
| `exhibits` | itens do mundo atual: `{ id, label, steps, exposed, learned, asked }` |
| `mine` | `{ rules, exhibits, blocked }` do meu mundo |
| `wishes`, `requests`, `approved`, `gifts`, `recommendations` | o que espera resposta minha e o que me foi recomendado |

**Ações (`/act`, campo `type`):**

| `type` | Outros campos |
|---|---|
| `move` | `at` |
| `say` | `phrase` |
| `invite` | devolve `code` |
| `enter_with_code` | `code`, `lawVersion` |
| `leave` | |
| `end_visit` | `visitorId` |
| `ask`, `enter_approved` | `worldId` (`enter_approved` também `lawVersion`) |
| `answer` | `requesterId`, `accept` |
| `ask_to_learn` | `exhibitId` |
| `dismiss_wish` | `exhibitId`, `fromId` |
| `offer` | `exhibitId`, `toId` |
| `answer_gift` | `giftId`, `accept` |
| `expose` | `exhibitId`, `exposed` |
| `rules` | `rules: { open, recommendable, acceptsGifts, acceptsTalk }` |
| `block`, `unblock` | `personId` |
| `report` | |

**Falas (`phrases`):** `hello` Olá! · `teach_me_this` Me ensina isso? · `may_i_show_you_something` Posso te mostrar uma coisa? · `i_learned_from_you` Aprendi com você · `thank_you` Obrigado · `not_now` Agora não · `goodbye` Até mais.

## Pronto quando

Com o serviço no ar, Ana no Chrome e Beto no Safari: Beto entra com o código, cada um vê o outro no planeta, Beto anda e Ana vê, Beto fala e Ana lê. Sem o serviço ou com a flag desligada, o Evolum fica igual a hoje.
