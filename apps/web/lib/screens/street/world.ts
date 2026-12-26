import * as T from "./gl";
import { Batch, blob, place, tint } from "./geo";
import { across, FENCE_LAT, GATE_LONS, latOf, lonGap, lonOf, offset, paved, R, roadFrame, roadPoint, ROADS, STREET, type Road, type StreetLot, type StreetPlace, type V3 } from "./places";
import { asphaltTexture, concreteTexture, dirtTexture, glowTexture, grassTexture, plasterTexture, roofTexture, seeded, signTexture, woodTexture } from "./textures";

/**
 * The round neighborhood: a small planet laid out like the planet of the Mapa (places.ts). Asphalt with lane markings,
 * curbs and sidewalks follow the map's streets on the sphere; low houses stand behind their front walls (muros) along
 * them; utility poles with street lights and wires, trees, parked cars and a public phone line the sidewalks; south of
 * the −8° ring, dirt roads cross pastures with barbed-wire fences, termite mounds and Nelore cattle. Each lot is built
 * flat in its own frame and set on the sphere; repeated things are instanced and static parts are merged by material.
 */

/** A round obstacle on the walkable ground, in world space (center on the surface). */
export interface Obstacle {
  readonly p: T.Vector3;
  readonly r: number;
  /** Height in meters (the camera keeps out of tall things like poles and the public phone). */
  readonly h?: number;
}

/** A box the camera must not enter, in its own lot frame. */
export interface Solid {
  readonly center: T.Vector3;
  readonly inverse: T.Matrix4;
  readonly box: T.Box3;
}

export interface World {
  readonly group: T.Group;
  readonly obstacles: Obstacle[];
  readonly solids: Solid[];
  /** Lamp heads, for the two real lights that follow the walker at night. */
  readonly lamps: T.Vector3[];
  /** Center of each place's building on the ground, by place id (labels, camera). */
  readonly anchors: Map<string, T.Vector3>;
  setNight(night: number): void;
  update(time: number, dt: number, still: boolean): void;
}

const S = STREET;
const UNIT = new T.BoxGeometry(1, 1, 1);
const WALLS = ["#f1e0bd", "#e8cba3", "#d6e4cf", "#f0c6b0", "#cddfe9", "#f5eddd", "#e5d4ec", "#f1d68f", "#c6dac8", "#eccdc2", "#f3e6cf", "#d9d2c3"];
const TRIMS = ["#f6f3ec", "#f6f3ec", "#6b4a33", "#2f3a40", "#f6f3ec", "#8a5a3a"];
const DOORS = ["#7a5236", "#5b3b26", "#3d5a6c", "#8b3a2f", "#4a5a3a", "#6b4a33"];
const ROOFS = ["#ffffff", "#f3e4d8", "#ffeede", "#e9d5c6", "#f7dcc8"];
const CARS = ["#e9ebee", "#9aa1a8", "#8e2b2b", "#2d3f5e", "#d9d4c7", "#4a4f55"];

interface Batches {
  wall: Batch;
  roof: Batch;
  trim: Batch;
  metal: Batch;
  glass: Batch;
  glassLit: Batch;
  wood: Batch;
  concrete: Batch;
  paint: Batch;
  rubber: Batch;
  lamp: Batch;
}

function darker(hex: string, k: number): string {
  const c = new T.Color(hex);
  c.multiplyScalar(k);
  return `#${c.getHexString()}`;
}

/** Window on a face that looks toward `-side` (the street). */
function windowOn(B: Batches, x: number, y: number, z: number, nz: number, w: number, h: number, trim: string, lit: boolean, grille: boolean) {
  const fz = z + nz * 0.04;
  B.trim.box(x, y + h / 2 + 0.05, fz, w + 0.2, 0.1, 0.1, trim);
  B.trim.box(x, y - h / 2 - 0.06, fz + nz * 0.04, w + 0.3, 0.08, 0.18, trim);
  B.trim.box(x - w / 2 - 0.05, y, fz, 0.1, h, 0.1, trim);
  B.trim.box(x + w / 2 + 0.05, y, fz, 0.1, h, 0.1, trim);
  B.trim.box(x, y, fz, 0.05, h, 0.06, trim);
  (lit ? B.glassLit : B.glass).box(x, y, z + nz * 0.015, w, h, 0.03, "#ffffff");
  if (grille) {
    for (let k = 1; k < 4; k++) B.metal.box(x - w / 2 + (w * k) / 4, y, fz + nz * 0.05, 0.03, h, 0.03, "#2b2f33");
  }
}

/** The same for a face that looks along x (side windows). */
function windowSide(B: Batches, x: number, y: number, z: number, nx: number, w: number, h: number, trim: string, lit: boolean) {
  const fx = x + nx * 0.04;
  B.trim.box(fx, y + h / 2 + 0.05, z, 0.1, 0.1, w + 0.2, trim);
  B.trim.box(fx + nx * 0.04, y - h / 2 - 0.06, z, 0.18, 0.08, w + 0.3, trim);
  B.trim.box(fx, y, z - w / 2 - 0.05, 0.1, h, 0.1, trim);
  B.trim.box(fx, y, z + w / 2 + 0.05, 0.1, h, 0.1, trim);
  (lit ? B.glassLit : B.glass).box(x + nx * 0.015, y, z, 0.03, h, w, "#ffffff");
}

/** Gable roof over a box; the ridge runs along x or along z. */
function gableRoof(B: Batches, cx: number, cz: number, alongX: boolean, length: number, span: number, top: number, pitch: number, color: string, gable: string) {
  const o = 0.5;
  const rise = (span / 2) * Math.tan(pitch);
  const slopeLen = (span / 2 + o) / Math.cos(pitch);
  const midH = (span / 2 + o) / 2;
  const midY = top + rise - midH * Math.tan(pitch) + 0.06;
  for (const sgn of [-1, 1] as const) {
    if (alongX) B.roof.add(UNIT, place(cx, midY, cz + sgn * midH, length + 2 * o, 0.1, slopeLen, sgn * pitch, 0, 0), color);
    else B.roof.add(UNIT, place(cx + sgn * midH, midY, cz, slopeLen, 0.1, length + 2 * o, 0, 0, -sgn * pitch), color);
  }
  if (alongX) B.roof.box(cx, top + rise + 0.1, cz, length + 2 * o + 0.05, 0.14, 0.32, darker(color, 0.8));
  else B.roof.box(cx, top + rise + 0.1, cz, 0.32, 0.14, length + 2 * o + 0.05, darker(color, 0.8));
  for (const end of [-1, 1] as const) {
    if (alongX) {
      const x = cx + (end * length) / 2;
      B.wall.triangle(new T.Vector3(x, top, cz - span / 2), new T.Vector3(x, top, cz + span / 2), new T.Vector3(x, top + rise, cz), gable);
    } else {
      const z = cz + (end * length) / 2;
      B.wall.triangle(new T.Vector3(cx - span / 2, top, z), new T.Vector3(cx + span / 2, top, z), new T.Vector3(cx, top + rise, z), gable);
    }
  }
  return rise;
}

/** A lot in its own flat frame: the road's center line is z = 0, the lot is centered on x = lot.x. */
interface LocalLot {
  readonly x: number;
  readonly side: -1 | 1;
  readonly seed: number;
  readonly width: number;
}

/** Fewer small parts on a modest phone (window grilles, gate bars, side windows). */
let fine = true;

interface FrontWall {
  /** Openings along x: [x0, x1, kind]. */
  readonly openings: readonly (readonly [number, number, "car" | "door" | "open"])[];
  readonly height: number;
  readonly color: string;
}

