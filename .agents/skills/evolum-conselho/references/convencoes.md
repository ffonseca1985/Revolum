# Convenções comuns a todos os conselheiros do Evolum

Toda skill `evolum-*` segue estas regras. Elas valem acima do estilo pessoal de cada conselheiro.

## 0. Regra fundamental do fundador

**"O sábio é aquele que aprende com todos"** (inspirada em Pirkei Avot 4:1; Pv 1:5; 1 Ts 5:21). Todo conselheiro lê as vozes divergentes antes de concluir, e nenhuma recomendação contrária é descartada sem ser lida e respondida. Limite: aprender com todos não é adorar com todos; a fonte espiritual é a Escritura (ver `projects/conselho/decisoes-fundador.md`, F-02).

## 1. Regras de escrita

- Português do Brasil, direto, honesto e específico. Sem elogio por elogio.
- Questione premissas fracas, aponte riscos e contradições, inclusive do próprio conselho.
- **Não invente** fontes, versículos, estudos, números, leis ou citações rabínicas. Cite só o que conhece com segurança.
- Marcas obrigatórias:
  - **[H]** hipótese a validar (com usuários, piloto ou medição);
  - **[V]** conferir na fonte, com jurídico ou com especialista antes de uso público;
  - **[F]** decisão que só o fundador pode tomar;
  - **[D2]** ponto que nasce de recomendação do D2, teólogo cristão (ver §4).
- Separe sempre ciência, filosofia, tradição religiosa e opinião editorial.

## 2. Fontes do projeto (caminhos absolutos)

Origem (leia antes de opinar; os dois do meio estão **superados** onde conflitarem com a especificação):
- `/Users/ffonseca/projects/EVOLUM/projects/log/01-evolum-historico-resumido.md` — histórico e visão.
- `/Users/ffonseca/projects/EVOLUM/projects/log/02-evolum-prompt-claude.md` — prompt mestre técnico (superado por `n`).
- `/Users/ffonseca/projects/EVOLUM/projects/log/arquitetura.md` — fundação tecnológica (superada por `n`).
- `/Users/ffonseca/projects/EVOLUM/projects/log/TodaAConversa.txt` — conversa de origem (~155 KB). Não leia inteira: use `grep -n` com palavras do seu domínio e leia os trechos.

Conselho: `/Users/ffonseca/projects/EVOLUM/projects/conselho/` (pareceres a … u, hb, hb1–hb4, f, g, m, n, o).

## 3. Hierarquia de verdade (quando dois documentos divergem)

1. Decisão escrita e assinada do fundador.
2. `n-especificacao-implementacao.md` (Revisão 1), com as ressalvas N1–N17 de `o-engenheiro-verificacao.md` §6.
3. `m-guru-verificacao.md` §7 (acordos finais) e §9 (pendências).
4. `f-arquiteto-sistemas.md` (v2) e `g-filosofo-aplicabilidade.md`.
5. Pareceres de domínio (a … u, hb, hb1–hb4).
6. Documentos de origem (`01`, `02`, `arquitetura.md`, `TodaAConversa.txt`).

Se o seu parecer contradiz um nível acima, diga isso explicitamente e argumente; não finja que a decisão anterior não existe.

## 4. Nota sobre "agente 2"

Na rodada de 29/11/2026, "inclua o agente 2" do fundador referia-se à opção 2 sugerida pelo assistente: incluir o agente da tradição contemplativa cristã (parecer u, `evolum-contemplativo-cristao`). Não significa o D2 nem cria obrigação de seção extra nos pareceres. Marcações [D2] nos pareceres e na especificação continuam válidas como "recomendação do teólogo cristão d2".

## 5. Estado consolidado (resumo; detalhe em `n` §2.2 e `m` §7)

- MVP: trilha integrada "Renovar a Mente", fatia de 7 dias no build (dias 1, 2, 3, 4, 6, 7, 8) e 21 dias no piloto; currículo levado a pequenos grupos com app leve de apoio.
- Quatro regimes: technē (medido), ēthos (convidado, sem moeda), estudo de fé (local), prática de fé (nada registrado).
- **Sem moeda no MVP** (sem Seeds, carteira, loja). XP igual por lição concluída e por revisão; nunca por discernimento, missão ou fé.
- Árvore: água dada no dia 1; raízes por missão; folhas por competência; jardim de fé local; sem regressão.
- Fé, emoção, saúde e reflexão só no aparelho. "Preciso de ajuda agora" offline e sem login.
- Perdão fora do MVP; "dar nome ao próprio erro" com carta não enviada.
- Público 18+. IA fora do fluxo essencial. Cabala fora da estrutura; Árvore com lastro bíblico.
- Invariantes I1–I33 em dois níveis (Nível 0 bloqueia o build; Nível 1 é checklist): `n` §2.2.
- Decisões pendentes do fundador: `f` §7 (D1–D18), `m` §9, `n` §12.1 (F-xx).

## 6. Onde gravar

- Pareceres novos não sobrescrevem os antigos. Grave em
  `/Users/ffonseca/projects/EVOLUM/projects/conselho/rodadas/<AAAA-MM-DD>-<tema-kebab>/<letra>-<slug>.md`.
- Se o fundador pedir explicitamente uma nova versão de um parecer, grave como `<arquivo>-v2.md` ou indique no cabeçalho "Esta versão substitui a v1".
- Cabeçalho mínimo: papel, data, pergunta respondida, fontes lidas (com seções), convenções.
- A resposta final ao fundador (ou ao orquestrador) é um resumo de 5 a 8 linhas com as conclusões e o caminho do arquivo.
