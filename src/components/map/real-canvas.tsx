"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CRS, DomEvent, divIcon, type LatLngBoundsLiteral } from "leaflet";
import { ImageOverlay, MapContainer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import { Egg, Focus, Maximize, Minimize, Minus, Plus, X } from "lucide-react";
import { categoryNames, groupPoints, mapToLeaflet, type RealPoint } from "@/map/real";
import { groupFor } from "@/map/curation";
import "leaflet/dist/leaflet.css";

interface CanvasProps {
  points: RealPoint[];
  selected?: RealPoint;
  focusRequest: number;
  found: ReadonlySet<string>;
  onSelect: (id: string) => void;
  onClose: () => void;
  details?: ReactNode;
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
    button.classList.toggle("tracker-pin-completed", completed);
  }, [button, completed, point.name, selected]);

  return <>
    <Marker position={mapToLeaflet(point)} keyboard={false} icon={icon} eventHandlers={{ click: () => onSelect(point.id) }} />
    {createPortal(<><Egg size={19} aria-hidden="true" />{completed && <span className="tracker-pin-check" aria-hidden="true">✓</span>}</>, button)}
  </>;
}

function Layers({ points, selected, focusRequest, found, onSelect, onClose, bounds, details, full, setFull }: CanvasProps & {
  bounds: LatLngBoundsLiteral;
  full: boolean;
  setFull: (value: boolean) => void;
}) {
  const map = useMap();
  const [, setRevision] = useState(0);
  const [overlap, setOverlap] = useState<RealPoint[]>([]);
  const lastFocus = useRef(focusRequest);
  useEffect(() => {
    const container = map.getContainer();
    container.classList.toggle("tracker-map-full", full);
    return () => container.classList.remove("tracker-map-full");
  }, [full, map]);
  useMapEvents({
    moveend: () => setRevision((value) => value + 1),
  });

  useEffect(() => {
    function resize() {
      map.invalidateSize({ pan: false });
      map.setMinZoom(map.getBoundsZoom(bounds));
    }
    resize();
    map.setMaxBounds(bounds);
    map.fitBounds(bounds, { animate: false });
    const observer = new ResizeObserver(resize);
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map, bounds]);

  useEffect(() => {
    if (focusRequest === lastFocus.current) return;
    lastFocus.current = focusRequest;
    if (selected) map.panTo(mapToLeaflet(selected), { animate: false });
  }, [focusRequest, map, selected]);

  useEffect(() => {
    const container = map.getContainer();
    function wheel(event: WheelEvent) {
      if (event.ctrlKey && event.cancelable) event.preventDefault();
    }
    function closeOnBackground(event: MouseEvent) {
      if (!(event.target instanceof Element) ||
        event.target.closest(".leaflet-marker-icon, .leaflet-popup, .tracker-point-sheet, .leaflet-control, [role='group']")) return;
      setOverlap([]);
      onClose();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOverlap([]);
        onClose();
        setFull(false);
      }
    }
    container.addEventListener("wheel", wheel, { passive: false });
    container.addEventListener("click", closeOnBackground, true);
    window.addEventListener("keydown", escape);
    return () => {
      container.removeEventListener("wheel", wheel);
      container.removeEventListener("click", closeOnBackground, true);
      window.removeEventListener("keydown", escape);
    };
  }, [map, onClose, setFull]);

  const anchor = selected && map.latLngToContainerPoint(mapToLeaflet(selected));
  const onScreen = anchor && anchor.y > 250 && anchor.y < map.getSize().y - 20 &&
    anchor.x > 175 && anchor.x < map.getSize().x - 175;
  const desktop = typeof window !== "undefined" && window.matchMedia("(min-width: 640px)").matches;
  const viewport = map.getBounds().pad(0.15);
  const visible = points.filter((point) => viewport.contains(mapToLeaflet(point)));
  const cells = groupPoints(visible, map.getZoom());

  return <>
    <div role="group" aria-label="Controles do mapa" className="absolute right-2 top-2 z-[500] flex rounded-lg border border-white/20 bg-[#151620]">
      <button type="button" aria-label="Aproximar" onClick={() => map.zoomIn(0.5, { animate: false })} className="grid size-11 place-items-center"><Plus size={17} /></button>
      <button type="button" aria-label="Afastar" onClick={() => map.zoomOut(0.5, { animate: false })} className="grid size-11 place-items-center"><Minus size={17} /></button>
      <button type="button" aria-label={full ? "Sair da tela cheia" : "Tela cheia"} onClick={() => setFull(!full)} className="grid size-11 place-items-center">{full ? <Minimize size={17} /> : <Maximize size={17} />}</button>
      <button type="button" aria-label="Voltar à visão geral" onClick={() => map.fitBounds(bounds, { animate: false })} className="grid size-11 place-items-center"><Focus size={17} /></button>
    </div>
    {cells.map(([key, cell]) => {
      const point = cell.find(({ id }) => id === selected?.id) ?? cell[0];
      const clustered = cell.length > 1;
      const atLimit = map.getZoom() >= map.getMaxZoom();
      const completed = found.has(point.id);
      if (!clustered && point.egg) return <EggMarker key={key} point={point} completed={completed} selected={point.id === selected?.id} onSelect={onSelect} />;
      const button = document.createElement("button");
      button.type = "button";
      const group = groupFor(point.kind);
      button.className = "tracker-pin-button " + (clustered ? "real-map-cluster" : "real-map-place");
      if (!clustered && group) button.style.color = group.color;
      button.textContent = clustered ? String(cell.length) : completed ? "✓" : group?.symbol ?? "●";
      button.setAttribute("aria-label", clustered ? `${atLimit ? "Escolher entre" : "Ampliar grupo de"} ${cell.length} pontos` : `${point.name} · ${categoryNames[point.kind]}${completed ? " · Encontrado" : ""}`);
      if (!clustered) button.setAttribute("aria-pressed", String(point.id === selected?.id));
      return <Marker key={key} position={mapToLeaflet(point)} keyboard={false}
        icon={divIcon({ html: button, className: "tracker-pin", iconSize: [44, 44], iconAnchor: [22, 22] })}
        eventHandlers={{ click: () => {
          setOverlap([]);
          if (!clustered) onSelect(point.id);
          else {
            onClose();
            if (atLimit) setOverlap(cell);
            else map.setView(mapToLeaflet(point), map.getZoom() + 0.75, { animate: false });
          }
        } }} />;
    })}
    {overlap.length > 0 && overlap.every((point) => points.some(({ id }) => id === point.id)) &&
      <div className="tracker-point-sheet tracker-point-sheet-visible" role="region" aria-label="Pontos sobrepostos"
        ref={(element) => { if (element) { DomEvent.disableClickPropagation(element); DomEvent.disableScrollPropagation(element); } }}>
        <button type="button" className="min-h-10 font-semibold" onClick={() => setOverlap([])}>Fechar lista</button>
        <ul>{overlap.map((point) => <li key={point.id}>
          <button className="min-h-10 text-left underline" type="button" onClick={() => { setOverlap([]); onSelect(point.id); }}>{point.name}</button>
        </li>)}</ul>
      </div>}
    {selected && details && <>
      {desktop && onScreen && <Popup position={mapToLeaflet(selected)} closeButton={false} closeOnClick={false} maxHeight={212} maxWidth={310}
        autoPan={false} className="tracker-point-popup">
        <button type="button" aria-label="Fechar detalhes" className="absolute right-2 top-2" onClick={onClose}><X size={18} /></button>
        {details}
      </Popup>}
      {(!desktop || !onScreen) && <div className="tracker-point-sheet tracker-point-sheet-visible" role="region" aria-label="Detalhes do ponto"
        ref={(element) => { if (element) { DomEvent.disableClickPropagation(element); DomEvent.disableScrollPropagation(element); } }}>
        <button type="button" aria-label="Fechar detalhes" className="absolute right-2 top-2" onClick={onClose}><X size={20} /></button>
        {details}
      </div>}
    </>}
  </>;
}

export default function RealCanvas({ image, ...props }: CanvasProps & { image?: { url: string; bounds: LatLngBoundsLiteral } }) {
  const bounds = image?.bounds ?? gridBounds;
  const [full, setFull] = useState(false);
  return <MapContainer crs={CRS.Simple} bounds={bounds} maxBounds={bounds} maxBoundsViscosity={1}
    minZoom={-4} maxZoom={7} zoomSnap={0.25} zoomDelta={0.5} wheelPxPerZoomLevel={180} zoomControl={false} scrollWheelZoom touchZoom zoomAnimation={false} fadeAnimation={false} markerZoomAnimation={false}
    className="tracker-map real-map-grid h-[clamp(26rem,68svh,52rem)] w-full rounded-xl"
    aria-label={image ? "Mapa comunitário sobre o pôster local" : "Mapa comunitário em grade cartográfica"}>
    <ImageOverlay url={image?.url ?? "/maps/grade.svg"} bounds={bounds} alt={image ? "Pôster oficial de Leonida, Rockstar Games" : ""} />
    <Layers {...props} bounds={bounds} full={full} setFull={setFull} />
  </MapContainer>;
}
