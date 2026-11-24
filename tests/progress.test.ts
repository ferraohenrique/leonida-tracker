import { describe, expect, it } from "vitest";
import { calculateProgress } from "@/progress/calculate";
import { catalog, displayEntry, findEntry } from "@/progress/catalog";
import { initialProgress, parseProgress, resetProgressState } from "@/progress/storage";
import { mapBase, mapPoints, points } from "@/map/points";

describe("indicadores demonstrativos", () => {
  const arrival = catalog[0];

  it("representa catálogos vazios e indicadores sem base como indisponíveis", () => {
    expect(calculateProgress([], new Set(), "campaign")).toBeNull();
    expect(calculateProgress([arrival], new Set(), "platinum")).toBeNull();
  });

  it("deduplica entradas e ignora IDs concluídos desconhecidos", () => {
    expect(calculateProgress([...catalog, arrival], new Set([arrival.id, "inválido"]), "campaign")).toBe(50);
    expect(calculateProgress(catalog, new Set(["inválido"]), "campaign")).toBe(0);
  });

  it("calcula cada indicador a partir de sua própria base", () => {
    const completed = new Set([arrival.id]);
    expect(calculateProgress(catalog, completed, "campaign")).toBe(50);
    expect(calculateProgress(catalog, completed, "completion")).toBe(20);
    expect(calculateProgress(catalog, completed, "platinum")).toBe(0);
    expect(calculateProgress(catalog, completed, "collectibles")).toBe(0);
  });

  it("chega a cem por cento quando toda a base está concluída", () => {
    expect(calculateProgress(catalog, new Set(catalog.map(({ id }) => id)), "completion")).toBe(100);
  });
});

describe("progresso em armazenamento local", () => {
  const entryId = "demo-missao-chegada";
  const completed = { entryId, completed: true };

  it.each([null, "{", "[]", "null", '{"version":2,"showSpoilers":true}'])(
    "usa os valores iniciais para dados ausentes ou inválidos (%s)",
    (raw) => expect(parseProgress(raw)).toEqual(initialProgress),
  );

  it("rejeita tipo inválido de preferência, descarta IDs desconhecidos e deduplica marcações", () => {
    expect(parseProgress(JSON.stringify({
      version: 1,
      completedIds: [entryId, entryId, 7, "inexistente"],
      showSpoilers: "true",
      activities: [{ ...completed, extra: "descartar" }, { ...completed, completed: 1 }],
    }))).toEqual({ completedIds: [entryId], showSpoilers: false, activities: [completed] });
  });

  it("limita o histórico e restaura a preferência válida", () => {
    const progress = parseProgress(JSON.stringify({
      version: 1, completedIds: [entryId], showSpoilers: true,
      activities: Array.from({ length: 10 }, () => completed),
    }));
    expect(progress.showSpoilers).toBe(true);
    expect(progress.activities).toHaveLength(8);
  });

  it("reinicia marcações e histórico sem modificar o estado anterior ou a preferência", () => {
    const current = { completedIds: [entryId], showSpoilers: true, activities: [completed] };
    expect(resetProgressState(current)).toEqual({ completedIds: [], showSpoilers: true, activities: [] });
    expect(current.completedIds).toEqual([entryId]);
    expect(current.activities).toEqual([completed]);
  });
});

describe("spoilers e integridade do mapa", () => {
  it("oculta título e descrição protegidos por padrão e revela ambos com permissão", () => {
    const entry = catalog.find((item) => item.spoiler)!;
    expect(displayEntry(entry, false)).toEqual({
      title: "Entrada com spoiler oculto",
      description: "Descrição oculta pela preferência de spoilers.",
    });
    expect(displayEntry(entry, true)).toEqual({ title: entry.title, description: entry.description });
  });

  it("mantém IDs únicos e associa todos os pontos ao catálogo dentro dos limites do SVG", () => {
    expect(new Set(catalog.map(({ id }) => id)).size).toBe(catalog.length);
    expect(new Set(points.map(({ id }) => id)).size).toBe(points.length);
    expect(mapPoints).toHaveLength(points.length);
    for (const { entryId, x, y } of points) {
      expect(findEntry(entryId)).toBeDefined();
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(mapBase.width);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(mapBase.height);
    }
  });
});
