"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { BookOpen, ClipboardList, Compass, Gem, MapPin } from "lucide-react";
import { categoryLabels, displayEntry, type Category } from "@/progress/catalog";
import { useProgress } from "@/progress/progress-context";
import { mapBase, mapPoints, type ResolvedPoint } from "@/map/points";

const MapCanvas = dynamic(() => import("./map-canvas"), {
  ssr: false,
  loading: () => (
    <p role="status" className="grid h-[clamp(21rem,48svh,32rem)] place-items-center text-sm text-zinc-300 sm:h-[clamp(22rem,63svh,43rem)]">
      Carregando o mapa…
    </p>
  ),
});

const styles = {
  "main-mission": { icon: BookOpen, symbol: "M", color: "pin-pink" },
  "side-mission": { icon: ClipboardList, symbol: "S", color: "pin-violet" },
  activity: { icon: Compass, symbol: "A", color: "pin-orange" },
  collectible: { icon: Gem, symbol: "C", color: "pin-teal" },
  trophy: { icon: MapPin, symbol: "T", color: "pin-pink" },
};

const categories = [...new Set(mapPoints.map(({ entry }) => entry.category))];

export type VisiblePoint = Pick<ResolvedPoint, "id" | "x" | "y"> & {
  title: string;
  label: string;
  symbol: string;
  color: string;
  completed: boolean;
  selected: boolean;
};

export function InteractiveMap() {
  const { completedIds, ready, setEntryCompleted, showSpoilers } = useProgress();
  const [hiddenCategories, setHiddenCategories] = useState<Category[]>([]);
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const completed = new Set(completedIds);

  const visible = mapPoints.filter(({ entry, locationSpoiler }) => (
    (showSpoilers || !locationSpoiler) &&
    !hiddenCategories.includes(entry.category) &&
    (status === "all" || completed.has(entry.id) === (status === "completed"))
  ));

  const selected = visible.find((point) => point.id === selectedId);
  const details = selected ? displayEntry(selected.entry, showSpoilers) : null;

  function toggleCategory(category: Category) {
    setHiddenCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  }

  return (
    <div className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-label="Área do mapa" className="panel min-w-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
          <h2 className="font-semibold">{mapBase.label}</h2>
          <p role="status" className="text-sm text-zinc-300">
            {visible.length} {visible.length === 1 ? "ponto visível" : "pontos visíveis"}
          </p>
        </div>
        <MapCanvas
          points={visible.map(({ id, x, y, entry }) => ({
            id, x, y,
            title: displayEntry(entry, showSpoilers).title,
            label: categoryLabels[entry.category],
            symbol: styles[entry.category].symbol,
            color: styles[entry.category].color,
            completed: completed.has(entry.id),
            selected: id === selected?.id,
          }))}
          onSelect={setSelectedId}
        />
        <p className="px-4 py-3 text-sm text-zinc-400">
          Arraste para explorar. Use os botões de zoom ou a pinça em telas de toque.
        </p>
      </section>

      <div className="grid min-w-0 gap-4">
        <section aria-labelledby="map-details-title" className="panel p-4">
          <h2 id="map-details-title" className="font-bold">Detalhes do ponto</h2>
          {selected && details ? (
            <div className="mt-3">
              <p className="text-sm font-medium text-violet-300">
                {categoryLabels[selected.entry.category]}
                {selected.kind === "demo" && " · Exemplo fictício"}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{details.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-300">{details.description}</p>
              {selected.kind === "verified" && (showSpoilers || !selected.entry.spoiler) && (
                <a href={selected.source.url} className="mt-2 inline-block text-sm text-pink-300 underline">
                  Fonte: {selected.source.label}
                </a>
              )}
              <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-white/15 px-3 text-sm">
                <input
                  type="checkbox"
                  className="size-5 shrink-0 accent-pink-400"
                  checked={completed.has(selected.entryId)}
                  disabled={!ready}
                  onChange={(event) => setEntryCompleted(selected.entryId, event.target.checked)}
                />
                Marcar como concluído
              </label>
            </div>
          ) : (
            <p className="mt-2 text-sm text-zinc-300">Selecione um marcador ou um ponto da lista.</p>
          )}
        </section>

        <section aria-labelledby="map-filter-title" className="panel p-4">
          <h2 id="map-filter-title" className="font-bold">Filtros</h2>
          <fieldset className="mt-3">
            <legend className="text-sm font-medium text-zinc-300">Categorias</legend>
            {categories.map((category) => {
              const { icon: Icon, symbol, color } = styles[category];
              return (
                <label key={category} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm">
                  <input type="checkbox" checked={!hiddenCategories.includes(category)} onChange={() => toggleCategory(category)} className="size-4 accent-pink-400" />
                  <span className={`tracker-category ${color}`} aria-hidden="true"><Icon size={14} />{symbol}</span>
                  {categoryLabels[category]}
                </label>
              );
            })}
          </fieldset>
          <label className="mt-3 block text-sm font-medium text-zinc-300">
            Estado de conclusão
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-white/15 bg-[#101119] px-3 text-zinc-100">
              <option value="all">Todos</option>
              <option value="pending">Pendentes</option>
              <option value="completed">Concluídos</option>
            </select>
          </label>
        </section>

        <section aria-labelledby="map-list-title" className="panel p-4">
          <h2 id="map-list-title" className="font-bold">Pontos visíveis</h2>
          {visible.length === 0 ? (
            <p className="mt-2 text-sm text-zinc-300">Nenhum ponto corresponde aos filtros.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {visible.map(({ id, entry }) => {
                const { title } = displayEntry(entry, showSpoilers);
                const { icon: Icon, color } = styles[entry.category];
                return (
                  <li key={id}>
                    <button type="button" aria-pressed={selected?.id === id} onClick={() => setSelectedId(id)}
                      className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-left text-sm hover:bg-white/5 aria-pressed:border-pink-300/70 aria-pressed:bg-pink-300/10">
                      <span className={`tracker-category ${color}`} aria-hidden="true"><Icon size={15} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{title}</span>
                        <span className="block text-zinc-400">{completed.has(entry.id) ? "Concluído" : "Pendente"}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
