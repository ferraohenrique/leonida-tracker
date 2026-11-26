"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ArrowLeft, ArrowUpRight, Compass, Focus, ListFilter, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useAchievements } from "@/achievements/context";
import { requirements } from "@/achievements/completion";
import { easterEggs, eggPointId, matchesEggFilters } from "@/easter-eggs/catalog";
import { communityPointMapId, curatedMapPoints, currentPointId } from "@/easter-eggs/map";
import { EasterEggDetails, EggFilters } from "@/components/easter-egg-details";
import { calibratedPoster, posterDimensions, type Affine } from "@/map/calibration";
import { useLocalPoster, type PosterFrame } from "@/map/use-local-poster";
import { findMission } from "@/missions/catalog";
import { classifyPoint, curatedPoints, explorationPoints } from "@/map/curation";
import { categoryStyle, toggleMapType } from "@/map/categories";
import { trophies } from "@/achievements/trophies";
import { posterImageBounds, posterScale, posterViewBounds } from "@/map/poster-viewport";
import { SpoilerControl } from "@/components/spoiler-control";
import { InteractiveMap } from "./interactive-map";
import { MapNavigation, type LayerCount } from "./map-navigation";
import { useMissionProgress, useProgress } from "@/progress/progress-context";
import { categoryNames, collectibleKinds, dataLicense, gtadbSource, mapItemsFor, mapSource, pointMatches, pointSource, type RealPoint } from "@/map/real";

const RealCanvas = dynamic(() => import("./real-canvas"), { ssr: false, loading: () => <p role="status" className="panel p-5">Abrindo mapa…</p> });
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-50";
const formatter = new Intl.NumberFormat("pt-BR");
const decimals = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });


