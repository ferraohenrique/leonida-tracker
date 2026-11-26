# Auditoria do mapa

Consulta e importação de 25/11/2026. O mapa usa pontos comunitários de GTA VI. As posições têm confiança aproximada ou não confirmada. Nesta etapa, nenhuma posição recebeu grau de precisão verificada no jogo ou no pôster.

| Fonte | Arquivo | Lidos | Importados | Excluídos |
| --- | --- | ---: | ---: | ---: |
| Open GTA 6 Map | `public/data/locations.json` | 4.687 | 4.667 | 20 |
| Open GTA 6 Map | `public/data/places.json` | 1.021 | 910 | 111 |
| GTADB | `map/data/6/landmarks.json` | 4.396 | 72 | 4.324 |
| Total | | 10.104 | 5.649 | 4.455 |

O catálogo final tem 4.068 pontos aproximados e 1.581 sem confirmação. O Open GTA 6 Map publicou 3.097 localizações comunitárias e 1.590 sem nível declarado. Entre os 1.021 lugares, 1.014 são comunitários, seis não verificados e um atribuído à imprensa. Apenas um registro de localização tem URL individual na revisão auditada. A interface indica a revisão e o ID de cada registro, com um link para a ficha individual quando o dado a fornece.

## Deduplicação e exclusões

