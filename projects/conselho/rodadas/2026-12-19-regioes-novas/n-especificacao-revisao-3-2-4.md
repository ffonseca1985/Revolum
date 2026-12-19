# Especificação, Revisão 3.2.4: seis Regiões novas (delta)

> **Data:** 19/12/2026. Rodada `2026-12-19-regioes-novas`. Delta sobre a Revisão 3.2.3, para incorporar em J0. O que esta revisão não menciona fica como está.
> **Base:** `00-pergunta-e-decisoes.md` (DF-20 a DF-22) e as propostas 12 a 17. Conselho e verificação do engenheiro (o) **ainda não rodaram**: este texto registra o que foi construído e o que fica aberto.
> Marcas: **[H]** hipótese; **[V]** conferir; **[F]** só o fundador.

## 1. Catálogo

Todas são `audience: [adult]`, `status: draft` e sem assinatura. O build de produção não publica nenhuma delas.

| Código | Região | Dificuldade | Dias | Trechos (Guardião) | Escrito |
|---|---|---|---|---|---|
| `negociar` | Negócios | 3 | 18 | Preparar 1–6 (6) · Apresentar 7–12 · Fechar 13–18 | Dias 1–6, Tesouro `ficha-de-preparo-de-reuniao` |
| `conexoes` | Conexões | 2 | 18 | Construir a rede 1–6 (6) · Com quem andar 7–12 · O que vale 13–18 | Dias 1–6, Tesouro `mapa-da-minha-rede` |
| `empresa` | Empresa | 3 | 18 | Casa em ordem 1–6 (6) · Liderar pessoas 7–12 · Crescer e durar 13–18 | Dias 1–6, Tesouro `painel-do-dono` |
| `dez_palavras` | As Dez Palavras | 2 | 20 | Livres para quê 1–3 (sem Guardião) · 4–9 · 10–16 · 17–20 | Dias 1–3 |
| `alianca` | A Aliança | 2 | 19 | 1–3 (sem Guardião) · 4–11 · 12–15 · 16–19 | Dias 1–3 |
| `nova_alianca` | A Nova Aliança | 2 | 20 | 1–6 (6) · 7–10 · 11–16 · 17–20 | Dias 1–6, Tesouro `ata-em-cinco-linhas` |

O mapa "Dia da proposta → Dia da Trilha" de cada corte está no cabeçalho do arquivo da Trilha. **Guardiões dos Trechos ainda não escritos:** ficam fora de `segments` e aparecem num comentário (padrão de `renovar-a-mente`). RN-115 recusa `boss_day` sem Tesouro, e o Tesouro precisa da Missão do Dia do Guardião (RN-116). Entram junto com o Trecho.

## 2. Regras novas

**RN-187 (DF-22).** Todo Dia de lição das seis Trilhas tem Palavra do Mestre em `content/words/<Trilha>/NN.yaml`, com `desert`. A Palavra fica fora dos Itens, da correção e da moldura do Guardião. Não gera fato do Mapa (I7, I44). No Dia do Guardião, ela também existe, fora da moldura. **Isso não torna o Dia "Dia de fé" para I39** [V n, o].

**RN-188 (lint de termos, RN-58a).** Sete entradas novas em `content/lint/terms.yaml`:

- `curso-de-rico`;
- `rede-de-piramide`;
- `rotular-pessoas`;
- `empreender-sem-promessa`;
- `lei-como-ameaca-ou-barganha`;
- `antijudaismo`;
- `sinal-de-revisao-lei`.

Uma entrada pode ter `level: warning`: o termo marca o texto para o Revisor sem falhar o build. É o caso de "legalista", "judaizante" e "lei morta". "Fariseu" continua bloqueado pela entrada `fariseu` (I29), com exceção do editor por arquivo e campo. Há uma fixture por termo em `packages/content/src/terms.test.ts`.

