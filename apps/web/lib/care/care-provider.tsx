"use client";

import { HistorylessOverlay } from "@evolum/ui/historyless-overlay";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { HelpScreen, LeaveNowButton } from "../screens/help/help-screen";
import type { HelpSection } from "./contacts";

export interface OpenHelpOptions {
  /** RF-23 CA6. Kept only in memory, never in the URL. */
  section?: HelpSection;
}

interface CareContextValue {
  openHelp: (options?: OpenHelpOptions) => void;
}

const CareContext = createContext<CareContextValue | null>(null);

/** Opens the help overlay from anywhere in the app. */
export function useCare(): CareContextValue {
  const value = useContext(CareContext);
  if (!value) throw new Error("useCare must be used inside <CareProvider>.");
  return value;
}

type HelpState = { open: false } | { open: true; section: HelpSection | undefined };

/**
 * Owns the help overlay (RF-23). The overlay is a screen state: opening it changes neither the URL nor
 * the history (CA5), and its parameters live only in this component's memory (CA6).
 */
export function CareProvider({ children }: { children: ReactNode }) {
  const [help, setHelp] = useState<HelpState>({ open: false });
  const openHelp = useCallback((options?: OpenHelpOptions) => setHelp({ open: true, section: options?.section }), []);
  const close = useCallback(() => setHelp({ open: false }), []);
  const value = useMemo(() => ({ openHelp }), [openHelp]);

  return (
    <CareContext.Provider value={value}>
      {children}
      <HistorylessOverlay open={help.open} onClose={close} title="Preciso de ajuda agora" actions={<LeaveNowButton />}>
        {help.open ? <HelpScreen section={help.section} onShowViolence={() => setHelp({ open: true, section: "violencia" })} /> : null}
      </HistorylessOverlay>
    </CareContext.Provider>
  );
}
