import { uuidv7 } from "./ids";
import { getAllValues, getValue, openDatabase, putValue } from "./idb";

/**
 * `evolum-meta` (§7.2): the device's profiles, session state and the hashes of the packs kept here.
 * Nothing in this database goes to the server in E6.
 */
const META_DB = "evolum-meta";

/** A profile of the device (RF-06). PIN and account arrive in E7 and E12; their fields stay null until then. */
export interface DeviceProfile {
  readonly profile_id: string;
  readonly nickname: string;
  readonly pin_hash: null;
  readonly pin_salt: null;
  /** RF-04: the 18+ declaration of this profile; null until declared. */
  readonly adult_declared_at: string | null;
  readonly linked_user_id: null;
  readonly created_at: string;
}

type SessionKey = "active_profile_id" | "pending_logout" | "storage_persisted";

/**
 * Reading never creates the database: a visit that declared nothing leaves nothing on the device (I11). Where the
 * browser cannot list databases, it opens as usual.
 */
async function metaExists(): Promise<boolean> {
  if (typeof indexedDB.databases !== "function") return true;
  return (await indexedDB.databases()).some((db) => db.name === META_DB);
}

function openMeta() {
  return openDatabase(META_DB, 1, (db) => {
    db.createObjectStore("profiles", { keyPath: "profile_id" });
    db.createObjectStore("session_state");
    db.createObjectStore("packs", { keyPath: "hash" });
  });
}

export async function getSessionValue<T>(key: SessionKey): Promise<T | undefined> {
  return getValue<T>(await openMeta(), "session_state", key);
}

async function setSessionValue(key: SessionKey, value: unknown): Promise<void> {
  await putValue(await openMeta(), "session_state", value, key);
}

export async function listProfiles(): Promise<DeviceProfile[]> {
  if (!(await metaExists())) return [];
  const profiles = await getAllValues<DeviceProfile>(await openMeta(), "profiles");
  return profiles.sort((a, b) => a.created_at.localeCompare(b.created_at));
}

export async function getActiveProfile(): Promise<DeviceProfile | null> {
  if (!(await metaExists())) return null;
  const db = await openMeta();
  const id = await getValue<string>(db, "session_state", "active_profile_id");
  return id ? ((await getValue<DeviceProfile>(db, "profiles", id)) ?? null) : null;
}

/** Creates a profile and makes it the active one. */
export async function createProfile(nickname: string, adultDeclared: boolean): Promise<DeviceProfile> {
  const now = new Date().toISOString();
  const profile: DeviceProfile = {
    profile_id: uuidv7(),
    nickname,
    pin_hash: null,
    pin_salt: null,
    adult_declared_at: adultDeclared ? now : null,
    linked_user_id: null,
    created_at: now,
  };
  const db = await openMeta();
  await putValue(db, "profiles", profile);
  await putValue(db, "session_state", profile.profile_id, "active_profile_id");
  return profile;
}

/** RF-04: records the 18+ declaration on the active profile, creating the first profile if there is none. */
export async function declareAdult(): Promise<DeviceProfile> {
  const active = await getActiveProfile();
  if (!active) return createProfile("Perfil 1", true);
  if (active.adult_declared_at) return active;
  const declared = { ...active, adult_declared_at: new Date().toISOString() };
  await putValue(await openMeta(), "profiles", declared);
  return declared;
}

/** RF-06 CA1: switching shows nothing of the profile before (each profile has its own database). */
export async function switchProfile(profileId: string): Promise<void> {
  await setSessionValue("active_profile_id", profileId);
}

/** RF-30: remembers which packs this device keeps (once a profile exists). */
export async function rememberPack(hash: string): Promise<void> {
  if (!(await metaExists())) return;
  await putValue(await openMeta(), "packs", { hash, kept_at: new Date().toISOString() });
}

/**
 * RF-30 CA5 and N6: after the first lesson done, asks the browser once for persistent storage. The answer is kept
 * only here, in `evolum-meta`; a refusal is never asked again.
 */
export async function requestPersistentStorageOnce(): Promise<void> {
  if ((await getSessionValue<boolean>("storage_persisted")) !== undefined) return;
  if (!navigator.storage?.persist) return;
  const granted = await navigator.storage.persist().catch(() => false);
  await setSessionValue("storage_persisted", granted);
}
