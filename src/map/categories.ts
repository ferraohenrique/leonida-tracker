import { Activity, Binoculars, ClipboardList, CarFront, Crosshair, Egg, Flag, Gem, ListTodo, Milestone, PawPrint, Target, TriangleAlert, Zap } from "lucide-react";

export const groups = {
  missions: { label: "Missões", color: "#EC4899", icon: Flag, kinds: ["main-mission", "optional-mission", "side-mission", "mission-task"] },
  vehicles: { label: "Veículos especiais", color: "#38BDF8", icon: CarFront, kinds: ["vehicle"] },
  weapons: { label: "Armas e equipamentos", color: "#EF4444", icon: Crosshair, kinds: ["weapon"] },
  collections: { label: "Colecionáveis", color: "#2DD4BF", icon: Gem, kinds: ["card", "package", "bottle", "meteorite", "treasure", "magazine", "streetart", "mural", "flamingo", "waink", "meditation"] },
  stunts: { label: "Acrobacias", color: "#FB923C", icon: Zap, kinds: ["stunt", "bridge", "knife", "basejump"] },
  activities: { label: "Atividades e desafios", color: "#FACC15", icon: Activity, kinds: ["race", "arcade", "fishing", "safe"] },
  animals: { label: "Animais", color: "#4ADE80", icon: PawPrint, kinds: ["hunting"] },
  secrets: { label: "Easter Eggs e segredos", color: "#E879F9", icon: Egg, kinds: ["easter-egg"] },
  missables: { label: "Perdíveis", color: "#F97316", icon: TriangleAlert, kinds: ["missable"] },
  completion: { label: "Troféus e requisitos de 100%", color: "#FACC15", icon: Target, kinds: ["smash", "hoop", "drone"] },
};

export const filterKinds = Object.values(groups).flatMap(({ kinds }) => kinds);
export type GroupKey = keyof typeof groups;
const groupFor = (kind: string) => Object.values(groups).find(({ kinds }) => kinds.includes(kind));
const secondary = { label: "Missões secundárias", color: "#A78BFA", icon: Milestone };
const fallback = { label: "Ponto", color: "#CBD5E1", icon: Binoculars };

export function categoryStyle(kind: string) {
  if (kind === "side-mission") return secondary;
  if (kind === "optional-mission") return { label: "Missões opcionais", color: "#A78BFA", icon: ClipboardList };
  if (kind === "mission-task") return { label: "Tarefas adicionais", color: "#FACC15", icon: ListTodo };
  return groupFor(kind) ?? fallback;
}

export function kindsForSelection(group: GroupKey | null, kind?: string) {
  if (!group) return [];
  return kind && groups[group].kinds.includes(kind) ? [kind] : groups[group].kinds;
}
