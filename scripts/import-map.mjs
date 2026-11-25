import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { alignmentErrors, fitAffine } from "../src/map/calibration.ts";

const [root, supplemental] = process.argv.slice(2);
const supplementalRevision = "bfa3971f0f49c651b6833c2e696414bd68d3d4fc";
const revision = "1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a";
if (!root || execFileSync("git", ["-C", root, "rev-parse", "HEAD"], { encoding: "utf8" }).trim() !== revision) {
  throw new Error("Informe a pasta da fonte na revisão registrada.");
}

if (!supplemental || execFileSync("git", ["-C", supplemental, "rev-parse", "HEAD"], { encoding: "utf8" }).trim() !== supplementalRevision) {
  throw new Error("Informe também a pasta do GTADB na revisão registrada.");
}
const landmarks = JSON.parse(execFileSync("git", ["-C", supplemental, "show", "HEAD:map/data/6/landmarks.json"], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }));
const read = (name) => JSON.parse(readFileSync(join(root, "public/data", name + ".json"), "utf8"));
const categories = new Set(read("categories").kinds.map(({ key }) => key));
const rows = [];
const rejected = [];
const counts = {};
const ids = new Set();
const canonical = (name) => name.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().toLowerCase();
const individuallyTracked = new Set(["card", "package", "bottle", "meteorite", "treasure", "magazine", "streetart", "meditation"]);
const requirementByKind = { stunt: "stunts", bridge: "stunts", knife: "stunts", basejump: "stunts", smash: "smash-and-grabs", waink: "waink-locations", hoop: "hoops", drone: "drone" };

for (const file of ["locations", "places"]) {
  const records = read(file);
  if (!Array.isArray(records)) throw new Error("Esperada uma lista: " + file);
  for (const record of records) {
    const { id, name, kind, x, y, confidence } = record;
    const countsForKind = counts[kind] ??= { read: 0, imported: 0 };
    countsForKind.read++;
    const key = file + ":" + id;
    let reason;
    if (typeof id !== "string" || !/^[a-z0-9-]+$/i.test(id) || typeof name !== "string" || !name.trim() || !categories.has(kind)) reason = "esquema";
    else if (ids.has(key)) reason = "id repetido";
    else if (![x, y].every((value) => Number.isFinite(value) && value >= 0 && value <= 1024)) reason = "coordenadas";
    else if (/\b(leak(?:ed)?|datamined|speculative)\b/i.test([confidence, record.origin, record.type].join(" "))) reason = "origem excluída";
    else if (rows.some((point) =>
      (file === "places" && record.same_as === point.sourceId && point.file === "locations") ||
      (canonical(point.name) === canonical(name) && Math.hypot(point.x - x, point.y - y) <= 1) ||
      (file === "places" && point.file === "locations" && point.kind === kind && point.x === x && point.y === y)
    )) reason = "duplicidade espacial";
    ids.add(key);
    if (reason) {
      rejected.push({ file, id, kind, reason });
      continue;
    }

    const requirement = file === "locations" && confidence === "community" ? requirementByKind[kind] : undefined;
    rows.push({
      id: "open:" + key, sourceId: id, file, name, kind, x, y,
      ...(file === "places" && Object.hasOwn(landmarks, id) && { relatedSourceId: id }),
      area: typeof record.area === "string" ? record.area : undefined,
      region: typeof record.region === "string" ? record.region : undefined,
      subtype: typeof record.type === "string" ? record.type : undefined,
      confidence: confidence === "community" || confidence === "press" ? "approximate" : "unconfirmed",
      spoiler: !["shop", "food", "building", "civic", "transport", "leisure", "nature", "hotel", "bank"].includes(kind),
      requirement,
      track: requirement ?? (file === "locations" && confidence === "community" && individuallyTracked.has(kind) ? "collection" : undefined),
      evidence: Array.isArray(record.source_urls) ? record.source_urls.find((url) => typeof url === "string" && url.startsWith("https://")) : undefined,
    });
    countsForKind.imported++;
  }
}

