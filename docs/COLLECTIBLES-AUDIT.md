# Auditoria de colecionáveis e atividades

Consulta de 25/11/2026. Quantidades de referência herdadas da [auditoria de 100%](COMPLETION-AUDIT.md). O catálogo é comunitário e uma posição rastreável representa a confirmação manual do jogador. Uma categoria pode atingir a meta mínima com menos itens que o total disponível no jogo.

| Categoria | Meta mínima | Total de referência disponível | Posições rastreáveis | Cobertura |
| --- | ---: | ---: | ---: | --- |
| Acrobacias | 300 | 397 | 398 | Divergente. Supera a referência em um registro. |
| Smash ’N’ Grabs | 34 | 35 | 33 | Parcial. A meta ainda exige a contagem manual para alcançar 34 com este recorte. |
| Locais WAiNK | 100 | Sem total consolidado | 88 | Parcial. Há pontos informativos sem confiança declarada. |
| Cestas de basquete | 90 | 100 | 100 | Cobertura numérica na fonte comunitária. Posições em auditoria. |
| Contrarrelógios de drone | 42 | 42 | 42 | Cobertura numérica na fonte comunitária. Posições em auditoria. |
| Meditações | 15 | 18 | 0 | Pontos informativos sem evidência de confiança declarada. Introdução e critérios têm divergência. |
| Flamingos | 100 | 125 | 0 | Fonte primária declara a categoria, mas os feeds auditados não trouxeram registros elegíveis. |
| Cartas, pacotes, garrafas, meteoritos, tesouros e revistas | Conforme requisito relacionado | Abrangência em auditoria | 333 em conjunto | Acompanhamento individual independente. Uma carta coletada não equivale a um conjunto de cartas. |

Nenhuma categoria foi considerada completa em evidência de posição. O número de pontos por categoria, inclusive os informativos, aparece na [auditoria do mapa](MAP-AUDIT.md).

As metas aceitam a contagem manual existente por padrão. A seleção **Usar itens do mapa** pede confirmação e passa a calcular a cardinalidade do conjunto de IDs marcados. O valor manual permanece no navegador e volta a valer se o usuário reativá-lo. Troféus PS5 conservam confirmação própria. Os pontos informativos não contam para progresso.

As seções de missão e troféus usam os mesmos IDs e chaves de armazenamento anteriores. O reset real apaga marcações de missões, troféus, metas, itens e histórico real mediante confirmação. O reset demonstrativo permanece separado e a preferência global de spoilers é preservada nos dois casos.


## Atualização 011.6

A revisão identificou 54 posições de flamingos classificadas como pacotes no arquivo de origem. O mapa e a página de colecionáveis passaram a classificá-las pela identificação explícita no nome do registro. Os IDs e as marcações existentes foram preservados. Um registro pode agrupar mais de um item e a meta de 100% ainda usa a contagem manual para flamingos. [Auditoria dos dados](MAP-DATA-AUDIT.md)
