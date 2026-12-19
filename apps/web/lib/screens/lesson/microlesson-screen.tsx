"use client";

import type { Screen } from "@evolum/content/domain";
import { Button } from "@evolum/ui/button";
import { useState } from "react";
import { Listen } from "../../speech/listen";
import { GlowCard, Voice } from "./lesson-chrome";

/**
 * One idea per screen (RF-10), on a solid card or in the balloon of the narrator. "Ouvir" (only after a tap, RF-25
 * CA4) and "Explicar de outro jeito" (when a person wrote another text) always in sight.
 */
export function MicrolessonScreen({ screen, narrated, onNext }: { screen: Screen; narrated: boolean; onNext: () => void }) {
  const [alternative, setAlternative] = useState(false);
  const text = alternative && screen.alt_text ? screen.alt_text : (screen.text ?? "");
  const body = <p className="text-xl leading-relaxed whitespace-pre-line">{text}</p>;
  return (
    <div className="flex flex-col gap-5">
      {narrated ? <Voice>{body}</Voice> : <GlowCard>{body}</GlowCard>}
      <div className="flex flex-wrap gap-3">
        <Listen key={text} text={text} />
        {screen.alt_text ? (
          <Button variant="secondary" onClick={() => setAlternative(!alternative)}>
            {alternative ? "Voltar à explicação" : "Explicar de outro jeito"}
          </Button>
        ) : null}
      </div>
      <Button fullWidth className="lesson-next" onClick={onNext}>
        Continuar
      </Button>
    </div>
  );
}
