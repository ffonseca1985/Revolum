import { fromLatLon, type Vec3 } from "../planet/planet-math";
import { HOME_POINT, regionLatLon } from "../planet/zoom-link";

/**
 * A rua redonda (fundador, 24/12/2026: "se o mapa é um mundo redondo a rua vai ser redonda ... a rua seria um zoom
 * in"). The street is a small planet with the SAME layout as the planet of the Mapa: the same unit sphere, Casa where
 * home is, each Região at its longitude, and streets on the map's own lines (the rings at 40°, 70° and −8° and the
 * meridians 0° and 90°). Pure data, no drawing; units are meters on a sphere of radius R. Nothing is stored.
 */

export const R = 240;

export const STREET = {
  roadHalf: 3.6,
  walkOut: 6.4,
  sidewalkTop: 0.15,
  lotWidth: 18,
  lotDepth: 24,
  dirtHalf: 4.4,
  fenceZ: 5.2,
  gateHalf: 1.9,
  /** Round square where the meridians meet, at the north pole. */
  plazaLat: 86.4,
} as const;

const RAD = Math.PI / 180;
const S = STREET;

export type V3 = [number, number, number];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: Vec3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const add = (a: Vec3, b: Vec3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const latOf = (p: Vec3) => Math.asin(Math.max(-1, Math.min(1, p[1]))) / RAD;
export const lonOf = (p: Vec3) => Math.atan2(p[0], p[2]) / RAD;

/** A road on one of the map's lines. Rings run east (+t); meridians run north on their front half. */
export interface Road {
  readonly id: string;
  readonly kind: "ring" | "meridian";
  /** Latitude of a ring. */
  readonly lat: number;
  /** Plane normal of a meridian great circle (it includes the opposite meridian). */
  readonly normal: V3;
}

export const ROADS: readonly Road[] = [
  { id: "r40", kind: "ring", lat: 40, normal: [0, 1, 0] },
  { id: "r70", kind: "ring", lat: 70, normal: [0, 1, 0] },
  { id: "r-8", kind: "ring", lat: -8, normal: [0, 1, 0] },
  { id: "m0", kind: "meridian", lat: 0, normal: [1, 0, 0] },
  { id: "m90", kind: "meridian", lat: 0, normal: [0, 0, 1] },
];
const ring40 = ROADS[0]!;
const ring70 = ROADS[1]!;
const ringS = ROADS[2]!;
const mer0 = ROADS[3]!;

/** Paved with sidewalks (the village), or a dirt road among the pastures (the −8° ring and south of it). */
export function paved(road: Road, p: Vec3): boolean {
  if (road === ringS) return false;
  if (road.kind === "meridian") return latOf(p) > -8 + 1.2 && latOf(p) < S.plazaLat;
  return true;
}

/** Signed distance in meters from the road's center line: + is south of a ring, + is along a meridian's normal. */
export function across(road: Road, p: Vec3): number {
  if (road.kind === "ring") return (road.lat - latOf(p)) * RAD * R;
  return Math.asin(Math.max(-1, Math.min(1, dot(p, road.normal)))) * R;
}

/** Point on the center line at parameter t (degrees): longitude on a ring; on a meridian 0 at the equator, 90 at the pole. */
export function roadPoint(road: Road, t: number): V3 {
  if (road.kind === "ring") return fromLatLon(road.lat, t) as V3;
  const front = road === mer0 ? fromLatLon(0, 0) : fromLatLon(0, 90);
  const c = Math.cos(t * RAD);
  return norm(add([front[0] * c, front[1] * c, front[2] * c], [0, 1, 0], Math.sin(t * RAD)));
}

/** Local frame at a surface point of a road: along (+t), up, side (+ across), with along = up × side. */
export function roadFrame(road: Road, p: Vec3): { along: V3; up: V3; side: V3 } {
  const up = norm(p);
  if (road.kind === "ring") {
    const east = norm(cross([0, 1, 0], up));
    const north = cross(up, east);
    return { along: east, up, side: [-north[0], -north[1], -north[2]] };
  }
  const side = norm(add(road.normal, up, -dot(road.normal, up)));
  return { along: cross(up, side), up, side };
}

/** Moves a surface point by meters along a tangent direction (a great-circle step). */
export function offset(p: Vec3, dir: Vec3, meters: number): V3 {
  const a = meters / R;
  return norm(add([p[0] * Math.cos(a), p[1] * Math.cos(a), p[2] * Math.cos(a)], dir, Math.sin(a)));
}

export interface StreetRegion {
  readonly path: string;
  readonly title: string;
  readonly color: string;
}

export type PlaceKind = "home" | "region";

export interface StreetPlace {
  readonly id: string;
  readonly kind: PlaceKind;
  readonly path: string | null;
  readonly title: string;
  readonly color: string;
  readonly road: Road;
  /** Parameter on the road (degrees). */
  readonly t: number;
  readonly side: -1 | 1;
}

export interface StreetLot {
  readonly id: string;
  readonly road: Road;
  readonly t: number;
  readonly side: -1 | 1;
  readonly width: number;
  readonly place: StreetPlace | null;
  readonly seed: number;
  /** No neighbor lot on the right: close the row with a side wall. */
  readonly last: boolean;
}

/** Center of a lot on the ground, behind the sidewalk. */
export function lotCenter(road: Road, t: number, side: -1 | 1): V3 {
  const c = roadPoint(road, t);
  return offset(c, roadFrame(road, c).side, side * (S.walkOut + S.lotDepth / 2));
}

const arcMeters = (a: Vec3, b: Vec3) => Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) * R;

