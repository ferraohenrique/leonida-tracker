"use client";

import { useId, useState } from "react";
import { categoryLabels, displayEntry, type CatalogEntry, type Category } from "@/progress/catalog";
import { useProgress } from "@/progress/progress-context";

const selectClass = "min-h-11 w-full rounded-lg border border-white/15 bg-[#101119] px-3 text-zinc-100";

type CompletionFilter = "all" | "pending" | "completed";

export function Checklist({ entries }: { entries: readonly CatalogEntry[] }) {
  const headingId = useId();
  const [category, setCategory] = useState<Category | "all">("all");
  const [completion, setCompletion] = useState<CompletionFilter>("all");
  const { completedIds, showSpoilers, ready, setEntryCompleted } = useProgress();
  const completed = new Set(completedIds);
  const categories = [...new Set(entries.map((entry) => entry.category))];
  const visibleEntries = entries.filter((entry) =>
    (category === "all" || entry.category === category) &&
    (completion === "all" || completed.has(entry.id) === (completion === "completed")),
  );

  return (
    <section aria-labelledby={headingId} className="panel mt-8 p-4 sm:p-6">
      <h2 id={headingId} className="text-xl font-bold">Checklist demonstrativo</h2>
      <p className="mt-1 text-sm text-zinc-400">As entradas abaixo são exemplos fictícios.</p>

      <div className="my-5 flex flex-wrap gap-4">
        {categories.length > 1 && (
          <label className="block w-full max-w-60 space-y-1 text-sm font-medium">
            <span>Categoria</span>
            <select className={selectClass} value={category} onChange={(event) => setCategory(event.target.value as Category | "all")}>
              <option value="all">Todas as categorias</option>
              {categories.map((item) => <option key={item} value={item}>{categoryLabels[item]}</option>)}
            </select>
          </label>
        )}
        <label className="block w-full max-w-60 space-y-1 text-sm font-medium">
          <span>Estado de conclusão</span>
          <select className={selectClass} value={completion} onChange={(event) => setCompletion(event.target.value as CompletionFilter)}>
            <option value="all">Todos os estados</option>
            <option value="pending">Pendentes</option>
            <option value="completed">Concluídas</option>
          </select>
        </label>
      </div>

      {!ready ? (
        <p role="status" className="text-sm text-zinc-400">Restaurando progresso local…</p>
      ) : visibleEntries.length === 0 ? (
        <p role="status" className="rounded-lg border border-dashed border-white/15 p-4 text-sm text-zinc-300">
          Nenhuma entrada corresponde aos filtros.
        </p>
      ) : (
        <ul className="space-y-3">
          {visibleEntries.map((entry) => {
            const { title, description } = displayEntry(entry, showSpoilers);
            const checked = completed.has(entry.id);

            return (
              <li key={entry.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#101119] p-4 hover:border-pink-300/40">
                  <input
                    type="checkbox"
                    checked={checked}
                    aria-labelledby={`${headingId}-${entry.id}-title`}
                    aria-describedby={`${headingId}-${entry.id}-description`}
                    onChange={(event) => setEntryCompleted(entry.id, event.target.checked)}
                    className="mt-0.5 size-5 shrink-0 accent-pink-400"
                  />
                  <span className="min-w-0">
                    <span id={`${headingId}-${entry.id}-title`} className="block font-semibold">{title}</span>
                    <span id={`${headingId}-${entry.id}-description`} className="mt-1 block text-sm text-zinc-400">{description}</span>
                    <span className="mt-2 block text-sm text-violet-300">{categoryLabels[entry.category]}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
