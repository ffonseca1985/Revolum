import * as T from "./gl";
import type { SkyTime } from "../world/sky-time";
import { createPhilosopher, createWalker, figureLook, guestLook, type Person } from "./character";
import { doorPoint, groundHeight, offset, R, roadFrame, roadPoint, ROADS, routeBetween, snapToStreet, startPose, STREET, walkable, type StreetLot, type StreetPlace, type V3 } from "./places";
import { levelOf, type Cosmos, type CosmosLevel } from "./cosmos";
import { createCosmosScene, type CosmosPick, type CosmosScene } from "./cosmos-scene";
import { createSky, skyLook, type SkyLook } from "./sky";
import { buildWorld, type World } from "./world";

/**
 * The round street: renderer, lights, the walker on a small planet, one continuous zoom from behind the walker out to
 * the whole planet (framed like the Mapa), input, the loop and the cleanup. React owns only the small HUD around it
 * (street-view.tsx); nothing here touches React state per frame.
 *
 * Controls (founder, 24/12/2026: "lembre-se é um jogo"): ←/→ turn, ↑ walks ahead (held a moment, it runs; Shift runs
 * at once), ↓ steps back, the camera follows behind; the touch stick goes where it points. Walking into a gate goes in.
 *
 * Modo calmo and reduced motion (I28, RNF-18): no requestAnimationFrame at all. Each key press, joystick push, drag,
 * zoom step or resize moves one step and draws one still frame; zoom cuts at once; nobody walks by themselves.
 */

export type StreetViewMode = "street" | "high";

type RV3 = readonly [number, number, number];

export interface Pose {
  readonly point: RV3;
  readonly heading: RV3;
}

export interface EngineOptions {
  readonly canvas: HTMLCanvasElement;
  readonly places: readonly StreetPlace[];
  readonly lots: readonly StreetLot[];
  readonly sky: SkyTime;
  readonly calm: boolean;
  /** Where the Mapa's traveler stood, to start right there (zoom in from the map). */
  readonly start: Pose | null;
  readonly onNear: (place: StreetPlace | null) => void;
  readonly onMoved: () => void;
  readonly onEnterKey: (place: StreetPlace) => void;
  /** Labels by place id (and "voce" for the walker); the engine only moves them. */
  readonly label: (id: string) => HTMLElement | null;
  readonly onLost: () => void;
  /** The view crossed the middle of the zoom (for the toggle's words). */
  readonly onView: (view: StreetViewMode) => void;
  /** The built street, kept between visits to the Mapa (same places, same quality: same key). */
  readonly cacheKey: string;
  /** True while an overlay is open (Ajustes, "O que fazer agora", a conversation): keys do nothing then. */
  readonly blocked: () => boolean;
  /** Walked up to a figure (click on it): it talks. */
  readonly onFigureArrive: (id: string) => void;
  /** Running speed in m/s (Ajustes "Velocidade ao correr"). */
  readonly runSpeed: number;
  /** In-game change of the running speed: one step slower (−1) or faster (+1), or a level 0..2. */
  readonly onRunStep: (change: { step: -1 | 1 } | { level: 0 | 1 | 2 }) => void;
  /** The small map should be drawn again (the walker moved or turned); about ten times a second at most. */
  readonly onMini: () => void;
  /** Zoom to open at: 1 the whole planet (the Mapa), 0 behind the walker. */
  readonly initialZoom: number;
  /** The encounter figures of the Mapa, strolling on the sidewalks. */
  readonly figures: readonly { readonly id: string; readonly name: string; readonly tradition: string }[];
  /** The figure standing by the walker (or null). */
  readonly onNearFigure: (id: string | null) => void;
  /** The zoom crossed into another level (Rua, Planeta, Sistema, Povos). */
  readonly onLevel: (level: CosmosLevel) => void;
  /** A click on the moon or on another person's planet, far away (a ladder is followed by the engine itself). */
  readonly onCosmos: (pick: CosmosPick) => void;
}

/** Another person of Muitos Mundos, on this planet. */
export interface Guest {
  readonly id: string;
  readonly color: string;
  readonly at: RV3;
}

/** What the small map shows, as unit points on the planet. */
export interface MiniSnap {
  readonly at: RV3;
  readonly heading: RV3;
  readonly zoom: number;
  readonly places: readonly { readonly id: string; readonly at: RV3 }[];
  readonly figures: readonly { readonly id: string; readonly at: RV3 }[];
  readonly guests: readonly { readonly id: string; readonly at: RV3 }[];
  /** The rest of a walk started by a click, ending at its destination. */
  readonly route: readonly RV3[];
}

export interface Engine {
  setView(view: StreetViewMode): void;
  /** Zoom by a step: + out, − in (the small buttons). */
  zoomStep(delta: number): void;
  /** Who is in the sky beyond the planet (null: nobody, only the planet). */
  setCosmos(cosmos: Cosmos | null): void;
  setSky(time: SkyTime): void;
  setCalm(calm: boolean): void;
  setPaused(paused: boolean): void;
  setStick(x: number, y: number): void;
  goTo(place: StreetPlace): void;
  /** Walk up to a figure (stand in front of it, at street level). */
  goToFigure(id: string): void;
  /** A figure stands still while it talks. */
  holdFigure(id: string | null): void;
  /** Muitos Mundos: where the other people are. */
  setGuests(guests: readonly Guest[]): void;
  /** Muitos Mundos: the service placed me somewhere (entering a world). */
  placeAt(point: RV3): void;
  /** On-screen arrows: hold a key down or let it go. */
  setKey(code: string, down: boolean): void;
  /** Walk to a place's gate by the streets and go in on arrival (a click on its name or building). */
  walkTo(place: StreetPlace): void;
  /** Screen space taken by the HUD at the top and bottom, so the planet is framed in the free part. */
  setInsets(top: number, bottom: number): void;
  /** Running speed in m/s, applied at once. */
  setRunSpeed(mps: number): void;
  /** The small map's view of the planet now. */
  snapshot(): MiniSnap;
  pose(): Pose & { zoom: number };
  dispose(): void;
}

export function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

const yieldToPage = () =>
  new Promise<void>((resolve) => {
    if (typeof requestIdleCallback === "function") requestIdleCallback(() => resolve(), { timeout: 120 });
    else setTimeout(resolve, 0);
  });

const WALK = 2.0;
const RADIUS = 0.3;
const NEAR = 3.2;
const CALM_STEP = 0.6;
const TURN = 2.6;
const CALM_TURN = 0.35;
const RUN_AFTER = 0.9;
const ENTER_AFTER = 0.22;
/** From far away the walker's side of the planet faces us, a little below the top, with "ahead" pointing up as on the Mapa. */
const ORBIT_TILT = (38 * Math.PI) / 180;

const Y = new T.Vector3(0, 1, 0);
/** The outermost zoom: 0 behind the walker, 1 the planet, 2 with its moon, 3 the family system, 4 the peoples. */
const ZMAX = 4;
const tangent = (v: T.Vector3, up: T.Vector3) => v.addScaledVector(up, -v.dot(up)).normalize();
const rotate = (v: T.Vector3, axis: T.Vector3, angle: number) => v.applyQuaternion(new T.Quaternion().setFromAxisAngle(axis, angle));
const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const toV3 = (v: T.Vector3): V3 => [v.x, v.y, v.z];
const fromV3 = (a: RV3) => new T.Vector3(a[0], a[1], a[2]);

/** Spherical blend of two unit vectors. */
function slerpUnit(a: T.Vector3, b: T.Vector3, t: number, out = new T.Vector3()): T.Vector3 {
  const d = Math.max(-1, Math.min(1, a.dot(b)));
  const th = Math.acos(d);
  if (th < 1e-4) return out.copy(a).lerp(b, t).normalize();
  const s = Math.sin(th);
  const ka = Math.sin((1 - t) * th) / s;
  const kb = Math.sin(t * th) / s;
  return out.set(a.x * ka + b.x * kb, a.y * ka + b.y * kb, a.z * ka + b.z * kb).normalize();
}

interface Npc {
  readonly id: string;
  readonly person: Person;
  readonly roadIndex: number;
  readonly side: -1 | 1;
  t: number;
  dir: 1 | -1;
  readonly pos: T.Vector3;
  readonly face: T.Vector3;
}

/**
 * The built street stays in memory for a while after the Mapa closes (a Day, the Árvore), so coming back does not
 * build it again; it is freed after three minutes away, or when the page goes away.
 */
