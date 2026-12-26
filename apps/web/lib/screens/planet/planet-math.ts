/**
 * Geometry of the planet layer (RF-65, RN-164, RN-170; Revisão 3.2.1, faixa P1). Pure functions, no DOM: a unit
 * sphere seen from the front; the traveler stands still at P0 and the world turns under the feet. Rotation and
 * position live only in the screen's memory (RF-65 CA8): nothing here is stored.
 */
export type Vec3 = readonly [number, number, number];
export type Mat3 = readonly number[];

export const IDENTITY: Mat3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const RAD = Math.PI / 180;

/** Where the traveler stands: 55° up from the front, so the curved horizon shows ahead. */
export const P0: Vec3 = [0, Math.sin(55 * RAD), Math.cos(55 * RAD)];
/** Axis that moves P0 sideways (left and right on the screen). */
const SIDE: Vec3 = [0, P0[2], -P0[1]];
const FORWARD: Vec3 = [1, 0, 0];

/** One step. The planet grew on 12/12/2026 (bigger houses), so a step is shorter in degrees. */
export const STEP = 4.5 * RAD;

export function fromLatLon(lat: number, lon: number): Vec3 {
  return [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
}

export function mul(a: Mat3, b: Mat3): Mat3 {
  const c: number[] = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) c.push(a[r * 3]! * b[k]! + a[r * 3 + 1]! * b[3 + k]! + a[r * 3 + 2]! * b[6 + k]!);
  return c;
}

export function rotation(axis: Vec3, angle: number): Mat3 {
  const [x, y, z] = axis;
  const c = Math.cos(angle), s = Math.sin(angle), t = 1 - c;
  return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c];
}

export function apply(m: Mat3, p: Vec3): Vec3 {
  return [m[0]! * p[0] + m[1]! * p[1] + m[2]! * p[2], m[3]! * p[0] + m[4]! * p[1] + m[5]! * p[2], m[6]! * p[0] + m[7]! * p[1] + m[8]! * p[2]];
}

const transpose = (m: Mat3): Mat3 => [m[0]!, m[3]!, m[6]!, m[1]!, m[4]!, m[7]!, m[2]!, m[5]!, m[8]!];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Where on the world the traveler stands now: the world point under P0 (Muitos Mundos sends it to the service). */
export function travelerPoint(m: Mat3): Vec3 {
  return apply(transpose(m), P0);
}

/** One step: forward (+1), back (-1), right (+1) or left (-1). Turns the world, never the traveler. */
export function walk(m: Mat3, forward: number, side: number, angle = STEP): Mat3 {
  let next = m;
  if (forward) next = mul(rotation(FORWARD, forward * angle), next);
  if (side) next = mul(rotation(SIDE, -side * angle), next);
  return next;
}

/** Turn that brings world point `p` under the traveler; `t` from 0 to 1 for the walk there (RF-65 CA1, tap a marker). */
export function towards(m: Mat3, p: Vec3, t: number): Mat3 {
  const q = apply(m, p);
  const axis = cross(q, P0);
  const len = Math.hypot(...axis);
  if (len < 1e-6) return m;
  const angle = Math.acos(Math.max(-1, Math.min(1, dot(q, P0))));
  return mul(rotation([axis[0] / len, axis[1] / len, axis[2] / len], angle * t), m);
}

/** Angle in degrees between the traveler and a world point. */
export function distanceDeg(m: Mat3, p: Vec3): number {
  const here = apply(transpose(m), P0);
  return Math.acos(Math.max(-1, Math.min(1, dot(here, p)))) / RAD;
}

/** Screen right and screen "ahead" (toward the horizon) on the ground where the traveler stands. */
const EAST: Vec3 = [1, 0, 0];
const AHEAD: Vec3 = [0, P0[2], -P0[1]];

/** Which way a world point lies from the traveler, as seen on the screen. */
export function bearing(m: Mat3, p: Vec3): "away" | "toward" | "left" | "right" {
  const q = apply(m, p);
  const x = dot(q, EAST), y = dot(q, AHEAD);
  return Math.abs(x) > Math.abs(y) ? (x > 0 ? "right" : "left") : y > 0 ? "away" : "toward";
}

/**
 * The small map (12/12/2026), like a racing game's: the whole planet flattened around the traveler (azimuthal
 * equidistant, zoomed), "ahead" always up. Returns a point in the unit disk and `d`, the angle over 180°.
 */
export function minimapPoint(m: Mat3, p: Vec3): { x: number; y: number; d: number } {
  const q = apply(m, p);
  const x = dot(q, EAST), y = dot(q, AHEAD);
  const h = Math.hypot(x, y);
  const d = Math.atan2(h, dot(q, P0)) / Math.PI;
  const r = Math.min(MINI_RIM, d / MINI_RANGE);
  return h < 1e-9 ? { x: 0, y: 0, d } : { x: (x / h) * r, y: (-y / h) * r, d };
}

