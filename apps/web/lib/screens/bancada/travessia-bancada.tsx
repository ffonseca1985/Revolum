"use client";

import { useRouter } from "next/navigation";
import { Travessia } from "../start/travessia";
import { DesertReal } from "../world/art/desert-real";
import { WorldScene } from "../world/world";

/** Bancada da proposta 10: the prologue on its own, to see and test it without a new profile. Nothing is stored. */
export function TravessiaBancada() {
  const router = useRouter();
  return (
    <WorldScene sky="dawn" current="/learn" backdrop={<DesertReal seed={21} />}>
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <Travessia onDone={() => router.push("/learn")} />
      </div>
    </WorldScene>
  );
}
