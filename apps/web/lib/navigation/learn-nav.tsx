"use client";

import { BottomNav, type BottomNavLinkProps } from "@evolum/ui/bottom-nav";
import Link from "next/link";
import { usePathname } from "next/navigation";

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
);

const TABS = [
  { href: "/today", label: "Hoje", icon: icon("M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z") },
  { href: "/learn", label: "Mapa", icon: icon("M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7M8 11h7") },
  { href: "/tree", label: "Minha Árvore", icon: icon("M12 21v-6M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8 21h8") },
  { href: "/me", label: "Eu", icon: icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0") },
] as const;

function NavLink({ href, className, children, ...rest }: BottomNavLinkProps) {
  return (
    <Link href={href} className={className} aria-current={rest["aria-current"]}>
      {children}
    </Link>
  );
}

/** The four tabs (RF-07). A Day screen belongs to the Mapa tab (`/learn`, RF-42). */
export function LearnNav() {
  const pathname = usePathname();
  const active = pathname.startsWith("/day/") ? "/learn" : pathname;
  return <BottomNav linkComponent={NavLink} items={TABS.map((tab) => ({ ...tab, current: active === tab.href }))} />;
}
