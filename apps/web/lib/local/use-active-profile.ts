"use client";

import { useCallback, useEffect, useState } from "react";
import { getActiveProfile, type DeviceProfile } from "./meta-db";
import { DEFAULT_PATH } from "../path/days";
import { readPrefs, type Prefs } from "./profile-db";

export type ActiveProfile =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly profile: DeviceProfile | null; readonly prefs: Prefs | null };

/** Sent on `window` after a screen writes the preferences (Ajustes: Modo calmo), so every reader reads them again. */
export const PREFS_CHANGED = "evolum:prefs";

/** The active device profile and its preferences, read from IndexedDB on the client. */
export function useActiveProfile(): ActiveProfile & { reload: () => void } {
  const [state, setState] = useState<ActiveProfile>({ status: "loading" });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    window.addEventListener(PREFS_CHANGED, reload);
    return () => window.removeEventListener(PREFS_CHANGED, reload);
  }, [reload]);

  useEffect(() => {
    let alive = true;
    void (async () => {
      const profile = await getActiveProfile().catch(() => null);
      const prefs = profile ? await readPrefs(profile.profile_id).catch(() => null) : null;
      if (alive) setState({ status: "ready", profile, prefs });
    })();
    return () => {
      alive = false;
    };
  }, [version]);

  return { ...state, reload };
}

/**
 * The Trilha ativa (RF-58), or null while the profile loads. A Visitor without profile is in the default Trilha
 * (RF-02 CA4). State of the device, never part of a URL (RN-111).
 */
export function activePathOf(active: ActiveProfile): string | null {
  if (active.status !== "ready") return null;
  return active.prefs?.active_path ?? DEFAULT_PATH;
}
