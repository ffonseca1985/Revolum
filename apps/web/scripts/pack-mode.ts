/** RF-37: true only for preview builds. The default is production (no draft), the conservative side. */
export function includeDraft({ argv, env }: { argv: readonly string[]; env: Readonly<Record<string, string | undefined>> }): boolean {
  if (env.VERCEL_ENV === "production") return false;
  return argv.includes("--preview") || env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "development" || env.EVOLUM_INCLUDE_DRAFT === "1";
}
