"use client";

import { Button } from "@evolum/ui/button";
import { useCare } from "./care-provider";

/** "Preciso de ajuda agora": same place on every screen, no login, offline (I10, RF-07, RF-23). Never animates (`ev-still`, RNF-18). */
export function HelpButton() {
  const { openHelp } = useCare();
  return (
    <Button variant="help" className="ev-still shadow-[0_0_0_2px_#fff,0_4px_10px_-4px_rgb(180_35_24/0.6)]" onClick={() => openHelp()}>
      Preciso de ajuda agora
    </Button>
  );
}
