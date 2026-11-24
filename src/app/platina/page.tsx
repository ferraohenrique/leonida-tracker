import type { Metadata } from "next";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Guia de platina | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.category === "trophy");

export default function Page() {
  return (
    <>
      <PageHeading
        title="Guia de platina"
        description="Consulte os troféus e acompanhe os requisitos para a platina no PS5."
      />
      <Checklist entries={entries} />
    </>
  );
}
