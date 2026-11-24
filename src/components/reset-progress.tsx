"use client";

import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useProgress } from "@/progress/progress-context";

export function ResetProgress() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const { ready, completedIds, activities, resetProgress } = useProgress();

  return (
    <>
      <button
        type="button"
        disabled={!ready || (completedIds.length === 0 && activities.length === 0)}
        onClick={() => {
          setMessage("");
          dialog.current?.showModal();
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-zinc-200 enabled:cursor-pointer enabled:hover:border-orange-300/60 disabled:opacity-50"
      >
        <RotateCcw size={16} aria-hidden="true" /> Reiniciar progresso
      </button>

      <dialog ref={dialog} aria-labelledby="reset-title" aria-describedby="reset-description"
        className="panel inset-0 m-auto w-[calc(100%-2rem)] max-w-md p-5 text-zinc-100 backdrop:bg-black/70 sm:p-6">
        <h2 id="reset-title" className="text-xl font-bold">Reiniciar progresso demonstrativo?</h2>
        <p id="reset-description" className="mt-3 text-sm leading-relaxed text-zinc-300">
          As marcações e o histórico do catálogo demonstrativo serão apagados. Sua preferência de spoilers será preservada.
        </p>
        <form method="dialog" className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="submit" autoFocus className="min-h-11 cursor-pointer rounded-lg border border-white/20 px-3 text-sm hover:bg-white/10">
            Cancelar
          </button>
          <button
            type="submit"
            onClick={() => {
              resetProgress();
              setMessage("Progresso demonstrativo reiniciado.");
            }}
            className="min-h-11 cursor-pointer rounded-lg bg-orange-300 px-3 text-sm font-semibold text-zinc-950 hover:bg-orange-200"
          >
            Apagar marcações
          </button>
        </form>
      </dialog>
      <span role="status" className="sr-only">{message}</span>
    </>
  );
}
