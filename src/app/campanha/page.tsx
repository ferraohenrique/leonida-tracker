import type { Metadata } from "next";
import { MissionList } from "@/components/mission-list";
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
      <MissionList />
      <details className="mt-8">
        <summary className="cursor-pointer rounded-lg p-2 text-sm font-semibold text-violet-200">Guia e checklist demonstrativos</summary>
        {campaign.map(({ id, title, notes }) => <GuideSection key={id} title={title} notes={notes} />)}
        <Checklist entries={entries} />
      </details>
    </>
  );
}
