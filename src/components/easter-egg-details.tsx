"use client";

import { useId } from "react";
import Link from "next/link";
import { Egg, Eye, MapPin } from "lucide-react";
import { useAchievements } from "@/achievements/context";
import { canMarkEgg, eggCategories, eggMapHref, eggStatuses, verificationDate, type EasterEgg } from "@/easter-eggs/catalog";

const button = "inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-50";
const control = "mt-1 block min-h-11 w-full rounded-lg border border-white/20 bg-[#101119] px-2";

export function EggFilters({ category, status, onCategory, onStatus }: {
  category: string;
  status: string;
  onCategory: (value: string) => void;
  onStatus: (value: string) => void;
}) {
  return <div className="grid min-w-0 gap-3">
    <label className="min-w-0 text-sm">Subcategoria
      <select className={control} value={category} onChange={(event) => onCategory(event.target.value)}>
        <option value="all">Todas as subcategorias</option>
        {Object.entries(eggCategories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    <label className="min-w-0 text-sm">Confirmação
      <select className={control} value={status} onChange={(event) => onStatus(event.target.value)}>
        <option value="all">Todos os estados</option>
        {Object.entries(eggStatuses).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
  </div>;
}

export function EasterEggDetails({ egg, showSpoilers, inMap = false }: {
  egg: EasterEgg;
  showSpoilers: boolean;
  inMap?: boolean;
}) {
  const headingId = useId();
  const { ready, saved, setEggFound, toggleEggReveal } = useAchievements();
  const found = saved.easterEggs?.includes(egg.id) ?? false;
  const conditions = [
    ["Local", egg.location], ["Horário", egg.time], ["Clima", egg.weather], ["Personagem", egg.character],
    ["Capítulo", egg.chapter], ["Pré-requisitos", egg.prerequisites],
  ];
  const actions = (
    <div className="flex flex-wrap gap-2">
      {canMarkEgg(egg) && <button type="button" className={button} disabled={!ready} aria-pressed={found}
        onClick={() => setEggFound(egg.id, !found)}>{found ? "Desmarcar descoberta" : "Marcar descoberta"}</button>}
      {egg.map && !inMap && <Link className={button} href={eggMapHref(egg.id)}><MapPin size={16} aria-hidden="true" /> Localizar no mapa</Link>}
      {!showSpoilers && <button type="button" className={button} onClick={() => toggleEggReveal(egg.id)}><Eye size={16} aria-hidden="true" /> Ocultar descoberta</button>}
    </div>
  );
  return <section className={inMap ? "min-w-0 space-y-2 p-2" : "panel min-w-0 space-y-3 border-amber-300/25 p-4"} aria-labelledby={headingId}>
    <div className="flex items-start gap-2">
      <Egg size={20} className="mt-0.5 shrink-0 text-amber-300" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-sm text-amber-200">{eggCategories[egg.category]}</p>
        <h2 id={headingId} className="break-words text-lg font-semibold">{egg.title}</h2>
        <p className="text-sm text-zinc-300">{eggStatuses[egg.status]} · Spoiler {egg.spoiler}</p>
      </div>
    </div>
    {inMap && actions}
    <p className="text-sm leading-relaxed text-zinc-200">{egg.description}</p>
    {egg.instructions && <p className="text-sm leading-relaxed text-zinc-200"><strong>Como encontrar</strong> {egg.instructions}</p>}
    {conditions.some(([, value]) => value !== undefined) && <dl className="grid gap-1 text-sm">
      {conditions.filter(([, value]) => value !== undefined).map(([label, value]) => <div key={label} className="flex flex-wrap gap-x-2">
        <dt className="font-semibold text-zinc-200">{label}</dt><dd className="text-zinc-300">{value}</dd>
      </div>)}
    </dl>}
    {!egg.map && <p className="text-sm text-amber-200">Sem coordenadas verificadas para um marcador.</p>}
    {!inMap && actions}
    <p className="text-xs text-zinc-400">Fontes consultadas em {verificationDate}</p>
    <ul className="space-y-1 break-words text-sm">
      {egg.sources.map(({ label, url }) => <li key={url}><a href={url} className="text-pink-300 underline">{label}</a></li>)}
    </ul>
  </section>;
}
