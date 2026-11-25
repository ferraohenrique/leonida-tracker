import { isMarkableEggId } from "@/easter-eggs/catalog";
import { mapItemsFor, mappedRequirementIds } from "@/map/real";
import { requirements, type Requirement } from "./completion";
import { trophies } from "./trophies";

export const achievementKey = "leonida-tracker:achievements";
export interface AchievementProgress {
  obtained: string[];
  values: Record<string, number>;
  items: Record<string, string[]>;
  mapModes?: string[];
  easterEggs?: string[];
}

export const emptyAchievements: AchievementProgress = { obtained: [], values: {}, items: {} };
export const trophyIds = new Set(trophies.map(({ id }) => id));

export function validCount(input: unknown, maximum = Number.MAX_SAFE_INTEGER): number | null {
  return typeof input === "number" && Number.isSafeInteger(input) && input >= 0 && input <= maximum
    ? input : null;
}

export function progressValue(requirement: Requirement, saved: AchievementProgress, completedMissions: ReadonlySet<string>): number {
  if (requirement.kind === "related") return Number(completedMissions.has(requirement.missionId));
  if (requirement.kind === "distinct" && requirement.itemIds) {
    const allowed = new Set(requirement.itemIds);
    return new Set((saved.items[requirement.id] ?? []).filter((id) => allowed.has(id))).size;
  }
  if (saved.mapModes?.includes(requirement.id)) {
    const allowed = mapItemsFor(requirement.id);
    return new Set((saved.items[requirement.id] ?? []).filter((id) => allowed.includes(id))).size;
  }
  const max = requirement.kind === "boolean" ? 1 : requirement.available;
  return validCount(saved.values[requirement.id], max) ?? 0;
}

export function requirementPercent(value: number, target: number): number {
  return value >= target ? 100 : Math.floor(value / target * 100);
}

export function checklistCount(saved: AchievementProgress, completedMissions: ReadonlySet<string>): number {
  return requirements.filter((requirement) => progressValue(requirement, saved, completedMissions) >= requirement.target).length;
}

export function platinumCounts(obtained: readonly string[]) {
  const tracked = new Set(obtained.filter((id) => trophyIds.has(id)));
  const prerequisites = trophies.filter(({ grade }) => grade !== "platinum");
  return { total: tracked.size, required: prerequisites.length, done: prerequisites.filter(({ id }) => tracked.has(id)).length };
}

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function mapItemHistory(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  // Keep retired source IDs dormant so a later catalog revision can restore their marks.
  return [...new Set(value.filter((id) => typeof id === "string" && /^open:(locations|places):[a-z0-9-]+$/i.test(id)))];
}

export function parseAchievements(raw: string | null): AchievementProgress {
  if (!raw) return emptyAchievements;
  try {
    const record = object(JSON.parse(raw));
    if (record.version !== 1) return emptyAchievements;

    const savedValues = object(record.values);
    const savedItems = object(record.items);
    const values: AchievementProgress["values"] = {};
    const items: AchievementProgress["items"] = {};

    for (const requirement of requirements) {
      if (requirement.kind === "related") continue;
      if (requirement.kind === "distinct" && requirement.itemIds) {
        const allowed = new Set(requirement.itemIds);
        const candidates = savedItems[requirement.id];
        if (Array.isArray(candidates)) items[requirement.id] = [...new Set(candidates.filter((id) => typeof id === "string" && allowed.has(id)))];
        continue;
      }

      if (Array.isArray(savedItems[requirement.id])) items[requirement.id] = mapItemHistory(savedItems[requirement.id]);
      const value = validCount(savedValues[requirement.id], requirement.kind === "boolean" ? 1 : requirement.available);
      if (value !== null) values[requirement.id] = value;
    }

    const tracked = savedItems.collection;
    if (Array.isArray(tracked)) items.collection = mapItemHistory(tracked);

    return {
      obtained: Array.isArray(record.obtained)
        ? [...new Set(record.obtained.filter((id) => typeof id === "string" && trophyIds.has(id)))]
        : [],
      values,
      items,
      ...(Array.isArray(record.easterEggs) && { easterEggs: [...new Set(record.easterEggs.filter((id) => typeof id === "string" && isMarkableEggId(id)))] }),
      ...(Array.isArray(record.mapModes) && { mapModes: [...new Set(record.mapModes.filter((id) => mappedRequirementIds.includes(id)))] }),
    };
  } catch {
    return emptyAchievements;
  }
}
