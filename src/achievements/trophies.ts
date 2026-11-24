import { ps5TrophySources } from "./ps5-sources";

export const grades = { platinum: "Platina", gold: "Ouro", silver: "Prata", bronze: "Bronze" };
export const trophyCategories = {
  story: "Campanha", completion: "Conclusão", activities: "Atividades", secondary: "Missões secundárias",
  exploration: "Exploração", action: "Desafios de ação", economy: "Economia",
};

export type TrophyGrade = keyof typeof grades;
export type TrophyCategory = keyof typeof trophyCategories;
export type TrophyRisk = "none" | "possible" | "unconfirmed";
export const trophyRisks: Record<TrophyRisk, string> = {
  none: "Recuperável ou ligado à história",
  possible: "Possivelmente perdível",
  unconfirmed: "Risco não confirmado",
};

export interface Trophy {
  id: string;
  title: string;
  titlePtBr?: string;
  grade: TrophyGrade;
  category: TrophyCategory;
  requirement: string;
  method: string;
  hidden: boolean;
  spoiler: boolean;
  risk: TrophyRisk;
  missionIds: readonly string[];
  requirementIds: readonly string[];
  verifiedOn: string;
  verification: "cross-checked";
  source: string;
  methodSource: string;
}

export const trophyGuide = "https://www.powerpyx.com/gta-6-grand-the-auto-vi-trophy-guide-roadmap";
export const ps5List = "https://www.exophase.com/game/grand-theft-auto-vi-psn/trophies/";

type TrophyDetails = { missions?: string[]; requirements?: string[]; risk?: TrophyRisk };
type Row = [id: string, title: string, grade: TrophyGrade, category: TrophyCategory, hidden: boolean, requirement: string, method: string, details?: TrophyDetails];

