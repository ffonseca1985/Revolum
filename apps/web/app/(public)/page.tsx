import Link from "next/link";
import { ENTRY_LINES, ENTRY_TITLE } from "../../lib/copy/entry";
import { EntryWorld } from "../../lib/screens/entry/entry-world";
import { StartButton } from "../../lib/screens/start/start-button";

// Entry screen (RF-01). Static page generated at build time; the server reads no session (CA4).
export const dynamic = "error";

export default function EntryPage() {
  const [purpose, identity, ...commitments] = ENTRY_LINES;
  return (
    <main className="entry-main ev-enter">
      <EntryWorld>
      <div className="entry-world__card">
        <h1 className="editorial-title text-[#183c32]">{ENTRY_TITLE}</h1>
        <div className="flex flex-col gap-2 leading-snug">
          <p className="text-lg">{purpose}</p>
          <p className="text-base text-muted">{identity}</p>
        </div>
        <StartButton />
        <Link href="/me" className="inline-flex min-h-[48px] items-center justify-center self-center px-3 text-base font-semibold text-primary underline underline-offset-4">
          Já tenho conta
        </Link>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[#d8e3d9] pt-3 text-sm text-muted">
          {commitments.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </div>
      </EntryWorld>
    </main>
  );
}
