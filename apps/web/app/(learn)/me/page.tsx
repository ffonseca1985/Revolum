import { Card } from "@evolum/ui/card";
import { CheckIn } from "../../../lib/screens/check-in/check-in";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Eu: check-in (RF-24), and later preferences, profiles and account.
 * TODO(E7): account ("Já tenho conta", "Guardar minha árvore"). TODO(E13): preferences and calm mode.
 */
export default function MePage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Eu</h1>
      <CheckIn />
      <Card title="Sua conta">
        <p className="text-lg">Entrar com uma conta chega em breve. Por enquanto, tudo fica guardado só neste celular.</p>
      </Card>
    </>
  );
}
