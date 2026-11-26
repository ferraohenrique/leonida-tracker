# Roteiro de desenvolvimento

Cada etapa começa com autorização do responsável pelo projeto. A sequência abaixo é uma proposta e pode ser ajustada conforme o aprendizado e a disponibilidade de informações verificadas.

| Etapa | Entrega e confirmação |
| --- | --- |
| 001 — Documentação inicial | Verificar a pasta e as versões locais de Node.js, npm e Git. Criar README, AGENTS, PRD e roteiro. |
| 002 — Ambiente e base do projeto | Verificar a compatibilidade da versão local do Node.js com a versão escolhida do Next.js. Após autorização, criar a base com App Router, TypeScript, React e Tailwind CSS, inicializar o Git local e confirmar que a aplicação abre no navegador. |
| 003 — Repositório privado no GitHub | Sincronizar a branch main e preservar o histórico local. |
| 004 — Fundamentos web e estrutura visual | Montar a navegação e o dashboard responsivo com indicadores demonstrativos, páginas provisórias e espaço para o controle de spoilers. |
| 005 — Primeira versão de desenvolvimento | Conectar o dashboard ao checklist e implementar o salvamento local e controle manual de spoilers. Testar com exemplos fictícios identificados. |
| 006 — Guias e conteúdos perdíveis | Estruturar guias de missões, campanha, perdíveis, platina e requisitos de 100% com exemplos identificados. Incorporar conteúdo real quando houver informações oficiais suficientes para verificá-lo. |
| 007 — Mapa interativo e filtros | Integrar Leaflet com base cartográfica própria ou autorizada. Vincular pontos às entradas, testar filtros e conferir a navegação por toque e teclado. |
| 008 — Alpha demonstrativa | Validar os fluxos do PRD com dados fictícios, revisar a interface e preparar a hospedagem. A publicação depende de autorização. |
| 009 — Missões reais e campanha | Cadastrar missões verificadas, agrupar pelos cinco capítulos e acompanhar a cobertura e o progresso parcial. |
| 010 — Troféus, platina, perdíveis e 100% | Verificar e incorporar os requisitos reais. |
| 011 — Mapa real e pontos de interesse | Integrar catálogo comunitário, colecionáveis e calibração. Grade disponível em qualquer ambiente, com sobreposição calibrada ao selecionar o JPG e as referências locais. Os pontos do jogo continuam em auditoria. |
| 011.1 — Easter Eggs | Galeria e camada de mapa com posições auditadas, revelação individual e progresso independente. |
| 011.2 — Carregamento do mapa | Pôster e calibração carregados automaticamente em desenvolvimento. A grade explica falhas e serve como alternativa em produção. |
| 011.4 — Organização visual do mapa | Base limpa na primeira visita, painel lateral, filtros sob demanda e identidade visual por categoria. |
| 011.5 — Interface cartográfica própria | Navegação por categoria única, mapa em tela inteira e recorte visual do pôster com coordenadas preservadas. |
| 011.6 — Integridade cartográfica | Lista de agrupamentos em qualquer escala, auditoria de 188 missões, vínculos por ID e revisão de categorias. |
| 011.7 — Mapa de exploração | Combinar camadas específicas, ocultar encontrados, preservar a vista e manter missões principais e tarefas comuns nos guias. |
| 012 — Refinamento visual | Revisar a interface com os dados reais. |
| 013 — PostgreSQL e Supabase | Preparar o banco e a migração dos dados. |
| 014 — Autenticação e sincronização | Vincular o progresso a contas e sincronizar dispositivos. |
| 015 — Painel administrativo | Criar fluxos administrativos para o catálogo. |
| 016 — Validação final e publicação | Validar o MVP com a base real e publicar somente após autorização. |

## Condições para o MVP publicável

A Alpha valida o funcionamento da interface com dados fictícios. Para o MVP publicável, ainda é necessário confirmar e registrar as fontes das missões e da campanha, as condições dos perdíveis, os requisitos de platina e dos 100% e os pontos e a base cartográfica correspondentes. Consulte a [validação dos requisitos](VALIDATION.md).
