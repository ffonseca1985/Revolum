"use client";

import type { GuidePack, PackGuideLine } from "@evolum/content/domain";
import { useEffect, useState } from "react";
import { loadArt } from "../../packs/art-client";
import { loadManifest, loadPack } from "../../packs/pack-client";
import { GuideBalloon, GuideIntro, type Portrait } from "./guide-balloon";

interface LoadedGuide {
  readonly guide: GuidePack;
  readonly portrait: Portrait | null;
}

/**
 * The Guia packs of manifest.guides and the drawing of each one's default pose, the first (RN-120 has no `pose` on a
 * line). Same for everybody, no credentials (I11). A Guia that does not load is left out; a drawing that does not
 * load leaves the initial in its place.
 */
async function loadGuides(codes: readonly string[]): Promise<Record<string, LoadedGuide>> {
  const manifest = await loadManifest();
  const entries = await Promise.all(
    codes.map(async (code) => {
      const hash = manifest?.guides[code];
      const guide = hash ? ((await loadPack(hash).catch(() => null)) as unknown as GuidePack | null) : null;
      if (guide?.kind !== "guide") return null;
      const pose = guide.poses[0];
      const art = pose?.art ? manifest?.art?.[pose.art] : undefined;
      const src = art ? await loadArt(art) : null;
      return [code, { guide, portrait: pose && src ? { src, alt: pose.alt } : null }] as const;
    }),
  );
  return Object.fromEntries(entries.filter((entry) => entry !== null));
}

/**
 * The lines of the Guias of a Day (RF-46), each in a balloon with the Guia's name. "Quem é este guia?" opens by itself
 * on the Guia's first Day in the Trilha (`first`) and stays one tap away on the others. Nothing here is saved.
 */
export function GuideLines({ lines, first }: { lines: readonly PackGuideLine[]; first: readonly string[] }) {
  const [guides, setGuides] = useState<Record<string, LoadedGuide> | null>(null);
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
        const loaded = guides[code];
        if (!loaded) return null;
        const { guide, portrait } = loaded;
        return (
          <div key={code} className="flex flex-col gap-3">
            <GuideIntro guide={guide} portrait={portrait} open={first.includes(code)} />
            {lines
              .filter((line) => line.guide === code)
              .map((line) => (
                <GuideBalloon key={line.text} name={guide.name} portrait={portrait} line={line} />
              ))}
          </div>
        );
      })}
    </section>
  );
}
