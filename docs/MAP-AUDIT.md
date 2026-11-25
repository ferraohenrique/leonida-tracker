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