/** Lots along each road in a fixed order (the same street for everybody, I3), leaving room at crossings and for places. */
function lotsFor(places: readonly StreetPlace[]): StreetLot[] {
  const out: StreetLot[] = [];
  let seed = 1;
  const centers = places.map((pl) => lotCenter(pl.road, pl.t, pl.side));
  const busy = (p: Vec3, road: Road) =>
    latOf(p) > 79 ||
    ROADS.some((other) => other !== road && Math.abs(across(other, p)) < S.lotDepth / 2 + 8) ||
    centers.some((c) => arcMeters(c, p) < 20);
  const run = (road: Road, side: -1 | 1, t0: number, t1: number, width: number, circleLen: number) => {
    const step = (width / circleLen) * 360;
    const row: StreetLot[] = [];
    const close = () => {
      const last = row[row.length - 1];
      if (last) row[row.length - 1] = { ...last, last: true };
    };
    for (let t = t0 + step / 2; t < t1; t += step) {
      const c = lotCenter(road, t, side);
      if (busy(c, road)) {
        close();
        continue;
      }
      row.push({ id: `${road.id}:${side}:${t.toFixed(2)}`, road, t, side, width, place: null, seed: seed++ * 7919, last: false });
    }
    close();
    out.push(...row);
  };
  const ringLen = (lat: number) => 2 * Math.PI * R * Math.cos(lat * RAD);
  for (const side of [-1, 1] as const) {
    run(ring40, side, 0, 360, S.lotWidth, ringLen(40));
    run(ring70, side, 0, 360, 14, ringLen(70));
    for (const road of ROADS.filter((r) => r.kind === "meridian")) {
      run(road, side, -3, 82, S.lotWidth, 2 * Math.PI * R);
      run(road, side, 98, 183, S.lotWidth, 2 * Math.PI * R);
    }
  }
  // The −8° ring has houses on its north side only; the south side is the pasture.
  run(ringS, -1, 0, 360, S.lotWidth, ringLen(-8));
  places.forEach((pl, i) => out.push({ id: `place:${pl.id}`, road: pl.road, t: pl.t, side: pl.side, width: 20, place: pl, seed: (i + 1) * 104729, last: true }));
  return out;
}

/** Keeps each Região at its map longitude, moved off a crossing if it falls on one. */
function clearOfCrossings(lon: number): number {
  for (const m of [0, 90, 180, 270, 360]) if (Math.abs(lon - m) < 6) return m + (lon >= m ? 6 : -6);
  return lon;
}

export function streetLayout(regions: readonly StreetRegion[], garden: boolean): { places: StreetPlace[]; lots: StreetLot[] } {
  const places: StreetPlace[] = [
    { id: "casa", kind: "home", path: null, title: garden ? "Casa · Árvore e Jardim" : "Casa · Árvore", color: "#1f5f3f", road: mer0, t: 63, side: 1 },
  ];
  regions.forEach((region, i) => {
    const [lat, lon] = regionLatLon(i, regions.length);
    places.push({
      id: `regiao-${region.path}`,
      kind: "region",
      path: region.path,
      title: region.title,
      color: region.color,
      road: ring40,
      t: clearOfCrossings(((lon % 360) + 360) % 360),
      side: lat > 40 ? -1 : 1,
    });
  });
  return { places, lots: lotsFor(places) };
}

