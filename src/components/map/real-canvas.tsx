"use client";

import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CRS, DomEvent, divIcon, type LatLngBoundsLiteral } from "leaflet";
import { ImageOverlay, MapContainer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import { Check, Focus, Maximize, Minimize, Minus, Plus, X } from "lucide-react";
import { categoryNames, groupPoints, mapToLeaflet, type RealPoint } from "@/map/real";
import { categoryStyle } from "@/map/categories";
import { clusterMembers } from "@/map/selection";
import { posterClip } from "@/map/poster-viewport";
import "leaflet/dist/leaflet.css";

interface CanvasProps {
  points: RealPoint[];
  selected?: RealPoint;
  focusRequest: number;
  selectionScope: string;
  found: ReadonlySet<string>;
  onSelect: (id: string) => void;
  onClose: () => void;
  details?: ReactNode;
}

const gridBounds: LatLngBoundsLiteral = [[-1024, 0], [0, 1024]];

function MapPin({ point, label, color, size, completed, selected, count, onClick }: {
  point: RealPoint;
  label: string;
  color: string;
  size: number;
  completed?: boolean;
  selected?: boolean;
  count?: number;
  onClick: () => void;
}) {
  const Icon = categoryStyle(point.kind).icon;
  const [button] = useState(() => document.createElement("button"));
  const icon = useMemo(() => divIcon({ html: button, className: "map-pin-shell", iconSize: [size, size], iconAnchor: [size / 2, size / 2] }), [button, size]);
  useEffect(() => {
    button.setAttribute("type", "button");
    button.setAttribute("class", count ? "compact-map-pin compact-map-cluster" : "compact-map-pin");
    button.setAttribute("style", `--category-color: ${color}`);
    button.setAttribute("aria-label", label);
    button.classList.toggle("compact-map-pin-selected", Boolean(selected));
    if (count) {
      button.removeAttribute("aria-pressed");
      button.removeAttribute("title");
    } else {
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute("title", point.name);
    }
  }, [button, color, count, label, point.name, selected]);

  return <>
    <Marker position={mapToLeaflet(point)} keyboard={false} icon={icon} eventHandlers={{ click: onClick }}
      zIndexOffset={selected ? 1000 : 0} />
    {createPortal(count ? count : <><Icon size={14} aria-hidden="true" />{completed && <span className="map-pin-done"><Check size={9} aria-hidden="true" /></span>}</>, button)}
  </>;
}

function Layers({ points, selected, focusRequest, selectionScope, found, onSelect, onClose, bounds, details, full, setFull }: CanvasProps & {
  bounds: LatLngBoundsLiteral;
  full: boolean;
  setFull: (value: boolean) => void;
}) {
  const map = useMap();
  const [, setRevision] = useState(0);
  const [groupIds, setGroupIds] = useState<string[]>([]);
  const overlap = groupIds.length ? clusterMembers(points, groupIds) : [];
  useEffect(() => {
    queueMicrotask(() => setGroupIds([]));
  }, [selectionScope]);
  const fromGroup = Boolean(selected && overlap.some(({ id }) => id === selected.id));
  function closeDetails() {
    if (!fromGroup) setGroupIds([]);
    onClose();
  }
  const backButton = fromGroup
    ? <button type="button" className="min-h-10 text-left text-sm text-pink-200 underline" onClick={closeDetails}>Voltar à lista</button>
    : null;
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
      setGroupIds([]);
      onClose();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setGroupIds([]);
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
      const completed = found.has(point.id);
      const color = categoryStyle(point.kind).color;
      const mixed = new Set(cell.map(({ kind }) => categoryStyle(kind).label)).size > 1;
      return <MapPin key={clustered ? `cluster:${key}` : point.id} point={point} size={clustered ? 27 : 23}
        label={clustered ? `Ver grupo de ${cell.length} pontos` : `${point.name} · ${categoryNames[point.kind]}${completed ? " · Encontrado" : ""}`}
        color={mixed ? "#CBD5E1" : color} count={clustered ? cell.length : undefined}
        selected={point.id === selected?.id} completed={completed} onClick={() => {
          if (!clustered) {
            setGroupIds([]);
            onSelect(point.id);
          } else {
            onClose();
            setGroupIds(cell.map(({ id }) => id));
          }
        }} />;
    })}
    {overlap.length > 0 && !selected &&
      <div className="tracker-point-sheet tracker-point-sheet-visible" role="region" aria-label="Pontos do agrupamento"
        ref={(element) => { if (element) { DomEvent.disableClickPropagation(element); DomEvent.disableScrollPropagation(element); } }}>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <p className="text-sm font-semibold">{overlap.length} pontos no agrupamento</p>
          <div className="flex flex-wrap gap-3 text-sm">
            {map.getZoom() < map.getMaxZoom() && <button type="button" className="min-h-10 text-pink-200 underline"
              onClick={() => map.setView(mapToLeaflet(overlap[0]), map.getZoom() + 0.75, { animate: false })}>Aproximar região</button>}
            <button type="button" className="min-h-10" onClick={() => setGroupIds([])}>Fechar lista</button>
          </div>
        </div>
        <ul className="divide-y divide-white/10">{overlap.map((point) => {
          const StyleIcon = categoryStyle(point.kind).icon;
          return <li key={point.id}>
            <button className="flex min-h-11 w-full items-center gap-2 text-left text-sm" type="button" onClick={() => onSelect(point.id)}>
              <StyleIcon size={15} color={categoryStyle(point.kind).color} aria-hidden="true" /> {point.name}
              {found.has(point.id) && <Check size={15} aria-label="Encontrado" />}
            </button>
          </li>;
        })}</ul>
      </div>}
    {selected && details && <>
      {desktop && onScreen && <Popup position={mapToLeaflet(selected)} closeButton={false} closeOnClick={false} maxHeight={212} maxWidth={310}
        autoPan={false} className="tracker-point-popup">
        <button type="button" aria-label="Fechar detalhes" className="absolute right-2 top-2" onClick={closeDetails}><X size={18} /></button>
        {backButton}
        {details}
      </Popup>}
      {(!desktop || !onScreen) && <div className="tracker-point-sheet tracker-point-sheet-visible" role="region" aria-label="Detalhes do ponto"
        ref={(element) => { if (element) { DomEvent.disableClickPropagation(element); DomEvent.disableScrollPropagation(element); } }}>
        <button type="button" aria-label="Fechar detalhes" className="absolute right-2 top-2" onClick={closeDetails}><X size={20} /></button>
        {backButton}
        {details}
      </div>}
    </>}
  </>;
}

