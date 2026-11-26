# Requisitos do produto

## Objetivo

Permitir que jogadores de GTA VI no PS5 acompanhem manualmente o que concluíram e identifiquem o que falta, com controle sobre a exposição a spoilers. O projeto também serve como exercício incremental de desenvolvimento web e como peça de portfólio.

## Primeira versão de desenvolvimento

Permite marcar itens, testar os três indicadores no dashboard e retomar o progresso no mesmo navegador, com controle manual de spoilers. A demonstração usa um catálogo claramente identificado como fictício.

| Requisito | Critério de aceite |
| --- | --- |
| Dashboard | Exibe campanha, platina e 100% do jogo em indicadores separados. Marcações e desmarcações atualizam os indicadores correspondentes. |
| Checklist | Permite marcar e desmarcar entradas de exemplo para missões principais, missões secundárias, atividades e troféus. |
| Salvamento local | Restaura as marcações e a preferência de spoilers ao recarregar no mesmo navegador e endereço. |
| Controle de spoilers | Começa com os spoilers ocultos e permite ativar ou desativar sua exibição. Entradas marcadas como spoiler usam rótulos genéricos enquanto estiverem ocultas. |
| Interface | Funciona em computador e celular, em português brasileiro, com tema escuro e detalhes em rosa, roxo e laranja. |

## Indicadores de progresso

| Indicador | Base de cálculo prevista |
| --- | --- |
| Campanha | Missões principais ou outros marcos confirmados da história. O guia seguirá a estrutura real da campanha quando ela for conhecida. |
| Platina | Troféus e condições confirmados como exigidos para a platina no PS5. |
| 100% do jogo | Requisitos confirmados como parte da conclusão de 100% dentro do jogo. |

Uma entrada pode contribuir para mais de um indicador se os critérios confirmados assim determinarem. Enquanto a base de cálculo real estiver incompleta, indique que o percentual real está indisponível. Na demonstração, identifique a base e o percentual como fictícios.

## MVP publicável

Inclui a primeira versão de desenvolvimento e os requisitos abaixo. O mapa interativo e o guia de platina são diferenciais essenciais para a publicação.

| Requisito | Critério de aceite |
| --- | --- |
| Mapa interativo e filtros | Complementa o mapa do jogo com camadas independentes de exploração, principalmente colecionáveis, veículos especiais, equipamentos, atividades, segredos e encontros relevantes. Abre sem camadas ativas, preserva zoom e posição ao filtrar e distingue posições de metas. Usa base própria ou autorizada. |
| Missões principais e secundárias | Lista as missões verificadas e permite acompanhar sua conclusão. |
| Guia da campanha | Organiza as missões de acordo com os capítulos ou etapas confirmados da campanha. |
| Conteúdos perdíveis | Identifica itens verificados e informa as condições em que podem ser perdidos, respeitando a preferência de spoilers. |
| Guia de platina | Apresenta os troféus e requisitos verificados e permite acompanhar seu progresso. |
| Acompanhamento de 100% | Apresenta os requisitos verificados e calcula o progresso de conclusão dentro do jogo. |

## Funcionalidades posteriores ao MVP

- Autenticação, sincronização entre dispositivos, banco de dados e painel administrativo.

## Complemento cartográfico

A galeria de Easter Eggs distingue descobertas documentadas, relatos e teorias. Somente localizações verificadas têm marcador. As descobertas têm progresso próprio e podem ser reveladas uma por vez.

## Dados e conteúdo

Registre as fontes das informações reais e a autorização de uso dos recursos externos. Use identificadores estáveis para associar entradas às marcações do jogador. A inclusão de dados reais depende de verificação. A primeira versão pode ser validada com exemplos fictícios. A publicação do MVP depende da verificação dos dados que sustentam seus guias, mapa e indicadores.

Missões principais e tarefas comuns da campanha ficam no catálogo e nos guias. Relações entre pontos, troféus e requisitos ficam nas fichas e no progresso correspondente.