function frontWall(B: Batches, lot: LocalLot, wall: FrontWall, solids: T.Box3[]) {
  const s = lot.side;
  const z = s * (S.walkOut + 0.1);
  const x0 = lot.x - lot.width / 2;
  const x1 = lot.x + lot.width / 2;
  const cuts = [...wall.openings].sort((a, b) => a[0] - b[0]);
  let at = x0;
  const pieces: [number, number][] = [];
  for (const [a, b] of cuts) {
    if (a > at) pieces.push([at, a]);
    at = b;
  }
  if (x1 > at) pieces.push([at, x1]);
  for (const [a, b] of pieces) {
    const w = b - a;
    B.wall.box((a + b) / 2, (wall.height - 0.5) / 2, z, w, wall.height + 0.5, 0.18, wall.color);
    B.concrete.box((a + b) / 2, wall.height + 0.04, z, w + 0.02, 0.08, 0.26, darker(wall.color, 0.82));
    // Pillars every few meters.
    const n = Math.max(1, Math.round(w / (fine ? 3.2 : 6)));
    for (let k = 0; k <= n; k++) B.wall.box(a + (w * k) / n, (wall.height - 0.44) / 2, z, 0.32, wall.height + 0.56, 0.28, darker(wall.color, 0.95));
  }
  for (const [a, b, kind] of cuts) {
    const w = b - a;
    if (kind === "open") {
      for (const px of [a, b]) {
        B.wall.box(px, wall.height / 2, z, 0.42, wall.height + 1, 0.42, darker(wall.color, 0.92));
        B.lamp.box(px, wall.height + 0.62, z, 0.22, 0.24, 0.22, "#ffffff");
      }
    } else {
      // Metal gate: a sheet below and bars above, in dark paint.
      const h = wall.height + (kind === "car" ? 0.3 : 0.1);
      const sheet = kind === "car" ? h * 0.55 : h * 0.45;
      B.metal.box((a + b) / 2, sheet / 2 + 0.02, z, w - 0.04, sheet, 0.06, "#3a4045");
      const bars = Math.max(2, Math.round(w / (fine ? 0.22 : 0.6)));
      for (let k = 0; k <= bars; k++) B.metal.box(a + 0.03 + ((w - 0.06) * k) / bars, sheet + (h - sheet) / 2, z, 0.035, h - sheet, 0.035, "#3a4045");
      B.metal.box((a + b) / 2, h, z, w, 0.06, 0.06, "#3a4045");
    }
  }
  solids.push(new T.Box3(new T.Vector3(x0, 0, Math.min(z, z) - 0.2), new T.Vector3(x1, wall.height + 0.1, z + 0.2)));
}

function sideWalls(B: Batches, lot: LocalLot, color: string, last: boolean) {
  const s = lot.side;
  const zc = s * (S.walkOut + S.lotDepth / 2);
  const xs = [lot.x - lot.width / 2, ...(last ? [lot.x + lot.width / 2] : [])];
  for (const x of xs) {
    B.wall.box(x, 0.65, zc, 0.16, 2.3, S.lotDepth, color);
    B.concrete.box(x, 1.84, zc, 0.24, 0.08, S.lotDepth, darker(color, 0.85));
  }
}

interface HouseSpec {
  readonly w: number;
  readonly d: number;
  readonly setback: number;
  readonly ox: number;
  readonly floors: 1 | 2;
  readonly ridgeAlongX: boolean;
  readonly wall: string;
  readonly trim: string;
  readonly door: string;
  readonly roof: string;
  readonly grille: boolean;
  readonly tank: boolean;
}

function houseSpec(lot: LocalLot): HouseSpec {
  const r = seeded(lot.seed);
  const w = Math.min(lot.width - 3.5, 9 + r() * 3.5);
  const floors: 1 | 2 = r() < 0.22 ? 2 : 1;
  return {
    w,
    d: 8 + r() * 3,
    setback: 3.4 + r() * 2.2,
    ox: (r() - 0.5) * Math.max(0, lot.width - w - 4),
    floors,
    ridgeAlongX: r() < 0.6,
    wall: WALLS[Math.floor(r() * WALLS.length)] ?? "#f1e0bd",
    trim: TRIMS[Math.floor(r() * TRIMS.length)] ?? "#f6f3ec",
    door: DOORS[Math.floor(r() * DOORS.length)] ?? "#7a5236",
    roof: ROOFS[Math.floor(r() * ROOFS.length)] ?? "#b9653f",
    grille: r() < 0.55,
    tank: r() < 0.45,
  };
}

function house(B: Batches, lot: LocalLot, spec: HouseSpec, solids: T.Box3[], lit: () => boolean) {
  const s = lot.side;
  const nz = -s;
  const cx = lot.x + spec.ox;
  const front = s * (S.walkOut + spec.setback);
  const cz = s * (S.walkOut + spec.setback + spec.d / 2);
  const h = spec.floors === 2 ? 5.9 : 3.15;
  B.wall.box(cx, h / 2, cz, spec.w, h, spec.d, spec.wall);
  B.wall.box(cx, -0.2, cz, spec.w + 0.06, 0.88, spec.d + 0.06, darker(spec.wall, 0.78));
  solids.push(new T.Box3(new T.Vector3(cx - spec.w / 2 - 0.6, 0, cz - spec.d / 2 - 0.6), new T.Vector3(cx + spec.w / 2 + 0.6, h + 2.5, cz + spec.d / 2 + 0.6)));
  // Front: door on one side, windows on the rest, for each floor.
  const doorX = cx + (spec.ox > 0 ? -1 : 1) * (spec.w / 2 - 1.6);
  B.trim.box(doorX, 1.1, front + nz * 0.04, 1.15, 2.3, 0.1, spec.trim);
  B.wood.box(doorX, 1.06, front + nz * 0.07, 0.92, 2.1, 0.06, spec.door);
  B.metal.box(doorX + 0.32, 1.05, front + nz * 0.12, 0.06, 0.06, 0.06, "#c9b37a");
  B.concrete.box(doorX, 0.08, front + nz * 0.6, 1.6, 0.16, 1.2, "#b8b2a6");
  const slots = Math.max(1, Math.floor((spec.w - 3.2) / 2.4));
  for (let floor = 0; floor < spec.floors; floor++) {
    const y = floor === 0 ? 1.65 : 4.45;
    for (let k = 0; k < slots; k++) {
      const span = spec.w - 3.4;
      const x = doorX < cx ? cx - spec.w / 2 + 3 + (span * (k + 0.5)) / slots : cx - spec.w / 2 + 0.4 + (span * (k + 0.5)) / slots;
      windowOn(B, x, y, front, nz, 1.25, 1.15, spec.trim, lit(), fine && spec.grille && floor === 0);
    }
    if (floor === 1) windowOn(B, doorX, y, front, nz, 1.0, 1.15, spec.trim, lit(), false);
    if (fine) for (const end of [-1, 1] as const) windowSide(B, cx + (end * spec.w) / 2, y, cz, end, 1.1, 1.05, spec.trim, lit());
  }
  if (spec.floors === 2) {
    // A small balcony with a rail over the door.
    B.concrete.box(doorX, 3.2, front + nz * 0.55, 2.2, 0.14, 1.1, "#d8d2c6");
    B.metal.box(doorX, 3.75, front + nz * 1.05, 2.2, 0.05, 0.05, "#2b2f33");
    for (let k = 0; k <= 10; k++) B.metal.box(doorX - 1.1 + 0.22 * k, 3.5, front + nz * 1.05, 0.03, 0.5, 0.03, "#2b2f33");
  }
  const rise = spec.ridgeAlongX
    ? gableRoof(B, cx, cz, true, spec.w, spec.d, h, 0.42, spec.roof, spec.wall)
    : gableRoof(B, cx, cz, false, spec.d, spec.w, h, 0.42, spec.roof, spec.wall);
  if (spec.tank) {
    const tank = new T.CylinderGeometry(0.58, 0.52, 0.8, 14);
    B.paint.add(tank, place(cx + spec.w * 0.18, h + rise * 0.75, cz + s * spec.d * 0.15, 1, 1, 1), "#3a6ea5");
    B.paint.add(new T.CylinderGeometry(0.6, 0.6, 0.1, 14), place(cx + spec.w * 0.18, h + rise * 0.75 + 0.42, cz + s * spec.d * 0.15), "#2f5d8e");
    tank.dispose();
  }
  return { doorX, front };
}

