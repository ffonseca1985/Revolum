import { createHash } from "node:crypto";

/** Deterministic bytes that gzip cannot shrink: a SHA-256 counter stream. Fixtures above a gzip budget. */
export function incompressible(bytes: number, seed = "evolum"): Buffer {
  const blocks: Buffer[] = [];
  for (let i = 0; blocks.length * 32 < bytes; i++) blocks.push(createHash("sha256").update(`${seed}:${i}`).digest());
  return Buffer.concat(blocks).subarray(0, bytes);
}
