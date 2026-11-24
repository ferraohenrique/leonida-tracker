import { findEntry } from "./catalog";

export const storageKey = "leonida-tracker:progress";
export const missionStorageKey = "leonida-tracker:mission-progress";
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

export function parseProgress(
  raw: string | null,
  acceptsId: (id: string) => boolean = (id) => findEntry(id) !== undefined,
): ProgressState {
  function isKnownId(value: unknown): value is string {
    return typeof value === "string" && acceptsId(value);
  }

  function isActivity(value: unknown): value is Activity {
    return isObject(value) && isKnownId(value.entryId) && typeof value.completed === "boolean";
  }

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

export function readProgress(key = storageKey, acceptsId?: (id: string) => boolean): ProgressState {
  try {
    return parseProgress(localStorage.getItem(key), acceptsId);
  } catch {
    return initialProgress;
  }
}

export function saveProgress(progress: ProgressState, key = storageKey): boolean {
  try {
    localStorage.setItem(key, JSON.stringify({ version: 1, ...progress }));
    return true;
  } catch {
    return false;
  }
}
