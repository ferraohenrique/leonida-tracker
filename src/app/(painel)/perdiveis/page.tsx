import type { Metadata } from "next";
import { MissablesList } from "@/components/missables-list";
import { GuideSection } from "@/components/guide-section";
import { missables } from "@/progress/guide";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Conteúdos perdíveis | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Conteúdos perdíveis"
        description="Antecipe as oportunidades que têm prazo e confira quais podem ser recuperadas."
      />
      <MissablesList />
      <details className="mt-8">
        <summary className="cursor-pointer rounded-lg p-2 text-sm font-semibold text-violet-200">Guia e checklist demonstrativos</summary>
        <GuideSection title="Oportunidades com prazo" notes={missables} />
      </details>
    </>
  );
}
