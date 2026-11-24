"use client";

import { useState } from "react";
import { useAchievements } from "@/achievements/context";
import { platinumCounts } from "@/achievements/progress";
import { requirements } from "@/achievements/completion";
import { grades, trophies, trophyCategories, trophyGuide, trophyRisks } from "@/achievements/trophies";
import { findMission } from "@/missions/catalog";
import { useProgress } from "@/progress/progress-context";
import { ProgressBar } from "./progress-bar";

const control = "min-h-11 w-full min-w-0 rounded-lg border border-white/15 bg-[#101119] px-3 text-zinc-100";

export function TrophyList() {
  const { showSpoilers } = useProgress();
  const { ready, saved, setTrophy } = useAchievements();
  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [risk, setRisk] = useState("");
  const obtained = new Set(saved.obtained);
  const counts = platinumCounts(saved.obtained);
  const query = search.trim().toLocaleLowerCase("pt-BR");
  const visible = trophies.map((trophy, index) => {
    const hidden = trophy.spoiler && !showSpoilers;
    return { trophy, hidden, title: hidden ? `Troféu oculto ${index + 1}` : trophy.titlePtBr ?? trophy.title };
  }).filter(({ trophy, title, hidden }) => {
    const searchable = hidden ? title : `${title} ${trophy.title}`;
    return searchable.toLocaleLowerCase("pt-BR").includes(query) &&
      (!grade || trophy.grade === grade) && (!category || trophy.category === category) &&
      (!status || obtained.has(trophy.id) === (status === "obtained")) && (!risk || trophy.risk === risk);
  });

  return (
    <div className="mt-6 space-y-4">
      <section className="panel p-4 sm:p-5" aria-labelledby="platinum-status" aria-busy={!ready}>
        <h2 id="platinum-status" className="text-xl font-bold">Progresso até a platina</h2>
        <p role="status" className="mt-2 text-zinc-200">
          {ready ? `${counts.total} de ${trophies.length} troféus obtidos · ${counts.done} de ${counts.required} requisitos para a platina` : "Restaurando progresso…"}
        </p>
        {ready && <div className="mt-3"><ProgressBar label="Requisitos para a platina" value={Math.floor(counts.done / counts.required * 100)} color="text-violet-300" /></div>}
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-300">
          {Object.entries(grades).map(([id, label]) => {
            const tier = trophies.filter((trophy) => trophy.grade === id);
            return <li key={id}>{label} {tier.filter(({ id }) => obtained.has(id)).length}/{tier.length}</li>;
          })}
        </ul>
        <p className="mt-3 text-sm text-zinc-400">Confira cada conquista no PS5 e marque-a manualmente aqui.</p>
      </section>

      <section className="panel p-4 sm:p-5" aria-labelledby="platinum-guide">
        <h2 id="platinum-guide" className="text-xl font-bold">Roteiro de platina</h2>
        <p className="mt-2 text-sm text-zinc-300">Estimativa editorial do PowerPyx: cerca de 200 horas e dificuldade 4/10. O tempo varia com a exploração e o ritmo de jogo.</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-300">
          <li><strong>Campanha.</strong> Faça salvamentos manuais antes de transições de capítulo. Confira os alertas de perdíveis e aceite o convite opcional do Capítulo 1 quando surgir.</li>
          <li><strong>Atividades e 100%.</strong> Registre descobertas durante a campanha. Depois do final, compare o checklist do jogo com as metas que faltam.</li>
          <li><strong>Missões secundárias.</strong> Complete as sequências exigidas pelos troféus e acompanhe no PS5 as oito que contam para Strangers &amp; Freaks.</li>
          <li><strong>Troféus restantes.</strong> Use os filtros de pendentes e confirme a platina no console quando os outros 54 troféus estiverem obtidos.</li>
        </ol>
        {showSpoilers && <a className="mt-3 inline-block text-pink-300 underline" href={trophyGuide}>Fonte do roteiro e da estimativa</a>}
      </section>

      <section aria-label="Filtros de troféus" className="panel grid gap-3 p-4 text-sm font-medium sm:grid-cols-2 xl:grid-cols-4">
        <label className="grid min-w-0 gap-1 sm:col-span-2">Buscar troféu
          <input type="search" className={control} value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <label className="grid min-w-0 gap-1">Raridade
          <select className={control} value={grade} onChange={(event) => setGrade(event.target.value)}>
            <option value="">Todas</option>{Object.entries(grades).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="grid min-w-0 gap-1">Categoria
          <select className={control} value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Todas</option>{Object.entries(trophyCategories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="grid min-w-0 gap-1">Estado
          <select className={control} value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">Todos</option><option value="obtained">Obtidos</option><option value="pending">Pendentes</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-1">Possibilidade de perda
          <select className={control} value={risk} onChange={(event) => setRisk(event.target.value)}>
            <option value="">Todas</option>{Object.entries(trophyRisks).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </section>
      <p role="status" className="text-sm text-zinc-400">{visible.length} {visible.length === 1 ? "troféu encontrado" : "troféus encontrados"}</p>
      {visible.length === 0 && <p className="panel p-4">Nenhum troféu corresponde aos filtros.</p>}
      <ul className="grid gap-3 lg:grid-cols-2">
        {visible.map(({ trophy, hidden, title }) => (
          <li key={trophy.id} className="panel min-w-0 p-4">
            <label className="flex min-h-11 cursor-pointer items-start gap-3">
              <input type="checkbox" className="mt-1 size-5 shrink-0 accent-pink-400" aria-label={title}
                disabled={!ready} checked={obtained.has(trophy.id)} onChange={(event) => setTrophy(trophy.id, event.target.checked)} />
              <span className="min-w-0">
                <span className="block font-semibold">{title}</span>
                <span className="block text-sm text-violet-300">{grades[trophy.grade]} · {trophyCategories[trophy.category]}</span>
              </span>
            </label>
            {hidden ? (
              <p className="ml-8 mt-1 text-sm text-zinc-400">Mostre os spoilers no cabeçalho para identificar a conquista.</p>
            ) : (
              <details className="ml-8 mt-1 text-sm leading-relaxed text-zinc-300">
                <summary className="cursor-pointer rounded py-1 font-medium text-pink-300">Detalhes e obtenção</summary>
                <p>{trophy.requirement}</p>
                <p className="mt-2">{trophy.method}</p>
                <p className="mt-2 text-zinc-400">{trophyRisks[trophy.risk]}</p>
                {showSpoilers && trophy.missionIds.map((id) => {
                  const mission = findMission(id);
                  return mission && <p key={id} className="mt-1">Missão relacionada: {mission.title}</p>;
                })}
                {trophy.requirementIds.map((id) => {
                  const requirement = requirements.find((item) => item.id === id);
                  return requirement && <p key={id} className="mt-1">Meta relacionada: {requirement.title}</p>;
                })}
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-pink-300">
                  <a href={trophy.source} className="underline">Ficha PS5 no Exophase</a>
                  {showSpoilers && <a href={trophy.methodSource} className="underline">Guia PowerPyx</a>}
                </div>
                <p className="mt-2 text-zinc-400">Verificação cruzada em <time dateTime={trophy.verifiedOn}>24/11/2026</time></p>
              </details>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
