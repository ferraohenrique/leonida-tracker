import type { Metadata } from "next";
import { InteractiveMap } from "@/components/map/interactive-map";
import { RealMap } from "@/components/map/real-map";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "Mapa interativo | Leonida Tracker" };

export default function Page() {
  return <>
    <PageHeading title="Mapa interativo" description="Explore pontos do catálogo comunitário de GTA VI e registre os itens encontrados." />
    <RealMap />
    <details className="panel mt-5 p-4">
      <summary className="mb-3 cursor-pointer font-semibold">Mapa demonstrativo · ilha fictícia</summary>
      <InteractiveMap />
    </details>
  </>;
}
