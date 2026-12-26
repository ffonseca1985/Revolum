"use client";

import type { TreeState } from "@evolum/economy/domain";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { EncountersPack } from "@evolum/content/domain";
import { writePrefs } from "../local/profile-db";
import { loadEncounters } from "../packs/pack-client";
import { PlanetLayer, type PlanetFigure, type PlanetJourney, type PlanetRegion } from "../screens/planet/planet-layer";
import { activePathOf, useActiveProfile } from "../local/use-active-profile";
import { dayHref } from "../path/days";
import { MapScreen } from "../screens/map/map-screen";
import { QuestLog } from "../screens/quest/quest-log";
import { RegionView } from "../screens/region/region-view";
import { MapSettings } from "../screens/settings/map-settings";
import { treeGrowth } from "../screens/world/art/tree-real";
import { loadPath } from "../packs/pack-client";
import { NEW_TREE, readTree } from "../tree/read-tree";
import { readMap, type MapView } from "./read-map";

/**
 * Build flags of the parallel lanes (§8.1 and §10 of Revisão 3.2.1, rule 19). None is a preference of the person.
 * PLANET_LAYER: the planet over the flat Mapa (P1). ENCOUNTERS: figures in the planet (P2). ENCOUNTERS_FAITH: figures
 * of faith, off by default and always off in the `fase0` artifact (RF-67 CA5).
 */
const PLANET_LAYER = process.env.NEXT_PUBLIC_PLANET_LAYER === "on";
const ENCOUNTERS = process.env.NEXT_PUBLIC_ENCOUNTERS === "on";
const ENCOUNTERS_FAITH = process.env.NEXT_PUBLIC_ENCOUNTERS_FAITH === "on";
/**
 * O Mapa é um ambiente só (fundador, 24/12/2026): the round 3D world, zoomed out the planet and zoomed in the street.
 * It loads only here, after the page is on screen; without WebGL the 2D planet takes over.
 */
const World3D = dynamic(() => import("../screens/street/street-view").then((m) => m.World3D), { ssr: false, loading: () => null });
const REDUCED = "(prefers-reduced-motion: reduce)";
const reducedMotion = () => typeof matchMedia === "function" && matchMedia(REDUCED).matches;
const onReducedMotion = (change: () => void) => {
  if (typeof matchMedia !== "function") return () => undefined;
  const query = matchMedia(REDUCED);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};

/** RF-67 CA1: a local filter over a pack that is the same for everybody (I11). No minor profile exists yet (FJ-01). */
function figuresFor(pack: EncountersPack | null): PlanetFigure[] {
  if (!pack || !ENCOUNTERS) return [];
  return pack.figures
    .filter((f) => f.audience.includes("adult") && (f.tradition === "filosofia" || ENCOUNTERS_FAITH))
    .map((f) => ({ id: f.id, name: f.name, tradition: f.tradition, sayings: f.sayings }));
}

/** Jornada A (DF-1): the Trilha ativa, how many Paradas are done and how many it has; no points (I5, I48). */
function journeyOf(view: MapView, activePath: string | null): PlanetJourney | null {
  const region = view.map.regions.find((r) => r.path === activePath) ?? view.map.regions[0];
  return region ? journeyFor(view, region.path) : null;
}

