import type { Metadata } from "next";
import { DevelopmentNotice } from "@/components/development-notice";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Mapa interativo | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Mapa interativo"
        description="Explore pontos de interesse e filtre o mapa por tipo de conteúdo."
      />
      <DevelopmentNotice />
    </>
  );
}
