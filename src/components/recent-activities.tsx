"use client";

import { Clock3 } from "lucide-react";
import { displayEntry, findEntry } from "@/progress/catalog";
import { useProgress } from "@/progress/progress-context";

export function RecentActivities() {
  const { activities, showSpoilers, ready } = useProgress();

  return (
    <section className="panel p-5" aria-labelledby="activity-title" aria-busy={!ready}>
      <h2 id="activity-title" className="text-xl font-bold">Atividades recentes</h2>
      {!ready || activities.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-6 text-center">
          <Clock3 className="mx-auto mb-3 text-violet-300" aria-hidden="true" />
          <p className="font-medium">{ready ? "Nenhuma atividade registrada" : "Restaurando atividades…"}</p>
          {ready && <p className="mt-1 text-sm text-zinc-400">Marque uma entrada do checklist para começar.</p>}
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm text-zinc-400">Ações no catálogo demonstrativo.</p>
          <ol className="mt-3 divide-y divide-white/10">
            {activities.map(({ entryId, completed }, index) => {
              const entry = findEntry(entryId);
              if (!entry) return null;

              const { title } = displayEntry(entry, showSpoilers);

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
