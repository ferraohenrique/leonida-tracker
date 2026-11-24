export const categoryLabels = {
  "main-mission": "Missões principais",
  "side-mission": "Missões secundárias",
  activity: "Atividades",
  collectible: "Colecionáveis",
  trophy: "Troféus",
};

export type Category = keyof typeof categoryLabels;
export type Indicator = "campaign" | "platinum" | "completion" | "collectibles";

export interface CatalogEntry {
  id: string;
  title: string;
  description: string;
  category: Category;
  indicators: readonly Indicator[];
  spoiler?: boolean;
}

// Catálogo fictício para testar a interface. Os itens e vínculos são demonstrativos.
export const catalog: readonly CatalogEntry[] = [
  {
    id: "demo-missao-chegada",
    title: "Chegada à cidade",
    description: "Exemplo de uma tarefa que abre a campanha demonstrativa.",
    category: "main-mission",
    indicators: ["campaign", "completion"],
  },
  {
    id: "demo-missao-final",
    title: "A guia revela o esconderijo",
    description: "No desfecho fictício, a guia mostra onde guardou o diário.",
    category: "main-mission",
    indicators: ["campaign", "completion"],
    spoiler: true,
  },
  {
    id: "demo-missao-secundaria-ajuda",
    title: "Um favor na oficina",
    description: "Exemplo de uma missão opcional fora da campanha principal.",
    category: "side-mission",
    indicators: ["completion"],
  },
  {
    id: "demo-atividade-passeio",
    title: "Passeio pelo bairro",
    description: "Exemplo de uma atividade que contribui para a conclusão demonstrativa.",
    category: "activity",
    indicators: ["completion"],
  },
  {
    id: "demo-colecionavel-cartao",
    title: "Cartão ilustrado",
    description: "Exemplo de um colecionável que também contribui para a conclusão.",
    category: "collectible",
    indicators: ["collectibles", "completion"],
  },
  {
    id: "demo-colecionavel-selo",
    title: "Selo comemorativo",
    description: "Exemplo de um item que contribui apenas para o progresso de colecionáveis.",
    category: "collectible",
    indicators: ["collectibles"],
  },
  {
    id: "demo-trofeu-inicio",
    title: "Primeiro passo",
    description: "Exemplo de um troféu usado no cálculo demonstrativo da platina.",
    category: "trophy",
    indicators: ["platinum"],
  },
  {
    id: "demo-trofeu-diario",
    title: "O diário da guia",
    description: "Troféu fictício recebido ao encontrar o diário escondido.",
    category: "trophy",
    indicators: ["platinum"],
    spoiler: true,
  },
];

const entriesById = new Map(catalog.map((entry) => [entry.id, entry]));

export function findEntry(id: string) {
  return entriesById.get(id);
}

export function displayEntry(entry: CatalogEntry, showSpoilers: boolean) {
  if (entry.spoiler && !showSpoilers) {
    return { title: "Entrada com spoiler oculto", description: "Descrição oculta pela preferência de spoilers." };
  }

  return { title: entry.title, description: entry.description };
}
