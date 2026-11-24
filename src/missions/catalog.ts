import { auditedStory } from "./audited-story";
import { auditedExtras } from "./audited-extras";
import { chapter1 } from "./chapter-1";
import { chapter2 } from "./chapter-2";
import { laterChapters } from "./later-chapters";
import { walkthroughMetadata } from "./walkthrough-metadata";
import type { ChapterNumber, MissionEntry, SourceId } from "./types";

export const missionSources: Record<SourceId, { label: string; url: string }> = {
  pcgamer: { label: "PC Gamer", url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-mission-list/" },
  gamesradar: { label: "GamesRadar+", url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-mission-list/" },
  powerpyx: { label: "PowerPyx", url: "https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/" },
  gtabase: { label: "GTABase", url: "https://www.gtabase.com/gta-6/missions/" },
  "gtabase-side": { label: "GTABase · missões secundárias", url: "https://www.gtabase.com/gta-6/strangers-missions/" },
  "powerpyx-side": { label: "PowerPyx · missões secundárias", url: "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/" },
  "pro-gamer": { label: "Pro Gamer · Dodos Rising", url: "https://pro-gamer.gg/gta-6-dodos-rising-quest-walkthrough-sisters-of-the-sea-bring-out-the-chimp-twin-flames-dodo-rise-guide/" },
  gtacorner: { label: "GTA Corner", url: "https://www.gtacorner.com/missions/encrypted-hard-drive" },
  "leonida-waypoint": { label: "Leonida Waypoint", url: "https://leonidawaypoint.com/guides/walkthrough-rafas-kidnapping" },
  "cutscene-wire": { label: "Cutscene Wire", url: "https://cutscenewire.com/games/gta-6/walkthrough/gta-6-rauls-next-job-mission-walkthrough/" },
  "magic-game-world": { label: "Magic Game World", url: "https://www.magicgameworld.com/gta-6-the-unknown-stuntman-walkthrough-meet-papa-audacity-at-ocean-beach/" },
  "gta-scoop-trial": { label: "GTA Scoop", url: "https://gtascoop.com/walkthrough/trial-by-tire/" },
  "gta-scoop-quit": { label: "GTA Scoop", url: "https://gtascoop.com/walkthrough/quit-your-job-sell-your-house/" },
  gta6bugs: { label: "GTA6Bugs", url: "https://gta6bugs.com/missions/catching-a-whale" },
  windowscentral: { label: "Windows Central", url: "https://www.windowscentral.com/gaming/how-to-start-and-complete-the-creepy-photos-missing-persons-side-mission-in-gta-6-chapter-2" },
  "powerpyx-meditation": { label: "PowerPyx · pontos de meditação", url: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/" },
  previously: { label: "Previously", url: "https://www.watchpreviously.com/news/gta-6-walkthrough/" },
};

export const storyCountSource = {
  label: "EGamersWorld",
  url: "https://pt.egamersworld.com/blog/gta-6-main-story-chapters-complete-mission-list-yoOZ_nWeyn",
};

export const chapters: readonly { number: ChapterNumber; title: string; referenceMainCount: number }[] = [
  { number: 1, title: "Just Like Paradise", referenceMainCount: 22 },
  { number: 2, title: "Paradise Lost", referenceMainCount: 11 },
  { number: 3, title: "Tits, Ass, Drug Money", referenceMainCount: 26 },
  { number: 4, title: "Vice City, Baby", referenceMainCount: 25 },
  { number: 5, title: "Top of the World, Ma", referenceMainCount: 7 },
];

export const referenceStoryCount = chapters.reduce((total, chapter) => total + chapter.referenceMainCount, 0);

const originalEntries = new Map(
  [...chapter1, ...chapter2, ...laterChapters].map((entry) => [entry.slug, entry]),
);

export const missions: readonly MissionEntry[] = [...auditedStory, ...auditedExtras]
  .map((draft) => {
    const original = originalEntries.get(draft.slug);
    const { slug, kind = "main", spoiler = true, ...entry } = { ...original, ...draft, ...walkthroughMetadata[draft.slug] };
    return {
      ...entry,
      id: `gtavi-${slug}`,
      kind,
      category: kind === "main" ? "main-mission" : "side-mission",
      indicators: kind === "main" ? ["campaign"] : [],
      optional: kind === "task" ? undefined : kind !== "main",
      spoiler,
      verifiedOn: "2026-11-24",
      verification: "cross-checked",
    };
  });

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
  const names = hidden ? missionTitle(mission, false) : [mission.title, mission.titlePtBr, ...(mission.aliases ?? [])].join(" ");
  return names.toLocaleLowerCase("pt-BR").includes(search.trim().toLocaleLowerCase("pt-BR")) &&
    (!character || (!hidden && mission.characters?.some((name) => name === character)));
}
