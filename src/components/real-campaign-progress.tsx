"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";
import { missions, referenceStoryCount } from "@/missions/catalog";
import { useMissionProgress } from "@/progress/progress-context";

const mainMissions = missions.filter((mission) => mission.category === "main-mission");

export function RealCampaignProgress() {
  const { completedIds, ready } = useMissionProgress();
  const done = mainMissions.filter(({ id }) => completedIds.includes(id)).length;

  return (
    <section className="panel p-5" aria-labelledby="real-campaign-title" aria-busy={!ready}>
      <h2 id="real-campaign-title" className="flex items-center gap-2 text-xl font-bold">
        <BookOpen size={20} className="text-pink-300" aria-hidden="true" /> Campanha de GTA VI
      </h2>
      <p className="mt-2 font-semibold" role="status">
        {ready ? `${done} de ${mainMissions.length} missões principais cadastradas concluídas` : "Restaurando progresso…"}
      </p>
      <p className="mt-1 text-sm text-zinc-300">O catálogo cobre as {referenceStoryCount} principais do recorte editorial. O percentual real permanece indisponível enquanto houver divergências sobre a composição da campanha.</p>
      <Link href="/campanha" className="mt-3 inline-flex min-h-11 items-center rounded text-sm font-medium text-pink-300 underline underline-offset-4">
        Abrir guia da campanha
      </Link>
    </section>
  );
}
