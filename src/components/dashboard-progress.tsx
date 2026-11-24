"use client";

import { BookOpen, Gem, Target, Trophy } from "lucide-react";
import { calculateProgress } from "@/progress/calculate";
import { catalog, type Indicator } from "@/progress/catalog";
import { useProgress } from "@/progress/progress-context";
import { ResetProgress } from "./reset-progress";
import { ProgressCard } from "./progress-card";

const indicators = [
  { id: "campaign", title: "Campanha", icon: BookOpen, color: "text-pink-300" },
  { id: "platinum", title: "Platina", icon: Trophy, color: "text-violet-300" },
  { id: "completion", title: "Conclusão 100%", icon: Target, color: "text-orange-300" },
  { id: "collectibles", title: "Colecionáveis", icon: Gem, color: "text-fuchsia-300" },
] satisfies { id: Indicator; title: string; icon: typeof BookOpen; color: string }[];

export function DashboardProgress() {
  const { completedIds, ready } = useProgress();
  const completed = new Set(completedIds);

  return (
    <section aria-labelledby="progress-title" aria-busy={!ready}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 id="progress-title" className="text-xl font-bold">Seu progresso</h2>
          <p className="text-sm text-zinc-400">Indicadores demonstrativos</p>
        </div>
        <ResetProgress />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {indicators.map(({ id, ...indicator }) => (
          <ProgressCard
            key={id}
            {...indicator}
            value={ready ? calculateProgress(catalog, completed, id) : null}
            loading={!ready}
          />
        ))}
      </div>
    </section>
  );
}
