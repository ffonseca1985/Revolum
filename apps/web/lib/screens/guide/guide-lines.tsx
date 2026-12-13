"use client";

import type { GuidePack, PackGuideLine } from "@evolum/content/domain";
import { useEffect, useState } from "react";
import { loadArt } from "../../packs/art-client";
import { loadManifest, loadPack } from "../../packs/pack-client";
import { GUIDE_PACE, GUIDE_START, useFollow } from "../lesson/follow";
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
  // The screen follows each balloon as it appears (1.8 s apart, time to read), before the Mestre speaks.
  const follow = useFollow(lines.map((_, i) => GUIDE_START + i * GUIDE_PACE));

  useEffect(() => {
    let live = true;
    void loadGuides(key.split(",")).then((loaded) => live && setGuides(loaded));
    return () => {
      live = false;
    };
  }, [key]);

  if (!guides) return null;
  // A conversa viva com o Guia (fundador, 13/12/2026: "está com muito formulário, deixe mais vivo"): the Guia stands at
  // the side with a big portrait and the name; "Quem é este guia?" is a chip by the name; the lines come one after the
  // other as chat balloons with a small avatar, like a conversation, never as stacked forms.
  return (
    <section aria-label="Fala do Guia" className="guide-talk">
      {codes.map((code) => {
        const loaded = guides[code];
        if (!loaded) return null;
        const { guide, portrait } = loaded;
        return (
          <div key={code} className="guide-scene">
            <GuideIntro guide={guide} portrait={portrait} open={first.includes(code)} />
            <div className="guide-scene__lines">
              {lines
                .filter((line) => line.guide === code)
                .map((line) => {
                  const index = lines.indexOf(line);
                  return (
                    <div key={line.text} ref={follow(index)}>
                      <GuideBalloon name={guide.name} portrait={portrait} line={line} index={index} />
                    </div>
                  );
                })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
