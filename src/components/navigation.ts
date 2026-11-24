import {
  BookOpen, CircleAlert, ClipboardList, LayoutDashboard, Map, Target, Trophy,
} from "lucide-react";

export const navigation = [
  { href: "/", label: "Visão geral", shortLabel: "Início", icon: LayoutDashboard },
  { href: "/mapa", label: "Mapa interativo", shortLabel: "Mapa", icon: Map },
  { href: "/missoes", label: "Missões", shortLabel: "Missões", icon: ClipboardList },
  { href: "/campanha", label: "Guia da campanha", shortLabel: "Campanha", icon: BookOpen },
  { href: "/perdiveis", label: "Conteúdos perdíveis", shortLabel: "Perdíveis", icon: CircleAlert },
  { href: "/platina", label: "Guia de platina", shortLabel: "Platina", icon: Trophy },
  { href: "/progresso", label: "Conclusão 100%", shortLabel: "100%", icon: Target },
];
