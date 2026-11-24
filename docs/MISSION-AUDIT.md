# Auditoria do catálogo de missões

Consulta em **24/11/2026**. Esta auditoria separa o recorte editorial de missões principais, as entradas adicionais rastreáveis e a composição real completa do jogo. A última ainda depende de confirmação. Os títulos de missões abaixo podem conter spoilers.

## Contagem por fonte

| Fonte | Contagem e escopo observados |
| --- | --- |
| [PC Gamer](https://www.pcgamer.com/games/grand-theft-auto/gta-6-mission-list/) | 91 posições em cinco capítulos (22, 11, 26, 25 e 7). Os títulos das posições 1.18, 4.25 e 5.7 estão omitidos. |
| [GTASIX.HOW](https://gtasix.how/missions/) | 91 posições com a mesma distribuição. A lista declara derivar do PC Gamer e atribui a resolução de 4.25 à VGC. Mantém as lacunas 1.18 e 5.7. |
| [GTASIX.ORG](https://gtasix.org/en/guide/missions/) | A página acessível tem conteúdo de pré-lançamento e não fornece quantidade nem lista de missões. |
| [PowerPyx](https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/) | 149 entradas numeradas entre prólogo (1) e capítulos 1 a 5 (34, 27, 38, 39 e 10). Há ainda um item de navegação sobre finais e um índice de sequências secundárias com repetições. A contagem mistura missões, opcionais e tarefas. |
| [GTABase](https://www.gtabase.com/gta-6/missions/) | O resumo anuncia 107 principais e 27 opcionais, mas a numeração visível vai até 109. O [índice de secundárias](https://www.gtabase.com/gta-6/strangers-missions/) repete opcionais do índice principal. |
| [EGamersWorld](https://pt.egamersworld.com/blog/gta-6-main-story-chapters-complete-mission-list-yoOZ_nWeyn) | 91 posições com a mesma distribuição editorial do PC Gamer. Parte dos títulos foi traduzida ou omitida. |
| [GamesRadar+](https://www.gamesradar.com/games/grand-theft-auto/gta-6-mission-list/) | Os cabeçalhos somam 94 entradas, incluindo duas opcionais no Capítulo 2 e uma no Capítulo 3. |
| [Previously](https://www.watchpreviously.com/news/gta-6-walkthrough/) | 115 no índice amplo, distribuídas em 23, 18, 25, 39 e 10. Tarefas curtas também podem receber posição própria. |
| [Press Start](https://press-start.com.au/news/2026/11/18/heres-how-many-story-missions-are-in-grand-theft-auto-6/) | Relata 93 no Story Recap no trecho indexado. A íntegra retornou HTTP 403. |
| [IGN](https://www.ign.com/wikis/grand-theft-auto-6) e [Eurogamer](https://www.eurogamer.net/) | Acesso indisponível nesta consulta. Nenhuma entrada ou contagem foi atribuída a esses guias. |

## Cobertura cadastrada

| Capítulo | Principais anteriores | Referência PC Gamer | Principais cadastradas | Opcionais | Secundárias independentes | Tarefas adicionais | Total cadastrado |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1, com prólogo | 3 | 22 | 22 | 13 | 3 | 3 | 41 |
| 2 | 2 | 11 | 11 | 6 | 8 | 7 | 32 |
| 3 | 2 | 26 | 26 | 2 | 27 | 6 | 61 |
| 4 | 2 | 25 | 25 | 5 | 5 | 9 | 44 |
| 5 | 2 | 7 | 7 | 0 | 0 | 3 | 10 |
| **Total** | **11** | **91** | **91** | **26** | **43** | **28** | **188** |

O catálogo anterior tinha 14 entradas no total, distribuídas em 4, 4, 2, 2 e 2. A tabela acima conta IDs cadastrados, inclusive etapas rastreáveis de sequências maiores. O número de missões existentes no jogo continua sujeito ao critério de contagem.

As 91 posições estão listadas com título, capítulo e descrição em [audited-story.ts](../src/missions/audited-story.ts). As outras 97 entradas têm classificação e referências em [audited-extras.ts](../src/missions/audited-extras.ts). A ordem exibida é de consulta. A disponibilidade no jogo pode depender do personagem, da progressão e de tarefas paralelas.

## Divergências e possíveis duplicidades

- **Posições omitidas.** 1.18 foi identificada como **Don Gone**, 4.25 como **Starting From Zero** e 5.7 como **The End of the Road**, cruzando os guias detalhados e as transições dos capítulos.
- **91, 93 e 94.** Acrescentar as duas opcionais de Billy no Capítulo 2 ao recorte de 91 produz 93, mas a composição do Story Recap descrito pelo Press Start ainda precisa de conferência. A GamesRadar+ também lista a sequência opcional de Tyrone no Capítulo 3.
- **Tyrone e Here, Kitty Kitty.** PC Gamer e GTABase registram a conversa com Tyrone e a investigação de Charles separadamente. O PowerPyx agrupa o rótulo *Speak with Tyrone* na investigação. A fala introdutória permanece cadastrada como posição editorial distinta, com a equivalência de rótulos documentada.
- **Nomes de mapa.** *Fix Your Car*, *Take Care of Jason*, *Painkiller Supplier*, *Return to the Trophy Room* e *Steal the Zorrusso for Randy* são referências relacionadas a entradas existentes. A busca aceita essas variantes sem criar registros extras.
- **Pay Abe’s Fee.** As fontes detalhadas distinguem pagamentos nos capítulos 4 e 5. Ambos foram cadastrados como tarefas, com IDs diferentes.
- **Sequências repetidas nos índices.** Shirley, Billy, Kyle, Yago, Yasmani e Pilot Pete podem aparecer no sumário do capítulo e no de missões secundárias. Cada entrada tem um único ID. As tarefas de Alvan foram mantidas separadas porque o PowerPyx registra a primeira como pré-requisito para a segunda. A cobertura do Windows Central confirma a sequência em Port Gellhorn e a descreve sob um título abrangente.
- **Percentual.** O dashboard conta somente as principais cadastradas. O percentual da campanha real fica indisponível enquanto persistir a divergência entre missões principais numeradas e tarefas que podem ser obrigatórias, agrupar subetapas ou só orientar o jogador.

## Entradas e dados pendentes

| Entrada ou conjunto | O que precisa ser confirmado |
| --- | --- |
| Meet Karim | Confirmar se é um registro independente. Aparece junto de *Crosstown Traffic* no PowerPyx. *Raul’s Next Job* foi cadastrado como tarefa de espera após o cruzamento com Cutscene Wire. |
| AudaCity Stunts e The Audacity | PowerPyx as lista na sequência Papa Audacity. As quatro outras entradas da sequência têm referência complementar e foram cadastradas. Para estas duas, falta uma segunda descrição independente e confirmação da granularidade da primeira. |
| The Final Flush e Retest Freddie’s Defenses | PowerPyx coloca essas entradas fora de um capítulo fixo. O catálogo atual exige um capítulo verificado para cada linha. |
| Search the Dive Sites, Bret’s Hunting Decks e Randy’s Wish List | Os dois últimos são rastreados como linhas agregadas. Conferir se eventos individuais e metas de atividade têm identidade própria antes de subdividir ou importar listas de ocorrências. *Search the Dive Sites* permanece como candidato a atividade agregada. |
| Variantes de finais | O índice de finais descreve desfechos da mesma reta final. Falta evidência para tratá-los como missões próprias. |
| Personagens, desbloqueios e obrigatoriedade | Os campos só são preenchidos quando sustentados pelas fontes consultadas, incluindo 54 fichas individuais vinculadas às respectivas missões. Faltam capturas ou outra verificação no PS5 para a ordem efetiva, a granularidade das tarefas e a classificação das entradas controversas. |
| Nomes oficiais em PT-BR | Traduções de matérias em português não foram tratadas como localização oficial do jogo. |
