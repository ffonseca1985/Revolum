import type { Rng } from "./random.ts";
import type { TemplateDraft } from "./template.ts";

/**
 * Shared pure core of the estimation templates (parecer p adendo §3: estimativa_inteiros and estimativa_decimais).
 * The two codes only draw different numbers; this core turns a case into the same three-option choice. A change
 * here changes the output of both, and the lock test (outputSha256) catches it.
 */
export interface EstimationCase {
  readonly prompt: string;
  /** True when the claimed result is the exact one ("Sim"); false when it is off by an order of magnitude. */
  readonly claimIsRight: boolean;
  /** The right rounding, e.g. "48 + 31 fica perto de 50 + 30 = 80". */
  readonly estimate: string;
  /** A rounding that misreads the place value, e.g. "48 + 31 fica perto de 500 + 300 = 800". */
  readonly wrongEstimate: string;
  /** Why the wrong rounding is wrong, in one short sentence. */
  readonly wrongEstimateWhy: string;
  /** Claimed and exact results, as the person reads them ("709", "R$ 294,00"). */
  readonly claim: string;
  readonly exact: string;
  readonly params: Readonly<Record<string, number | string | boolean>>;
}

const SAY_YES = "sim";
const SAY_NO = "nao";
const SAY_NO_WRONG_ESTIMATE = "nao_outra_estimativa";

/**
 * Options are always the same three: "Sim" and "Não" with the right rounding, and "Não" with the wrong rounding,
 * shuffled with the seed. Only the verdict changes with the case, so the form of an option never gives the answer
 * away. Call it after the case is drawn: the shuffle is the last draw.
 */
export function estimationDraft(c: EstimationCase, rng: Rng): TemplateDraft {
  const yes = { value: SAY_YES, label: `Sim: ${c.estimate}` };
  const no = { value: SAY_NO, label: `Não: ${c.estimate}` };
  const noWrong = { value: SAY_NO_WRONG_ESTIMATE, label: `Não: ${c.wrongEstimate}` };
  const options = rng.shuffle([yes, no, noWrong]);
  const fix = `${c.wrongEstimateWhy} ${c.estimate}.`;
  if (c.claimIsRight) {
    const near = `${c.estimate}. ${c.claim} está perto disso.`;
    return {
      prompt: c.prompt,
      answer: yes.value,
      answerLabel: yes.label,
      distractors: [
        { ...no, errorCode: "recusou_conta_certa" },
        { ...noWrong, errorCode: "razao_errada" },
      ],
      options,
      explanations: {
        correct: `Faz sentido. ${near}`,
        byError: {
          recusou_conta_certa: `A conta está certa. ${near}`,
          razao_errada: `A conta está certa, e a estimativa errou. ${fix} ${c.claim} está perto disso.`,
        },
      },
      params: c.params,
    };
  }
  const far = `${c.estimate}. ${c.claim} está muito longe disso. A conta certa dá ${c.exact}.`;
  return {
    prompt: c.prompt,
    answer: no.value,
    answerLabel: no.label,
    distractors: [
      { ...yes, errorCode: "aceitou_sem_conferir" },
      { ...noWrong, errorCode: "razao_errada" },
    ],
    options,
    explanations: {
      correct: `Não faz sentido. ${far}`,
      byError: {
        aceitou_sem_conferir: `Confira antes de aceitar. ${far}`,
        razao_errada: `A resposta é "não", mas a estimativa errou. ${fix} ${c.claim} está muito longe disso. A conta certa dá ${c.exact}.`,
      },
    },
    params: c.params,
  };
}
