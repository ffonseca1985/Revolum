"use client";

import { Button } from "@evolum/ui/button";
import { useState } from "react";
import { completeReview } from "../../local/attempts";
import { uuidv7 } from "../../local/ids";
import type { ReviewPlan } from "../../local/profile-db";
import { ItemView } from "./item-view";
import { GlowCard } from "./lesson-chrome";
import { Practiced } from "./lesson-end";
import { toPlayable } from "./playable";

/**
 * A standalone review (`kind: review`, slot 99): Praticar (RN-29a) or the review of a Day of pause (RN-27).
 * The schedule moves only if the competency was due; that check is in completeReview, with the domain rules.
 * The result names what was practiced, never XP (I48).
 */
export function ReviewSession({ profileId, plan, label, onDone }: { profileId: string; plan: ReviewPlan; label: string; onDone: () => void }) {
  const [attempt] = useState(() => ({ id: uuidv7(), startedAt: new Date().toISOString() }));
  const [showResult, setShowResult] = useState(false);
  const item = toPlayable({ ...plan.source.item, slot: 99 }, attempt.id, 99, "review");

  if (!item || item.kind === "discernment") {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-lg">Esta revisão não abriu neste celular.</p>
        <Button fullWidth onClick={onDone}>
          Voltar
        </Button>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">Revisão feita</h2>
        <Practiced practiced={[label]} />
        <Button fullWidth onClick={onDone}>
          Continuar
        </Button>
      </div>
    );
  }

  return (
    <GlowCard>
      <ItemView
        item={item}
        answered={false}
        onFirstAnswer={(answer) => void completeReview(profileId, plan, attempt.id, attempt.startedAt, answer)}
        onNext={() => setShowResult(true)}
      />
    </GlowCard>
  );
}