- O script elimina 148 redundâncias espaciais e 1.021 IDs do GTADB já representados em `places.json`. A fonte Open aproveita esses mesmos IDs. A coincidência identifica uma origem compartilhada.
- No GTADB, 3.281 entradas adicionais ficaram fora por nome ou posição incertos e cinco por sinalização da fonte. A triagem rejeita vazamentos explicitamente identificados no Open, mas a ausência de rótulo ou URL individual limita a conclusão sobre a origem de muitos registros.
- Entre as fontes, o deduplicador compara nomes normalizados a até uma unidade de distância. Entre arquivos do Open, considera também a relação explícita `same_as` e a coincidência exata de categoria e posição. Marcadores próximos com nomes distintos podem representar entidades diferentes.
- O [relatório gerado](../src/map/import-report.json) registra motivos por ID, categoria original e distribuição. `categories.json` fundamenta a classificação. O Open mantém um arquivo separado de 52 registros removidos. As listas de posições atuais são o universo de importação.
- O pipeline do Open descreve uso do pôster oficial para gerar curvas de costa, ruas e superfícies. Esses vetores, tiles, imagens e screenshots ficaram fora da importação. A grade local é própria e serve de fallback. [Documentação do pipeline Open](https://github.com/fbritoferreira/gta6/blob/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/scripts/tiles/README.md)
- Eventos, trabalhos e outros pontos sem vínculo inequívoco com um ID do catálogo de missões permanecem informativos. Nenhuma posição foi atribuída a uma missão, personagem, requisito de desbloqueio ou risco de perda por dedução. A referência de interface State of Leonida retornou HTTP 403 no acesso automatizado.

## Atualização dos dados

Use Node.js com suporte a executar TypeScript por remoção de tipos. Baixe as revisões em pastas externas ao projeto e rode `node scripts/import-map.mjs CAMINHO_OPEN CAMINHO_GTADB` a partir da raiz do Leonida Tracker. O script gera `public/maps/locais.json`, `src/map/eligible.json` e `src/map/import-report.json`. A fonte GTADB recomenda usar o repositório para evitar requisições ao site em produção. Os dados servidos no Leonida Tracker são locais.

Para adicionar pontos, confira licença, procedência, tipo, coordenada, possível duplicidade e spoilers. Registre a fonte no importador e gere o catálogo novamente. Use `open:locations:<id>`, `open:places:<id>` ou `gtadb:<id>` como identidade estável de um registro. Ao mudar feed, ID ou categoria rastreável, planeje uma migração de alias antes de remover uma identidade já usada nas marcações. Confira o diff do manifesto de itens e dos excluídos. Um ponto pode permanecer informativo enquanto falta evidência de vínculo com uma meta.

## Contagem final por categoria

| Categoria da fonte | Pontos |
| --- | ---: |
| `arcade` | 51 |
| `bank` | 24 |
| `basejump` | 32 |
| `bookswap` | 8 |
| `bottle` | 6 |
| `bridge` | 201 |
| `building` | 519 |
| `card` | 446 |
| `civic` | 118 |
| `drone` | 42 |
| `event` | 284 |
| `fence` | 37 |
| `fishing` | 36 |
| `food` | 457 |
| `gang` | 43 |
| `hoop` | 100 |
| `hotel` | 30 |
| `hunting` | 9 |
| `knife` | 40 |
| `leisure` | 59 |
| `magazine` | 92 |
| `meditation` | 10 |
| `meteorite` | 77 |
| `mural` | 5 |
| `nature` | 52 |
| `other` | 476 |
| `package` | 149 |
| `payday` | 7 |
| `playlist` | 7 |
| `race` | 54 |
| `range` | 15 |
| `safe` | 96 |
| `safehouse` | 21 |
| `shop` | 585 |
| `smash` | 33 |
| `store` | 86 |
| `streetart` | 62 |
| `stunt` | 130 |
| `towatm` | 94 |
| `transport` | 463 |
| `treasure` | 6 |
| `vehicle` | 386 |
| `waink` | 98 |
| `weapon` | 103 |

## Etapa 011.3 — Curadoria da interface principal

O arquivo de importação conserva os 5.649 registros da Etapa 011. A camada anterior exibia até 5.625 pontos com spoilers e todas as categorias liberados, incluindo cinco Easter Eggs curados. O novo recorte tem 1.921 pontos, incluídos seis marcadores de início de missão. A seleção inicial prioriza missões, veículos especiais, armas, colecionáveis e segredos. A preferência de spoilers continua limitando os pontos visíveis.

| Grupo | Total | Distribuição |
| --- | ---: | --- |
| Missões | 6 | 5 principais, 1 secundária |
| Veículos especiais | 108 | 108 registros Standout com posição rotulada como comunitária |
| Armas e equipamentos | 36 | 36 posições de obtenção registradas no catálogo |
| Colecionáveis | 932 | 446 cartas, 140 pacotes, 6 garrafas, 77 meteoritos, 6 tesouros, 92 revistas, 62 artes de rua, 5 murais, 98 WAiNK, 0 flamingos |
| Atividades e desafios | 649 | 54 corridas, 51 fliperamas, 36 locais de pesca, 9 de caça, 96 cofres, 130 saltos, 201 passagens sob pontes, 40 voos de faca e 32 saltos BASE |
| Easter Eggs e segredos | 5 | 5 posições da auditoria de Easter Eggs |
| Perdíveis | 1 | Meditação introdutória |
| Troféus e requisitos de 100% | 184 | 9 meditações, 33 Smash ’N’ Grabs, 100 cestas e 42 contrarrelógios de drone |

A busca e os filtros do mapa principal deixam de incluir lojas, alimentação, hospedagem, serviços, bancos, pontos geográficos, edifícios, rodovias, pontes de trânsito e veículos comuns. Permanecem as passagens sob pontes que contam como acrobacias. Cofres, trechos de corrida e outros pontos ficam vinculados apenas ao progresso que já possuíam. A caça indica locais úteis e continua com a classificação de confiança da fonte. Nenhuma posição nova de flamingos foi verificada.

A classe comunitária Standout descreve versões especiais com aparição de referência. O rótulo não determina raridade oficial, exclusividade, perda permanente ou disponibilidade desde o início do jogo. Foram excluídos spawns genéricos, encomendas sem vínculo específico com a posição e Standouts sem confiança declarada. Pontos de arma são pickups comunitários. Lojas e registros sem uma arma identificada ficaram de fora. A validação individual das condições de obtenção e dos veículos que dependem de missão continua pendente. [GTABase, veículos Standout](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle) · [GamesRadar+, obtenção e registro de armas](https://www.gamesradar.com/games/grand-theft-auto/gta-6-weapon-ownership-explained/)

### Vínculos de missões

| Missão | Local do início ou ativação | Evidência |
| --- | --- | --- |
| Recalibration | Casa de Jason | [Guia do PowerPyx](https://www.powerpyx.com/gta-6-recalibration-talk-to-lucia-walkthrough/) |
| Home Sweet Home | Casa de Jason | [Guia do PowerPyx](https://www.powerpyx.com/gta-6-home-sweet-home-walkthrough/) |
| What’s in the Bag? | Starlet Motel | [Guia do PowerPyx](https://www.powerpyx.com/gta-6-whats-in-the-bag-walkthrough/) |
| Just Moved In | Starlet Motel | [Guia do PowerPyx](https://www.powerpyx.com/gta-6-just-moved-in-walkthrough/) |
| Coffee Break | Starlet Motel | [Guia do PowerPyx](https://www.powerpyx.com/gta-6-coffee-break-walkthrough/) |
| Search for the Skunk Ape | Um dos cartazes, no bar Skeeter’s | [Guia do PowerPyx](https://www.powerpyx.com/gta-6-search-for-the-skunk-ape-walkthrough/) |

O guia estabelece o local de início e o Open fornece a posição comunitária do imóvel. No caso de Kirk, o ponto registra a pista inicial, e o guia explica a ligação e o encontro posterior. O restante do catálogo de missões aguarda vínculo entre um local de início verificável e uma posição no mapa. A opção inicial de meditação usa a casa de Jason como referência, com condição de capítulo registrada no guia. [PowerPyx, meditações](https://www.powerpyx.com/gta-6-all-meditation-spot-locations/)

A consulta a State of Leonida retornou HTTP 403. Nenhum recurso desse site entrou na implementação.


## Atualização 011.6

A [auditoria individual de dados](MAP-DATA-AUDIT.md) substitui as contagens da Etapa 011.3 para missões e flamingos. São 37 missões com 38 vínculos e 54 posições reclassificadas como flamingos. O formato bruto dos pontos e a base cartográfica permanecem os mesmos.

## Etapa 011.7 — Interface de exploração

O menu agrupa tipos recolhíveis. Cada tipo tem uma seleção independente, ícone e cor próprios. O mapa abre com a base e zero camadas selecionadas. O painel móvel se abre sobre a carta. Selecionar um ponto ou ativar, combinar e limpar camadas preserva a vista. O agrupamento mantém a lista e o comando explícito de aproximação da Etapa 011.6.

As contagens nas linhas consideram pontos posicionáveis na base e autorizados pelos controles de spoilers, antes da busca e dos filtros de conclusão. Ocultar encontrados preserva pontos informativos. Somente pendentes exige um ponto com marcação disponível. A localização de um ponto continua acessível por link direto enquanto a curadoria, a base e a preferência permitirem a exibição.

A curadoria de exploração remove da interface os vínculos cartográficos de missões principais e tarefas comuns e mantém os registros auditados. Smash ’N’ Grabs, cestas de basquete e provas de drone agora pertencem a Atividades e desafios. O vínculo com metas de 100% e troféus aparece na ficha quando documentado. Nenhuma imagem individual autorizada foi incorporada. [Contagens, decisões e lacunas](MAP-DATA-AUDIT.md#etapa-0117--mapa-de-exploração)
