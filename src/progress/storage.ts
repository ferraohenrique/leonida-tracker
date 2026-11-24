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

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isKnownId(value: unknown): value is string {
  return typeof value === "string" && findEntry(value) !== undefined;
}

function isActivity(value: unknown): value is Activity {
  return isObject(value) && isKnownId(value.entryId) && typeof value.completed === "boolean";
}

export function readProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === null) return initialProgress;

    const saved: unknown = JSON.parse(raw);
    if (!isObject(saved) || saved.version !== 1) return initialProgress;

    return {
      completedIds: Array.isArray(saved.completedIds)
        ? [...new Set(saved.completedIds.filter(isKnownId))]
        : [],
      showSpoilers: saved.showSpoilers === true,
      activities: Array.isArray(saved.activities)
        ? saved.activities.filter(isActivity).slice(0, activityLimit)
        : [],
    };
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
