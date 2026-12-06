import Link from "next/link";
import { dayHref, PATH_DAYS } from "../../../lib/path/days";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Aprender (RF-09): every Day of the path, in order. Every Day opens (I1).
 * TODO(E6): title, axes and state (not started, in progress, done) from the pack manifest and IndexedDB.
 */
export default function LearnPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Aprender</h1>
      <p className="text-lg">Trilha Renovar a Mente. Todos os Dias abrem, na ordem que você quiser.</p>
      <ol className="flex flex-col gap-2">
        {PATH_DAYS.map((day) => (
          <li key={day}>
            <Link
              href={dayHref(day)}
              className="flex min-h-touch items-center justify-between rounded-xl border border-line/40 bg-surface px-4 py-3 text-lg hover:bg-primary-soft"
            >
              <span className="font-semibold">Dia {day}</span>
              <span className="text-base text-muted">Em breve</span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
