export const completionGroups = {
  story: "História e tarefas",
  exploration: "Exploração e atividades",
  discovery: "Descobertas",
};

export const completionSource = "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/";

type Group = keyof typeof completionGroups;
interface RequirementBase {
  id: string;
  title: string;
  group: Group;
  guidance: string;
  source: string;
}
type CountKind = "quantity" | "money" | "distinct";
export type NumericRequirement = RequirementBase & {
  kind: CountKind;
  target: number;
  available?: number;
  step?: number;
  itemIds?: readonly string[];
};
export type Requirement = NumericRequirement | (RequirementBase & (
  | { kind: "boolean"; target: 1 }
  | { kind: "related"; target: 1; missionId: string }
));

function count(
  id: string, group: Group, title: string, kind: CountKind, target: number, guidance: string, available?: number, source = completionSource,
): NumericRequirement {
  return { id, group, title, kind, target, guidance, available, source, step: kind === "money" ? 1000 : 1 };
}

export const requirements: readonly Requirement[] = [
  { id: "story-complete", group: "story", title: "História principal", kind: "related", target: 1, missionId: "gtavi-the-end-of-the-road", guidance: "Compartilha a marcação da missão final com o guia da campanha.", source: completionSource },
  count("optional-tasks", "story", "Tarefas opcionais", "quantity", 100, "Use o total registrado no checklist do jogo."),
  count("gang-operations", "story", "Operações de gangues", "distinct", 39, "Conte operações distintas que já constam como concluídas.", 39),
  count("bank-jobs", "story", "Serviços em bancos", "distinct", 22, "Conte somente os serviços concluídos por inteiro.", 22),
  count("payday-jobs", "story", "Serviços em financeiras", "distinct", 7, "Conte cada estabelecimento concluído por inteiro.", 7),
  count("smash-and-grabs", "story", "Smash ’N’ Grabs", "distinct", 34, "Use a contagem de serviços totalmente concluídos.", 35),
  count("stick-ups", "story", "Assaltos rápidos", "distinct", 50, "Confira no jogo quais assaltos já entram na sua contagem.", 91),
  count("narcotics-fenced", "story", "Venda de narcóticos", "money", 100000, "Registre o valor acumulado que consta no jogo."),
  count("jewelry-fenced", "story", "Venda de joias", "money", 100000, "Registre o valor acumulado das vendas de joias."),
  count("marked-bills-fenced", "story", "Troca de notas marcadas", "money", 250000, "Use o valor acumulado registrado pelo jogo para esta categoria."),
  count("vaults", "story", "Cofres", "distinct", 8, "Conte os cofres distintos já registrados no checklist.", 8),
  count("vehicles-fenced", "story", "Venda de veículos", "money", 200000, "Registre o valor acumulado na categoria de veículos."),
  count("kenton-sets", "exploration", "Conjuntos de Kenton", "distinct", 5, "Conte conjuntos completos, uma vez por conjunto.", 7),
  count("card-sets", "exploration", "Conjuntos de cartas", "distinct", 15, "Conte conjuntos completos em vez de cartas individuais.", 18),
  count("waink-locations", "exploration", "Locais no WAiNK", "distinct", 100, "Conte locais diferentes já escaneados."),
  count("underwater", "exploration", "Descobertas subaquáticas", "distinct", 33, "Conte descobertas distintas que o jogo já registrou.", 33),
  count("reading", "exploration", "Revistas, livros e quadrinhos", "distinct", 30, "Use o total combinado registrado no jogo, sem repetir itens.", 34),
  count("meditation", "exploration", "Pontos de meditação", "distinct", 15, "Use os pontos distintos no checklist de 100%. O guia de perdíveis detalha a meditação introdutória.", 18),
  count("flamingos", "exploration", "Flamingos", "distinct", 100, "Conte os flamingos destruídos que já constam no jogo.", 125),
  count("playlists", "exploration", "Playlists únicas", "distinct", 2, "Conte as playlists secretas concluídas, uma vez por playlist.", 2),
  count("styles", "exploration", "Estilos descobertos", "distinct", 70, "Use o total de estilos diferentes que o jogo registrou.", 79),
  count("races", "exploration", "Corridas únicas vencidas", "distinct", 30, "Repetir uma vitória na mesma corrida não aumenta a diversidade.", 40),
  count("race-gold", "exploration", "Ouro em desafios de corrida", "distinct", 10, "Conte desafios diferentes nos quais já obteve ouro.", 13),
  count("range-gold", "exploration", "Ouro em estandes de tiro", "distinct", 42, "Registre as medalhas de ouro de provas distintas.", 42),
  count("video-games", "exploration", "Videogames jogados", "distinct", 4, "Conte cada jogo de arcade diferente que já iniciou.", 4),
  count("pool", "exploration", "Oponentes de sinuca", "distinct", 5, "Conte oponentes diferentes que já foram derrotados.", 7),
  count("mini-golf", "exploration", "Locais de minigolfe", "distinct", 2, "Conte os locais distintos onde já jogou.", 3),
  count("hoops", "exploration", "Cestas de basquete", "distinct", 90, "Use a contagem das cestas registradas no jogo.", 100),
  count("drone", "exploration", "Contrarrelógios de drone", "distinct", 42, "Registre as provas diferentes concluídas.", 42),
  count("stunts", "exploration", "Acrobacias", "distinct", 300, "Use a contagem combinada de saltos, passagens sob pontes, voos de faca e saltos BASE.", 397),
  count("challenges", "exploration", "Desafios", "distinct", 70, "Some os desafios distintos reconhecidos pelo jogo.", 80, "https://www.powerpyx.com/gta-6-all-challenges-guide"),
  count("bret", "exploration", "Cartelas de alvos de Bret", "distinct", 15, "Conte as cartelas de caça completadas na sequência de Bret.", 15),
  count("base-vehicles", "discovery", "Veículos-base escaneados", "distinct", 200, "Use a contagem de modelos-base. Variantes especiais e o total geral do aplicativo podem usar outro recorte.", 277),
  count("weapons", "discovery", "Armas padrão encontradas", "distinct", 50, "Use as armas padrão distintas que o jogo reconhece.", 66),
  count("animals", "discovery", "Animais estudados", "distinct", 100, "Conte espécies ou variantes que aparecem separadamente no registro do jogo.", 255),
];
