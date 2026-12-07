// Fixture for forbidden-dependencies.test.ts: an ordinary import that dependency-cruiser accepts.
import { join } from "node:path";

export const fixture = join("a", "b");