/** A building for a Região: flat roof behind a parapet, a band in the Região's color and its name on a sign. */
function placeBuilding(B: Batches, lot: LocalLot, place_: StreetPlace, solids: T.Box3[], signs: T.Group, frame: T.Matrix4, anisotropy: number, disposables: T.Texture[]) {
  const s = lot.side;
  const nz = -s;
  const w = 13;
  const d = 10;
  const setback = 5.2;
  const h = 4.1;
  const cx = lot.x;
  const front = s * (S.walkOut + setback);
  const cz = s * (S.walkOut + setback + d / 2);
  const wallColor = tint(place_.color, 0.84);
  B.wall.box(cx, (h + 0.7) / 2, cz, w, h + 0.7, d, wallColor);
  B.wall.box(cx, -0.15, cz, w + 0.06, 1.0, d + 0.06, tint(place_.color, 0.35));
  B.concrete.box(cx, h + 0.42, cz, w - 0.4, 0.1, d - 0.4, "#9c978d");
  for (const [bx, bz, bw, bd] of [[cx, cz - d / 2, w + 0.1, 0.34], [cx, cz + d / 2, w + 0.1, 0.34], [cx - w / 2, cz, 0.34, d + 0.1], [cx + w / 2, cz, 0.34, d + 0.1]] as const) {
    B.paint.box(bx, h + 0.74, bz, bw, 0.1, bd, place_.color);
  }
  B.paint.box(cx, h - 0.25, front + nz * 0.14, w + 0.24, 0.8, 0.28, place_.color);
  solids.push(new T.Box3(new T.Vector3(cx - w / 2 - 0.6, 0, cz - d / 2 - 0.6), new T.Vector3(cx + w / 2 + 0.6, h + 2, cz + d / 2 + 0.6)));
  // Entrance: glass double door under a concrete canopy.
  B.trim.box(cx, 1.25, front + nz * 0.04, 2.6, 2.6, 0.1, "#2f3a40");
  B.glassLit.box(cx, 1.2, front + nz * 0.08, 2.3, 2.35, 0.04, "#ffffff");
  B.trim.box(cx, 1.2, front + nz * 0.11, 0.06, 2.35, 0.04, "#2f3a40");
  B.concrete.box(cx, 2.85, front + nz * 0.85, 4.2, 0.16, 1.7, "#e4dfd5");
  for (const end of [-1, 1] as const) {
    windowOn(B, cx + end * 4.1, 1.75, front, nz, 2.2, 1.4, "#2f3a40", true, false);
    windowSide(B, cx + (end * w) / 2, 1.75, cz, end, 1.6, 1.2, "#2f3a40", true);
  }
  // Path from the gate to the door, and flower beds.
  const pathLen = setback - 0.1;
  B.concrete.box(cx, 0.05, s * (S.walkOut + pathLen / 2), 2.4, 0.1, pathLen, "#cfc8ba");
  for (const end of [-1, 1] as const) B.wood.box(cx + end * 3.4, 0.18, s * (S.walkOut + 2.2), 3.4, 0.36, 1.4, "#7a5a3a");
  // The sign on the band: small, solid, readable (AA dark ink on white).
  const texture = signTexture(place_.title, place_.color, anisotropy);
  disposables.push(texture);
  const sign = new T.Mesh(new T.PlaneGeometry(3.9, 3.9 * (224 / 1024)), new T.MeshStandardMaterial({ map: texture, roughness: 0.7, emissive: new T.Color("#ffffff"), emissiveMap: texture, emissiveIntensity: 0.05 }));
  sign.position.set(cx, h - 0.25, front + nz * 0.3);
  sign.rotation.y = s === -1 ? 0 : Math.PI;
  sign.updateMatrix();
  sign.applyMatrix4(frame);
  sign.userData.sign = true;
  signs.add(sign);
}

/** Utility pole with a crossarm and a street light reaching over the road; local +z points to the road. */
function poleGeometry(): T.BufferGeometry {
  const b = new Batch(0);
  b.add(new T.CylinderGeometry(0.09, 0.15, 9, 8), place(0, 4.5, 0), "#bdb8ae");
  b.box(0, 8.3, 0, 0.12, 0.12, 1.8, "#bdb8ae");
  b.box(0, 7.1, 0.75, 0.07, 0.07, 1.6, "#9a968e");
  b.add(UNIT, place(0, 7.35, 0.25, 0.06, 0.06, 0.7, -0.6, 0, 0), "#9a968e");
  b.box(0, 7.05, 1.62, 0.26, 0.12, 0.55, "#5e6266");
  for (const z of [-0.75, 0, 0.75]) b.add(new T.CylinderGeometry(0.04, 0.05, 0.12, 6), place(0, 8.42, z), "#e8e4da");
  b.box(0, 6.2, -0.18, 0.35, 0.5, 0.22, "#6a7076");
  return b.build();
}

/** A tree canopy of several lumps; darker underneath (vertex color), tinted per tree by instance color. */
function canopyGeometry(detail: number): T.BufferGeometry {
  const b = new Batch(0);
  const lumps: [number, number, number, number][] = [
    [0, 0, 0, 1.6],
    [1.1, -0.2, 0.3, 1.15],
    [-1.0, -0.1, -0.4, 1.2],
    [0.2, 0.6, -1.0, 1.1],
    [-0.3, 0.7, 1.0, 1.05],
    [0.1, 1.0, 0.1, 1.0],
  ];
  lumps.forEach(([x, y, z, r], i) => b.add(blob(r, detail, 0.1, i * 1.7), place(x, y, z), "#ffffff"));
  const g = b.build();
  const pos = g.getAttribute("position");
  const col = g.getAttribute("color");
  for (let i = 0; i < pos.count; i++) {
    const k = 0.55 + Math.max(0, Math.min(1, (pos.getY(i) + 1.4) / 3)) * 0.5;
    col.setXYZ(i, k, k, k);
  }
  return g;
}

function trunkGeometry(): T.BufferGeometry {
  const b = new Batch(0);
  b.add(new T.CylinderGeometry(0.14, 0.24, 3.2, 7), place(0, 1.6, 0), "#ffffff");
  b.add(new T.CylinderGeometry(0.06, 0.11, 1.6, 5), place(0.45, 3.0, 0.1, 1, 1, 1, 0, 0, -0.7), "#ffffff");
  b.add(new T.CylinderGeometry(0.05, 0.1, 1.4, 5), place(-0.4, 3.1, -0.2, 1, 1, 1, 0.3, 0, 0.6), "#ffffff");
  return b.build();
}

