import Link from "next/link";
import { Compass, EyeOff } from "lucide-react";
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
        <p className="flex items-center gap-2 text-sm text-zinc-300">
          <EyeOff size={17} className="text-violet-300" aria-hidden="true" />
          Controle de spoilers <span className="text-zinc-400">· Em desenvolvimento</span>
        </p>
      </div>
      <MobileNavigation />
    </header>
  );
}
