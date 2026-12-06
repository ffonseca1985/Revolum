/**
 * Check `review-approvals` (RN-59 b and c, RN-54 Veto). Runs in CI on pull requests that touch content/.
 * For every `published` block in a changed file, each review domain needs an approval by an active Reviewer of
 * that domain (GitHub review or F-19 evidence in content/approvals/{pr}.yaml). Drafts need no approval: the build
 * never publishes them.
 *
 * Environment: GITHUB_TOKEN, GITHUB_REPOSITORY (owner/name), PR_NUMBER, BASE_REF (e.g. origin/master).
 */
import { execFileSync } from "node:child_process";
import { runContentCheck } from "@evolum/content";
import { blockHash, evaluateReviewApprovals, type PullRequestReview } from "@evolum/content/domain";
import { readContent, report, signedBlocks, today } from "./content-io.ts";

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`variável de ambiente ${name} ausente`);
  return value;
}

async function fetchReviews(repository: string, pr: number, token: string): Promise<PullRequestReview[]> {
  const reviews: PullRequestReview[] = [];
  for (let page = 1; ; page++) {
    const response = await fetch(`https://api.github.com/repos/${repository}/pulls/${pr}/reviews?per_page=100&page=${page}`, {
      headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error(`GitHub respondeu ${response.status} ao listar as revisões do PR ${pr}`);
    const batch = (await response.json()) as { user: { login: string } | null; state: PullRequestReview["state"]; submitted_at: string | null }[];
    for (const r of batch) if (r.user && r.submitted_at) reviews.push({ login: r.user.login, state: r.state, submitted_at: r.submitted_at });
    if (batch.length < 100) return reviews;
  }
}

const pr = Number(env("PR_NUMBER"));
const changed = new Set(
  execFileSync("git", ["diff", "--name-only", `${env("BASE_REF")}...HEAD`], { encoding: "utf8" })
    .split("\n")
    .filter((file) => file.startsWith("content/")),
);

const check = runContentCheck({ content: readContent(), ui: [], today: today(), contentChanged: true });
const blocks = signedBlocks(check.model)
  .filter((block) => changed.has(block.file) && block.value.status === "published")
  .map((block) => ({ file: block.label, block_hash: blockHash(block.value), review_domains: block.value.review_domains }));

if (blocks.length === 0) {
  console.log("Nenhum bloco publicado mudou neste PR: nada a aprovar.");
} else {
  const reviews = await fetchReviews(env("GITHUB_REPOSITORY"), pr, env("GITHUB_TOKEN"));
  const issues = evaluateReviewApprovals({
    blocks,
    reviews,
    reviewers: check.model.reviewers,
    evidence: check.model.approvals.filter((file) => file.pr === pr),
  });
  process.exitCode = report(issues) ? 1 : 0;
}
