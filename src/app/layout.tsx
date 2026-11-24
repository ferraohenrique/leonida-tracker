import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { ProgressProvider } from "@/progress/progress-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leonida Tracker",
  description: "Seu guia de progresso e platina de GTA VI.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-lg focus:bg-[#302035] focus:px-4 focus:py-2">
          Pular para o conteúdo
        </a>
        <ProgressProvider>
          <div className="flex min-h-dvh">
            <Sidebar />
            <div className="min-w-0 flex-1">
              <Header />
              <main id="conteudo" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-8">
                {children}
              </main>
            </div>
          </div>
        </ProgressProvider>
      </body>
    </html>
  );
}
