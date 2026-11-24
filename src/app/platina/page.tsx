import type { Metadata } from "next";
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
        description="Experimente o acompanhamento dos requisitos de platina."
      />
      <p className="mt-4 text-sm text-violet-300">Guia demonstrativo · Todos os exemplos são fictícios.</p>
      <GuideSection title="Troféus de exemplo" notes={trophies} />
      <Checklist entries={entries} />
    </>
  );
}
