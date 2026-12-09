import type { EncountersPack, LessonPack, ManifestPath, PackManifest } from "@evolum/content/domain";
import { rememberPack } from "../local/meta-db";
import { MANIFEST_URL, PACK_CACHE, packUrl } from "./cache-name";
import { normalizeManifest } from "./manifest";

/**
 * Packs on the device (RF-30, §7.3). Every request goes without credentials: a pack is the same for everybody and
 * says nothing about who asked (I11). The manifest is network-first (it changes when a Day is published); packs are
 * cache-first (named by hash, immutable). Both stay in Cache Storage, so the Day opens offline.
 */

const hasCacheStorage = () => typeof caches !== "undefined";

async function fromNetwork(url: string): Promise<Response | null> {
  try {
    const response = await fetch(url, { credentials: "omit", cache: "no-cache" });
    return response.ok ? response : null;
  } catch {
    return null;
  }
}

async function keep(url: string, response: Response): Promise<void> {
  if (!hasCacheStorage()) return;
  const cache = await caches.open(PACK_CACHE);
  await cache.put(url, response);
}

async function fromCache(url: string): Promise<Response | null> {
  if (!hasCacheStorage()) return null;
  return (await (await caches.open(PACK_CACHE)).match(url)) ?? null;
}

let manifestOnce: Promise<PackManifest | null> | null = null;

/** The manifest of published Days, or null when the device never got one and there is no network. */
export function loadManifest(): Promise<PackManifest | null> {
  manifestOnce ??= (async () => {
    const network = await fromNetwork(MANIFEST_URL);
    if (network) {
      await keep(MANIFEST_URL, network.clone());
      return normalizeManifest(await network.json());
    }
    const cached = await fromCache(MANIFEST_URL);
    return cached ? normalizeManifest(await cached.json()) : null;
  })().catch(() => null);
  return manifestOnce;
}

/** One pack by content hash, from the device first. */
export async function loadPack(hash: string): Promise<LessonPack | null> {
  const url = packUrl(hash);
  const cached = await fromCache(url);
  if (cached) return (await cached.json()) as LessonPack;
  const network = await fromNetwork(url);
  if (!network) return null;
  await keep(url, network.clone());
  await rememberPack(hash).catch(() => undefined);
  return (await network.json()) as LessonPack;
}

/**
 * Encontros pack (RN-167, Revisão 3.2.1): the one file of every figure and saying, the same for every device and kept
 * with every other pack (RN-171), so tapping a figure never asks the network for anything. Null when not published.
 */
export async function loadEncounters(): Promise<EncountersPack | null> {
  const hash = (await loadManifest())?.encounters;
  if (!hash) return null;
  return ((await loadPack(hash).catch(() => null)) as unknown as EncountersPack | null) ?? null;
}

export interface PublishedDayPack {
  readonly path: string;
  readonly dayNumber: number;
  readonly hash: string;
  readonly pack: LessonPack | null;
}

/** A Trilha of the manifest, or null when the device has no manifest or the Trilha is not in it. */
export async function loadPath(pathCode: string): Promise<ManifestPath | null> {
  return (await loadManifest())?.paths[pathCode] ?? null;
}

function daysOf(path: string, entry: ManifestPath): { path: string; dayNumber: number; hash: string }[] {
  return Object.entries(entry.days)
    .map(([day, hash]) => ({ path, dayNumber: Number(day), hash }))
    .sort((a, b) => a.dayNumber - b.dayNumber);
}

/** Published Days of one Trilha with their packs (RF-30: the device keeps all of them). Packs it cannot get come as null. */
export async function loadPublishedDays(pathCode: string): Promise<PublishedDayPack[]> {
  const entry = await loadPath(pathCode);
  if (!entry) return [];
  return Promise.all(daysOf(pathCode, entry).map(async (day) => ({ ...day, pack: await loadPack(day.hash) })));
}

/** Published Days of every Trilha (the Árvore is one per profile and reads all of them, A-5). */
export async function loadAllPublishedDays(): Promise<PublishedDayPack[]> {
  const manifest = await loadManifest();
  if (!manifest) return [];
  const days = Object.entries(manifest.paths).flatMap(([path, entry]) => daysOf(path, entry));
  return Promise.all(days.map(async (day) => ({ ...day, pack: await loadPack(day.hash) })));
}
