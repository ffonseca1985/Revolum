"use client";

import { useCallback, useEffect, useState } from "react";
import { getActiveProfile, type DeviceProfile } from "./meta-db";
import { readPrefs, type Prefs } from "./profile-db";

export type ActiveProfile =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly profile: DeviceProfile | null; readonly prefs: Prefs | null };

/** The active device profile and its preferences, read from IndexedDB on the client. */
export function useActiveProfile(): ActiveProfile & { reload: () => void } {
  const [state, setState] = useState<ActiveProfile>({ status: "loading" });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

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