/** The journey of one Região: the planet shows the one where the traveler stands (proposta 12/12/2026). */
function journeyFor(view: MapView, path: string): PlanetJourney | null {
  const region = view.map.regions.find((r) => r.path === path);
  if (!region) return null;
  const stops = region.segments.flatMap((s) => s.stops);
  if (stops.length === 0) return null;
  return { title: view.labels.paths[region.path]?.title || "Sua trilha", done: stops.filter((s) => s.state === "done").length, total: stops.length };
}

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
  const [encounters, setEncounters] = useState<EncountersPack | null>(null);
  /** The Região open on the screen (RF-61): memory only, never in the URL (RN-111). */
  const [region, setRegion] = useState<{ path: string; destination: string | null } | null>(null);
  /** The device could not draw the 3D world (no WebGL, context lost): the 2D planet, as before. */
  const [flat2d, setFlat2d] = useState(false);
  // Server render: still (no planet); the browser answers with the real preference.
  const still = useSyncExternalStore(onReducedMotion, reducedMotion, () => true);

  const figures = useMemo(() => figuresFor(encounters), [encounters]);
  // Proposta 10: the game begins with the travessia. The first visit to the Mapa goes there once.
  const firstVisit = active.status === "ready" && active.prefs !== null && active.prefs !== undefined && !active.prefs.travessia_seen;
  useEffect(() => {
    if (firstVisit) router.replace("/travessia");
  }, [firstVisit, router]);
  const growth = useMemo(() => (view ? treeGrowth(view.tree) : undefined), [view]);

  useEffect(() => {
    if (!PLANET_LAYER || !ENCOUNTERS) return;
    let alive = true;
    void loadEncounters().then((pack) => alive && setEncounters(pack));
    return () => {
      alive = false;
    };
  }, []);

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

  // RF-61 (proposta 12/12/2026): "Entrar" opens the vista da Região, not a Day; the Day opens from there.
  const enterRegion = (path: string) => {
    setRegion({ path, destination: null });
    void loadPath(path).then((entry) => setRegion((now) => (now?.path === path ? { path, destination: entry?.world?.destination ?? null } : now)));
  };
  const openRegion = region ? view.map.map.regions.find((r) => r.path === region.path) : undefined;
  const regionView =
    region && openRegion ? (
      <RegionView region={openRegion} labels={view.map.labels} destination={region.destination} onOpenStop={(day) => openStop(region.path, day)} onHome={() => setRegion(null)} />
    ) : null;
  // The 3D Mapa stays built under the vista da Região (hidden, paused); the 2D and flat Mapas give way as before.
  const keep3d = PLANET_LAYER && !calm && !still && !flat2d;
  if (regionView && !keep3d) return regionView;
  const regions: PlanetRegion[] = view.map.map.regions.map((r) => {
    const label = view.map.labels.paths[r.path];
    return { path: r.path, title: label?.title || "Região", color: label?.color || "#1f5f3f", symbol: label?.symbol ?? "" };
  });
  // I61 and RF-65 CA2: Modo calmo and reduced motion turn the layer off; the flat base stays, nothing is lost.
  const planet = PLANET_LAYER && !calm && !still;
  const journey = journeyOf(view.map, activePath);

  // DF de 09/12/2026: no "Ver como lista" for now; the flat Mapa stays only for Modo calmo and reduced motion.
  const fresh = view.map.map.regions.every((r) => r.segments.every((s) => s.stops.every((stop) => stop.state === "new")));
  const quest = (
    <QuestLog regions={view.map.map.regions} labels={view.map.labels} activePath={activePath} onOpenStop={openStop} onOpenRegion={enterRegion} startOpen={fresh && !firstVisit} />
  );

  // Ajustes (23/12/2026): the same gear on the planet and on the flat Mapa, so Modo calmo can always be turned off here.
  const settings = <MapSettings profileId={profileId} calm={calm} />;

  if (planet) {
    return (
      <>
      {regionView ?? (
        <>
          {settings}
          {quest}
        </>
      )}
{flat2d ? (
      <PlanetLayer
        regions={regions}
        garden={view.map.map.garden && view.tree.garden !== null}
        figures={figures}
        profileId={profileId ?? null}
        journey={journey}
        journeys={Object.fromEntries(view.map.map.regions.flatMap((r) => {
          const j = journeyFor(view.map, r.path);
          return j ? [[r.path, j] as const] : [];
        }))}
        onEnter={enterRegion}
        tree={growth}
      />
      ) : (
      <World3D
        regions={regions}
        garden={view.map.map.garden && view.tree.garden !== null}
        figures={figures}
        profileId={profileId ?? null}
        journey={journey}
        journeys={Object.fromEntries(view.map.map.regions.flatMap((r) => {
          const j = journeyFor(view.map, r.path);
          return j ? [[r.path, j] as const] : [];
        }))}
        onEnter={enterRegion}
        tree={growth}
        hidden={regionView !== null}
        onFallback={() => setFlat2d(true)}
      />
      )}
      </>
    );
  }

  return (
    <>
      {settings}
      {quest}
      <MapScreen map={view.map.map} tree={view.tree} labels={view.map.labels} calm={calm} onOpenStop={openStop} />
    </>
  );
}
