"use client";

import { useState } from "react";
import { Egg } from "lucide-react";
import { useAchievements } from "@/achievements/context";
import { canMarkEgg, canShowEgg, easterEggs, eggCategories, eggProgressLabel, eggStatuses, matchesEggFilters } from "@/easter-eggs/catalog";
import { normalizeSearch } from "@/map/real";
import { useProgress } from "@/progress/progress-context";
import { EasterEggDetails, EggFilters } from "./easter-egg-details";

export function EasterEggGallery() {
  const { showSpoilers, ready: spoilersReady } = useProgress();
  const { saved, ready, revealedEggs, toggleEggReveal } = useAchievements();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [completion, setCompletion] = useState("all");
  const search = normalizeSearch(query);
  const filtered = easterEggs.filter((egg) => {
    if (!canShowEgg(egg.id, showSpoilers, revealedEggs)) return !search && category === "all" && status === "all" && completion === "all";
    const found = saved.easterEggs?.includes(egg.id) ?? false;
    return matchesEggFilters(egg, category, status) &&
      (completion === "all" || (canMarkEgg(egg) && (completion === "found" ? found : !found))) &&
      normalizeSearch([egg.title, egg.location, eggCategories[egg.category], eggStatuses[egg.status], egg.description].join(" ")).includes(search);
  });

  return <div className="space-y-4">
    <section className="panel space-y-3 p-4" aria-label="Filtros de Easter Eggs">
      <p role="status" className="text-zinc-200">{ready ? `${eggProgressLabel(saved.easterEggs?.length ?? 0)}` : "Restaurando progresso…"} · {easterEggs.length} entradas cadastradas</p>
      <p className="text-sm text-zinc-300">Catálogo em expansão. Com os spoilers ocultos, revele um cartão para pesquisar ou filtrar pelos detalhes dele.</p>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr]">
        <label className="min-w-0 text-sm">Buscar descobertas
          <input type="search" className="mt-1 block min-h-11 w-full rounded-lg border border-white/20 bg-[#101119] px-3" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label className="min-w-0 text-sm">Estado da descoberta
          <select className="mt-1 block min-h-11 w-full rounded-lg border border-white/20 bg-[#101119] px-2" value={completion} onChange={(event) => setCompletion(event.target.value)}>
            <option value="all">Todas as descobertas</option><option value="found">Encontradas</option><option value="pending">Pendentes</option>
          </select>
        </label>
      </div>
      <EggFilters category={category} status={status} onCategory={setCategory} onStatus={setStatus} />
    </section>
    {!filtered.length && <p role="status" className="panel p-4">Nenhuma descoberta visível com os filtros atuais.</p>}
    <ul aria-label="Galeria de descobertas" className="grid gap-4 md:grid-cols-2">
      {filtered.map((egg) => <li className="min-w-0" key={egg.id}>
        {canShowEgg(egg.id, showSpoilers, revealedEggs) ? <EasterEggDetails egg={egg} showSpoilers={showSpoilers} /> :
          <div className="panel flex flex-wrap items-center justify-between gap-3 p-4">
            <span className="flex items-center gap-2 text-sm"><Egg size={17} className="text-amber-300" aria-hidden="true" /> Descoberta oculta {easterEggs.indexOf(egg) + 1}</span>
            <button type="button" disabled={!spoilersReady} className="min-h-11 rounded-lg border border-white/15 px-3 text-sm hover:bg-white/10" onClick={() => toggleEggReveal(egg.id)}>Revelar descoberta {easterEggs.indexOf(egg) + 1}</button>
          </div>}
      </li>)}
    </ul>
  </div>;
}
