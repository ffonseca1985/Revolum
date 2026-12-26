"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * /rua is now the Mapa itself (fundador, 24/12/2026: "tem que ser um ambiente só"): the round street is the Mapa
 * zoomed in, at /learn. Old links land there.
 */
export function StreetPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/learn");
  }, [router]);
  return <p className="text-muted">Abrindo o Mapa…</p>;
}
