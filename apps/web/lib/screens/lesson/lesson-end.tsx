import { Button, buttonClassName } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import Link from "next/link";

/** "Você praticou: …" with the competency names, never a number (RF-54, I48). */
export function Practiced({ practiced }: { practiced: readonly string[] }) {
  return practiced.length > 0 ? <p className="text-xl">Você praticou: {practiced.join(", ")}.</p> : null;
}

/**
 * Fim natural (RF-54, replaces RF-14): what was practiced and an invitation off the screen, the Mission. No XP, no
 * daily cap (CA1, I48), and nothing starts by itself (CA2): the person chooses the Mission or goes back.
 * TODO(J5, J6): new Leaves and the Discovery when the Tree and the Map exist; "Voltar ao Mapa" when /learn is the Map.
 */
export function LessonEnd({ practiced, mission, onMission }: { practiced: readonly string[]; mission: string; onMission: () => void }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-2xl font-semibold">Lição concluída</h2>
      <Practiced practiced={practiced} />
      <Card title="Agora, fora da tela" headingLevel={3}>
        <p className="text-xl">{mission}</p>
      </Card>
      <Button fullWidth onClick={onMission}>
        Ver a missão
      </Button>
      <Link href="/learn" className={buttonClassName("secondary", true)}>
        Voltar para Aprender
      </Link>
      <p className="text-lg">Por hoje está bom? Até a próxima.</p>
    </div>
  );
}
