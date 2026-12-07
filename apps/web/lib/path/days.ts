/**
 * Days and Trilhas on the device (J3). The Trilha ativa is state of the profile (`prefs.active_path`), never a URL
 * segment (RN-111): the routes stay `/day/1` to `/day/{MAX_DAY_NUMBER}`, all generated at build time, published or not
 * (RF-09 CA3, §8.6 item 1). Which Days a Trilha has comes from the manifest.
 */

/** Same value as MAX_DAY_NUMBER of @evolum/content/domain (tested equal): the client bundle does not import that package. */
export const MAX_DAY_NUMBER = 30;

/** The Trilha of every adult Visitor at the start (RF-02 CA4), and the owner of every v1 device record (RN-112). */
export const DEFAULT_PATH = "renovar-a-mente";

/** Every static route `/day/[n]`. */
export const DAY_ROUTES: readonly number[] = Array.from({ length: MAX_DAY_NUMBER }, (_, index) => index + 1);

/** The Day number of a route parameter, or null when it is outside 1..MAX_DAY_NUMBER. */
export function parseDayParam(value: string): number | null {
  if (!/^[1-9]\d?$/.test(value)) return null;
  const day = Number(value);
  return day <= MAX_DAY_NUMBER ? day : null;
}

export const dayHref = (day: number) => `/day/${day}`;

/** Device key of a Day of a Trilha (RN-112): "{path_code}:{day_number}", the same as the economy subject id. */
export const dayKey = (path: string, day: number) => `${path}:${day}`;

/** Splits a device key; null when it is not "{path}:{n}". */
export function parseDayKey(key: string): { readonly path: string; readonly day: number } | null {
  const match = /^(.+):([1-9]\d*)$/.exec(key);
  return match ? { path: match[1]!, day: Number(match[2]) } : null;
}
