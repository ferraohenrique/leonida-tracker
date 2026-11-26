"use client";

import { useState } from "react";
import { ChevronDown, Layers, X } from "lucide-react";
import { categoryStyle, layerGroups } from "@/map/categories";

export type LayerCount = { total: number; trackable: number; found: number };

export function MapNavigation({ active, counts, open, status, onClose, onClear, onToggle, onStatus }: {
  active: readonly string[];
  counts: ReadonlyMap<string, LayerCount>;
  open: boolean;
  status: string;
  onClose: () => void;
  onClear: () => void;
  onToggle: (kind: string) => void;
  onStatus: (status: string) => void;
}) {
  const [collapsed, setCollapsed] = useState<string[]>([]);
  function toggleGroup(label: string) {
    setCollapsed((current) => current.includes(label) ? current.filter((item) => item !== label) : [...current, label]);
  }

  return <nav id="map-categories" aria-label="Categorias do mapa" className={`cartography-nav ${open ? "cartography-nav-open" : ""}`}>
    <div className="cartography-nav-title">
      <h2>Camadas do mapa</h2>
      <button type="button" aria-label="Fechar categorias" className="cartography-nav-close" onClick={onClose}><X size={19} /></button>
    </div>
    <div className="cartography-layer-tools">
      <button type="button" className="cartography-nav-item" onClick={onClear}><Layers size={15} aria-hidden="true" /> Limpar mapa</button>
      <label className="cartography-layer-status"><span className="sr-only">Exibir pontos</span>
        <select value={status} onChange={(event) => onStatus(event.target.value)}>
          <option value="all">Todos os pontos</option>
          <option value="hide-found">Ocultar encontrados</option>
          <option value="pending">Somente pendentes</option>
          <option value="found">Somente encontrados</option>
        </select>
      </label>
    </div>
    {layerGroups.map(({ label, kinds }, index) => {
      const visibleKinds = kinds.filter((kind) => counts.has(kind));
      if (!visibleKinds.length) return null;
      const expanded = !collapsed.includes(label);
      const id = `map-layers-${index}`;
      return <section key={label} className="cartography-layer-group">
        <h3><button type="button" className="cartography-layer-heading" aria-expanded={expanded} aria-controls={id} onClick={() => toggleGroup(label)}>
          {label}<ChevronDown size={15} aria-hidden="true" />
        </button></h3>
        <ul id={id} hidden={!expanded}>
          {visibleKinds.map((kind) => {
            const { icon: Icon, color, label } = categoryStyle(kind);
            const { found, total, trackable } = counts.get(kind)!;
            return <li key={kind}>
              <button type="button" className="cartography-nav-item" aria-pressed={active.includes(kind)} onClick={() => onToggle(kind)}>
                <Icon size={15} color={color} aria-hidden="true" className="shrink-0" />
                <span className="flex-1">{label}</span>
                {total > 0 && <span className="cartography-layer-count">
                  {trackable ? <><span aria-hidden="true">{found}/{total}</span><span className="sr-only">{found} encontrados de {total} pontos cadastrados</span></> : <><span className="sr-only">Pontos cadastrados </span>{total}</>}
                </span>}
              </button>
            </li>;
          })}
        </ul>
      </section>;
    })}
  </nav>;
}
