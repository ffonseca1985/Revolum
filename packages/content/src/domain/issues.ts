/**
 * Findings of the content pipeline. Messages are in Portuguese and name file, field and rule (RF-36 CA1),
 * e.g. "content/days/renovar-a-mente/03.yaml: campo review_domains: falta o domínio mental_health (regra RN-54)".
 */
export interface Issue {
  readonly level: "error" | "warning";
  readonly file: string;
  readonly field?: string;
  /** Spec code: RN-54, RN-101.3, I21, RF-23... "schema" for plain Zod failures. */
  readonly rule: string;
  readonly message: string;
}

export function error(file: string, rule: string, message: string, field?: string): Issue {
  return field === undefined ? { level: "error", file, rule, message } : { level: "error", file, field, rule, message };
}

export function warning(file: string, rule: string, message: string, field?: string): Issue {
  return field === undefined ? { level: "warning", file, rule, message } : { level: "warning", file, field, rule, message };
}

export function formatIssue(issue: Issue): string {
  const field = issue.field ? `campo ${issue.field}: ` : "";
  const prefix = issue.level === "warning" ? "aviso: " : "";
  return `${issue.file}: ${prefix}${field}${issue.message} (regra ${issue.rule})`;
}

export function hasErrors(issues: readonly Issue[]): boolean {
  return issues.some((issue) => issue.level === "error");
}

/** Drops a plain schema error when a named rule already reported the same file and field (or a parent or child of it). */
export function dedupeSchemaIssues(issues: readonly Issue[]): Issue[] {
  const named = issues.filter((i) => i.rule !== "schema");
  const related = (a: string, b: string) => a === b || (a !== "" && b !== "" && (a.startsWith(`${b}.`) || b.startsWith(`${a}.`)));
  return issues.filter((i) => i.rule !== "schema" || !named.some((n) => n.file === i.file && related(n.field ?? "", i.field ?? "")));
}
