import Link from "next/link";
import { Compass } from "lucide-react";
import { NavigationLinks } from "./navigation-links";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-white/10 bg-[#101119] px-5 py-7 lg:flex">
      <Link href="/" className="flex items-center gap-3 rounded-lg font-bold tracking-tight">
        <span className="grid size-10 place-items-center rounded-xl bg-pink-400/15 text-pink-300">
          <Compass size={22} aria-hidden="true" />
        </span>
        Leonida Tracker
      </Link>
      <nav aria-label="Navegação principal" className="mt-12 flex flex-col gap-1.5">
        <NavigationLinks />
      </nav>
      <p className="mt-auto border-t border-white/10 pt-5 text-sm text-zinc-400">
        Guia para GTA VI · PS5
      </p>
    </aside>
  );
}
