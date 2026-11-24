import type { Metadata } from "next";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { GuideSection } from "@/components/guide-section";
import { campaign } from "@/progress/guide";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Guia da campanha | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.indicators.includes("campaign"));

export default function Page() {
  return (
    <>
      <PageHeading
        title="Guia da campanha"
        description="Veja como as missões podem ser organizadas em etapas da campanha."
      />
      <p className="mt-4 text-sm text-violet-300">Guia demonstrativo · Todos os exemplos são fictícios.</p>
      {campaign.map(({ id, title, notes }) => <GuideSection key={id} title={title} notes={notes} />)}
      <Checklist entries={entries} />
    </>
  );
}
