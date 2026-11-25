import type { Metadata } from "next";
import { MissionList } from "@/components/mission-list";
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
      <MissionList filters />
      <details className="mt-8">
        <summary className="cursor-pointer rounded-lg p-2 text-sm font-semibold text-violet-200">Guia e checklist demonstrativos</summary>
        <GuideSection title="Missões principais" notes={mainMissions} />
        <GuideSection title="Missões secundárias" notes={sideMissions} />
        <Checklist entries={entries} />
      </details>
    </>
  );
}