/** The point on the sidewalk in front of a place's gate, the direction into the place, and the street direction. */
export function doorPoint(place: StreetPlace): { point: V3; inward: V3; along: V3 } {
  const c = roadPoint(place.road, place.t);
  const point = offset(c, roadFrame(place.road, c).side, place.side * (S.walkOut - 1.1));
  const g = roadFrame(place.road, point);
  return { point, inward: [g.side[0] * place.side, g.side[1] * place.side, g.side[2] * place.side], along: g.along };
}

/** Where the walker starts without a pose from the Mapa: on the sidewalk in front of Casa, looking north. */
export function startPose(): { point: V3; heading: V3 } {
  const c = roadPoint(mer0, 62.2);
  const point = offset(c, roadFrame(mer0, c).side, S.walkOut - 1.6);
  return { point, heading: roadFrame(mer0, point).along };
}

export { HOME_POINT };

/** Pasture gates on the south side of the −8° ring, between the meridians. */
export const GATE_LONS = [22, 112, 202, 292];
export const lonGap = (a: number, b: number) => Math.abs(((((a - b) % 360) + 540) % 360) - 180);
export const FENCE_LAT = -8 - S.fenceZ / R / RAD;

/** True when a body of radius r at the unit point p stands on walkable ground. */
export function walkable(p: Vec3, r = 0.3): boolean {
  const lat = latOf(p);
  if (lat > S.plazaLat - 0.4) return true;
  for (const road of ROADS) {
    const a = across(road, p);
    if (road === ringS) {
      if (a > -(S.walkOut - r) && a < S.dirtHalf - r) return true;
    } else if (!paved(road, p)) {
      if (Math.abs(a) < S.dirtHalf - r) return true;
    } else if (Math.abs(a) < S.walkOut - r) return true;
  }
  if (lat < FENCE_LAT - (0.5 + r) / R / RAD) return true;
  const a = across(ringS, p);
  if (a > S.dirtHalf - 1 && a < S.fenceZ + 1.6) {
    const metersPerDeg = R * RAD * Math.cos(8 * RAD);
    if (GATE_LONS.some((g) => lonGap(lonOf(p), g) * metersPerDeg < S.gateHalf - r)) return true;
  }
  return false;
}

/** The nearest walkable point, for a pose that comes from the Mapa (where the traveler may stand anywhere). */
export function snapToStreet(p: Vec3): V3 {
  const q = norm(p);
  if (walkable(q)) return q;
  let best: V3 = q;
  let bestD = Infinity;
  for (const road of ROADS) {
    const a = across(road, q);
    const f = roadFrame(road, q);
    const target = Math.sign(a || 1) * Math.min(Math.abs(a), paved(road, q) ? S.walkOut - 1.5 : S.dirtHalf - 1);
    const cand = offset(q, f.side, target - a);
    const d = Math.abs(target - a);
    if (d < bestD && walkable(cand)) {
      bestD = d;
      best = cand;
    }
  }
  return best;
}

/** Height of the ground: asphalt a little over the soil, sidewalks a curb above it. */
export function groundHeight(p: Vec3): number {
  if (latOf(p) > S.plazaLat) return 0.04;
  let sidewalk = false;
  for (const road of ROADS) {
    if (!paved(road, p)) continue;
    const a = Math.abs(across(road, p));
    if (a < S.roadHalf) return 0.02;
    if (a < S.walkOut + 0.2) sidewalk = true;
  }
  return sidewalk ? S.sidewalkTop : 0;
}

// --- Walking somewhere by itself (click to walk, 24/12/2026) ---------------------------------------------------

/** Parameter (degrees) of a point on a road: longitude on a ring, the angle along a meridian's circle. */
export function roadParam(road: Road, p: Vec3): number {
  if (road.kind === "ring") return ((lonOf(p) % 360) + 360) % 360;
  const front = road === mer0 ? fromLatLon(0, 0) : fromLatLon(0, 90);
  return Math.atan2(p[1], dot(p, front)) / RAD;
}

