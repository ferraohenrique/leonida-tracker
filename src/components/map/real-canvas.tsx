"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { CRS, divIcon, type LatLngBoundsLiteral } from "leaflet";
import { ImageOverlay, MapContainer, Marker, useMap, useMapEvents } from "react-leaflet";
import { Egg, Focus, Minus, Plus } from "lucide-react";
import { categoryNames, collectibleKinds, groupPoints, mapToLeaflet, type RealPoint } from "@/map/real";
import "leaflet/dist/leaflet.css";

interface CanvasProps {
  points: RealPoint[];
  selected?: RealPoint;
  focusRequest: number;
  found: ReadonlySet<string>;
  onSelect: (id: string) => void;
}

const gridBounds: LatLngBoundsLiteral = [[-1024, 0], [0, 1024]];

function EggMarker({ point, completed, selected, onSelect }: {
  point: RealPoint;
  completed: boolean;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const [button] = useState(() => {
    const element = document.createElement("button");
    element.type = "button";
    element.className = "tracker-pin-button real-map-egg";
    return element;
  });
  const [icon] = useState(() => divIcon({ html: button, className: "tracker-pin", iconSize: [44, 44], iconAnchor: [22, 22] }));
  useEffect(() => {
    button.setAttribute("aria-label", `${point.name} · Easter Eggs${completed ? " · Encontrado" : ""}`);
    button.setAttribute("aria-pressed", String(selected));
  }, [button, completed, point.name, selected]);

  return <>
    <Marker position={mapToLeaflet(point)} keyboard={false} icon={icon} eventHandlers={{ click: () => onSelect(point.id) }} />
    {createPortal(<><Egg size={19} aria-hidden="true" />{completed && <span className="tracker-pin-check" aria-hidden="true">✓</span>}</>, button)}
  </>;
}

function Layers({ points, selected, focusRequest, found, onSelect, bounds }: CanvasProps & { bounds: LatLngBoundsLiteral }) {
  const map = useMap();
  const [, setRevision] = useState(0);
  useMapEvents({ moveend: () => setRevision((value) => value + 1) });

  useEffect(() => {
    function resize() {
      map.invalidateSize();
      map.setMinZoom(map.getBoundsZoom(bounds));
    }
    resize();
    map.fitBounds(bounds, { animate: false });
    const observer = new ResizeObserver(resize);
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map, bounds]);

  useEffect(() => {
    if (selected) map.setView(mapToLeaflet(selected), Math.max(3, map.getZoom()), { animate: false });
  }, [focusRequest, map, selected]);

  const viewport = map.getBounds().pad(0.15);
  const visible = points.filter((point) => viewport.contains(mapToLeaflet(point)));
  const cells = groupPoints(visible, map.getZoom());

  return <>
    <div role="group" aria-label="Controles do mapa" className="absolute right-2 top-2 z-[500] flex rounded-lg border border-white/20 bg-[#151620]">
      <button type="button" aria-label="Aproximar" onClick={() => map.zoomIn(1, { animate: false })} className="grid size-11 place-items-center"><Plus size={17} /></button>
      <button type="button" aria-label="Afastar" onClick={() => map.zoomOut(1, { animate: false })} className="grid size-11 place-items-center"><Minus size={17} /></button>
      <button type="button" aria-label="Voltar à visão geral" onClick={() => map.fitBounds(bounds, { animate: false })} className="grid size-11 place-items-center"><Focus size={17} /></button>
    </div>
    {cells.map(([key, cell]) => {
      const point = cell.find(({ id }) => id === selected?.id) ?? cell[0];
      const clustered = cell.length > 1 && map.getZoom() < map.getMaxZoom() && point.id !== selected?.id;
      const completed = found.has(point.id);
      if (!clustered && point.egg) return <EggMarker key={key} point={point} completed={completed} selected={point.id === selected?.id} onSelect={onSelect} />;
      const button = document.createElement("button");
      const collectible = collectibleKinds.has(point.kind);
      button.type = "button";
      button.className = "tracker-pin-button " + (clustered ? "real-map-cluster" : collectible ? "real-map-item" : "real-map-place");
      button.textContent = clustered ? String(cell.length) : completed ? "✓" : collectible ? "◆" : "●";
      button.setAttribute("aria-label", clustered ? `Ampliar grupo de ${cell.length} pontos` : `${point.name} · ${categoryNames[point.kind]}${completed ? " · Encontrado" : ""}`);
      if (!clustered) button.setAttribute("aria-pressed", String(point.id === selected?.id));
      return <Marker key={key} position={mapToLeaflet(point)} keyboard={false}
        icon={divIcon({ html: button, className: "tracker-pin", iconSize: [44, 44], iconAnchor: [22, 22] })}
        eventHandlers={{ click: () => {
          if (clustered) map.setView(mapToLeaflet(point), map.getZoom() + 1, { animate: false });
          else onSelect(point.id);
        } }} />;
    })}
  </>;
}

export default function RealCanvas({ image, ...props }: CanvasProps & { image?: { url: string; bounds: LatLngBoundsLiteral } }) {
  const bounds = image?.bounds ?? gridBounds;
  return <MapContainer crs={CRS.Simple} bounds={bounds} maxBounds={bounds} maxBoundsViscosity={1}
    minZoom={-4} maxZoom={7} zoomSnap={0.5} zoomControl={false} scrollWheelZoom={false} zoomAnimation={false} fadeAnimation={false} markerZoomAnimation={false}
    className="tracker-map real-map-grid h-[clamp(24rem,59svh,44rem)] w-full rounded-xl"
    aria-label={image ? "Mapa comunitário sobre o pôster local" : "Mapa comunitário em grade cartográfica"}>
    <ImageOverlay url={image?.url ?? "/maps/grade.svg"} bounds={bounds} alt={image ? "Pôster oficial de Leonida, Rockstar Games" : ""} />
    <Layers {...props} bounds={bounds} />
  </MapContainer>;
}
