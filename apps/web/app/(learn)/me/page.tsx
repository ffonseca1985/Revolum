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
    <div className="learn-columns flex flex-col gap-5">
      <div className="border-b border-[#ceddd3] pb-4">
        <h1 className="editorial-title text-[#183c32]">Eu</h1>
      </div>
      <CheckIn />
      <NotebookSection />
      <Profiles />
      <Card title="Sua conta" className="ev-glass">
        <p className="text-lg">Entrar com uma conta chega em breve. Por enquanto, tudo fica guardado só neste celular.</p>
      </Card>
    </div>
  );
}
