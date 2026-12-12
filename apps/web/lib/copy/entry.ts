/**
 * Entry screen text (RF-01): at most 4 lines.
 *
 * TODO(E4): read this from `content/ui/entrada.yaml`. That file needs the `biblical_evangelical` signature
 * and, for the sentence about the Jewish tradition, the `jewish` signature (RF-01 CA5). Until both exist
 * the text is `draft`: the founder and the two Reviewers write the final wording. The identity sentence
 * below is the starting text of the specification [d1].
 */
export const ENTRY_TITLE = "Aprenda coisas que ajudam na vida.";

/**
 * Proposta "da porta à volta para Casa" (12/12/2026, D1): the second line says how the game works. Still `draft`
 * until the founder and the Reviewers sign it (RF-01 CA5).
 */
export const ENTRY_LINES: readonly string[] = [
  "Contas, dinheiro, golpes, direitos e emoções, em minutos por dia. Você sai de Casa, pratica e volta com uma ferramenta.",
  "Um projeto cristão, com raiz judaica declarada, aberto a todas as pessoas.",
  "O essencial é gratuito para sempre.",
  "Não vendemos seus dados.",
];
