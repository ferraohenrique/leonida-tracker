import { findEntry } from "./catalog";

export const storageKey = "leonida-tracker:progress";
export const activityLimit = 8;

interface Activity {
  entryId: string;
  completed: boolean;
}

export interface ProgressState {
  completedIds: string[];
  showSpoilers: boolean;
  activities: Activity[];
}

export const initialProgress: ProgressState = {
  completedIds: [],
  showSpoilers: false,
  activities: [],
};

export function resetProgressState(current: ProgressState): ProgressState {
  return { ...current, completedIds: [], activities: [] };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isKnownId(value: unknown): value is string {
  return typeof value === "string" && findEntry(value) !== undefined;
}

function isActivity(value: unknown): value is Activity {
  return isObject(value) && isKnownId(value.entryId) && typeof value.completed === "boolean";
}

export function parseProgress(raw: string | null): ProgressState {
  if (raw === null) return initialProgress;

  try {
    const saved: unknown = JSON.parse(raw);
    if (!isObject(saved) || saved.version !== 1) return initialProgress;

    return {
      completedIds: Array.isArray(saved.completedIds)
        ? [...new Set(saved.completedIds.filter(isKnownId))]
        : [],
      showSpoilers: saved.showSpoilers === true,
      activities: Array.isArray(saved.activities)
        ? saved.activities.filter(isActivity).slice(0, activityLimit)
          .map(({ entryId, completed }) => ({ entryId, completed }))
        : [],
    };
  } catch {
    return initialProgress;
  }
}

export function readProgress(): ProgressState {
  try {
    return parseProgress(localStorage.getItem(storageKey));
  } catch {
    return initialProgress;
  }
}

export function saveProgress(progress: ProgressState): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ version: 1, ...progress }));
    return true;
  } catch {
    return false;
  }
}
