"use client";

import type { LessonPack } from "@evolum/content/domain";
import { lazy, Suspense } from "react";

// Loaded only when the Day has guide_lines: the Guia is not in the initial JS of /day/[n] (RNF-01).
const GuideLines = lazy(() => import("./guide-lines").then((module) => ({ default: module.GuideLines })));

/** The Guia's lines of a Day (RF-46), or nothing. The lesson player mounts it; the I43 screens never import it (§8.5 rule 12). */
export function DayGuideLines({ pack }: { pack: LessonPack }) {
  if (!pack.guide_lines?.length) return null;
  return (
    <Suspense fallback={null}>
      <GuideLines lines={pack.guide_lines} first={pack.guide_first ?? []} />
    </Suspense>
  );
}
