import { buttonClassName } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import Link from "next/link";
import { dayHref } from "../../../lib/path/days";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Hoje (RF-08). E5 ships the skeleton.
 * TODO(E6): suggest the next Day not done (RN-26), the Mission in progress and the optional block.
 * TODO(E13): weekly consistency (RF-26). Never XP, lost days, delay or countdown here (CA1, CA2).
 */
export default function TodayPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Olá!</h1>
      <Link href={dayHref(1)} className={buttonClassName("primary", true)}>
        Ir para o Dia 1
      </Link>
      <Card title="Seu ritmo">
        <p className="text-lg">Aqui você vai ver em quantos dias praticou nesta semana.</p>
      </Card>
    </>
  );
}
