import type { Metadata } from "next";
import { Checklist } from "@/components/checklist";
import { catalog } from "@/progress/catalog";
import { GuideSection } from "@/components/guide-section";
import { mainMissions, sideMissions } from "@/progress/guide";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Missões | Leonida Tracker" };

const entries = catalog.filter((entry) => entry.category === "main-mission" || entry.category === "side-mission");

export default function Page() {
  return (
    <>
      <PageHeading
        title="Missões"
        description="Experimente o acompanhamento de missões principais e secundárias."
      />
      <p className="mt-4 text-sm text-violet-300">Guia demonstrativo · Todos os exemplos são fictícios.</p>
      <GuideSection title="Missões principais" notes={mainMissions} />
      <GuideSection title="Missões secundárias" notes={sideMissions} />
      <Checklist entries={entries} />
    </>
  );
}
