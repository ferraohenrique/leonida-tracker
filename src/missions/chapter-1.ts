import type { MissionDraft } from "./types";

export const chapter1: MissionDraft[] = [
  { slug: "prologue", title: "Prologue", description: "A campanha abre com Lucia em uma conversa na prisão de Hamlet.", chapter: 1, referenceOrder: 1, characters: ["Lucia"], sources: ["pcgamer", "powerpyx", "previously"] },
  { slug: "gone-fishing", title: "Gone Fishing", description: "Jason sai de barco em um trabalho com Cal e Donnie, logo após a abertura.", chapter: 1, referenceOrder: 2, characters: ["Jason"], prerequisiteIds: ["gtavi-prologue"], sources: ["pcgamer", "gamesradar", "powerpyx"] },
  { slug: "gear-up", title: "Gear Up", description: "Uma tarefa de Jason voltada à obtenção de uma arma longa.", chapter: 1, referenceOrder: 3, characters: ["Jason"], sources: ["pcgamer", "gamesradar", "powerpyx"] },
  { slug: "shirleys-rum", title: "Get Shirley’s Rum", description: "Shirley pede a Jason que busque uma encomenda. A tarefa é opcional e pode expirar durante este capítulo.", chapter: 1, characters: ["Jason"], optional: true, sources: ["powerpyx", "previously"] },
];
