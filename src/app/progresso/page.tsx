import type { Metadata } from "next";
import { CompletionList } from "@/components/completion-list";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { GuideSection } from "@/components/guide-section";
import { completion } from "@/progress/guide";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Conclusão 100% | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.indicators.includes("completion") || entry.category === "collectible");

export default function Page() {
  return (
    <>
      <PageHeading
        title="Conclusão 100%"
        description="Registre manualmente as metas do checklist de conclusão do jogo."
      />
      <CompletionList />
      <details className="mt-8">
        <summary className="cursor-pointer rounded-lg p-2 text-sm font-semibold text-violet-200">Guia e checklist demonstrativos</summary>
        <GuideSection title="Requisitos de conclusão" notes={completion} />
        <Checklist entries={entries} />
      </details>
    </>
  );
}
