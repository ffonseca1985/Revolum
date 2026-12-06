"use client";

import type { Screen } from "@evolum/content/domain";
import { Button } from "@evolum/ui/button";
import { useState } from "react";
import { Listen } from "../../speech/listen";

/** One idea per screen (RF-10), with "Ouvir" and "Explicar de outro jeito" when a person wrote another text. */
export function MicrolessonScreen({ screen, listen, onNext }: { screen: Screen; listen: boolean; onNext: () => void }) {
  const [alternative, setAlternative] = useState(false);
  const text = alternative && screen.alt_text ? screen.alt_text : (screen.text ?? "");
  return (
    <div className="flex flex-col gap-5">
      <p className="text-xl leading-relaxed whitespace-pre-line">{text}</p>
      <div className="flex flex-wrap gap-3">
        {listen ? <Listen key={text} text={text} /> : null}
        {screen.alt_text ? (
          <Button variant="quiet" onClick={() => setAlternative(!alternative)}>
            {alternative ? "Voltar à explicação" : "Explicar de outro jeito"}
          </Button>
        ) : null}
      </div>
      <Button fullWidth onClick={onNext}>
        Continuar
      </Button>
    </div>
  );
}
