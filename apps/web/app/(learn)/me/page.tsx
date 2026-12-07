import { Card } from "@evolum/ui/card";
import { NotebookSection } from "../../../lib/map/notebook-section";
import { CheckIn } from "../../../lib/screens/check-in/check-in";
import { Profiles } from "../../../lib/screens/profiles/profiles";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Eu: check-in (RF-24), Caderno de descobertas (RF-45), device profiles (RF-06), and later preferences and account. Never XP (I48).
 * TODO(E7): account ("Já tenho conta", "Guardar minha árvore"). TODO(E13): preferences and calm mode.
 */
export default function MePage() {
  return (
    <>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="ev-sky grid size-12 shrink-0 place-items-center rounded-2xl">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="#6fe3ff" strokeWidth="2" strokeLinecap="round">
            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
          </svg>
        </span>
        <h1 className="text-3xl font-semibold">Eu</h1>
      </div>
      <CheckIn />
      <NotebookSection />
      <Profiles />
      <Card title="Sua conta" className="ev-glass">
        <p className="text-lg">Entrar com uma conta chega em breve. Por enquanto, tudo fica guardado só neste celular.</p>
      </Card>
    </>
  );
}
