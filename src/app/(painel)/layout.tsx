import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <div className="flex min-h-dvh">
    <Sidebar />
    <div className="min-w-0 flex-1">
      <Header />
      <main id="conteudo" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-8">
        {children}
      </main>
      <footer className="mx-auto max-w-7xl px-4 pb-6 sm:px-8">
        <p className="border-t border-white/10 pt-4 text-sm leading-relaxed text-zinc-400">
          Projeto não oficial, sem afiliação com a Rockstar Games. Catálogo de missões com cobertura parcial. Os exemplos fictícios estão identificados.
        </p>
      </footer>
    </div>
  </div>;
}
