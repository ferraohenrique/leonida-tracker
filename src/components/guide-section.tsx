"use client";

import type { GuideNote } from "@/progress/guide";
import { useProgress } from "@/progress/progress-context";

export function GuideSection({ title, notes }: { title: string; notes: readonly GuideNote[] }) {
  const { showSpoilers } = useProgress();

  return (
    <section className="panel mt-6 p-4 sm:p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <ul className="mt-3 divide-y divide-white/10">
        {notes.map((note) => {
          const hidden = note.spoiler && !showSpoilers;

          return (
            <li key={note.id} className="py-3">
              {note.kind === "demo" && (
                <p className="mb-1 text-sm text-violet-300">Exemplo fictício</p>
              )}
              <h3 className="font-semibold">{hidden ? "Nota com spoiler oculto" : note.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                {hidden ? "Mostre os spoilers no cabeçalho para ler os detalhes." : note.description}
              </p>
              {!hidden && note.kind === "verified" && (
                <a href={note.source.url} className="mt-2 inline-block text-sm text-pink-300 underline underline-offset-4">
                  Fonte: {note.source.label}<span className="sr-only"> — {note.title}</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
