export const eggCategories = {
  supernatural: "Mistérios e fenômenos sobrenaturais",
  rockstar: "Referências a jogos da Rockstar",
  pop: "Referências à cultura pop",
  secret: "Locais secretos",
  symbols: "Mensagens e símbolos escondidos",
  cameos: "Personagens e aparições especiais",
  mysteries: "Mistérios não solucionados",
};

export const eggStatuses = {
  confirmed: "Confirmado por registros",
  reported: "Relato não confirmado",
  theory: "Teoria da comunidade",
};

export interface EasterEgg {
  id: string;
  title: string;
  description: string;
  category: keyof typeof eggCategories;
  status: keyof typeof eggStatuses;
  spoiler: "leve" | "alto";
  instructions?: string;
  location?: string;
  time?: string;
  weather?: string;
  character?: string;
  chapter?: number;
  prerequisites?: string;
  map?: { sourcePoint: string; evidence: string };
  aliases?: readonly string[];
  sources: readonly { label: string; url: string }[];
}

export const verificationDate = "25/11/2026";
const films = { label: "GamesRadar+ · referências a cinema e TV", url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-is-a-movie-and-tv-goldmine-as-players-discover-everything-from-fast-and-furious-cars-to-dexters-apartment/" };

export const easterEggs: readonly EasterEgg[] = [
  {
    id: "kelly-county-ufo",
    title: "Encontro com um OVNI em Kelly County",
    category: "supernatural", status: "confirmed", spoiler: "alto",
    description: "Um carro abandonado serve de pista para um encontro com uma luz incomum na mata.",
    location: "Estrada a noroeste do Starlet Motel, Kelly County",
    instructions: "Passe pela estrada sozinho e siga a origem da luz quando o evento aparecer.",
    time: "À noite, depois das 2h no relógio do jogo",
    prerequisites: "Estar sozinho durante a aproximação.",
    aliases: ["open:locations:random-event-016"],
    sources: [{ label: "PowerPyx · guia com registros do encontro", url: "https://www.powerpyx.com/gta-6-ufo-aliens-easter-egg-location/" }],
  },
  {
    id: "belville-definitive-edition-house",
    title: "A casa da foto de San Andreas",
    category: "rockstar", status: "confirmed", spoiler: "leve",
    description: "Uma casa de Belville reproduz a fachada de uma fotografia que aparece na edição remasterizada de San Andreas. A garagem contém um painel de anotações.",
    location: "Belville, Leonard County",
    instructions: "Procure uma casa térrea clara com duas palmeiras. Visite de dia para inspecionar a garagem.",
    time: "Durante o dia para visitar a garagem",
    map: { sourcePoint: "open:locations:hidden-package-123", evidence: "A fonte cartográfica nomeia a casa de San Andreas. O PC Gamer encontrou a fachada e a garagem específicas em Belville e publicou registros." },
    sources: [{ label: "PC Gamer · busca e registros em jogo", url: "https://www.pcgamer.com/games/grand-theft-auto/the-5-year-long-mystery-of-the-ufo-house-has-finally-been-solved-in-gta-6-but-one-npc-knows-too-much/" }],
  },
  {
    id: "trinity-dexter-apartment",
    title: "Apartamento de Dexter",
    category: "pop", status: "confirmed", spoiler: "leve",
    description: "A fachada do complexo Trinity Apartments recria o prédio associado ao protagonista da série Dexter.",
    location: "Trinity Apartments, Washington Island",
    instructions: "Observe a fachada pelo lado de fora. Os registros também mostram adereços no telhado.",
    map: { sourcePoint: "open:locations:landmark-040", evidence: "O marco e a segunda entrada do Open ficam a menos de 0,2 unidade um do outro. O clipe citado pelo GamesRadar+ identifica Trinity Apartments em Washington Island." },
    aliases: ["open:locations:easter-egg-003"],
    sources: [films],
  },
  {
    id: "brian-vespucci-car",
    title: "O carro de Brian em Velozes e Furiosos",
    category: "pop", status: "confirmed", spoiler: "leve",
    description: "Uma garagem guarda um carro verde cuja pintura remete ao Eclipse dirigido por Brian O’Conner no primeiro filme.",
    location: "Vespucci Island, Vice City",
    instructions: "Use o clipe do guia para reconhecer o acesso à garagem em Vespucci Island.",
    sources: [films],
  },
  {
    id: "decor-fake-tunnel",
    title: "Túnel pintado no Decor District",
    category: "symbols", status: "confirmed", spoiler: "leve",
    description: "Um mural cria a ilusão de que a pista continua por dentro de um túnel.",
    location: "Vice Decor District, sob um viaduto",
    instructions: "Aproxime-se a pé para ver como a pintura se confunde com a rua quando vista de longe.",
    map: { sourcePoint: "open:places:L1507", evidence: "GTADB/Open cadastram Fake Tunnel Mural no Decor District. Os registros públicos mostram a pintura sob o viaduto nessa região." },
    sources: [
      { label: "Rockstar Report · localização e clipes de jogadores", url: "https://rockstarreport.com/news/gta-6-fake-tunnel-vice-city" },
      { label: "Comunidade r/GTA6 · registro audiovisual", url: "https://www.reddit.com/r/GTA6/comments/1y3apzp/alright_this_is_hilarious/" },
    ],
  },
  {
    id: "marbelle-hotel",
    title: "Hotel Marbelle",
    category: "secret", status: "confirmed", spoiler: "alto",
    description: "Uma entrada dos fundos dá acesso a um hotel com fenômenos estranhos. O ambiente e a névoa lembram Silent Hill.",
    location: "Sul de Crosstown, Vice City",
    instructions: "Entre pelos fundos e explore as escadas que levam ao último piso.",
    map: { sourcePoint: "open:locations:easter-egg-010", evidence: "O registro do Open nomeia o hotel. O guia da MeriStation identifica a fachada e localiza o acesso ao sul de Crosstown com registros em jogo." },
    sources: [{ label: "MeriStation · guia com registros do hotel", url: "https://as.com/meristation/guia_pagina/el-hotel-encantado-de-gta-6-que-te-permite-entrar-a-silent-hill-ubicacion-y-codigo-de-la-caja-fuerte-f202611-n/" }],
  },
  {
    id: "no-flushers-poster",
    title: "Cartaz com QR dos No Flushers",
    category: "symbols", status: "confirmed", spoiler: "alto",
    description: "Um cartaz com QR em um banheiro público é uma pista para a história de The Final Flush.",
    location: "Banheiro público em Corsair Key, entre outros locais",
    instructions: "Abra o WAiNK no celular do jogo e escaneie o código do cartaz.",
    prerequisites: "Ter acesso ao aplicativo WAiNK.",
    map: { sourcePoint: "open:locations:hidden-package-022", evidence: "O Open identifica o QR dos No Flushers; a posição coincide com Corsair Key, onde a Windows Central mostrou o cartaz e o mapa do jogo." },
    sources: [
      { label: "Windows Central · guia com registros em Corsair Key", url: "https://www.windowscentral.com/gaming/how-to-start-and-complete-the-final-flush-hidden-side-mission-in-gta-6-and-get-a-permanent-stamina-increase" },
      { label: "Dexerto · guia do cartaz e do WAiNK", url: "https://www.dexerto.com/wikis/gta-6/easter-eggs/dont-flush-qr-code-easter-egg/" },
    ],
  },
  {
    id: "tower-painted-egg",
    title: "Ovo pintado no topo da torre",
    category: "secret", status: "confirmed", spoiler: "leve",
    description: "Um ninho no topo de uma torre guarda um ovo pintado que pode ser apanhado.",
    location: "Torre de transmissão em Vice-Dale County",
    instructions: "Use a torre mostrada nos clipes como referência e suba até a plataforma do ninho.",
    aliases: ["open:locations:hidden-package-076"],
    sources: [
      { label: "IGN · vídeo da descoberta", url: "https://www.youtube.com/watch?v=GUb1JF1IlII" },
      { label: "GTA6Daily · vídeo com a torre e o mapa", url: "https://www.youtube.com/watch?v=IxCikm2IJwE" },
    ],
  },
  {
    id: "cool-dog",
    title: "Cool Dog no jet ski",
    category: "cameos", status: "confirmed", spoiler: "leve",
    description: "Um cachorro de óculos e colete aparece pilotando um jet ski e oferece carona.",
    location: "Encontro móvel em águas abertas",
    instructions: "Nade para longe da margem, conforme o guia, e espere o encontro. Embarque quando ele se aproximar.",
    sources: [
      { label: "GamesRadar+ · guia do encontro", url: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-jet-ski-dog/" },
      { label: "Windows Central · clipes do encontro", url: "https://www.windowscentral.com/gaming/gta-6-players-are-ignoring-crime-to-jet-ski-with-dogs-and-redecorate-their-bedrooms-the-funniest-clips-so-far" },
    ],
  },
  {
    id: "little-sam",
    title: "Little Sam e a possível ligação com Sam Houser",
    category: "cameos", status: "reported", spoiler: "leve",
    description: "Jogadores apontaram a semelhança de um personagem conhecido como Little Sam com o cofundador da Rockstar. A identificação como participação de Houser permanece em aberto.",
    sources: [{ label: "GamesRadar+ · relato e reações da comunidade", url: "https://www.gamesradar.com/games/grand-theft-auto/it-sure-looks-like-rockstar-co-founder-sam-houser-is-hiding-in-gta-6-as-fans-find-little-sam-easter-egg-that-calls-back-to-gta-3/" }],
  },
  {
    id: "giant-crab-research-outpost",
    title: "Caranguejo no posto de pesquisa",
    category: "pop", status: "confirmed", spoiler: "alto",
    description: "Um caranguejo gigante aparece num posto de pesquisa abandonado. A cena lembra a apresentação de Genji 2 na E3 de 2006.",
    location: "Posto de pesquisa na região pantanosa ao norte de Key Lento",
    instructions: "Compare as imagens do posto no guia e examine o laboratório. O gatilho exato ainda não foi estabelecido.",
    aliases: ["open:locations:hidden-package-018"],
    sources: [{ label: "Previously · guia ilustrado com registro de WoW Quests", url: "https://www.watchpreviously.com/news/gta-vi-easter-eggs-guide/" }],
  },
  {
    id: "leonidafication-statue-theory",
    title: "Teoria dos símbolos de Leonidafication",
    category: "mysteries", status: "theory", spoiler: "alto",
    description: "Um tópico da comunidade reúne símbolos e uma inscrição e sugere que sejam pistas de um enigma maior. A conexão e a existência de uma solução seguem sem confirmação.",
    sources: [{ label: "Comunidade r/GTA6 · publicação original da hipótese", url: "https://www.reddit.com/r/GTA6/comments/1y02wt7/i_may_have_found_gta_6s_version_of_mount_chiliad/" }],
  },
];

const byId = new Map(easterEggs.map((egg) => [egg.id, egg]));
export const findEgg = (id: string) => byId.get(id);
export const canMarkEgg = (egg: EasterEgg) => egg.status === "confirmed";
export const isMarkableEggId = (id: string) => byId.get(id)?.status === "confirmed";
export const canShowEgg = (id: string, showSpoilers: boolean, revealed: ReadonlySet<string>) => showSpoilers || revealed.has(id);
export const eggPointId = (id: string) => `easter:${id}`;
export const eggMapHref = (id: string) => `/mapa?ponto=${encodeURIComponent(eggPointId(id))}`;

export function matchesEggFilters(egg: EasterEgg, category: string, status: string) {
  return (category === "all" || egg.category === category) && (status === "all" || egg.status === status);
}


export function eggProgressLabel(count: number) {
  return count === 1 ? "1 descoberta registrada" : `${count} descobertas registradas`;
}
