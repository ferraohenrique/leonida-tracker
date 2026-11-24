interface GuideNoteContent {
  id: string;
  title: string;
  description: string;
  spoiler?: boolean;
}

export type GuideNote = GuideNoteContent & (
  | { kind: "demo" }
  | { kind: "verified"; source: { label: string; url: string } }
);

// Os IDs das notas organizam a exibição. As marcações usam os IDs de catalog.ts.
const arrival: GuideNote = {
  id: "guia-demo-chegada",
  kind: "demo",
  title: "Chegada à cidade",
  description: "Neste exemplo, a missão apresenta a personagem e dá início à história fictícia.",
};

const hideout: GuideNote = {
  id: "guia-demo-esconderijo",
  kind: "demo",
  title: "A guia revela o esconderijo",
  description: "No desfecho fictício, a guia mostra onde guardou o diário.",
  spoiler: true,
};

export const mainMissions = [arrival, hideout];

export const campaign = [
  { id: "guia-demo-abertura", title: "Etapa de exemplo: abertura", notes: [arrival] },
  { id: "guia-demo-desfecho", title: "Etapa de exemplo: desfecho", notes: [hideout] },
];

export const sideMissions: GuideNote[] = [
  {
    id: "guia-demo-oficina",
    kind: "demo",
    title: "Um favor na oficina",
    description: "Exemplo de uma missão opcional que pode ser concluída durante a abertura fictícia.",
  },
];

export const missables: GuideNote[] = [
  {
    id: "guia-demo-despedida",
    kind: "demo",
    title: "Despedida na oficina",
    description: "Neste cenário fictício, a conversa fica disponível até o início do desfecho. Perdê-la não afeta os indicadores demonstrativos de platina ou de 100%.",
    spoiler: true,
  },
];

export const trophies: GuideNote[] = [
  {
    id: "guia-demo-trofeu-inicio",
    kind: "demo",
    title: "Primeiro passo",
    description: "Exemplo de troféu que pode ser marcado após concluir a abertura da campanha fictícia.",
  },
  {
    id: "guia-demo-trofeu-diario",
    kind: "demo",
    title: "O diário da guia",
    description: "Neste exemplo, encontrar o diário escondido é a condição do troféu.",
    spoiler: true,
  },
];

export const completion: GuideNote[] = [
  {
    id: "guia-demo-conclusao",
    kind: "demo",
    title: "Requisitos demonstrativos",
    description: "Neste catálogo de teste, o indicador de 100% combina missões, uma atividade e um colecionável. A platina tem seu próprio indicador.",
  },
];
