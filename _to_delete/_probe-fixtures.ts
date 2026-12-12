import { loadFixtures, runFixture } from "../packages/content/src/fixture-harness.ts";
for (const f of loadFixtures("invalid").filter((f) => /^(rn163|rn165|rn168|i59|i53|i46)-/.test(f.name))) {
  const issues = runFixture(f).issues;
  const re = f.message ? new RegExp(f.message) : undefined;
  const hit = issues.find((i) => i.level === "error" && i.rule === f.rule && (!re || re.test(i.message)));
  console.log(hit ? "OK  " : "FAIL", f.name, hit ? "" : issues.filter((i) => i.level === "error").slice(0, 3).map((i) => `${i.rule}: ${i.message}`).join(" | "));
}
