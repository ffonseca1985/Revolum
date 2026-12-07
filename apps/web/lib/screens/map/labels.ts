import type { MapStop } from "@evolum/economy/domain";

/**
 * Words the Mapa shows, built by lib/map from the manifest and the packs (the same for every device, I11). The screen
 * gets them by props with `MapState` and `TreeState` and reads nothing of the device itself (§8.5 rule 13).
 */

export interface MapDayLabel {
  readonly title: string;
  /** RN-26 and R2-I2: a Day with a warning never looks pending. */
  readonly warning: boolean;
}

export interface MapPathLabel {
  readonly title: string;
  readonly symbol: string;
  readonly color: string;
  /** Trecho id → title. */
  readonly segments: Readonly<Record<string, string>>;
  /** Day number → title; absent while the Day is not published ("Em breve"). */
  readonly days: Readonly<Record<number, MapDayLabel>>;
}

export interface MapLabels {
  /** Path code → Região, in catalog order (RF-42 CA6). */
  readonly paths: Readonly<Record<string, MapPathLabel>>;
  /** Treasure id → fixed name (I40). Falls back to the id while the content does not bring a name. */
  readonly treasures: Readonly<Record<string, string>>;
  /** Discovery id → caption (RN-117). Falls back to the id. */
  readonly discoveries: Readonly<Record<string, string>>;
}

/**
 * RF-09 CA2: a Day not published yet is "Em breve". It is not locked: it does not exist yet, and its page answers
 * with "Em breve" too. A Day already done or started keeps its state, even without its pack on this device (I38).
 */
export const isComingSoon = (stop: MapStop, day: MapDayLabel | undefined) => day === undefined && stop.state === "new";

/** RF-42 CA2: state always in words, never only by color. */
export function stopStateText(stop: MapStop, day: MapDayLabel | undefined): string {
  if (stop.state === "done") return "feita";
  if (stop.state === "in_progress") return "em andamento";
  if (isComingSoon(stop, day)) return "em breve";
  return day?.warning ? "pode fazer quando quiser" : "nova";
}

export const stopTitle = (day: MapDayLabel | undefined) => day?.title ?? "Em breve";

/** RF-42 CA3: titles with numbers are read in the list, outside the drawing. */
export const mapDayTitle = (day: MapDayLabel | undefined): string | undefined => day && !/\p{N}/u.test(day.title) ? day.title : undefined;

export const treasureName = (labels: MapLabels, id: string) => labels.treasures[id] ?? id;

export const discoveryCaption = (labels: MapLabels, id: string) => labels.discoveries[id] ?? id;
