import type { MissionDraft } from "./types";

export const laterChapters: MissionDraft[] = [
  { slug: "welcome-to-vice-city", title: "Welcome to Vice City", description: "A chegada a Vice City leva a dupla ao encontro de Dre’Quan.", chapter: 3, referenceOrder: 1, characters: ["Jason", "Lucia"], sources: ["pcgamer", "powerpyx", "previously"] },
  { slug: "dealers-choice", title: "Dealer’s Choice", description: "Jason assume um trabalho para Dre’Quan no início do capítulo.", chapter: 3, characters: ["Jason"], sources: ["pcgamer", "gamesradar", "powerpyx"] },
  { slug: "ocean-beach", title: "Ocean Beach", description: "A dupla deixa o apartamento anterior e segue para um hotel em Vice Beach.", chapter: 4, referenceOrder: 1, sources: ["gamesradar", "powerpyx", "previously"] },
  { slug: "another-life", title: "Another Life", description: "A história retorna ao passado de Lucia em uma sequência doméstica.", chapter: 4, referenceOrder: 2, characters: ["Lucia"], prerequisiteIds: ["gtavi-ocean-beach"], sources: ["pcgamer", "gamesradar", "powerpyx"] },
  { slug: "bird-in-the-hand", title: "Bird in the Hand", description: "Jason e Lucia iniciam o capítulo em um trabalho que envolve um helicóptero.", chapter: 5, referenceOrder: 1, characters: ["Jason", "Lucia"], sources: ["gamesradar", "powerpyx", "previously"] },
  { slug: "taking-liberties", title: "Taking Liberties", description: "Uma missão do trecho inicial do último capítulo, após Bird in the Hand.", chapter: 5, referenceOrder: 2, prerequisiteIds: ["gtavi-bird-in-the-hand"], sources: ["pcgamer", "powerpyx", "previously"] },
];
