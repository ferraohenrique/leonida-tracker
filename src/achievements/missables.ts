export const lossLabels = {
  permanent: "Permanentemente perdível",
  temporary: "Temporariamente indisponível",
  timed: "Atividade com limite de tempo",
  possible: "Possivelmente perdível",
  recoverable: "Não perdível",
};
type Loss = keyof typeof lossLabels;

export interface Missable {
  id: string;
  chapter: number;
  title: string;
  loss: Loss;
  warning: string;
  opens: string;
  closes: string;
  recovery: string;
  campaign: string;
  platinum: string;
  completion: string;
  missionIds: readonly string[];
  sources: readonly { label: string; url: string }[];
}

const previously = { label: "Previously", url: "https://www.watchpreviously.com/news/gta-6-walkthrough/" };
const powerMissions = { label: "PowerPyx · missões", url: "https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/" };
const baseTrophies = { label: "GTABase · guia de troféus", url: "https://www.gtabase.com/gta-6/achievements" };
const baseMissions = { label: "GTABase · missões", url: "https://www.gtabase.com/gta-6/missions/" };
const meditation = { label: "PowerPyx · pontos de meditação", url: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/" };
const noCampaign = "Atividade paralela, fora do recorte de missões principais.";
const noSpecificRequirement = "A lista de troféus não apresenta esta atividade como requisito individual.";
const noSpecificCompletion = "O checklist de 100% não exige completar esta entrada individualmente.";
const restore = "Volte a um salvamento manual anterior à perda da oportunidade.";

export const missables: readonly Missable[] = [
  {
    id: "shirleys-rum", chapter: 1, title: "Get Shirley’s Rum", loss: "permanent",
    warning: "Confira os favores opcionais do primeiro capítulo antes de avançar.",
    opens: "O pedido de Shirley pode aparecer próximo da sequência de Pipework.",
    closes: "A oportunidade termina ao iniciar Tourist Trap.",
    recovery: restore, campaign: noCampaign, platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-shirleys-rum", "gtavi-tourist-trap"], sources: [previously, powerMissions],
  },
  {
    id: "shirley-scooter", chapter: 1, title: "Steal the Scooter", loss: "permanent",
    warning: "Depois de um favor opcional do Capítulo 1, aguarde um possível pedido adicional.",
    opens: "Após Get Shirley’s Rum, aguarde o retorno de Shirley.",
    closes: "A sequência fecha ao iniciar Tourist Trap.",
    recovery: restore, campaign: noCampaign, platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-steal-the-scooter", "gtavi-shirleys-rum", "gtavi-tourist-trap"], sources: [previously, powerMissions],
  },
  {
    id: "coming-home-errands", chapter: 1, title: "Preparativos de Coming Home", loss: "permanent",
    warning: "Revise os preparativos opcionais antes de iniciar uma transição da história no Capítulo 1.",
    opens: "Aparecem durante os preparativos para a volta de Lucia, após Feng Shui.",
    closes: "As tarefas de compras, flores, colar, aparência e roupas são ligadas à preparação anterior à volta.",
    recovery: "Use um salvamento anterior à transição para jogar esses pedidos.", campaign: noCampaign,
    platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-coming-home", "gtavi-pick-up-groceries", "gtavi-buy-flowers", "gtavi-buy-lucia-a-necklace", "gtavi-get-the-chop", "gtavi-get-lucias-clothes"],
    sources: [previously, baseMissions],
  },
  {
    id: "balcony-meditation", chapter: 1, title: "Meditação introdutória com Lucia", loss: "possible",
    warning: "Se surgir um convite opcional em casa no Capítulo 1, vale aceitá-lo antes de seguir a história.",
    opens: "Convite em casa durante o Capítulo 1. O guia relata que pode ocorrer após Down to Earth.",
    closes: "O evento introdutório não reaparece depois do capítulo.",
    recovery: "Para ver o evento em si, use um salvamento anterior. Os pontos regulares continuam disponíveis.",
    campaign: noCampaign,
    platinum: "Impacto controverso. O GTABase alerta que o troféu pode ser afetado. O guia específico do PowerPyx afirma que o evento introdutório fica fora do requisito.",
    completion: "O guia específico do PowerPyx afirma que a meditação introdutória fica fora do checklist de 100%.",
    missionIds: ["gtavi-meditate-with-lucia", "gtavi-down-to-earth"], sources: [baseTrophies, meditation],
  },
  {
    id: "kenton-return", chapter: 1, title: "Sequência de mergulho de Kenton", loss: "temporary",
    warning: "Algumas atividades paralelas voltam a aparecer depois de uma mudança de capítulo.",
    opens: "A sequência começa após Island Dreams.",
    closes: "O contato pode ficar suspenso após a mudança de região.",
    recovery: "Continue a história e aguarde o contato posterior de Kenton.",
    campaign: noCampaign, platinum: "O troféu da sequência exige seu encerramento. A pausa não indica perda definitiva.",
    completion: "Os conjuntos de Kenton têm meta própria no checklist de 100%.",
    missionIds: ["gtavi-island-dreams"], sources: [baseTrophies, previously],
  },
  {
    id: "clock-out", chapter: 1, title: "Clock Out", loss: "timed",
    warning: "Aceite logo os pedidos opcionais que indicam um horário.",
    opens: "Lucia faz contato depois de Day Release.",
    closes: "A carona está sujeita ao horário indicado no pedido.",
    recovery: "Se o pedido expirar, um salvamento anterior permite tentar novamente.",
    campaign: noCampaign, platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-clock-out", "gtavi-day-release"], sources: [previously, baseMissions],
  },
  {
    id: "ring-the-bell", chapter: 1, title: "Ring the Bell!", loss: "permanent",
    warning: "Confira os encontros opcionais com prazo antes de avançar no Capítulo 1.",
    opens: "Cal convida Jason para um encontro no Rusty Anchor.",
    closes: "Previously situa o encerramento da oportunidade no início de Tourist Trap.",
    recovery: restore, campaign: noCampaign, platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-ring-the-bell", "gtavi-tourist-trap"], sources: [previously, baseMissions],
  },
  {
    id: "starlet-motel-items", chapter: 2, title: "Colecionáveis do Starlet Motel", loss: "permanent",
    warning: "Revise os colecionáveis da hospedagem do Capítulo 2 antes de sair dela pela última vez.",
    opens: "Durante a estadia no Starlet Motel.",
    closes: "Checking Out encerra o acesso normal ao motel e aos itens nos quartos.",
    recovery: "Use um salvamento anterior à mudança para coletar os itens deste local.",
    campaign: noCampaign, platinum: "Há outros conjuntos de cartas disponíveis para a meta do troféu.",
    completion: "O checklist pede apenas parte dos conjuntos de cartas e dos materiais de leitura disponíveis.",
    missionIds: ["gtavi-checking-out"], sources: [previously, { label: "GGyap", url: "https://ggyap.com/gta-6/walkthrough/missables/" }],
  },
  {
    id: "vanessa-laptop", chapter: 3, title: "Computador de Vanessa", loss: "permanent",
    warning: "Cheque objetos interativos no alojamento do Capítulo 3 antes da troca de endereço.",
    opens: "O computador fica no apartamento usado naquele capítulo.",
    closes: "O acesso se perde ao sair do apartamento na transição para o Capítulo 4.",
    recovery: restore, campaign: noCampaign, platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-welcome-to-vice-city", "gtavi-ocean-beach"], sources: [previously, { label: "PC Gamer", url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-laptop-password-aunties-place-la-perle/" }],
  },
  {
    id: "felipe-choice", chapter: 4, title: "Bad Driver! e a recompensa de Felipe", loss: "permanent",
    warning: "Conclua os pedidos opcionais com escolhas antes de avançar para os trabalhos finais do Capítulo 4.",
    opens: "Andrea entra em contato após Party Hard.",
    closes: "Previously aponta Power Play como limite. A recompensa posterior também depende da escolha feita durante o encontro.",
    recovery: "Use um salvamento anterior ao limite ou à escolha para rever o resultado.",
    campaign: noCampaign, platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-bad-driver", "gtavi-party-hard", "gtavi-power-play"],
    sources: [previously, { label: "The Click", url: "https://www.theclick.gg/gta-6-chapter-4-missables/" }],
  },
  {
    id: "delights-pool", chapter: 2, title: "Oponente de sinuca no Delights", loss: "temporary",
    warning: "Um local de esporte do Capítulo 2 pode ficar indisponível por um tempo.",
    opens: "A sinuca fica disponível enquanto o estabelecimento está aberto.",
    closes: "O estabelecimento fecha temporariamente após o Capítulo 2.",
    recovery: "Aguarde a reabertura ou cumpra a meta com outros oponentes.",
    campaign: noCampaign, platinum: noSpecificRequirement, completion: "A meta pede cinco de sete oponentes.",
    missionIds: [], sources: [
      { label: "Leonida Waypoint", url: "https://leonidawaypoint.com/guides/100-completion" },
      { label: "PowerPyx · checklist", url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/" },
    ],
  },
  {
    id: "race-yago", chapter: 3, title: "Race Against Yago", loss: "timed",
    warning: "Se o mapa mostrar uma ampulheta no Capítulo 3, verifique o convite antes de avançar.",
    opens: "A corrida fica disponível durante a sequência de Yago.",
    closes: "O convite tem prazo; o fim do capítulo também encerra a janela indicada.",
    recovery: "Recarregue um salvamento anterior à expiração para tentar a corrida.",
    campaign: noCampaign, platinum: "A perda pode afetar esta sequência. O impacto no conjunto de oito sequências elegíveis não foi determinado.",
    completion: noSpecificCompletion,
    missionIds: ["gtavi-race-against-yago", "gtavi-bumper-to-bumper"], sources: [powerMissions, previously],
  },
  {
    id: "pick-up-shayna", chapter: 4, title: "This Is a Free Call From…", loss: "timed",
    warning: "No Capítulo 4, confira ligações opcionais urgentes com Lucia.",
    opens: "O pedido de Shayna chega por ligação para Lucia.",
    closes: "A oportunidade tem prazo. Os índices divergem na associação com a transição de capítulos.",
    recovery: "Um salvamento anterior ao pedido é a opção documentada para refazer a tentativa.",
    campaign: noCampaign, platinum: noSpecificRequirement, completion: noSpecificCompletion,
    missionIds: ["gtavi-this-is-a-free-call-from"], sources: [powerMissions, baseMissions],
  },
  {
    id: "kingpin-recovery", chapter: 2, title: "Itens de Kingpin Bowling", loss: "recoverable",
    warning: "Um objetivo opcional do Capítulo 2 tem recuperação documentada.",
    opens: "A operação do boliche fica acessível durante o Capítulo 2.",
    closes: "A janela da missão passa, mas o local pode voltar a oferecer a operação.",
    recovery: "Aguarde a operação reaparecer e busque os itens-chave restantes.",
    campaign: noCampaign, platinum: "O PowerPyx descreve uma segunda chance para Let’s Go Bowling.",
    completion: "O guia dos 100% indica que as operações necessárias continuam recuperáveis.",
    missionIds: ["gtavi-hit-kingpin-bowling"], sources: [baseTrophies, { label: "PowerPyx · troféus", url: "https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap" }],
  },
];
