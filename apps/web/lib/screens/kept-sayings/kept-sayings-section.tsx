"use client";

import type { EncountersPack } from "@evolum/content/domain";
import { Card } from "@evolum/ui/card";
import { useEffect, useState } from "react";
import { forgetSaying, listKeptSayings, type KeptSaying } from "../../local/kept-sayings";
import { useActiveProfile } from "../../local/use-active-profile";
import { loadEncounters } from "../../packs/pack-client";

/**
 * Eu > Frases guardadas (RF-68, Revisão 3.2.1). The sayings kept with "Levar comigo", newest first, with who said it
 * and the reference. No count, no "X of Y", no gap (CA5). A saying that left the pack disappears without error (CA4).
 * The person removes each one (CA2). Device only (I60). Shows nothing when there is nothing kept.
 */
export function KeptSayingsSection() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : null;
  const [kept, setKept] = useState<KeptSaying[]>([]);
  const [pack, setPack] = useState<EncountersPack | null>(null);

  useEffect(() => {
    if (!profileId) return;
    let alive = true;
    void Promise.all([listKeptSayings(profileId), loadEncounters()]).then(([list, enc]) => {
      if (!alive) return;
      setKept(list);
      setPack(enc);
    });
    return () => {
      alive = false;
    };
  }, [profileId]);

  const rows = kept.flatMap((k) => {
    for (const figure of pack?.figures ?? []) {
      const saying = figure.sayings.find((s) => s.id === k.saying_id);
      if (saying) return [{ id: k.saying_id, who: figure.name, text: saying.text, reference: saying.reference }];
    }
    return [];
  });
  if (!profileId || rows.length === 0) return null;

  const remove = (id: string) => {
    setKept((list) => list.filter((k) => k.saying_id !== id));
    void forgetSaying(profileId, id).catch(() => undefined);
  };

  return (
    <Card title="Frases guardadas" headingLevel={2}>
      <ul className="flex flex-col gap-4">
        {rows.map((row) => (
          <li key={row.id} className="flex flex-col gap-1 border-b border-line/40 pb-3">
            <p className="text-lg">{row.text}</p>
            <p className="text-sm text-muted">
              {row.who}
              {row.reference ? ` · ${row.reference}` : ""}
            </p>
            <button type="button" className="self-start min-h-touch text-sm underline underline-offset-4" onClick={() => remove(row.id)}>
              Tirar esta frase
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
