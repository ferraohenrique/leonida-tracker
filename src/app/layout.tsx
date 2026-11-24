import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AchievementProvider } from "@/achievements/context";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { ProgressProvider } from "@/progress/progress-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leonida Tracker",
  description: "Alpha demonstrativa e não oficial de um guia de progresso e platina de GTA VI para PS5.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-lg focus:bg-[#302035] focus:px-4 focus:py-2">
          Pular para o conteúdo
        </a>
        <ProgressProvider>
          <AchievementProvider>
            <div className="flex min-h-dvh">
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
            </div>
          </AchievementProvider>
        </ProgressProvider>
      </body>
    </html>
  );
}
