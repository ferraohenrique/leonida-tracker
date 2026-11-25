"use client";

import { Layers, X } from "lucide-react";
import { groups, categoryStyle, type GroupKey } from "@/map/categories";
import type { missionMapCounts } from "@/map/selection";
import { categoryNames } from "@/map/real";

const labels: Record<GroupKey, string> = {
  missions: "Missões", vehicles: "Veículos especiais", weapons: "Armas e equipamentos",
  collections: "Colecionáveis", secrets: "Easter Eggs", stunts: "Acrobacias",
  activities: "Atividades", animals: "Animais", missables: "Conteúdos perdíveis", completion: "Troféus",
};

export const categoryOrder: GroupKey[] = [
  "missions", "vehicles", "weapons", "collections", "secrets", "stunts", "activities", "animals", "missables", "completion",
];

export function MapNavigation({ group, kind, counts, open, onClose, onPick }: {
  group: GroupKey | null;
  kind?: string;
  counts?: ReturnType<typeof missionMapCounts>;
  open: boolean;
  onClose: () => void;
  onPick: (group: GroupKey | null, kind?: string) => void;
}) {
  return <nav id="map-categories" aria-label="Categorias do mapa" className={`cartography-nav ${open ? "cartography-nav-open" : ""}`}>
    <div className="cartography-nav-title">
      <h2>Explorar Leonida</h2>
      <button type="button" aria-label="Fechar categorias" className="cartography-nav-close" onClick={onClose}><X size={19} /></button>
    </div>
    <ul className="space-y-1">
      <li><button type="button" aria-current={group === null ? "true" : undefined} className="cartography-nav-item" onClick={() => onPick(null)}>
        <Layers size={17} aria-hidden="true" /> Mapa limpo
      </button></li>
      {categoryOrder.map((key) => {
        const style = groups[key];
        const Icon = style.icon;
        const active = group === key;
        return <li key={key}>
          <button type="button" className="cartography-nav-item" aria-current={active ? "true" : undefined}
            aria-expanded={style.kinds.length > 1 ? active : undefined} onClick={() => onPick(key)}>
            <Icon size={17} color={style.color} aria-hidden="true" /> {labels[key]}
          </button>
          {active && style.kinds.length > 1 && <ul className="cartography-nav-sub">
            <li><button type="button" aria-current={!kind ? "true" : undefined} onClick={() => onPick(key)}>Ver todos</button></li>
            {style.kinds.map((item) => <li key={item}>
              <button type="button" aria-current={kind === item ? "true" : undefined} onClick={() => onPick(key, item)}>
                <span className="size-1.5 shrink-0 rounded-full" style={{ backgroundColor: categoryStyle(item).color }} aria-hidden="true" />
                {categoryNames[item]}
              </button>
            </li>)}
          </ul>}
        </li>;
      })}
    </ul>
    {counts && <dl aria-label="Cobertura das missões" className="mt-4 grid grid-cols-[1fr_auto] gap-x-2 gap-y-1.5 border-t border-white/10 px-2 pt-3 text-xs text-zinc-300">
      <dt>Cadastradas</dt><dd>{counts.catalogued}</dd>
      <dt>Com ponto no mapa</dt><dd>{counts.located}</dd>
      <dt>Sem posição confirmada</dt><dd>{counts.pending}</dd>
      <dt>Concluídas no catálogo</dt><dd>{counts.completed}</dd>
      <dt>Visíveis com os filtros atuais</dt><dd role="status">{counts.visible}</dd>
    </dl>}
  </nav>;
}
