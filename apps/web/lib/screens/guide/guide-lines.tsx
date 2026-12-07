"use client";

import type { GuidePack, PackGuideLine } from "@evolum/content/domain";
import { useEffect, useState } from "react";
import { loadManifest, loadPack } from "../../packs/pack-client";
import { GuideBalloon, GuideIntro } from "./guide-balloon";

/** The Guia packs of manifest.guides (same for everybody, no credentials, I11). A Guia that does not load is left out. */
async function loadGuides(codes: readonly string[]): Promise<Record<string, GuidePack>> {
  const manifest = await loadManifest();
  const entries = await Promise.all(
    codes.map(async (code) => {
      const hash = manifest?.guides[code];
      const file = hash ? ((await loadPack(hash).catch(() => null)) as unknown as GuidePack | null) : null;
      return file?.kind === "guide" ? ([code, file] as const) : null;
    }),
  );
  return Object.fromEntries(entries.filter((entry) => entry !== null));
}

/**
 * The lines of the Guias of a Day (RF-46), each in a balloon with the Guia's name. "Quem é este guia?" opens by itself
 * on the Guia's first Day in the Trilha (`first`) and stays one tap away on the others. Nothing here is saved.
 */
export function GuideLines({ lines, first }: { lines: readonly PackGuideLine[]; first: readonly string[] }) {
  const [guides, setGuides] = useState<Record<string, GuidePack> | null>(null);
  const codes = [...new Set(lines.map((line) => line.guide))];
  const key = codes.join(",");

  useEffect(() => {
    let live = true;
    void loadGuides(key.split(",")).then((loaded) => live && setGuides(loaded));
    return () => {
      live = false;
    };
  }, [key]);

  if (!guides) return null;
  return (
    <section aria-label="Fala do Guia" className="flex flex-col gap-4">
      {codes.map((code) => {
        const guide = guides[code];
        if (!guide) return null;
        return (
          <div key={code} className="flex flex-col gap-3">
            <GuideIntro guide={guide} open={first.includes(code)} />
            {lines
              .filter((line) => line.guide === code)
              .map((line) => (
                <GuideBalloon key={line.text} name={guide.name} line={line} />
              ))}
          </div>
        );
      })}
    </section>
  );
}
