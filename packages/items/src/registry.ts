import type { CheckResult, Template } from "./template.ts";
import { additionByCompensationV1 } from "./templates/addition-by-compensation.v1.ts";
import { anchorPercentageV1 } from "./templates/anchor-percentage.v1.ts";
import { changeByCompletingV1 } from "./templates/change-by-completing.v1.ts";
import { conditionalConverseV1 } from "./templates/conditional-converse.v1.ts";
import { doubleAndHalfV1 } from "./templates/double-and-half.v1.ts";
import { equalSharingV1 } from "./templates/equal-sharing.v1.ts";
import { estimationDecimalsV1 } from "./templates/estimation-decimals.v1.ts";
import { estimationIntegersV1 } from "./templates/estimation-integers.v1.ts";
import { figurateNumbersV1 } from "./templates/figurate-numbers.v1.ts";
import { multiplicationByDecompositionV1 } from "./templates/multiplication-by-decomposition.v1.ts";
import { multiplicationByDecompositionV2 } from "./templates/multiplication-by-decomposition.v2.ts";
import { multiplicationByDecompositionIntegersV1 } from "./templates/multiplication-by-decomposition-integers.v1.ts";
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
  estimationIntegersV1,
  figurateNumbersV1,
  doubleAndHalfV1,
  equalSharingV1,
  multiplicationByDecompositionIntegersV1,
  estimationDecimalsV1,
];

/**
 * Retired versions: still registered and loadable, so old attempts re-grade with the exact version (RN-34a, RNF-16),
 * but no Day may point to them (`content:check`) and level rules (RN-33) apply only to versions not retired.
 * mult_decomposicao@1 declared N1 while its results have dimes; @2 is the same generator at N2 (J1).
 */
const RETIRED: ReadonlySet<string> = new Set(["mult_decomposicao@1"]);

/** Faixa: the age band of a Profile (RN-137, RN-143). */
export type AgeBand = "child_6_9" | "child_10_12" | "teen_13_17" | "adult";

const ALL_BANDS: readonly AgeBand[] = ["child_6_9", "child_10_12", "teen_13_17", "adult"];
const FROM_10: readonly AgeBand[] = ["child_10_12", "teen_13_17", "adult"];
const FROM_13: readonly AgeBand[] = ["teen_13_17", "adult"];

/**
 * Audience of each version (RN-137): the Faixas whose context and numeric range the version serves, as in parecer p
 * adendo-2 §1.3 and spec 3.1 §7.3. A version with a Faixa of a minor passes that Faixa's numeric ceiling (RN-143) in
 * the property tests; passing is necessary, not sufficient (p adendo-2 §1.1). Every registered version declares one;
 * a retired version declares none (`[]`), so no Trilha can use it. Changing an audience changes neither the template
 * file nor lock.json.
 */
const AUDIENCE: ReadonlyMap<string, readonly AgeBand[]> = new Map([
  ["valor_posicional@1", FROM_10],
  ["troco_completar@1", FROM_10],
  ["adicao_compensacao@1", ALL_BANDS],
  ["mult_decomposicao@1", []],
  ["padrao_regra_dada@1", ALL_BANDS],
  ["raciocinio_inverso@1", ALL_BANDS],
  // Boleto and multa: a context forbidden for every Faixa of a minor (RN-143).
  ["condicional_reciproca@1", FROM_13],
  ["preco_por_unidade@1", FROM_10],
  ["porcentagem_ancora@1", FROM_10],
  ["mult_decomposicao@2", FROM_10],
  ["estimativa_inteiros@1", ALL_BANDS],
  ["numeros_figurados@1", ALL_BANDS],
  ["dobro_metade@1", ALL_BANDS],
  ["repartir_igual@1", ALL_BANDS],
  ["mult_decomposicao_inteiros@1", FROM_10],
  ["estimativa_decimais@1", FROM_10],
]);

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
for (const key of AUDIENCE.keys()) if (!registry.has(key)) throw new Error(`audience of ${key}, which is not registered`);
for (const key of registry.keys()) if (!AUDIENCE.has(key)) throw new Error(`template ${key} has no audience (RN-137)`);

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

/** Faixas a version serves (RN-137); undefined only for a version that is not registered. */
export function templateAudience(code: string, version: number): readonly AgeBand[] | undefined {
  return AUDIENCE.get(templateKey(code, version));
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
