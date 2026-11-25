"use client";

import Link from "next/link";
import { Egg } from "lucide-react";
import { easterEggs, eggProgressLabel } from "@/easter-eggs/catalog";
import { useAchievements } from "@/achievements/context";
import { requirements } from "@/achievements/completion";
import { checklistCount, platinumCounts } from "@/achievements/progress";
import { useMissionProgress, useProgress } from "@/progress/progress-context";
import { mapItemsFor } from "@/map/real";
import { ProgressBar } from "./progress-bar";

export function AchievementDashboard() {
  const { saved, ready } = useAchievements();
  const missionProgress = useMissionProgress();
  const { showSpoilers } = useProgress();
  const foundItems = new Set(Object.entries(saved.items).flatMap(([requirement, ids]) => ids.filter((id) => mapItemsFor(requirement).includes(id)))).size;
  const platinum = platinumCounts(saved.obtained);
  const completed = checklistCount(saved, new Set(missionProgress.completedIds));

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
        <p className="mt-2 text-zinc-300">{showSpoilers && ready ? `${foundItems} ${foundItems === 1 ? "item encontrado" : "itens encontrados"} no mapa` : "Catálogo comunitário em auditoria."}</p>
        <Link href="/colecionaveis" className="mt-3 inline-flex min-h-11 items-center text-sm text-pink-300 underline">Abrir colecionáveis</Link>
      </section>
      <section className="panel p-5" aria-labelledby="dashboard-easter-eggs">
        <h2 id="dashboard-easter-eggs" className="flex items-center gap-2 text-xl font-bold"><Egg size={20} className="shrink-0 text-amber-300" aria-hidden="true" /> Easter Eggs</h2>
        <p role="status" className="mt-2 text-zinc-300">{ready ? `${eggProgressLabel(saved.easterEggs?.length ?? 0)} · ${easterEggs.length} entradas cadastradas` : "Restaurando progresso…"}</p>
        <Link href="/easter-eggs" className="mt-3 inline-flex min-h-11 items-center text-sm text-pink-300 underline">Abrir galeria de Easter Eggs</Link>
      </section>
    </div>
  );
}
