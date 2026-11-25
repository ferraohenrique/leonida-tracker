import { expect, it } from "vitest";
import data from "../public/maps/locais.json";
import { curatedMapPoints } from "@/easter-eggs/map";
import { curatedPoints, missionStarts } from "@/map/curation";
import { findMission } from "@/missions/catalog";
import { activeCategories, categoryStyle, categoryToggle, initialKinds } from "@/map/categories";
import type { RealPoint } from "@/map/real";

it("retira negócios genéricos e veículos comuns, preservando vínculos, IDs e pontes acrobáticas", () => {
  const points = data as RealPoint[];
  const previous = curatedMapPoints(points, true, new Set());
  expect(previous).toHaveLength(5625);
  const curated = curatedPoints(previous);
  expect(curated).toHaveLength(1921);
  expect(curated.every(({ kind }) => !["food", "shop", "building", "hotel", "transport"].includes(kind))).toBe(true);
  expect(curated.filter(({ kind }) => kind === "vehicle").every(({ subtype }) => subtype === "Standout vehicle")).toBe(true);
  expect(curated.filter(({ kind }) => kind === "weapon").every(({ subtype }) => subtype === "Weapon pickup")).toBe(true);
  expect(curated.some(({ id, kind }) => id === "open:locations:meditation-002" && kind === "missable")).toBe(true);
  expect(curated.some(({ kind, requirement }) => kind === "bridge" && requirement === "stunts")).toBe(true);
  expect(new Set(curated.map(({ id }) => id)).size).toBe(curated.length);
  const linked = curated.filter(({ missionId }) => missionId);
  expect(linked).toHaveLength(missionStarts.length);
  for (const point of linked) expect(findMission(point.missionId!)).toBeDefined();
  expect(initialKinds).toEqual([]);
});


it("permite combinar categorias e isola a seleção temporária de um link", () => {
  const enabled = categoryToggle(["card"], ["vehicle", "card"], true);
  expect(enabled).toEqual(["card", "vehicle"]);
  expect(activeCategories(enabled, "side-mission")).toEqual(["side-mission"]);
  expect(categoryToggle(enabled, ["card"], false)).toEqual(["vehicle"]);
  expect(categoryStyle("main-mission").color).not.toBe(categoryStyle("side-mission").color);
});
