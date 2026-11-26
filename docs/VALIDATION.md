# Validação da Alpha demonstrativa

A Alpha combina missões reais com cobertura parcial e dados fictícios identificados, base cartográfica original e percentuais demonstrativos. O estado abaixo considera os critérios do [PRD](PRD.md). A validação dos fluxos de software e a cobertura dos dados do jogo têm condições de aceite distintas.

## Primeira versão de desenvolvimento

| Requisito | Classificação | Evidência |
| --- | --- | --- |
| Dashboard | Implementado e validado | Indicadores independentes de campanha, platina, 100% e colecionáveis. O cálculo usa apenas os IDs concluídos elegíveis. |
| Checklist | Implementado e validado | Marcação e desmarcação de exemplos, filtros e estado compartilhado com o mapa. |
| Salvamento local | Implementado e validado | Recarga restaura marcações, histórico e preferência. Dados inválidos são descartados e falha de gravação tem aviso. |
| Controle de spoilers | Implementado e validado | Ocultação padrão, alternância e restauração da preferência. Títulos e descrições das entradas protegidas, detalhes dos guias e pontos com localização protegida obedecem ao controle. |
| Interface | Implementado e validado | Interface em português, tema escuro e fluxos testados em larguras de desktop e celular. |

## Indicadores com dados do jogo

| Requisito | Classificação | Pendência |
| --- | --- | --- |
| Campanha real | Implementado parcialmente | Os cinco capítulos têm entradas verificadas. A contagem parcial usa só as principais cadastradas. O percentual completo depende da cobertura restante. |
| Platina real | Implementado e validado | 55 troféus PS5 com confirmação manual e contagem independente dos 54 requisitos. |
| 100% real | Implementado parcialmente | 35 metas no checklist. Os pesos e o percentual oficial não entram no cálculo. |

## MVP publicável

| Requisito | Classificação | Evidência ou pendência |
| --- | --- | --- |
| Mapa interativo e filtros | Implementado e validado | Zoom, arraste, seleção e filtros sobre base fictícia original. A cobertura de Leonida depende de uma base autorizada e de pontos verificados. |
| Missões principais e secundárias | Implementado parcialmente | O catálogo atual tem 188 entradas, incluindo as 91 posições da referência editorial. A composição real completa segue em investigação. |
| Guia da campanha | Implementado parcialmente | Cinco capítulos com contagem local de concluídas e pendentes. A cobertura e os desbloqueios ainda são parciais. |
| Conteúdos perdíveis | Implementado parcialmente | 14 alertas reais cadastrados. A cobertura e as divergências estão na auditoria. |
| Guia de platina | Implementado parcialmente | Lista completa de PS5 e roteiro em quatro fases. A classificação individual de risco ainda tem lacunas. |
| Acompanhamento de 100% | Implementado parcialmente | Metas reais agregadas com edição validada. Faltam a base de itens individuais e a conferência da fórmula oficial. |
| Fontes, autorização e identificadores do catálogo real | Dependente de informações verificadas | As missões cadastradas têm fontes e IDs independentes. As expansões e a base cartográfica real ainda precisam de verificação e autorização para seus recursos. |
| Autenticação, sincronização, banco e administração | Não implementado | Recursos posteriores ao MVP. |

## Auditoria e preparação