const rows: Row[] = [
  ["vice-got-a-price", "Vice Got a Price!", "platinum", "completion", false, "Conquiste os outros 54 troféus do jogo-base.", "Confirme a platina somente depois que ela aparecer na lista do PS5.", { risk: "none" }],
  ["just-like-paradise", "Just Like Paradise", "bronze", "story", true, "Conclua Gone Fishing.", "Avance pela missão de abertura do Capítulo 1.", { missions: ["gone-fishing"] }],
  ["paradise-lost", "Paradise Lost", "bronze", "story", true, "Conclua o Capítulo 1.", "Prossiga até a abertura do capítulo seguinte, onde o guia registra o desbloqueio.", { missions: ["discharge-time", "whats-in-the-bag"] }],
  ["tits-ass-drug-money", "T**s Ass Drug Money", "bronze", "story", true, "Conclua o Capítulo 2.", "Continue até a chegada a Vice City.", { missions: ["checking-out", "welcome-to-vice-city"] }],
  ["vice-city-baby", "Vice City, Baby!", "bronze", "story", true, "Conclua o Capítulo 3.", "Prossiga pelas missões iniciais do Capítulo 4 para que o jogo registre a transição.", { missions: ["the-cartel-heist", "ocean-beach", "another-life"] }],
  ["top-of-the-world-ma", "Top Of The World, Ma", "bronze", "story", true, "Conclua o Capítulo 4.", "Termine a sequência de encerramento do capítulo.", { missions: ["starting-from-zero"] }],
  ["you-gotta-know", "You Gotta Know When to Get Off", "gold", "story", true, "Conclua a missão final.", "Termine o último capítulo. Confira o desbloqueio no PS5 antes de marcar.", { missions: ["the-end-of-the-road"] }],
  ["trust", "Trust", "bronze", "story", true, "Conclua Breakfast Run.", "Avance até completar o encontro da dupla no Capítulo 2.", { missions: ["breakfast-run"] }],
  ["break-the-bank", "Break the Bank", "bronze", "story", true, "Conclua The Cartel Heist.", "Termine a operação que encerra o arco do banco.", { missions: ["the-cartel-heist"] }],
  ["family-matters", "Family Matters", "bronze", "story", true, "Conclua Child’s Play.", "Avance na campanha até concluir a missão que envolve Rafa.", { missions: ["childs-play"] }],
  ["dwnfall", "DWNFALL", "bronze", "story", true, "Conclua Headliners.", "Termine a missão da apresentação em VYB.", { missions: ["headliners"] }],
  ["hi-jacked", "Hi-Jacked", "bronze", "story", true, "Conclua VCIA Takedown.", "Termine a operação do aeroporto na campanha.", { missions: ["vcia-takedown"] }],
  ["snow-storm", "Snow Storm", "bronze", "story", true, "Conclua Operation Savage Glory.", "Avance no Capítulo 5 até concluir a operação.", { missions: ["operation-savage-glory"] }],
  ["a-long-road", "A Long Road", "gold", "completion", false, "Atinja 100% no jogo.", "Após a história, use o checklist do próprio jogo para localizar os requisitos restantes.", { risk: "none", requirements: ["story-complete"] }],
  ["cunning-stunts", "Cunning Stunts", "silver", "activities", false, "Conclua 250 acrobacias.", "Combine acrobacias de tipos diferentes e confira a contagem de marcos distintos.", { requirements: ["stunts"] }],
  ["master-of-none", "Master of None", "bronze", "activities", false, "Experimente cada tipo de atividade.", "Consulte as categorias na tela de atividades e experimente as que faltam."],
  ["the-shootist", "The Shootist", "silver", "activities", false, "Obtenha ouro em todos os desafios de estande de tiro.", "Confira a lista dos estandes e repita as provas que ainda não têm ouro.", { requirements: ["range-gold"] }],
  ["top-fun", "Top Fun", "bronze", "activities", false, "Vença uma corrida de drone em cada local.", "Distribua as vitórias entre os locais Top Fun. Para os 100%, use a meta separada de provas.", { requirements: ["drone"] }],
  ["earn-cash-not-kudos", "Earn Cash, Not Kudos", "bronze", "activities", false, "Vença 20 corridas distintas.", "Alterne entre provas diferentes e acompanhe as vitórias únicas.", { requirements: ["races"] }],
  ["baited-my-tackle", "Baited My Tackle", "bronze", "secondary", false, "Supere Cal no desafio de pesca.", "Após receber a mensagem de Cal, participe do desafio marcado no jogo.", { missions: ["catch-a-bigger-fish"] }],
  ["stick-fiddler", "Stick Fiddler", "bronze", "activities", false, "Termine um jogo de arcade.", "Escolha um dos arcades e jogue até a condição de conclusão.", { requirements: ["video-games"] }],
  ["road-to-rehabilitation", "Road to Rehabilitation", "bronze", "secondary", true, "Conclua a última missão de Andy.", "Com Lucia, avance a sequência da Cellerica até o último trabalho.", { missions: ["puff-puff-pass"] }],
  ["this-was-no-boat-accident", "This Was No Boat Accident", "bronze", "secondary", true, "Conclua a última missão de Kenton.", "Acompanhe os trabalhos de mergulho que se abrem após Island Dreams.", { missions: ["island-dreams"] }],
  ["the-lone-rider", "The Lone Rider", "bronze", "secondary", true, "Conclua a última missão de Billy.", "Comece pelo contato do Mud Club e siga os convites até o trabalho final.", { missions: ["hometown-heroes"] }],
  ["strangers-and-freaks", "Strangers & Freaks", "silver", "secondary", false, "Conclua oito sequências elegíveis de desconhecidos.", "Acompanhe a contagem do troféu no PS5 após encerrar cada sequência. Algumas histórias opcionais ficam fora da meta."],
  ["supply-and-demand", "Supply & Demand", "bronze", "secondary", true, "Conclua a última missão de Randy.", "Siga a lista de pedidos de Randy após o primeiro serviço com o Zorrusso.", { missions: ["randys-wish-list"] }],
  ["spin-on-this", "Spin On This!", "bronze", "secondary", true, "Conclua a última missão de Tyrone.", "Continue os trabalhos de Tyrone como Jason até encerrar a sequência.", { missions: ["spin-on-this"] }],
  ["positive-mental-attitude", "Positive Mental Attitude", "bronze", "activities", false, "Medite em todos os pontos exigidos pelo troféu.", "Use os pontos do mundo aberto. Para evitar a divergência sobre a introdução, faça a meditação em casa quando a oportunidade surgir no Capítulo 1.", { requirements: ["meditation"], risk: "possible" }],
  ["fair-game", "Fair Game", "bronze", "secondary", true, "Cace um animal único para Bret.", "Com Jason, avance a sequência de Bret e complete um alvo único.", { missions: ["veteran-hunted", "brets-hunting-decks"], requirements: ["bret"] }],
  ["dont-touch-my-deck", "Don't Touch My Deck", "silver", "exploration", false, "Complete três conjuntos de cartas.", "Acompanhe conjuntos fechados nas coleções. Cartas avulsas só contam depois que completam um conjunto.", { requirements: ["card-sets"] }],
  ["you-wainker", "You WAiNKer!", "silver", "exploration", false, "Escaneie 100 locais no WAiNK.", "Registre locais distintos no aplicativo do jogo.", { requirements: ["waink-locations"] }],
  ["one-last-thing", "One Last Thing", "bronze", "activities", false, "Complete 50 desafios.", "Escolha qualquer combinação de 50 desafios reconhecidos no painel do jogo.", { requirements: ["challenges"] }],
  ["hot-together", "Hot Together", "bronze", "action", false, "Escape de quatro estrelas de procurado com seu parceiro.", "Tente após liberar a atividade em dupla e mantenha os dois personagens juntos até escapar.", { missions: ["coffee-break"] }],
  ["retail-therapy", "Retail Therapy", "bronze", "action", false, "Conclua três assaltos a lojas em sequência com o parceiro sem perder o nível de procurado.", "Faça a sequência em uma única perseguição dentro do jogo.", { missions: ["coffee-break"] }],
  ["whip-it-good", "Whip It Good", "bronze", "exploration", false, "Descubra 100 veículos.", "Consulte o registro do WAiNK e descubra modelos diferentes. A meta de 200 veículos-base dos 100% é separada.", { requirements: ["base-vehicles"] }],
  ["gunslinger", "Gunslinger", "bronze", "action", false, "Derrube cinco inimigos em uma única ativação de Combat Focus.", "Na campanha, procure uma situação com alvos suficientes antes de usar o Focus."],
  ["catch-me-if-you-can", "Catch Me If You Can", "bronze", "action", true, "Faça uma decolagem não programada no VCIA.", "O guia associa o troféu à decolagem com um avião comercial do aeroporto."],
  ["challenging-tank", "Challenging Tank", "bronze", "action", true, "Tome controle de um tanque Rhino.", "Procure um Rhino no contexto militar do jogo e confirme o desbloqueio após obtê-lo."],
  ["sneakthief", "Sneakthief", "bronze", "action", false, "Conclua um assalto a uma joalheria sem detecção.", "A sequência de Yasmani apresenta as ferramentas que ajudam a cumprir a condição de furtividade.", { missions: ["yasmanis-jewelry-jobs"] }],
  ["maximum-withdrawal", "Maximum Withdrawal", "silver", "action", false, "Conclua cinco assaltos a cofres bancários e escape.", "Desbloqueie os serviços de cofre pela sequência de Yasmani e acompanhe os cinco registros.", { requirements: ["vaults"] }],
  ["a-classic-blitz-play", "A Classic Blitz Play", "bronze", "action", false, "Conclua um roubo de carro-forte e escape.", "A oportunidade aparece na sequência de Yasmani ligada aos cofres."],
  ["the-goodtime-state", "The Goodtime State", "bronze", "exploration", false, "Explore todo o mapa de Leonida.", "Confira as áreas ainda cobertas pela neblina no mapa do jogo."],
  ["pest-control", "Pest Control", "bronze", "activities", false, "Conclua uma operação ilegal de cada gangue.", "Varie as gangues das operações. Repetir a mesma organização não substitui as demais.", { requirements: ["gang-operations"] }],
  ["in-the-beginning", "In The Beginning…", "bronze", "exploration", true, "Tome um coquetel com vista em Ocean Beach.", "O guia registra o Apple Martini consumido no bar da cobertura."],
  ["capital-offense", "Capital Offense", "bronze", "action", true, "Saia de uma concessionária atravessando a vitrine com o veículo indicado.", "Confira o veículo e a loja específicos no guia antes de tentar."],
  ["lets-go-bowling", "Let’s Go Bowling", "bronze", "action", true, "Obtenha os três itens-chave do boliche e escape.", "Caso falte um item, o guia do PowerPyx registra a possibilidade de retornar quando a operação reaparecer.", { missions: ["hit-kingpin-bowling"], risk: "none" }],
  ["personal-best", "Personal Best", "bronze", "activities", true, "Alcance força máxima com os dois protagonistas ao mesmo tempo.", "Confira os atributos de Jason e Lucia e desenvolva a força de ambos antes de confirmar."],
  ["actions-speak-louder", "Actions Speak Louder", "bronze", "activities", true, "Registre 500 ações que afetam o perfil criminal.", "Acompanhe o contador do troféu no console ao alternar entre atividades do jogo."],
  ["bad-luck-i-guess", "Bad Luck, I Guess", "bronze", "action", true, "Retorne à financeira vista no prólogo e complete o assalto.", "Depois que o local estiver acessível em exploração livre, volte ao estabelecimento correto.", { missions: ["prologue"] }],
  ["the-truth-is-out-there", "The Truth Is Out There", "bronze", "exploration", true, "Conclua o encontro com o OVNI.", "Consulte o local e a janela do encontro antes de sair para procurá-lo no jogo."],
  ["ten-pin", "Ten Pin", "bronze", "action", true, "Acerte dez alvos com ataques corpo a corpo de moto em 60 segundos.", "O guia registra a contagem em um único intervalo de 60 segundos dentro do jogo."],
  ["dime-on-the-dollar", "Dime on the Dollar", "bronze", "economy", false, "Troque US$ 250 mil em notas marcadas com seus contatos.", "Acompanhe a soma acumulada registrada na categoria de notas marcadas.", { requirements: ["marked-bills-fenced"], missions: ["credit-check"] }],
  ["treat-yo-self", "Treat Yo Self", "bronze", "economy", false, "Gaste US$ 100 mil em lojas.", "Some compras reconhecidas pelo jogo até o total do troféu."],
  ["little-boxes", "Little Boxes", "bronze", "economy", false, "Compre todas as garagens exigidas pelo troféu.", "O guia indica oito garagens compráveis. As recebidas na história têm outra origem."],
  ["on-the-spot", "On the Spot", "bronze", "economy", false, "Registre dez veículos no Scooter Bros.", "Libere o registro com Moses e adquira vagas suficientes antes de registrar os veículos.", { missions: ["moses"] }],
];

export const trophies: readonly Trophy[] = rows.map(([id, title, grade, category, hidden, requirement, method, details]) => ({
  id: `ps5-${id}`, title, grade, category, hidden, spoiler: hidden, requirement, method,
  risk: details?.risk ?? (category === "story" ? "none" : "unconfirmed"),
  missionIds: (details?.missions ?? []).map((mission) => `gtavi-${mission}`),
  requirementIds: details?.requirements ?? [],
  verifiedOn: "2026-11-24", verification: "cross-checked",
  source: ps5TrophySources[title],
  methodSource: `${trophyGuide}#:~:text=${encodeURIComponent(title)}`,
}));
