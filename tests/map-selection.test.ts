import { describe, expect, it } from "vitest";
import { groupPoints, type RealPoint } from "@/map/real";
import { clusterMembers, missionMapCounts } from "@/map/selection";

const points = [
  { id: "map-a", missionId: "a", x: 100, y: 150 },
  { id: "map-b", missionId: "b", x: 100, y: 150 },
  { id: "alternate-a", missionId: "a", x: 101, y: 151 },
] as RealPoint[];

describe("seleção de agrupamentos", () => {
  it("mantém as missões coincidentes acessíveis na visão geral e no zoom máximo", () => {
    for (const zoom of [-1, 2, 7]) {
      const group = groupPoints(points, zoom).find(([, cell]) => cell.some(({ id }) => id === "map-a"))?.[1];
      const members = clusterMembers(points, group?.map(({ id }) => id) ?? []);
      expect(members.map(({ id }) => id)).toEqual(expect.arrayContaining(["map-a", "map-b"]));
    }
  });

  it("fecha a lista se o filtro retirar um membro, sem manter dados de spoilers", () => {
    expect(clusterMembers(points.slice(0, 1), ["map-a", "map-b"])).toEqual([]);
  });

  it("distingue missões, pontos alternativos e progresso sem contar a missão duas vezes", () => {
    const catalog = [{ id: "a" }, { id: "b" }, { id: "unmapped" }];
    expect(missionMapCounts(catalog, points, points, ["a", "a", "invalid"])).toEqual({
      catalogued: 3, located: 2, pending: 1, completed: 1, visible: 2,
    });
    expect(missionMapCounts(catalog, points, [], ["a"]).visible).toBe(0);
  });
});