function tuftGeometry(): T.BufferGeometry {
  const positions: number[] = [];
  const colors: number[] = [];
  const base = new T.Color("#4a5f2c");
  const tip = new T.Color("#a3ad62");
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI + 0.3;
    const lean = 0.12;
    const dx = Math.cos(a) * 0.07;
    const dz = Math.sin(a) * 0.07;
    const tx = Math.cos(a + 1.2) * lean;
    const tz = Math.sin(a + 1.2) * lean;
    positions.push(-dx, 0, -dz, dx, 0, dz, tx, 0.42 + k * 0.05, tz);
    colors.push(base.r, base.g, base.b, base.r, base.g, base.b, tip.r, tip.g, tip.b);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  // Lit like the ground under them (thin blades with side normals would read as dark dots from above).
  g.setAttribute("normal", new T.Float32BufferAttribute(new Array(positions.length).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  return g;
}

/** Nelore cattle: white-gray body with a hump, dark muzzle, long ears. Head is a child so it can graze. */
function cow(color: string, materials: { body: T.Material }): { group: T.Group; head: T.Group } {
  const body = new Batch(0);
  body.add(new T.CapsuleGeometry(0.42, 1.0, 6, 12), place(0, 1.0, 0, 1, 1, 1, Math.PI / 2, 0, 0), color);
  body.add(blob(0.3, 1, 0.05, 2), place(0, 1.42, 0.45, 0.9, 0.8, 1), color);
  for (const [x, z] of [[-0.24, 0.55], [0.24, 0.55], [-0.24, -0.55], [0.24, -0.55]] as const) {
    body.add(new T.CylinderGeometry(0.07, 0.09, 0.78, 6), place(x, 0.42, z), color);
    body.add(new T.CylinderGeometry(0.08, 0.075, 0.08, 6), place(x, 0.04, z), "#2b2522");
  }
  body.add(new T.CylinderGeometry(0.025, 0.04, 0.8, 5), place(0, 0.82, -0.98, 1, 1, 1, 0.25, 0, 0), color);
  body.add(blob(0.07, 0, 0.1, 1), place(0, 0.42, -1.05), "#2b2522");
  body.add(new T.SphereGeometry(0.22, 8, 6), place(0, 0.85, 0.65, 1, 0.5, 1.2), darker(color, 0.92));
  const group = new T.Group();
  const bodyMesh = body.mesh(materials.body);
  bodyMesh.matrixAutoUpdate = true;
  group.add(bodyMesh);
  const headB = new Batch(0);
  headB.add(new T.CapsuleGeometry(0.17, 0.42, 4, 10), place(0, -0.05, 0.25, 1, 1, 1, Math.PI / 2 - 0.5, 0, 0), color);
  headB.add(new T.SphereGeometry(0.15, 10, 8), place(0, -0.25, 0.5, 1, 0.85, 1), "#3a3431");
  for (const sgn of [-1, 1] as const) {
    headB.add(new T.SphereGeometry(0.1, 8, 6), place(sgn * 0.2, 0.0, 0.12, 0.5, 1.2, 0.25, 0, 0, sgn * 0.6), color);
    headB.add(new T.ConeGeometry(0.03, 0.14, 5), place(sgn * 0.1, 0.17, 0.08, 1, 1, 1, 0, 0, -sgn * 0.5), "#e6dcc6");
    headB.add(new T.SphereGeometry(0.025, 6, 4), place(sgn * 0.12, 0.02, 0.36), "#111111");
  }
  const head = new T.Group();
  head.position.set(0, 1.22, 0.95);
  const headMesh = headB.mesh(materials.body);
  headMesh.matrixAutoUpdate = true;
  head.add(headMesh);
  group.add(head);
  return { group, head };
}

function carParts(B: Batches, x: number, z: number, color: string, ry: number) {
  const c = Math.cos(ry);
  const sn = Math.sin(ry);
  const at = (lx: number, lz: number): [number, number] => [x + lx * c + lz * sn, z - lx * sn + lz * c];
  const box = (batch: Batch, lx: number, y: number, lz: number, w: number, h: number, d: number, col: string) => {
    const [px, pz] = at(lx, lz);
    batch.add(UNIT, place(px, y, pz, w, h, d, 0, ry, 0), col);
  };
  box(B.paint, 0, 0.62, 0, 4.1, 0.62, 1.74, color);
  box(B.paint, 0.05, 0.93, 0, 3.9, 0.12, 1.7, color);
  box(B.glass, -0.25, 1.22, 0, 2.15, 0.48, 1.6, "#ffffff");
  box(B.paint, -0.25, 1.5, 0, 1.95, 0.08, 1.52, color);
  box(B.trim, 2.06, 0.66, 0.6, 0.04, 0.14, 0.32, "#f3f1e6");
  box(B.trim, 2.06, 0.66, -0.6, 0.04, 0.14, 0.32, "#f3f1e6");
  box(B.trim, -2.06, 0.7, 0.62, 0.04, 0.14, 0.3, "#9e1c1c");
  box(B.trim, -2.06, 0.7, -0.62, 0.04, 0.14, 0.3, "#9e1c1c");
  box(B.rubber, 2.08, 0.42, 0, 0.08, 0.16, 1.7, "#2a2c2e");
  box(B.rubber, -2.08, 0.42, 0, 0.08, 0.16, 1.7, "#2a2c2e");
  const wheel = new T.CylinderGeometry(0.33, 0.33, 0.24, 14);
  for (const [lx, lz] of [[1.3, 0.8], [1.3, -0.8], [-1.3, 0.8], [-1.3, -0.8]] as const) {
    const [px, pz] = at(lx, lz);
    B.rubber.add(wheel, place(px, 0.34, pz, 1, 1, 1, Math.PI / 2, ry, 0, ), "#1d1f21");
    B.trim.add(new T.CylinderGeometry(0.18, 0.18, 0.26, 10), place(px, 0.34, pz, 1, 1, 1, Math.PI / 2, ry, 0), "#a7adb3");
  }
  wheel.dispose();
}


const v3 = (a: V3, k = 1) => new T.Vector3(a[0] * k, a[1] * k, a[2] * k);

/** Frame of a surface point: local x = along, y = up, z = side; origin on the ground (plus height h). */
function frameAt(p: V3, along: V3, side: V3, h = 0): T.Matrix4 {
  const m = new T.Matrix4().makeBasis(v3(along), v3(p), v3(side));
  m.setPosition(v3(p, R + h));
  return m;
}

/** Placement on the ground at p with a heading: instanced things (trees, posts, cows). */
function standAt(p: V3, angle: number, scale: number, h = 0): T.Matrix4 {
  const up = v3(p);
  const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), up);
  q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), angle));
  return new T.Matrix4().compose(v3(p, R + h), q, new T.Vector3(scale, scale, scale));
}

const STEP_M = 2;
const circleLen = (road: Road) => (road.kind === "ring" ? 2 * Math.PI * R * Math.cos((road.lat * Math.PI) / 180) : 2 * Math.PI * R);

/**
 * A ribbon along a road between two offsets across it, at height h over the ground, sampled every two meters.
 * `keep` decides each sample (crossings, the plaza). `wall` makes a vertical face at offset a0 from h to h1 instead.
 */
function ribbon(batch: Batch, road: Road, t0: number, t1: number, a0: number, a1: number, h: number, uvMeters: number, color: string, keep: (p: V3) => boolean, wall?: { h1: number; facing: 1 | -1 }) {
  const len = circleLen(road);
  const dt = (STEP_M / len) * 360;
  const pos: number[] = [];
  const nor: number[] = [];
  const uvs: number[] = [];
  const at = (t: number, a: number, hh: number) => {
    const c = roadPoint(road, t);
    const f = roadFrame(road, c);
    const p = offset(c, f.side, a);
    return { p: v3(p, R + hh), n: wall ? v3(f.side, wall.facing) : v3(p), u: ((t * len) / 360) / uvMeters };
  };
  for (let t = t0; t < t1 - 1e-6; t += dt) {
    const tb = Math.min(t1, t + dt);
    const mid = roadPoint(road, (t + tb) / 2);
    if (!keep(offset(mid, roadFrame(road, mid).side, (a0 + a1) / 2))) continue;
    const q = wall
      ? [at(t, a0, h), at(tb, a0, h), at(tb, a0, wall.h1), at(t, a0, wall.h1)]
      : [at(t, a0, h), at(tb, a0, h), at(tb, a1, h), at(t, a1, h)];
    const vs = wall ? [0, h, h, wall.h1] : [a0, a0, a1, a1];
    const order = wall ? (wall.facing === 1 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) : a1 > a0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];
    for (const i of order) {
      const v = q[i]!;
      pos.push(v.p.x, v.p.y, v.p.z);
      nor.push(v.n.x, v.n.y, v.n.z);
      uvs.push(v.u, (vs[i] ?? 0) / uvMeters);
    }
  }
  batch.raw(pos, nor, uvs, color);
}

/** Other roads near p (closer than `margin` meters across). */
const nearOther = (road: Road, p: V3, margin: number) => ROADS.some((o) => o !== road && paved(o, p) && Math.abs(across(o, p)) < margin);

