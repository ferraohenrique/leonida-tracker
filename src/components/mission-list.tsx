"use client";

import { useState } from "react";
import { chapters, findMission, missionMatches, missions, missionSources, missionTitle, referenceStoryCount, storyCountSource } from "@/missions/catalog";
import type { MissionEntry } from "@/missions/types";
import { useMissionProgress, useProgress } from "@/progress/progress-context";

const control = "min-h-11 w-full min-w-0 rounded-lg border border-white/15 bg-[#101119] px-3 text-zinc-100";
const verificationDate = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

function MissionRow({ mission, focused = false }: { mission: MissionEntry; focused?: boolean }) {
  const { showSpoilers } = useProgress();
  const { ready, completedIds, setEntryCompleted } = useMissionProgress();
  const hidden = mission.spoiler && !showSpoilers;
  const title = missionTitle(mission, showSpoilers);
  const category = {
    main: "Principal · recorte de referência",
    optional: "Opcional",
    secondary: "Secundária independente",
    task: "Tarefa adicional · fora do cálculo da campanha",
  }[mission.kind];

  return (
    <li className="rounded-xl border border-white/10 bg-[#101119] p-3 sm:p-4">
      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          aria-label={title}
          className="size-5 shrink-0 accent-pink-400"
          checked={completedIds.includes(mission.id)}
          disabled={!ready}
          onChange={(event) => setEntryCompleted(mission.id, event.target.checked)}
        />
        <span className="min-w-0">
          <span className="block font-semibold">{title}</span>
          <span className="block text-sm text-violet-300">{category}</span>
        </span>
      </label>
      {hidden ? (
        <p className="ml-8 mt-1 text-sm text-zinc-400">Mostre os spoilers no cabeçalho para consultar os detalhes.</p>
      ) : (
        <details open={focused || undefined} className="ml-8 mt-1 text-sm text-zinc-300">
          <summary className="min-h-8 cursor-pointer rounded py-1 font-medium text-pink-300">Detalhes e fontes</summary>
          {mission.titlePtBr && <p className="mt-1">Nome original: {mission.title}</p>}
          <p className="mt-1">{mission.description}</p>
          {mission.aliases?.length ? <p className="mt-1">Também referida como: {mission.aliases.join(" · ")}</p> : null}
          {mission.characters && <p className="mt-1">Personagens jogáveis: {mission.characters.join(" e ")}</p>}
          {mission.referenceOrder && <p className="mt-1">Posição de referência no capítulo: {mission.referenceOrder}</p>}
          {mission.prerequisiteIds?.map((id) => {
            const prerequisite = findMission(id);
            return prerequisite && <p key={id} className="mt-1">Pré-requisito: {missionTitle(prerequisite, showSpoilers)}</p>;
          })}
          <p className="mt-2 text-zinc-400">
            Verificação cruzada em <time dateTime={mission.verifiedOn}>{verificationDate.format(new Date(mission.verifiedOn))}</time>
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
            {mission.walkthrough && (
              <li><a className="text-pink-300 underline underline-offset-4" href={mission.walkthrough}>PowerPyx · ficha da missão</a></li>
            )}
            {mission.sources.map((source) => (
              <li key={source}><a className="text-pink-300 underline underline-offset-4" href={missionSources[source].url}>{missionSources[source].label}</a></li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}

export function MissionList({ filters = false, missionId }: { filters?: boolean; missionId?: string }) {
  const { showSpoilers } = useProgress();
  const { ready, completedIds } = useMissionProgress();
  const [query, setQuery] = useState("");
  const [chapterFilter, setChapterFilter] = useState("");
  const [character, setCharacter] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const completed = new Set(completedIds);
  const chapterTitle = (chapter: typeof chapters[number]) =>
    `Capítulo ${chapter.number}${showSpoilers ? ` · ${chapter.title}` : ""}`;
  const visible = missions.filter((mission) =>
    (!missionId || mission.id === missionId) &&
    (!chapterFilter || String(mission.chapter) === chapterFilter) &&
    (!category || mission.kind === category) &&
    (!status || completed.has(mission.id) === (status === "completed")) &&
    missionMatches(mission, query, showSpoilers ? character : "", showSpoilers),
  );

  return (
    <div className="mt-6 space-y-4">
      <p className="text-sm leading-relaxed text-violet-200">
        A referência lista <strong>{referenceStoryCount} missões principais</strong>. O checklist cobre esse recorte e inclui entradas adicionais verificadas. A ordem serve de referência e pode variar no jogo.{" "}
        {showSpoilers && <a className="underline underline-offset-4" href={storyCountSource.url}>Fonte da contagem: {storyCountSource.label} (contém spoilers)</a>}
      </p>
      {filters && (
        <section aria-label="Filtros de missões" className="panel p-4 sm:p-5">
          <div className="grid gap-3 text-sm font-medium sm:grid-cols-2 xl:grid-cols-4">
            <label className="grid gap-1 sm:col-span-2">
              Buscar por nome
              <input type="search" className={control} value={query} onChange={(event) => setQuery(event.target.value)} />
            </label>
            <label className="grid gap-1">
              Capítulo
              <select className={control} value={chapterFilter} onChange={(event) => setChapterFilter(event.target.value)}>
                <option value="">Todos os capítulos</option>
                {chapters.map((chapter) => <option key={chapter.number} value={chapter.number}>{chapterTitle(chapter)}</option>)}
              </select>
            </label>
            <label className="grid gap-1">
              Personagem
              <select className={control} disabled={!showSpoilers} value={showSpoilers ? character : ""} onChange={(event) => setCharacter(event.target.value)}>
                <option value="">{showSpoilers ? "Todos os personagens" : "Disponível com spoilers"}</option>
                {showSpoilers && <><option>Jason</option><option>Lucia</option></>}
              </select>
            </label>
            <label className="grid gap-1">
              Categoria
              <select className={control} value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">Todas as categorias</option>
                <option value="main">Principais</option>
                <option value="optional">Opcionais</option>
                <option value="secondary">Secundárias independentes</option>
                <option value="task">Tarefas adicionais</option>
              </select>
            </label>
            <label className="grid gap-1">
              Estado de conclusão
              <select className={control} value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="">Todos os estados</option>
                <option value="pending">Pendentes</option>
                <option value="completed">Concluídas</option>
              </select>
            </label>
          </div>
        </section>
      )}
      {!ready ? <p role="status">Restaurando progresso das missões…</p> : (
        <>
          {filters && <p role="status" className="text-sm text-zinc-400">{visible.length} {visible.length === 1 ? "missão encontrada" : "missões encontradas"}</p>}
          {chapters.map((chapter) => {
            const entries = visible.filter((mission) => mission.chapter === chapter.number);
            if (filters && entries.length === 0) return null;

            const registered = missions.filter((mission) => mission.chapter === chapter.number);
            const main = registered.filter((mission) => mission.category === "main-mission");
            const optionalCount = registered.filter(({ kind }) => kind === "optional").length;
            const secondaryCount = registered.filter(({ kind }) => kind === "secondary").length;
            const taskCount = registered.filter(({ kind }) => kind === "task").length;
            const done = registered.filter((mission) => completed.has(mission.id)).length;
            return (
              <section key={chapter.number} aria-labelledby={`chapter-${chapter.number}`} className="panel p-4 sm:p-5">
                <h2 id={`chapter-${chapter.number}`} className="text-xl font-bold">{chapterTitle(chapter)}</h2>
                <p className="mt-1 text-sm text-zinc-300">
                  {main.length} de {chapter.referenceMainCount} principais cadastradas
                   · {optionalCount} opcionais · {secondaryCount} secundárias · {taskCount} tarefas
                </p>
                <p className="mt-1 text-sm text-zinc-400">
                  No checklist: {done} {done === 1 ? "concluída" : "concluídas"} · {registered.length - done} {registered.length - done === 1 ? "pendente" : "pendentes"}
                </p>
                <ul className="mt-4 space-y-2">
                  {entries.map((mission) => <MissionRow key={mission.id} mission={mission} focused={Boolean(missionId)} />)}
                </ul>
              </section>
            );
          })}
          {visible.length === 0 && <p className="panel p-4">Nenhuma missão corresponde aos filtros.</p>}
        </>
      )}
    </div>
  );
}
