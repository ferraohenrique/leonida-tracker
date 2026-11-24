import type { Metadata } from "next";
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
        description="Experimente o acompanhamento de requisitos de conclusão, atividades e colecionáveis."
      />
      <p className="mt-4 text-sm text-violet-300">Guia demonstrativo · Todos os exemplos são fictícios.</p>
      <GuideSection title="Requisitos de conclusão" notes={completion} />
      <Checklist entries={entries} />
    </>
  );
}
