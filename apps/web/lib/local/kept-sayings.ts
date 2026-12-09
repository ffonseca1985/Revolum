import { committed, getAllValues, putValue } from "./idb";
import { openProfileDb, PROFILE_STORES } from "./profile-db";

/**
 * Frases guardadas (RF-68, Revisão 3.2.1): `{ saying_id, kept_at }` in the profile's own database, on the device only.
 * Never in the sync queue, never read by projectTree, projectMap, recommendPaths, suggestNextDay, the Responsável view
 * or observability (I60, I35, I44). Only screens/encounter/** and the "Frases guardadas" screen import this module
 * (§8.5 rule 18).
 */
export interface KeptSaying {
  readonly saying_id: string;
  readonly kept_at: string;
}

export async function listKeptSayings(profileId: string): Promise<KeptSaying[]> {
  const all = await getAllValues<KeptSaying>(await openProfileDb(profileId), PROFILE_STORES.keptSayings);
  return all.sort((a, b) => b.kept_at.localeCompare(a.kept_at));
}

/** "Levar comigo": keeping twice does not duplicate (RF-68 CA3); the key is the saying id. */
export async function keepSaying(profileId: string, sayingId: string, now: Date = new Date()): Promise<void> {
  const db = await openProfileDb(profileId);
  const existing = await getAllValues<KeptSaying>(db, PROFILE_STORES.keptSayings);
  if (existing.some((k) => k.saying_id === sayingId)) return;
  await putValue(db, PROFILE_STORES.keptSayings, { saying_id: sayingId, kept_at: now.toISOString() } satisfies KeptSaying);
}

/** The person removes each phrase (RF-68 CA2). */
export async function forgetSaying(profileId: string, sayingId: string): Promise<void> {
  const db = await openProfileDb(profileId);
  const tx = db.transaction(PROFILE_STORES.keptSayings, "readwrite");
  tx.objectStore(PROFILE_STORES.keptSayings).delete(sayingId);
  await committed(tx);
}
