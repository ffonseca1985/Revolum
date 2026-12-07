import type { ComponentType, ReactNode } from "react";

export interface BottomNavItem {
  href: string;
  label: string;
  icon: ReactNode;
  current: boolean;
}

export interface BottomNavLinkProps {
  href: string;
  className: string;
  "aria-current"?: "page" | undefined;
  children: ReactNode;
}

export interface BottomNavProps {
  items: BottomNavItem[];
  /** The app's link component (Next `<Link>`); keeps this package free of `next`. */
  linkComponent: ComponentType<BottomNavLinkProps>;
}

/**
 * Bottom bar with icon and label always visible and 48 px targets (RF-07). A2: solid bar under a line of light; the
 * current tab sits on a lit pill. Only a short press scale moves, and calm mode stops even that.
 */
export function BottomNav({ items, linkComponent: LinkComponent }: BottomNavProps) {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 bg-surface pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_24px_-18px_rgb(20_32_58/0.45)]"
    >
      <div aria-hidden="true" className="h-0.5 bg-linear-to-r from-path-ask-glow via-path-reason-glow to-neon" />
      <ul className="mx-auto flex max-w-xl gap-1 px-1 py-1">
        {items.map((item) => (
          <li key={item.href} className="flex-1">
            <LinkComponent
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={
                "group flex min-h-touch flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 text-center text-sm leading-tight " +
                (item.current ? "bg-mist font-bold text-primary" : "text-muted hover:bg-canvas hover:text-ink")
              }
            >
              <span
                aria-hidden="true"
                className={
                  "grid size-8 place-items-center rounded-full transition-transform duration-(--ev-dur-fast) ease-(--ev-ease) group-active:scale-90 " +
                  (item.current ? "bg-surface shadow-[0_0_0_2px_var(--color-path-mind-glow),0_0_14px_2px_rgb(111_227_255/0.55)]" : "")
                }
              >
                <span className="size-6">{item.icon}</span>
              </span>
              <span>{item.label}</span>
            </LinkComponent>
          </li>
        ))}
      </ul>
    </nav>
  );
}
