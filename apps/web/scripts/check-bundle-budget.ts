/**
 * `pnpm budget` (RNF-01, J4): fails when the build passes the bundle budget. Run after `pnpm build`.
 * `--next-dir=<dir>` and `--packs-dir=<dir>` replace .next and public/packs (tests).
 */
import path from "node:path";
import { formatMeasurement, measureBudget, overBudget } from "./bundle-budget.ts";

const APP_ROOT = path.resolve(import.meta.dirname, "..");
const flag = (name: string) => process.argv.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);

const measurements = await measureBudget({
  nextDir: path.resolve(APP_ROOT, flag("next-dir") ?? ".next"),
  packsDir: path.resolve(APP_ROOT, flag("packs-dir") ?? "public/packs"),
});
for (const m of measurements) console.log(formatMeasurement(m));
const over = overBudget(measurements);
if (over.length > 0) {
  console.error(`Orçamento de bundle estourado em ${over.length} item(ns) (RNF-01). Reduza o código ou reveja o orçamento no ADR stack.md.`);
  process.exit(1);
}
console.log("Orçamento de bundle dentro do limite (RNF-01).");
