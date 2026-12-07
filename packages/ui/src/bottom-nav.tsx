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
 * Bottom bar with icon and label always visible and 48 px targets (RF-07).
 */
export function BottomNav({ items, linkComponent: LinkComponent }: BottomNavProps) {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-[#d9e2da] bg-[#fffdf8] pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_20px_-18px_rgb(20_32_58/0.45)] min-[64rem]:inset-s-0 min-[64rem]:inset-e-auto min-[64rem]:top-[var(--site-header-row,4rem)] min-[64rem]:w-40 min-[64rem]:border-t-0 min-[64rem]:border-e min-[64rem]:shadow-none"
    >
      <ul className="mx-auto flex max-w-xl items-stretch gap-1 px-2 py-1.5 min-[64rem]:flex-col min-[64rem]:gap-2 min-[64rem]:px-2 min-[64rem]:pt-4">
        {items.map((item) => (
          <li key={item.href} className="min-w-0 flex-1">
            <LinkComponent
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={
                "flex h-full min-h-touch flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 text-center text-xs leading-tight min-[64rem]:flex-row min-[64rem]:justify-start min-[64rem]:gap-2 min-[64rem]:px-2 min-[64rem]:text-start min-[64rem]:text-sm " +
                (item.current ? "font-bold text-primary min-[64rem]:bg-primary-soft" : "font-medium text-muted hover:bg-canvas hover:text-ink")
              }
            >
              <span
                aria-hidden="true"
                className={
                  "grid h-7 w-12 shrink-0 place-items-center rounded-full min-[64rem]:w-6 " + (item.current ? "bg-primary-soft" : "")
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
