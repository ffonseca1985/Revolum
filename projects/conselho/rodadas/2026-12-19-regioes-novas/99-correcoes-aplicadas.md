# Correções aplicadas ao Trecho 1 (19/12/2026)

Pedido do fundador: *"ajuste tudo, veja se os ensinamentos estão fluidos e já vai arrumando"*.

Sete pareceres revisaram o Trecho 1 das seis Regiões: d2, t, hb, q, p, r e h (`*-revisao-trecho-1.md` nesta pasta). Somaram 12 bloqueios (B), cerca de 90 correções (C) e as sugestões (S). Todos os B e C foram aplicados. Cada arquivo de conteúdo diz no cabeçalho o que mudou e por quê, e registra num comentário a escolha feita quando dois pareceres divergiam. Tudo continua `draft`, sem assinatura.

## Bloqueios resolvidos

| Parecer | Onde | O que mudou |
|---|---|---|
| d2 T1 | Palavras das seis Trilhas | Deus e Jesus nunca falam na primeira pessoa pela boca do Mestre: o versículo abre com "Deus disse…" ou "Jesus disse…". |
| d2 B2 | `words/nova_alianca/03` | A Ceia deixou de ser ordem para qualquer leitor. Entraram Êx 13:8 e 1Co 11:33. |
| d2 C1 | `words/conexoes` | Saiu Pv 11:25, o versículo clássico da prosperidade. Entrou Hb 13:16. |
| d2 D1 / t | `words/dez_palavras/02` | Saiu Gl 5:1, que pusera a lei como escravidão. Entraram Gl 5:13-14 e Sl 119:45. |
| t B | `words/dez_palavras/03` | Saiu o par "medo judaico × amor cristão". |
| r B1 | `days/dez_palavras/03` | O Dia ganhou `sensitive_flags: [abuso_poder]`. A Descoberta saiu, porque RN-117 a proíbe em Dia com essa marca. |
| r B2 | `words/nova_alianca/05` | Saiu Mt 7:7-8 ao lado da cura, que lia como "faltou fé". Entrou Sl 62:8, com a frase "muita gente ora com fé e não é curada, e isso não é falta de fé". |
| q / p | `negociar` 01 e 06 | O valor do problema passou a ser o que a clínica deixa de ganhar. Os números da Camila ficaram coerentes do Dia 1 ao Dia 6. |
| q | `empresa/01` | Ciclo operacional e ciclo financeiro aparecem separados. |
| h | `conexoes` | A diligência contra pirâmide e "mentoria" paga passou a atravessar o Trecho: Dias 1, 3 e 5 e o Guardião. |
| h | `empresa/01` | A edição do IBGE ficou marcada [V FIN]. A frase sem fonte saiu. |
| hb | `words/empresa/05` | Salomão (1Rs 12:4) foi trocado por At 6:1-6. |

## Pedido do fundador durante a revisão

A Nova Aliança fica **centrada no versículo João 3:16**, não em Nicodemos:

- **Dia 1, "Deus amou o mundo assim":** abre com o versículo inteiro e o lê parte por parte. Nicodemos e Nm 21 ficam numa tela de contexto.
- **Dia 2, "Não para condenar":** lê os versículos 17 a 21.
- **Redação:** o versículo está em redação própria "(adaptado)". O texto literal de Almeida exige fonte licenciada (RN-53).

## Padrões corrigidos em todas as Trilhas

- **Itens:** nenhum Item premia "Depende". Os distratores deixaram de ser espantalhos: as razões erradas são plausíveis. Todo Dia com conta tem ao menos um Item N2.
- **Termos em inglês:** no máximo um por Dia, depois do nome em português e nunca em Item. "Post-mortem" virou "revisão depois da ação".
- **Dois andares (h):** cada Trecho de negócios tem um caso de quem começa (MEI, CLT, curso técnico) ao lado do caso de chegada.
- **Pessoas da Bíblia:** cada pessoa e cena aparece uma vez nas seis Regiões. Saíram as repetições de José, Jetro, Lucas e Hc 2:2, Davi e Golias, e Dt 8:2.

## Verificação

- `pnpm content:check`: 0 erros, 0 avisos.
- Testes: `@evolum/content` 289/289, web 144/144, arquitetura 47/47.
- `packages/content/vitest.config.ts` passou a usar `testTimeout: 30_000`. Os testes de build compilam todos os packs, e o conteúdo novo passou do limite de 5 s.

## Abertas para o fundador [F]

1. O botão "Entendi. Vou obedecer" (d2 T5). É tela, da sessão de design.
2. A regra "cada pessoa e cena uma vez nas seis Regiões" (hb). Foi aplicada como padrão. Roboão entrou como contraexemplo em `negociar/06`.
3. Leitura católica de `dez_palavras/01` e de `nova_alianca/03` antes de saírem de `draft`, enquanto `biblical_catholic` estiver desligado (d2 T6).
4. A exceção do lint para chamar Nicodemos de "fariseu" (I29). Hoje o texto diz "mestre de Israel" (Jo 3:10).
5. O convite de João 3:16 ("Quero ver" / "Agora não"), que depende de F-20.
6. Um rabino real sobre o escopo do ensino de Avot e sobre fonte judaica dentro da Palavra do Mestre.
7. O domínio `business_law`.
8. A flag nova `doenca` (r).

## Para n e o (spec e engenheiro)

- **Fontes judaicas:** `sages` passa a aceitar só literatura rabínica clássica (t T-07).
- **Versículos:** um banco de versículos para manter a mesma redação em todo o conteúdo, e a regra da numeração diferente entre Bíblias (d2 T3, T4).
- **Player:** o `promise_disclaimer` de uma Lição não aparece no player (r).
- **Fora das seis Regiões:** `words/renovar-a-mente/08` usa para Pv 21:5 uma redação ("levam à fartura… acaba na pobreza") diferente da redação revisada por d2. Fica para o editor do MVP.

## Depois das decisões do fundador (DF-23 a DF-29)

Ver `00-pergunta-e-decisoes.md`. O leitor cristão leigo leu As Dez Palavras e A Nova Aliança como católico e como evangélico. Não encontrou nada que bloqueie e corrigiu a redação, com o relatório em `leitor-cristao-leigo.md`.

Ficam pendentes:
- "não pereça" no próprio versículo: só com fonte licenciada (RN-53). Por enquanto, a tela avisa que muitas Bíblias dizem assim.
- Os rótulos judaicos ("baraita", "Kinyan Torá") confundem o leigo. Ficam para o Revisor `jewish`.
