import type { CatalogEntry } from "@/progress/catalog";

export type ChapterNumber = 1 | 2 | 3 | 4 | 5;
export type Character = "Jason" | "Lucia";
export type MissionKind = "main" | "optional" | "secondary" | "task";
export type SourceId = "pcgamer" | "gamesradar" | "powerpyx" | "previously" | "gtabase" | "powerpyx-meditation" | "gtabase-side" | "powerpyx-side" | "pro-gamer" | "windowscentral" | "gtacorner" | "leonida-waypoint" | "cutscene-wire" | "magic-game-world" | "gta-scoop-trial" | "gta-scoop-quit" | "gta6bugs";

export interface MissionDraft {
  slug: string;
  title: string;
  titlePtBr?: string;
  description: string;
  chapter: ChapterNumber;
  referenceOrder?: number;
  characters?: readonly Character[];
  prerequisiteIds?: readonly string[];
  kind?: MissionKind;
  aliases?: readonly string[];
  walkthrough?: string;
  optional?: boolean;
  spoiler?: boolean;
  sources: readonly [SourceId, SourceId, ...SourceId[]];
}

export interface MissionEntry extends CatalogEntry, Omit<MissionDraft, "slug"> {
  category: "main-mission" | "side-mission";
  kind: MissionKind;
  verifiedOn: string;
  verification: "cross-checked";
}
