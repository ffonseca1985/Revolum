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
  themeColor: "#153a31",
};

/** The seed of light, drawn in the same paper palette as the Mapa. */
function BrandMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" className="site-brand__mark">
      <rect x=".5" y=".5" width="35" height="35" rx="11" fill="#21493d" stroke="#52786a" />
      <path d="M18 27v-9m0 4C12 21 9 17 8 12c6 0 9 3 10 10Zm0-3c2-5 6-8 11-8-1 5-5 8-11 8Z" fill="none" stroke="#e0ebc9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18.5" cy="9.5" r="2" fill="#f3d299" />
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
            <header className="site-header">
              <div className="site-header__row">
                <span className="site-brand">
                  <BrandMark />
                  <span className="brand-name">Evolum</span>
                </span>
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
