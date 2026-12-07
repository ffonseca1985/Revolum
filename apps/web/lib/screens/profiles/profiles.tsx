"use client";

import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { useEffect, useId, useState, type FormEvent } from "react";
import { createProfile, listProfiles, switchProfile, type DeviceProfile } from "../../local/meta-db";
import { useActiveProfile } from "../../local/use-active-profile";

/**
 * Profiles of this device (RF-06, without PIN until E12): each one has its own database, so switching shows nothing
 * of the other (CA1). No "family profile" shows another adult's data (CA4).
 */
export function Profiles() {
  const active = useActiveProfile();
  const [profiles, setProfiles] = useState<DeviceProfile[]>([]);
  const [nickname, setNickname] = useState("");
  const fieldId = useId();

  useEffect(() => {
    let alive = true;
    void listProfiles().then((list) => alive && setProfiles(list));
    return () => {
      alive = false;
    };
  }, [active.status]);

  if (active.status !== "ready") return null;
  const activeId = active.profile?.profile_id;

  const create = async (event: FormEvent) => {
    event.preventDefault();
    const name = nickname.trim();
    if (!name) return;
    // A new profile declares its own age before its first lesson (RF-04).
    await createProfile(name, false);
    location.reload();
  };

  return (
    <Card title="Perfis deste celular" className="ev-glass">
      {profiles.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {profiles.map((profile) => (
            <li key={profile.profile_id}>
              {profile.profile_id === activeId ? (
                <p className="flex min-h-touch items-center gap-3 rounded-xl border-2 border-primary bg-primary-soft px-4 py-3 text-lg font-semibold">
                  <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-primary shadow-[0_0_0_3px_var(--color-path-mind-glow)]" />
                  {profile.nickname} (em uso)
                </p>
              ) : (
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => void switchProfile(profile.profile_id).then(() => location.reload())}
                >
                  Usar o perfil {profile.nickname}
                </Button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-lg">Ainda não há perfil. Ele é criado quando você começa o Dia 1.</p>
      )}
      <form className="flex flex-col gap-2" onSubmit={(e) => void create(e)}>
        <label htmlFor={fieldId} className="text-lg">
          Nome do novo perfil
        </label>
        <input
          id={fieldId}
          value={nickname}
          maxLength={30}
          autoComplete="off"
          onChange={(e) => setNickname(e.target.value)}
          className="min-h-touch rounded-xl border-2 border-line bg-surface px-4 py-3 text-lg focus-visible:border-focus"
        />
        <Button type="submit" variant="secondary" fullWidth disabled={!nickname.trim()}>
          Criar outro perfil
        </Button>
      </form>
    </Card>
  );
}
