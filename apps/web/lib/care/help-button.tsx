"use client";

import { Button } from "@evolum/ui/button";
import { useCare } from "./care-provider";

/** "Preciso de ajuda agora": same place on every screen, no login, offline (I10, RF-07, RF-23). */
export function HelpButton() {
  const { openHelp } = useCare();
  return (
    <Button variant="help" onClick={() => openHelp()}>
      Preciso de ajuda agora
    </Button>
  );
}
