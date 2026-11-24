import { describe, expect, it } from "vitest";
import { chapters, findMission, missionMatches, missions, missionSources, missionTitle } from "@/missions/catalog";
import { catalog, findEntry } from "@/progress/catalog";
import { calculateProgress } from "@/progress/calculate";
import { missionStorageKey, parseProgress, storageKey } from "@/progress/storage";
import { mapPoints } from "@/map/points";

describe("catálogo verificado", () => {
  it("mantém cinco capítulos com cobertura parcial e referências válidas", () => {
    expect(chapters.map(({ number }) => number)).toEqual([1, 2, 3, 4, 5]);
    expect(chapters.every(({ coverage }) => coverage === "partial")).toBe(true);
    expect(chapters.map(({ number }) => missions.filter((mission) => mission.chapter === number).length))
      .toEqual([4, 4, 2, 2, 2]);
    expect(new Set([...catalog, ...missions].map(({ id }) => id)).size).toBe(catalog.length + missions.length);
    for (const mission of missions) {
      expect(new Set(mission.sources).size).toBeGreaterThanOrEqual(2);
      expect(mission.sources.every((source) => missionSources[source].url.startsWith("https://"))).toBe(true);
      expect(mission.prerequisiteIds?.every((id) => findMission(id)) ?? true).toBe(true);
      expect(mission.indicators).not.toContain("completion");
    }
    expect(mapPoints.every(({ entryId }) => findEntry(entryId) && !findMission(entryId))).toBe(true);
  });

  it("exclui missões opcionais do cálculo de campanha e mantém 100% sem base real", () => {
    const optional = missions.filter((mission) => mission.optional);
    expect(optional).toHaveLength(3);
    expect(calculateProgress(missions, new Set(optional.map(({ id }) => id)), "campaign")).toBe(0);
    expect(calculateProgress(missions, new Set(missions.map(({ id }) => id)), "completion")).toBeNull();
  });
});

describe("separação do progresso e proteção de spoilers", () => {
  it("valida IDs separadamente sem converter o progresso antigo", () => {
    expect(missionStorageKey).not.toBe(storageKey);
    const raw = JSON.stringify({
      version: 1,
      completedIds: ["demo-missao-chegada", "gtavi-prologue"],
      activities: [{ entryId: "demo-missao-chegada", completed: true }],
    });
    expect(parseProgress(raw).completedIds).toEqual(["demo-missao-chegada"]);
    const actual = parseProgress(raw, (id) => Boolean(findMission(id)));
    expect(actual.completedIds).toEqual(["gtavi-prologue"]);
    expect(actual.activities).toEqual([]);
  });

  it("busca apenas rótulos visíveis quando spoilers estão ocultos", () => {
    const mission = findMission("gtavi-bird-in-the-hand")!;
    expect(missionTitle(mission, false)).toBe("Missão 5.1 · título oculto");
    expect(missionMatches(mission, "Bird in the Hand", "", false)).toBe(false);
    expect(missionMatches(mission, "Missão 5.1", "", false)).toBe(true);
    expect(missionMatches(mission, "", "Jason", false)).toBe(false);
    expect(missionMatches(mission, "bird in the hand", "Jason", true)).toBe(true);
  });
});
