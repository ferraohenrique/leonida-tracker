import type { Metadata } from "next";
import { Suspense } from "react";
import { MapRoute } from "@/components/map/real-map";

export const metadata: Metadata = { title: "Mapa interativo | Leonida Tracker" };

export default function Page() {
  return <Suspense fallback={<p role="status" className="p-4">Abrindo mapa…</p>}>
    <MapRoute />
  </Suspense>;
}
