import { expect, it } from "vitest";
import data from "../public/maps/locais.json";
import { curatedMapPoints } from "@/easter-eggs/map";
import { classifyPoint, curatedPoints, explorationPoints, missionLocations } from "@/map/curation";
import { findMission } from "@/missions/catalog";
import { categoryStyle, layerGroups, toggleMapType } from "@/map/categories";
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


it("combina camadas específicas e permite desativá-las independentemente", () => {
  const layers = toggleMapType(toggleMapType([], "flamingo"), "smash");
  expect(layers).toEqual(["flamingo", "smash"]);
  expect(toggleMapType(layers, "flamingo")).toEqual(["smash"]);
  expect(layers).toEqual(["flamingo", "smash"]);
  const styles = layerGroups.flatMap(({ kinds }) => [...kinds]).map(categoryStyle);
  expect(new Set(styles.map(({ color }) => color)).size).toBe(styles.length);
  expect(new Set(styles.map(({ icon }) => icon)).size).toBe(styles.length);
});

it("oculta a campanha na exploração sem alterar as localizações auditadas", () => {
  const curated = curatedPoints(curatedMapPoints(data as RealPoint[], true, new Set()));
  const visible = explorationPoints(curated);
  expect(visible).toHaveLength(1927);
  expect(visible.some(({ kind }) => kind === "main-mission" || kind === "mission-task")).toBe(false);
  expect(visible.filter(({ kind }) => kind === "side-mission")).toHaveLength(10);
  expect(visible.filter(({ kind }) => kind === "optional-mission").map(({ missionId }) => missionId))
    .toEqual(["gtavi-thrillbillies", "gtavi-attend-eddie-acostas-party"]);
  expect(visible.filter(({ kind }) => kind === "flamingo")).toHaveLength(54);
  expect(visible.filter(({ kind }) => kind === "smash")).toHaveLength(33);
  expect(visible.filter(({ kind }) => kind === "vehicle")).toHaveLength(108);
  expect(new Set(visible.map(({ id }) => id)).size).toBe(visible.length);
  expect(curated.filter(({ missionId }) => missionId)).toHaveLength(missionLocations.length);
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
