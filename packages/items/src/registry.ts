import type { CheckResult, Template } from "./template.ts";
import { additionByCompensationV1 } from "./templates/addition-by-compensation.v1.ts";
import { anchorPercentageV1 } from "./templates/anchor-percentage.v1.ts";
import { changeByCompletingV1 } from "./templates/change-by-completing.v1.ts";
import { conditionalConverseV1 } from "./templates/conditional-converse.v1.ts";
import { multiplicationByDecompositionV1 } from "./templates/multiplication-by-decomposition.v1.ts";
import { multiplicationByDecompositionV2 } from "./templates/multiplication-by-decomposition.v2.ts";
import { patternWithGivenRuleV1 } from "./templates/pattern-with-given-rule.v1.ts";
import { placeValueV1 } from "./templates/place-value.v1.ts";
import { unitPriceV1 } from "./templates/unit-price.v1.ts";
import { workingBackwardsV1 } from "./templates/working-backwards.v1.ts";

/**
 * Every published template version, forever (RN-34a, RNF-16). Append only: a published version is never removed
 * or edited; a change to a generator is a new file and a new version. content/templates/lock.json pins the hash of
 * each one, and a test fails if a pinned hash changes.
 */
const PUBLISHED: readonly Template[] = [
  placeValueV1,
  changeByCompletingV1,
  additionByCompensationV1,
  multiplicationByDecompositionV1,
  patternWithGivenRuleV1,
  workingBackwardsV1,
  conditionalConverseV1,
  unitPriceV1,
  anchorPercentageV1,
  multiplicationByDecompositionV2,
];

/**
 * Retired versions: still registered and loadable, so old attempts re-grade with the exact version (RN-34a, RNF-16),
 * but no Day may point to them (`content:check`) and level rules (RN-33) apply only to versions not retired.
 * mult_decomposicao@1 declared N1 while its results have dimes; @2 is the same generator at N2 (J1).
 */
const RETIRED: ReadonlySet<string> = new Set(["mult_decomposicao@1"]);

/** Item reference as stored in `answer.item_ref`: "template_code@version". */
export function templateKey(code: string, version: number): string {
  return `${code}@${version}`;
}

const registry = new Map<string, Template>();
for (const template of PUBLISHED) {
  const key = templateKey(template.code, template.version);
  if (registry.has(key)) throw new Error(`template ${key} registered twice`);
  registry.set(key, template);
}

for (const key of RETIRED) if (!registry.has(key)) throw new Error(`retired template ${key} is not registered`);

const all: readonly Template[] = Object.freeze([...registry.values()]);

export function getTemplate(code: string, version: number): Template | undefined {
  return registry.get(templateKey(code, version));
}

/** All published template versions, retired ones included, in registration position. */
export function listTemplates(): readonly Template[] {
  return all;
}

/** True for a registered version that no Day may use any more (it stays loadable for re-grading). */
export function isRetired(code: string, version: number): boolean {
  return RETIRED.has(templateKey(code, version));
}

export interface GeneratedItemRef {
  readonly templateCode: string;
  readonly templateVersion: number;
  readonly seed: number;
}

/**
 * Grades a response from (template_code, template_version, seed) alone (RN-23): rebuilds the instance with the exact
 * template version and checks the response. The same function runs on the device and on the server.
 */
export function gradeResponse(ref: GeneratedItemRef, response: string): CheckResult {
  const template = getTemplate(ref.templateCode, ref.templateVersion);
  if (!template) throw new Error(`unknown template ${templateKey(ref.templateCode, ref.templateVersion)}`);
  return template.check(response, template.generate(ref.seed));
}
