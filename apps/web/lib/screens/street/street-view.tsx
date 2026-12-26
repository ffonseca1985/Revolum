"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import type { EncounterSaying } from "../encounter/encounter-balloon";
import type { PlanetFigure, PlanetLayerProps } from "../planet/planet-layer";
import { PlanetTalk } from "../planet/planet-talk";
import { PHRASES, useWorldsSession, WORLDS_ON } from "../planet/worlds/worlds-session";
import { PHRASE_MS, usePhraseClock, WorldsPanel } from "../planet/worlds/worlds-panel";
import { savePose, takePose } from "../planet/zoom-link";
import { setAjuste, useAjustes, type Ajustes } from "../settings/settings-store";
import { SkyIslands } from "../world/sky-islands";
import { useSkyTime } from "../world/sky-time";
import { JourneyCard } from "../world/world";
import { buildCosmos, LEVEL_WORDS, type Cosmos, type CosmosLevel, type CosmosPerson } from "./cosmos";
import type { CosmosPick } from "./cosmos-scene";
import { createEngine, webglAvailable, type Engine, type StreetViewMode } from "./engine";
import { Minimap, type MinimapHandle } from "./minimap";
import { streetLayout, type StreetPlace, type StreetRegion } from "./places";
import "../planet/planet.css";
import "./street.css";

/**
 * O Mapa é um ambiente só (fundador, 24/12/2026: "tem que ser um ambiente só"): the round 3D world IS the Mapa.
 * Zoomed out it is the planet with the names of the places; zoomed in it is the street, walked in third person.
 * Everything the 2D planet offered stays here, over the scene: the sky islands, the status card (a door to enter, a
 * figure near), the note about the Árvore, the journey card, the conversations with the figures (PlanetTalk) and
 * Muitos Mundos (WorldsPanel, other people as walkers). The site header with "Ajuda" stays above (I10). Without WebGL
 * the screen hands over to the 2D planet (onFallback). Modo calmo never reaches here: learn-map shows the flat Mapa.
 */
export interface World3DProps extends PlanetLayerProps {
  /** No WebGL, or the context was lost: the 2D planet takes over. */
  readonly onFallback: () => void;
  /** The vista da Região is open over the Mapa: the scene stays built, hidden and paused (no frame drawn). */
  readonly hidden?: boolean;
}

/** Running speeds of Ajustes "Velocidade ao correr", in m/s (walking stays at 2 m/s). */
const RUN_LEVELS: readonly Ajustes["run"][] = ["devagar", "normal", "rapida"];
const RUN_SPEED: Record<Ajustes["run"], number> = { devagar: 3, normal: 4.2, rapida: 6 };
const RUN_LABEL: Record<Ajustes["run"], string> = { devagar: "Devagar", normal: "Normal", rapida: "Rápida" };

const COARSE = "(pointer: coarse)";
function subscribeCoarse(change: () => void) {
  const query = matchMedia(COARSE);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}
const coarseNow = () => matchMedia(COARSE).matches;

/** An overlay is open (Ajustes, "O que fazer agora", a conversation) or a text field has the focus: keys wait. */
function overlayOpen(): boolean {
  if (document.querySelector(".quest[data-open], .ajustes, .ptalk, .cosmos-card")) return true;
  const at = document.activeElement;
  return at instanceof HTMLElement && !!at.closest("input, textarea, select, [contenteditable='true']");
}

const PAD: readonly { code: string; label: string; d: string; cls?: string }[] = [
  { code: "ArrowUp", label: "Andar para frente (segure para correr)", d: "M12 19V5M5 12l7-7 7 7", cls: "planet__pad-up" },
  { code: "ArrowLeft", label: "Virar para a esquerda", d: "M19 12H5M12 19l-7-7 7-7" },
  { code: "ArrowDown", label: "Voltar um passo", d: "M12 5v14M19 12l-7 7-7-7" },
  { code: "ArrowRight", label: "Virar para a direita", d: "M5 12h14M12 5l7 7-7 7" },
];

