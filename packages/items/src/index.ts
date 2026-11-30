/** Largest accepted generation seed (§8.4: seed is 0..4294967295). */
export const MAX_SEED = 4_294_967_295;

export function isValidSeed(seed: number): boolean {
  return Number.isInteger(seed) && seed >= 0 && seed <= MAX_SEED;
}
