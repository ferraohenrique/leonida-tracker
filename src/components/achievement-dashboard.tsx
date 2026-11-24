"use client";

import Link from "next/link";
import { useAchievements } from "@/achievements/context";
import { requirements } from "@/achievements/completion";
import { checklistCount, platinumCounts } from "@/achievements/progress";
import { useMissionProgress } from "@/progress/progress-context";
import { ProgressBar } from "./progress-bar";

export function AchievementDashboard() {
  const { saved, ready } = useAchievements();
  const missionProgress = useMissionProgress();
  const platinum = platinumCounts(saved.obtained);
  const completed = checklistCount(saved, new Set(missionProgress.completedIds));

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <section className="panel p-5" aria-labelledby="dashboard-real-platinum" aria-busy={!ready}>
        <h2 id="dashboard-real-platinum" className="text-xl font-bold">Platina no PS5</h2>
        <p role="status" className="mt-2 text-zinc-300">
          {ready ? `${platinum.done} de ${platinum.required} requisitos de platina` : "Restaurando progresso…"}
        </p>
        {ready && <div className="mt-3"><ProgressBar label="Requisitos de platina no PS5" value={Math.floor(platinum.done / platinum.required * 100)} color="text-violet-300" /></div>}
        <Link href="/platina" className="mt-3 inline-flex min-h-11 items-center text-sm text-pink-300 underline">Abrir guia de platina</Link>
      </section>
      <section className="panel p-5" aria-labelledby="dashboard-real-completion" aria-busy={!ready || !missionProgress.ready}>
        <h2 id="dashboard-real-completion" className="text-xl font-bold">Requisitos de 100%</h2>
        <p role="status" className="mt-2 text-zinc-300">
          {ready && missionProgress.ready ? `${completed} de ${requirements.length} metas do checklist` : "Restaurando progresso…"}
        </p>
        {ready && missionProgress.ready && <div className="mt-3"><ProgressBar label="Proporção do checklist de 100%" value={Math.floor(completed / requirements.length * 100)} color="text-orange-300" /></div>}
        <Link href="/progresso" className="mt-3 inline-flex min-h-11 items-center text-sm text-pink-300 underline">Abrir checklist de 100%</Link>
      </section>
      <section className="panel p-5" aria-labelledby="dashboard-real-collectibles">
        <h2 id="dashboard-real-collectibles" className="text-xl font-bold">Colecionáveis</h2>
        <p className="mt-2 text-zinc-300">Catálogo individual real indisponível.</p>
        <p className="mt-2 text-sm text-zinc-400">As metas agregadas estão no checklist de 100%. O mapa mantém os colecionáveis fictícios identificados.</p>
      </section>
    </div>
  );
}
