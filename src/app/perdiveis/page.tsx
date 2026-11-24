import type { Metadata } from "next";
import { GuideSection } from "@/components/guide-section";
import { missables } from "@/progress/guide";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Conteúdos perdíveis | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Conteúdos perdíveis"
        description="Veja como o guia apresenta oportunidades que expiram durante a campanha."
      />
      <p className="mt-4 text-sm text-violet-300">Guia demonstrativo · Todos os exemplos são fictícios.</p>
      <GuideSection title="Oportunidades com prazo" notes={missables} />
    </>
  );
}
