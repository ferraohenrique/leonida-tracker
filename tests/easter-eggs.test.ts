import { describe, expect, it } from "vitest";
import mapData from "../public/maps/locais.json";
import { parseAchievements, checklistCount, platinumCounts } from "@/achievements/progress";
import { canShowEgg, easterEggs, eggPointId, matchesEggFilters } from "@/easter-eggs/catalog";
import { curatedMapPoints, currentPointId } from "@/easter-eggs/map";
import type { RealPoint } from "@/map/real";

const points = mapData as RealPoint[];
const dexter = "trinity-dexter-apartment";

describe("Easter Eggs", () => {
  it("tem IDs únicos, fontes e uma posição existente para cada marcador curado", () => {
    expect(new Set(easterEggs.map(({ id }) => id)).size).toBe(easterEggs.length);
    const sourceIds = new Set(points.map(({ id }) => id));
    for (const egg of easterEggs) {
      expect(egg.sources.length).toBeGreaterThan(0);
      if (egg.map) {
        expect(egg.status).toBe("confirmed");
        expect(sourceIds.has(egg.map.sourcePoint)).toBe(true);
        expect(egg.map.evidence).toBeTruthy();
      }
    }
    const mapped = curatedMapPoints(points, true, new Set()).filter((point) => point.egg);
    expect(mapped).toHaveLength(easterEggs.filter((egg) => egg.map).length);
    expect(mapped.every((point) => point.track === undefined && point.requirement === undefined)).toBe(true);
  });

  it("protege nomes, aliases e posições até a revelação individual", () => {
    const direct = "open:locations:landmark-040";
    const alias = "open:locations:easter-egg-003";
    const hidden = curatedMapPoints(points, false, new Set());
    expect(hidden.some((point) => point.egg || point.id === direct || point.id === alias)).toBe(false);
    expect(currentPointId(alias)).toBe(eggPointId(dexter));
    const revealed = new Set([dexter]);
    expect(canShowEgg("marbelle-hotel", false, revealed)).toBe(false);
    const visible = curatedMapPoints(points, false, revealed).filter((point) => point.egg);
    expect(visible.map(({ id }) => id)).toEqual([eggPointId(dexter)]);
    expect(matchesEggFilters(visible[0].egg!, "pop", "confirmed")).toBe(true);
    expect(matchesEggFilters(visible[0].egg!, "pop", "theory")).toBe(false);
  });

  it("não usa estimativas legadas como posição de um Easter Egg conhecido", () => {
    const mapped = curatedMapPoints(points, true, new Set());
    expect(mapped.some(({ id }) => id === "open:locations:random-event-016")).toBe(false);
    expect(mapped.some(({ id }) => id === "open:locations:hidden-package-076")).toBe(false);
    expect(mapped.some(({ name }) => /^easter egg:/i.test(name))).toBe(false);
    expect(mapped.some(({ id }) => id === eggPointId("kelly-county-ufo"))).toBe(false);
  });

  it("restaura apenas descobertas válidas e mantém troféus, metas e progresso anterior independentes", () => {
    const previous = { version: 1, obtained: ["cunning-stunts"], values: { stunts: 12 }, items: { collection: ["open:locations:hidden-package-022"] } };
    const before = parseAchievements(JSON.stringify(previous));
    const after = parseAchievements(JSON.stringify({ ...previous, easterEggs: [dexter, dexter, "unknown", "little-sam", "leonidafication-statue-theory"] }));
    expect(before.easterEggs).toBeUndefined();
    expect(after.easterEggs).toEqual([dexter]);
    expect(after.items).toEqual(before.items);
    expect(after.values).toEqual(before.values);
    expect(platinumCounts(after.obtained)).toEqual(platinumCounts(before.obtained));
    expect(checklistCount(after, new Set())).toBe(checklistCount(before, new Set()));
  });
});
