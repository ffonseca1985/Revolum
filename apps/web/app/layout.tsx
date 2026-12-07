import { SerwistProvider } from "@serwist/turbopack/react";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CareProvider } from "../lib/care/care-provider";
import { HelpButton } from "../lib/care/help-button";
import { CalmMode } from "../lib/navigation/calm-mode";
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
  themeColor: "#ffffff",
};

/** Small static mark: a seed of light with one orbit (decorative; the name beside it is the text). */
function BrandMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
      <circle cx="16" cy="16" r="15" fill="#101a33" />
      <ellipse cx="16" cy="16" rx="11" ry="5" fill="none" stroke="#6fe3ff" strokeWidth="1.5" transform="rotate(-24 16 16)" />
      <circle cx="16" cy="16" r="5" fill="#ffb547" />
      <circle cx="25" cy="12" r="1.6" fill="#86d1a8" />
    </svg>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh antialiased">
        {/* Registered only in production builds; reloadOnOnline would wipe an open help screen. */}
        <SerwistProvider swUrl="/serwist/sw.js" disable={process.env.NODE_ENV !== "production"} cacheOnNavigation={false} reloadOnOnline={false}>
          <CareProvider>
            {/* Calm mode on every screen, the entry and offline included (I28, RNF-18 item 9). */}
            <CalmMode />
            {/* Solid and still: the header never animates, and the help button lives outside the animated content (RNF-18 item 2). */}
            <header className="sticky top-0 z-30 bg-surface shadow-[0_10px_24px_-18px_rgb(20_32_58/0.45)]">
              <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-4 py-2">
                {/* On a phone only the mark shows, so the help button keeps the room it needs with large text (A++). */}
                <span className="flex items-center gap-2 text-xl font-bold text-ink">
                  <BrandMark />
                  <span className="sr-only min-[26rem]:not-sr-only">Evolum</span>
                </span>
                <HelpButton />
              </div>
              <div aria-hidden="true" className="h-0.5 bg-linear-to-r from-neon via-path-reason-glow to-path-ask-glow" />
              <DraftBanner />
            </header>
            {children}
          </CareProvider>
        </SerwistProvider>
      </body>
    </html>
  );
}
