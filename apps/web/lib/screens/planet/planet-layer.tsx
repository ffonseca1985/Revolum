"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { EncounterFigure, EncounterSaying } from "../encounter/encounter-balloon";
import { artFactor, FigureArt, figureColor, RegionArt, SceneryArt, TravelerArt } from "./planet-art";
import { bearing, distanceDeg, fromLatLon, IDENTITY, minimapPath, minimapPoint, P0, project, scenery, STEP, streetLines, streetPath, towards, travelerPoint, walk, type Mat3, type Vec3 } from "./planet-math";
import { PersonReal, TRAVELER } from "../world/art/people-real";
import { PHRASES, useWorldsSession, WORLDS_ON } from "./worlds/worlds-session";
import { PHRASE_MS, usePhraseClock, WorldsPanel } from "./worlds/worlds-panel";
import { SkyIslands } from "../world/sky-islands";
import { ArchReal } from "../world/art/places-real";
import { SkyReal } from "../world/art/sky-real";
import { TreeReal, type TreeGrowth } from "../world/art/tree-real";
import "../world/art/art.css";
import { PlanetTalk } from "./planet-talk";
import { JourneyCard, useWorldScreen, type Journey } from "../world/world";
import "./planet.css";

/**
 * Camada do planeta (RF-65, RN-164, RN-170, I61; Revisão 3.2.1, faixa P1, J12a), in the whole screen (modo web,
 * opção B de 09/12/2026): the planet fills the window, the other tabs are islands in the sky, and the help pill stays in
 * the header, above everything and still (I10). The traveler stands still and the small planet turns under the feet.
 * One step of 6° per tap on the arrows or the keyboard; dragging is an alternative, never the only way; no "hold to
 * walk" and no automatic rotation (CA1). Tapping a marker walks there; "Entrar" opens the Região as the flat Mapa does
 * (RF-61). The only animation loop runs while there is movement and writes `transform` straight to the elements: no
 * React state per frame (CA3, rule 17). Rotation and position live only in memory (CA8). With Modo calmo or reduced
 * motion the parent does not render this layer at all (CA2). Encontros (RF-67): a philosopher speaks by itself when the
 * traveler stops near; a figure of faith only when tapped (m C-1).
 *
 * 12/12/2026: a small map in the corner, like a racing game's, shows the whole planet around the traveler (home,
 * Regiões and the figures), and tapping a mark walks there. The traveler walks with jointed arms and legs (CSS on
 * `data-walk`, only while moving; the same loop moves the world). The planet is bigger, so the houses are too.
 *
 * 24/12/2026 ("tem que ser um ambiente só"): the Mapa is now the round 3D world (street/street-view.tsx). This 2D
 * planet stays only as its fallback, when the device cannot draw WebGL.
 */
export interface PlanetRegion {
  readonly path: string;
  readonly title: string;
  readonly color: string;
  readonly symbol: string;
}

export interface PlanetFigure extends EncounterFigure {
  readonly sayings: readonly EncounterSaying[];
}

/** The Trilha ativa as a journey (Jornada A, DF-1): steps, never points (I5, I48). */
export type PlanetJourney = Journey;

export interface PlanetLayerProps {
  readonly regions: readonly PlanetRegion[];
  readonly garden: boolean;
  readonly figures: readonly PlanetFigure[];
  readonly profileId: string | null;
  readonly journey: PlanetJourney | null;
  /** The journey of each Região: the card follows the place where the traveler stands (proposta 12/12/2026). */
  readonly journeys?: Readonly<Record<string, PlanetJourney>>;
  readonly onEnter: (path: string) => void;
  /** The Mapa is the same Árvore seen from afar (Revisão 3): the tree at Casa grows with the person's facts. */
  readonly tree?: TreeGrowth | undefined;
}

interface Geometry {
  readonly w: number;
  readonly h: number;
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  /** Size of the drawings: the same houses read well on a phone and on a wide window. */
  readonly k: number;
  readonly travelerY: number;
}

