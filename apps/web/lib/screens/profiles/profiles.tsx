"use client";

import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { useEffect, useId, useState, type FormEvent } from "react";
import { createProfile, listProfiles, switchProfile, type DeviceProfile } from "../../local/meta-db";
import { readProgress } from "../../local/profile-db";
import { useActiveProfile } from "../../local/use-active-profile";

/** XP in "Eu" (RN-11): never on Hoje; hidden in calm mode. For the Visitor, kept on this phone (RF-14 CA2). */
export function LocalXp() {
  const active = useActiveProfile();
  const [xp, setXp] = useState<number | null>(null);
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : null;
  useEffect(() => {
    if (!profileId) return;
    let alive = true;
    void readProgress(profileId).then((progress) => alive && setXp(progress.xp.balance));
    return () => {
      alive = false;
    };
  }, [profileId]);
  if (xp === null || active.status !== "ready" || active.prefs?.calm_mode) return null;
  return (
    <Card title="Seu XP">
      <p className="text-lg">{xp} XP guardado neste celular.</p>
    </Card>
  );
}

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
    <Card title="Perfis deste celular">
      {profiles.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {profiles.map((profile) => (
            <li key={profile.profile_id}>
              {profile.profile_id === activeId ? (
                <p className="min-h-touch rounded-xl border-2 border-primary px-4 py-3 text-lg font-semibold">{profile.nickname} (em uso)</p>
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
          className="min-h-touch rounded-xl border-2 border-line bg-surface px-4 py-3 text-lg"
        />
        <Button type="submit" variant="secondary" fullWidth disabled={!nickname.trim()}>
          Criar outro perfil
        </Button>
      </form>
    </Card>
  );
}
