import { LearnList } from "../../../lib/screens/learn/learn-list";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/** Aprender (RF-09): every Day of the Trilha ativa, in order. Every Day opens (I1). */
export default function LearnPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Aprender</h1>
      <LearnList />
    </>
  );
}
