import type { CatalogEntry, Indicator } from "./catalog";

export function calculateProgress(
  entries: readonly CatalogEntry[],
  completedIds: ReadonlySet<string>,
  indicator: Indicator,
): number | null {
  const eligibleIds = new Set(
    entries.filter((entry) => entry.indicators.includes(indicator)).map((entry) => entry.id),
  );

  if (eligibleIds.size === 0) return null;

  const completedCount = [...eligibleIds].reduce(
    (count, id) => count + Number(completedIds.has(id)),
    0,
  );

  return Math.round((completedCount / eligibleIds.size) * 100);
}
