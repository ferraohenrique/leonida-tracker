import type { EasterEgg } from "@/easter-eggs/catalog";
import eligible from "./eligible.json";

export const mapRevision = "1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a";
export const gtadbRevision = "bfa3971f0f49c651b6833c2e696414bd68d3d4fc";
export const gtadbSource = "https://github.com/rolux/gtadb.org";
export const mapSource = "https://github.com/fbritoferreira/gta6";
export const dataLicense = "https://creativecommons.org/licenses/by/4.0/";

export interface RealPoint {
  id: string;
  sourceId: string;
  file: "locations" | "places" | "landmarks";
  relatedSourceId?: string;
  original?: [number, number];
  name: string;
  kind: string;
  x: number;
  y: number;
  area?: string;
  region?: string;
  subtype?: string;
  confidence: "approximate" | "unconfirmed";
  spoiler: boolean;
  requirement?: string;
  track?: string;
  evidence?: string;
  egg?: EasterEgg;
  missionId?: string;
  instructions?: string;
  availability?: string;
  characters?: readonly string[];
}

export function pointSource(point: RealPoint) {
  return point.file === "landmarks"
    ? `${gtadbSource}/blob/${gtadbRevision}/map/data/6/landmarks.json`
    : `${mapSource}/blob/${mapRevision}/public/data/${point.file}.json`;
}

export const categoryNames: Readonly<Record<string, string>> = {
  "main-mission": "Missões principais", "side-mission": "Missões secundárias", "optional-mission": "Missões opcionais", "mission-task": "Tarefas adicionais", missable: "Perdíveis", shop: "Lojas", safehouse: "Refúgios", food: "Alimentação", building: "Edifícios", gang: "Gangues",
  transport: "Transporte", leisure: "Lazer", civic: "Serviços públicos", bank: "Bancos", store: "Varejo",
  fence: "Receptadores", card: "Cartas", package: "Pacotes escondidos", event: "Eventos", payday: "Trabalhos",
  smash: "Smash ’N’ Grabs", race: "Corridas", arcade: "Fliperamas", vehicle: "Veículos", weapon: "Armas",
  stunt: "Saltos acrobáticos", bottle: "Garrafas", safe: "Cofres", meteorite: "Meteoritos", treasure: "Tesouros",
  basejump: "Saltos BASE", hoop: "Aros", bookswap: "Troca de livros", drone: "Drones", fishing: "Pesca",
  knife: "Voos de faca", magazine: "Revistas", mural: "Murais", playlist: "Listas de músicas",
  range: "Estandes de tiro", towatm: "Caixas eletrônicos", bridge: "Passagens sob pontes", waink: "WAiNK",
  hunting: "Caça", other: "Outros pontos", meditation: "Meditações", streetart: "Arte de rua",
  "easter-egg": "Easter Eggs", hotel: "Hotéis", nature: "Áreas naturais", flamingo: "Flamingos",
};

export const collectibleKinds = new Set(["card", "package", "bottle", "meteorite", "treasure", "magazine", "waink", "meditation", "flamingo", "streetart", "stunt", "bridge", "knife", "basejump", "smash", "hoop", "drone"]);
const itemIds: Readonly<Record<string, readonly string[]>> = eligible;
export const mappedRequirementIds = Object.keys(itemIds).filter((id) => id !== "collection");
export const mapItemsFor = (id: string) => Object.hasOwn(itemIds, id) ? itemIds[id] : [];

export function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

export function pointMatches(point: RealPoint, search: string) {
  return normalizeSearch([point.name, categoryNames[point.kind], point.area, point.region, point.subtype].join(" ")).includes(normalizeSearch(search));
}

export function mapToLeaflet({ x, y }: { x: number; y: number }): [number, number] {
  return [-y, x];
}

export function gameToMap(gx: number, gy: number) {
  return { x: (gx + 16384) / 32, y: (16384 - gy) / 32 };
}

export function groupPoints(points: readonly RealPoint[], zoom: number) {
  const size = 45 / 2 ** zoom;
  const cells = new Map<string, RealPoint[]>();
  for (const point of points) {
    const key = Math.floor(point.x / size) + "/" + Math.floor(point.y / size);
    const cell = cells.get(key);
    if (cell) cell.push(point);
    else cells.set(key, [point]);
  }
  return [...cells.entries()];
}
