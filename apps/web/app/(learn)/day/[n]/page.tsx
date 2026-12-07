import { notFound } from "next/navigation";
import { DAY_ROUTES, parseDayParam } from "../../../../lib/path/days";
import { DayScreen } from "../../../../lib/screens/day/day-screen";

// Static shell (§8.6): /day/1 to /day/MAX_DAY_NUMBER (30) are generated at build time, published or not (RF-09 CA3).
// The Trilha is state of the profile, never a segment (RN-111): the same route serves every Trilha.
export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams() {
  return DAY_ROUTES.map((day) => ({ n: String(day) }));
}

export default async function DayPage({ params }: { params: Promise<{ n: string }> }) {
  const day = parseDayParam((await params).n);
  if (day === null) notFound();
  return <DayScreen day={day} />;
}