export default function RealCanvas({ image, ...props }: CanvasProps & { image?: { url: string; bounds: LatLngBoundsLiteral; viewBounds: LatLngBoundsLiteral; crop: boolean } }) {
  const bounds = image?.viewBounds ?? gridBounds;
  const [full, setFull] = useState(false);
  return <MapContainer crs={CRS.Simple} bounds={bounds} maxBounds={bounds} maxBoundsViscosity={1}
    minZoom={-4} maxZoom={7} zoomSnap={0.25} zoomDelta={0.5} wheelPxPerZoomLevel={180} zoomControl={false} scrollWheelZoom touchZoom zoomAnimation={false} fadeAnimation={false} markerZoomAnimation={false}
    className="tracker-map real-map-grid h-full w-full" style={{ "--poster-clip": posterClip } as CSSProperties}
    aria-label={image ? "Mapa comunitário sobre o pôster local" : "Mapa comunitário em grade cartográfica"}>
    <ImageOverlay url={image?.url ?? "/maps/grade.svg"} bounds={image?.bounds ?? bounds}
      alt={image ? "Pôster oficial de Leonida, Rockstar Games" : ""}
      key={String(image?.crop)} className={image?.crop ? "poster-cropped" : undefined} />
    <Layers {...props} bounds={bounds} full={full} setFull={setFull} />
  </MapContainer>;
}
