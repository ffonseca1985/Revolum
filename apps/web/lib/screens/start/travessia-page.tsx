"use client";

import { useRouter } from "next/navigation";
import { writePrefs } from "../../local/profile-db";
import { useActiveProfile } from "../../local/use-active-profile";
import { DesertReal } from "../world/art/desert-real";
import { WorldScene } from "../world/world";
import { Travessia } from "./travessia";

/**
 * A travessia como começo do jogo (fundador, 13/12/2026: "isso não deveria ser quando eu começo o jogo, a primeira
 * fase?"). The first visit to the Mapa comes here; "Atravessar" or "Pular" mark it seen on this device and go to
 * Casa. It can be seen again from "O que fazer agora". Nothing else is stored.
 */
export function TravessiaPage() {
  const router = useRouter();
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : null;
  const done = () => {
    void (async () => {
      if (profileId) await writePrefs(profileId, { travessia_seen: true });
      router.push("/learn");
    })();
  };
  return (
    <WorldScene sky="dawn" current="/learn" backdrop={<DesertReal seed={21} />}>
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <Travessia onDone={done} />
      </div>
    </WorldScene>
  );
}
