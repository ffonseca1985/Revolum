import { describe, expect, it } from "vitest";
import { artUrl } from "./cache-name";
import { manifestArtHashes } from "./pack-hashes";

describe("manifest.art on the device (RN-113, J7b)", () => {
  it("every art hash once, sorted, the same for every profile", () => {
    const manifest = { format: 2, art: { "guides/socrates/neutral": "b2", "guides/pitagoras/neutral": "a1", "guides/pitagoras/copy": "a1" } };
    expect(manifestArtHashes(manifest)).toEqual(["a1", "b2"]);
    expect(manifestArtHashes({ format: 2 })).toEqual([]);
    expect(manifestArtHashes(null)).toEqual([]);
  });

  it("a pose is served next to the packs, named by its hash", () => {
    expect(artUrl("a1")).toBe("/packs/a1.svg");
  });
});
