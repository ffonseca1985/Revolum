import { notFound } from "next/navigation";
import { parseDayParam, PATH_DAYS } from "../../../../lib/path/days";
import { DayScreen } from "../../../../lib/screens/day/day-screen";

// Static shell (§8.6): /day/1 to /day/21 are generated at build time, published or not (RF-09 CA3).
export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams() {
  return PATH_DAYS.map((day) => ({ n: String(day) }));
}

export default async function DayPage({ params }: { params: Promise<{ n: string }> }) {
  const day = parseDayParam((await params).n);
  if (day === null) notFound();
  return <DayScreen day={day} />;
}
