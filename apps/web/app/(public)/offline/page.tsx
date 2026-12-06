import { buttonClassName } from "@evolum/ui/button";
import Link from "next/link";

// Offline fallback served by the service worker for pages it has not stored (RF-30 CA2).
export const dynamic = "error";

export default function OfflinePage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 px-5 py-10">
      <h1 className="text-3xl font-semibold">Sem internet</h1>
      <p className="text-lg">Você pode continuar; vamos salvar quando voltar. O botão de ajuda funciona sem internet.</p>
      <Link href="/today" className={buttonClassName("primary", true)}>
        Ir para Hoje
      </Link>
    </main>
  );
}