/** The road the point stands on or beside (the nearest center line). */
export function nearestRoad(p: Vec3): Road {
  let best = ROADS[0]!;
  let bestA = Infinity;
  for (const road of ROADS) {
    const a = Math.abs(across(road, p));
    if (a < bestA) {
      bestA = a;
      best = road;
    }
  }
  return best;
}

const circle = (road: Road) => (road.kind === "ring" ? 2 * Math.PI * R * Math.cos(road.lat * RAD) : 2 * Math.PI * R);
const wrap = (t: number) => ((t % 360) + 360) % 360;

interface GNode {
  readonly id: string;
  readonly at: Partial<Record<string, number>>;
}

/** Crossings of the street lines (and the pole, where the meridians meet): the street network of the planet. */
function crossings(): GNode[] {
  const nodes: GNode[] = [{ id: "pole", at: { m0: 90, m90: 90 } }];
  for (const ring of ROADS.filter((r) => r.kind === "ring")) {
    for (const lon of [0, 90, 180, 270]) {
      const mer = lon % 180 === 0 ? "m0" : "m90";
      const t = lon < 180 ? ring.lat : 180 - ring.lat;
      nodes.push({ id: `${ring.id}@${lon}`, at: { [ring.id]: lon, [mer]: t } });
    }
  }
  return nodes;
}
const NODES = crossings();

/**
 * A walk from a to b along the streets: straight to the nearest street, along the streets through their crossings
 * (shortest way), then straight to b. Points every few meters, on the center line; simple and the same every time.
 */
export function routeBetween(a: Vec3, b: Vec3): V3[] {
  const ra = nearestRoad(a);
  const rb = nearestRoad(b);
  const ta = roadParam(ra, a);
  const tb = roadParam(rb, b);
  // Graph: crossings plus the two ends, linked to their neighbors along each road.
  const nodes: GNode[] = [...NODES, { id: "A", at: { [ra.id]: ta } }, { id: "B", at: { [rb.id]: tb } }];
  const edges = new Map<string, { to: string; road: Road; from: number; delta: number; cost: number }[]>();
  const link = (x: string, y: string, road: Road, from: number, delta: number) => {
    const cost = (Math.abs(delta) / 360) * circle(road);
    const list = edges.get(x) ?? [];
    list.push({ to: y, road, from, delta, cost });
    edges.set(x, list);
  };
  for (const road of ROADS) {
    const on = nodes.filter((n) => n.at[road.id] !== undefined).map((n) => ({ id: n.id, t: wrap(n.at[road.id]!) })).sort((u, v) => u.t - v.t);
    for (let i = 0; i < on.length; i++) {
      const u = on[i]!;
      const v = on[(i + 1) % on.length]!;
      if (u.id === v.id) continue;
      const d = wrap(v.t - u.t) || 360;
      link(u.id, v.id, road, u.t, d);
      link(v.id, u.id, road, v.t, -d);
    }
  }
  // Dijkstra over a dozen nodes.
  const dist = new Map<string, number>([["A", 0]]);
  const prev = new Map<string, { from: string; road: Road; t: number; delta: number }>();
  const todo = new Set(nodes.map((n) => n.id));
  while (todo.size) {
    let cur = "";
    let curD = Infinity;
    for (const id of todo) {
      const d = dist.get(id) ?? Infinity;
      if (d < curD) {
        curD = d;
        cur = id;
      }
    }
    if (!cur || cur === "B") break;
    todo.delete(cur);
    for (const e of edges.get(cur) ?? []) {
      const nd = curD + e.cost;
      if (nd < (dist.get(e.to) ?? Infinity)) {
        dist.set(e.to, nd);
        prev.set(e.to, { from: cur, road: e.road, t: e.from, delta: e.delta });
      }
    }
  }
  const legs: { road: Road; t: number; delta: number }[] = [];
  for (let at = "B"; prev.has(at); ) {
    const p = prev.get(at)!;
    legs.unshift({ road: p.road, t: p.t, delta: p.delta });
    at = p.from;
  }
  if (legs.length === 0 && ra !== rb) return [norm(b)];
  const points: V3[] = [];
  for (const leg of legs) {
    const meters = (Math.abs(leg.delta) / 360) * circle(leg.road);
    const n = Math.max(1, Math.ceil(meters / 4));
    for (let k = 1; k <= n; k++) points.push(roadPoint(leg.road, leg.t + (leg.delta * k) / n));
  }
  points.push(norm(b));
  return points;
}
