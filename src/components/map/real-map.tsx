"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Egg, Focus, Gem, MapPin, PanelLeftClose, Search, SlidersHorizontal, X } from "lucide-react";
import { useAchievements } from "@/achievements/context";
import { requirements } from "@/achievements/completion";
import { eggCategories, eggPointId, eggStatuses, matchesEggFilters } from "@/easter-eggs/catalog";
import { communityPointMapId, curatedMapPoints, currentPointId } from "@/easter-eggs/map";
import { EasterEggDetails, EggFilters } from "@/components/easter-egg-details";
import type { LatLngBoundsLiteral } from "leaflet";
import { calibratedPoster, posterDimensions, type Affine } from "@/map/calibration";
import { useLocalPoster, type PosterFrame } from "@/map/use-local-poster";
import { findMission } from "@/missions/catalog";
import { curatedPoints } from "@/map/curation";
import { activeCategories, categoryStyle, categoryToggle, filterKinds, groups, initialKinds } from "@/map/categories";
import { useMissionProgress, useProgress } from "@/progress/progress-context";
import { categoryNames, collectibleKinds, dataLicense, gtadbSource, mapItemsFor, mapSource, pointMatches, pointSource, type RealPoint } from "@/map/real";

const RealCanvas = dynamic(() => import("./real-canvas"), { ssr: false, loading: () => <p role="status" className="panel p-5">Abrindo mapa…</p> });
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-50";
const formatter = new Intl.NumberFormat("pt-BR");
const decimals = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
const posterScale = 4;
const posterBounds: LatLngBoundsLiteral = [[-posterDimensions.height / posterScale, 0], [0, posterDimensions.width / posterScale]];

function positionOnPoster(point: RealPoint, transform: Affine) {
  const { x, y } = transform(point);
  if (x < 0 || y < 0 || x > posterDimensions.width || y > posterDimensions.height) return undefined;
  return { ...point, x: x / posterScale, y: y / posterScale };
}

