import type { CatalogEntry } from "@/progress/catalog";

export type ChapterNumber = 1 | 2 | 3 | 4 | 5;
export type Character = "Jason" | "Lucia";
export type SourceId = "pcgamer" | "gamesradar" | "powerpyx" | "previously";

export interface MissionDraft {
  slug: string;
  title: string;
  titlePtBr?: string;
  description: string;
  chapter: ChapterNumber;
  referenceOrder?: number;
  characters?: readonly Character[];
  prerequisiteIds?: readonly string[];
  optional?: boolean;
  spoiler?: boolean;
  sources: readonly [SourceId, SourceId, ...SourceId[]];
}

export interface MissionEntry extends CatalogEntry, Omit<MissionDraft, "slug"> {
  category: "main-mission" | "side-mission";
  verifiedOn: string;
  verification: "cross-checked";
}