export function World3D({ regions, garden, figures, profileId, journey, journeys, onEnter, onFallback, hidden = false }: World3DProps) {
  // The whole screen is the world (page still, header over the scene), except while the vista da Região is open.
  useEffect(() => {
    if (hidden) return;
    const root = document.documentElement;
    root.dataset.world = "on";
    return () => {
      delete root.dataset.world;
    };
  }, [hidden]);
  const touch = useSyncExternalStore(subscribeCoarse, coarseNow, () => false);
  const [moved, setMoved] = useState(false);
  const ajustes = useAjustes();
  const runNow = useRef(ajustes.run);
  const [runPill, setRunPill] = useState<string | null>(null);
  const pillTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const changeRun = useCallback((change: { step: -1 | 1 } | { level: 0 | 1 | 2 }) => {
    const at = RUN_LEVELS.indexOf(runNow.current);
    const next = "level" in change ? change.level : Math.max(0, Math.min(2, at + change.step));
    const level = RUN_LEVELS[next] ?? "normal";
    setAjuste("run", level);
    setRunPill(`Correndo · ${RUN_LABEL[level]}`);
    if (pillTimer.current) clearTimeout(pillTimer.current);
    pillTimer.current = setTimeout(() => setRunPill(null), 1400);
  }, []);
  const changeRunRef = useRef(changeRun);
  useEffect(() => {
    runNow.current = ajustes.run;
    engine.current?.setRunSpeed(RUN_SPEED[ajustes.run]);
  }, [ajustes.run]);
  const section = useRef<HTMLElement>(null);
  const mini = useRef<MinimapHandle>(null);
  const router = useRouter();
  const holder = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine | null>(null);
  const labels = useRef(new Map<string, HTMLElement>());
  const enter = useRef(onEnter);
  const fallback = useRef(onFallback);
  const [ready, setReady] = useState(false);
  const [nearPlace, setNearPlace] = useState<StreetPlace | null>(null);
  const [nearFigureId, setNearFigureId] = useState<string | null>(null);
  const [open, setOpen] = useState<{ figure: PlanetFigure; saying: EncounterSaying } | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [level, setLevel] = useState<CosmosLevel>("planeta");
  /** The small card of the moon or of a planet far away (null: closed). */
  const [card, setCard] = useState<{ kind: "lua" } | { kind: "person"; person: CosmosPerson; father: boolean } | null>(null);
  /** Development only: "?cosmos=exemplo" adds an example father, two members and a ladder (all named "exemplo"). */
  const [example] = useState(() => process.env.NODE_ENV !== "production" && typeof location !== "undefined" && new URLSearchParams(location.search).get("cosmos") === "exemplo");
  const cosmicRef = useRef<(pick: CosmosPick) => void>(() => undefined);
  const cosmosRef = useRef<Cosmos | null>(null);
  const sky = useSkyTime();
  const first = useRef({ sky });
  /** Where the walker was when the Mapa was left (a Day, the Árvore, a Região), read once. */
  const [start] = useState(() => takePose("map3d"));
  const [view, setView] = useState<StreetViewMode>(() => ((start?.zoom ?? 1) > 0.5 ? "high" : "street"));

  // The parent builds a new list on every render: the street is rebuilt only when the places really change.
  const regionKey = JSON.stringify(regions.map((r) => ({ path: r.path, title: r.title, color: r.color })));
  const layout = useMemo(() => streetLayout(JSON.parse(regionKey) as StreetRegion[], garden), [regionKey, garden]);
  const shownFigures = useMemo(() => figures.slice(0, 8), [figures]);

  useEffect(() => {
    enter.current = onEnter;
    fallback.current = onFallback;
  }, [onEnter, onFallback]);

  /** RN-169 item 5: the next saying of the list, counted only in memory. */
  const turn = useRef(new Map<string, number>());
  const greeted = useRef(new Set<string>());
  const speak = useCallback((figure: PlanetFigure) => {
    const n = turn.current.get(figure.id) ?? 0;
    const saying = figure.sayings[n % figure.sayings.length];
    if (!saying) return;
    turn.current.set(figure.id, n + 1);
    greeted.current.add(figure.id);
    setOpen({ figure, saying });
  }, []);
  const speakRef = useRef(speak);
  useEffect(() => {
    speakRef.current = speak;
  }, [speak]);

  const goIn = useCallback(
    (place: StreetPlace) => {
      if (place.kind === "home" || !place.path) router.push("/tree");
      else enter.current(place.path);
    },
    [router],
  );
  const goInRef = useRef(goIn);
  useEffect(() => {
    goInRef.current = goIn;
  }, [goIn]);

  useEffect(() => {
    const box = holder.current;
    if (!box) return;
    if (!webglAvailable()) {
      fallback.current();
      return;
    }
    // A fresh canvas for each scene: a disposed one keeps its lost context and could not draw again.
    const target = document.createElement("canvas");
    target.className = "street__canvas";
    target.setAttribute("role", "img");
    target.setAttribute("aria-label", "O planeta do Mapa em 3D. Role ou use + e − para aproximar até a rua; setas para andar.");
    box.appendChild(target);
    let alive = true;
    let created: Engine | null = null;
    // After the first paint, so the page (and the help button) answers before the scene is built.
    const id = setTimeout(() => {
      createEngine({
        canvas: target,
        places: layout.places,
        lots: layout.lots,
        sky: first.current.sky,
        calm: false,
        start: start ? { point: start.point, heading: start.heading } : null,
        initialZoom: start?.zoom ?? 1,
        figures: shownFigures,
        onNear: (place) => setNearPlace(place),
        onNearFigure: (fid) => setNearFigureId(fid),
        onMoved: () => setMoved(true),
        runSpeed: RUN_SPEED[runNow.current],
        onRunStep: (change) => changeRunRef.current(change),
        onMini: () => {
          const e = engine.current;
          if (e && mini.current) mini.current.draw(e.snapshot());
        },
        cacheKey: `${regionKey}|${garden}|${shownFigures.map((f) => f.id).join(",")}`,
        blocked: overlayOpen,
        onFigureArrive: (fid) => {
          const f = shownFigures.find((x) => x.id === fid);
          if (f) speakRef.current(f);
        },
        onEnterKey: (place) => goInRef.current(place),
        label: (key) => labels.current.get(key) ?? null,
        onLost: () => fallback.current(),
        onView: (v) => setView(v),
        onLevel: (lv) => setLevel(lv),
        onCosmos: (pick) => cosmicRef.current(pick),
      })
        .then((made) => {
          if (!alive) {
            made.dispose();
            return;
          }
          created = made;
          engine.current = made;
          made.setCosmos(cosmosRef.current);
          setReady(true);
        })
        .catch(() => {
          if (alive) fallback.current();
        });
    }, 30);
    return () => {
      alive = false;
      clearTimeout(id);
      // Keep the spot for when the Mapa opens again (after a Day, the Árvore or a Região).
      const pose = created?.pose();
      if (pose) savePose({ point: pose.point, heading: pose.heading, zoom: pose.zoom, from: "map3d" });
      else if (start) savePose(start);
      created?.dispose();
      engine.current = null;
      target.remove();
    };
  }, [layout, shownFigures, start, regionKey, garden]);

  useEffect(() => engine.current?.setSky(sky), [sky, ready]);
  useEffect(() => {
    changeRunRef.current = changeRun;
  }, [changeRun]);
  useEffect(() => engine.current?.setPaused(hidden), [hidden, ready]);

  // The HUD's room at the top and bottom (header, islands, controls): the planet is framed in the free part.
  useEffect(() => {
    if (!ready || hidden) return;
    const measure = () => {
      const h = innerHeight;
      const portrait = innerWidth < innerHeight;
      const bottomOf = (sel: string) => document.querySelector<HTMLElement>(sel)?.getBoundingClientRect().bottom ?? 0;
      const topOf = (sel: string) => {
        const r = document.querySelector<HTMLElement>(sel)?.getBoundingClientRect();
        return r && r.height > 0 ? r.top : h;
      };
      const top = Math.max(bottomOf(".site-header"), portrait ? bottomOf(".planet--3d .sky__islands") : 0);
      const bottom = portrait ? h - Math.min(topOf(".planet--3d .planet__controls"), topOf(".quest__toggle"), topOf(".planet--3d .planet__journey")) : 0;
      engine.current?.setInsets(top, Math.max(0, bottom));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    if (section.current) ro.observe(section.current);
    return () => ro.disconnect();
  }, [ready, hidden]);
  useEffect(() => engine.current?.holdFigure(open?.figure.id ?? null), [open, ready]);

  // A philosopher greets when the walker stops by (RN-169); a figure of faith speaks only when its name is tapped.
  const nearFigure = nearFigureId ? shownFigures.find((f) => f.id === nearFigureId) : undefined;
  useEffect(() => {
    if (!nearFigure || nearFigure.tradition !== "filosofia" || greeted.current.has(nearFigure.id) || open) return;
    const figure = nearFigure;
    const t = setTimeout(() => {
      greeted.current.add(figure.id);
      speak(figure);
    }, 500);
    return () => clearTimeout(t);
  }, [nearFigure, open, speak]);

  // Muitos Mundos: other people walk on this same planet; my place goes to the service (as on the 2D planet).
  const worlds = useWorldsSession(WORLDS_ON);
  const phraseNow = usePhraseClock(worlds);
  const meId = worlds.view?.me.id;
  const guests = useMemo(() => worlds.view?.characters.filter((c) => c.id !== meId) ?? [], [worlds.view, meId]);
  const mine = worlds.view?.characters.find((c) => c.id === meId);
  useEffect(() => engine.current?.setGuests(guests.map((c) => ({ id: c.id, color: c.color, at: c.at }))), [guests, ready]);
  const lastPlace = useRef<string | null>(null);
  const placeId = worlds.view?.place.worldId ?? null;
  const mineAt = mine?.at;
  useEffect(() => {
    const before = lastPlace.current;
    lastPlace.current = placeId;
    if (!placeId || !before || before === placeId || !mineAt) return;
    engine.current?.placeAt(mineAt);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a change of place moves the walker
  }, [placeId]);
  const act = worlds.act;
  const signed = worlds.view !== null;
  useEffect(() => {
    if (!signed) return;
    let sent: readonly number[] | null = null;
    const id = setInterval(() => {
      const at = engine.current?.pose().point;
      if (!at) return;
      if (sent && Math.hypot(at[0] - sent[0]!, at[1] - sent[1]!, at[2] - sent[2]!) < 1e-4) return;
      sent = at;
      void act({ type: "move", at });
    }, 80);
    return () => clearInterval(id);
  }, [signed, act]);

  // The sky beyond the planet: her moon, the family system, the people she already talks with (cosmos.ts).
  const worldsPeople = worlds.people;
  const approved = worlds.view?.approved;
  const meName = worlds.view?.me.name;
  const cosmos = useMemo(
    () => buildCosmos(meId && meName ? { meId, meName, people: worldsPeople, approved: approved ?? [] } : null, example),
    [meId, meName, worldsPeople, approved, example],
  );
  useEffect(() => {
    cosmosRef.current = cosmos;
    engine.current?.setCosmos(cosmos);
  }, [cosmos, ready]);
  const cosmosNames = useMemo(() => {
    const out: { id: string; name: string; color: string; small?: boolean }[] = [{ id: "me", name: "Você", color: cosmos.me.color }];
    const add = (fam: Cosmos["family"], small: boolean) => {
      const f = fam.patriarch;
      if (f) out.push({ id: f.id, name: f.name, color: f.color, small });
      for (const m of fam.members) out.push({ id: m.id, name: m.name, color: m.color, small });
    };
    add(cosmos.family, false);
    if (cosmos.origin) add(cosmos.origin, true);
    for (const m of [...cosmos.connections.map((c) => c.person), ...cosmos.ladders.map((l) => l.to)]) out.push({ id: m.id, name: m.name, color: m.color });
    for (const l of cosmos.ladders) out.push({ id: l.id, name: "Escada de Jacó", color: "#ffd98a", small: true });
    return out;
  }, [cosmos]);
  useEffect(() => {
    cosmicRef.current = (pick) => {
      if (pick.kind === "moon") setCard({ kind: "lua" });
      else if (pick.person) setCard({ kind: "person", person: pick.person, father: pick.person.id === cosmos.family.patriarch?.id || pick.person.id === cosmos.origin?.patriarch?.id });
    };
  }, [cosmos]);
  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCard(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card]);
  const openWorlds = () => {
    setCard(null);
    document.querySelector<HTMLButtonElement>('.worlds__toggle[aria-expanded="false"]')?.click();
  };

  const home = layout.places.find((p) => p.kind === "home");
  const figureNames = useMemo(() => Object.fromEntries(shownFigures.map((f) => [f.id, f.name])), [shownFigures]);
  const guestColors = useMemo(() => Object.fromEntries(guests.map((c) => [c.id, c.color])), [guests]);
  // A first drawing as soon as the small map appears (afterwards the engine asks while something moves).
  useEffect(() => {
    const e = engine.current;
    if (e && mini.current) mini.current.draw(e.snapshot());
  }, [view, ajustes.minimap, ready]);
  const nearRegion = nearPlace?.kind === "region" ? nearPlace : null;
  // Out in the sky (Família, Grupos, Povos) the card speaks of that level, never of a gate left on the street below.
  const status =
    level === "povos"
      ? { kind: "walk", kicker: "Povos", title: "Como as estrelas do céu" }
      : level === "grupos"
        ? { kind: "walk", kicker: "Grupos", title: "Muitos membros, um só corpo" }
        : level === "familia"
          ? { kind: "walk", kicker: "A família", title: cosmos.family.patriarch ? "O pai recebe a luz e a reparte" : "Cada mundo recebe a luz" }
          : nearRegion
            ? { kind: "region", kicker: "Você chegou", title: nearRegion.title }
            : nearFigure
              ? { kind: "figure", kicker: `${nearFigure.name} está aqui`, title: nearFigure.tradition === "filosofia" ? "Pare um instante para ouvir" : "Toque no nome para ouvir" }
              : nearPlace?.kind === "home"
                ? { kind: "home", kicker: "Você está em casa", title: garden ? "Sua Árvore e o Jardim" : "Sua Árvore" }
                : view === "high"
                  ? { kind: "walk", kicker: "O planeta", title: "Toque num lugar para ir até ele" }
                  : { kind: "walk", kicker: "Caminhando", title: "Setas para andar · siga até um portão para entrar" };
  const journeyNow = (nearRegion?.path && journeys?.[nearRegion.path]) || journey;

  const press = (code: string, down: boolean) => engine.current?.setKey(code, down);
  const padProps = (code: string) => ({
    onPointerDown: (e: ReactPointerEvent<HTMLButtonElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      press(code, true);
    },
    onPointerUp: () => press(code, false),
    onPointerCancel: () => press(code, false),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") press(code, true);
    },
    onKeyUp: () => press(code, false),
  });
  const setLabel = useCallback((key: string, el: HTMLElement | null) => {
    if (el) labels.current.set(key, el);
    else labels.current.delete(key);
  }, []);

  return (
    <section
      ref={section}
      className="planet planet--3d"
      aria-labelledby="planet-title"
      data-testid="planet-layer"
      data-talking={open ? "" : undefined}
      data-phase={sky.phase}
      data-touch={touch ? "" : undefined}
      hidden={hidden}
    >
      <h2 id="planet-title" className="sr-only">
        Planeta com a sua casa e os mundos
      </h2>
      <div className="planet__stage planet__stage--3d">
        <div ref={holder} className="street__holder" />
        <div className="street__labels">
          {layout.places.map((place) => (
            <button key={place.id} type="button" className="street__label" style={{ "--c": place.color } as CSSProperties} ref={(el) => setLabel(place.id, el)} onClick={() => (view === "high" ? engine.current?.goTo(place) : engine.current?.walkTo(place))}>
              {place.title}
            </button>
          ))}
          {shownFigures.map((f) => (
            <button
              key={f.id}
              type="button"
              className="street__label street__label--figure"
              ref={(el) => setLabel(`f:${f.id}`, el)}
              onClick={() => {
                engine.current?.goToFigure(f.id);
                speak(f);
              }}
            >
              {f.name}
            </button>
          ))}
          {guests.map((c) => (
            <span key={c.id} className="street__label street__label--guest" style={{ "--c": c.color } as CSSProperties} ref={(el) => setLabel(`c:${c.id}`, el)}>
              {c.name}
              {c.phrase && phraseNow - c.phraseAt < PHRASE_MS ? (
                <span className="street__phrase" role="status">
                  {c.name}: {PHRASES[c.phrase] ?? ""}
                </span>
              ) : null}
            </span>
          ))}
          {cosmosNames.map((c) => (
            <span key={`k:${c.id}`} className="street__label street__label--cosmos" data-small={c.small || undefined} style={{ "--c": c.color } as CSSProperties} ref={(el) => setLabel(`k:${c.id}`, el)}>
              {c.name}
            </span>
          ))}
          <span className="street__label street__label--you" ref={(el) => setLabel("voce", el)}>
            Você
            {mine?.phrase && phraseNow - mine.phraseAt < PHRASE_MS ? <span className="street__phrase street__phrase--me">{PHRASES[mine.phrase] ?? ""}</span> : null}
          </span>
        </div>
        {!ready ? <p className="street__card street__card--center">Abrindo o planeta…</p> : null}
        {runPill ? (
          <p className="street__runpill" role="status">
            {runPill}
          </p>
        ) : null}
        {ready && !moved && !open ? <p className="street__hint street__hint--3d">{touch ? "Toque para andar · arraste para olhar" : "Clique para andar · arraste para olhar · setas também"}</p> : null}
      </div>

      <SkyIslands current="/learn" />

      {open ? (
        <PlanetTalk figure={open.figure} saying={open.saying} profileId={profileId} more={open.figure.sayings.length > 1} onMore={() => speak(open.figure)} onClose={() => setOpen(null)} />
      ) : null}

      {WORLDS_ON ? <WorldsPanel session={worlds} /> : null}

      {card ? (
        <aside className="cosmos-card" role="dialog" aria-label={card.kind === "lua" ? "Sua Lua" : card.person.name}>
          <button type="button" className="cosmos-card__close" aria-label="Fechar" onClick={() => setCard(null)}>
            ×
          </button>
          {card.kind === "lua" ? (
            <>
              <strong className="cosmos-card__title">Sua Lua</strong>
              <p className="cosmos-card__line">Reflete a luz que recebe.</p>
              <nav className="cosmos-card__links" aria-label="Para refletir">
                <Link href="/tree">Minha Árvore</Link>
                <Link href="/today">Hoje</Link>
                <Link href="/me">Eu</Link>
              </nav>
            </>
          ) : (
            <>
              <strong className="cosmos-card__title">{card.person.name}</strong>
              <p className="cosmos-card__line">{card.father ? "Recebe a luz e a reparte; não manda no mundo de ninguém." : "Um mundo com quem você conversa."}</p>
              {WORLDS_ON && card.person.worldId ? (
                <button type="button" className="cosmos-card__go" onClick={openWorlds}>
                  Abrir Muitos Mundos
                </button>
              ) : null}
            </>
          )}
        </aside>
      ) : null}

      <div className="planet__status" data-kind={status.kind} aria-live="polite">
        <div className="planet__status-text">
          <span className="planet__kicker">{status.kicker}</span>
          <strong>{status.title}</strong>
        </div>
        {status.kind === "region" && nearRegion ? (
          <button type="button" className="planet__enter" onClick={() => goIn(nearRegion)}>
            Entrar
          </button>
        ) : null}
      </div>

      {status.kind === "home" ? (
        <button type="button" className="planet__chip planet__home-chip" aria-expanded={noteOpen} aria-controls="planet-home-note" onClick={() => setNoteOpen((o) => !o)}>
          <span className="planet__chip-leaf" aria-hidden="true" />
          {noteOpen ? "Fechar" : "Sobre a sua Árvore"}
        </button>
      ) : null}
      {nearPlace?.kind === "home" ? (
        <aside id="planet-home-note" className="planet__home-note" data-open={noteOpen || undefined} aria-label="Sobre a sua Árvore">
          <strong>A sua Árvore da Vida</strong>
          <p>Cada galho é um caminho que você pratica; as raízes são as Missões feitas fora da tela. Nada do que cresce some.</p>
          <p>As dez luzes vêm da tradição judaica e estão inteiras desde o primeiro dia.</p>
          <Link href="/tree" className="planet__home-link">
            Ver a árvore de perto
          </Link>
        </aside>
      ) : null}

      {journeyNow ? <JourneyCard journey={journeyNow} className="planet__journey" /> : null}

      <div className="planet__controls">
        {ready && view === "street" && ajustes.minimap === "mostrar" ? (
          <Minimap
            ref={mini}
            places={layout.places}
            lots={layout.lots}
            figureNames={figureNames}
            guestColors={guestColors}
            onPick={(place) => engine.current?.walkTo(place)}
            onZoomOut={() => engine.current?.setView("high")}
            onHide={() => setAjuste("minimap", "esconder")}
          />
        ) : null}
        {ready && view === "street" && ajustes.minimap === "esconder" ? (
          <button type="button" className="minimap__show" aria-label="Mostrar o mapa pequeno" onClick={() => setAjuste("minimap", "mostrar")}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </button>
        ) : null}
        <div className="planet__links">
          <button type="button" className="planet__link" aria-pressed={view === "street"} onClick={() => engine.current?.setView(view === "high" ? "street" : "high")} disabled={!ready}>
            {view === "high" ? "Ver a rua" : "Ver do alto"}
          </button>
          <button type="button" className="planet__link" onClick={() => home && engine.current?.goTo(home)} disabled={!ready}>
            Voltar para casa
          </button>
        </div>
        {ready ? (
          <p className="street__level" aria-label="Distância do zoom">
            {LEVEL_WORDS.map((w) => (
              <span key={w.id} aria-current={w.id === level ? "true" : undefined}>
                {w.word}
              </span>
            ))}
          </p>
        ) : null}
        <div className="planet__pad-row">
          <div className="street__zoom street__zoom--inline" role="group" aria-label="Zoom">
            <button type="button" className="street__zoom-btn" aria-label="Aproximar" onClick={() => engine.current?.zoomStep(-0.2)}>
              +
            </button>
            <button type="button" className="street__zoom-btn" aria-label="Afastar" onClick={() => engine.current?.zoomStep(0.2)}>
              −
            </button>
          </div>
          {touch ? (
            <button
              type="button"
              className="street__runbtn"
              aria-label={`Velocidade ao correr: ${RUN_LABEL[ajustes.run]}. Toque para trocar.`}
              onClick={() => changeRun({ level: ((RUN_LEVELS.indexOf(ajustes.run) + 1) % 3) as 0 | 1 | 2 })}
            >
              <span aria-hidden="true">{"›".repeat(RUN_LEVELS.indexOf(ajustes.run) + 1)}</span>
            </button>
          ) : null}
          {touch ? <Stick onChange={(x, y) => engine.current?.setStick(x, y)} /> : null}
          <div className="planet__pad" role="group" aria-label="Andar" hidden={touch}>
            {PAD.map((b) => (
              <button key={b.code} type="button" className={b.cls} aria-label={b.label} {...padProps(b.code)}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={b.d} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Virtual joystick on touch screens (the arrow pad hides there); the knob follows the finger inside its ring. */
function Stick({ onChange }: { onChange: (x: number, y: number) => void }) {
  const knob = useRef<HTMLSpanElement>(null);
  const center = useRef<{ x: number; y: number; r: number } | null>(null);
  const set = (x: number, y: number) => {
    if (knob.current) knob.current.style.transform = `translate(${(x * 100).toFixed(1)}%, ${(-y * 100).toFixed(1)}%)`;
    onChange(x, y);
  };
  const update = (e: ReactPointerEvent<HTMLDivElement>) => {
    const c = center.current;
    if (!c) return;
    let x = (e.clientX - c.x) / c.r;
    let y = -(e.clientY - c.y) / c.r;
    const len = Math.hypot(x, y);
    if (len > 1) {
      x /= len;
      y /= len;
    }
    set(x, y);
  };
  const end = () => {
    center.current = null;
    set(0, 0);
  };
  return (
    <div
      className="street__stick street__stick--inline"
      aria-hidden="true"
      onPointerDown={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        center.current = { x: box.left + box.width / 2, y: box.top + box.height / 2, r: box.width / 2 - 8 };
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e);
      }}
      onPointerMove={update}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <span ref={knob} className="street__knob" />
    </div>
  );
}
