import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AchievementProvider } from "@/achievements/context";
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
            {children}
          </AchievementProvider>
        </ProgressProvider>
      </body>
    </html>
  );
}
