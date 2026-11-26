import { findMission } from "@/missions/catalog";
import type { RealPoint } from "./real";

import { filterKinds } from "./categories";

import missionLocations from "./mission-locations.json";

export { missionLocations };

const flamingoHints: Readonly<Record<string, string>> = {
  "hidden-package-020": "Procure na área da festa na praia.",
  "hidden-package-024": "Olhe entre as velas no interior indicado.",
  "hidden-package-029": "Confira o lado esquerdo da frente da casa e use o foco para identificar o item.",
  "hidden-package-035": "Confira o canto do local indicado.",
  "hidden-package-036": "Procure o jardim da casa com decoração incomum.",
  "hidden-package-041": "Examine a mesa dentro da pequena construção.",
  "hidden-package-042": "Procure no chão, entre as árvores à esquerda do hidrante.",
};

export function classifyPoint(point: RealPoint): RealPoint {
  if (point.kind !== "package" || !/^Cocaine Flamingos?\b/i.test(point.name)) return point;
  return {
    ...point,
    kind: "flamingo",
    instructions: flamingoHints[point.sourceId] ?? "Use o foco no local indicado para identificar o item. Uma posição pode conter mais de um flamingo.",
  };
}

export function relevantPoint(point: RealPoint) {
  if (point.egg || point.missionId || point.kind === "missable") return true;
  if (point.kind === "vehicle") return point.confidence === "approximate" && point.subtype === "Standout vehicle";
  if (point.kind === "weapon") return point.confidence === "approximate" && point.subtype === "Weapon pickup" && point.sourceId !== "weapon-spawn-004";
  return filterKinds.includes(point.kind);
}

export function curatedPoints(points: RealPoint[]) {
  const byId = new Map(points.map((point) => [point.id, point]));
  const starts = missionLocations.flatMap(({ missionId, pointId, source, instructions, availability, characters, alternate }) => {
    const location = byId.get(pointId);
    const mission = findMission(missionId);
    if (!location || !mission) return [];
    const kind = mission.kind === "optional" ? "optional-mission" : mission.kind === "task" ? "mission-task" : mission.category;
    return [{ ...location, id: `mission:${missionId}${alternate ? `:${pointId}` : ""}`, name: mission.title, kind,
      spoiler: true, missionId, subtype: undefined, instructions, availability, characters, evidence: source }];
  });
  const meditation = byId.get("open:locations:meditation-002");
  const result = points.map(classifyPoint).filter(relevantPoint);
  if (meditation) {
    const index = result.indexOf(meditation);
    result[index] = { ...meditation, kind: "missable", instructions: "Verifique a oportunidade de meditar em casa durante o capítulo 1.",
      evidence: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/" };
  }
  return [...result, ...starts];
}

export function explorationPoints(points: RealPoint[]) {
  return points.filter(({ kind, missionId }) => {
    if (kind === "main-mission" || kind === "mission-task") return false;
    if (kind === "optional-mission") {
      return missionId === "gtavi-thrillbillies" || missionId === "gtavi-attend-eddie-acostas-party";
    }
    return true;
  });
}
