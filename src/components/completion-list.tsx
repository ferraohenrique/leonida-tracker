"use client";

import { useState } from "react";
import { useAchievements } from "@/achievements/context";
import { completionGroups, requirements, type NumericRequirement, type Requirement } from "@/achievements/completion";
import { checklistCount, progressValue, requirementPercent, validCount } from "@/achievements/progress";
import { useMissionProgress, useProgress } from "@/progress/progress-context";
import { mapItemsFor } from "@/map/real";
import Link from "next/link";
import { ProgressBar } from "./progress-bar";

const number = new Intl.NumberFormat("pt-BR");
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const button = "min-h-11 rounded-lg border border-white/15 px-3 text-sm font-medium hover:bg-white/10 disabled:opacity-50";

function NumericControls({ requirement, value }: { requirement: NumericRequirement; value: number }) {
  const { ready, saved, setValue } = useAchievements();
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const max = requirement.available ?? Number.MAX_SAFE_INTEGER;
  const step = requirement.step ?? 1;
  if ((requirement.kind === "distinct" && requirement.itemIds) || saved.mapModes?.includes(requirement.id)) return null;

  function commit(raw: string) {
    const next = /^\d+$/.test(raw) ? validCount(Number(raw), max) : null;
    setError(next === null);
    setDraft(null);
    if (next !== null) setValue(requirement, () => next);
  }

  return (
    <>
      <form className="mt-3 flex flex-wrap items-center gap-2" onSubmit={(event) => {
        event.preventDefault();
        commit(draft ?? String(value));
      }}>
        <button type="button" className={button} aria-label={`Diminuir ${requirement.title}`} disabled={!ready || value === 0} onClick={() => {
          setDraft(null);
          setError(false);
          setValue(requirement, (current) => Math.max(0, current - step));
        }}>−</button>
        <input className="min-h-11 w-24 max-w-full rounded-lg border border-white/15 bg-[#101119] px-2 text-zinc-100"
          aria-label={`Valor de ${requirement.title}`} aria-invalid={error} inputMode="numeric"
          disabled={!ready} value={draft ?? String(value)} onChange={(event) => {
            setDraft(event.target.value);
            setError(false);
          }} />
        <button type="button" className={button} aria-label={`Aumentar ${requirement.title}`} disabled={!ready || value >= max} onClick={() => {
          setDraft(null);
          setError(false);
          setValue(requirement, (current) => current > max - step ? max : current + step);
        }}>+</button>
        <button type="submit" className={button} disabled={!ready || draft === null}>Salvar</button>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-orange-200">Informe um número inteiro entre 0 e {number.format(max)}.</p>}
    </>
  );
}

function MapCountControl({ id }: { id: string }) {
  const { ready, saved, setMapCountMode } = useAchievements();
  const active = saved.mapModes?.includes(id) ?? false;
  const [confirm, setConfirm] = useState(false);
  return <div className="mt-3 space-y-2 rounded-lg border border-white/10 p-3 text-sm">
    <p>{active ? "A meta usa itens únicos marcados no mapa." : "A meta usa a contagem manual."} Valor manual salvo: {saved.values[id] ?? 0}.</p>
    <p className="text-zinc-400">{mapItemsFor(id).length} posições rastreáveis da comunidade. As duas contagens ficam salvas separadamente.</p>
    {confirm && <p role="status">Trocar para os itens encontrados pode reduzir a contagem aplicada à meta.</p>}
    <div className="flex flex-wrap items-center gap-2">
      <button className={button} type="button" disabled={!ready} onClick={() => {
        if (!active && !confirm) { setConfirm(true); return; }
        setMapCountMode(id, !active);
        setConfirm(false);
      }}>{active ? "Voltar à contagem manual" : confirm ? "Confirmar contagem por itens" : "Usar itens do mapa"}</button>
      {confirm && <button className={button} type="button" onClick={() => setConfirm(false)}>Cancelar</button>}
      <Link href="/colecionaveis" className="px-2 text-pink-300 underline">Ver colecionáveis</Link>
    </div>
  </div>;
}

function RequirementCard({ requirement, value }: { requirement: Requirement; value: number }) {
  const { ready, setValue } = useAchievements();
  const { showSpoilers } = useProgress();
  const missionProgress = useMissionProgress();
  const format = requirement.kind === "money" ? money : number;
  const completed = value >= requirement.target;
  const available = "available" in requirement ? requirement.available : undefined;

  return (
    <li className="panel min-w-0 p-4">
      <h3 className="font-semibold">{requirement.title}</h3>
      <p className="mt-1 text-sm text-zinc-300">
        {format.format(value)} registrados · Meta {format.format(requirement.target)}
        {available !== undefined && ` · ${format.format(available)} disponíveis`}
      </p>
      <div className="mt-2"><ProgressBar label={`Progresso: ${requirement.title}`} value={requirementPercent(value, requirement.target)} color="text-orange-300" /></div>
      <p className={`mt-2 text-sm ${completed ? "text-pink-300" : "text-zinc-400"}`}>{completed ? "Meta cumprida" : "Meta pendente"}</p>
      {requirement.kind === "boolean" || requirement.kind === "related" ? (
        <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" className="size-5 shrink-0 accent-pink-400" checked={completed}
            disabled={!ready || (requirement.kind === "related" && !missionProgress.ready)}
            onChange={(event) => {
              if (requirement.kind === "related") missionProgress.setEntryCompleted(requirement.missionId, event.target.checked);
              else setValue(requirement, () => Number(event.target.checked));
            }} />
          Confirmar {requirement.title}
        </label>
      ) : <NumericControls requirement={requirement} value={value} />}
      {showSpoilers && mapItemsFor(requirement.id).length > 0 && <MapCountControl id={requirement.id} />}
      {showSpoilers && <p className="mt-2 text-sm leading-relaxed text-zinc-300">{requirement.guidance}</p>}
      {showSpoilers && <a className="mt-2 inline-block text-sm text-pink-300 underline" href={requirement.source}>Fonte da meta</a>}
    </li>
  );
}

export function CompletionList() {
  const { saved, ready } = useAchievements();
  const missionProgress = useMissionProgress();
  const completed = new Set(missionProgress.completedIds);
  const count = checklistCount(saved, completed);

  return (
    <div className="mt-6 space-y-6">
      <section className="panel p-4 sm:p-5" aria-labelledby="completion-summary">
        <h2 id="completion-summary" className="text-xl font-bold">Checklist do Leonida Tracker</h2>
        <p role="status" className="mt-2 text-zinc-200">
          {ready && missionProgress.ready ? `${count} de ${requirements.length} requisitos cumpridos` : "Restaurando progresso…"}
        </p>
        <p className="mt-2 text-sm text-zinc-400">Esta é a proporção de metas cumpridas no checklist. O percentual oficial deve ser consultado no jogo.</p>
      </section>
      {Object.entries(completionGroups).map(([id, title]) => (
        <section key={id} aria-labelledby={`completion-${id}`}>
          <h2 id={`completion-${id}`} className="mb-3 text-xl font-bold">{title}</h2>
          <ul className="grid gap-3 lg:grid-cols-2">
            {requirements.filter((requirement) => requirement.group === id).map((requirement) => (
              <RequirementCard key={requirement.id} requirement={requirement} value={progressValue(requirement, saved, completed)} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
