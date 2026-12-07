"use client";

import type { TreeState } from "@evolum/economy/domain";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { writePrefs } from "../local/profile-db";
import { activePathOf, useActiveProfile } from "../local/use-active-profile";
import { dayHref } from "../path/days";
import { MapScreen } from "../screens/map/map-screen";
import { NEW_TREE, readTree } from "../tree/read-tree";
import { readMap, type MapView } from "./read-map";

/**
 * The Mapa tab (`/learn`): reads the device (lib/local) and hands the Mapa screen its `MapState` and `TreeState` by
 * props, from the same reading that serves /tree (IJ-10, §8.5 rule 13). Tapping a Parada makes its Trilha the Trilha
 * ativa on the device and opens the Day; the Trilha never goes in the URL (RF-42, RF-58, RN-111).
 */
export function LearnMap() {
  const router = useRouter();
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : undefined;
  const activePath = activePathOf(active);
  const calm = active.status === "ready" && active.prefs?.calm_mode === true;
  const [view, setView] = useState<{ map: MapView; tree: TreeState } | null>(null);

  useEffect(() => {
    if (profileId === undefined || activePath === null) return;
    let alive = true;
    void Promise.all([readMap(profileId, activePath), profileId ? readTree(profileId).then((value) => value.tree) : Promise.resolve(NEW_TREE)]).then(
      ([map, tree]) => alive && setView({ map, tree }),
    );
    return () => {
      alive = false;
    };
  }, [profileId, activePath]);

  if (view === null || view.map.map.regions.length === 0) {
    return (
      <section className="map-empty">
        <h1 className="map-title">Mapa</h1>
        <p className="text-muted">{view === null ? "Carregando o Mapa…" : "O Mapa aparece aqui quando o app se conectar pela primeira vez."}</p>
      </section>
    );
  }

  const openStop = (path: string, day: number) => {
    void (async () => {
      if (profileId && path !== activePath) await writePrefs(profileId, { active_path: path });
      router.push(dayHref(day));
    })();
  };

  return <MapScreen map={view.map.map} tree={view.tree} labels={view.map.labels} calm={calm} onOpenStop={openStop} />;
}