/** Horizon at about 40% of the height and the traveler just below the middle, on any window. */
function geometryOf(w: number, h: number): Geometry {
  // Mini-mundo (fundador, 13/12/2026: "eu quero um mundo redondo, tipo um mini-mundo"): the planet is small enough for
  // its round edge to show against the sky on both sides; the drawings shrink with it, so the world stays in scale.
  const wide = Math.max(h * 1.3, w * 0.78);
  const r = Math.min(Math.max(w * 0.45, h * 0.5), h * 1.05);
  const travelerY = h * 0.6;
  const cy = travelerY + r * P0[1];
  const k = Math.min(1.05, Math.max(0.55, Math.min(w, h * 1.6) / 1400)) * Math.max(0.6, Math.min(1, r / wide));
  return { w, h, cx: w / 2, cy, r, k, travelerY };
}

const NEAR_MARK = 10;
/** Ajustes "Nomes dos lugares: Poucos" (23/12/2026): only the places this close show their name; the others are dots. */
const CLOSE_MARK = 32;
const NEAR_FIGURE = 7;
/** One step lasts this long; walking somewhere far takes longer, at a walking pace (degrees per millisecond). */
const STEP_MS = 320;
const PACE = 0.03;
/** How far before a figure the traveler stops, in degrees. */
const FIGURE_GAP = 3.5;
type Face = "away" | "toward" | "left" | "right";
const HOME: Vec3 = fromLatLon(63, 0);
/**
 * Os filósofos andam pelo planeta (fundador, 19/12/2026: "podem andar pelo planeta, mais veloz"). Each one walks east
 * or west along its own circle, drifting a little north and south, in degrees per second. A figure stops while the
 * traveler is near it, while its balloon is open, while the pointer is on its name and while the traveler walks to it.
 */
const STROLL_SPEED = 8;
const STROLL_DRIFT = 7;
const calmMode = () => typeof document !== "undefined" && document.documentElement.dataset.calm === "true";
const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

interface Sprite {
  readonly id: string;
  readonly pos: Vec3;
}

