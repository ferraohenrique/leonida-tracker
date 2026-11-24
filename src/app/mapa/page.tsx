import type { Metadata } from "next";
import { InteractiveMap } from "@/components/map/interactive-map";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Mapa interativo | Leonida Tracker" };

export default function Page() {
  return (
    <>
      <PageHeading
        title="Mapa interativo"
        description="Explore uma ilha fictícia e acompanhe pontos do catálogo demonstrativo. A base cartográfica não representa Leonida."
      />
      <InteractiveMap />
    </>
  );
}
