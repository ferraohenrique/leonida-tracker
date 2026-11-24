import type { Metadata } from "next";
import { TrophyList } from "@/components/trophy-list";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { GuideSection } from "@/components/guide-section";
import { trophies } from "@/progress/guide";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Guia de platina | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.category === "trophy");

export default function Page() {
  return (
    <>
      <PageHeading
        title="Guia de platina"
        description="Acompanhe as conquistas do jogo-base no PS5 e consulte o roteiro para a platina."
      />
      <TrophyList />
      <details className="mt-8">
        <summary className="cursor-pointer rounded-lg p-2 text-sm font-semibold text-violet-200">Guia e checklist demonstrativos</summary>
        <GuideSection title="Troféus de exemplo" notes={trophies} />
        <Checklist entries={entries} />
      </details>
    </>
  );
}
