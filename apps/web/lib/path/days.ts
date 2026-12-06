/**
 * Days of the path "Renovar a Mente" (pilot: 21). Every Day has a static route generated at build time,
 * published or not (RF-09 CA3, §8.6 item 1).
 */
const PATH_DAY_COUNT = 21;

export const PATH_DAYS: readonly number[] = Array.from({ length: PATH_DAY_COUNT }, (_, index) => index + 1);

/** The Day number of a route parameter, or null when it is not a Day of the path. */
export function parseDayParam(value: string): number | null {
  if (!/^[1-9]\d?$/.test(value)) return null;
  const day = Number(value);
  return day <= PATH_DAY_COUNT ? day : null;
}

export const dayHref = (day: number) => `/day/${day}`;