function positionOnPoster(point: RealPoint, transform: Affine, cropped: boolean) {
  const { x, y } = transform(point);
  if (x < 0 || y < 0 || x > posterDimensions.width || y > posterDimensions.height) return undefined;
  const position = { x: x / posterScale, y: y / posterScale };
  if (cropped && (position.x < posterViewBounds[0][1] || position.x > posterViewBounds[1][1] ||
    -position.y < posterViewBounds[0][0] || -position.y > posterViewBounds[1][0])) return undefined;
  return { ...point, ...position };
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

export function MapRoute() {
  const pointId = useSearchParams().get("ponto") ?? "";
  return <RealMap key={pointId} pointId={pointId} />;
}

export function RealMap({ collectibles = false, pointId = "" }: { collectibles?: boolean; pointId?: string }) {
  const { points, error, loading, retry } = useMapCatalog();
  const { showSpoilers, toggleSpoilers } = useProgress();
  const missionProgress = useMissionProgress();
  const { saved, ready, setMapItem, revealedEggs } = useAchievements();
  const [activeTypes, setActiveTypes] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [status, setStatus] = useState("all");
  const [eggCategory, setEggCategory] = useState("all");
  const [eggStatus, setEggStatus] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(() => currentPointId(pointId));
  const [linkedPoint, setLinkedPoint] = useState(() => currentPointId(pointId));
  const [limit, setLimit] = useState(30);
  const [focusRequest, requestFocus] = useState(0);
  const [override, setOverride] = useState<PosterFrame | null>();
  const { state: localPoster, retry: retryPoster } = useLocalPoster(!collectibles);
  const frame = override === undefined && localPoster.status === "ready" ? localPoster.frame : override;
  const cropPoster = Boolean(frame && override === undefined);

  const curated = useMemo(() => {
    if (collectibles) return points.map(classifyPoint).filter((point) => collectibleKinds.has(point.kind) && (showSpoilers || !point.spoiler));
    return explorationPoints(curatedPoints(curatedMapPoints(points, showSpoilers, revealedEggs)));
  }, [points, collectibles, showSpoilers, revealedEggs]);
  const available = curated.filter((point) => collectibles || point.egg || showSpoilers || !point.spoiler);
  const found = useMemo(() => new Set([
    ...Object.entries(saved.items).flatMap(([requirement, ids]) => ids.filter((id) => mapItemsFor(requirement).includes(id))),
    ...(saved.easterEggs ?? []).map(eggPointId),
    ...curated.filter(({ missionId }) => missionId && missionProgress.completedIds.includes(missionId)).map(({ id }) => id),
  ]), [saved.items, saved.easterEggs, missionProgress.completedIds, curated]);
  const linkedKind = available.find(({ id }) => id === linkedPoint)?.kind;
  const shownKinds = linkedKind ? [linkedKind] : activeTypes;
  const placed = frame ? available.flatMap((point) => {
    const placedPoint = positionOnPoster(point, frame.transform, cropPoster);
    return placedPoint ? [placedPoint] : [];
  }) : available;
  const layerCounts = new Map<string, LayerCount>();
  // Category labels are public. Keep their controls available without exposing hidden totals.
  if (!collectibles) {
    for (const point of curated) layerCounts.set(point.kind, { total: 0, trackable: 0, found: 0 });
    if (!layerCounts.has("easter-egg") && easterEggs.some(({ map, status }) =>
      status === "confirmed" && map && points.some(({ id }) => id === map.sourcePoint))) {
      layerCounts.set("easter-egg", { total: 0, trackable: 0, found: 0 });
    }
  }
  // The counts describe safe, placeable positions before applying the search or state filter.
  for (const point of placed) {
    const count = layerCounts.get(point.kind) ?? { total: 0, trackable: 0, found: 0 };
    count.total++;
    if (point.track || point.egg || point.missionId) count.trackable++;
    if (found.has(point.id)) count.found++;
    layerCounts.set(point.kind, count);
  }

  function clearLayers() {
    setLinkedPoint("");
    setActiveTypes([]);
    setSelectedId("");
    setSearch("");
    setSearchOpen(false);
    setStatus("all");
    setEggCategory("all");
    setEggStatus("all");
    setMenuOpen(false);
  }

  function matchesFilters(point: RealPoint) {
    if (!pointMatches(point, search) || (point.egg && !matchesEggFilters(point.egg, eggCategory, eggStatus))) return false;
    const completed = found.has(point.id);
    if (status === "hide-found") return !completed;
    if (status === "found") return completed;
    if (status === "pending") return Boolean(point.track || point.egg || point.missionId) && !completed;
    return true;
  }

  const filtered = placed.filter((point) => (collectibles || shownKinds.includes(point.kind)) && matchesFilters(point));
  const searchResults = search.trim() ? placed.filter(matchesFilters) : [];
  const selected = filtered.find(({ id }) => id === selectedId);
  const canvasSelected = selected;
  const mission = selected?.missionId ? findMission(selected.missionId) : undefined;
  const objective = selected?.requirement ? requirements.find(({ id }) => id === selected.requirement) : undefined;
  const relatedTrophies = selected ? trophies.filter((trophy) => (showSpoilers || !trophy.spoiler) && (
    (selected.requirement && trophy.requirementIds.includes(selected.requirement)) ||
    (selected.missionId && trophy.missionIds.includes(selected.missionId))
  )) : [];
  const selectedStyle = selected ? categoryStyle(selected.kind) : undefined;
  const SelectedIcon = selectedStyle?.icon;
  const details = selected?.egg ? <div className="space-y-2 border-l-2 pl-2" style={{ borderColor: selectedStyle?.color }}>
    <EasterEggDetails egg={selected.egg} inMap showSpoilers={showSpoilers} />
    {canvasSelected && <button className={button} type="button" onClick={() => requestFocus((value) => value + 1)}><Focus size={16} /> Centralizar ponto</button>}
    <a className={button} href={pointSource(selected)}>Fonte da posição · {selected.sourceId}<ArrowUpRight size={15} /></a>
  </div> : selected && (
    <section aria-labelledby="real-point-title" className="min-w-0 p-2">
      <h2 id="real-point-title" className="break-words text-lg font-semibold">{selected.name}</h2>
      <p className="flex items-center gap-2 text-sm" style={{ color: selectedStyle?.color }}>{SelectedIcon && <SelectedIcon size={15} aria-hidden="true" />}{selectedStyle?.label}{selected.area && ` · ${selected.area}`}{selected.subtype && ` · ${selected.subtype}`}</p>
      <p className="mt-2 text-sm text-orange-200">{selected.confidence === "approximate" ? "Posição aproximada da comunidade." : "Posição sem confirmação."}</p>
      {mission && <p className="text-sm">Capítulo {mission.chapter} · {mission.description}</p>}
      {(selected.characters?.length || mission?.characters?.length) ? <p className="text-sm">Personagem: {(selected.characters ?? mission?.characters)?.join(" e ")}.</p> : null}
      {selected.availability && <p className="text-sm">Disponibilidade: {selected.availability}</p>}
      {mission?.prerequisiteIds?.length ? <p className="text-sm">Pré-requisitos: {mission.prerequisiteIds.map((id) => findMission(id)?.title).filter(Boolean).join(", ")}.</p> : null}
      {objective && <p className="text-sm">Objetivo de 100%: <Link className="underline" href="/progresso">{objective.title}</Link>.</p>}
      {relatedTrophies.length > 0 && <p className="text-sm">Relacionado à platina: <Link className="underline" href="/platina">{relatedTrophies.map(({ title }) => title).join(", ")}</Link>.</p>}
      {selected.kind === "vehicle" && <p className="text-sm">Versão especial listada como Standout no catálogo comunitário.</p>}
      {selected.kind === "weapon" && <p className="text-sm">Ponto de obtenção de arma registrado no catálogo comunitário.</p>}
      {selected.instructions ? <p className="text-sm">{selected.instructions}</p> : <p className="text-sm">A fonte registra o ponto {selected.area ? `em ${selected.area}` : "no mapa"} e não detalha a rota de acesso.</p>}
      {(selected.track || mission) && <p className="text-sm">{found.has(selected.id) ? "Registrado no seu progresso." : "Pendente no seu progresso."}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        <a className={button} href={pointSource(selected)}>Fonte · {selected.sourceId}<ArrowUpRight size={15} /></a>
        {!collectibles && canvasSelected && <button className={button} type="button" onClick={() => requestFocus((value) => value + 1)}><Focus size={16} /> Centralizar ponto</button>}
        {selected.evidence && <a className={button} href={selected.evidence}>Guia e detalhes</a>}
        {mission && <Link className={button} href={`/missoes?missao=${encodeURIComponent(mission.id)}`}>Ficha da missão</Link>}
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

  const stateControl = <label className="block text-sm">Estado
    <select aria-label="Estado" value={status} onChange={(event) => { setStatus(event.target.value); setLimit(30); }}
      className="mt-1 min-h-10 w-full rounded-lg border border-white/20 bg-[#101119] px-2">
      <option value="all">Todos</option><option value="pending">Pendentes</option><option value="found">Encontrados ou concluídos</option>
    </select>
  </label>;

  const searchField = <input aria-label="Buscar pontos" className="min-h-11 w-full min-w-0 rounded-lg border border-white/20 bg-[#101119] px-3 text-sm"
    placeholder="Nome, categoria ou região" value={search} onChange={(event) => { setSearch(event.target.value); setLimit(30); }} />;

  if (collectibles) {
    if (error) return <div className="panel p-4"><p role="alert">O catálogo local não pôde ser carregado.</p><button className={button} type="button" onClick={retry}>Tentar novamente</button></div>;
    if (loading) return <p role="status" className="panel p-4">Carregando catálogo comunitário…</p>;
    return <div className="space-y-4">
      {showSpoilers && <Coverage points={available} found={found} />}
      <section className="panel space-y-3 p-4" aria-label="Busca e filtros">
        {searchField}
        {stateControl}
        <p role="status" className="text-sm text-zinc-300">{formatter.format(filtered.length)} pontos visíveis</p>
        <ul aria-label="Pontos visíveis" className="max-h-[25rem] overflow-y-auto">
          {filtered.slice(0, limit).map((point) => {
            const mapId = communityPointMapId(point);
            return <li key={point.id} className="flex items-center gap-1">
              <button type="button" aria-pressed={point.id === selectedId} onClick={() => setSelectedId(point.id)}
                className="min-h-11 flex-1 rounded-md px-2 text-left text-sm hover:bg-white/10">
                {point.name}{found.has(point.id) && " ✓"}
              </button>
              {mapId && <Link className={button} href={`/mapa?ponto=${encodeURIComponent(mapId)}`} aria-label={`Localizar ${point.name} no mapa`}><MapPin size={16} /></Link>}
            </li>;
          })}
        </ul>
        {filtered.length > limit && <button className={button} type="button" onClick={() => setLimit((current) => current + 30)}>Mostrar mais</button>}
      </section>
      {details}
    </div>;
  }

  return <div className="cartography">
    <header className="cartography-bar">
      <Link href="/" aria-label="Voltar à visão geral" title="Voltar à visão geral" className="cartography-tool"><ArrowLeft size={19} /></Link>
      <h1 className="flex min-w-0 items-center gap-2 text-sm font-semibold"><Compass size={18} className="shrink-0 text-pink-300" /><span className="truncate">Leonida Tracker <span className="hidden font-normal text-zinc-400 sm:inline">· Mapa</span></span></h1>
      <div className="ml-auto flex items-center gap-1">
        <SpoilerControl compact />
        <details className="cartography-settings">
          <summary aria-label="Opções do mapa" title="Opções do mapa" className="cartography-tool cursor-pointer"><SlidersHorizontal size={19} /></summary>
          <section aria-label="Opções do mapa" className="cartography-settings-body">
            {localPoster.status === "failed" && <p className="text-sm text-orange-200">{localPoster.message}</p>}
            {shownKinds.includes("easter-egg") && <EggFilters category={eggCategory} status={eggStatus} onCategory={setEggCategory} onStatus={setEggStatus} />}
            {localPoster.status === "ready" && override !== undefined && <button type="button" className={button} onClick={() => setOverride(undefined)}>Voltar ao pôster padrão</button>}
            <LocalPoster active={Boolean(override)} onFrame={setOverride} />
            <details><summary className="cursor-pointer text-sm">Mapa demonstrativo</summary><InteractiveMap /></details>
            <p className="text-xs text-zinc-400">Projeto não oficial. Pôster local: Rockstar Games. Pontos adaptados de <a className="underline" href={mapSource}>Open GTA 6 Map</a> e <a className="underline" href={gtadbSource}>gtadb.org</a> sob <a className="underline" href={dataLicense}>CC BY 4.0</a>.</p>
          </section>
        </details>
      </div>
    </header>
    <div className="cartography-workspace">
      <MapNavigation active={shownKinds} counts={layerCounts} open={menuOpen} status={status}
        onClose={() => setMenuOpen(false)} onClear={clearLayers} onStatus={setStatus}
        onToggle={(kind) => {
          setActiveTypes(toggleMapType(shownKinds, kind));
          if (selected?.kind === kind) setSelectedId("");
          setLinkedPoint("");
        }} />
      <main id="conteudo" tabIndex={-1} className={`cartography-viewport ${cropPoster ? "cartography-ocean" : ""}`}>
        <div role="group" aria-label="Busca e categorias" className="cartography-tools">
          <button type="button" aria-expanded={menuOpen} aria-controls="map-categories" title="Categorias"
            className="cartography-tool cartography-mobile-only" onClick={() => setMenuOpen(!menuOpen)}><ListFilter size={18} /> <span>Categorias</span></button>
          <button type="button" aria-label="Abrir busca" aria-expanded={searchOpen} title="Buscar pontos" className="cartography-tool" onClick={() => setSearchOpen(!searchOpen)}><Search size={18} /></button>
        </div>
        {searchOpen && <div className="cartography-search">
          <div className="flex items-center gap-2">{searchField}<button type="button" className="cartography-tool" aria-label="Fechar busca" onClick={() => { setSearch(""); setSearchOpen(false); }}><X size={16} /></button></div>
          {search.trim() && <ul aria-label="Resultados de busca" className="mt-2 max-h-52 overflow-y-auto">
            {!searchResults.length && <li className="p-2 text-sm text-zinc-400">Nenhum ponto encontrado.</li>}
            {searchResults.slice(0, 30).map((point) => <li key={point.id}>
              <button type="button" className="min-h-10 w-full rounded px-2 text-left text-sm hover:bg-white/10" onClick={() => {
                setLinkedPoint("");
                setActiveTypes(shownKinds.includes(point.kind) ? shownKinds : [...shownKinds, point.kind]);
                setSearch("");
                setSelectedId(point.id);
                setSearchOpen(false);
              }}>{point.name}</button>
            </li>)}
          </ul>}
        </div>}
        {error ? <div className="cartography-feedback" role="alert">O catálogo não pôde ser carregado. <button className={button} type="button" onClick={retry}>Tentar novamente</button></div>
          : loading || localPoster.status === "loading" && override === undefined
            ? <p role="status" className="cartography-feedback">Abrindo mapa…</p>
            : <RealCanvas points={filtered} selected={canvasSelected} focusRequest={focusRequest}
                selectionScope={JSON.stringify([shownKinds, status, search, eggCategory, eggStatus, showSpoilers])} found={found}
                onSelect={setSelectedId} onClose={() => setSelectedId("")} details={details}
                image={frame ? { url: frame.url, bounds: posterImageBounds, viewBounds: cropPoster ? posterViewBounds : posterImageBounds, crop: cropPoster } : undefined} />}
        {localPoster.status === "failed" && !frame && <div role="alert" className="cartography-feedback">
          Pôster local indisponível. A grade está ativa. <button className={button} type="button" onClick={retryPoster}>Tentar novamente</button>
        </div>}
        {!loading && !error && localPoster.status !== "loading" && filtered.length === 0 && <p className="cartography-hint">
          {shownKinds.length ? "Nenhum ponto com os filtros atuais." : pointId && linkedPoint ? "Este ponto não está disponível com as permissões e a base atuais." : "Ative uma camada para explorar."}
          {(shownKinds.length > 0 || linkedPoint) && !showSpoilers && <button type="button" className="ml-2 text-pink-200 underline" onClick={toggleSpoilers}>Mostrar spoilers</button>}
        </p>}
      </main>
    </div>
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
    <p className="text-sm text-zinc-300">As contagens do mapa representam posições parciais ou ainda em auditoria. Uma posição pode conter mais de um flamingo. As metas de 100% podem exigir uma quantidade diferente do total disponível no jogo.</p>
    <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
      {[...categories].map(([kind, count]) => <li key={kind} className="rounded-lg border border-white/10 p-2">{categoryNames[kind]} · {count.found} encontrados / {count.total} cadastrados</li>)}
      {!(categories.get("flamingo")?.total) && <li className="rounded-lg border border-white/10 p-2">Flamingos · posições cadastradas: 0</li>}
    </ul>
    <ul className="space-y-1 text-sm text-zinc-300">
      {requirements.filter(({ id }) => ["stunts", "meditation", "flamingos", "smash-and-grabs", "waink-locations"].includes(id)).map((requirement) =>
        <li key={requirement.id}>{requirement.title}: meta {requirement.target}{"available" in requirement && requirement.available ? ` · ${requirement.available} disponíveis na referência` : " · total indisponível"}</li>)}
    </ul>
    <Link href="/progresso" className={button}>Conferir metas e escolher a forma de contagem</Link>
  </section>;
}
