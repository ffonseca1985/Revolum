"use client";

import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { Feedback } from "@evolum/ui/feedback";
import { Option } from "@evolum/ui/option";
import { useState } from "react";
import { useCare } from "../../care/care-provider";

/** Fixed options, no numeric scale and no free text (RF-24, I12). */
const OPTIONS = [
  { key: "well", label: "Bem" },
  { key: "so_so", label: "Mais ou menos" },
  { key: "unwell", label: "Mal" },
  { key: "risk", label: "Estou pensando em me machucar ou não quero mais viver" },
] as const;

type Reply = "thanks" | "support" | null;

/**
 * Check-in by buttons (RF-24). The answer is stored nowhere (CA2): it lives only in this component's
 * memory until the screen closes, and it never reaches a request, a log or an observability event (CA3).
 * The last option opens the help overlay directly.
 */
export function CheckIn() {
  const { openHelp } = useCare();
  const [reply, setReply] = useState<Reply>(null);

  return (
    <Card title="Como você está hoje?">
      <p className="text-base text-muted">Opcional. Sua resposta não fica guardada.</p>
      <div className="flex flex-col gap-3">
        {OPTIONS.map((option) => (
          <Option
            key={option.key}
            onClick={() => {
              if (option.key === "risk") {
                setReply(null);
                openHelp();
              } else {
                setReply(option.key === "well" ? "thanks" : "support");
              }
            }}
          >
            {option.label}
          </Option>
        ))}
      </div>
      {reply === "thanks" ? <Feedback kind="info" title="Obrigado por contar." /> : null}
      {reply === "support" ? (
        <Feedback kind="info" title="Obrigado por contar.">
          <p>Se estiver pesado, você não precisa passar por isso sozinho(a).</p>
          <Button variant="secondary" className="mt-2" onClick={() => openHelp()}>
            Ver contatos de ajuda
          </Button>
        </Feedback>
      ) : null}
    </Card>
  );
}