- O reinício pede confirmação, limpa marcações e histórico do projeto e preserva a preferência de spoilers. O formato de armazenamento continua na versão 1.
- A leitura do histórico retém somente os campos previstos. Um componente provisório sem chamadas foi removido. A indicação Alpha e o aviso de afiliação passaram para o layout compartilhado.
- O favicon original usa SVG. Os metadados usam o título de cada rota e a descrição global da Alpha.
- O mapa continua carregado sob demanda no navegador. A revisão de desempenho foi estrutural, sem benchmark de rede ou auditoria Lighthouse.
- A aplicação dispensa variáveis de ambiente. O Git ignora dependências, saídas de build e arquivos de ambiente locais. O repositório permanece privado.
- O teste de Turbopack em modo de produção voltou a esbarrar na porta interna usada para processar CSS neste ambiente. O comando de build permanece em Webpack.
- A importação e a exportação de JSON ficaram fora da Alpha. A importação precisa de uma decisão de produto sobre substituir ou mesclar o progresso, além do tratamento de versões de arquivo.
- A preparação para Vercel está no [README](../README.md#hospedagem-futura-na-vercel). A etapa não inclui deploy.

## Testes executados

| Verificação | Resultado |
| --- | --- |
| Lint | `npm run lint -- --max-warnings 0` passou. |
| Regras de negócio | `npm test` executou 14 casos. Há cobertura de bases vazias, múltiplos indicadores, IDs duplicados ou inválidos, persistência, spoilers, referências do mapa e reinício. |
| Produção | `npm run build` com Webpack passou no Node.js 24.22.3 temporário. As sete rotas e o favicon responderam HTTP 200 no servidor de produção local. |
| Integração em navegador | Playwright com Chromium passou em 1440, 390 e 320 px. Conferi estado inicial vazio, missão no checklist, atividade pelo mapa, indicadores, recarga, filtros, marcadores protegidos e reinício. |
| Acessibilidade e layout | Conferi navegação por teclado, atalho para o conteúdo, foco inicial no botão Cancelar, cancelamento por Escape e ausência de rolagem horizontal nas larguras testadas. |
| Persistência e privacidade local | O cancelamento preservou as marcações. Após confirmar, os indicadores zeraram, o histórico foi limpo e a preferência de spoilers e uma chave de outro aplicativo foram preservadas após recarga. |
| Dependências e credenciais | `npm audit` reportou zero vulnerabilidades conhecidas. A busca por padrões comuns de credenciais e arquivos de chave ou ambiente rastreados não encontrou ocorrências. |

A suíte unitária está versionada. O teste de navegador foi executado com Playwright temporário, sem dependência de navegador no projeto. A validação móvel foi emulada. Não houve teste com leitor de tela, aparelho físico ou infraestrutura da Vercel.

## Validação da Etapa 009

- `npm test` passou com 18 testes, incluindo unicidade dos IDs, integridade de fontes e pré-requisitos, distribuição por capítulo, independência do mapa fictício, cálculo parcial e busca com spoilers ocultos.
- No Chromium, a 1440, 390 e 320 px, foram validados capítulos, busca, filtros combinados, detalhes, links, ocultação no histórico, restauração após recarga e recuperação do checklist demonstrativo anterior. Ao concluir uma principal e uma opcional, o dashboard mostrou 1 de 11 principais cadastradas. As duas marcações novas ficaram na chave real e o progresso demonstrativo permaneceu intacto.
- Lint e build passaram. As sete rotas responderam HTTP 200 no servidor local. A verificação de navegador foi emulada, sem aparelho físico.

## Validação da Etapa 009.1

O catálogo cobre as 91 posições do recorte editorial, com 26 opcionais, 43 secundárias independentes e 28 tarefas adicionais. A divergência sobre a composição completa mantém o percentual real da campanha indisponível. A contagem de concluídas utiliza apenas as principais cadastradas. [Auditoria do catálogo](MISSION-AUDIT.md)

Os IDs publicados na Etapa 009 e as duas chaves de armazenamento foram preservados. Os testes unitários conferem posições por capítulo, unicidade, fontes, pré-requisitos, aliases sob controle de spoilers e independência do mapa fictício.

Lint sem avisos, 19 testes com Vitest e build de produção passaram. No Chromium a 1440 e 320 px, conferi 188 resultados, filtro das 26 opcionais, busca por rótulo alternativo com e sem spoilers, referências protegidas, persistência de IDs já publicados e progresso fictício intacto no dashboard e no mapa. A validação foi local, com larguras emuladas. A cobertura da pesquisa permanece parcial devido aos itens identificados na auditoria e ao acesso indisponível à IGN e ao Eurogamer.

## Etapa 010

Foram adicionados 55 troféus PS5, 35 linhas de conclusão e 14 alertas reais. O armazenamento de conquistas e valores usa `leonida-tracker:achievements` na versão 1. Os IDs e as chaves anteriores são preservados. Consulte as auditorias de [troféus](TROPHY-AUDIT.md), [conclusão](COMPLETION-AUDIT.md) e [perdíveis](MISSABLES-AUDIT.md).

Lint sem avisos, build de produção e 26 testes unitários passaram. No Chromium em 1440, 390 e 320 px, conferi os quatro filtros de troféus, busca com spoiler oculto, referência individual PS5, alternância de alertas, alteração e recarga de metas, vínculo da história ao checklist, saturação da barra acima do mínimo, rejeição de edições inválidas, confirmação manual de troféu e preservação dos dados anteriores. A validação foi local com larguras emuladas, sem conexão com PSN ou teste em aparelho físico.

## Etapa 011 — Catálogo cartográfico e colecionáveis

| Verificação | Resultado em 25/11/2026 |
| --- | --- |
| Lint, testes e build | `npm run lint`, `npm test` e `npm run build` passaram. Os 31 testes do Vitest incluem integridade dos IDs, categorias e coordenadas, conversão dos eixos, afim sintética com referência reservada, agrupamento, busca e reconciliação. |
| Importação | Nova execução com as revisões fixadas preservou os SHA-256 dos três arquivos gerados. Foram lidos 10.104 registros e geradas 5.649 posições. |
| Alinhamento local | `node scripts/calibrate-map.mjs Leonida_Map_Calibration.json` calculou 3,27 px RMS e 4,43 px máximos em quatro áreas costeiras separadas. A calibração mede consistência cartográfica. Precisão individual no jogo e referências de interior permanecem em auditoria. |
| Chromium local | Larguras de 1440, 390 e 320 px. Grade com e sem arquivos selecionados, JPG e calibração carregados localmente, calibração inválida, troca das bases, zoom, agrupamento, arraste com mouse, gesto de pinça emulado, seleção por teclado, filtros, busca e link direto da página de colecionáveis. |
| Integração no navegador | Marcação e recarga, filtro de concluídos, sigilo visual da busca, dos detalhes e dos links diretos, alternância de item único para contagem manual, atualização do dashboard e confirmação/cancelamento do reset com preservação da preferência de spoilers. Sem transbordamento horizontal ou erro de JavaScript nas larguras testadas. |
| Desempenho e distribuição | Catálogo de 1.412.753 bytes e 158.180 bytes em uma medição gzip local. Busca e agrupamento em memória, marcadores restritos à região visível, 30 resultados listados por vez. A imagem é opcional. A versão impressa de 5.775 × 7.900 ficou fora do fluxo. Nenhum benchmark em dispositivo físico foi executado. |

Os tamanhos móveis foram emulados no Chromium com entrada por toque. Safari e iPhone físico não foram testados. O pôster e o JSON de referência permanecem locais e ignorados pelo Git. Consulte as [limitações de calibração](MAP-CALIBRATION.md) e a [auditoria de cobertura](COLLECTIBLES-AUDIT.md).

## Complemento 011.1 — Easter Eggs

- `npm run lint`, `npm test` e `npm run build` passaram. São 35 testes automatizados, incluindo a integridade dos IDs e das fontes, o reaproveitamento de posições existentes, a exclusão de aliases protegidos e a separação das descobertas dos demais indicadores.
- No Chromium em 1440, 390 e 320 px, foram verificados busca e filtros, revelação e ocultação individual, acesso pelo link da galeria, ícone Egg no marcador, marcação e desmarcação, persistência após recarga e reset geral com preservação da preferência de spoilers. A rota direta de um marcador protegido manteve o detalhe oculto. A teoria ficou sem botão de progresso ou de localização.
- Os fluxos da Etapa 011 passaram novamente nas mesmas larguras, incluindo grade, seleção do pôster local, calibração, filtros e reconciliação do progresso de colecionáveis. Safari e aparelho físico ficaram fora desta validação. [Auditoria das descobertas](EASTER-EGGS-AUDIT.md)

## Etapa 011.2 — Carregamento automático do mapa

- Reprodução antes da mudança no Chromium. A requisição final do catálogo retornou HTTP 200. O Leaflet exibiu 11 marcadores em um contêiner de 672 × 425 px. A camada carregou apenas `/maps/grade.svg`. Nenhuma requisição buscava o JPG ou a calibração porque a seleção manual era o único fluxo disponível.
- Depois da correção, o Chromium decodificou o JPG de 2.805 × 3.840 sem clique inicial e exibiu as camadas cartográficas nas capturas de 1440 × 900, 390 × 844 e 320 × 568. A versão de desktop foi aberta por localhost. As duas larguras móveis usaram o IP da rede local a partir do servidor iniciado com `npm run dev -- --hostname 0.0.0.0 --port 3012`. As capturas móveis enquadram o mapa depois de rolar a página. O acesso foi feito no mesmo computador pelo endereço da rede, com viewport móvel emulado.
- Foram verificados zoom, arraste no desktop, busca, marcador de Easter Egg alinhado com a imagem, marcação de colecionável e persistência após recarga no mesmo endereço. Uma resposta 404 simulada para o JPG exibiu o aviso e a grade. A nova tentativa restaurou o pôster.
- `npm run lint`, 38 testes no Vitest e `npm run build` passaram. Em um servidor iniciado com `npm start`, os dois endpoints devolvem 404 mesmo com os arquivos presentes. O JPG, a calibração e as capturas ficam fora do Git.

## Etapa 011.3 — Navegação e curadoria do mapa

- A seleção chamava `setView` com `Math.max(3, map.getZoom())`. Agora selecionar ou marcar um ponto preserva a escala e o centro. A centralização é um comando explícito. O popup tem um painel compacto alternativo no celular e para posições perto das bordas no desktop. O mapa permanece montado ao alterar filtros.
- O Chromium foi usado em 1440, 390 e 320 px. Foram verificados zoom por eventos de roda, arraste por mouse, pinça emulada, aproximação gradual dos grupos, abertura e fechamento de detalhes, clique no fundo, seleção de pontos sobrepostos no limite, tela cheia, busca de estabelecimentos excluídos, persistência das preferências e conclusão de missão no checklist pelo mapa. A escala da imagem foi comparada antes e depois da seleção e da marcação. Trackpad e iPhone físicos ficaram fora da validação.
- Lint, 39 testes automatizados e build de produção passaram. Há um teste de curadoria que preserva os IDs, valida os vínculos das seis missões e distingue pickups, veículos Standout e passagens sob pontes de lugares genéricos. Contagens, fontes e pendências estão na [auditoria do mapa](MAP-AUDIT.md).

## Etapa 011.4 — Organização visual do mapa

- Primeira visita com a base visível e zero marcadores. O painel esquerdo aceita seleção integral ou parcial por grupo, múltiplos grupos, filtro de conclusão e limpeza. As preferências salvas continuam válidas. Um link direto aplica uma seleção temporária para a categoria do ponto, sem sobrescrever as preferências. A proteção de spoilers vale também para links diretos e contadores.
- Marcadores menores usam os ícones e cores do registro de categorias. Um selo de conclusão preserva a cor original. Grupos homogêneos recebem essa cor e os mistos usam tom neutro. O painel mobile abre por um botão sobre o mapa. Filtros recolhidos deixam a área do mapa livre.
- Comparação de referências: State of Leonida retornou HTTP 403 e o MapGenie bloqueou a consulta automatizada. A organização foi implementada a partir dos requisitos da etapa.
- Lint, 40 testes automatizados e build de produção passaram. No Chromium, conferi as larguras de 1440, 390 e 320 px, a base limpa, seleção individual e múltipla, subcategorias, cores e ícones, recolhimento do painel, estado encontrado e pendente, limpeza, recarga, link direto, popup sem mudança de zoom e rolagem por roda. A limpeza preservou a descoberta marcada. Trackpad e celular físicos ficaram fora da validação desta etapa.

## Etapa 011.5 — Interface cartográfica própria

- Chromium em 1440 × 900, 390 × 844 e 320 × 568. Confirmei um único menu, ausência de checkboxes na navegação, mapa limpo na abertura e na recarga mesmo com preferências antigas, seleção exclusiva por categoria/subcategoria, busca, links diretos, popup no desktop e painel no celular. O retorno à visão geral do site abre novamente a navegação do dashboard.
- Inspecionei as capturas da base e dos detalhes. O território útil coube na visão geral, sem moldura branca, distorção ou rolagem vertical da página. Comparei a proporção do JPG e a posição de uma descoberta nas três larguras. O recorte é de exibição e mantém a transformação original.
- Em Chromium, conferi roda, evento de roda com modificador de trackpad, pinça de toque emulada, restauração da vista e tela cheia. A seleção de ponto não alterou o zoom. Trackpad e celular físicos ficaram fora desta etapa.
- Lint, 41 testes automatizados e build passaram. O JPG, a calibração local e as capturas permanecem fora do commit.

## Etapa 011.6 — Lista de agrupamentos e integridade dos dados

- Lint, 45 testes automatizados e build passaram. Os testes novos verificam agrupamentos em zoom baixo, intermediário e máximo, pontos coincidentes, exclusão de membros após filtros, contagem única de missões e reclassificação que preserva IDs e trilhas de progresso.
- No Chromium em 1440, 390 e 320 px, clicar em agrupamento e abrir cada opção preservou as coordenadas da vista e a escala. Recalibration e Home Sweet Home puderam ser abertas separadamente na mesma posição. O botão Voltar à lista restaurou os membros, e Aproximar região alterou o zoom apenas por solicitação explícita.
- As contagens de missão exibiram 188 cadastradas, 37 com posição, 151 sem posição e 0 ou 37 visíveis conforme a preferência de spoilers, no grupo completo. A conclusão de Home Sweet Home no mapa persistiu e abriu marcada na ficha individual. O clique em marcador individual de Easter Egg manteve a vista.
- As capturas de listas e marcadores foram conferidas em desktop e celular emulado. A tabela individual contém 188 IDs. A estatística de categorias distingue posições e itens rastreáveis. [Auditoria dos dados](MAP-DATA-AUDIT.md)

## Etapa 011.7 — Mapa de exploração

- Chromium com pôster e calibração locais, em 1440 × 900, 390 × 844 e 320 × 568. A abertura mostrou a imagem com zero marcadores. Navegação móvel com toque emulado e sem rolagem horizontal.
- Seleção direta de Flamingos, Smash ’N’ Grabs e Veículos especiais. Conferidos 54, 33 e 108 pontos nas respectivas linhas. Ícones e cores distintos, seleção simultânea e limpeza sem mudança de vista.
- Clique em agrupamento abriu a lista. Seleção da lista abriu a ficha, com fonte e relação com a meta, sem alterar a vista. A ficha permitiu marcar o ponto, voltar à lista e ocultar a marcação com **Ocultar encontrados**.
- A mesma marcação permaneceu após recarregar e apareceu em Colecionáveis. O link legado para uma missão principal não ativou marcador. O link de Easter Egg permaneceu oculto enquanto spoilers estavam desligados e abriu a ficha quando autorizados.
- O Chromium recebeu evento de rolagem com modificador equivalente à pinça do trackpad. A escala aumentou e permaneceu ao ativar uma camada. O teste de gesto físico depende do hardware.
- Capturas locais em três tamanhos de tela, incluindo mapa limpo, camadas combinadas e ficha de ponto. Os arquivos de imagem e calibração do pôster estão ignorados pelo Git.
- ESLint, 46 testes automatizados em 9 arquivos e build de produção passaram.
