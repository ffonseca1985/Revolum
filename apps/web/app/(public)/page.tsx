import { buttonClassName } from "@evolum/ui/button";
import { SkyHero } from "@evolum/ui/sky-hero";
import Link from "next/link";
import { ENTRY_LINES } from "../../lib/copy/entry";
import { StartButton } from "../../lib/screens/start/start-button";

// Entry screen (RF-01). Static page generated at build time; the server reads no session (CA4).
export const dynamic = "error";

export default function EntryPage() {
  return (
    <main className="ev-enter mx-auto flex max-w-xl flex-col gap-8 px-5 py-8">
      <SkyHero>
        <h1 className="text-3xl font-semibold leading-tight">Boas-vindas ao Evolum</h1>
        <div className="flex flex-col gap-3 text-lg">
          {ENTRY_LINES.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </SkyHero>
      <div className="flex flex-col gap-3">
        <StartButton />
        {/* TODO(E7): "Já tenho conta" opens the sign-in. Until then it leads to "Eu", which says so. */}
        <Link href="/me" className={buttonClassName("secondary", true)}>
          Já tenho conta
        </Link>
      </div>
    </main>
  );
}
