"use client";

import { Button } from "@evolum/ui/button";
import { useState } from "react";
import { useCare } from "../../care/care-provider";
import { declareAdult, type DeviceProfile } from "../../local/meta-db";

/**
 * RF-04 (entry): before the first lesson. No date of birth (CA2). "Tenho menos de 18" reaches no lesson and keeps the
 * help at hand (CA3); that answer is kept nowhere. The 18+ declaration stays on the device, in the profile.
 */
export function AgeDeclaration({ onDeclared }: { onDeclared: (profile: DeviceProfile) => void }) {
  const [minor, setMinor] = useState(false);
  const { openHelp } = useCare();

  if (minor) {
    return (
      <div className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">O Evolum ainda não atende menores de 18 anos.</h2>
        <p className="text-lg">Se precisar de ajuda agora, toque no botão abaixo.</p>
        <Button variant="help" fullWidth onClick={() => openHelp()}>
          Preciso de ajuda agora
        </Button>
      </div>
    );
  }

  return (
    <div className="ev-glass flex flex-col gap-5 rounded-3xl p-5">
      <h2 className="text-2xl font-semibold">O Evolum é para pessoas com 18 anos ou mais.</h2>
      <Button fullWidth className="ev-raised" onClick={() => void declareAdult().then(onDeclared)}>
        Tenho 18 anos ou mais
      </Button>
      <Button variant="secondary" fullWidth onClick={() => setMinor(true)}>
        Tenho menos de 18
      </Button>
    </div>
  );
}
