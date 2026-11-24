import type { Metadata } from "next";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Guia da campanha | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.indicators.includes("campaign"));

export default function Page() {
  return (
    <>
      <PageHeading
        title="Guia da campanha"
        description="Acompanhe a história na ordem em que suas etapas forem confirmadas."
      />
      <Checklist entries={entries} />
    </>
  );
}
