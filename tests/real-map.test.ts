import { describe, expect, it } from "vitest";
import data from "../public/maps/locais.json";
import { requirements } from "@/achievements/completion";
import { parseAchievements, progressValue } from "@/achievements/progress";
import { alignmentErrors, fitAffine } from "@/map/calibration";
import report from "@/map/import-report.json";
import { categoryNames, gameToMap, groupPoints, mapItemsFor, mapToLeaflet, pointMatches, type RealPoint } from "@/map/real";

const points = data as RealPoint[];

describe("catálogo cartográfico", () => {
  it("mantém IDs únicos, categorias válidas e posições dentro da grade", () => {
    expect(new Set(points.map(({ id }) => id)).size).toBe(points.length);
    for (const point of points) {
      expect(categoryNames[point.kind]).toBeDefined();
      expect(point.x).toBeGreaterThanOrEqual(0);
      expect(point.x).toBeLessThanOrEqual(1024);
      expect(point.y).toBeGreaterThanOrEqual(0);
      expect(point.y).toBeLessThanOrEqual(1024);
      if (point.requirement) {
        expect(requirements.some(({ id }) => id === point.requirement)).toBe(true);
        expect(mapItemsFor(point.requirement)).toContain(point.id);
      }
    }
    expect(points.length + report.rejected.length).toBe(5708 + 4396);
  });

  it("converte a origem do jogo e o eixo vertical do Leaflet", () => {
    expect(gameToMap(0, 0)).toEqual({ x: 512, y: 512 });
    expect(mapToLeaflet(gameToMap(4096, 4096))).toEqual([-384, 640]);
  });

  it("ajusta transformação afim e mede a precisão em um ponto independente", () => {
    const transform = fitAffine([
      { map: { x: 0, y: 0 }, image: { x: 10, y: 20 } },
      { map: { x: 1024, y: 0 }, image: { x: 1034, y: 532 } },
      { map: { x: 0, y: 1024 }, image: { x: 522, y: 2068 } },
    ]);
    expect(alignmentErrors(transform, [{ map: { x: 512, y: 512 }, image: { x: 778, y: 1300 } }]).max).toBeCloseTo(0);
    expect(() => fitAffine(Array(3).fill({ map: { x: 0, y: 0 }, image: { x: 0, y: 0 } }))).toThrow();
  });

  it("busca categorias sem acentos e agrupa os pontos próximos em zoom baixo", () => {
    const first = points.find(({ kind }) => kind === "food")!;
    const second = { ...first, id: "synthetic", x: first.x + 0.5 };
    expect(pointMatches(first, "alimentacao")).toBe(true);
    expect(groupPoints([first, second], -3)).toHaveLength(1);
    expect(groupPoints([first, second], 7)).toHaveLength(2);
  });

  it("preserva a contagem manual ao adotar itens únicos e rejeita IDs inválidos", () => {
    const requirement = requirements.find(({ id }) => id === "stunts")!;
    const [item] = mapItemsFor(requirement.id);
    const raw = { version: 1, obtained: ["fake-trophy"], values: { stunts: 12 }, items: { stunts: [item, item, "invalid"] } };
    const manual = parseAchievements(JSON.stringify(raw));
    const mapped = parseAchievements(JSON.stringify({ ...raw, mapModes: ["stunts", "invalid"] }));
    expect(manual.obtained).toEqual([]);
    expect(mapped.values.stunts).toBe(12);
    expect(mapped.mapModes).toEqual(["stunts"]);
    expect(progressValue(requirement, manual, new Set())).toBe(12);
    expect(progressValue(requirement, mapped, new Set())).toBe(1);
  });
});
