"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "./navigation";

export function NavigationLinks({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();

  return navigation.map(({ href, label, shortLabel, icon: Icon }) => {
    const active = pathname === href;

    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        aria-label={compact ? label : undefined}
        className={`nav-link ${compact ? "nav-link-mobile" : "nav-link-desktop"}`}
      >
        <Icon size={compact ? 16 : 19} aria-hidden="true" />
        <span>{compact ? shortLabel : label}</span>
      </Link>
    );
  });
}
