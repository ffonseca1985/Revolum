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

/** Bottom bar with icon and label always visible and 48 px targets (RF-07). */
export function BottomNav({ items, linkComponent: LinkComponent }: BottomNavProps) {
  return (
    <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-20 border-t border-line/40 bg-surface pb-[env(safe-area-inset-bottom)]">
      <ul className="mx-auto flex max-w-xl">
        {items.map((item) => (
          <li key={item.href} className="flex-1">
            <LinkComponent
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={
                "flex min-h-touch flex-col items-center justify-center gap-0.5 px-1 py-2 text-sm " +
                (item.current ? "font-bold text-primary" : "text-muted hover:text-ink")
              }
            >
              <span aria-hidden="true" className="size-6">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </LinkComponent>
          </li>
        ))}
      </ul>
    </nav>
  );
}