let cache: { key: string; world: World; timer: ReturnType<typeof setTimeout> | null } | null = null;
function freeCache() {
  if (!cache) return;
  if (cache.timer) clearTimeout(cache.timer);
  const textures = new Set<T.Texture>();
  cache.world.group.traverse((obj) => {
    const m = obj as T.Mesh;
    m.geometry?.dispose();
    const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
    for (const mat of mats) {
      for (const value of Object.values(mat)) if (value instanceof T.Texture) textures.add(value);
      mat.dispose();
    }
    if (obj instanceof T.InstancedMesh) obj.dispose();
  });
  textures.forEach((t) => t.dispose());
  cache = null;
}
if (typeof window !== "undefined") window.addEventListener("pagehide", freeCache);

export async function createEngine(o: EngineOptions): Promise<Engine> {
  const small = Math.min(innerWidth, innerHeight) < 600;
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const low = small || cores <= 4 || memory <= 4;
  const renderer = new T.WebGLRenderer({ canvas: o.canvas, antialias: !low, powerPreference: "default", stencil: false });
  let pixelCap = low ? 1 : 1.5;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, pixelCap));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const anisotropy = Math.min(low ? 2 : 8, renderer.capabilities.getMaxAnisotropy());

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(55, 1, 0.15, 4000);
  const fog = new T.Fog("#cbdcec", 60, 420);
  scene.fog = fog;

  const key = `${o.cacheKey}|${low ? "low" : "high"}`;
  let world: World;
  if (cache && cache.key === key) {
    if (cache.timer) clearTimeout(cache.timer);
    cache.timer = null;
    world = cache.world;
  } else {
    freeCache();
    await yieldToPage();
    world = buildWorld(o.places, o.lots, anisotropy, low ? "low" : "high");
    cache = { key, world, timer: null };
    await yieldToPage();
  }
  scene.add(world.group);

  const sky = createSky();
  scene.add(sky.mesh, sky.stars);
  const hemi = new T.HemisphereLight("#cfe1ff", "#5b6a3c", 1.1);
  scene.add(hemi);
  /** Soft fill from far away, so the whole little planet reads (the hemisphere light assumes one "up"). */
  const fill = new T.AmbientLight("#c9d6ff", 0);
  scene.add(fill);
  const sun = new T.DirectionalLight("#fff3df", 3);
  sun.castShadow = true;
  let shadowSize = low ? 1024 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 400;
  scene.add(sun, sun.target);
  const lampLights = [new T.PointLight("#ffd59a", 0, 24, 2), new T.PointLight("#ffd59a", 0, 24, 2)];
  lampLights.forEach((l) => scene.add(l));

  const walker = createWalker();
  scene.add(walker.root);

  // Where to start: the Mapa's traveler (snapped to the nearest street), or in front of Casa.
  const begin = o.start ? { point: snapToStreet(o.start.point), heading: o.start.heading } : startPose();
  const p = fromV3(begin.point).normalize();
  const h = tangent(fromV3(begin.heading), p);
  if (!Number.isFinite(h.x) || h.lengthSq() < 0.5) h.copy(tangent(new T.Vector3(1, 0, 0), p));
  const player = { y: groundHeight(toV3(p)), speed: 0 };
  const playerPos = new T.Vector3();

  const doors = o.places.map((place) => {
    const d = doorPoint(place);
    return { place, pos: fromV3(d.point).multiplyScalar(R), inward: fromV3(d.inward), along: fromV3(d.along) };
  });

  // The encounter figures, where the Mapa puts them (latitude 52° or 66°, longitude 24° + 137° each), on the
  // sidewalk of the nearest ring street, walking east or west around it as on the Mapa.
  const npcs: Npc[] = o.figures.slice(0, 8).map((f, i) => {
    const person = createPhilosopher(figureLook(f.id, f.tradition, i));
    scene.add(person.root);
    const ring70 = i % 2 === 0;
    return { id: f.id, person, roadIndex: ring70 ? 1 : 0, side: ring70 ? (1 as const) : (-1 as const), t: (24 + i * 137) % 360, dir: i % 2 ? (-1 as const) : (1 as const), pos: new T.Vector3(), face: new T.Vector3() };
  });
  let heldFigure: string | null = null;
  let nearFigure: string | null = null;

  // Muitos Mundos: other people, as walkers in their jacket color.
  const guestMeshes = new Map<string, { person: Person; pos: T.Vector3; target: T.Vector3; face: T.Vector3; speed: number }>();

  let calm = o.calm;
  let runSpeed = o.runSpeed;
  let paused = false;
  let visible = document.visibilityState === "visible";
  let look: SkyLook = skyLook(o.sky);
  /** The zoom: 0 behind the walker, 1 the whole planet. From the Mapa we arrive from far away and come down. */
  let zoom = Math.max(0, Math.min(1, o.initialZoom));
  let zoomTarget = zoom;
  let lastView: StreetViewMode = zoom > 0.5 ? "high" : "street";
  let lastLevel: CosmosLevel = levelOf(zoom);
  /** Beyond the planet (cosmos.ts): the scene, and where the camera travels (a followed ladder). */
  let cosmos: CosmosScene | null = null;
  const focus = new T.Vector3();
  const focusGoal = new T.Vector3();
  const cosTarget = new T.Vector3();
  const cosDir = new T.Vector3();
  const cosUp = new T.Vector3();
  const spaceColor = new T.Color("#060a18");
  /** Camera at street level: the ground direction it looks along, its pitch and distance. */
  const cdir = h.clone();
  const cam = { pitch: 0.3, dist: 5.4, lastDrag: -1e9 };
  let zoomed = false;
  let insetTop = 0;
  let insetBottom = 0;
  let insetsSet = false;
  /** The orbit view's own frame; it follows the walker until a drag turns the planet. */
  const anchorUp = p.clone();
  const anchorAhead = cdir.clone();
  let freeOrbit = false;
  const keys = new Set<string>();
  const stick = { x: 0, y: 0 };
  let near: (typeof doors)[number] | null = null;
  let movedOnce = false;
  let time = 0;
  let holdT = 0;
  let pushT = 0;
  const pushDir = new T.Vector3();
  let pushAmount = 0;

  const sunWorld = new T.Vector3();
  /** The sun keeps its place in the walker's own sky (the device clock), wherever on the planet they stand. */
  function localSun(out: T.Vector3) {
    const east = new T.Vector3().crossVectors(Y, p);
    if (east.lengthSq() < 1e-6) east.set(1, 0, 0);
    east.normalize();
    const north = new T.Vector3().crossVectors(p, east);
    return out.copy(east).multiplyScalar(look.dir.x).addScaledVector(p, look.dir.y).addScaledVector(north, -look.dir.z).normalize();
  }

  function applySky() {
    fog.color.copy(look.fog);
    hemi.color.copy(look.hemiSky);
    hemi.groundColor.copy(look.hemiGround);
    hemi.intensity = look.hemiIntensity;
    sun.color.copy(look.sun);
    sun.intensity = look.sunIntensity;
    renderer.toneMappingExposure = look.exposure;
    sky.apply(look);
    world.setNight(look.night);
    if (walker.lantern) walker.lantern.intensity = look.night ? 1.1 : 0;
    lampLights.forEach((l) => (l.intensity = look.night ? 55 : 0));
  }
  applySky();

  // --- Movement on the sphere ------------------------------------------------------------------------------------

  const cand = new T.Vector3();
  const tmp = new T.Vector3();
  const tmp2 = new T.Vector3();
  /** Pushes a unit point out of every round obstacle (and the philosophers), in the tangent plane. */
  function pushOut(q: T.Vector3) {
    const solve = (c: T.Vector3, r: number) => {
      tmp2.copy(q).multiplyScalar(R).sub(c);
      const min = r + RADIUS;
      if (tmp2.lengthSq() >= min * min) return;
      tangent(tmp2, q);
      if (!Number.isFinite(tmp2.x)) return;
      q.copy(c).addScaledVector(tmp2, min).normalize();
    };
    const x = q.x * R;
    const y = q.y * R;
    const z = q.z * R;
    for (const ob of world.obstacles) if (Math.abs(ob.p.x - x) < 4 && Math.abs(ob.p.y - y) < 4 && Math.abs(ob.p.z - z) < 4) solve(ob.p, ob.r);
    for (const n of npcs) solve(n.pos, 0.38);
  }

  /** Moves the walker by meters along a tangent direction, sliding along walls; carries heading and camera along. */
  function move(dir: T.Vector3, meters: number): number {
    for (const [angle, k] of [[0, 1], [0.6, 0.8], [-0.6, 0.8], [1.2, 0.4], [-1.2, 0.4]] as const) {
      const d = angle ? rotate(dir.clone(), p, angle) : dir.clone();
      const axis = new T.Vector3().crossVectors(p, d).normalize();
      cand.copy(p).applyQuaternion(new T.Quaternion().setFromAxisAngle(axis, (meters * k) / R));
      pushOut(cand);
      const moved = cand.distanceTo(p) * R;
      if (moved > meters * 1.5 + 1e-3 || !walkable(toV3(cand), RADIUS)) continue;
      // Carry the heading and the camera direction to the new point.
      const carry = new T.Quaternion().setFromUnitVectors(p, cand);
      h.applyQuaternion(carry);
      cdir.applyQuaternion(carry);
      p.copy(cand);
      tangent(h, p);
      tangent(cdir, p);
      return moved;
    }
    return 0;
  }

  function keyAxes(): { f: number; t: number; shift: boolean } {
    let f = 0;
    let t = 0;
    if (keys.has("KeyW") || keys.has("ArrowUp")) f += 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) f -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) t += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) t -= 1;
    return { f, t, shift: keys.has("ShiftLeft") || keys.has("ShiftRight") };
  }

  /** The touch stick: a direction on the ground relative to the camera; length 0..1. */
  function stickWish(): { dir: T.Vector3; mag: number; run: boolean } {
    const len = Math.hypot(stick.x, stick.y);
    if (len < 0.08) return { dir: new T.Vector3(), mag: 0, run: false };
    const k = Math.min(1, len) / len;
    const right = new T.Vector3().crossVectors(cdir, p);
    const dir = cdir.clone().multiplyScalar(stick.y * k).addScaledVector(right, stick.x * k);
    const mag = dir.length();
    return { dir: dir.normalize(), mag, run: len > 0.97 };
  }

  // --- Click to walk (mouse, trackpad, tap) -----------------------------------------------------------------------

  /** Points to walk through (unit vectors), how fast, and what happens on arrival. */
  const route: T.Vector3[] = [];
  let routeRun = false;
  let arrive: { kind: "place"; place: StreetPlace } | { kind: "figure"; id: string } | null = null;
  let stuckT = 0;
  let steerAt: { x: number; y: number } | null = null;
  const raycaster = new T.Raycaster();
  const ndc = new T.Vector2();
  const ball = new T.Sphere(new T.Vector3(), R);
  const hit = new T.Vector3();
  /** The ground point under a screen point (unit vector), or null when the pointer is on the sky. */
  function groundAt(x: number, y: number): T.Vector3 | null {
    const rect = o.canvas.getBoundingClientRect();
    ndc.set(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    return raycaster.ray.intersectSphere(ball, hit) ? hit.clone().normalize() : null;
  }
  /** The figure under a screen point, if any. */
  function figureAt(x: number, y: number): string | null {
    const rect = o.canvas.getBoundingClientRect();
    ndc.set(((x - rect.left) / rect.width) * 2 - 1, -((y - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(npcs.map((n) => n.person.root), true);
    for (const h0 of hits) {
      let obj: T.Object3D | null = h0.object;
      while (obj) {
        const n = npcs.find((x) => x.person.root === obj);
        if (n) return n.id;
        obj = obj.parent;
      }
    }
    return null;
  }
  /** The place whose building is under a ground point (within its lot, behind the wall). */
  function placeAt(g: T.Vector3): StreetPlace | null {
    for (const place of o.places) {
      const a = world.anchors.get(place.id);
      if (a && a.distanceTo(tmp.copy(g).multiplyScalar(R)) < 7.5) return place;
    }
    return null;
  }

  // A ring on the ground where a click sends the walker; it fades by itself.
  const marker = new T.Mesh(new T.TorusGeometry(0.55, 0.05, 6, 32).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: "#fff6d6", transparent: true, opacity: 0, depthWrite: false }));
  marker.visible = false;
  scene.add(marker);
  let markerT = 0;
  function showMarker(at: T.Vector3) {
    if (calm) return;
    const up = at.clone().normalize();
    marker.position.copy(up).multiplyScalar(R + groundHeight(toV3(up)) + 0.06);
    marker.quaternion.setFromUnitVectors(Y, up);
    marker.visible = true;
    markerT = 1.2;
  }

  /** Plans a walk by the streets to a unit point; `then` happens on arrival. */
  function planWalk(target: T.Vector3, run: boolean, then: typeof arrive) {
    const goal = fromV3(snapToStreet(toV3(target)));
    route.length = 0;
    for (const q of routeBetween(toV3(p), toV3(goal))) route.push(fromV3(q));
    routeRun = run;
    arrive = then;
    stuckT = 0;
    showMarker(goal);
    if (calm) {
      // Calm: no walk animation; the walker is simply there, in one still frame.
      const last = route[route.length - 1] ?? goal;
      const dir = tangent(last.clone().sub(p), p);
      if (then?.kind === "figure") {
        const n = npcs.find((x) => x.id === then.id);
        if (n) {
          const up = n.pos.clone().normalize();
          const back = tangent(p.clone().sub(up), up);
          p.copy(Number.isFinite(back.x) ? up.clone().applyQuaternion(new T.Quaternion().setFromAxisAngle(new T.Vector3().crossVectors(up, back).normalize(), 2 / R)) : up);
        }
      } else p.copy(last);
      route.length = 0;
      if (Number.isFinite(dir.x)) h.copy(tangent(dir, p));
      tangent(h, p);
      cdir.copy(h);
      stepPlayer(0, true);
      arrival();
    }
    nudge();
  }

  function arrival() {
    const what = arrive;
    arrive = null;
    if (!what) return;
    if (what.kind === "place") {
      const d = doors.find((x) => x.place.id === what.place.id);
      if (d) {
        h.copy(tangent(d.inward.clone(), p));
        cdir.copy(h);
      }
      o.onEnterKey(what.place);
    } else o.onFigureArrive(what.id);
  }

  function followRoute(dt: number, discrete: boolean): number {
    // Walking up to a figure that keeps strolling: aim at it, stop beside it.
    if (arrive?.kind === "figure") {
      const id = arrive.id;
      const n = npcs.find((x) => x.id === id);
      if (n) {
        if (n.pos.distanceTo(tmp.copy(p).multiplyScalar(R)) < 2.4) {
          route.length = 0;
          h.copy(tangent(n.pos.clone().normalize().sub(p), p));
          arrival();
          return 0;
        }
        route[route.length - 1] = n.pos.clone().normalize();
      }
    }
    while (route.length && route[0]!.distanceTo(p) * R < (route.length > 1 ? 1.6 : 0.5)) route.shift();
    const next = route[0];
    if (!next) {
      arrival();
      return 0;
    }
    const dir = tangent(next.clone().sub(p), p);
    if (!Number.isFinite(dir.x)) {
      route.shift();
      return 0;
    }
    pushDir.copy(dir);
    pushAmount = 1;
    tangent(h.lerp(dir, Math.min(1, dt * 8)), p);
    const want = (routeRun ? runSpeed : WALK) * dt;
    const covered = move(dir, discrete ? CALM_STEP : want);
    // Stuck behind something: give up quietly after a second.
    stuckT = covered < want * 0.2 ? stuckT + dt : 0;
    if (stuckT > 1) {
      route.length = 0;
      arrive = null;
    }
    return covered;
  }

  function stepPlayer(dt: number, discrete: boolean) {
    const k = keyAxes();
    let covered = 0;
    pushAmount = 0;
    if (k.f !== 0 || k.t !== 0 || Math.hypot(stick.x, stick.y) > 0.08) {
      // Keys or the stick take over from a walk started by a click.
      route.length = 0;
      arrive = null;
    }
    if (k.f !== 0 || k.t !== 0) {
      rotate(h, p, -k.t * (discrete ? CALM_TURN : TURN * dt));
      if (k.f !== 0) {
        pushDir.copy(h).multiplyScalar(k.f);
        pushAmount = 1;
        holdT = k.f > 0 ? holdT + dt : 0;
        const run = k.f > 0 && (k.shift || holdT > RUN_AFTER);
        const step = discrete ? CALM_STEP : (k.f > 0 ? (run ? runSpeed : WALK) : WALK * 0.6) * dt;
        covered = move(pushDir.clone(), step);
      } else holdT = 0;
    } else {
      holdT = 0;
      const w = stickWish();
      if (w.mag > 0) {
        pushDir.copy(w.dir);
        pushAmount = w.mag;
        if (discrete) h.copy(w.dir);
        else tangent(h.lerp(w.dir, Math.min(1, dt * 10)), p);
        covered = move(w.dir.clone(), discrete ? CALM_STEP : (w.run ? runSpeed : WALK) * w.mag * dt);
      } else if (steerAt && !discrete) {
        // Holding the button on the ground: walk toward the cursor, steering with the mouse.
        const g = groundAt(steerAt.x, steerAt.y);
        if (g) {
          const dir = tangent(g.clone().sub(p), p);
          if (Number.isFinite(dir.x) && g.distanceTo(p) * R > 0.6) {
            pushDir.copy(dir);
            pushAmount = 1;
            tangent(h.lerp(dir, Math.min(1, dt * 8)), p);
            covered = move(dir, WALK * dt);
          }
        }
      } else if (route.length > 0) {
        covered = followRoute(dt, discrete);
      }
    }
    if (covered > 0 && !movedOnce) {
      movedOnce = true;
      o.onMoved();
    }
    player.speed = discrete ? 0 : dt > 0 ? covered / dt : 0;
    const gy = groundHeight(toV3(p));
    player.y = discrete ? gy : player.y + (gy - player.y) * Math.min(1, dt * 14);
    playerPos.copy(p).multiplyScalar(R + player.y);
    walker.root.position.copy(playerPos);
    const side = new T.Vector3().crossVectors(p, h);
    walker.root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(side, p, h));
    // Near a place: the sign says how to go in.
    let best: (typeof doors)[number] | null = null;
    let bestD = NEAR;
    tmp.copy(p).multiplyScalar(R);
    for (const d of doors) {
      const dd = d.pos.distanceTo(tmp);
      if (dd < bestD) {
        bestD = dd;
        best = d;
      }
    }
    if (best !== near) {
      near = best;
      pushT = 0;
      o.onNear(best?.place ?? null);
    }
    // Walking into the gate goes in, like a door in a game: close to it and pushing toward the house.
    if (near && pushAmount > 0.5) {
      const rel = tmp.copy(p).multiplyScalar(R).sub(near.pos);
      const intoHouse = pushDir.dot(near.inward) > 0.6;
      const atGate = Math.abs(rel.dot(near.along)) < 1.1 && rel.dot(near.inward) > -0.9;
      pushT = intoHouse && atGate ? pushT + (discrete ? ENTER_AFTER : dt) : 0;
      if (pushT >= ENTER_AFTER) {
        pushT = 0;
        holdT = 0;
        keys.clear();
        stick.x = 0;
        stick.y = 0;
        o.onEnterKey(near.place);
      }
    } else pushT = 0;
  }

  function stepNpcs(dt: number) {
    let closest: string | null = null;
    let closestD = 3.4;
    for (const n of npcs) {
      const road = ROADS[n.roadIndex]!;
      const c = roadPoint(road, n.t);
      const at = offset(c, roadFrame(road, c).side, n.side * (STREET.walkOut - 1.3));
      n.pos.set(at[0], at[1], at[2]).multiplyScalar(R);
      const up = fromV3(at);
      const toPlayer = tmp.copy(playerPos).sub(n.pos);
      const dist = toPlayer.length();
      if (dist < closestD) {
        closestD = dist;
        closest = n.id;
      }
      // A figure waits while the walker stands by it and while it talks; then it walks on.
      const waits = dist < 2.8 || heldFigure === n.id;
      const want = waits ? tangent(toPlayer.clone(), up) : fromV3(roadFrame(road, at).along).multiplyScalar(n.dir);
      if (calm || n.face.lengthSq() < 0.5) n.face.copy(want);
      else n.face.lerp(want, Math.min(1, dt * 3));
      tangent(n.face, up);
      let speed = 0;
      if (!calm && !waits && dt > 0) {
        speed = 0.9;
        const len = 2 * Math.PI * R * Math.cos((road.lat * Math.PI) / 180);
        n.t = (n.t + (n.dir * speed * dt * 360) / len + 360) % 360;
      }
      n.person.animate(calm ? 0 : dt, speed, time + n.t, calm);
      n.person.root.position.copy(up).multiplyScalar(R + groundHeight(at));
      const side = new T.Vector3().crossVectors(up, n.face);
      n.person.root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(side, up, n.face));
    }
    if (closest !== nearFigure) {
      nearFigure = closest;
      o.onNearFigure(closest);
    }
  }

  function stepGuests(dt: number) {
    for (const g of guestMeshes.values()) {
      const before = g.pos.clone();
      if (calm || dt === 0 || g.pos.distanceTo(g.target) > 30) g.pos.copy(g.target);
      else g.pos.lerp(g.target, Math.min(1, dt * 6));
      const up = g.pos.clone().normalize();
      const moved = g.pos.distanceTo(before);
      if (moved > 1e-3) g.face.copy(tangent(g.pos.clone().sub(before), up));
      else tangent(g.face, up);
      if (g.face.lengthSq() < 0.5) g.face.copy(tangent(new T.Vector3(1, 0, 0), up));
      g.speed = dt > 0 ? moved / dt : 0;
      g.person.animate(calm ? 0 : dt, g.speed, time, calm);
      g.person.root.position.copy(up).multiplyScalar(R + groundHeight(toV3(up)));
      const side = new T.Vector3().crossVectors(up, g.face);
      g.person.root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(side, up, g.face));
    }
  }

  // --- Camera: one zoom from the shoulder to the whole planet ---------------------------------------------------

  /** Far enough to see the whole planet (with its clouds) in the part of the window below the header. */
  const orbitDistance = () => {
    const w = o.canvas.clientWidth || 1;
    const hh = o.canvas.clientHeight || 1;
    const t = Math.tan((45 * Math.PI) / 360);
    const full = hh + Math.abs(insetTop - insetBottom);
    const visible = Math.max(80, hh - insetTop - insetBottom);
    const vfov = 2 * Math.atan((t * visible) / full);
    const hfov = 2 * Math.atan((t * w) / full);
    // On a tall phone the planet fills the width (its clouds may leave the frame); on a wide screen it floats.
    return (R * (w < visible ? 1.12 : 1.42)) / Math.sin(Math.min(vfov, hfov) / 2);
  };
  const probe = new T.Vector3();
  const local = new T.Vector3();
  const camUp = new T.Vector3();
  const lookAt = new T.Vector3();
  const camDir = new T.Vector3();
  const head = new T.Vector3();
  let distNow = cam.dist;

  /** Poles, the public phone, trunks: the camera keeps out of them too (only near the walker). */
  const props: { p: T.Vector3; r: number; h: number }[] = [];
  const propA = new T.Vector3();
  const propB = new T.Vector3();
  const hitsProp = (q: T.Vector3) => {
    const len = q.length();
    for (const pr of props) {
      const up = tmp2.copy(pr.p).normalize();
      const height = q.dot(up) - R;
      if (height > pr.h + 0.3) continue;
      const flat = propA.copy(q).addScaledVector(up, -q.dot(up)).sub(propB.copy(pr.p).addScaledVector(up, -pr.p.dot(up)));
      if (flat.length() < pr.r + 0.35 && len > 0) return true;
    }
    return false;
  };
  function placeCamera(dt: number, snap: boolean) {
    if (snap || calm) zoom = zoomTarget;
    else if (zoom !== zoomTarget) {
      zoom += (zoomTarget - zoom) * (1 - Math.exp(-dt * 3.2));
      if (Math.abs(zoom - zoomTarget) < 0.0015) zoom = zoomTarget;
    }
    const view: StreetViewMode = zoom > 0.5 ? "high" : "street";
    const level = levelOf(zoom);
    if (level !== lastLevel) {
      lastLevel = level;
      o.onLevel(level);
    }
    const zv = Math.min(1, zoom);
    if (view !== lastView) {
      lastView = view;
      o.onView(view);
    }
    // The orbit frame follows the walker, unless a drag turned the planet; zooming in brings it back.
    if (!freeOrbit) {
      anchorUp.copy(p);
      anchorAhead.copy(cdir);
    } else if (zoomTarget < zv || zv < 0.3) {
      const k = snap || calm ? 1 : Math.min(1, dt * 2.5);
      slerpUnit(anchorUp, p, k, anchorUp);
      tangent(anchorAhead.lerp(cdir, k), anchorUp);
      if (zv < 0.3 || anchorUp.dot(p) > 0.99999) freeOrbit = false;
    }
    const e = smooth(0.06, 0.8, zv);
    const orbitD = orbitDistance();
    const D = cam.dist * Math.pow(orbitD / cam.dist, zv);
    distNow = D;
    head.copy(p).multiplyScalar(R + player.y + 1.5);
    const right = new T.Vector3().crossVectors(cdir, p);
    // Street direction: behind and above the walker; orbit direction: the Mapa's angle over the anchor.
    const ds = cdir.clone().multiplyScalar(-Math.cos(cam.pitch)).addScaledVector(p, Math.sin(cam.pitch)).normalize();
    const dOrbit = anchorUp.clone().multiplyScalar(Math.cos(ORBIT_TILT)).addScaledVector(anchorAhead, -Math.sin(ORBIT_TILT)).normalize();
    slerpUnit(ds, dOrbit, e, camDir);
    const s = Math.max(0, Math.min(1, (D - cam.dist) / (orbitD - cam.dist)));
    lookAt.copy(head).addScaledVector(right, 0.45 * (1 - e)).multiplyScalar(1 - s);
    slerpUnit(p, anchorUp, e, camUp);
    let dist = D;
    if (zv < 0.25) {
      // Pull the camera in front of any house, wall or car between it and the walker.
      const nearSolids = world.solids.filter((b) => b.center.distanceToSquared(playerPos) < 22 * 22);
      props.length = 0;
      for (const ob of world.obstacles) if (ob.h && ob.h > 2 && ob.p.distanceToSquared(playerPos) < 18 * 18) props.push({ p: ob.p, r: ob.r, h: ob.h });
      for (let d = 0.6; d <= D; d += 0.2) {
        probe.copy(lookAt).addScaledVector(camDir, d);
        if (nearSolids.some((b) => b.box.containsPoint(local.copy(probe).applyMatrix4(b.inverse))) || hitsProp(probe)) {
          dist = Math.max(0.6, d - 0.3);
          break;
        }
      }
    }
    camera.position.copy(lookAt).addScaledVector(camDir, dist);
    // Never under the ground.
    const minR = R + groundHeight(toV3(tmp.copy(camera.position).normalize())) + 0.5;
    if (camera.position.length() < minR) camera.position.setLength(minR);
    if (zoom > 1) {
      // Beyond the planet: the moon, the family system, the peoples (cosmos.ts), on the same zoom.
      const zc = zoom - 1;
      const keysD = [orbitD, 3600, 42000, 430000];
      const i = Math.min(2, Math.floor(zc));
      distNow = keysD[i]! * Math.pow(keysD[i + 1]! / keysD[i]!, zc - i);
      // A tall phone sees less across: step back so both family systems (and the far galaxy) still fit.
      const narrow = Math.max(1, 1.9 / Math.max(0.3, (o.canvas.clientWidth || 1) / (o.canvas.clientHeight || 1)));
      distNow *= 1 + (narrow - 1) * smooth(1.2, 2, zc);
      if (zoomTarget < 2.5) focusGoal.set(0, 0, 0);
      if (snap || calm) focus.copy(focusGoal);
      else focus.lerp(focusGoal, Math.min(1, dt * 0.7));
      const sp = cosmos ? cosmos.sunPos : tmp.copy(sunWorld).multiplyScalar(9000);
      const n = cosmos ? cosmos.normal : anchorUp;
      cosTarget.copy(cosmos ? cosmos.center : sp).multiplyScalar(smooth(1, 2, zc));
      if (cosmos) cosTarget.lerp(cosmos.wide, smooth(2, 3, zc));
      cosTarget.add(focus);
      const toSun = tmp2.copy(sp).normalize();
      cosDir.copy(n).multiplyScalar(Math.cos(0.7)).addScaledVector(toSun, -Math.sin(0.7)).normalize();
      const k = smooth(0, 1.8, zc);
      slerpUnit(camDir.clone(), cosDir, k, camDir);
      cosUp.copy(toSun).addScaledVector(camDir, -toSun.dot(camDir)).normalize();
      slerpUnit(camUp.clone(), cosUp, k, camUp);
      lookAt.copy(cosTarget);
      camera.position.copy(lookAt).addScaledVector(camDir, distNow);
    } else focus.set(0, 0, 0);
    camera.up.copy(camUp);
    camera.lookAt(lookAt);
    camera.fov = 55 - 10 * e;
    // Center the view in the part of the window below the site header.
    const w = o.canvas.clientWidth || 1;
    const hh = o.canvas.clientHeight || 1;
    const shift = ((insetTop - insetBottom) / 2) * e;
    const full = hh + 2 * Math.abs(shift);
    camera.aspect = w / full;
    if (Math.abs(shift) > 0.5) camera.setViewOffset(w, full, 0, shift < 0 ? 2 * Math.abs(shift) : 0, w, hh);
    else camera.clearViewOffset();
    // A little fill and rim from far away, more at night, so the planet still reads on its dark side.
    fill.intensity = (0.9 + 0.9 * look.night) * e + 0.12 * look.night;
    camera.near = Math.max(0.15, distNow * 0.02);
    camera.far = zoom > 2.7 ? distNow + 2.8e6 : zoom > 1.2 ? distNow + 80000 : D + R * 2 + 3000;
    camera.updateProjectionMatrix();
    fog.near = 60 + distNow * 3;
    fog.far = 420 + distNow * 8;
    localSun(sunWorld);
    sky.frame(camUp, sunWorld, smooth(0.35, 0.85, zv), camera.position);
    // Far out the sky dome would sit inside the near plane: plain night space, the stars pushed out with the camera.
    const space = zoom > 1.15;
    sky.mesh.visible = !space;
    scene.background = space ? spaceColor : null;
    sky.stars.scale.setScalar(Math.max(1, (camera.near * 4) / 1300));
    cosmos?.update(sunWorld, anchorUp, zoom, time, camera);
    // Shadows: tight around the walker at street level, the whole planet from far away.
    const wide = zv > 0.35;
    const half = wide ? R * 1.25 : 32;
    const sc = sun.shadow.camera;
    if (sc.right !== half) {
      sun.shadow.normalBias = wide ? 0.6 : 0.03;
      sun.shadow.bias = wide ? -0.001 : -0.0004;
      sc.left = -half;
      sc.right = half;
      sc.top = half;
      sc.bottom = -half;
      sc.far = wide ? R * 6 : 400;
      sc.updateProjectionMatrix();
    }
    if (wide) {
      sun.target.position.set(0, 0, 0);
      sun.position.copy(sunWorld).multiplyScalar(R * 3);
    } else {
      sun.target.position.copy(playerPos);
      sun.position.copy(playerPos).addScaledVector(sunWorld, 150);
    }
    if (look.night) {
      const sorted = world.lamps.map((l) => ({ l, d: l.distanceToSquared(playerPos) })).sort((a, b) => a.d - b.d);
      lampLights.forEach((light, i) => {
        const it = sorted[i];
        if (it) light.position.copy(it.l);
      });
    }
  }

  const proj = new T.Vector3();
  const upAt = new T.Vector3();
  const sizes = new WeakMap<HTMLElement, { w: number; h: number; key: string }>();
  interface Shown {
    readonly el: HTMLElement;
    readonly x: number;
    readonly y: number;
    readonly rank: number;
    readonly below: boolean;
  }
  /**
   * Names over the world. Places show from a little way out (Ajustes "Poucos": only the nearer ones); figures and
   * other people show near and far. Overlaps are solved on the screen: "Você" first, then what is nearest to the
   * walker; a name that would cover a more important one fades out.
   */
  function placeLabels() {
    const e = smooth(0.06, 0.8, zoom);
    const w = o.canvas.clientWidth;
    const hgt = o.canvas.clientHeight;
    const few = document.documentElement.dataset.evLabels !== "todos";
    const shown: Shown[] = [];
    const show = (el: HTMLElement | null, base: T.Vector3, lift: number, rank: number, when: boolean, below = false, free = false) => {
      if (!el) return;
      upAt.copy(free ? camera.up : base).normalize();
      const facing = free || upAt.dot(proj.copy(camera.position).sub(base)) > 0;
      proj.copy(base).addScaledVector(upAt, lift).project(camera);
      const sy = (-proj.y * 0.5 + 0.5) * hgt;
      if (!when || !facing || proj.z >= 1 || Math.abs(proj.x) > 1.2 || sy < insetTop + 30 || sy > hgt - insetBottom + 10) {
        el.style.visibility = "hidden";
        return;
      }
      el.style.visibility = "visible";
      el.dataset.zoom = zoom > 0.72 ? "far" : "mid";
      shown.push({ el, x: (proj.x * 0.5 + 0.5) * w, y: (-proj.y * 0.5 + 0.5) * hgt, rank, below });
    };
    const lift = 6 + distNow * 0.01;
    let nearest = "";
    let nearestD = Infinity;
    for (const place of o.places) {
      const a = world.anchors.get(place.id);
      const d = a ? a.distanceTo(playerPos) : Infinity;
      if (d < nearestD) {
        nearestD = d;
        nearest = place.id;
      }
    }
    for (const place of o.places) {
      const a = world.anchors.get(place.id);
      if (!a) continue;
      const d = place.id === nearest ? -95 : a.distanceTo(playerPos);
      // "Poucos": from far away only the places within about a quarter of the planet keep their name.
      show(o.label(place.id), a, lift, 2 + d / 100, zoom < 1.35 && e > 0.12 && (!few || d < R * 1.1 || zoom < 0.5));
      // ("Você" ranks 0 and the nearest place right after it, 1.)
    }
    for (const n of npcs) show(o.label(`f:${n.id}`), n.pos, 2.1 + distNow * 0.004, 1.5 + n.pos.distanceTo(playerPos) / 100, zoom < 1.35 && n.pos.distanceTo(camera.position) < 60 + distNow * 2);
    for (const [id, g] of guestMeshes) show(o.label(`c:${id}`), g.pos, 2.1 + distNow * 0.004, 0.5, zoom < 1.35);
    show(o.label("voce"), playerPos, 2.2 + distNow * 0.004, 0, e > 0.12 && zoom < 1.35, true);
    if (cosmos) {
      for (const pk of cosmos.picks) {
        if (pk.labelFrom > 5) continue;
        show(o.label(`k:${pk.id}`), pk.pos, pk.radius * 1.25, pk.id === "me" ? 0 : 1, zoom >= pk.labelFrom && zoom <= pk.labelTo, false, true);
      }
    }
    shown.sort((a, b) => a.rank - b.rank);
    const boxes: [number, number, number, number][] = [];
    for (const it of shown) {
      const key = `${it.el.dataset.zoom}|${it.el.textContent}`;
      let size = sizes.get(it.el);
      if (!size || size.key !== key) {
        size = { w: it.el.offsetWidth, h: it.el.offsetHeight, key };
        sizes.set(it.el, size);
      }
      const x0 = it.x - size.w / 2;
      const y0 = it.below ? it.y + size.h * 0.35 : it.y - size.h;
      const hits = (bx: [number, number, number, number]) => boxes.some((b) => bx[0] < b[2] + 2 && bx[2] > b[0] - 2 && bx[1] < b[3] + 2 && bx[3] > b[1] - 2);
      // Try the name where it belongs, then a little above, then a little below; if all are taken it fades out.
      let dy = 0;
      let box: [number, number, number, number] = [x0, y0, x0 + size.w, y0 + size.h];
      for (const shift of [0, -(size.h + 3), size.h + 3]) {
        const b: [number, number, number, number] = [x0, y0 + shift, x0 + size.w, y0 + shift + size.h];
        if (!hits(b)) {
          dy = shift;
          box = b;
          break;
        }
        dy = Number.NaN;
      }
      if (Number.isNaN(dy)) {
        it.el.dataset.covered = "";
        dy = 0;
      } else {
        delete it.el.dataset.covered;
        boxes.push(box);
      }
      it.el.style.transform = `translate3d(${it.x.toFixed(1)}px, ${(it.y + dy).toFixed(1)}px, 0)`;
    }
  }

  // --- Quality and loop ------------------------------------------------------------------------------------------

  function resize() {
    if (!insetsSet) insetTop = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
    const w = o.canvas.clientWidth || innerWidth;
    const hh = o.canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, pixelCap));
    renderer.setSize(w, hh, false);
    camera.aspect = w / Math.max(1, hh);
    camera.updateProjectionMatrix();
    if (!zoomed) cam.dist = camera.aspect < 0.8 ? 6.6 : 5.4;
  }

  let level = 0;
  let frames = 0;
  let frameSum = 0;
  function adapt(ms: number) {
    frames++;
    frameSum += ms;
    if (frames < 90) return;
    const avg = frameSum / frames;
    frames = 0;
    frameSum = 0;
    if (avg < 27 || level >= 3) return;
    level++;
    if (level === 1 && shadowSize > 1024) {
      shadowSize = 1024;
      sun.shadow.mapSize.set(shadowSize, shadowSize);
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
    } else if (level <= 2) {
      sun.castShadow = false;
      level = 2;
    } else {
      pixelCap = Math.max(0.6, pixelCap * 0.75);
      resize();
    }
  }

  let miniAt = 0;
  function draw() {
    renderer.render(scene, camera);
    placeLabels();
    const now = performance.now();
    if (calm || now - miniAt > 100) {
      miniAt = now;
      o.onMini();
    }
  }

  let raf = 0;
  let last = 0;
  let idle = 0;
  function frame(now: number) {
    raf = 0;
    // About 60 frames a second at most, also on 120 Hz screens.
    if (last && now - last < 14) {
      schedule();
      return;
    }
    const ms = last ? now - last : 16;
    const dt = Math.min(0.05, ms / 1000);
    last = now;
    time += dt;
    if ((keys.size || stick.x || stick.y) && o.blocked()) {
      keys.clear();
      stick.x = 0;
      stick.y = 0;
    }
    if (markerT > 0) {
      markerT = Math.max(0, markerT - dt);
      (marker.material as T.MeshBasicMaterial).opacity = Math.min(1, markerT) * 0.85;
      marker.scale.setScalar(1 + (1.2 - markerT) * 0.4);
      marker.visible = markerT > 0;
    }
    stepPlayer(dt, false);
    const k = keyAxes();
    if (performance.now() - cam.lastDrag > 1500) {
      if (k.f !== 0 || k.t !== 0) {
        // Arrow controls: the camera stays behind the walker, as in a third-person game.
        tangent(cdir.lerp(h, Math.min(1, dt * 4)), p);
      } else if (route.length > 0 || steerAt) {
        // Walking by a click: the camera comes back behind, gently.
        tangent(cdir.lerp(h, Math.min(1, dt * 1.6)), p);
      } else if (player.speed >= 0.05 && h.dot(cdir) > 0.2) {
        tangent(cdir.lerp(h, Math.min(1, dt * 1.2 * h.dot(cdir))), p);
      }
    }
    stepNpcs(dt);
    stepGuests(dt);
    world.update(time, dt, false);
    walker.animate(dt, player.speed, time, false);
    placeCamera(dt, false);
    const busy = player.speed > 0.05 || route.length > 0 || markerT > 0 || zoom !== zoomTarget || keys.size > 0 || stick.x !== 0 || stick.y !== 0 || performance.now() - cam.lastDrag < 500;
    idle = busy ? 0 : idle + 1;
    // Standing still for a few seconds: draw every other frame (the world keeps its slow life, the battery rests).
    if (idle < 120 || idle % 2 === 0) draw();
    adapt(ms);
    schedule();
  }
  function schedule() {
    if (raf || calm || paused || !visible) return;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  }
  /** Calm: one still frame now, no loop. */
  function still(stepMove: boolean) {
    if (paused) return;
    if (stepMove) {
      stepPlayer(0, true);
      const k = keyAxes();
      if (k.f !== 0 || k.t !== 0) cdir.copy(h);
    }
    walker.animate(0, 0, 0, true);
    stepNpcs(0);
    stepGuests(0);
    placeCamera(0, false);
    draw();
  }
  const nudge = (stepMove = false) => (calm ? still(stepMove) : schedule());

  function zoomTo(target: number) {
    zoomTarget = Math.max(0, Math.min(ZMAX, target));
    nudge();
  }
  /** A zoom step: beyond the planet each step goes further (the sky is much larger than the street). */
  function zoomBy(delta: number) {
    const far = zoomTarget > 1.001 || (zoomTarget > 0.999 && delta > 0);
    let next = zoomTarget + delta * (far ? 2.5 : 1);
    if (zoomTarget > 1.001 && next < 1) next = 1;
    zoomTo(next);
  }

  // --- Input -----------------------------------------------------------------------------------------------------

  const MOVE_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight"]);
  const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  const onKeyDown = (e: KeyboardEvent) => {
    if (paused || typing(e.target) || e.altKey || e.metaKey || e.ctrlKey) return;
    if (o.blocked()) {
      keys.clear();
      return;
    }
    if ((e.code === "Enter" || e.code === "KeyE") && near) {
      if (e.code === "Enter" && e.target instanceof HTMLButtonElement) return;
      e.preventDefault();
      o.onEnterKey(near.place);
      return;
    }
    // Running speed: [ and ] step it, 1 2 3 choose it.
    if (e.key === "[" || e.key === "]") {
      o.onRunStep({ step: e.key === "[" ? -1 : 1 });
      return;
    }
    if (e.code === "Digit1" || e.code === "Digit2" || e.code === "Digit3") {
      o.onRunStep({ level: e.code === "Digit1" ? 0 : e.code === "Digit2" ? 1 : 2 });
      return;
    }
    if (e.key === "+" || e.key === "=" || e.key === "-") {
      zoomBy(e.key === "-" ? 0.2 : -0.2);
      return;
    }
    if (!MOVE_KEYS.has(e.code)) return;
    if (e.code.startsWith("Arrow")) e.preventDefault();
    keys.add(e.code);
    if (calm) {
      // In calm mode each press (and each key repeat) is one step; nothing keeps moving after release.
      still(true);
      keys.delete(e.code);
    } else schedule();
  };
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };
  const onBlur = () => keys.clear();

  const pointers = new Map<number, { x: number; y: number }>();
  let pinch = 0;
  /** One press: a click (walk there), a drag (look around), a hold (walk toward the cursor) or a right drag (turn). */
  let press: { x: number; y: number; moved: number; mode: "pending" | "orbit" | "steer" | "turn" } | null = null;
  let holdTimer: ReturnType<typeof setTimeout> | null = null;
  let lastClick = { t: 0, x: 0, y: 0 };
  const clearHold = () => {
    if (holdTimer) clearTimeout(holdTimer);
    holdTimer = null;
  };

  function orbitBy(dx: number, dy: number) {
    if (zoom > 0.5) {
      // From far away a drag turns the planet, as on the Mapa.
      freeOrbit = true;
      const radiusPx = Math.min(o.canvas.clientWidth, o.canvas.clientHeight) * 0.42;
      const side = new T.Vector3().crossVectors(anchorAhead, anchorUp).normalize();
      rotate(anchorUp, side, dy / radiusPx);
      rotate(anchorAhead, side, dy / radiusPx);
      rotate(anchorUp, anchorAhead, -dx / radiusPx);
      tangent(anchorAhead, anchorUp);
    } else {
      rotate(cdir, p, -dx * 0.006);
      cam.pitch = Math.min(1.2, Math.max(0.02, cam.pitch + dy * 0.004));
    }
    cam.lastDrag = performance.now();
  }

  /** A click or a tap: walk there; on a figure, walk up and talk; on a building, walk to its gate and go in. */
  /** The moon, a planet, a ladder or a neighboring system under the pointer, far away (by its size on the screen). */
  function cosmicAt(x: number, y: number): CosmosPick | null {
    if (!cosmos) return null;
    const rect = o.canvas.getBoundingClientRect();
    const half = Math.tan((camera.fov * Math.PI) / 360);
    let best: CosmosPick | null = null;
    let bestD = Infinity;
    for (const pk of cosmos.picks) {
      if (zoom < pk.showFrom || (pk.id === "me" && zoom < 1.6)) continue;
      if (pk.path) {
        // Anywhere along a ladder.
        for (const q of pk.path) {
          proj.copy(q).project(camera);
          if (proj.z >= 1 || proj.z <= -1) continue;
          const d = Math.hypot(rect.left + (proj.x * 0.5 + 0.5) * rect.width - x, rect.top + (-proj.y * 0.5 + 0.5) * rect.height - y);
          if (d < 16 && d < bestD) {
            bestD = d;
            best = pk;
          }
        }
        continue;
      }
      proj.copy(pk.pos).project(camera);
      if (proj.z >= 1 || proj.z <= -1) continue;
      const sx = rect.left + (proj.x * 0.5 + 0.5) * rect.width;
      const sy = rect.top + (-proj.y * 0.5 + 0.5) * rect.height;
      const dist = Math.max(1, camera.position.distanceTo(pk.pos));
      const px = (pk.radius / (dist * half)) * (rect.height / 2);
      const d = Math.hypot(sx - x, sy - y);
      if (d < px + 12 && d - px < bestD) {
        bestD = d - px;
        best = pk;
      }
    }
    return best;
  }
  function cosmicClick(pk: CosmosPick) {
    if (pk.kind === "ladder" && cosmos) {
      // Jacob's ladder: the camera travels along it to the system in the other galaxy.
      const end = cosmos.ladderEnd(pk.id);
      if (end) {
        focusGoal.copy(end).sub(cosmos.center);
        // (at the family zoom the camera looks at the center; the focus carries it to the far system)
        zoomTarget = 3;
        nudge();
      }
      return;
    }
    if (pk.id === "me") {
      zoomTo(1);
      return;
    }
    if (pk.kind !== "group") o.onCosmos(pk);
  }
  function clickAt(x: number, y: number, run: boolean) {
    if (paused) return;
    if (zoom > 0.95 && cosmos) {
      const pk = cosmicAt(x, y);
      if (pk) {
        cosmicClick(pk);
        return;
      }
      if (zoom > 1.2) return;
    }
    const fig = figureAt(x, y);
    if (fig) {
      planWalk(npcs.find((n) => n.id === fig)!.pos.clone().normalize(), run, { kind: "figure", id: fig });
      return;
    }
    const g = groundAt(x, y);
    if (!g) return;
    const place = placeAt(g);
    if (place) {
      walkToPlace(place, run);
      return;
    }
    planWalk(g, run, null);
  }
  function walkToPlace(place: StreetPlace, run: boolean) {
    const d = doors.find((x) => x.place.id === place.id);
    if (!d) return;
    const far = d.pos.distanceTo(tmp.copy(p).multiplyScalar(R));
    if (far > 150 && !calm) {
      // Too far to walk: fly there (the zoom brings you down at the gate), then go in.
      flyTo(place);
      setTimeout(() => {
        if (!paused) o.onEnterKey(place);
      }, 1400);
      return;
    }
    planWalk(d.pos.clone().normalize(), run || far > 30, { kind: "place", place });
  }

  let hoverAt = 0;
  function hover(x: number, y: number) {
    const now = performance.now();
    if (now - hoverAt < 60) return;
    hoverAt = now;
    if (zoom > 0.95 && cosmos) {
      const pk = cosmicAt(x, y);
      o.canvas.dataset.hover = pk ? "pick" : "far";
      o.canvas.title = pk && pk.id !== "me" ? pk.title : "";
      return;
    }
    if (o.canvas.title) o.canvas.title = "";
    if (zoom > 0.6) {
      o.canvas.dataset.hover = "far";
      return;
    }
    if (figureAt(x, y)) {
      o.canvas.dataset.hover = "pick";
      return;
    }
    const g = groundAt(x, y);
    o.canvas.dataset.hover = !g ? "sky" : placeAt(g) ? "pick" : "ground";
  }

  const onPointerDown = (e: PointerEvent) => {
    try {
      o.canvas.setPointerCapture(e.pointerId);
    } catch {
      // A pointer the browser no longer tracks: the press still works without capture.
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      if (a && b) pinch = Math.hypot(a.x - b.x, a.y - b.y);
      press = null;
      clearHold();
      steerAt = null;
      return;
    }
    press = { x: e.clientX, y: e.clientY, moved: 0, mode: e.button === 2 ? "turn" : "pending" };
    clearHold();
    if (e.button === 0) {
      holdTimer = setTimeout(() => {
        // Held still on the ground: keep walking toward the cursor until the button is released.
        if (press?.mode === "pending" && zoom < 0.6 && !calm) {
          press.mode = "steer";
          route.length = 0;
          arrive = null;
          steerAt = { x: press.x, y: press.y };
          schedule();
        }
      }, 350);
    }
  };
  const onPointerMove = (e: PointerEvent) => {
    const pt = pointers.get(e.pointerId);
    if (!pt) {
      if (e.pointerType === "mouse") hover(e.clientX, e.clientY);
      return;
    }
    const dx = e.clientX - pt.x;
    const dy = e.clientY - pt.y;
    pt.x = e.clientX;
    pt.y = e.clientY;
    if (pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      if (a && b) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch > 0 && d > 0) {
          zoomed = true;
          zoomBy(-Math.log(d / pinch) * 0.6);
        }
        pinch = d;
      }
      return;
    }
    if (!press) return;
    press.moved += Math.abs(dx) + Math.abs(dy);
    if (press.mode === "pending" && press.moved > 6) {
      press.mode = "orbit";
      clearHold();
    }
    if (press.mode === "orbit") orbitBy(dx, dy);
    else if (press.mode === "steer") steerAt = { x: e.clientX, y: e.clientY };
    else if (press.mode === "turn") {
      // Right drag: turn the walker, the camera right behind it.
      rotate(h, p, -dx * 0.006);
      cdir.copy(h);
      cam.pitch = Math.min(1.2, Math.max(0.02, cam.pitch + dy * 0.004));
      walker.root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(p, h), p, h));
    }
    o.canvas.dataset.hover = press.mode === "orbit" || press.mode === "turn" ? "drag" : o.canvas.dataset.hover;
    nudge();
  };
  const onPointerUp = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = 0;
    clearHold();
    if (press?.mode === "pending" && e.button === 0) {
      const now = performance.now();
      const double = now - lastClick.t < 320 && Math.hypot(e.clientX - lastClick.x, e.clientY - lastClick.y) < 12;
      lastClick = { t: now, x: e.clientX, y: e.clientY };
      clickAt(e.clientX, e.clientY, double);
    }
    if (press?.mode === "steer") steerAt = null;
    if (press?.mode === "orbit" || press?.mode === "turn") o.canvas.dataset.hover = "ground";
    press = null;
  };
  const onContextMenu = (e: Event) => e.preventDefault();
  let lastRunWheel = 0;
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    zoomed = true;
    const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
    const dx = e.deltaX * k;
    const dy = e.deltaY * k;
    if (e.shiftKey) {
      // Shift + wheel: the running speed (some systems turn it into a sideways scroll).
      const d = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
      const now = performance.now();
      if (Math.abs(d) > 2 && now - lastRunWheel > 250) {
        lastRunWheel = now;
        o.onRunStep({ step: d > 0 ? -1 : 1 });
      }
      return;
    }
    if (e.ctrlKey) {
      // Trackpad pinch (the browser sends it as a wheel with Ctrl): smooth zoom.
      zoomBy(dy * 0.01);
    } else if (Math.abs(dx) > Math.abs(dy)) {
      // Two fingers sideways: look around (or turn the planet from far away).
      orbitBy(-dx * 0.6, 0);
      nudge();
    } else {
      zoomBy(Math.max(-0.15, Math.min(0.15, dy * 0.0012)));
    }
  };
  const onVisibility = () => {
    visible = document.visibilityState === "visible";
    if (visible) nudge();
    else stop();
  };
  const ro = new ResizeObserver(() => {
    resize();
    if (calm || !raf) still(false);
  });
  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    o.onLost();
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", onBlur);
  o.canvas.addEventListener("pointerdown", onPointerDown);
  o.canvas.addEventListener("pointermove", onPointerMove);
  o.canvas.addEventListener("pointerup", onPointerUp);
  o.canvas.addEventListener("pointercancel", onPointerUp);
  o.canvas.addEventListener("wheel", onWheel, { passive: false });
  o.canvas.addEventListener("contextmenu", onContextMenu);
  o.canvas.addEventListener("webglcontextlost", onLost);
  document.addEventListener("visibilitychange", onVisibility);

  resize();
  ro.observe(o.canvas);
  stepPlayer(0, true);
  stepNpcs(0);
  // Compile the shaders without blocking the page (the help button never waits, I10), then draw.
  placeCamera(0, true);
  await renderer.compileAsync(scene, camera).catch(() => undefined);
  still(false);
  nudge();

  function flyTo(place: StreetPlace) {
    const d = doors.find((x) => x.place.id === place.id);
    if (!d) return;
    route.length = 0;
    arrive = null;
    p.copy(d.pos).normalize();
    const back = d.inward.clone().negate();
    p.applyQuaternion(new T.Quaternion().setFromAxisAngle(new T.Vector3().crossVectors(p, back).normalize(), 0.6 / R));
    h.copy(tangent(d.inward.clone(), p));
    cdir.copy(h);
    cam.pitch = 0.22;
    zoomTo(0);
    stepPlayer(0, true);
    nudge();
  }
  function goToFigureNow(id: string) {
    const n = npcs.find((x) => x.id === id);
    if (!n) return;
    route.length = 0;
    arrive = null;
    const up = n.pos.clone().normalize();
    const fwd = n.face.lengthSq() > 0.5 ? n.face.clone() : tangent(new T.Vector3(1, 0, 0), up);
    const spot = up.clone().applyQuaternion(new T.Quaternion().setFromAxisAngle(new T.Vector3().crossVectors(up, fwd).normalize(), 2.2 / R));
    const q = toV3(spot);
    if (walkable(q)) p.copy(spot);
    else p.copy(up);
    h.copy(tangent(n.pos.clone().sub(p.clone().multiplyScalar(R)), p));
    if (!Number.isFinite(h.x)) h.copy(tangent(fwd.clone().negate(), p));
    cdir.copy(h);
    cam.pitch = 0.22;
    zoomTo(0);
    stepPlayer(0, true);
    nudge();
  }

  let calmRepeat: ReturnType<typeof setInterval> | null = null;
  const stopRepeat = () => {
    if (calmRepeat) clearInterval(calmRepeat);
    calmRepeat = null;
  };

  return {
    setView(next) {
      zoomTo(next === "high" ? 1 : 0);
    },
    zoomStep(delta) {
      zoomBy(delta);
    },
    setCosmos(next) {
      cosmos?.dispose();
      cosmos = next ? createCosmosScene(next, low) : null;
      if (cosmos) scene.add(cosmos.group);
      nudge();
    },
    setSky(t) {
      look = skyLook(t);
      applySky();
      nudge();
    },
    setCalm(next) {
      calm = next;
      if (calm) {
        stop();
        still(false);
      } else {
        stopRepeat();
        schedule();
      }
    },
    setPaused(next) {
      paused = next;
      keys.clear();
      if (paused) {
        stop();
        stopRepeat();
      } else nudge();
    },
    setStick(x, y) {
      stick.x = x;
      stick.y = y;
      const active = Math.hypot(x, y) > 0.08;
      if (!calm) {
        schedule();
        return;
      }
      if (active && !calmRepeat) {
        still(true);
        calmRepeat = setInterval(() => still(true), 220);
      } else if (!active) stopRepeat();
    },
    goTo(place) {
      flyTo(place);
    },
    goToFigure(id) {
      goToFigureNow(id);
    },
    holdFigure(id) {
      heldFigure = id;
    },
    setGuests(list) {
      const seen = new Set<string>();
      for (const g of list) {
        seen.add(g.id);
        const target = fromV3(g.at).normalize().multiplyScalar(R);
        let m = guestMeshes.get(g.id);
        if (!m) {
          const person = createWalker(guestLook(g.color));
          scene.add(person.root);
          m = { person, pos: target.clone(), target: target.clone(), face: new T.Vector3(), speed: 0 };
          guestMeshes.set(g.id, m);
        }
        m.target.copy(target);
      }
      for (const [id, m] of guestMeshes) {
        if (seen.has(id)) continue;
        scene.remove(m.person.root);
        m.person.root.traverse((obj) => {
          const mesh = obj as T.Mesh;
          mesh.geometry?.dispose();
          const mats = mesh.material ? (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) : [];
          mats.forEach((mat) => mat.dispose());
        });
        guestMeshes.delete(id);
      }
      nudge();
    },
    placeAt(point) {
      p.copy(fromV3(snapToStreet(point)));
      tangent(h, p);
      if (!Number.isFinite(h.x) || h.lengthSq() < 0.5) h.copy(tangent(new T.Vector3(1, 0, 0), p));
      cdir.copy(h);
      stepPlayer(0, true);
      nudge();
    },
    setKey(code, down) {
      if (down) keys.add(code);
      else keys.delete(code);
      if (calm && down) {
        still(true);
        keys.delete(code);
      } else schedule();
    },
    snapshot() {
      const unit = (v: T.Vector3): RV3 => {
        const n = v.clone().normalize();
        return [n.x, n.y, n.z];
      };
      const places: { id: string; at: RV3 }[] = [];
      for (const place of o.places) {
        const a = world.anchors.get(place.id);
        if (a) places.push({ id: place.id, at: unit(a) });
      }
      return {
        at: toV3(p),
        heading: toV3(h),
        zoom,
        places,
        figures: npcs.map((n) => ({ id: n.id, at: unit(n.pos) })),
        guests: [...guestMeshes].map(([id, g]) => ({ id, at: unit(g.pos) })),
        route: route.map((q) => toV3(q)),
      };
    },
    setRunSpeed(mps) {
      runSpeed = mps;
    },
    walkTo(place) {
      walkToPlace(place, false);
    },
    setInsets(top, bottom) {
      insetsSet = true;
      insetTop = top;
      insetBottom = bottom;
      nudge();
      if (calm || !raf) still(false);
    },
    pose() {
      return { point: toV3(p), heading: toV3(h), zoom: zoomTarget };
    },
    dispose() {
      stop();
      cosmos?.dispose();
      cosmos = null;
      stopRepeat();
      ro.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      o.canvas.removeEventListener("pointerdown", onPointerDown);
      o.canvas.removeEventListener("pointermove", onPointerMove);
      o.canvas.removeEventListener("pointerup", onPointerUp);
      o.canvas.removeEventListener("pointercancel", onPointerUp);
      o.canvas.removeEventListener("wheel", onWheel);
      o.canvas.removeEventListener("contextmenu", onContextMenu);
      clearHold();
      o.canvas.removeEventListener("webglcontextlost", onLost);
      document.removeEventListener("visibilitychange", onVisibility);
      // The street itself stays cached for the next visit; only the rest of the scene is freed now.
      scene.remove(world.group);
      if (cache?.world === world) cache.timer = setTimeout(freeCache, 180_000);
      else freeCache();
      const textures = new Set<T.Texture>();
      scene.traverse((obj) => {
        const m = obj as T.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
        for (const mat of mats) {
          for (const value of Object.values(mat)) if (value instanceof T.Texture) textures.add(value);
          mat.dispose();
        }
        if (obj instanceof T.InstancedMesh) obj.dispose();
        if (obj instanceof T.DirectionalLight || obj instanceof T.PointLight) obj.shadow.dispose();
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
