import type { ChapterNumber, MissionDraft, SourceId } from "./types";

type StoryRow = [title: string, description: string, aliases?: string[]];
const references: Record<ChapterNumber, MissionDraft["sources"]> = {
  1: ["pcgamer", "gtabase", "powerpyx"],
  2: ["pcgamer", "gtabase", "powerpyx"],
  3: ["pcgamer", "gtabase", "gamesradar"],
  4: ["pcgamer", "gtabase", "powerpyx"],
  5: ["pcgamer", "gtabase", "powerpyx"],
};

export function missionSlug(title: string) {
  return title.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function story(chapter: ChapterNumber, rows: StoryRow[]): MissionDraft[] {
  return rows.map(([title, description, aliases], index) => {
    const resolved = chapter === 1 && index === 17 || chapter === 4 && index === 24 || chapter === 5 && index === 6;
    const sources: readonly [SourceId, SourceId, ...SourceId[]] = resolved
      ? ["gtabase", "powerpyx", "previously"]
      : references[chapter];
    return { slug: missionSlug(title), title, description, chapter, referenceOrder: index + 1, aliases, sources };
  });
}

export const auditedStory = [
  ...story(1, [
    ["Prologue", "A abertura apresenta Lucia em Hamlet, em uma conversa sobre sua situação."],
    ["Gone Fishing", "Um serviço de barco com Cal e Donnie leva Jason até Pelican Valley."],
    ["Gear Up", "Jason procura equipamento para os próximos trabalhos."],
    ["Just a Scratch", "Jason leva o Ganado para uma avaliação na oficina.", ["Fix Your Car"]],
    ["Lab Fees", "A cobrança de aluguel para Brian leva Jason a uma loja de presentes.", ["Collect Brian’s Rent"]],
    ["Unwanted Attention", "Jason e Cal seguem para Hamlet atrás de um pagamento.", ["Go See Cal"]],
    ["Pipework", "Uma visita para cobrar aluguel se transforma em um reparo na casa de Mandy.", ["Collect Mandy’s Rent"]],
    ["Hey Arnold!", "Jason e Cal ajudam Brian a descobrir por que Arnold deixou de responder.", ["Meet Brian"]],
    ["Island Dreams", "Kenton pede que Jason acompanhe um grupo em um passeio de mergulho.", ["Work for Kenton"]],
    ["Feng Shui", "Cal ajuda Jason a preparar a casa para a chegada de Lucia.", ["Meet Cal"]],
    ["Coming Home", "Jason vai encontrar Lucia após sua saída de Hamlet.", ["Lucia’s Release"]],
    ["Buck Me", "A dupla passa pelo banco para organizar os pagamentos de Lucia.", ["Set Up Bank Account"]],
    ["Clean Up After Donnie", "Jason procura um pacote que ficou para trás em um trabalho anterior.", ["Donnie’s Drop"]],
    ["Down to Earth", "Brian chama Jason à marina, e Lucia acompanha o trabalho."],
    ["Clear Skies", "Um novo serviço de Brian reúne Jason e Donnie perto de Southwind.", ["Join Donnie On A Job"]],
    ["Day Release", "Jason e Lucia saem com Kat e Mattia.", ["Meet Mattia & Kat"]],
    ["Swamped", "Brian chama Jason à marina antes de um encontro com os Kingfishers."],
    ["Don Gone", "Jason visita o trailer de Donnie a pedido de Brian.", ["Head to Donnie’s Trailer"]],
    ["Recalibration", "A dupla procura Cal depois de uma sequência difícil.", ["Talk to Lucia"]],
    ["Tourist Trap", "Jason e Lucia aceitam uma proposta de Mattia que encaminha o fechamento do capítulo.", ["Take Up Mattia’s Offer"]],
    ["Home Sweet Home", "Lucia volta à casa de Jason para buscar os pertences dele."],
    ["Discharge Time", "Lucia vai ao hospital de Vice City para encontrar Jason."],
  ]),
  ...story(2, [
    ["What’s in the Bag?", "No motel de Port Gellhorn, a dupla examina o que trouxe da fuga."],
    ["Ambulance Chaser", "Lucia precisa se desfazer da ambulância que ficou perto do motel.", ["Move the Ambulance"]],
    ["Just Moved In", "Lucia passa em uma loja de conveniência para abastecer o quarto do motel."],
    ["Girls’ Trip", "Lucia procura ajuda em Port Gellhorn enquanto Jason se recupera.", ["Find Painkillers", "Girl’s Trip"]],
    ["Moses", "Vicki indica um mecânico que pode ajudar Lucia a conseguir um veículo.", ["Take A Vehicle to Moses"]],
    ["Daily Driver", "Moses encarrega Lucia de recuperar um Canis Crawler.", ["Steal the Crawler for Moses"]],
    ["Slam Dunk", "Lucia encontra Dunk para conversar sobre os remédios de Jason."],
    ["Breakfast Run", "O casal volta a sair junto durante a recuperação de Jason.", ["Check on Jason"]],
    ["Coffee Break", "Uma conversa no motel abre novas possibilidades para a dupla."],
    ["Afternoon Delight", "Vicki oferece um trabalho a Jason e Lucia envolvendo seu chefe.", ["Rob Vicki’s Boss"]],
    ["Checking Out", "A dupla deixa o motel e segue para Vice City.", ["Move to Vice City"]],
  ]),
  ...story(3, [
    ["Welcome to Vice City", "Ao chegar à cidade, a dupla procura Dre’Quan."],
    ["Dealer’s Choice", "Jason assume um trabalho para Dre’Quan no início do capítulo.", ["Go See Dre’Quan"]],
    ["Meet the Heders", "Jason e Lucia se encontram com Brian e Lori.", ["Meet Brian & Lori"]],
    ["Dubious Provenance", "Uma visita a um antiquário ajuda a dupla a investigar uma estátua.", ["Visit the Antique Store"]],
    ["Mami Knows Best", "Lucia reencontra Mia e conhece seus planos de trabalho.", ["Catch Up With Mia"]],
    ["South Leonida Real Estate", "Lucia acompanha Mia em um serviço imobiliário que acaba envolvendo a M7.", ["Meet Mia"]],
    ["Tyrone", "Jason procura Tyrone para saber que trabalho está disponível."],
    ["Here, Kitty Kitty", "Jason procura Charles para entender a origem do produto discutido com Tyrone.", ["Speak with Tyrone"]],
    ["Car Service", "Lucia precisa conseguir um carro para Raul.", ["Car Services", "Steal The Car for Raul"]],
    ["Top Billing", "A dupla acompanha Dre’Quan a uma apresentação das Real Dimez.", ["Watch the Real Dimez"]],
    ["Boobie Time", "Jason acompanha Boobie em um percurso por Vice City.", ["Talk to Boobie"]],
    ["First Impressions", "A dupla conhece Raul e começa a trabalhar com ele.", ["Meeting with Raul"]],
    ["Caught Slipping", "Uma tentativa de furto interrompe a volta da dupla ao apartamento."],
    ["Crosstown Traffic", "Lucia segue um contato para Raul durante uma tarefa em Vice City.", ["Meet Raul"]],
    ["Credit Check", "Raul apresenta a equipe com que Jason e Lucia vão trabalhar.", ["Meet Raul’s Crew"]],
    ["Clonin’ Keys, Makin’ Gs", "Randy pede que a dupla recupere um Zorrusso.", ["Steal the Zorrusso for Randy", "Steal the Zorruso for Randy"]],
    ["Sinfrontera National Bank", "A equipe visita o banco para conhecer o local antes do assalto.", ["Scope Out the Bank"]],
    ["Security Expert", "A dupla procura Nicole para avaliar a segurança do banco."],
    ["Ride or Die", "Jason se reúne com Dre’Quan para dar seguimento a um serviço.", ["Meet Dre’Quan"]],
    ["Company Property", "A dupla encontra Brian durante os preparativos do assalto."],
    ["The Missing Link", "Lucia procura Andrea, e o encontro a leva a uma rinha.", ["Meet Andrea"]],
    ["Safe Word", "A equipe obtém um cofre para praticar antes da operação.", ["Steal the Practice Safe"]],
    ["Cooties", "Lucia participa da gravação de um videoclipe.", ["Shoot the Music Video"]],
    ["Bricked Up", "A equipe tem um novo serviço de Boobie ligado ao apartamento.", ["Return to the Apartment"]],
    ["Hidden Charges", "A dupla prepara os explosivos para o assalto ao banco.", ["Prepping the Explosives"]],
    ["The Cartel Heist", "A equipe põe em prática a operação no Sinfrontera National Bank.", ["Start the Heist"]],
  ]),
  ...story(4, [
    ["Ocean Beach", "A dupla deixa o apartamento anterior e segue para um hotel em Vice Beach."],
    ["Another Life", "A história retorna ao passado de Lucia em uma sequência doméstica."],
    ["Company Cars", "Jason e Lucia recebem veículos para seus próximos serviços.", ["Speak to the Concierge"]],
    ["Lawyer Up", "A dupla procura o advogado Abe Gonzalez.", ["Meet Abe Gonzalez"]],
    ["Party Hard", "Jason e Lucia aceitam um trabalho de segurança pessoal.", ["Work Personal Security"]],
    ["Heavy Lifting", "A dupla leva o disco rígido a Raul.", ["Bring Raul the Hard Drive"]],
    ["Photo/Shoot", "Dre’Quan chama a dupla para participar de uma sessão promocional.", ["Shoot a Promo"]],
    ["Making Gainz", "Lucia vai à academia para se aproximar de um contato de interesse de Raul.", ["Raul’s Plan"]],
    ["Watch It", "Jason acompanha Dre’Quan em um encontro com um dono de boate."],
    ["Cash Injections", "Lucia encontra Nate e ajuda um de seus contatos.", ["Hang Out With Nate"]],
    ["Amateur Hour", "Lucia ajuda Cisco em um encontro com um diretor."],
    ["Dirty Work", "Um trabalho com Raina abre novos contatos para a dupla.", ["Deal with Raina"]],
    ["Too Much Baggage", "Jason visita o aeroporto durante os preparativos da operação.", ["Scope Out the Airport"]],
    ["Adventures in Babysitting", "Jason aceita um serviço de segurança para Andrés.", ["Work Security for Andrés"]],
    ["Fresh Evidence", "Jason e Dre’Quan tentam obter material que possam usar como pressão."],
    ["Power Play", "A equipe de Kordell pede ajuda para reunir informações."],
    ["Child’s Play", "Jason e Lucia intervêm quando Rafa precisa de ajuda.", ["Rescue Rafa from Kidnappers"]],
    ["Headliners", "A apresentação das Real Dimez em VYB exige preparativos da dupla.", ["Help With The Launch Party"]],
    ["Close Surveillance", "Jason usa um drone para observar pessoas ligadas a um trabalho.", ["Spy on the Bodybuilders"]],
    ["Delivery Method", "Jason ajuda Andrea em uma entrega que envolve entrar disfarçado."],
    ["Team Building", "Lucia tenta conquistar a confiança de Kordell e de sua equipe.", ["Meet Kordell"]],
    ["Fully Catered", "A dupla procura um veículo de catering para a operação.", ["Steal a Catering Truck"]],
    ["VCIA Takedown", "A equipe executa a operação que preparou para o aeroporto.", ["Start the Airport Heist"]],
    ["Sunset", "A dupla sai em busca de respostas no fim do capítulo.", ["Stop by the Front Desk"]],
    ["Starting From Zero", "A última missão do capítulo começa após Sunset e conduz ao capítulo final."],
  ]),
  ...story(5, [
    ["Bird in the Hand", "Jason e Lucia iniciam o capítulo em um trabalho que envolve um helicóptero."],
    ["Taking Liberties", "O casal volta a se reunir com Giorgio após o primeiro trabalho do capítulo."],
    ["VC Baby", "Mattia procura a dupla quando precisa de ajuda.", ["Talk to Mattia"]],
    ["Doggie Bag", "Vinny pede a Lucia que participe de uma busca por contrabando.", ["Meet Vinny"]],
    ["Operation Savage Glory", "A dupla participa de uma operação para recuperar uma remessa."],
    ["Protective Custody", "A conversa com Abe encaminha Jason e Lucia para a sequência final.", ["Meet with Abe"]],
    ["The End of the Road", "A missão final encerra o arco principal e conduz às cenas de desfecho."],
  ]),
];