export function PlanetLayer({ regions, garden, figures, profileId, journey, journeys, onEnter, tree }: PlanetLayerProps) {
  const matrix = useRef<Mat3>(IDENTITY);
  const stage = useRef<HTMLDivElement>(null);
  const streets = useRef<SVGPathElement>(null);
  const frame = useRef(0);
  const greet = useRef<ReturnType<typeof setTimeout> | null>(null);
  const greeted = useRef(new Set<string>());
  const turn = useRef(new Map<string, number>());
  const drag = useRef<{ x: number; y: number; moved: number } | null>(null);
  const traveler = useRef<HTMLSpanElement>(null);
  const mini = useRef<HTMLDivElement>(null);
  const miniStreets = useRef<SVGPathElement>(null);
  const resting = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Where the step in progress ends: a new tap first lands the old step, so no step is ever lost. */
  const landing = useRef<Mat3 | null>(null);
  const [size, setSize] = useState({ w: 1280, h: 800 });
  const [near, setNear] = useState<{ kind: "home" | "region" | "figure"; id: string } | null>({ kind: "home", id: "home" });
  const [open, setOpen] = useState<{ figure: PlanetFigure; saying: EncounterSaying } | null>(null);
  /** Entrar sem botão (12/12/2026): stopping at the door of a Região lights the arch and opens the Região, not a Day. */
  const [entering, setEntering] = useState<string | null>(null);
  /** Ajustes "Cartões: Compactos": the note about the Árvore opens from a small chip. Memory only. */
  const [noteOpen, setNoteOpen] = useState(false);
  const doorway = useRef<ReturnType<typeof setTimeout> | null>(null);
  const geo = useMemo(() => geometryOf(size.w, size.h), [size]);
  /** Who stands still now: near the traveler, talking, under the pointer, or being walked to. */
  const nearRef = useRef(near);
  const openRef = useRef(open);
  const held = useRef<string | null>(null);
  const hovered = useRef<string | null>(null);
  const stroll = useRef(new Map<string, number>());
  /** Points that move by themselves (philosophers, other people): live, outside React state. */
  const live = useRef(new Map<string, Vec3>());

  /** The whole screen is the world: the page behind does not scroll and the tab bar gives way to the islands. */
  useWorldScreen();
  useEffect(() => {
    const el = stage.current;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ w: Math.round(entry.contentRect.width), h: Math.round(entry.contentRect.height) });
    });
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const marks = useMemo(
    () => regions.map((region, i) => ({ ...region, pos: fromLatLon(i % 2 ? 44 : 30, 38 + (i * 360) / Math.max(1, regions.length)) })),
    [regions],
  );
  const placed = useMemo(
    () => figures.slice(0, 8).map((figure, i) => ({ figure, lat: i % 2 ? 52 : 66, lon: 24 + i * 137, pos: fromLatLon(i % 2 ? 52 : 66, 24 + i * 137) })),
    [figures],
  );
  const lines = useMemo(() => streetLines(), []);
  const scene = useMemo(() => scenery([HOME, ...marks.map((m) => m.pos), ...placed.map((p) => p.pos)]), [marks, placed]);
  const sprites: Sprite[] = useMemo(
    () => [...scene.map((s) => ({ id: s.id, pos: s.pos })), { id: "home", pos: HOME }, ...marks.map((m) => ({ id: `r:${m.path}`, pos: m.pos })), ...placed.map((p) => ({ id: `f:${p.figure.id}`, pos: p.pos }))],
    [scene, marks, placed],
  );

  const positions = useMemo(() => new Map(sprites.map((s) => [s.id, s.pos])), [sprites]);

  /** Writes every transform straight to the DOM (CA3). The label stays upright and at its size; the drawing scales. */
  const paint = useCallback(() => {
    const m = matrix.current;
    const { cx, cy, r, k } = geo;
    for (const el of stage.current?.querySelectorAll<HTMLElement>("[data-sprite]") ?? []) {
      const key = el.dataset.sprite ?? "";
      const pos = live.current.get(key) ?? positions.get(key);
      if (!pos) continue;
      const p = project(m, pos, cx, cy, r);
      const s = p.scale * k;
      const f = Number(el.dataset.f ?? 1);
      el.style.visibility = p.visible ? "visible" : "hidden";
      el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
      el.style.zIndex = String(Math.round(10 + p.depth * 100));
      el.style.opacity = Math.min(1, 0.25 + p.depth * 2.2).toFixed(2);
      el.style.setProperty("--s", s.toFixed(3));
      if (el.dataset.mark !== undefined) {
        const close = distanceDeg(m, pos) < CLOSE_MARK;
        if (el.hasAttribute("data-close") !== close) el.toggleAttribute("data-close", close);
      }
      if (el.dataset.sprite?.startsWith("f:")) {
        const was = Number(el.dataset.x ?? p.x);
        if (Math.abs(p.x - was) > 0.4) el.dataset.dir = p.x < was ? "left" : "right";
        el.dataset.x = p.x.toFixed(1);
      }
      const art = el.querySelector<HTMLElement>(".planet__art");
      if (art) art.style.transform = `rotate(${(el.dataset.upright ? p.tilt * 0.25 : p.tilt).toFixed(1)}deg) scale(${(s * f).toFixed(3)})`;
    }
    streets.current?.setAttribute("d", streetPath(m, lines, cx, cy, r));
    for (const el of mini.current?.querySelectorAll<HTMLElement>("[data-mini]") ?? []) {
      const key = el.dataset.mini ?? "";
      const pos = live.current.get(key) ?? positions.get(key);
      if (!pos) continue;
      const q = minimapPoint(m, pos);
      el.style.setProperty("--x", q.x.toFixed(3));
      el.style.setProperty("--y", q.y.toFixed(3));
    }
    miniStreets.current?.setAttribute("d", minimapPath(m, lines));
  }, [positions, lines, geo]);

  /** RN-169 item 5: the next saying of the list, counted only in memory; reloading starts again from the first. */
  const speak = useCallback((figure: PlanetFigure) => {
    const n = turn.current.get(figure.id) ?? 0;
    const saying = figure.sayings[n % figure.sayings.length];
    if (!saying) return;
    turn.current.set(figure.id, n + 1);
    held.current = null;
    setOpen({ figure, saying });
  }, []);

  /** After a movement ends: who is near, and a philosopher greets when the traveler stops (RN-169). */
  const settle = useCallback(() => {
    const m = matrix.current;
    const fig = placed.map((p) => ({ p, d: distanceDeg(m, live.current.get(`f:${p.figure.id}`) ?? p.pos) })).filter((x) => x.d < NEAR_FIGURE).sort((a, b) => a.d - b.d)[0];
    const mark = marks.map((r) => ({ r, d: distanceDeg(m, r.pos) })).filter((x) => x.d < NEAR_MARK).sort((a, b) => a.d - b.d)[0];
    const home = distanceDeg(m, HOME) < NEAR_MARK;
    setNear(fig ? { kind: "figure", id: fig.p.figure.id } : mark ? { kind: "region", id: mark.r.path } : home ? { kind: "home", id: "home" } : null);
    if (greet.current) clearTimeout(greet.current);
    if (doorway.current) clearTimeout(doorway.current);
    if (!fig && mark) {
      const path = mark.r.path;
      doorway.current = setTimeout(() => {
        setEntering(path);
        doorway.current = setTimeout(() => onEnter(path), reducedMotion() ? 0 : 1100);
      }, 700);
    }
    if (fig && fig.p.figure.tradition === "filosofia" && !greeted.current.has(fig.p.figure.id)) {
      const figure = fig.p.figure;
      greet.current = setTimeout(() => {
        greeted.current.add(figure.id);
        speak(figure);
      }, 500);
    }
  }, [placed, marks, speak, onEnter]);

  const quiet = () => {
    held.current = null;
    if (greet.current) clearTimeout(greet.current);
    if (doorway.current) clearTimeout(doorway.current);
    setEntering(null);
    setOpen(null);
  };

  useEffect(() => {
    paint();
    const stop = () => cancelAnimationFrame(frame.current);
    document.addEventListener("visibilitychange", stop);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", stop);
      if (greet.current) clearTimeout(greet.current);
      if (doorway.current) clearTimeout(doorway.current);
      if (resting.current) clearTimeout(resting.current);
    };
  }, [paint]);

  /**
   * Muitos Mundos (proposta 19): the other people of the local test service walk on this same planet. Development only,
   * behind NEXT_PUBLIC_WORLDS; without the service nothing here draws or sends anything.
   */
  const worlds = useWorldsSession(WORLDS_ON);
  const phraseNow = usePhraseClock(worlds);
  const meId = worlds.view?.me.id;
  const guests = useMemo(() => worlds.view?.characters.filter((c) => c.id !== meId) ?? [], [worlds.view, meId]);
  const mine = worlds.view?.characters.find((c) => c.id === meId);
  useEffect(() => {
    for (const c of guests) live.current.set(`c:${c.id}`, c.at);
    paint();
  }, [guests, positions, paint]);
  /** Entering or leaving a world puts the traveler where the service placed them; otherwise the screen leads. */
  const lastPlace = useRef<string | null>(null);
  const placeId = worlds.view?.place.worldId ?? null;
  useEffect(() => {
    const before = lastPlace.current;
    lastPlace.current = placeId;
    if (!placeId || !before || before === placeId || !mine) return;
    cancelAnimationFrame(frame.current);
    landing.current = null;
    matrix.current = towards(matrix.current, mine.at, 1);
    paint();
    settle();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a change of place moves the camera
  }, [placeId]);
  /** Where I walk goes to the service, at most one position every 80 ms, only when it changed. */
  const act = worlds.act;
  const signed = worlds.view !== null;
  useEffect(() => {
    if (!signed) return;
    let sent: Vec3 | null = null;
    const id = setInterval(() => {
      const at = travelerPoint(matrix.current);
      if (sent && Math.hypot(at[0] - sent[0], at[1] - sent[1], at[2] - sent[2]) < 1e-4) return;
      sent = at;
      void act({ type: "move", at });
    }, 80);
    return () => clearInterval(id);
  }, [signed, act]);

  useEffect(() => {
    nearRef.current = near;
  }, [near]);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  /** The one loop of the screen besides a walk: it moves the philosophers, and pauses with the tab hidden. */
  useEffect(() => {
    if (placed.length === 0 || reducedMotion() || calmMode()) return;
    let id = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      for (const [i, { figure, lat, lon }] of placed.entries()) {
        // A figure waits only while the traveler walks to it, while they talk and under the pointer; then it walks on.
        const still = held.current === figure.id || hovered.current === figure.id || openRef.current?.figure.id === figure.id;
        const t = (stroll.current.get(figure.id) ?? 0) + (still ? 0 : dt);
        stroll.current.set(figure.id, t);
        const way = i % 2 ? -1 : 1;
        const speed = STROLL_SPEED * (0.8 + (i % 3) * 0.2);
        live.current.set(`f:${figure.id}`, fromLatLon(lat + STROLL_DRIFT * Math.sin(t * 0.25 + i), lon + way * speed * t));
      }
      // When the figure the traveler stood by has walked away, "está aqui" goes too.
      const by = nearRef.current;
      if (by?.kind === "figure" && !openRef.current) {
        const there = live.current.get(`f:${by.id}`);
        if (there && distanceDeg(matrix.current, there) > NEAR_FIGURE) setNear(null);
      }
      paint();
      id = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(id);
      last = performance.now();
      if (document.visibilityState === "visible") id = requestAnimationFrame(tick);
    };
    start();
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("visibilitychange", start);
    };
  }, [placed, positions, paint]);

  /** Arms and legs move only while the traveler walks; the drawing turns to where it goes. */
  const stride = (face: Face) => {
    const el = traveler.current;
    if (resting.current) clearTimeout(resting.current);
    if (!el) return;
    el.dataset.face = face;
    el.dataset.walk = "";
  };
  const rest = (after = 0) => {
    if (resting.current) clearTimeout(resting.current);
    resting.current = setTimeout(() => {
      if (traveler.current) delete traveler.current.dataset.walk;
    }, after);
  };
  const land = () => {
    cancelAnimationFrame(frame.current);
    if (landing.current) matrix.current = landing.current;
    landing.current = null;
  };

  /** One step (RF-65 CA1): a short walk of STEP, eased, then who is near. */
  const step = (forward: number, side: number) => {
    quiet();
    land();
    const start = matrix.current;
    landing.current = walk(start, forward, side);
    stride(forward > 0 ? "away" : forward < 0 ? "toward" : side > 0 ? "right" : "left");
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / STEP_MS);
      matrix.current = walk(start, forward, side, STEP * (1 - (1 - t) ** 2));
      paint();
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else {
        landing.current = null;
        settle();
        rest(140);
      }
    };
    frame.current = requestAnimationFrame(tick);
  };

  /** Tapping a marker or a figure walks the traveler there (RF-65 CA1). One short loop, only while moving. */
  const goTo = (pos: Vec3, then?: () => void, short = 0) => {
    quiet();
    land();
    const start = matrix.current;
    const dist = distanceDeg(start, pos);
    /** Stop `short` degrees before a figure, so the traveler stands in front of it and never covers it. */
    const end = dist > short ? 1 - short / dist : 0;
    if (reducedMotion()) {
      matrix.current = towards(start, pos, end);
      paint();
      settle();
      then?.();
      return;
    }
    const span = Math.min(3200, Math.max(STEP_MS, (dist * end) / PACE));
    stride(bearing(start, pos));
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / span);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      matrix.current = towards(start, pos, eased * end);
      paint();
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else {
        if (short && traveler.current) traveler.current.dataset.face = bearing(matrix.current, pos);
        settle();
        rest(120);
        then?.();
      }
    };
    frame.current = requestAnimationFrame(tick);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("button,a,[role=dialog]")) return;
    drag.current = { x: e.clientX, y: e.clientY, moved: 0 };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    drag.current = { x: e.clientX, y: e.clientY, moved: d.moved + Math.abs(dx) + Math.abs(dy) };
    if (d.moved < 4) return;
    if (open) quiet();
    if (Math.abs(dx) + Math.abs(dy) > 1.5) stride(Math.abs(dy) > Math.abs(dx) ? (dy > 0 ? "away" : "toward") : dx < 0 ? "right" : "left");
    land();
    matrix.current = walk(matrix.current, dy / geo.r, -dx / geo.r, 1);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(paint);
  };
  const onPointerUp = () => {
    if (drag.current && drag.current.moved >= 4) {
      settle();
      rest(80);
    }
    drag.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, [number, number]> = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const move = keys[e.key];
    if (!move) return;
    e.preventDefault();
    step(...move);
  };

  const nearRegion = near?.kind === "region" ? marks.find((m) => m.path === near.id) : undefined;
  const nearFigure = near?.kind === "figure" ? placed.find((p) => p.figure.id === near.id)?.figure : undefined;
  const status = nearRegion
    ? { kind: "region", kicker: "Você chegou", title: nearRegion.title }
    : nearFigure
      ? { kind: "figure", kicker: `${nearFigure.name} está aqui`, title: nearFigure.tradition === "filosofia" ? "Pare um instante para ouvir" : "Toque no nome para ouvir" }
      : near?.kind === "home"
        ? { kind: "home", kicker: "Você está em casa", title: garden ? "Sua Árvore e o Jardim" : "Sua Árvore" }
        : { kind: "walk", kicker: "Caminhando", title: "Toque num lugar para ir até ele" };

  return (
    <section className="planet" aria-labelledby="planet-title" data-testid="planet-layer">
      <h2 id="planet-title" className="sr-only">
        Planeta com a sua casa e os mundos
      </h2>

      <div
        ref={stage}
        className="planet__stage"
        tabIndex={0}
        role="group"
        aria-label="Planeta com a sua casa e os mundos. Use as setas para andar."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <SkyReal horizon={0.97} />
        <SkyIslands current="/learn" />
        <div className="planet__globe" aria-hidden="true" style={{ left: geo.cx - geo.r, top: geo.cy - geo.r, width: geo.r * 2, height: geo.r * 2 }} />
        {/* Mais dimensão (fundador, 13/12/2026): light on the sphere and haze on its far side, above the far houses and
            below the near ones (sprites have z 10 to 110 by depth). Decoration only, never moves. */}
        <div className="planet__haze" aria-hidden="true" style={{ left: geo.cx - geo.r, top: geo.cy - geo.r, width: geo.r * 2, height: geo.r * 2 }} />
        <svg className="planet__streets" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
          <defs>
            <clipPath id="planet-clip">
              <circle cx={geo.cx} cy={geo.cy} r={geo.r} />
            </clipPath>
          </defs>
          <g clipPath="url(#planet-clip)" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ ["--street" as string]: `${Math.round(22 * geo.k)}px` }}>
            <path ref={streets} className="planet__street" d="M0 0" />
          </g>
        </svg>

        {scene.map((s) => (
          <div key={s.id} data-sprite={s.id} data-f={artFactor(s.kind)} className="planet__sprite" aria-hidden="true">
            <span className="planet__art">
              <SceneryArt kind={s.kind} tone={s.tone} />
            </span>
          </div>
        ))}

        <div data-sprite="home" data-f="2.5" data-upright="" data-mark="" className="planet__sprite planet__sprite--mark planet__sprite--home" style={{ ["--h" as string]: "700px" }}>
          <span className="planet__art planet__tree" aria-hidden="true">
            <TreeReal growth={tree} />
          </span>
          <button type="button" className="planet__label planet__label--home" data-near={near?.kind === "home" || undefined} onClick={() => goTo(HOME)}>
            Casa<span className="planet__label-more">{garden ? " · Árvore e Jardim" : " · Árvore"}</span>
          </button>
        </div>

        {marks.map((m) => (
          <div key={m.path} data-sprite={`r:${m.path}`} data-mark="" className="planet__sprite planet__sprite--mark" style={{ ["--h" as string]: "128px" }}>
            <span className="planet__art planet__door" aria-hidden="true">
              <ArchReal lit={entering === m.path} />
              <span className="planet__door-sign" style={{ background: m.color }}>
                <RegionArt symbol={m.symbol} color={m.color} />
              </span>
            </span>
            <button type="button" className="planet__label planet__label--region" style={{ ["--c" as string]: m.color }} data-near={near?.id === m.path || undefined} onClick={() => goTo(m.pos)}>
              <span className="planet__label-text">{m.title}</span>
            </button>
          </div>
        ))}

        {placed.map(({ figure, pos }) => (
          <div key={figure.id} data-sprite={`f:${figure.id}`} className="planet__sprite planet__sprite--figure" style={{ ["--h" as string]: "54px" }}>
            <span className="planet__art planet__art--figure" aria-hidden="true">
              <FigureArt id={figure.id} tradition={figure.tradition} />
            </span>
            <button
              type="button"
              className="planet__label planet__label--small"
              onPointerEnter={() => (hovered.current = figure.id)}
              onPointerLeave={() => (hovered.current = null)}
              onFocus={() => (hovered.current = figure.id)}
              onBlur={() => (hovered.current = null)}
              onClick={() => {
                goTo(live.current.get(`f:${figure.id}`) ?? pos, () => speak(figure), FIGURE_GAP);
                held.current = figure.id;
              }}
            >
              {figure.name}
            </button>
          </div>
        ))}

        {guests.map((c) => (
          <div key={c.id} data-sprite={`c:${c.id}`} className="planet__sprite planet__sprite--guest" style={{ ["--h" as string]: "62px", ["--c" as string]: c.color }}>
            <span className="planet__art" aria-hidden="true">
              <PersonReal look={{ ...TRAVELER, jacket: c.color, lantern: false }} />
            </span>
            <span className="planet__guest-name">{c.name}</span>
            {c.phrase && phraseNow - c.phraseAt < PHRASE_MS ? (
              <span className="planet__phrase" role="status">
                {c.name}: {PHRASES[c.phrase] ?? ""}
              </span>
            ) : null}
          </div>
        ))}
        {mine?.phrase && phraseNow - mine.phraseAt < PHRASE_MS ? (
          <span className="planet__phrase planet__phrase--me" style={{ left: geo.cx, top: geo.travelerY - 92 * geo.k - 40 }}>
            {PHRASES[mine.phrase] ?? ""}
          </span>
        ) : null}

        <span ref={traveler} className="planet__traveler" data-face="toward" aria-hidden="true" style={{ left: geo.cx, top: geo.travelerY, ["--k" as string]: geo.k.toFixed(3) }}>
          <TravelerArt walker />
        </span>
      </div>

      {open ? (
        <PlanetTalk
          figure={open.figure}
          saying={open.saying}
          profileId={profileId}
          more={open.figure.sayings.length > 1}
          onMore={() => speak(open.figure)}
          onClose={() => setOpen(null)}
        />
      ) : null}

      {entering ? (
        <div className="planet__entering" aria-live="polite">
          <span className="planet__entering-flash" aria-hidden="true" />
          <span className="planet__entering-text">Entrando em {marks.find((m) => m.path === entering)?.title ?? "um lugar"}…</span>
        </div>
      ) : null}

      <nav ref={mini} className="planet__minimap" aria-label="Mapinho do planeta: toque num lugar para ir até ele">
        <svg className="planet__minimap-disk" viewBox="-1.08 -1.08 2.16 2.16" aria-hidden="true">
          <circle r="1" className="planet__minimap-ground" />
          <path d="M0 0 L-0.34 -0.62 A0.71 0.71 0 0 1 0.34 -0.62 Z" fill="#fff" opacity=".22" />
          <path ref={miniStreets} d="M0 0" fill="none" stroke="#f6ecd0" strokeWidth=".045" strokeLinecap="round" strokeLinejoin="round" />
          <circle r="1" fill="none" stroke="#fff" strokeWidth=".05" />
        </svg>
        <button type="button" data-mini="home" className="planet__mini planet__mini--home" aria-label="Ir para casa" title="Casa" onClick={() => goTo(HOME)}>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 11 L12 3 L21 11 V21 H14 V15 H10 V21 H3 Z" fill="currentColor" />
          </svg>
        </button>
        {marks.map((m) => (
          <button key={m.path} type="button" data-mini={`r:${m.path}`} className="planet__mini planet__mini--region" style={{ ["--c" as string]: m.color }} aria-label={`Ir até ${m.title}`} title={m.title} onClick={() => goTo(m.pos)} />
        ))}
        {placed.map(({ figure, pos }) => (
          <button key={figure.id} type="button" data-mini={`f:${figure.id}`} className="planet__mini planet__mini--figure" style={{ ["--c" as string]: figureColor(figure.id) }} aria-label={`Ir até ${figure.name}`} title={figure.name} onClick={() => {
            goTo(live.current.get(`f:${figure.id}`) ?? pos, () => speak(figure), FIGURE_GAP);
            held.current = figure.id;
          }}>
            <span aria-hidden="true">{figure.name.slice(0, 1)}</span>
          </button>
        ))}
        <span className="planet__mini-me" aria-hidden="true" />
      </nav>

      {WORLDS_ON ? <WorldsPanel session={worlds} /> : null}

      <div className="planet__status" data-kind={status.kind} aria-live="polite">
        <div className="planet__status-text">
          <span className="planet__kicker">{status.kicker}</span>
          <strong>{status.title}</strong>
        </div>
        {nearRegion ? (
          <button type="button" className="planet__enter" onClick={() => onEnter(nearRegion.path)}>
            Entrar
          </button>
        ) : null}
      </div>

      {/* Chegar perto da Árvore (pedido do fundador, 12/12/2026): what it is and how the game grows it. */}
      {near?.kind === "home" ? (
        <button type="button" className="planet__chip planet__home-chip" aria-expanded={noteOpen} aria-controls="planet-home-note" onClick={() => setNoteOpen((o) => !o)}>
          <span className="planet__chip-leaf" aria-hidden="true" />
          {noteOpen ? "Fechar" : "Sobre a sua Árvore"}
        </button>
      ) : null}
      {near?.kind === "home" ? (
        <aside id="planet-home-note" className="planet__home-note" data-open={noteOpen || undefined} aria-label="Sobre a sua Árvore">
          <strong>A sua Árvore da Vida</strong>
          <p>Cada galho é um caminho que você pratica; as raízes são as Missões feitas fora da tela. Nada do que cresce some.</p>
          <p>As dez luzes vêm da tradição judaica e estão inteiras desde o primeiro dia.</p>
          <Link href="/tree" className="planet__home-link">Ver a árvore de perto</Link>
        </aside>
      ) : null}

      {(nearRegion && journeys?.[nearRegion.path]) || journey ? <JourneyCard journey={(nearRegion && journeys?.[nearRegion.path]) || journey!} className="planet__journey" /> : null}

      <div className="planet__controls">
        <div className="planet__links">
          <button type="button" className="planet__link" onClick={() => goTo(HOME)}>
            Voltar para casa
          </button>
        </div>
        <div className="planet__pad" role="group" aria-label="Andar">
          <button type="button" className="planet__pad-up" aria-label="Andar para frente" onClick={() => step(1, 0)}>
            <Arrow d="M12 19V5M5 12l7-7 7 7" />
          </button>
          <button type="button" aria-label="Andar para a esquerda" onClick={() => step(0, -1)}>
            <Arrow d="M19 12H5M12 19l-7-7 7-7" />
          </button>
          <button type="button" aria-label="Andar para trás" onClick={() => step(-1, 0)}>
            <Arrow d="M12 5v14M19 12l-7 7-7-7" />
          </button>
          <button type="button" aria-label="Andar para a direita" onClick={() => step(0, 1)}>
            <Arrow d="M5 12h14M12 5l7 7-7 7" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
