"use client";

import { Clock3 } from "lucide-react";
import { displayEntry, findEntry } from "@/progress/catalog";
import { findMission, missionTitle } from "@/missions/catalog";
import { useMissionProgress, useProgress } from "@/progress/progress-context";

export function RecentActivities({ real = false }: { real?: boolean }) {
  const demo = useProgress();
  const actual = useMissionProgress();
  const { activities, ready } = real ? actual : demo;
  const headingId = real ? "mission-activity-title" : "activity-title";

  return (
    <section className="panel p-5" aria-labelledby={headingId} aria-busy={!ready}>
      <h2 id={headingId} className="text-xl font-bold">{real ? "Atividades recentes de missões reais" : "Atividades recentes"}</h2>
      {!ready || activities.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-6 text-center">
          <Clock3 className="mx-auto mb-3 text-violet-300" aria-hidden="true" />
          <p className="font-medium">{ready ? "Nenhuma atividade registrada" : "Restaurando atividades…"}</p>
          {ready && <p className="mt-1 text-sm text-zinc-400">Marque uma entrada do checklist para começar.</p>}
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm text-zinc-400">{real ? "Ações no catálogo de missões reais." : "Ações no catálogo demonstrativo."}</p>
          <ol className="mt-3 divide-y divide-white/10">
            {activities.map(({ entryId, completed }, index) => {
              const mission = real ? findMission(entryId) : undefined;
              const entry = real ? undefined : findEntry(entryId);
              const title = mission ? missionTitle(mission, demo.showSpoilers)
                : entry ? displayEntry(entry, demo.showSpoilers).title : undefined;
              if (!title) return null;

              return (
                <li key={`${entryId}-${index}`} className="flex flex-wrap items-baseline gap-x-2 gap-y-1 py-2.5 text-sm">
                  <span className={completed ? "text-pink-300" : "text-zinc-400"}>
                    {completed ? "Concluída" : "Desmarcada"}
                  </span>
                  <span className="min-w-0 text-zinc-100">{title}</span>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </section>
  );
}
