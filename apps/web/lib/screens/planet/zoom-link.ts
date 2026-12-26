import { fromLatLon, type Vec3 } from "./planet-math";

/**
 * The Mapa's places on the unit sphere, shared by the 2D planet and the round 3D world (fundador, 24/12/2026: "a rua
 * seria um zoom in"), and the walker's spot kept while the person visits a Day, the Árvore or a Região, through
 * sessionStorage only (the tab's memory: nothing goes to the server, nothing stays after the tab closes).
 */

/** Where the Mapa puts things: the same numbers the planet layer draws (planet-layer.tsx). */
export const HOME_POINT: Vec3 = fromLatLon(63, 0);
export const regionLatLon = (i: number, n: number): [number, number] => [i % 2 ? 44 : 30, 38 + (i * 360) / Math.max(1, n)];

const KEY = "evolum:zoom";

export interface ZoomPose {
  /** Unit point on the planet. */
  readonly point: Vec3;
  /** Unit tangent the traveler faces. */
  readonly heading: Vec3;
  /** Who wrote it (the 3D Mapa). */
  readonly from: "map3d";
  /** The zoom of the 3D Mapa when it was left (0 street, 1 whole planet). */
  readonly zoom?: number;
}

export function savePose(pose: ZoomPose): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(pose));
  } catch {
    // Private mode or storage off: the Mapa simply opens at home.
  }
}

/** Reads (and clears) the spot the Mapa left, if any. */
export function takePose(from: ZoomPose["from"]): ZoomPose | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const pose = JSON.parse(raw) as ZoomPose;
    if (pose.from !== from || !Array.isArray(pose.point) || !Array.isArray(pose.heading)) return null;
    sessionStorage.removeItem(KEY);
    if (![...pose.point, ...pose.heading].every((v) => typeof v === "number" && Number.isFinite(v))) return null;
    return pose;
  } catch {
    return null;
  }
}
