import { Card } from "@evolum/ui/card";
import { NotebookSection } from "../../../lib/map/notebook-section";
import { CheckIn } from "../../../lib/screens/check-in/check-in";
import { KeptSayingsSection } from "../../../lib/screens/kept-sayings/kept-sayings-section";
import { MeWorld } from "../../../lib/screens/me/me-world";
import { Profiles } from "../../../lib/screens/profiles/profiles";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Eu: check-in (RF-24), Caderno de descobertas (RF-45), device profiles (RF-06), and later preferences and account. Never XP (I48).
 * TODO(E7): account ("Já tenho conta", "Guardar minha árvore"). TODO(E13): preferences and calm mode.
 */
export default function MePage() {
  return (
    <MeWorld
      left={
        <>
          <CheckIn />
          <Card title="Sua conta">
            <p className="text-lg">Entrar com uma conta chega em breve. Por enquanto, tudo fica guardado só neste celular.</p>
          </Card>
        </>
      }
      right={
        <>
          <NotebookSection />
          <KeptSayingsSection />
          <Profiles />
        </>
      }
    />
  );
}