const coordinates = (value) => Array.isArray(value) && value.length === 2 && value.every(Number.isFinite);
const shared = read("places").filter(({ id }) => coordinates(landmarks[id]?.[1])).map(({ id, x, y }) => {
  const [gy, gx] = landmarks[id][1];
  return { id, map: { x: gx, y: gy }, image: { x, y } };
});
const control = shared.filter((_, index) => index % 5 !== 0);
const validation = shared.filter((_, index) => index % 5 === 0);
const transform = fitAffine(control);
// GTADB stores the game axes in order [gx, gy]. The controls above store [gy, gx].
const documented = ({ x, y }) => ({ x: (y + 16384) / 32, y: (16384 - x) / 32 });
const errors = alignmentErrors(transform, validation);
const baseline = alignmentErrors(documented, validation);
if (baseline.max > 4) throw new Error("O sistema de coordenadas do GTADB exige nova auditoria.");
const previousIds = new Set(read("places").map(({ id }) => id));
const categoriesByTag = {
  hotel: "hotel", residential: "building", construction: "building", transportation: "transport",
  public: "civic", service: "civic", restaurant: "food", retail: "shop", leisure: "leisure",
  landmark: "building", utilities: "civic", industrial: "building", government: "civic", office: "building",
  agriculture: "building", supermarket: "shop", natural: "nature", events: "event", fence: "fence",
  fastfood: "food", recreation: "leisure", church: "building",
};
const supplementalCounts = {};
let supplementalImported = 0;
for (const [id, row] of Object.entries(landmarks)) {
  const [address, original, , , , , tags] = row;
  const [name, ...areas] = address.split(",").map((part) => part.trim());
  const tag = tags.find((value) => Object.hasOwn(categoriesByTag, value)) ?? "sem categoria";
  const kind = categoriesByTag[tag] ?? "other";
  const stats = supplementalCounts[tag] ??= { read: 0, imported: 0 };
  stats.read++;
  let reason;
  if (previousIds.has(id)) reason = "id presente em places";
  else if (!name || address.includes("?") || !coordinates(original)) reason = "nome ou posição incertos";
  else if (tags.some((value) => /unconfirmed|may-not-exist|doesn.t.exist|duplicate|cancelled|speculative|leak|datamin|^gtav$/i.test(value))) reason = "registro sinalizado pela fonte";
  const position = coordinates(original) ? documented({ x: original[1], y: original[0] }) : null;
  if (!reason && (!position || Object.values(position).some((value) => value < 0 || value > 1024))) reason = "coordenadas";
  if (!reason && rows.some((point) => canonical(point.name) === canonical(name) && Math.hypot(point.x - position.x, point.y - position.y) <= 1)) reason = "duplicidade espacial";
  if (reason) {
    rejected.push({ file: "landmarks", id, kind, reason });
    continue;
  }
  rows.push({
    id: "gtadb:" + id, sourceId: id, file: "landmarks", name, kind,
    x: position.x, y: position.y, original, area: areas.join(", ") || undefined,
    confidence: "approximate", spoiler: kind === "event" || kind === "fence" || tags.includes("#safehouse"),
  });
  supplementalImported++;
  stats.imported++;
}

const groups = Object.groupBy(rows.filter((row) => row.track), (row) => row.track);
const eligible = Object.fromEntries(Object.entries(groups).map(([key, points]) => [key, points.map(({ id }) => id)]));
writeFileSync("public/maps/locais.json", "[" + rows.map((row) => JSON.stringify(row)).join(",\n") + "]\n");
writeFileSync("src/map/eligible.json", JSON.stringify(eligible, null, 2) + "\n");
writeFileSync("src/map/import-report.json", JSON.stringify({ revision, date: "2026-11-25", counts, supplemental: { revision: supplementalRevision, imported: supplementalImported, counts: supplementalCounts, controls: control.length, validation: validation.length, errors, baseline }, rejected }, null, 2) + "\n");
