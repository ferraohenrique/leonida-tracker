import { describe, expect, it } from "vitest";
import { findMission } from "@/missions/catalog";
import { requirements, type NumericRequirement } from "@/achievements/completion";
import { missables } from "@/achievements/missables";
import { achievementKey, checklistCount, emptyAchievements, parseAchievements, platinumCounts, progressValue, requirementPercent, validCount } from "@/achievements/progress";
import { trophies } from "@/achievements/trophies";
import { missionStorageKey, storageKey } from "@/progress/storage";

describe("catálogos de troféus, conclusão e perdíveis", () => {
  it("confere nomes, raridades, troféus ocultos e referências de PS5", () => {
    expect(trophies).toHaveLength(55);
    expect(new Set(trophies.map(({ id }) => id)).size).toBe(55);
    expect(trophies.filter(({ hidden }) => hidden)).toHaveLength(28);
    expect(Object.fromEntries(["platinum", "gold", "silver", "bronze"].map((grade) =>
      [grade, trophies.filter((trophy) => trophy.grade === grade).length],
    ))).toEqual({ platinum: 1, gold: 2, silver: 6, bronze: 46 });
    for (const trophy of trophies) {
      expect(trophy.source, trophy.title).toMatch(/^https:\/\/www\.exophase\.com\/trophy\//);
      expect(trophy.missionIds.every(findMission), trophy.title).toBe(true);
      expect(trophy.requirementIds.every((id) => requirements.some((requirement) => requirement.id === id))).toBe(true);
    }
    expect(new Set(trophies.map(({ source }) => source)).size).toBe(55);
  });

  it("confere as 35 metas e as referências de oportunidades perdíveis", () => {
    expect(requirements).toHaveLength(35);
    expect(new Set(requirements.map(({ id }) => id)).size).toBe(35);
    expect(new Set(missables.map(({ id }) => id)).size).toBe(missables.length);
    expect(requirements.every(({ target }) => target > 0)).toBe(true);
    expect(missables.every(({ missionIds, sources }) => missionIds.every(findMission) && sources.length >= 2)).toBe(true);
    expect(missables.find(({ id }) => id === "balcony-meditation")?.loss).toBe("possible");
  });
});

describe("marcação e cálculo", () => {
  it("separa os 54 requisitos de 55 conquistas confirmadas", () => {
    const required = trophies.filter(({ grade }) => grade !== "platinum").map(({ id }) => id);
    const platinum = trophies.find(({ grade }) => grade === "platinum")!.id;
    expect(platinumCounts([platinum, platinum, "inexistente"])).toEqual({ total: 1, required: 54, done: 0 });
    expect(platinumCounts(required)).toEqual({ total: 54, required: 54, done: 54 });
    expect(platinumCounts([...required, platinum])).toEqual({ total: 55, required: 54, done: 54 });
  });

  it("valida metas quantitativas e monetárias e satura a barra no mínimo exigido", () => {
    for (const input of [-1, 1.5, "10", null, Infinity, NaN, Number.MAX_SAFE_INTEGER + 1]) {
      expect(validCount(input)).toBeNull();
    }
    expect(validCount(278, 277)).toBeNull();
    expect(validCount(277, 277)).toBe(277);
    expect(validCount(250000)).toBe(250000);
    expect(requirementPercent(1, 200)).toBe(0);
    expect(requirementPercent(199, 200)).toBe(99);
    expect(requirementPercent(277, 200)).toBe(100);
  });

  it("deduplica conjuntos cadastrados e ignora o valor manual quando a meta é derivada", () => {
    const requirement: NumericRequirement = {
      id: "teste", group: "discovery", title: "Teste", guidance: "", source: "",
      kind: "distinct", target: 2, itemIds: ["a", "b", "c"],
    };
    expect(progressValue(requirement, {
      ...emptyAchievements, values: { teste: 99 }, items: { teste: ["a", "a", "b", "inválido"] },
    }, new Set())).toBe(2);
  });

  it("conta metas cumpridas, sem média e sem liberar troféu pela missão", () => {
    const partial = { ...emptyAchievements, values: { "base-vehicles": 199, "marked-bills-fenced": 250000 } };
    expect(checklistCount(partial, new Set())).toBe(1);
    expect(checklistCount(partial, new Set(["gtavi-the-end-of-the-road"]))).toBe(2);
    expect(platinumCounts(partial.obtained).total).toBe(0);
  });

  it("valida persistência versionada e mantém os armazenamentos anteriores separados", () => {
    expect(new Set([achievementKey, storageKey, missionStorageKey]).size).toBe(3);
    expect(parseAchievements("{")).toEqual(emptyAchievements);
    expect(parseAchievements('{"version":2}')).toEqual(emptyAchievements);
    expect(parseAchievements(JSON.stringify({
      version: 1, obtained: ["ps5-a-long-road", "ps5-a-long-road", "demo-trofeu-inicio"],
      values: { "base-vehicles": 250, animals: 256, challenges: -2, "story-complete": 1, "jewelry-fenced": "100000", "marked-bills-fenced": 300000 },
    }))).toEqual({ obtained: ["ps5-a-long-road"], values: { "base-vehicles": 250, "marked-bills-fenced": 300000 }, items: {} });
  });
});
