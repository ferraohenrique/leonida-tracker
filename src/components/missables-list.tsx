"use client";

import { lossLabels, missables } from "@/achievements/missables";
import { findMission } from "@/missions/catalog";
import { useProgress } from "@/progress/progress-context";

export function MissablesList() {
  const { showSpoilers } = useProgress();

  return (
    <div className="mt-6 space-y-4">
      <p className="text-sm text-zinc-300">Consulte os alertas antes de concluir capítulos. Mantenha um salvamento manual separado quando quiser preservar uma oportunidade.</p>
      <ul className="grid gap-3 lg:grid-cols-2">
        {missables.map((item) => (
          <li key={item.id} className="panel min-w-0 p-4 sm:p-5">
            <p className="text-sm font-medium text-orange-200">Capítulo {item.chapter} · {lossLabels[item.loss]}</p>
            <h2 className="mt-1 text-lg font-semibold">{showSpoilers ? item.title : "Alerta preventivo"}</h2>
            <p className="mt-1 text-sm text-zinc-300">{item.warning}</p>
            {showSpoilers && (
              <details className="mt-2 text-sm text-zinc-300">
                <summary className="cursor-pointer rounded py-1 font-medium text-pink-300">Disponibilidade, impacto e fontes</summary>
                <dl className="mt-2 space-y-2">
                  {[
                    ["Quando abre", item.opens], ["Quando fecha", item.closes],
                    ["Recuperação", item.recovery], ["Campanha", item.campaign],
                    ["Platina", item.platinum], ["100%", item.completion],
                  ].map(([label, value]) => <div key={label}><dt className="font-semibold text-zinc-100">{label}</dt><dd>{value}</dd></div>)}
                </dl>
                <p className="mt-2">{item.missionIds.map((id) => findMission(id)?.title).filter(Boolean).join(" · ")}</p>
                <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-pink-300">
                  {item.sources.map((source) => <li key={source.url}><a href={source.url} className="underline">{source.label}</a></li>)}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
