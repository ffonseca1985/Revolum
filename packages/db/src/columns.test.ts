import { describe, expect, it } from "vitest";
import { uuidv7 } from "./columns.ts";

describe("uuidv7", () => {
  it("has version 7, the RFC 9562 variant and the time in the first 48 bits", () => {
    const id = uuidv7(Date.UTC(2026, 11, 6));
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(parseInt(id.replace(/-/g, "").slice(0, 12), 16)).toBe(Date.UTC(2026, 11, 6));
  });

  it("sorts by creation time", () => {
    const ids = [uuidv7(1_000), uuidv7(2_000), uuidv7(3_000)];
    expect([...ids].sort()).toEqual(ids);
  });
});
