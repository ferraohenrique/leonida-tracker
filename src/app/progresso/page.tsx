import type { Metadata } from "next";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Conclusão 100% | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.indicators.includes("completion") || entry.category === "collectible");

export default function Page() {
  return (
    <>
      <PageHeading
        title="Conclusão 100%"
        description="Veja os requisitos demonstrativos de conclusão, atividades e colecionáveis."
      />
      <Checklist entries={entries} />
    </>
  );
}
