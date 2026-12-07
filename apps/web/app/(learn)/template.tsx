import type { ReactNode } from "react";

/*
 * A template mounts again on every navigation, so each screen of the learner area enters with a short depth move
 * (`ev-enter`: transform only, CSS only, no JS). The header with "Preciso de ajuda agora" is outside it and never waits (RNF-18).
 */
export default function LearnTemplate({ children }: { children: ReactNode }) {
  return <div className="ev-enter flex flex-col gap-6">{children}</div>;
}
