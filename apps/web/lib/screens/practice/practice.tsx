"use client";

import { practicableCompetencies } from "@evolum/learning/domain";
import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { useEffect, useState } from "react";
import { uuidv7 } from "../../local/ids";
import { readProgress, type ProgressCache, type ReviewPlan } from "../../local/profile-db";
import { useActiveProfile } from "../../local/use-active-profile";
import { ReviewSession } from "../lesson/review-session";

/**
 * Praticar (RF-16, RN-29a): a standalone review of a reviewable competency already practiced. A competency that is
 * not reviewable never shows here (RN-29, N5). A screen state of the "Minha Árvore" tab, never a route.
 */
export function Practice() {
  const active = useActiveProfile();
  const profileId = active.status === "ready" ? (active.profile?.profile_id ?? null) : null;
  const calm = active.status === "ready" ? (active.prefs?.calm_mode ?? false) : false;
  const [progress, setProgress] = useState<ProgressCache | null>(null);
  const [plan, setPlan] = useState<ReviewPlan | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!profileId) return;
    let alive = true;
    void readProgress(profileId).then((value) => alive && setProgress(value));
    return () => {
      alive = false;
    };
  }, [profileId, version]);

  if (!profileId || !progress) return null;
  const competencies = practicableCompetencies(Object.values(progress.competencies)).filter((c) => (progress.review_sources[c.code] ?? []).length > 0);

  if (plan) {
    return (
      <Card title={`Praticar: ${progress.labels[plan.competency] ?? plan.competency}`}>
        <ReviewSession
          profileId={profileId}
          plan={plan}
          calm={calm}
          onDone={() => {
            setPlan(null);
            setVersion(version + 1);
          }}
        />
      </Card>
    );
  }

  if (competencies.length === 0) return null;
  return (
    <Card title="Praticar">
      <p className="text-lg">Escolha o que quer revisar.</p>
      <ul className="flex flex-col gap-2">
        {competencies.map((competency) => {
          const sources = progress.review_sources[competency.code] ?? [];
          return (
            <li key={competency.code}>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => {
                  const id = uuidv7();
                  const source = sources[Number.parseInt(id.slice(-4), 16) % sources.length];
                  if (source) setPlan({ competency: competency.code, source });
                }}
              >
                {progress.labels[competency.code] ?? competency.code}
              </Button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