function useMapCatalog() {
  const [points, setPoints] = useState<RealPoint[]>([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/maps/locais.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<RealPoint[]>;
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Catálogo inválido");
        setPoints(data);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setError(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);

  return { points, error, loading, retry: () => {
    setError(false);
    setLoading(true);
    setAttempt((current) => current + 1);
  } };
}

function LocalPoster({ active, onFrame }: { active: boolean; onFrame: (frame: PosterFrame | null) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [calibrationError, setCalibrationError] = useState("");
  const [verifiedImage, setVerifiedImage] = useState(false);
  const [calibration, setCalibration] = useState<ReturnType<typeof calibratedPoster> | null>(null);
  useEffect(() => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    queueMicrotask(() => setUrl(objectUrl));
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return <details className="panel p-4">
    <summary className="cursor-pointer font-semibold">Visualizar pôster local</summary>
    <p className="my-2 text-sm text-zinc-300">Para usar outro pôster de 2.805 × 3.840, selecione o JPG e seu JSON de calibração. Créditos à Rockstar Games.</p>
    <div className="grid gap-2 text-sm sm:grid-cols-2">
      <label>Pôster JPG
    <input type="file" accept="image/jpeg" aria-label="Selecionar pôster JPG" className="min-h-11 max-w-full text-sm"
      onChange={(event) => {
        setError("");
        setVerifiedImage(false);
        onFrame(null);
        const image = event.target.files?.[0];
        setUrl("");
        setFile(image?.type === "image/jpeg" ? image : null);
        if (image && image.type !== "image/jpeg") setError("Selecione um arquivo JPG.");
      }} /></label>
      <label>Calibração JSON
        <input type="file" accept=".json,application/json" aria-label="Selecionar calibração JSON" className="block min-h-11 max-w-full"
          onChange={async (event) => {
            const file = event.target.files?.[0];
            onFrame(null);
            setCalibration(null);
            setCalibrationError("");
            if (!file) return;
            try {
              setCalibration(calibratedPoster(JSON.parse(await file.text())));
            } catch (error) {
              setCalibrationError(error instanceof Error ? error.message : "Calibração inválida.");
            }
          }} />
      </label>
    </div>
    {calibrationError && <p role="alert" className="text-orange-200">{calibrationError}</p>}
    {calibration && <p role="status" className="my-2 text-sm text-zinc-300">Validação da calibração: {decimals.format(calibration.validation.rms)} px RMS · até {decimals.format(calibration.validation.max)} px.</p>}
    {calibration && verifiedImage && <button type="button" className={button} onClick={() => onFrame(active ? null : { url, transform: calibration.transform })}>{active ? "Usar grade" : "Sobrepor marcadores no pôster"}</button>}
    {error && <p role="alert" className="text-orange-200">{error}</p>}
    {/* The file is private to this browser tab and Next's server cannot optimize it. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {url && <img hidden={active} src={url} alt="Pôster de Leonida da Rockstar Games" className="mt-2 h-auto max-h-[75svh] max-w-full rounded-lg object-contain"
      onError={() => { setUrl(""); setError("O navegador não conseguiu abrir o JPG."); }}
      onLoad={(event) => {
        const image = event.currentTarget;
        const matches = image.naturalWidth === posterDimensions.width && image.naturalHeight === posterDimensions.height;
        setVerifiedImage(matches);
        if (!matches) setError("As dimensões do arquivo diferem das dimensões de referência.");
      }} />}
  </details>;
}

export function RealMap({ collectibles = false }: { collectibles?: boolean }) {
  const { points, error, loading, retry } = useMapCatalog();
  const { showSpoilers, toggleSpoilers } = useProgress();
  const missionProgress = useMissionProgress();
  const { saved, ready, setMapItem, revealedEggs } = useAchievements();
  const [enabledKinds, setEnabledKinds] = useState<string[]>(initialKinds);
  const [filtersReady, setFiltersReady] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [eggCategory, setEggCategory] = useState("all");
  const [eggStatus, setEggStatus] = useState("all");
  const [onlyEggs, setOnlyEggs] = useState(false);
  useEffect(() => {
    if (collectibles) return;
    queueMicrotask(() => {
      try {
        const stored = JSON.parse(localStorage.getItem("leonida-tracker:map-categories:v1") ?? "null");
        const kinds = Array.isArray(stored) ? stored : stored?.kinds;
        if (Array.isArray(kinds)) setEnabledKinds(kinds.filter((kind) => filterKinds.includes(kind)));
        if (["all", "found", "pending"].includes(stored?.status)) setStatus(stored.status);
        if (["all", ...Object.keys(eggCategories)].includes(stored?.eggCategory)) setEggCategory(stored.eggCategory);
        if (["all", ...Object.keys(eggStatuses)].includes(stored?.eggStatus)) setEggStatus(stored.eggStatus);
        if (typeof stored?.onlyEggs === "boolean") setOnlyEggs(stored.onlyEggs);
      } catch { /* Keep defaults for invalid local preferences. */ }
      setFiltersReady(true);
    });
  }, [collectibles]);
  useEffect(() => {
    if (!filtersReady || collectibles) return;
    try {
      localStorage.setItem("leonida-tracker:map-categories:v1", JSON.stringify({
        kinds: enabledKinds, status, eggCategory, eggStatus, onlyEggs,
      }));
    } catch { /* Keep the filters for this session. */ }
  }, [collectibles, filtersReady, enabledKinds, status, eggCategory, eggStatus, onlyEggs]);

  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [selectedId, setSelectedId] = useState("");
  const [linkedPoint, setLinkedPoint] = useState("");
  const [limit, setLimit] = useState(30);

  const [focusRequest, requestFocus] = useState(0);
  const [override, setOverride] = useState<PosterFrame | null>();
  const { state: localPoster, retry: retryPoster } = useLocalPoster(!collectibles);
  const frame = override === undefined && localPoster.status === "ready" ? localPoster.frame : override;

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("ponto");
    if (id) queueMicrotask(() => { setSelectedId(currentPointId(id)); setLinkedPoint(currentPointId(id)); });
  }, []);

  const available = useMemo(() => {
    if (collectibles) return points.filter((point) => collectibleKinds.has(point.kind) && (showSpoilers || !point.spoiler));
    return curatedPoints(curatedMapPoints(points, showSpoilers, revealedEggs)).filter((point) => point.egg || showSpoilers || !point.spoiler);
  }, [points, collectibles, showSpoilers, revealedEggs]);
  const found = useMemo(() => new Set([
    ...Object.entries(saved.items).flatMap(([requirement, ids]) => ids.filter((id) => mapItemsFor(requirement).includes(id))),
    ...(saved.easterEggs ?? []).map(eggPointId),
    ...missionProgress.completedIds.map((id) => `mission:${id}`),
  ]), [saved.items, saved.easterEggs, missionProgress.completedIds]);
  const linkedKind = available.find(({ id }) => id === linkedPoint)?.kind;
  const shownKinds = linkedPoint && !linkedKind ? [] : activeCategories(enabledKinds, linkedKind);
  function selectKinds(kinds: string[]) {
    setLinkedPoint("");
    setEnabledKinds(kinds);
    setLimit(30);
  }
  function resumeFilters() {
    if (linkedPoint) selectKinds([...shownKinds]);
  }
  function clearMap() {
    selectKinds([]);
    setSelectedId("");
    setSearch("");
    setStatus("all");
    setEggCategory("all");
    setEggStatus("all");
    setOnlyEggs(false);
  }

  const filtered = available.filter((point) => (collectibles || shownKinds.includes(point.kind)) &&
    (linkedPoint ? true : (pointMatches(point, search) || categoryStyle(point.kind).label.toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR"))) &&
    (!onlyEggs || point.egg) && (!point.egg || matchesEggFilters(point.egg, eggCategory, eggStatus)) &&
    (status === "all" || ((point.track || point.egg || point.missionId) && (status === "found" ? found.has(point.id) : !found.has(point.id))))));
  function countsFor(kinds: string[]) {
    const candidates = available.filter(({ kind }) => kinds.includes(kind));
    if (!showSpoilers && candidates.length === 0) return "—";
    const trackable = candidates.filter((point) => point.track || point.egg || point.missionId);
    return trackable.length ? `${formatter.format(candidates.length)} · ${trackable.filter(({ id }) => found.has(id)).length} encontrados` : formatter.format(candidates.length);
  }
  const selected = filtered.find(({ id }) => id === selectedId);
  const projected = frame
    ? filtered.flatMap((point) => {
        const projectedPoint = positionOnPoster(point, frame.transform);
        return projectedPoint ? [projectedPoint] : [];
      }) : filtered;
  const canvasSelected = projected.find(({ id }) => id === selectedId);
  const mission = selected?.missionId ? findMission(selected.missionId) : undefined;
  const selectedStyle = selected ? categoryStyle(selected.kind) : undefined;
  const SelectedIcon = selectedStyle?.icon;
  const details = selected?.egg ? <div className="space-y-2 border-l-2 pl-2" style={{ borderColor: selectedStyle?.color }}>
    <EasterEggDetails egg={selected.egg} inMap showSpoilers={showSpoilers} />
    {canvasSelected && <button className={button} type="button" onClick={() => requestFocus((value) => value + 1)}><Focus size={16} /> Centralizar ponto</button>}
    <a className={button} href={pointSource(selected)}>Fonte da posição · {selected.sourceId}<ArrowUpRight size={15} /></a>
  </div> : selected && (
    <section aria-labelledby="real-point-title" className="min-w-0 p-2">
      <h2 id="real-point-title" className="break-words text-lg font-semibold">{selected.name}</h2>
      <p className="flex items-center gap-2 text-sm" style={{ color: selectedStyle?.color }}>{SelectedIcon && <SelectedIcon size={15} aria-hidden="true" />}{categoryNames[selected.kind]}{selected.area && ` · ${selected.area}`}{selected.subtype && ` · ${selected.subtype}`}</p>
      <p className="mt-2 text-sm text-orange-200">{selected.confidence === "approximate" ? "Posição aproximada da comunidade." : "Posição sem confirmação."}</p>
      {mission && <p className="text-sm">Capítulo {mission.chapter} · {mission.description}</p>}
      {mission?.prerequisiteIds?.length ? <p className="text-sm">Pré-requisitos: {mission.prerequisiteIds.map((id) => findMission(id)?.title).filter(Boolean).join(", ")}.</p> : null}
      {selected.kind === "vehicle" && <p className="text-sm">Versão especial listada como Standout no catálogo comunitário.</p>}
      {selected.kind === "weapon" && <p className="text-sm">Ponto de obtenção de arma registrado no catálogo comunitário.</p>}
      {selected.instructions ? <p className="text-sm">{selected.instructions}</p> : <p className="text-sm">A fonte registra o ponto {selected.area ? `em ${selected.area}` : "no mapa"} e não detalha a rota de acesso.</p>}
      {(selected.track || mission) && <p className="text-sm">{found.has(selected.id) ? "Registrado no seu progresso." : "Pendente no seu progresso."}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        <a className={button} href={pointSource(selected)}>Fonte · {selected.sourceId}<ArrowUpRight size={15} /></a>
        {!collectibles && canvasSelected && <button className={button} type="button" onClick={() => requestFocus((value) => value + 1)}><Focus size={16} /> Centralizar ponto</button>}
        {selected.evidence && <a className={button} href={selected.evidence}>Guia e detalhes</a>}
        {mission && <Link className={button} href="/missoes">Checklist de missões</Link>}
        {mission ? <button className={button} type="button" disabled={!missionProgress.ready} aria-pressed={found.has(selected.id)}
          onClick={() => missionProgress.setEntryCompleted(mission.id, !found.has(selected.id))}>
          {found.has(selected.id) ? "Desmarcar missão" : "Marcar missão concluída"}
        </button> : selected.track ? <button className={button} type="button" disabled={!ready} aria-pressed={found.has(selected.id)}
          onClick={() => setMapItem(selected.track!, selected.id, !found.has(selected.id))}>
          {found.has(selected.id) ? "Desmarcar encontrado" : "Marcar encontrado"}
        </button> : <p className="self-center text-sm text-zinc-400">Ponto informativo</p>}
      </div>
    </section>
  );

  if (error) return <div className="panel p-4"><p role="alert">O catálogo local não pôde ser carregado.</p><button type="button" className={button} onClick={retry}>Tentar novamente</button></div>;
  if (loading) return <p role="status" className="panel p-4">Carregando catálogo comunitário…</p>;

  return <div className="space-y-4">
    {!collectibles && !frame && localPoster.status === "failed" && <div role="alert" className="panel space-y-2 p-4 text-sm">
      <p className="font-semibold text-orange-200">O pôster local não pôde ser carregado. O mapa está usando a grade alternativa.</p>
      <p>{localPoster.message} Confira se Leonida_Map_Poster.jpg e Leonida_Map_Calibration.json estão na pasta principal do projeto e tente novamente.</p>
      <button type="button" className={button} onClick={retryPoster}>Tentar carregar o pôster novamente</button>
    </div>}
    {!collectibles && !frame && localPoster.status === "disabled" && <p className="text-sm text-zinc-300">O pôster oficial está disponível no ambiente de desenvolvimento. Você está usando a grade cartográfica. Para abrir uma cópia no navegador, use Visualizar pôster local.</p>}
    {collectibles && showSpoilers && <Coverage points={available} found={found} />}
    <div className={collectibles ? "space-y-4" : `map-layout relative grid min-w-0 gap-3 ${panelCollapsed ? "map-layout-wide" : ""}`}>
      {!collectibles && <div className="map-stage relative min-w-0 space-y-2">
        <button type="button" aria-expanded={mobileFilters} aria-controls="map-filters" onClick={() => { setMobileFilters(!mobileFilters); setPanelCollapsed(false); }}
          className="map-filters-toggle absolute left-2 top-2 z-[600] flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-[#151620] px-3 text-sm">
          <SlidersHorizontal size={17} aria-hidden="true" /> Filtros
        </button>
        {panelCollapsed && <button type="button" onClick={() => setPanelCollapsed(false)} className="absolute left-2 top-2 z-[600] hidden min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-[#151620] px-3 text-sm lg:flex"><SlidersHorizontal size={17} /> Mostrar painel</button>}
        {localPoster.status === "loading" && override === undefined
          ? <p role="status" className="panel p-5">Carregando pôster e calibração…</p>
          : <RealCanvas points={projected} selected={canvasSelected} focusRequest={focusRequest} found={found}
        onSelect={setSelectedId} onClose={() => setSelectedId("")} details={details} image={frame ? { url: frame.url, bounds: posterBounds } : undefined} />}
        {!shownKinds.length && <p role="status" className="px-1 text-sm text-zinc-300">Selecione categorias nos filtros para revelar os pontos.</p>}
        {shownKinds.length > 0 && <ul aria-label="Legenda" className="flex flex-wrap gap-x-3 gap-y-1 px-1 text-xs">
          {Object.entries(groups).flatMap(([key, group]) => {
            const Icon = group.icon;
            const groupVisible = group.kinds.some((kind) => shownKinds.includes(kind) && kind !== "side-mission");
            return groupVisible ? [<li key={key} className="flex items-center gap-1" style={{ color: group.color }}><Icon size={14} aria-hidden="true" />{key === "missions" ? "Missões principais" : group.label}</li>] : [];
          })}
          {shownKinds.includes("side-mission") && (() => {
            const style = categoryStyle("side-mission");
            return <li className="flex items-center gap-1" style={{ color: style.color }}><style.icon size={14} aria-hidden="true" />{style.label}</li>;
          })()}
        </ul>}
      </div>}
      <aside id="map-filters" aria-label="Busca e filtros"
        className={`panel min-w-0 space-y-3 p-4 ${collectibles ? "" : `map-sidebar ${mobileFilters ? "map-sidebar-open" : ""} ${panelCollapsed ? "map-sidebar-collapsed" : ""}`}`}>
        {!collectibles && <div className="flex items-center justify-between gap-2">
          <h2 className="font-semibold">Categorias</h2>
          <button type="button" aria-label="Recolher painel" className="hidden min-h-10 w-10 place-items-center rounded-md hover:bg-white/10 lg:grid" onClick={() => setPanelCollapsed(true)}><PanelLeftClose size={18} /></button>
          <button type="button" aria-label="Fechar filtros" className="grid min-h-10 w-10 place-items-center lg:hidden" onClick={() => setMobileFilters(false)}><X size={18} /></button>
        </div>}
        <label className="flex items-center gap-2 text-sm font-semibold" htmlFor="map-search"><Search size={16} /> Buscar pontos</label>
        <input id="map-search" className="min-h-11 w-full min-w-0 rounded-lg border border-white/20 bg-[#101119] px-3 text-sm"
          placeholder="Nome, categoria ou região" value={search} onChange={(event) => { resumeFilters(); setSearch(event.target.value); setLimit(30); }} />
        <div>
          <label className="block text-sm" htmlFor="map-status">Estado</label>
          <select id="map-status" value={status} onChange={(event) => { resumeFilters(); setStatus(event.target.value); setLimit(30); }}
            className="mt-1 min-h-11 w-full rounded-lg border border-white/20 bg-[#101119] px-2">
            <option value="all">Todos</option><option value="pending">Pendentes</option><option value="found">Encontrados ou concluídos</option>
          </select>
        </div>
        {!collectibles && shownKinds.includes("easter-egg") && <details className="space-y-2 rounded-lg border border-fuchsia-300/25 p-3">
          <summary className="cursor-pointer text-sm font-semibold text-fuchsia-300">Filtros de Easter Eggs</summary>
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input type="checkbox" className="size-5 accent-amber-300" checked={onlyEggs} onChange={(event) => {
              resumeFilters(); setOnlyEggs(event.target.checked); setLimit(30);
            }} /> Somente Easter Eggs
          </label>
          <EggFilters category={eggCategory} status={eggStatus} onCategory={(value) => { resumeFilters(); setEggCategory(value); setLimit(30); }}
            onStatus={(value) => { resumeFilters(); setEggStatus(value); setLimit(30); }} />
          <p className="text-xs text-zinc-400">Só entram no mapa os Easter Eggs com posição verificada. Use o filtro Estado para ver os encontrados ou pendentes.</p>
          <Link href="/easter-eggs" className="inline-flex min-h-11 items-center text-sm text-amber-200 underline">Abrir galeria de Easter Eggs</Link>
        </details>}
        {!collectibles && <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <button className={button} type="button" onClick={() => selectKinds(filterKinds)}>Selecionar todas</button>
            <button className={button} type="button" onClick={clearMap}>Limpar mapa</button>
          </div>
          {!showSpoilers && <button type="button" className="min-h-10 text-sm text-pink-300 underline" onClick={toggleSpoilers}>Mostrar spoilers para ver pontos protegidos</button>}
          {Object.entries(groups).map(([key, group]) => {
            const Icon = group.icon;
            const allSelected = group.kinds.every((kind) => shownKinds.includes(kind));
            const partial = !allSelected && group.kinds.some((kind) => shownKinds.includes(kind));
            return <div key={key} className="map-filter-group rounded-lg border border-white/10 px-2">
              <div className="flex items-center gap-2">
                <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-sm">
                  <input type="checkbox" className="size-4 shrink-0" style={{ accentColor: group.color }} checked={allSelected}
                    ref={(node) => { if (node) node.indeterminate = partial; }}
                    onChange={(event) => selectKinds(categoryToggle(shownKinds, group.kinds, event.target.checked))} />
                  <Icon size={16} className="shrink-0" color={group.color} aria-hidden="true" />
                  <span>{group.label}<span className="block text-xs text-zinc-400">{countsFor(group.kinds)}</span></span>
                </label>
              </div>
              {group.kinds.length > 1 && <details className="border-t border-white/10">
                <summary className="flex min-h-8 cursor-pointer items-center pl-6 text-xs text-zinc-400">Subcategorias · {group.label}</summary>
                {group.kinds.map((kind) => {
                  const style = categoryStyle(kind);
                  return <label key={kind} className="flex min-h-10 items-center gap-2 pl-5 text-sm">
                    <input type="checkbox" className="size-4 shrink-0" style={{ accentColor: style.color }} checked={shownKinds.includes(kind)}
                      onChange={(event) => selectKinds(categoryToggle(shownKinds, [kind], event.target.checked))} />
                    <style.icon size={14} className="shrink-0" color={style.color} aria-hidden="true" />
                    <span>{categoryNames[kind]} <span className="text-xs text-zinc-400">({countsFor([kind])})</span></span>
                  </label>;
                })}
              </details>}
            </div>;
          })}
        </div>}
        <p role="status" className="text-sm text-zinc-300">{formatter.format(filtered.length)} {filtered.length === 1 ? "ponto visível" : "pontos visíveis"}</p>
        {filtered.length > 0 && <details open={collectibles || undefined}><summary className="min-h-9 cursor-pointer text-sm">Lista de pontos</summary>
        <ul aria-label="Pontos visíveis" className="max-h-[25rem] space-y-1 overflow-y-auto">
          {filtered.slice(0, limit).map((point) => {
            const mapId = collectibles ? communityPointMapId(point) : undefined;
            return <li key={point.id} className="flex items-center gap-1">
            <button type="button" aria-pressed={point.id === selectedId} onClick={() => { setSelectedId(point.id); setMobileFilters(false); }}
              className="flex min-h-11 flex-1 items-center gap-2 rounded-md px-2 text-left text-sm hover:bg-white/10 aria-pressed:bg-pink-300/15">
              {point.egg ? <Egg size={15} className="shrink-0 text-amber-300" aria-hidden="true" /> : collectibleKinds.has(point.kind) ? <Gem size={15} className="shrink-0 text-pink-300" /> : <MapPin size={15} className="shrink-0 text-violet-300" />}
              <span className="min-w-0 break-words">{point.name}{found.has(point.id) && " ✓"}</span>
            </button>
            {mapId && <Link className={button} href={`/mapa?ponto=${encodeURIComponent(mapId)}`} aria-label={`Localizar ${point.name} no mapa`}><MapPin size={16} /></Link>}
          </li>;
          })}
        </ul>
        {filtered.length > limit && <button className={button} type="button" onClick={() => setLimit((current) => current + 30)}>Mostrar mais</button>}
        </details>}
      </aside>
      {collectibles && details}
    </div>
    {!collectibles && <details className="panel p-3">
      <summary className="cursor-pointer text-sm">Opções avançadas e créditos</summary>
      {localPoster.status === "ready" && override !== undefined && <button type="button" className={button}
        onClick={() => setOverride(undefined)}>Voltar ao pôster padrão</button>}
      <LocalPoster active={Boolean(override)} onFrame={setOverride} />
    <p className="mt-2 text-sm text-zinc-400">Pôster local: Rockstar Games. Dados adaptados de <a className="text-pink-300 underline" href={mapSource}>Open GTA 6 Map, fbritoferreira e colaboradores</a>  e de <a className="text-pink-300 underline" href={gtadbSource}>gtadb.org e colaboradores</a> sob <a className="text-pink-300 underline" href={dataLicense}>CC BY 4.0</a>. Categorias traduzidas, registros duplicados filtrados e imagens omitidas.</p>
    </details>}
  </div>;
}

function Coverage({ points, found }: { points: RealPoint[]; found: ReadonlySet<string> }) {
  const categories = new Map<string, { total: number; found: number }>();
  for (const point of points) {
    const count = categories.get(point.kind) ?? { total: 0, found: 0 };
    count.total++;
    if (found.has(point.id)) count.found++;
    categories.set(point.kind, count);
  }
  return <section aria-labelledby="coverage-title" className="panel space-y-3 p-4">
    <h2 id="coverage-title" className="text-lg font-semibold">Cobertura e metas de 100%</h2>
    <p className="text-sm text-zinc-300">As contagens do mapa representam cobertura parcial ou ainda em auditoria. As metas de 100% podem exigir uma quantidade diferente do total disponível no jogo.</p>
    <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
      {[...categories].map(([kind, count]) => <li key={kind} className="rounded-lg border border-white/10 p-2">{categoryNames[kind]} · {count.found} encontrados / {count.total} cadastrados</li>)}
      <li className="rounded-lg border border-white/10 p-2">Flamingos · posições cadastradas: 0</li>
    </ul>
    <ul className="space-y-1 text-sm text-zinc-300">
      {requirements.filter(({ id }) => ["stunts", "meditation", "flamingos", "smash-and-grabs", "waink-locations"].includes(id)).map((requirement) =>
        <li key={requirement.id}>{requirement.title}: meta {requirement.target}{"available" in requirement && requirement.available ? ` · ${requirement.available} disponíveis na referência` : " · total indisponível"}</li>)}
    </ul>
    <Link href="/progresso" className={button}>Conferir metas e escolher a forma de contagem</Link>
  </section>;
}
