"use client";

import { buttonClassName } from "@evolum/ui/button";
import Link from "next/link";
import { useActiveProfile } from "../../local/use-active-profile";

/**
 * "Experimentar uma situação" (RF-02; D1 da proposta de 12/12/2026): (1) 18+ declaration, (2) onboarding screen 1, (3) Day 1. Both screens live in the Day
 * screen, so a direct link to any Day also passes through them. Someone who already declared goes to Hoje.
 */
export function StartButton() {
  const active = useActiveProfile();
  const declared = active.status === "ready" && Boolean(active.profile?.adult_declared_at);
  return (
    <Link href={declared ? "/today" : "/day/1"} className={`${buttonClassName("primary", true)} ev-raised`}>
      Experimentar uma situação
    </Link>
  );
}
