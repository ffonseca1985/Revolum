"use client";

import { useEffect, useState } from "react";
import { loadManifest } from "./pack-client";

/** RF-37: in a preview build with draft content, every screen says so. Production packs are never draft. */
export function DraftBanner() {
  const [draft, setDraft] = useState(false);
  useEffect(() => {
    let alive = true;
    void loadManifest().then((manifest) => alive && setDraft(manifest?.draft === true));
    return () => {
      alive = false;
    };
  }, []);
  if (!draft) return null;
  return <p className="border-y border-sun bg-sun-soft px-4 py-1 text-center text-base font-semibold tracking-wide text-attention">PREVIEW, conteúdo em revisão</p>;
}
