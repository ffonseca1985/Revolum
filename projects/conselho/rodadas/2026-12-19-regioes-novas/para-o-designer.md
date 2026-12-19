# Para o designer: seis símbolos de Trilha (pendência E-88)

Data: 19/12/2026. Origem: a sessão de regras, rodada `2026-12-19-regioes-novas`. Não há sessão de design aberta; este pedido fica aqui até alguém pegar.

## O pedido

As seis Trilhas de adulto criadas hoje (`content/paths/`) usam um símbolo provisório do catálogo. Cada uma precisa de um símbolo próprio.

- **Onde fica o catálogo:** `PATH_SYMBOLS`, em `packages/content/src/domain/path-look.ts`.
- **Onde fica o desenho:** `apps/web/lib/screens/map/path-symbols.tsx`.
- **Regra do teste:** um teste mantém as duas listas iguais. Por isso o id e o desenho entram na mesma mudança.
- **O que fica com a sessão de regras:** trocar o `symbol:` no arquivo de cada Trilha, depois que o desenho existir.

| Trilha (arquivo) | Região | Símbolo provisório | Cor | Ideia de partida |
|---|---|---|---|---|
| `negociar.yaml` | Negócios | `triangle-dots` | `#1e4d7a` | Aperto de mão. **Sem seta para cima:** lembra gráfico de ganho e promessa de renda, e a proposta 12 proíbe prometer resultado. |
| `conexoes.yaml` | Conexões | `speech-bubbles` | `#0f5e4f` | Três nós ligados, uma ponte ou um cordão de três dobras (Ec 4:12). A cor está perto da de Conviver (`#0b5f6b`): vale ajustar. |
| `empresa.yaml` | Empresa | `sprout` | `#3d4a5c` | Casa com alicerce ou prédio simples (Pv 24:3). |
| `dez_palavras.yaml` | As Dez Palavras | `lamparina` | `#5a3d8a` | Duas tábuas lisas, sem letras hebraicas e sem números. |
| `alianca.yaml` | A Aliança | `lamparina` | `#4a5a1e` | Arco-íris simples ou céu de estrelas (Gn 15:5). |
| `nova_alianca.yaml` | A Nova Aliança | `lamparina` | `#7a2e6b` | Mesa com pão e cálice, estrada ou ramo de oliveira. |

## Limites

- **Nada de símbolo judaico de enfeite:** sem estrela de Davi, sem menorá, sem letra hebraica.
- **Sem selo de fé:** a cruz não vira selo nem prêmio.
- **Nada de prêmio:** nada que pareça moeda, medalha ou troféu (I33).
- **Fé fora do jogo:** o símbolo mostra o tema da Região, não uma recompensa de fé (I44, I55).
- **Cor (RN-138):** contraste mínimo de 4,5:1 em todas as superfícies do tema. Vermelho e laranja ficam só para a ajuda. Se uma cor mudar, avise a sessão de regras.
- **Estilo:** futurista, em vetor e luz, sem pixel.

## Fontes

- Propostas: `projects/propostas/12` a `17` (19/12/2026).
- Especificação: `n-especificacao-revisao-3-2-4.md`, nesta pasta, pendência E-88.

## Pedido 2 (19/12/2026): botão da Palavra do Mestre (DF-23)

O botão "Entendi. Vou obedecer" passa a dizer só **"Entendi"**. Motivo (d2 T5): o leitor que ainda não crê não deve ser posto para prometer obediência; a Palavra oferece, não cobra.