export function buildWorld(places: readonly StreetPlace[], lots: readonly StreetLot[], anisotropy: number, quality: "low" | "high"): World {
  fine = quality === "high";
  const group = new T.Group();
  const obstacles: Obstacle[] = [];
  const solids: Solid[] = [];
  const lamps: T.Vector3[] = [];
  const anchors = new Map<string, T.Vector3>();
  const textures: T.Texture[] = [];
  const keepT = <X extends T.Texture>(t: X) => {
    textures.push(t);
    return t;
  };
  const plaster = keepT(plasterTexture(anisotropy));
  const roof = keepT(roofTexture(anisotropy));
  const concrete = keepT(concreteTexture(anisotropy));
  const asphalt = keepT(asphaltTexture(anisotropy));
  const grass = keepT(grassTexture(anisotropy));
  const dirt = keepT(dirtTexture(anisotropy));
  const wood = keepT(woodTexture(anisotropy));
  const glow = keepT(glowTexture());
  grass.repeat.set(300, 150);

  const mat = {
    wall: new T.MeshStandardMaterial({ map: plaster, vertexColors: true, roughness: 0.93 }),
    roof: new T.MeshStandardMaterial({ map: roof, vertexColors: true, roughness: 0.78 }),
    trim: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }),
    metal: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.45 }),
    glass: new T.MeshStandardMaterial({ color: "#26313e", roughness: 0.08, metalness: 0.2, emissive: new T.Color("#3a4a5c"), emissiveIntensity: 0.25 }),
    glassLit: new T.MeshStandardMaterial({ color: "#26313e", roughness: 0.08, metalness: 0.2, emissive: new T.Color("#ffcf8a"), emissiveIntensity: 0 }),
    wood: new T.MeshStandardMaterial({ map: wood, vertexColors: true, roughness: 0.8 }),
    concrete: new T.MeshStandardMaterial({ map: concrete, vertexColors: true, roughness: 0.95 }),
    paint: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.05 }),
    rubber: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }),
    lamp: new T.MeshBasicMaterial({ color: "#d9d4c4" }),
    asphalt: new T.MeshStandardMaterial({ map: asphalt, vertexColors: true, roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }),
    dirt: new T.MeshStandardMaterial({ map: dirt, vertexColors: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }),
    marking: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
    ground: new T.MeshStandardMaterial({ map: grass, color: "#e4e2d2", vertexColors: true, roughness: 1 }),
    canopy: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }),
    bark: new T.MeshStandardMaterial({ color: "#5a4636", roughness: 0.95 }),
    tuft: new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: T.DoubleSide }),
    cow: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }),
    post: new T.MeshStandardMaterial({ map: wood, color: "#a08060", roughness: 0.9 }),
    wire: new T.LineBasicMaterial({ color: "#2e3134", transparent: true, opacity: 0.85 }),
    pool: new T.MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }),
    pole: new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }),
    bulb: new T.MeshBasicMaterial({ color: "#8d8a82" }),
    cloud: new T.MeshStandardMaterial({ color: "#ffffff", roughness: 1, emissive: new T.Color("#ffffff"), emissiveIntensity: 0.35, transparent: true, opacity: 0.92 }),
  };

  const B: Batches = {
    wall: new Batch(2.4),
    roof: new Batch(3.2),
    trim: new Batch(0),
    metal: new Batch(0),
    glass: new Batch(0),
    glassLit: new Batch(0),
    wood: new Batch(1.6),
    concrete: new Batch(2),
    paint: new Batch(0),
    rubber: new Batch(0),
    lamp: new Batch(0),
  };
  const setFrame = (m: T.Matrix4 | null) => Object.values(B).forEach((b: Batch) => (b.frame = m));
  const asphaltB = new Batch(0);
  const dirtB = new Batch(0);
  const markB = new Batch(0);
  const walkB = new Batch(0);
  const signs = new T.Group();

  // The planet: grass with slow color changes, so it never looks tiled from above.
  const groundGeo = new T.SphereGeometry(R, quality === "high" ? 320 : 200, quality === "high" ? 160 : 100);
  {
    const pos = groundGeo.getAttribute("position");
    const colors: number[] = [];
    const c = new T.Color();
    const dry = new T.Color("#c9b98a");
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / R;
      const y = pos.getY(i) / R;
      const z = pos.getZ(i) / R;
      const n = Math.sin(x * 9.1 + z * 3.3) * Math.cos(z * 7.7 - y * 2.1) * 0.5 + Math.sin(x * 3.1 + y * 5.3) * 0.5;
      c.setRGB(1, 1, 1);
      if (n > 0) c.lerp(dry, n * 0.5);
      else c.multiplyScalar(1 + n * 0.16);
      colors.push(c.r, c.g, c.b);
    }
    groundGeo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  }
  const ground = new T.Mesh(groundGeo, mat.ground);
  ground.receiveShadow = true;
  ground.matrixAutoUpdate = false;
  group.add(ground);

  // Roads on the sphere: asphalt, curbs and sidewalks in the village, dirt among the pastures.
  for (const road of ROADS) {
    const spans: [number, number][] = road.kind === "ring" ? [[0, 360]] : [[-90, 270]];
    for (const [t0, t1] of spans) {
      const isPaved = (p: V3) => paved(road, p);
      // Asphalt (the other road's asphalt wins at a crossing).
      ribbon(asphaltB, road, t0, t1, -S.roadHalf, S.roadHalf, 0.045, 6, "#ffffff", (p) => isPaved(p) && !(road.kind === "meridian" && nearOther(road, p, S.roadHalf)));
      for (const sg of [-1, 1] as const) {
        const keepWalk = (p: V3) => isPaved(p) && !nearOther(road, p, S.walkOut + 0.3);
        ribbon(walkB, road, t0, t1, sg * S.roadHalf, sg * S.walkOut, S.sidewalkTop, 2, "#cfc9bc", keepWalk);
        ribbon(walkB, road, t0, t1, sg * S.roadHalf, sg * S.roadHalf, 0.0, 2, "#a9a59c", keepWalk, { h1: S.sidewalkTop, facing: sg === 1 ? -1 : 1 });
        ribbon(markB, road, t0, t1, sg * (S.roadHalf - 0.41), sg * (S.roadHalf - 0.29), 0.06, 1, "#e9e6dc", (p) => isPaved(p) && !nearOther(road, p, S.walkOut));
      }
      // Dashed yellow center line: three meters on, four off.
      const len = circleLen(road);
      for (let m = ((t0 * len) / 360); m < (t1 * len) / 360; m += 7) {
        const ta = (m / len) * 360;
        const tb = ((m + 3) / len) * 360;
        ribbon(markB, road, ta, tb, -0.065, 0.065, 0.06, 1, "#d8a62a", (p) => isPaved(p) && !nearOther(road, p, S.walkOut));
      }
      ribbon(dirtB, road, t0, t1, -(S.dirtHalf + 0.8), S.dirtHalf + 0.8, 0.035, 5, "#ffffff", (p) => !isPaved(p) && latOf(p) < 0);
    }
  }
  // The round square at the north pole, where the meridians meet.
  {
    const pos: number[] = [];
    const nor: number[] = [];
    const uvs: number[] = [];
    const rr = ((90 - S.plazaLat) * Math.PI) / 180;
    const ringPt = (k: number, n: number) => {
      const a = (k / n) * Math.PI * 2;
      return [Math.sin(rr) * Math.cos(a), Math.cos(rr), Math.sin(rr) * Math.sin(a)] as V3;
    };
    const n = 64;
    for (let k = 0; k < n; k++) {
      for (const p of [[0, 1, 0] as V3, ringPt(k + 1, n), ringPt(k, n)]) {
        const v = v3(p, R + 0.05);
        pos.push(v.x, v.y, v.z);
        nor.push(p[0], p[1], p[2]);
        uvs.push(v.x / 2, v.z / 2);
      }
    }
    walkB.raw(pos, nor, uvs, "#d8d0c0");
    const top: V3 = [0, 1, 0];
    obstacles.push({ p: v3(top, R), r: 2.2, h: 0.6 });
    B.concrete.frame = frameAt(top, [1, 0, 0], [0, 0, 1]);
    B.concrete.add(new T.CylinderGeometry(2.0, 2.2, 0.5, 24), place(0, 0.25, 0), "#bdb5a5");
    B.concrete.frame = null;
  }

  // Lots: houses, the buildings of the Regiões and Casa, each built flat in its own frame on the sphere.
  const lit = seeded(997);
  const isLit = () => lit() < 0.45;
  const treesAt: { m: T.Matrix4; color: string }[] = [];
  const bushesAt: T.Matrix4[] = [];
  const localSolids: T.Box3[] = [];
  const tree = (p: V3, scale: number, color: string) => treesAt.push({ m: standAt(p, (treesAt.length * 2.399) % 6.28, scale), color });
  for (const lot of lots) {
    const r = seeded(lot.seed + 3);
    const c = roadPoint(lot.road, lot.t);
    const f0 = roadFrame(lot.road, c);
    const zc = lot.side * (S.walkOut + S.lotDepth / 2);
    const center = offset(c, f0.side, zc);
    const f = roadFrame(lot.road, center);
    const frame = frameAt(center, f.along, f.side, -0.12).multiply(new T.Matrix4().makeTranslation(0, 0, -zc));
    setFrame(frame);
    localSolids.length = 0;
    const local: LocalLot = { x: 0, side: lot.side, seed: lot.seed, width: lot.width };
    const toWorld = (lx: number, lz: number, h = 0) => new T.Vector3(lx, h, lz).applyMatrix4(frame);
    const place_ = lot.place;
    if (place_?.kind === "region") {
      frontWall(B, local, { openings: [[-1.5, 1.5, "open"]], height: 0.95, color: tint(place_.color, 0.86) }, localSolids);
      sideWalls(B, local, darker(tint(place_.color, 0.86), 0.97), true);
      placeBuilding(B, local, place_, localSolids, signs, frame, anisotropy, textures);
      for (const sx of [-6.5, 6.5]) bushesAt.push(new T.Matrix4().multiplyMatrices(frame, place(sx, 0.4, lot.side * (S.walkOut + 2), 0.9, 0.7, 0.8)));
      anchors.set(place_.id, toWorld(0, lot.side * (S.walkOut + 10)));
    } else {
      const spec = houseSpec(local);
      const isHome = place_?.kind === "home";
      const wallColor = r() < 0.45 ? spec.wall : (["#e8e4dc", "#d9d4ca", "#c9c3b6", "#efe9dc"][Math.floor(r() * 4)] ?? "#e8e4dc");
      sideWalls(B, local, darker(wallColor, 0.97), lot.last);
      const homeSpec: HouseSpec = isHome ? { ...spec, w: 11, d: 9, setback: 5.5, ox: 2.5, floors: 1, ridgeAlongX: true, wall: "#f3e2bf", trim: "#f6f3ec", door: "#6b4a33", grille: false, tank: true } : spec;
      const { doorX } = house(B, local, homeSpec, localSolids, isLit);
      const half = lot.width / 2 - 0.6;
      const carGate = homeSpec.ox + (homeSpec.ox > 0 ? -1 : 1) * (homeSpec.w / 2 + 1.8);
      const carA = Math.max(-half, Math.min(half, carGate - 1.5));
      const carB = Math.max(-half, Math.min(half, carGate + 1.5));
      const openings: [number, number, "car" | "door" | "open"][] = isHome ? [[doorX - 1.2, doorX + 1.2, "open"]] : [[carA, carB, "car"], [doorX - 0.5, doorX + 0.5, "door"]];
      if (!isHome && Math.abs(doorX - (carA + carB) / 2) < 2.3) openings.pop();
      frontWall(B, local, { openings, height: 1.2 + r() * 0.6, color: wallColor }, localSolids);
      if (!isHome) B.concrete.box((carA + carB) / 2, 0.04, lot.side * (S.walkOut + homeSpec.setback / 2 + 0.1), carB - carA, 0.2, homeSpec.setback + 0.2, "#bdb7aa");
      if (isHome && place_) {
        // The Árvore of Casa, bigger than the others, and the garden beds along the wall.
        const tp = toWorld(-5.2, lot.side * (S.walkOut + 3.2));
        treesAt.push({ m: standAt(tp.clone().normalize().toArray() as V3, 0.4, 1.9, -0.12), color: "#5f9a45" });
        for (let k = 0; k < 4; k++) B.wood.box(1 + k * 1.9, 0.14, lot.side * (S.walkOut + 1.2), 1.5, 0.28, 0.9, "#6e4e33");
        anchors.set(place_.id, toWorld(2.5, lot.side * (S.walkOut + 10)));
      } else if (r() < 0.55) {
        const tp = toWorld((r() < 0.5 ? -1 : 1) * (lot.width / 2 - 2.2), lot.side * (S.walkOut + S.lotDepth - 4 - r() * 6));
        treesAt.push({ m: standAt(tp.clone().normalize().toArray() as V3, r() * 6, 0.9 + r() * 0.5, -0.12), color: r() < 0.5 ? "#4f7a35" : "#3f6a2c" });
      }
      if (r() < 0.6) bushesAt.push(new T.Matrix4().multiplyMatrices(frame, place(Math.max(-half, Math.min(half, doorX + 2.2)), 0.35, lot.side * (S.walkOut + 1.1), 0.7, 0.55, 0.6)));
    }
    const inverse = frame.clone().invert();
    for (const b of localSolids) solids.push({ center: b.getCenter(new T.Vector3()).applyMatrix4(frame), inverse, box: b.clone() });
  }
  setFrame(null);

  // Garden flowers at Casa.
  const home = places.find((p) => p.kind === "home");
  if (home) {
    const c = roadPoint(home.road, home.t);
    const f = roadFrame(home.road, c);
    const zc = home.side * (S.walkOut + S.lotDepth / 2);
    const center = offset(c, f.side, zc);
    const g = roadFrame(home.road, center);
    const frame = frameAt(center, g.along, g.side, -0.12).multiply(new T.Matrix4().makeTranslation(0, 0, -zc));
    const fr = seeded(5);
    const flowers = new T.InstancedMesh(new T.IcosahedronGeometry(0.09, 0), new T.MeshStandardMaterial({ roughness: 0.7 }), 64);
    const palette = ["#f2c14e", "#e86a6a", "#f5f0e6", "#c070c8", "#ff9a4a"];
    const col = new T.Color();
    for (let i = 0; i < 64; i++) {
      const k = i % 4;
      flowers.setMatrixAt(i, new T.Matrix4().multiplyMatrices(frame, new T.Matrix4().makeTranslation(1 + k * 1.9 + (fr() - 0.5) * 1.3, 0.32 + fr() * 0.12, home.side * (S.walkOut + 1.2 + (fr() - 0.5) * 0.7))));
      flowers.setColorAt(i, col.set(palette[Math.floor(fr() * palette.length)] ?? "#f2c14e"));
    }
    group.add(flowers);
  }

  // Poles with street lights, street trees, wires: along the paved roads, alternating sides.
  const poleMs: T.Matrix4[] = [];
  const bulbMs: T.Matrix4[] = [];
  const poolMs: T.Matrix4[] = [];
  const wirePts: number[] = [];
  const doors = places.map((p) => {
    const c = roadPoint(p.road, p.t);
    return offset(c, roadFrame(p.road, c).side, p.side * S.walkOut);
  });
  const nearDoor = (p: V3, m: number) => doors.some((d) => Math.acos(Math.min(1, d[0] * p[0] + d[1] * p[1] + d[2] * p[2])) * R < m);
  for (const road of ROADS) {
    const len = circleLen(road);
    const rows: Record<string, T.Vector3[][]> = { "-1": [[]], "1": [[]] };
    let k = 0;
    for (let m = 0; m < len; m += 15) {
      const side: -1 | 1 = k++ % 2 === 0 ? -1 : 1;
      const t = (m / len) * 360;
      const c = roadPoint(road, t);
      const f = roadFrame(road, c);
      const p = offset(c, f.side, side * (S.roadHalf + 0.45));
      const row = rows[String(side)]!;
      if (!paved(road, p) || nearOther(road, p, S.walkOut + 4) || nearDoor(p, 4) || latOf(p) > S.plazaLat - 1) {
        row.push([]);
        continue;
      }
      const g = roadFrame(road, p);
      const toRoad = g.side.map((v) => -v * side) as V3;
      const poleFrame = new T.Matrix4().makeBasis(v3(g.up).cross(v3(toRoad)), v3(g.up), v3(toRoad)).setPosition(v3(p, R + S.sidewalkTop));
      const isPole = Math.round(m / 15) % 2 === 0;
      if (isPole) {
        poleMs.push(poleFrame);
        const head = new T.Vector3(0, 6.98, 1.62).applyMatrix4(poleFrame);
        bulbMs.push(poleFrame.clone().multiply(new T.Matrix4().makeTranslation(0, 6.98, 1.62)));
        poolMs.push(poleFrame.clone().multiply(new T.Matrix4().makeTranslation(0, -S.sidewalkTop + 0.07, 1.62)));
        lamps.push(head.clone().addScaledVector(v3(g.up), -0.3));
        obstacles.push({ p: v3(p, R), r: 0.35, h: 9 });
        row[row.length - 1]!.push(new T.Vector3(0, 8.42, 0).applyMatrix4(poleFrame));
      } else if (quality === "high" || k % 4 === 1) {
        const tp = offset(c, f.side, side * (S.roadHalf + 0.75));
        tree(tp, 0.85, Math.round(m) % 3 === 0 ? "#d9b21f" : "#4d7a33");
        obstacles.push({ p: v3(tp, R), r: 0.4, h: 3.2 });
      }
    }
    for (const sideRows of Object.values(rows)) {
      for (const row of sideRows) {
        for (let i = 0; i < row.length - 1; i++) {
          const a = row[i]!;
          const b = row[i + 1]!;
          if (a.distanceTo(b) > 40) continue;
          const seg = 8;
          for (let s2 = 0; s2 < seg; s2++) {
            const p0 = a.clone().lerp(b, s2 / seg);
            const p1 = a.clone().lerp(b, (s2 + 1) / seg);
            const sag = (t: number) => 4 * 0.45 * t * (1 - t);
            p0.addScaledVector(p0.clone().normalize(), -sag(s2 / seg));
            p1.addScaledVector(p1.clone().normalize(), -sag((s2 + 1) / seg));
            wirePts.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
          }
        }
      }
    }
  }
  const poleGeo = poleGeometry();
  const poles = new T.InstancedMesh(poleGeo, mat.pole, poleMs.length);
  const bulbs = new T.InstancedMesh(new T.BoxGeometry(0.22, 0.05, 0.45), mat.bulb, bulbMs.length);
  const pools = new T.InstancedMesh(new T.PlaneGeometry(9, 9).rotateX(-Math.PI / 2), mat.pool, poolMs.length);
  poleMs.forEach((m, i) => poles.setMatrixAt(i, m));
  bulbMs.forEach((m, i) => bulbs.setMatrixAt(i, m));
  poolMs.forEach((m, i) => pools.setMatrixAt(i, m));
  poles.castShadow = true;
  poles.receiveShadow = true;
  group.add(poles, bulbs, pools);
  {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(wirePts, 3));
    const wires = new T.LineSegments(g, mat.wire);
    wires.matrixAutoUpdate = false;
    group.add(wires);
  }

  // Parked cars along the curbs, and a public phone near Casa.
  {
    const spots: [Road, number, -1 | 1, number][] = [
      [ROADS[0]!, 12, 1, 0], [ROADS[0]!, 63, -1, 2], [ROADS[0]!, 140, 1, 3], [ROADS[0]!, 225, -1, 5], [ROADS[0]!, 300, 1, 1],
      [ROADS[3]!, 30, -1, 4], [ROADS[3]!, 55, 1, 0], [ROADS[4]!, 40, 1, 2], [ROADS[1]!, 120, -1, 3],
    ];
    for (const [road, t, side, color] of spots) {
      const c = roadPoint(road, t);
      const f = roadFrame(road, c);
      const p = offset(c, f.side, side * (S.roadHalf - 1.05));
      if (nearOther(road, p, S.walkOut + 6) || nearDoor(p, 6)) continue;
      const g = roadFrame(road, p);
      const frame = frameAt(p, g.along, g.side, 0.045);
      setFrame(frame);
      carParts(B, 0, 0, CARS[color] ?? "#e9ebee", 0);
      setFrame(null);
      for (const lx of [-1.2, 0, 1.2]) obstacles.push({ p: new T.Vector3(lx, 0, 0).applyMatrix4(frame).normalize().multiplyScalar(R), r: 1.05 });
      solids.push({ center: v3(p, R), inverse: frame.clone().invert(), box: new T.Box3(new T.Vector3(-2.2, -0.2, -0.95), new T.Vector3(2.2, 1.6, 0.95)) });
    }
    if (home) {
      const c = roadPoint(home.road, home.t - 2.2);
      const f = roadFrame(home.road, c);
      const p = offset(c, f.side, S.roadHalf + 0.6);
      const g = roadFrame(home.road, p);
      setFrame(frameAt(p, g.along, g.side, S.sidewalkTop));
      B.paint.add(new T.CylinderGeometry(0.05, 0.05, 2.1, 8), place(0, 1.05, 0.25), "#5b6066");
      const hood = new T.SphereGeometry(0.55, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2);
      B.paint.add(hood, place(0, 1.65, 0, 0.9, 1.25, 0.85, -0.25, 0, 0), "#e07a2e");
      hood.dispose();
      B.trim.box(0, 1.4, -0.05, 0.24, 0.36, 0.12, "#3d4247");
      setFrame(null);
      obstacles.push({ p: v3(p, R), r: 0.45, h: 2.4 });
    }
  }

  // The pasture: fence posts with barbed wire along the south side of the −8° ring, open gates, mounds, cattle.
  const ringS = ROADS[2]!;
  const postMs: T.Matrix4[] = [];
  const fenceWire: number[] = [];
  {
    const len = circleLen(ringS);
    let prev: V3 | null = null;
    for (let m = 0; m < len; m += 2.6) {
      const t = (m / len) * 360;
      const c = roadPoint(ringS, t);
      const p = offset(c, roadFrame(ringS, c).side, S.fenceZ);
      const lon = lonOf(p);
      const metersPerDeg = (R * Math.PI * Math.cos((8 * Math.PI) / 180)) / 180;
      const gap = GATE_LONS.some((g) => lonGap(lon, g) * metersPerDeg < S.gateHalf + 0.2) || ROADS.some((o) => o.kind === "meridian" && Math.abs(across(o, p)) < S.dirtHalf + 1);
      if (gap) {
        prev = null;
        continue;
      }
      postMs.push(standAt(p, m, 1, 0.72));
      if (prev) {
        for (const y of [0.38, 0.68, 0.98, 1.26]) {
          const a = v3(prev, R + y);
          const b = v3(p, R + y - 0.015);
          fenceWire.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
      prev = p;
    }
    // Open gates (porteiras): two strong posts and the gate swung into the pasture.
    for (const gl of GATE_LONS) {
      const c = roadPoint(ringS, gl);
      const f = roadFrame(ringS, c);
      const p = offset(c, f.side, S.fenceZ);
      const g = roadFrame(ringS, p);
      setFrame(frameAt(p, g.along, g.side));
      for (const px of [-S.gateHalf - 0.15, S.gateHalf + 0.15]) B.wood.add(new T.CylinderGeometry(0.12, 0.14, 1.9, 8), place(px, 0.95, 0), "#8a6a48");
      const len2 = S.gateHalf * 2 - 0.1;
      const ang = 1.35;
      const at = (t: number): [number, number] => [-S.gateHalf + Math.cos(ang) * t, Math.sin(ang) * t];
      const [mx, mz] = at(len2 / 2);
      for (const y of [0.35, 0.7, 1.05, 1.35]) B.wood.add(UNIT, place(mx, y, mz, len2, 0.1, 0.05, 0, -ang, 0), "#9a7a55");
      B.wood.add(UNIT, place(mx, 0.85, mz, len2 * 1.05, 0.09, 0.05, 0, -ang, 0.62), "#9a7a55");
      setFrame(null);
    }
  }
  const posts = new T.InstancedMesh(new T.CylinderGeometry(0.06, 0.08, 1.5, 6), mat.post, postMs.length);
  postMs.forEach((m, i) => posts.setMatrixAt(i, m));
  posts.castShadow = true;
  group.add(posts);
  {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(fenceWire, 3));
    const wires = new T.LineSegments(g, mat.wire);
    wires.matrixAutoUpdate = false;
    group.add(wires);
  }

  // Free ground away from roads and lots: pasture in the south, groves elsewhere (the map's trees, places.ts layout).
  const open = (p: V3, margin: number) =>
    ROADS.every((o) => Math.abs(across(o, p)) > (paved(o, p) ? S.walkOut + S.lotDepth + margin : S.fenceZ + margin)) && latOf(p) < 84;
  const pr = seeded(77);
  const randPoint = (latMin: number, latMax: number): V3 => {
    const lat = latMin + pr() * (latMax - latMin);
    const lon = pr() * 360;
    const cl = Math.cos((lat * Math.PI) / 180);
    return [cl * Math.sin((lon * Math.PI) / 180), Math.sin((lat * Math.PI) / 180), cl * Math.cos((lon * Math.PI) / 180)];
  };
  const cattle: { head: T.Group; phase: number }[] = [];
  {
    // The map's trees (a fixed spiral over the whole sphere), where the ground is free.
    const n = 46;
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rr = Math.sqrt(1 - y * y);
      const p: V3 = [Math.cos(g * i) * rr, y, Math.sin(g * i) * rr];
      if (open(p, 2)) {
        tree(p, 1.6 + (i % 3) * 0.3, i % 5 === 0 ? "#c9a41f" : i % 2 ? "#4a7330" : "#5a7f35");
        obstacles.push({ p: v3(p, R), r: 0.8 });
      }
    }
    // Groves between the streets and shade trees in the pastures.
    for (let i = 0; i < (quality === "high" ? 260 : 130); i++) {
      const p = randPoint(-85, 80);
      if (!open(p, 3)) continue;
      const south = latOf(p) < FENCE_LAT;
      if (south && pr() < 0.6) continue;
      tree(p, 1 + pr() * 1.1, pr() < 0.12 ? "#c9a41f" : pr() < 0.5 ? "#456b2d" : "#56803a");
      if (south) obstacles.push({ p: v3(p, R), r: 0.6 });
    }
    // Termite mounds, bushes and grass tufts in the pastures.
    for (let i = 0; i < 26; i++) {
      const p = randPoint(-70, FENCE_LAT - 1.5);
      if (!open(p, 2)) continue;
      const h = 0.5 + pr() * 0.7;
      const gm = blob(0.5, 1, 0.18, i);
      B.concrete.frame = standAt(p, pr() * 6, 1);
      B.concrete.add(gm, place(0, h * 0.35, 0, 0.9 + pr() * 0.4, h, 0.9 + pr() * 0.4), "#9c6a44");
      B.concrete.frame = null;
      gm.dispose();
      obstacles.push({ p: v3(p, R), r: 0.6 });
    }
    for (let i = 0; i < 60; i++) {
      const p = randPoint(-80, FENCE_LAT - 1);
      if (open(p, 1)) bushesAt.push(standAt(p, pr() * 6, 0.5 + pr() * 0.6, 0.3));
    }
    const spots = [[-18, 20], [-21, 31], [-16, 68], [-26, 140], [-19, 160], [-30, 215], [-17, 250], [-24, 320]] as const;
    spots.forEach(([lat, lon], i) => {
      const cl = Math.cos((lat * Math.PI) / 180);
      const p: V3 = [cl * Math.sin((lon * Math.PI) / 180), Math.sin((lat * Math.PI) / 180), cl * Math.cos((lon * Math.PI) / 180)];
      const c = cow(i === 5 ? "#b88a5a" : ["#e9e5dc", "#dedad0", "#ece8df", "#cfc6b6"][i % 4]!, { body: mat.cow });
      c.group.applyMatrix4(standAt(p, i * 1.7, 1));
      c.group.traverse((o) => {
        o.castShadow = true;
      });
      group.add(c.group);
      cattle.push({ head: c.head, phase: i * 1.3 });
      obstacles.push({ p: v3(p, R), r: 1.5 });
    });
  }
  {
    const count = quality === "high" ? 7000 : 2500;
    const tufts = new T.InstancedMesh(tuftGeometry(), mat.tuft, count);
    let n = 0;
    for (let i = 0; i < count * 2 && n < count; i++) {
      const p = randPoint(-82, FENCE_LAT - 0.2);
      if (!ROADS.every((o) => Math.abs(across(o, p)) > S.dirtHalf + 0.5)) continue;
      const s = 0.45 + pr() * 0.5;
      tufts.setMatrixAt(n++, standAt(p, pr() * 6.28, s * 1.3));
    }
    tufts.count = n;
    group.add(tufts);
  }

  // Instanced trees and bushes.
  const canopyGeo = canopyGeometry(quality === "high" ? 2 : 1);
  const trunkGeo = trunkGeometry();
  const canopies = new T.InstancedMesh(canopyGeo, mat.canopy, treesAt.length);
  const trunks = new T.InstancedMesh(trunkGeo, mat.bark, treesAt.length);
  {
    const c = new T.Color();
    const lift = new T.Matrix4();
    treesAt.forEach((t, i) => {
      trunks.setMatrixAt(i, t.m);
      lift.makeTranslation(0, 3.6, 0).multiply(new T.Matrix4().makeScale(1.1, 0.95, 1.1));
      canopies.setMatrixAt(i, t.m.clone().multiply(lift));
      canopies.setColorAt(i, c.set(t.color));
    });
  }
  canopies.castShadow = true;
  canopies.receiveShadow = true;
  trunks.castShadow = true;
  group.add(canopies, trunks);
  const bushGeo = blob(0.8, 1, 0.16, 3);
  {
    const pos = bushGeo.getAttribute("position");
    const colors: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const k = 0.6 + Math.max(0, Math.min(1, (pos.getY(i) + 0.8) / 1.6)) * 0.45;
      colors.push(k, k, k);
    }
    bushGeo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  }
  const bushes = new T.InstancedMesh(bushGeo, mat.canopy, bushesAt.length);
  {
    const c = new T.Color();
    bushesAt.forEach((m, i) => {
      bushes.setMatrixAt(i, m);
      bushes.setColorAt(i, c.set(i % 4 === 0 ? "#6f8f3a" : "#4b7030"));
    });
  }
  bushes.castShadow = true;
  group.add(bushes);

  // Clouds around the little planet.
  const clouds = new T.Group();
  {
    const cr = seeded(131);
    for (let i = 0; i < 16; i++) {
      const b = new Batch(0);
      const n = 4 + Math.floor(cr() * 4);
      for (let k = 0; k < n; k++) b.add(blob(1, 1, 0.1, k + i), place((k - n / 2) * 1.4 + cr(), cr() * 0.6, cr() * 1.2, 1 + cr() * 0.6, 0.7 + cr() * 0.3, 1 + cr() * 0.4), "#ffffff");
      const g = b.build();
      g.deleteAttribute("color");
      const m = new T.Mesh(g, mat.cloud);
      const p = randPoint(-70, 80);
      m.applyMatrix4(standAt(p, cr() * 6, 3.5 + cr() * 3, 70 + cr() * 40));
      clouds.add(m);
    }
  }
  group.add(clouds);

  const addB = (batch: Batch, material: T.Material, cast = true) => {
    if (!batch.empty) group.add(batch.mesh(material, { cast, receive: true }));
  };
  addB(B.wall, mat.wall);
  addB(B.roof, mat.roof);
  addB(B.trim, mat.trim);
  addB(B.metal, mat.metal);
  addB(B.glass, mat.glass, false);
  addB(B.glassLit, mat.glassLit, false);
  addB(B.wood, mat.wood);
  addB(B.concrete, mat.concrete);
  addB(B.paint, mat.paint);
  addB(B.rubber, mat.rubber);
  addB(B.lamp, mat.lamp, false);
  addB(asphaltB, mat.asphalt, false);
  addB(dirtB, mat.dirt, false);
  addB(markB, mat.marking, false);
  const walkMat = new T.MeshStandardMaterial({ map: concrete, vertexColors: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  addB(walkB, walkMat, false);
  group.add(signs);

  const dayBulb = new T.Color("#8d8a82");
  const nightBulb = new T.Color("#fff1c9");
  const dayLamp = new T.Color("#d9d4c4");
  const nightLamp = new T.Color("#ffe2a8");
  const dayCloud = new T.Color("#ffffff");
  const nightCloud = new T.Color("#3a4466");

  return {
    group,
    obstacles,
    solids,
    lamps,
    anchors,
    setNight(night) {
      mat.glassLit.emissiveIntensity = night * 1.25;
      mat.glass.emissiveIntensity = 0.25 * (1 - night) + 0.04;
      mat.bulb.color.copy(dayBulb).lerp(nightBulb, night);
      mat.lamp.color.copy(dayLamp).lerp(nightLamp, night);
      mat.pool.opacity = night * 0.55;
      pools.visible = night > 0.02;
      mat.cloud.color.copy(dayCloud).lerp(nightCloud, night);
      mat.cloud.emissiveIntensity = 0.35 * (1 - night) + 0.02;
      signs.children.forEach((child) => {
        const m = (child as T.Mesh).material as T.MeshStandardMaterial;
        m.emissiveIntensity = 0.05 + night * 0.35;
      });
    },
    update(time, dt, still) {
      if (still) return;
      for (const c of cattle) {
        const t = time * 0.35 + c.phase;
        const down = 0.5 + 0.5 * Math.sin(t);
        c.head.rotation.x = 0.15 + down * 0.75;
        c.head.rotation.y = Math.sin(t * 0.6) * 0.15;
      }
      clouds.rotation.y += dt * 0.004;
    },
  };
}
