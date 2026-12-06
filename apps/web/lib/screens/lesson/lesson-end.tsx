import { REWARD_RULES, type LearningFactType, type RewardOutcome } from "@evolum/economy/domain";
import { Button } from "@evolum/ui/button";

/** XP lines of a result: "guardado neste celular" for the Visitor (RF-14 CA2). Nothing in calm mode (CA1, RN-11). */
export function XpLines({ outcomes, calm }: { outcomes: { fact: LearningFactType; outcome: RewardOutcome; reason: string }[]; calm: boolean }) {
  if (calm) return null;
  if (outcomes.some((o) => o.outcome === "capped")) return <p className="text-xl font-semibold">Por hoje está ótimo.</p>;
  const granted = outcomes.filter((o) => o.outcome === "granted");
  if (granted.length === 0) return <p className="text-lg">O XP deste Dia já estava guardado neste celular.</p>;
  return (
    <div className="flex flex-col gap-1">
      {granted.map((o) => (
        <p key={o.reason} className="text-xl">
          <span className="font-semibold">+{REWARD_RULES.find((rule) => rule.fact === o.fact)?.xp} XP guardado neste celular</span> <span className="block text-lg">{o.reason}</span>
        </p>
      ))}
      <details className="text-lg">
        <summary className="min-h-touch cursor-pointer py-2 text-primary underline underline-offset-4">Por que ganhei isso?</summary>
        <p>
          Você ganha 10 XP quando conclui a lição de um Dia, uma vez por Dia. Acertar não é exigido: “Não sei” também conta. Uma revisão vale o
          mesmo. O XP fica guardado só neste celular até você criar uma conta.
        </p>
      </details>
    </div>
  );
}

/** Fim da Lição (RF-14): what was practiced and the XP. */
export function LessonEnd({
  practiced,
  lesson,
  review,
  calm,
  onNext,
}: {
  practiced: string[];
  lesson: RewardOutcome;
  review: RewardOutcome | null;
  calm: boolean;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-semibold">Lição concluída</h2>
      {practiced.length > 0 ? <p className="text-xl">Você praticou: {practiced.join(", ")}.</p> : null}
      <XpLines
        calm={calm}
        outcomes={[
          { fact: "lesson_completed", outcome: lesson, reason: "Por concluir a lição." },
          ...(review ? [{ fact: "review_done" as const, outcome: review, reason: "Pela revisão." }] : []),
        ]}
      />
      <Button fullWidth onClick={onNext}>
        Continuar
      </Button>
    </div>
  );
}
