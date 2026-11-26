import {
  Binoculars, Bird, BookOpen, CarFront, CircleDot, Crosshair, Egg, Fish, Flag, Flower2,
  Gamepad2, Gem, Layers, LockKeyhole, Mountain, Orbit, Package, Paintbrush, Palette,
  PawPrint, Plane, ScanLine, Sparkles, Spline, Ticket, TriangleAlert, Wind, Wine, Zap,
} from "lucide-react";
import { categoryNames } from "./real";

const styles = {
  card: [Ticket, "#80e6dd"], flamingo: [Bird, "#ff8bb7"], package: [Package, "#e8bc86"],
  meteorite: [Orbit, "#b5a8ff"], treasure: [Gem, "#ffe08a"], magazine: [BookOpen, "#fbacda"],
  bottle: [Wine, "#aff49c"], streetart: [Paintbrush, "#ffb1a0"], mural: [Palette, "#d5b4ff"],
  meditation: [Flower2, "#b9defb"], waink: [ScanLine, "#72dbea"],
  vehicle: [CarFront, "#69beff"], weapon: [Crosshair, "#ff8383"],
  stunt: [Zap, "#ffc165"], bridge: [Spline, "#a2edab"], knife: [Plane, "#c0d6ff"], basejump: [Mountain, "#ff9878"],
  race: [Flag, "#ffdf54"], arcade: [Gamepad2, "#e099ea"], safe: [LockKeyhole, "#9ac5a9"],
  smash: [Sparkles, "#77efa9"], hoop: [CircleDot, "#ffa447"], drone: [Wind, "#96c7ff"], fishing: [Fish, "#61dec6"],
  "side-mission": [Binoculars, "#bc9dfe"], "optional-mission": [Layers, "#eec59f"],
  hunting: [PawPrint, "#c2db71"], "easter-egg": [Egg, "#f599ef"], missable: [TriangleAlert, "#ff8562"],
} as const;

export type MapType = keyof typeof styles;
export const layerGroups = [
  { label: "Colecionáveis", kinds: ["card", "flamingo", "package", "meteorite", "treasure", "magazine", "bottle", "streetart", "mural", "meditation", "waink"] },
  { label: "Veículos e equipamentos", kinds: ["vehicle", "weapon"] },
  { label: "Atividades e desafios", kinds: ["stunt", "bridge", "knife", "basejump", "race", "arcade", "safe", "smash", "hoop", "drone", "fishing"] },
  { label: "Exploração e segredos", kinds: ["side-mission", "optional-mission", "hunting", "easter-egg", "missable"] },
] as const satisfies readonly { label: string; kinds: readonly MapType[] }[];

export const filterKinds: readonly string[] = Object.keys(styles);

const labels: Partial<Record<MapType, string>> = {
  smash: "Smash ’N’ Grabs", hoop: "Cestas de basquete", drone: "Provas de drone", vehicle: "Veículos especiais", weapon: "Armas",
  "side-mission": "Encontros secundários", "optional-mission": "Eventos opcionais",
};

export function categoryStyle(kind: string) {
  const type = kind as MapType;
  const [icon, color] = Object.hasOwn(styles, type) ? styles[type] : [Binoculars, "#CBD5E1"];
  return { icon, color, label: labels[type] ?? categoryNames[kind] ?? "Ponto" };
}

export function toggleMapType(active: readonly string[], kind: string) {
  return active.includes(kind) ? active.filter((type) => type !== kind) : [...active, kind];
}
