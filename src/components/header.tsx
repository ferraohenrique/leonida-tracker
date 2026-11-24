import Link from "next/link";
import { Compass } from "lucide-react";
import { SpoilerControl } from "./spoiler-control";
import { MobileNavigation } from "./mobile-navigation";

export function Header() {
  return (
    <header className="bg-[#101119]">
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2 rounded font-bold lg:hidden">
          <Compass size={21} className="text-pink-300" aria-hidden="true" />
          Leonida Tracker
        </Link>
        <span className="hidden text-sm font-medium text-zinc-300 lg:block">Guia de progresso · GTA VI para PS5</span>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-violet-300/25 bg-violet-300/10 px-2.5 py-1 text-sm font-medium text-violet-200">Alpha demonstrativa</span>
          <SpoilerControl />
        </div>
      </div>
      <MobileNavigation />
    </header>
  );
}
