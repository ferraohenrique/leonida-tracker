import { chapter1 } from "./chapter-1";
import { chapter2 } from "./chapter-2";
import { laterChapters } from "./later-chapters";
import type { ChapterNumber, MissionEntry, SourceId } from "./types";

export const missionSources: Record<SourceId, { label: string; url: string }> = {
  pcgamer: { label: "PC Gamer", url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-mission-list/" },
  gamesradar: { label: "GamesRadar+", url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-mission-list/" },
  powerpyx: { label: "PowerPyx", url: "https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/" },
  previously: { label: "Previously", url: "https://www.watchpreviously.com/news/gta-6-walkthrough/" },
};

export const chapters: readonly { number: ChapterNumber; title: string; coverage: "partial" | "complete" }[] = [
  { number: 1, title: "Just Like Paradise", coverage: "partial" },
  { number: 2, title: "Paradise Lost", coverage: "partial" },
  { number: 3, title: "Tits, Ass, Drug Money", coverage: "partial" },
  { number: 4, title: "Vice City, Baby", coverage: "partial" },
  { number: 5, title: "Top of the World, Ma", coverage: "partial" },
];

export const missions: readonly MissionEntry[] = [...chapter1, ...chapter2, ...laterChapters]
  .map(({ slug, optional = false, spoiler = true, ...entry }) => ({
    ...entry,
    id: `gtavi-${slug}`,
    category: optional ? "side-mission" : "main-mission",
    indicators: optional ? [] : ["campaign"],
    optional,
    spoiler,
    verifiedOn: "2026-11-24",
    verification: "cross-checked",
  }));

const byId = new Map(missions.map((mission) => [mission.id, mission]));

export function findMission(id: string) {
  return byId.get(id);
}

export function missionTitle(mission: MissionEntry, showSpoilers: boolean) {
  if (mission.spoiler && !showSpoilers) {
    const index = missions.filter(({ chapter }) => chapter === mission.chapter).findIndex(({ id }) => id === mission.id);
    return `Missão ${mission.chapter}.${index + 1} · título oculto`;
  }

  return mission.titlePtBr ?? mission.title;
}

export function missionMatches(mission: MissionEntry, search: string, character: string, showSpoilers: boolean) {
  const hidden = mission.spoiler && !showSpoilers;
  const names = hidden ? missionTitle(mission, false) : `${mission.title} ${mission.titlePtBr ?? ""}`;
  return names.toLocaleLowerCase("pt-BR").includes(search.trim().toLocaleLowerCase("pt-BR")) &&
    (!character || (!hidden && mission.characters?.some((name) => name === character)));
}
