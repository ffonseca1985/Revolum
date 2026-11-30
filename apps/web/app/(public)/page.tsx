import { StatusMessage } from "@evolum/ui/status-message";

// Static page: no user data, no session read.
export const dynamic = "error";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl items-center justify-center px-6 py-12">
      <StatusMessage title="Evolum em construção">
        <p>Estamos preparando o Evolum. Em breve você poderá aprender um pouco a cada dia, no seu ritmo.</p>
      </StatusMessage>
    </main>
  );
}
