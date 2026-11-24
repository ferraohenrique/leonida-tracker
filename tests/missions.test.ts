import { describe, expect, it } from "vitest";
import { chapters, findMission, missionMatches, missions, missionSources, missionTitle, referenceStoryCount } from "@/missions/catalog";
import { catalog, findEntry } from "@/progress/catalog";
import { calculateProgress } from "@/progress/calculate";
import { missionStorageKey, parseProgress, storageKey } from "@/progress/storage";
import { mapPoints } from "@/map/points";

describe("catálogo verificado", () => {
  it("cobre as posições da referência editorial e mantém integridade das referências", () => {
    expect(chapters.map(({ number }) => number)).toEqual([1, 2, 3, 4, 5]);
    expect(chapters.map(({ referenceMainCount }) => referenceMainCount)).toEqual([22, 11, 26, 25, 7]);
    expect(referenceStoryCount).toBe(91);
    for (const { number, referenceMainCount } of chapters) {
      const core = missions.filter(({ chapter, kind }) => chapter === number && kind === "main");
      expect(core.map(({ referenceOrder }) => referenceOrder))
        .toEqual(Array.from({ length: referenceMainCount }, (_, index) => index + 1));
    }
    expect(missions).toHaveLength(188);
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
    expect(missions.filter(({ kind }) => kind === "optional")).toHaveLength(26);
    expect(missions.filter(({ kind }) => kind === "secondary")).toHaveLength(43);
    expect(missions.filter(({ kind }) => kind === "task")).toHaveLength(28);
    const extras = missions.filter(({ kind }) => kind !== "main");
    expect(calculateProgress(missions, new Set(extras.map(({ id }) => id)), "campaign")).toBe(0);
    expect(calculateProgress(missions, new Set(missions.map(({ id }) => id)), "completion")).toBeNull();
  });
});

describe("separação do progresso e proteção de spoilers", () => {
  it("preserva os 14 IDs publicados e distingue os dois pagamentos de Abe", () => {
    const previous = ["prologue", "gone-fishing", "gear-up", "shirleys-rum", "whats-in-the-bag",
      "coffee-break", "thrillbillies", "twist-wrist-smash-grab", "welcome-to-vice-city",
      "dealers-choice", "ocean-beach", "another-life", "bird-in-the-hand", "taking-liberties"];
    expect(previous.every((slug) => findMission(`gtavi-${slug}`))).toBe(true);
    expect(missions.filter(({ title }) => title === "Pay Abe’s Fee").map(({ chapter }) => chapter)).toEqual([4, 5]);
  });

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
    const driving = findMission("gtavi-just-a-scratch")!;
    expect(missionMatches(driving, "fix your car", "", true)).toBe(true);
    expect(missionMatches(driving, "fix your car", "", false)).toBe(false);
  });
});
