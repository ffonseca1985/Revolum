"use client";

import { Card } from "@evolum/ui/card";

/**
 * Screen of one Day (`/day/[n]`). E5 ships the empty shell: without a pack the Day shows "Em breve"
 * (RF-09 CA2 and CA3). A Day without a pack is not blocked: it does not exist yet.
 *
 * TODO(E6): look up the Day in the pack manifest stored on the device; when a pack exists, render the
 * lesson player here instead of the "Em breve" card. Lesson states (story, faith practice, check-in,
 * close the day) stay screen states of this route: never new segments, query strings or fragments (§8.6).
 */
export function DayScreen({ day }: { day: number }) {
  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-3xl font-semibold">Dia {day}</h1>
      <Card title="Em breve">
        <p className="text-lg">Este Dia ainda está sendo preparado. Quando ficar pronto, ele aparece aqui.</p>
      </Card>
    </div>
  );
}
