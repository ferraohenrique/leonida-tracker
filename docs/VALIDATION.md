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
| Platina real | Dependente de informações verificadas | Confirmar a lista de troféus do PS5 e os requisitos da platina. |
| 100% real | Dependente de informações verificadas | Confirmar a base completa e as regras de conclusão dentro do jogo. |

## MVP publicável

| Requisito | Classificação | Evidência ou pendência |
| --- | --- | --- |
| Mapa interativo e filtros | Implementado e validado | Zoom, arraste, seleção e filtros sobre base fictícia original. A cobertura de Leonida depende de uma base autorizada e de pontos verificados. |
| Missões principais e secundárias | Implementado parcialmente | Lista e acompanhamento funcionam com 14 entradas verificadas. As demais missões ainda precisam ser confirmadas e cadastradas. |
| Guia da campanha | Implementado parcialmente | Cinco capítulos com contagem local de concluídas e pendentes. A cobertura e os desbloqueios ainda são parciais. |
| Conteúdos perdíveis | Dependente de informações verificadas | Há exemplo com prazo e controle de spoilers. Faltam confirmação dos itens, condições e impactos reais. |
| Guia de platina | Implementado parcialmente | Guia e checklist demonstrativos. Faltam os troféus e requisitos verificados. |
| Acompanhamento de 100% | Implementado parcialmente | Checklist e indicador demonstrativos. Faltam requisitos reais e uma base de cálculo completa. |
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
