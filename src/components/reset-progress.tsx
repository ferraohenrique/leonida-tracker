"use client";

import { useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useAchievements } from "@/achievements/context";
import { useMissionProgress, useProgress } from "@/progress/progress-context";

export function ResetProgress({ real = false }: { real?: boolean }) {
  const title = useId();
  const description = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const demo = useProgress();
  const missions = useMissionProgress();
  const achievements = useAchievements();
  const { ready, resetProgress } = real ? missions : demo;
  const eligible = real
    ? achievements.ready && (missions.completedIds.length > 0 || missions.activities.length > 0 ||
      achievements.saved.obtained.length > 0 || Object.keys(achievements.saved.values).length > 0 ||
      Object.keys(achievements.saved.items).length > 0 || Boolean(achievements.saved.mapModes?.length) || Boolean(achievements.saved.easterEggs?.length))
    : demo.completedIds.length > 0 || demo.activities.length > 0;
  const scope = real ? "real" : "demonstrativo";

  return (
    <>
      <button
        type="button"
        disabled={!ready || !eligible}
        onClick={() => {
          setMessage("");
          dialog.current?.showModal();
        }}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-zinc-200 enabled:cursor-pointer enabled:hover:border-orange-300/60 disabled:opacity-50"
      >
        <RotateCcw size={16} aria-hidden="true" /> Reiniciar progresso {scope}
      </button>

      <dialog ref={dialog} aria-labelledby={title} aria-describedby={description}
        className="panel inset-0 m-auto w-[calc(100%-2rem)] max-w-md p-5 text-zinc-100 backdrop:bg-black/70 sm:p-6">
        <h2 id={title} className="text-xl font-bold">Reiniciar progresso {scope}?</h2>
        <p id={description} className="mt-3 text-sm leading-relaxed text-zinc-300">
          {real ? "As marcações de missões, troféus, metas, colecionáveis, Easter Eggs e o histórico real serão apagados." : "As marcações e o histórico do catálogo demonstrativo serão apagados."} Sua preferência de spoilers será preservada.
        </p>
        <form method="dialog" className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="submit" autoFocus className="min-h-11 cursor-pointer rounded-lg border border-white/20 px-3 text-sm hover:bg-white/10">
            Cancelar
          </button>
          <button
            type="submit"
            onClick={() => {
              resetProgress();
              if (real) achievements.reset();
              setMessage(`Progresso ${scope} reiniciado.`);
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
