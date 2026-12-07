"use client";

import { useEffect, useState } from "react";
import { activePathOf, useActiveProfile } from "../local/use-active-profile";
import { Notebook } from "../screens/map/notebook";
import { readMap, type MapView } from "./read-map";

/** Caderno de descobertas in "Eu" (RF-45): derived from the same projection as the Mapa, with no store of its own (RN-118). */
export function NotebookSection() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const activePath = activePathOf(active);
  const [view, setView] = useState<MapView | null>(null);

  useEffect(() => {
    if (profileId === undefined || activePath === null) return;
    let alive = true;
    void readMap(profileId, activePath).then((value) => alive && setView(value));
    return () => {
      alive = false;
    };
  }, [profileId, activePath]);

  return view ? <Notebook pages={view.map.notebook} labels={view.labels} /> : null;
}
