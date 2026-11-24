"use client";

import { Eye, EyeOff } from "lucide-react";
import { useProgress } from "@/progress/progress-context";

export function SpoilerControl() {
  const { ready, showSpoilers, toggleSpoilers } = useProgress();
  const Icon = showSpoilers ? Eye : EyeOff;

  return (
    <button
      type="button"
      aria-label="Mostrar spoilers"
      aria-pressed={showSpoilers}
      disabled={!ready}
      onClick={toggleSpoilers}
      className="flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm text-zinc-200 enabled:cursor-pointer enabled:hover:border-violet-300/60 disabled:opacity-60"
    >
      <Icon size={17} className="shrink-0 text-violet-300" aria-hidden="true" />
      Spoilers {showSpoilers ? "visíveis" : "ocultos"}
    </button>
  );
}
