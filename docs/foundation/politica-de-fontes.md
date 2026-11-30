# Política de fontes do Evolum

> Versão de 29/11/2026. Base: decisão do fundador F-02 (fontes), F-03 (Cabala), F-09 (texto bíblico) e F-13 (revisão teológica); especificação RN-53, RN-54, RN-56, RN-57, I13, I29, I31 e I34; tabela de fontes do arquiteto (f §1.2), ajustada às decisões do fundador.

## Regra fundamental e seu limite

**"O sábio é aquele que aprende com todos."** O Evolum aprende com pessoas, filosofia e ciência. Elas ensinam como **método e experiência**.

**Limite: aprender com todos não é adorar com todos.** A fonte espiritual é a Escritura. As outras fontes não são caminhos espirituais concorrentes.

## Quem fala, e com que papel (F-02)

| Fonte | Papel | Como entra | Regras | Quem assina |
|---|---|---|---|---|
| **Bíblia** | **Norma** do conteúdo de fé | Histórias da coleção "Gente que voltou", Versículo-chave, fundamento das práticas | Referência sempre visível; nunca gerada por IA; textos de promessa sempre com contexto (RN-50, RN-51) | Revisor evangélico (`biblical_evangelical`) |
| **Tradição judaica** (incluindo a Cabala) | **Raiz** das Escrituras, com **voz própria** | Blocos da tradição judaica e Mapa das Sefirot (só onde a spec permite) | Fala por si; sem supersessionismo; nenhuma frase de "cumprimento" cristão depois de uma fonte judaica; sem "fariseu" como insulto; sem Nomes divinos, ritos ou escrita hebraica como enfeite; nunca dá ordem, promessa ou diretriz de fé (RN-57) | Revisor judeu (`jewish`), **com Veto** |
| **Tradição cristã e contemplativa** | **Testemunhas**, não autoridade | Práticas de fé com nome simples na tela | Cada prática se apoia primeiro num texto bíblico; sempre ao lado de uma versão reflexiva sem invocação | Revisor evangélico |
| **Filosofia** | **Método**, rotulada | Pergunta socrática, deliberação, exame do dia | Rotulada como filosofia; nunca como espiritualidade concorrente; a dicotomia do controle sempre junto de direitos e caminhos coletivos | Editor |
| **Ciência** | **Método e evidência**, rotulada | Bloco "O que a ciência observa", separado do texto espiritual | `evidence_level` obrigatório; nada de "a ciência comprova a oração", "neuroplasticidade", QI ou cura. A respiração lenta entra como fisiologia, não como prática espiritual | Profissional habilitado do domínio |
| **Budismo, confucionismo e outras religiões** | **Fora** | Nenhum conteúdo, termo ou prática | Ficam fora **por identidade, não por juízo**. Nenhuma religião é desqualificada ou demonizada, incluindo as de matriz africana (I31) | — |

Ubuntu (filosofia africana) fica para depois do piloto (F-18).

## Cabala (F-03)

A Cabala entra como parte da tradição judaica (`tradition: judaica`), nunca como norma. Ela aparece **só** no Mapa das Sefirot e nos Blocos da tradição judaica assinados pelo Revisor judeu. Nunca entra no progresso, na Árvore, no XP, no servidor, em métricas ou em notificações (I6). Não há leitura cristológica das Sefirot. Sem Revisor judeu, o Mapa não sai.

## Texto bíblico: recontar + Versículo-chave (F-09, RN-53)

No piloto não há tradução bíblica licenciada. Por isso:

1. Toda História traz o **Texto recontado**: narração própria, em linguagem simples, escrita pelo editor e assinada pelo revisor evangélico. Não é tradução de terceiros.
2. Toda História destaca um **Versículo-chave**, com referência estruturada, em redação própria fiel e com a marca **"(adaptado)"**.
3. A referência aparece sempre (ex.: "Gênesis 12:1-4"). O botão "Ler na sua Bíblia" mostra só a referência em letra grande, sem link externo.
4. Texto literal de uma tradução só entra com licença registrada que permita distribuição em pack público. Mesmo assim, **nunca entra no repositório**, que é público.
5. Nenhum texto bíblico, versículo ou citação é gerado por IA (I15).

## Regras que valem para todo bloco

- Todo bloco factual ou bíblico declara `reference`, `tradition` e `layer` (I13, RN-56).
- Relações entre tradições são `inspira`, `analogia_parcial` ou `diverge_de`. **Nunca `equivale_a`.**
- Conteúdo de fé só é publicado com assinatura do Revisor do domínio. Conteúdo judaico só com assinatura `jewish` (RN-54, RN-59).
- Nenhuma lição de esforço ou contentamento sem tratar, na mesma unidade, de necessidade material e direitos (I25: "farinha e Torá" e Mt 6:25-34).
- Neutralidade político-partidária (I20).
