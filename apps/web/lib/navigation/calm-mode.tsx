"use client";

import { useEffect } from "react";
import { useActiveProfile } from "../local/use-active-profile";

/**
 * Modo calmo on the page (RF-28, RNF-18 item 9): `html[data-calm="true"]` exists only while the active profile has
 * `calm_mode` on, and it is computed again whenever the profile or its preference changes (MJ-17). CSS in
 * packages/ui/src/tokens.css then stops every animation, with the same effect as `prefers-reduced-motion: reduce`.
 */
export function CalmMode() {
  const active = useActiveProfile();
  const calm = active.status === "ready" ? active.prefs?.calm_mode === true : null;
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;

  useEffect(() => {
    if (calm === null) return;
    if (calm) document.documentElement.dataset.calm = "true";
    else delete document.documentElement.dataset.calm;
  }, [calm, profileId]);

  return null;
}
