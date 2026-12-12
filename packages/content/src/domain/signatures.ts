import { blockHash } from "./hash.ts";
import { error, warning, type Issue } from "./issues.ts";
import type { Review, ReviewConfig, Reviewer } from "./schemas.ts";
import { FAITH_REGIMES, FORGIVENESS_TOPIC, type ReviewDomain } from "./vocabulary.ts";

/** The fields of any block that decide which Reviewers must sign it. */
export interface SignableBlock {
  readonly status: "draft" | "published";
  readonly review_domains: readonly ReviewDomain[];
  readonly reviews: readonly Review[];
  readonly sensitive_flags: readonly string[];
  readonly topics: readonly string[];
  readonly regime?: string;
  readonly tradition?: string;
  readonly layer?: string;
  readonly axes?: readonly string[];
  readonly items?: readonly { source: string }[];
  readonly sefirot_link?: { node: string } | undefined;
  readonly node?: string;
  readonly unsent_only?: boolean | undefined;
  readonly sages?: unknown;
}

const HEBREW = /[֐-׿]/;

/**
 * RN-54: domains a block must declare. Conservative reading of §9.3: every block needs plain language; math
 * and finance follow the axes and Templates; emotions, sensitive flags and forgiveness need the psychologist;
 * the faith layer needs the evangelical reviewer; anything Jewish needs `jewish`.
 */
export function requiredDomains(block: SignableBlock, kind: string): Set<ReviewDomain> {
  const required = new Set<ReviewDomain>(["plain_language"]);
  if (block.regime && FAITH_REGIMES.includes(block.regime)) required.add("biblical_evangelical");
  if (block.tradition === "judaica" || block.layer === "tradicao_judaica" || block.sefirot_link || kind === "jewish_block") {
    required.add("jewish");
  }
  if (HEBREW.test(JSON.stringify(block))) required.add("jewish");
  if (kind === "jewish_block") required.add("biblical_evangelical");
  // F-20: a word of the sages inside the Palavra do Mestre speaks for itself, under the Veto of the Revisor judeu.
  if (kind === "word" && block.sages) required.add("jewish");
  if (block.node === "chesed_gevurah") required.add("mental_health");
  if (block.regime === "ethos" || block.sensitive_flags.length > 0 || block.unsent_only || kind === "circle" || kind === "care") {
    required.add("mental_health");
  }
  if (block.topics.includes(FORGIVENESS_TOPIC)) {
    required.add("mental_health");
    required.add("biblical_evangelical");
  }
  if (block.axes?.includes("M") || block.items?.some((item) => item.source === "template") || kind === "template") {
    required.add("math_education");
  }
  if (block.axes?.includes("$")) required.add("finance");
  return required;
}

/** RN-54: declared domains cover the required ones and are switched on in review-config.yaml. */
export function domainIssues(file: string, block: SignableBlock, kind: string, config: ReviewConfig | undefined, field = "review_domains"): Issue[] {
  const issues: Issue[] = [];
  for (const domain of requiredDomains(block, kind)) {
    if (!block.review_domains.includes(domain)) issues.push(error(file, "RN-54", `falta o domínio ${domain} exigido para este bloco`, field));
  }
  for (const domain of block.review_domains) {
    if (config && config.domains[domain] === false) {
      issues.push(error(file, "RN-54", `o domínio ${domain} está desligado em content/review-config.yaml`, field));
    }
  }
  return issues;
}

export type SignatureState = "valid" | "missing" | "stale" | "unknown_reviewer" | "revoked";

/** State of the signature of one domain on a block (RN-59 a: block_hash; reviewers.yaml: account and revocation). */
function signatureState(block: SignableBlock, domain: ReviewDomain, reviewers: readonly Reviewer[]): SignatureState {
  const reviews = block.reviews.filter((review) => review.domain === domain);
  if (reviews.length === 0) return "missing";
  const hash = blockHash(block);
  const current = reviews.filter((review) => review.block_hash === hash);
  if (current.length === 0) return "stale";
  const known = current.map((review) => reviewers.find((r) => r.github === review.reviewer && r.domains.includes(domain)));
  if (known.every((reviewer) => !reviewer)) return "unknown_reviewer";
  return known.some((reviewer) => reviewer && !reviewer.revoked_at) ? "valid" : "revoked";
}

/** True when every declared domain has a valid signature: the block may be published. */
export function isSigned(block: SignableBlock, reviewers: readonly Reviewer[]): boolean {
  return block.review_domains.every((domain) => signatureState(block, domain, reviewers) === "valid");
}

/** Production publishes a block only when it is marked published and fully signed. */
export function isPublishable(block: SignableBlock, reviewers: readonly Reviewer[]): boolean {
  return block.status === "published" && isSigned(block, reviewers);
}

/**
 * RN-54 and RN-59 for blocks marked `published`. A revoked signature is a warning: the build unpublishes the
 * block (Veto, RN-54) without blocking unrelated pull requests. Draft blocks need no signature.
 */
export function signatureIssues(file: string, block: SignableBlock, reviewers: readonly Reviewer[], field = "reviews"): Issue[] {
  if (block.status !== "published") return [];
  const issues: Issue[] = [];
  for (const domain of block.review_domains) {
    const state = signatureState(block, domain, reviewers);
    if (state === "missing") issues.push(error(file, "RN-54", `falta assinatura do papel ${domain}`, field));
    if (state === "stale") issues.push(error(file, "RN-59", `a assinatura de ${domain} tem block_hash diferente do hash atual do bloco: o texto mudou depois da revisão`, field));
    if (state === "unknown_reviewer") {
      issues.push(error(file, "RN-59", `a assinatura de ${domain} é de alguém que não está em content/reviewers.yaml com esse domínio`, field));
    }
    if (state === "revoked") issues.push(warning(file, "RN-59", `a assinatura de ${domain} foi retirada (revoked_at): o build não publica este bloco`, field));
  }
  return issues;
}
