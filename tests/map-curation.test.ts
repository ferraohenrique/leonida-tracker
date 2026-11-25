import { expect, it } from "vitest";
import data from "../public/maps/locais.json";
import { curatedMapPoints } from "@/easter-eggs/map";
import { classifyPoint, curatedPoints, missionLocations } from "@/map/curation";
import { findMission } from "@/missions/catalog";
import { categoryStyle, kindsForSelection } from "@/map/categories";
import type { RealPoint } from "@/map/real";

it("retira negócios genéricos e veículos comuns, preservando vínculos, IDs e pontes acrobáticas", () => {
  const points = data as RealPoint[];
  const previous = curatedMapPoints(points, true, new Set());
  expect(previous).toHaveLength(5625);
  const curated = curatedPoints(previous);
  expect(curated).toHaveLength(1953);
  expect(curated.every(({ kind }) => !["food", "shop", "building", "hotel", "transport"].includes(kind))).toBe(true);
  expect(curated.filter(({ kind }) => kind === "vehicle").every(({ subtype }) => subtype === "Standout vehicle")).toBe(true);
  expect(curated.filter(({ kind }) => kind === "weapon").every(({ subtype }) => subtype === "Weapon pickup")).toBe(true);
  expect(curated.some(({ id, kind }) => id === "open:locations:meditation-002" && kind === "missable")).toBe(true);
  expect(curated.some(({ kind, requirement }) => kind === "bridge" && requirement === "stunts")).toBe(true);
  expect(new Set(curated.map(({ id }) => id)).size).toBe(curated.length);
  const linked = curated.filter(({ missionId }) => missionId);
  expect(linked).toHaveLength(missionLocations.length);
  for (const point of linked) expect(findMission(point.missionId!)).toBeDefined();
});


it("abre limpo e limita a seleção à categoria ou à subcategoria ativa", () => {
  expect(kindsForSelection(null)).toEqual([]);
  expect(kindsForSelection("missions")).toEqual(["main-mission", "optional-mission", "side-mission", "mission-task"]);
  expect(kindsForSelection("missions", "side-mission")).toEqual(["side-mission"]);
  expect(kindsForSelection("weapons")).toEqual(["weapon"]);
  expect(categoryStyle("main-mission").color).not.toBe(categoryStyle("side-mission").color);
});

it("reclassifica flamingos sem trocar IDs, progresso ou contagens de 100%", () => {
  const points = data as RealPoint[];
  const flamingos = points.map(classifyPoint).filter(({ kind }) => kind === "flamingo");
  expect(flamingos).toHaveLength(54);
  for (const point of flamingos) {
    const original = points.find(({ id }) => id === point.id);
    expect(original?.kind).toBe("package");
    expect(point.track).toBe(original?.track);
    expect(point.requirement).toBeUndefined();
  }
});
