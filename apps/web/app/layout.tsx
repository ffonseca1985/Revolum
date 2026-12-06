import { SerwistProvider } from "@serwist/turbopack/react";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CareProvider } from "../lib/care/care-provider";
import { HelpButton } from "../lib/care/help-button";
import { DraftBanner } from "../lib/packs/draft-banner";
import "./globals.css";

// RN-65: the tab title never mentions emotion, violence, faith or crisis; it is always "Evolum".
export const metadata: Metadata = {
  title: "Evolum",
  applicationName: "Evolum",
  description: "Uma escola da vida, gratuita, no seu ritmo.",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "Evolum", statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f5f3f",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh antialiased">
        {/* Registered only in production builds; reloadOnOnline would wipe an open help screen. */}
        <SerwistProvider swUrl="/serwist/sw.js" disable={process.env.NODE_ENV !== "production"} cacheOnNavigation={false} reloadOnOnline={false}>
          <CareProvider>
            <header className="sticky top-0 z-30 border-b border-line/40 bg-surface">
              <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-4 py-2">
                <span className="text-xl font-bold text-primary">Evolum</span>
                <HelpButton />
              </div>
              <DraftBanner />
            </header>
            {children}
          </CareProvider>
        </SerwistProvider>
      </body>
    </html>
  );
}
