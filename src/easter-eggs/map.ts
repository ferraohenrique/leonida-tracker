import type { RealPoint } from "@/map/real";
import { canShowEgg, easterEggs, eggPointId } from "./catalog";

const bySource = new Map(easterEggs.flatMap((egg) =>
  [...(egg.map ? [egg.map.sourcePoint] : []), ...(egg.aliases ?? [])].map((id) => [id, egg] as const),
));

const withheldLegacyEvents = new Set([
  "open:locations:random-event-067", // NPC near the UFO trail, separate from the encounter.
  "open:locations:random-event-093", // Ghost ship: only an unconfirmed position in the feed.
  "open:locations:random-event-229", // Van encounter: only an unconfirmed position in the feed.
  "open:locations:random-event-272", // Haunted bridge: only an unconfirmed position in the feed.
]);

export function curatedMapPoints(points: RealPoint[], showSpoilers: boolean, revealed: ReadonlySet<string>): RealPoint[] {
  return points.flatMap((point) => {
    const egg = bySource.get(point.id);
    if (!egg) return withholdUncuratedPoint(point) ? [] : [point];
    if (egg.status !== "confirmed" || egg.map?.sourcePoint !== point.id || !canShowEgg(egg.id, showSpoilers, revealed)) return [];
    return [{ ...point, id: eggPointId(egg.id), name: egg.title, kind: "easter-egg", subtype: undefined,
      area: egg.location, spoiler: true, track: undefined, requirement: undefined, egg }];
  });
}

function withholdUncuratedPoint(point: RealPoint) {
  return /^easter egg:/i.test(point.name) || withheldLegacyEvents.has(point.id);
}

export function communityPointMapId(point: RealPoint): string | undefined {
  const egg = bySource.get(point.id);
  if (egg) return egg.map ? eggPointId(egg.id) : undefined;
  return withholdUncuratedPoint(point) ? undefined : point.id;
}

export function currentPointId(id: string) {
  const egg = bySource.get(id);
  return egg?.map ? eggPointId(egg.id) : id;
}
