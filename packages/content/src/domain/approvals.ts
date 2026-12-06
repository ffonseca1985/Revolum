import { error, type Issue } from "./issues.ts";
import type { Approvals, Reviewer } from "./schemas.ts";

/**
 * Check `review-approvals` (RN-59 b and c, N4). For each changed block, every review domain needs the approval
 * of a Reviewer of that domain: a GitHub review by an account listed in reviewers.yaml, or the F-19 evidence in
 * content/approvals/{pr}.yaml. A change request left open by a Reviewer with Veto (`jewish`, RN-54) fails the
 * check when the pull request touches a block that requires `jewish`.
 */

export interface ChangedBlock {
  readonly file: string;
  readonly block_hash: string;
  readonly review_domains: readonly string[];
}

export interface PullRequestReview {
  readonly login: string;
  readonly state: "APPROVED" | "CHANGES_REQUESTED" | "COMMENTED" | "DISMISSED" | "PENDING";
  /** ISO time; reviews are applied in this order. */
  readonly submitted_at: string;
}

/** Domains whose Reviewer holds the Veto (RN-54). */
const VETO_DOMAINS = ["jewish"];

/** Last decisive state of each account: a later COMMENTED does not undo an approval or a change request. */
export function latestStates(reviews: readonly PullRequestReview[]): Map<string, PullRequestReview["state"]> {
  const states = new Map<string, PullRequestReview["state"]>();
  for (const review of [...reviews].sort((a, b) => a.submitted_at.localeCompare(b.submitted_at))) {
    if (review.state === "APPROVED" || review.state === "CHANGES_REQUESTED" || review.state === "DISMISSED") states.set(review.login, review.state);
  }
  return states;
}

export function evaluateReviewApprovals(input: {
  readonly blocks: readonly ChangedBlock[];
  readonly reviews: readonly PullRequestReview[];
  readonly reviewers: readonly Reviewer[];
  readonly evidence: readonly Approvals[];
}): Issue[] {
  const states = latestStates(input.reviews);
  const active = (reviewer: Reviewer | undefined, domain: string) => Boolean(reviewer && !reviewer.revoked_at && reviewer.domains.includes(domain as never));
  const byAccount = (login: string) => input.reviewers.find((r) => r.github === login);
  const byNameOrAccount = (who: string) => input.reviewers.find((r) => r.github === who || r.name === who);
  const issues: Issue[] = [];

  for (const block of input.blocks) {
    for (const domain of block.review_domains) {
      const viaGithub = [...states].some(([login, state]) => state === "APPROVED" && active(byAccount(login), domain));
      const viaEvidence = input.evidence.some((file) =>
        file.approvals.some((a) => a.block_hash === block.block_hash && a.domain === domain && active(byNameOrAccount(a.reviewer), domain)),
      );
      if (!viaGithub && !viaEvidence) {
        issues.push(error(block.file, "RN-59", `falta a aprovação de um Revisor do domínio ${domain} neste PR (GitHub ou evidência em content/approvals/)`, "review_domains"));
      }
    }
    for (const domain of VETO_DOMAINS) {
      if (!block.review_domains.includes(domain)) continue;
      for (const [login, state] of states) {
        if (state === "CHANGES_REQUESTED" && active(byAccount(login), domain)) {
          issues.push(error(block.file, "RN-54", `o Revisor ${login} (${domain}, com Veto) pediu mudanças: o check reprova até ele aprovar`, "review_domains"));
        }
      }
    }
  }
  return issues;
}