**RN-189.** Lição de estudo bíblico, quando é `confessional: false` com `tradition: biblia`, aparece nas Regiões 15 a 17. Ela é estudo: pode ser `techne` ou `ethos` e não gera fato de fé. Hoje nenhuma regra exige `biblical_evangelical` numa Lição assim; os agentes o declararam à mão. **Proposta:** o `content:check` passa a exigir `biblical_evangelical` em toda Lição com `tradition: biblia`, e `jewish` quando o texto cita fonte judaica [V n, o].

## 3. Pendências (não são do fundador)

- **E-88 Símbolos.** As seis reusam um símbolo do catálogo (`triangle-dots`, `speech-bubbles`, `sprout`, `lamparina`). Cada uma pede um símbolo próprio à **sessão de design**, sem símbolo judaico de enfeite e sem cruz como selo. A cor de Conexões (`#0f5e4f`) fica perto da de Conviver [V c].
- **E-89 Texto livre local (RN-63).** As propostas querem guardar no aparelho o pitch, os números, o mapa da rede e a pergunta de fé. Não há campo permitido: as Missões mandam escrever no papel [V o].
- **E-90 Templates.** Os números são Itens autorais. Templates pedidos, ainda sem código nem assinatura MAT: `preco_por_valor`, `ponto_de_equilibrio`, `comparar_estruturas`, `valor_da_participacao`, `fluxo_de_caixa_buraco`, `custo_do_empregado`, `diluicao_por_rodada`, `pre_post_money`, `crescimento_vs_caixa`, `referencia_biblica`, `contagem_canon`, `horas_da_semana`, `contribuicao_proporcional`, `divisao_por_necessidade`, `porcoes_da_mesa`.
- **E-91 Falas de Guia.** Nenhuma fala nova, exceto duas de Sócrates em `alianca/02`: uma `biographical`, que reusa fato existente, e uma `source` (Críton 52d–e) [V d3, history]. Os fatos para amizade (comunidade pitagórica, Aristóteles EN VIII) precisam de registro em `content/guides/`.
- **E-92 `sages` com autor moderno.** `alianca` (Palavra 02) põe o rabino Jonathan Sacks em `sages`. O schema descreve `sages` como Talmud e Pirkei Avot [V n, `jewish`].
- **E-93 Fontes e números.**
  - Sobrevivência de empresas (IBGE × Sebrae) e limites de MEI, ME e EPP [V FIN].
  - Granovetter, Grant, Hewlett, Minto e Klein [V LS, h, q].
  - Berlin, Epicteto e Ashraf, Karlan e Yin [V history, FIN].
  - Deci e Ryan [V r].
  - Mendenhall [V history].
  - Todas as passagens adaptadas [V biblical_evangelical; `jewish` onde marcado].
- **E-94 Revisores desligados.** Os domínios `biblical_catholic` e `biblical_pentecostal`, que as propostas pedem, estão desligados (F-13).

## 4. Abertas para o fundador [F]

As dez de `00-pergunta-e-decisoes.md`, mais:

- **F-R1.** Dias a mais nos cortes: As Dez Palavras 20, A Aliança 19, A Nova Aliança 20. Ficam assim ou cortam mais?
- **F-R2.** O Dia 24 de Empresa ("Dez anos depois") e o Tesouro "Plano de dez anos" saíram no corte. Voltam?
- **F-R3.** Chamar Nicodemos de "fariseu" (proposta 17, §3.3) exige exceção do editor, assinada por d2 e `jewish`. Hoje o texto diz "mestre da lei".

## 5. Próximos passos

1. Conselho (`evolum-conselho`) sobre o Trecho 1 de cada Região, na ordem dos "Passo a passo" das propostas.
2. Verificação do engenheiro (o) desta revisão: RN-187 a RN-189 e E-88 a E-90.
3. Pedido à sessão de design: símbolo de cada Região e a tela de lição de estudo bíblico.
4. Depois da leitura do fundador, os Trechos 2 em diante.
