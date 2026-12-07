/**
 * RN-113: every pack the device keeps, from every Trilha of the manifest (format 2), or from the single Trilha of a
 * format 1 manifest still on the device, plus every Guia pack (J7: the balloon and "Quem é este guia?" open offline). Sorted and without repeats, so two devices with different profiles ask for
 * exactly the same list. No import: the service worker uses it too.
 */
export function manifestPackHashes(raw: unknown): string[] {
  if (raw === null || typeof raw !== "object") return [];
  const manifest = raw as { paths?: Record<string, { days?: Record<string, string> }>; days?: Record<string, string>; guides?: Record<string, string> };
  const lists = manifest.paths ? Object.values(manifest.paths).map((path) => path.days ?? {}) : [manifest.days ?? {}];
  lists.push(manifest.guides ?? {});
  return [...new Set(lists.flatMap((days) => Object.values(days)))].sort();
}