/** The small map shows up to 81° around the traveler; anything farther waits on the rim, pointing the way. */
export const MINI_RANGE = 0.45;
const MINI_RIM = 0.94;

/** The streets on the small map, in the unit disk. Lines break near the rim, where the flattening tears. */
export function minimapPath(m: Mat3, lines: readonly Vec3[][]): string {
  let d = "";
  for (const line of lines) {
    let last: { x: number; y: number } | null = null;
    for (const p of line) {
      const q = minimapPoint(m, p);
      if (q.d >= MINI_RANGE * MINI_RIM) {
        last = null;
        continue;
      }
      const joined = last !== null && Math.hypot(q.x - last.x, q.y - last.y) < 0.25;
      d += `${joined ? " L" : " M"}${q.x.toFixed(3)} ${q.y.toFixed(3)}`;
      last = q;
    }
  }
  return d || "M0 0";
}

export interface Projected {
  readonly visible: boolean;
  readonly x: number;
  readonly y: number;
  /** Radial tilt in degrees, so things stand on the surface. */
  readonly tilt: number;
  readonly scale: number;
  readonly depth: number;
}

/** Projects a world point for a sphere of radius `r` centered at (cx, cy) on the screen. */
export function project(m: Mat3, p: Vec3, cx: number, cy: number, r: number): Projected {
  const q = apply(m, p);
  return {
    visible: q[2] > -0.02,
    x: cx + r * q[0],
    y: cy - r * q[1],
    tilt: Math.atan2(q[0], q[1]) / RAD,
    scale: 0.5 + 0.55 * Math.max(0, q[2]),
    depth: q[2],
  };
}

/** Streets (RN-170): rings that never cross two Region markers. Deterministic, the same for everybody. */
export function streetLines(): Vec3[][] {
  const ring = (lat: number) => Array.from({ length: 97 }, (_, i) => fromLatLon(lat, (i * 360) / 96));
  const meridian = (lon: number) => Array.from({ length: 97 }, (_, i) => fromLatLon(-90 + (i * 360) / 96, lon));
  return [ring(40), ring(70), ring(-8), meridian(0), meridian(90)];
}

export function streetPath(m: Mat3, lines: readonly Vec3[][], cx: number, cy: number, r: number): string {
  let d = "";
  for (const line of lines) {
    let pen = false;
    for (const p of line) {
      const q = apply(m, p);
      if (q[2] > 0) {
        d += `${pen ? " L" : " M"}${(cx + r * q[0]).toFixed(1)} ${(cy - r * q[1]).toFixed(1)}`;
        pen = true;
      } else pen = false;
    }
  }
  return d || "M0 0";
}

export type SceneryKind = "house-a" | "house-b" | "shop" | "tree" | "lamp";
export interface Scenery {
  readonly id: string;
  readonly kind: SceneryKind;
  readonly pos: Vec3;
  readonly tone: number;
}

/**
 * Scenery along the streets (RN-170): deterministic from the art version, not tappable, no label, no door to enter,
 * no number, no sign; kept away from markers and figures.
 */
export function scenery(busy: readonly Vec3[]): Scenery[] {
  const free = (p: Vec3) => busy.every((q) => dot(p, q) < Math.cos(8 * RAD));
  const offMeridian = (lon: number) => [0, 90, 180, 270, 360].every((m) => Math.abs((((lon % 360) + 360) % 360) - m) > 7);
  const out: Scenery[] = [];
  const kinds: SceneryKind[] = ["house-a", "house-b", "shop"];
  let k = 0;
  for (const [ring, up, down] of [[0, 47, 33], [1, -1, -15], [2, 76, 62]] as const) {
    for (let lon = 0; lon < 360; lon += 14) {
      for (const [lat, l] of [[up, lon + (ring ? 7 : 0)], [down, lon + (ring ? 0 : 7)]] as const) {
        const p = fromLatLon(lat, l);
        if (offMeridian(l) && free(p)) out.push({ id: `s${k}`, kind: kinds[k % 3]!, pos: p, tone: k % 4 }), k++;
      }
      const lamp = fromLatLon((ring === 1 ? -8 : ring === 2 ? 70 : 40) + 3.6, lon + 6);
      if (lon % 42 === 0 && free(lamp)) out.push({ id: `l${k++}`, kind: "lamp", pos: lamp, tone: 0 });
    }
  }
  const n = 46, g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = g * i;
    const p: Vec3 = [Math.cos(th) * r, y, Math.sin(th) * r];
    if (free(p)) out.push({ id: `t${i}`, kind: "tree", pos: p, tone: i % 3 });
  }
  return out;
}
