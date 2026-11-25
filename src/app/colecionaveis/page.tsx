import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { RealMap } from "@/components/map/real-map";

export const metadata: Metadata = { title: "Colecionáveis | Leonida Tracker" };

export default function Page() {
  return <>
    <PageHeading title="Colecionáveis" description="Encontre itens do catálogo comunitário, confira a cobertura e compare com as metas de 100%." />
    <RealMap collectibles />
  </>;
}
