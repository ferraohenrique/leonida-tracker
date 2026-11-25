import { findMission } from "@/missions/catalog";
import type { RealPoint } from "./real";

export const groups = {
  missions: { label: "Missões", color: "#93c5fd", symbol: "⚑", kinds: ["main-mission", "side-mission"] },
  vehicles: { label: "Veículos especiais", color: "#5eead4", symbol: "▰", kinds: ["vehicle"] },
  weapons: { label: "Armas e equipamentos", color: "#fca5a5", symbol: "✦", kinds: ["weapon"] },
  collections: { label: "Colecionáveis", color: "#f9a8d4", symbol: "◆", kinds: ["card", "package", "bottle", "meteorite", "treasure", "magazine", "streetart", "mural", "flamingo", "waink"] },
  activities: { label: "Atividades e desafios", color: "#c4b5fd", symbol: "▲", kinds: ["race", "arcade", "fishing", "hunting", "safe", "stunt", "bridge", "knife", "basejump"] },
  secrets: { label: "Easter Eggs e segredos", color: "#fde68a", symbol: "◇", kinds: ["easter-egg"] },
  missables: { label: "Perdíveis", color: "#fdba74", symbol: "!", kinds: ["missable"] },
  completion: { label: "Troféus e requisitos de 100%", color: "#bef264", symbol: "◎", kinds: ["meditation", "smash", "hoop", "drone"] },
};

export const filterKinds = Object.values(groups).flatMap(({ kinds }) => kinds);
export const initialKinds = [...groups.missions.kinds, ...groups.vehicles.kinds, ...groups.weapons.kinds, ...groups.collections.kinds, ...groups.secrets.kinds];
export const groupFor = (kind: string) => Object.values(groups).find(({ kinds }) => kinds.includes(kind));

const house = "open:locations:safehouse-001";
const motel = "open:locations:safehouse-003";
const walkthrough = "https://www.powerpyx.com/gta-6-";
export const missionStarts = [
  { slug: "recalibration", point: house, guide: "recalibration-talk-to-lucia", instructions: "Retorne à casa de Jason após o contato de Lucia." },
  { slug: "home-sweet-home", point: house, guide: "home-sweet-home", instructions: "Começa automaticamente após Tourist Trap." },
  { slug: "whats-in-the-bag", point: motel, guide: "whats-in-the-bag", instructions: "Começa automaticamente após Discharge Time, no início do capítulo 2." },
  { slug: "just-moved-in", point: motel, guide: "just-moved-in", instructions: "O guia indica o Starlet Motel como ponto inicial." },
  { slug: "coffee-break", point: motel, guide: "coffee-break", instructions: "O início ocorre junto ao Starlet Motel." },
  { slug: "search-for-the-skunk-ape", point: "open:locations:bar-012", guide: "search-for-the-skunk-ape", instructions: "Leia um dos cartazes, como o do bar Skeeter’s. Ligue para Kirk e siga a indicação do jogo à noite." },
];

export function relevantPoint(point: RealPoint) {
  if (point.egg || point.missionId || point.kind === "missable") return true;
  if (point.kind === "vehicle") return point.confidence === "approximate" && point.subtype === "Standout vehicle";
  if (point.kind === "weapon") return point.confidence === "approximate" && point.subtype === "Weapon pickup" && point.sourceId !== "weapon-spawn-004";
  return filterKinds.includes(point.kind);
}

export function curatedPoints(points: RealPoint[]) {
  const byId = new Map(points.map((point) => [point.id, point]));
  const starts = missionStarts.flatMap(({ slug, point, guide, instructions }) => {
    const location = byId.get(point);
    const mission = findMission(`gtavi-${slug}`);
    if (!location || !mission) return [];
    return [{ ...location, id: `mission:${mission.id}`, name: mission.title, kind: mission.category,
      spoiler: true, missionId: mission.id, subtype: undefined, instructions, evidence: `${walkthrough}${guide}-walkthrough/` }];
  });
  const meditation = byId.get("open:locations:meditation-002");
  const result = points.filter(relevantPoint);
  if (meditation) {
    const index = result.indexOf(meditation);
    result[index] = { ...meditation, kind: "missable", instructions: "Verifique a oportunidade de meditar em casa durante o capítulo 1.",
      evidence: `${walkthrough}all-meditation-spot-locations/` };
  }
  return [...result, ...starts];
}
