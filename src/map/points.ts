import { findEntry } from "@/progress/catalog";

interface PointLocation {
  id: string;
  entryId: string;
  x: number;
  y: number;
  locationSpoiler?: boolean;
}

type MapPoint = PointLocation & (
  | { kind: "demo" }
  | { kind: "verified"; source: { label: string; url: string } }
);

export const mapBase = {
  url: "/maps/ilha-demonstrativa.svg",
  width: 1000,
  height: 720,
  label: "Ilha fictícia",
  alt: "Mapa fictício com regiões urbanas, parque ao norte, cais ao sul e uma baía.",
};

// Coordenadas SVG em pixels: x cresce para a direita, y para baixo.
export const points: MapPoint[] = [
  { id: "ponto-demo-chegada", entryId: "demo-missao-chegada", x: 566, y: 318, kind: "demo" },
  { id: "ponto-demo-oficina", entryId: "demo-missao-secundaria-ajuda", x: 316, y: 390, kind: "demo" },
  { id: "ponto-demo-passeio", entryId: "demo-atividade-passeio", x: 276, y: 213, kind: "demo" },
  { id: "ponto-demo-cartao", entryId: "demo-colecionavel-cartao", x: 688, y: 271, kind: "demo" },
  { id: "ponto-demo-selo", entryId: "demo-colecionavel-selo", x: 777, y: 559, kind: "demo" },
  { id: "ponto-demo-esconderijo", entryId: "demo-missao-final", x: 735, y: 429, kind: "demo", locationSpoiler: true },
];

export const mapPoints = points.flatMap((point) => {
  const entry = findEntry(point.entryId);
  return entry ? [{ ...point, entry }] : [];
});

export type ResolvedPoint = (typeof mapPoints)[number];
