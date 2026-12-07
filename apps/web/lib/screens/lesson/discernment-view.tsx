"use client";

import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { Option } from "@evolum/ui/option";
import { useState } from "react";
import type { AuthoredPackItem } from "./playable";

/**
 * A discernment item (RF-12): a question of value, without answer key. After the choice it shows the positions and
 * their reasons, never "certo" or "errado" (CA2). The choice is kept nowhere and never queued (CA1, RN-25).
 */
export function DiscernmentView({ item, onNext }: { item: AuthoredPackItem; onNext: () => void }) {
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-semibold leading-snug">{item.prompt}</h2>
      <p className="text-lg text-muted">Aqui não tem resposta certa. Escolha o que você faria.</p>
      <div role="group" aria-label="Escolha uma opção" className="flex flex-col gap-2">
        {(item.options ?? []).map((text, index) => (
          <Option className="lesson-option" key={text} selected={choice === index} disabled={choice !== null} onClick={() => setChoice(index)}>
            {text}
          </Option>
        ))}
      </div>
      {choice !== null ? (
        <div role="status" className="flex flex-col gap-3">
          <p className="text-lg font-semibold">Veja como as pessoas pensam sobre isso:</p>
          {(item.positions ?? []).map((position) => (
            <Card key={position.text} title={position.text} headingLevel={3}>
              <p className="text-lg">{position.reasons}</p>
              {position.consequences ? <p className="text-lg">{position.consequences}</p> : null}
            </Card>
          ))}
          <Button fullWidth onClick={onNext}>
            Seguir
          </Button>
        </div>
      ) : null}
    </div>
  );
}
