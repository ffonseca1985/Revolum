import { centsToCanonical, formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

const NAMES = ["Ana", "Rosa", "Paulo", "José"] as const;
const WEEKLY_REAIS = [5, 10, 15, 20, 25, 30, 40, 50] as const;

/**
 * p §10 q5 · Padrão com regra dada (N1) · numérica.
 * The rule is in the text (the same amount every week), so the question has one answer (p §1 item 4).
 */
export const patternWithGivenRuleV1 = defineTemplate({
  code: "padrao_regra_dada",
  version: 1,
  level: "N1",
  itemType: "numeric",
  build(rng) {
    const name = rng.pick(NAMES);
    const weeklyCents = rng.pick(WEEKLY_REAIS) * 100;
    const weeks = rng.int(4, 10);
    const totalCents = weeks * weeklyCents;
    const weekly = formatMoney(weeklyCents);
    const rule = `A cada semana, entram ${weekly}. Em ${weeks} semanas: ${weeks} × ${weekly} = ${formatMoney(totalCents)}.`;
    const lessCents = (weeks - 1) * weeklyCents;
    const moreCents = (weeks + 1) * weeklyCents;
    return {
      prompt:
        `${name} guarda ${weekly} toda semana. Depois de 1 semana, tem ${weekly}. ` +
        `Depois de 2 semanas, tem ${formatMoney(2 * weeklyCents)}. Quanto terá depois de ${weeks} semanas?`,
      answer: centsToCanonical(totalCents),
      answerLabel: formatMoney(totalCents),
      distractors: [
        { value: centsToCanonical(lessCents), label: formatMoney(lessCents), errorCode: "contou_uma_semana_a_menos" },
        { value: centsToCanonical(moreCents), label: formatMoney(moreCents), errorCode: "contou_uma_semana_a_mais" },
      ],
      explanations: {
        correct: rule,
        byError: {
          contou_uma_semana_a_menos: `Conte as semanas de novo: são ${weeks}, não ${weeks - 1}. ${rule}`,
          contou_uma_semana_a_mais: `Conte as semanas de novo: são ${weeks}, não ${weeks + 1}. ${rule}`,
        },
      },
      params: { name, weeklyCents, weeks },
    };
  },
});
