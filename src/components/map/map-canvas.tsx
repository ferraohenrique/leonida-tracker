"use client";

import { useEffect, useState } from "react";
import { CRS, divIcon, type LatLngBoundsLiteral } from "leaflet";
import { ImageOverlay, MapContainer, Marker, useMap } from "react-leaflet";
import { Focus, Minus, Plus } from "lucide-react";
import { mapBase } from "@/map/points";
import type { VisiblePoint } from "./interactive-map";
import "leaflet/dist/leaflet.css";

const bounds: LatLngBoundsLiteral = [[-mapBase.height, 0], [0, mapBase.width]];

function PointMarker({ point, onSelect }: { point: VisiblePoint; onSelect: (id: string) => void }) {
  const [icon] = useState(() => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tracker-pin-button";
    const symbol = document.createElement("span");
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = point.symbol;
    const check = document.createElement("span");
    check.className = "tracker-pin-check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";
    button.append(symbol, check);

    return divIcon({
      className: `tracker-pin ${point.color}`,
      html: button,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });
  });

  const { completed, id, label, selected, title, x, y } = point;
  useEffect(() => {
    const button = icon.options.html;
    if (!(button instanceof HTMLButtonElement)) return;
    button.setAttribute("aria-label", `${title} · ${label} · ${completed ? "Concluído" : "Pendente"}`);
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("tracker-pin-completed", completed);
  }, [icon, completed, label, selected, title]);

  return (
    <Marker
      position={[-y, x]}
      keyboard={false}
      icon={icon}
      eventHandlers={{ click: () => onSelect(id) }}
      zIndexOffset={selected ? 500 : 0}
    />
  );
}

function ViewControls() {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    function updateBounds() {
      map.invalidateSize({ pan: false });
      map.setMinZoom(map.getBoundsZoom(bounds));
    }

    updateBounds();
    map.fitBounds(bounds, { animate: false });
    const observer = new ResizeObserver(updateBounds);
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);

  return (
    <div role="group" aria-label="Controles do mapa" className="absolute right-3 top-3 z-[500] flex items-center gap-1 rounded-lg border border-white/20 bg-[#151620] p-1 text-sm font-medium text-zinc-100">
      <button type="button" aria-label="Aproximar" onClick={() => map.zoomIn()} className="grid size-11 place-items-center rounded-md hover:bg-white/10">
        <Plus size={18} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Afastar" onClick={() => map.zoomOut()} className="grid size-11 place-items-center rounded-md hover:bg-white/10">
        <Minus size={18} aria-hidden="true" />
      </button>
      <button type="button" onClick={() => map.fitBounds(bounds, { animate: false })} className="flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-white/10">
        <Focus size={17} aria-hidden="true" /> Restaurar vista
      </button>
    </div>
  );
}

export default function MapCanvas({ points, onSelect }: {
  points: VisiblePoint[];
  onSelect: (id: string) => void;
}) {
  return (
    <MapContainer
      className="tracker-map h-[clamp(21rem,48svh,32rem)] w-full sm:h-[clamp(22rem,63svh,43rem)]"
      crs={CRS.Simple}
      bounds={bounds}
      maxBounds={bounds}
      maxBoundsViscosity={1}
      minZoom={-4}
      maxZoom={3}
      zoomSnap={0.5}
      attributionControl={false}
      zoomControl={false}
      zoomAnimation={false}
      scrollWheelZoom={false}
    >
      <ImageOverlay url={mapBase.url} bounds={bounds} alt={mapBase.alt} />
      <ViewControls />
      {points.map((point) => (
        <PointMarker key={point.id} point={point} onSelect={onSelect} />
      ))}
    </MapContainer>
  );
}
