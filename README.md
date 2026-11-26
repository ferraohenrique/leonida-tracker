# Leonida Tracker

O Leonida Tracker é um projeto de aprendizado e portfólio para criar uma plataforma web não oficial de acompanhamento de progresso em GTA VI no PS5. A interface será em português brasileiro, adaptada para computador e celular, com tema escuro e detalhes em rosa, roxo e laranja.

## O que a plataforma pretende oferecer

- Dashboard com indicadores separados para campanha, platina e conclusão de 100% do jogo.
- Guia de missões principais e secundárias organizado conforme a estrutura confirmada da campanha.
- Checklist de atividades, mapa interativo e identificação de conteúdos perdíveis confirmados.
- Guia de troféus e platina, com controle manual de spoilers.
- Salvamento local do progresso no início e suporte a contas em uma fase posterior.

## Marcos do produto

- **Primeira versão de desenvolvimento** inclui dashboard, checklist, salvamento local e controle manual de spoilers. Pode usar exemplos identificados como fictícios.
- **MVP publicável** inclui também mapa interativo com filtros, missões principais e secundárias, guia da campanha, conteúdos perdíveis, guia de platina e acompanhamento de 100% do jogo. O mapa e o guia de platina são essenciais para a publicação.

## Tecnologias previstas

| Tecnologia | Papel no projeto |
| --- | --- |
| Next.js com App Router | Organizar as páginas e estruturar a aplicação web. |
| React | Montar a interface com componentes reutilizáveis. |
| TypeScript | Verificar tipos durante o desenvolvimento, de forma semelhante à checagem feita pelo compilador Java. |
| Tailwind CSS | Definir estilos e adaptar a interface a diferentes tamanhos de tela. |
| Leaflet e React Leaflet | Renderizar a base cartográfica e conectar a navegação ao React. |
| Lucide React | Fornecer ícones para a interface. |
| Git e GitHub | Registrar o histórico do código e hospedar o repositório quando autorizado. |
| PostgreSQL e Supabase | Oferecer banco de dados e serviços de autenticação em etapas posteriores. |

## Estado atual

A **Alpha** combina o catálogo demonstrativo original com uma seleção verificada de missões de GTA VI. Em **Missões** e **Guia da campanha**, acompanhe as entradas reais agrupadas pelos cinco capítulos. O indicador real usa somente as principais cadastradas e apresenta uma contagem parcial. A platina no PS5 e as 35 metas de 100% têm acompanhamento real por confirmação manual. O mapa e a página de colecionáveis usam um catálogo comunitário auditado, com a ilha fictícia disponível no modo demonstrativo. O MVP publicável depende do catálogo verificado, dos requisitos reais de progresso e de uma base cartográfica correspondente e autorizada.


A Etapa 005 conecta o dashboard a um catálogo fictício. Use **Missões**, **Guia da campanha**, **Guia de platina** e **Conclusão 100%** para marcar entradas e conferir o resultado nas barras e nas atividades recentes. Os percentuais demonstrativos usam esse catálogo. Nas rotas de missões e campanha, abra **Guia e checklist demonstrativos** para acessar as marcações anteriores.

A Etapa 006 acrescenta guias demonstrativos para missões, campanha, perdíveis, platina e 100%. Cada nota fictícia é identificada na interface. O modelo exige uma referência para futuras notas verificadas. As notas são independentes das marcações do checklist e a cobertura real depende de informações oficiais suficientes.

A Etapa 007 acrescenta um mapa interativo com base SVG fictícia, filtros e uma lista acessível de pontos. O mapa compartilha as marcações com o dashboard e os checklists.

Em **Visão geral**, escolha **Reiniciar progresso real** ou abra **Modo demonstrativo** para reiniciar somente as marcações de exemplo. Os dois fluxos pedem confirmação e preservam a preferência de spoilers.

A Etapa 010 inclui 55 troféus de PS5, 35 metas de conclusão e 14 alertas de perdíveis. A platina conta os outros 54 troféus, e a proporção de 100% na interface mede as metas cumpridas no checklist. As novas marcações usam a chave versionada `leonida-tracker:achievements`. O troféu sempre depende da confirmação manual.

O botão de spoilers no cabeçalho começa com os detalhes ocultos. A preferência altera o que aparece na interface. Os textos do catálogo continuam disponíveis no código recebido pelo navegador.

O navegador guarda os IDs concluídos, a preferência de spoilers e até oito ações recentes na chave `leonida-tracker:progress`, no formato versão 1. Reabra o mesmo endereço no mesmo perfil do navegador para retomar as marcações. As missões reais usam a chave independente `leonida-tracker:mission-progress`, também na versão 1. Os IDs estáveis podem ser usados futuramente como chaves do catálogo e referências das marcações no PostgreSQL. Se o navegador bloquear o armazenamento, a interface continua funcionando durante a sessão atual e avisa se uma gravação falhar.

- [Instruções para agentes](AGENTS.md)
- [Requisitos do produto](docs/PRD.md)
- [Roteiro de desenvolvimento](docs/ROADMAP.md)
- [Validação dos requisitos e testes](docs/VALIDATION.md)
- [Fontes, divergências e cobertura das missões](docs/SOURCES.md)

## Executar localmente

O projeto foi preparado com Node.js 26 LTS e npm. Na raiz do repositório, execute:

```sh
npm ci
npm run dev
```

`npm ci` instala as versões registradas no arquivo de dependências travadas. Abra [localhost:3000](http://localhost:3000) e use `Ctrl+C` no terminal para encerrar o servidor.

Antes de compartilhar uma alteração, rode as verificações abaixo:

```sh
npm run lint -- --max-warnings 0
npm test
npm run build
npm start
```

`npm test` executa os testes unitários com Vitest. `npm run build` gera o produto para produção e `npm start` serve esse resultado localmente. Encerre o servidor de desenvolvimento antes de iniciar o de produção na mesma porta. O desenvolvimento usa Turbopack. O build mantém Webpack porque o ambiente local bloqueia uma porta interna usada pelo Turbopack no processamento de CSS.

## Hospedagem futura na Vercel

Quando a publicação for autorizada, importe o repositório privado no painel da Vercel com a integração do GitHub. Use a raiz do repositório, o preset Next.js, a branch `main` para produção, Node.js 24.x e o comando de build `npm run build`. Esta Alpha dispensa variáveis de ambiente. Valide as rotas, o favicon, o mapa e a persistência no endereço gerado antes de compartilhar o link. O progresso local fica vinculado ao endereço do site e ao perfil do navegador.

A importação pode iniciar um deploy automaticamente. Configure a proteção de acesso de acordo com quem deve poder abrir a URL. A visibilidade do repositório e a do endereço publicado são configurações distintas.

- [Integração entre Vercel e GitHub](https://vercel.com/docs/git/vercel-for-github)
- [Versões do Node.js na Vercel](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

## Base cartográfica e pontos

- A base original fica em `public/maps/ilha-demonstrativa.svg`. Para substituí-la por um recurso autorizado, atualize o caminho, as dimensões, o nome e o texto alternativo em `mapBase`, no arquivo `src/map/points.ts`. Revise as coordenadas dos pontos ao trocar a base.
- Adicione cada ponto em `src/map/points.ts`, com um `id` próprio e um `entryId` já cadastrado no catálogo. O título, a descrição, a categoria e o progresso vêm da entrada associada. Use `kind: "demo"` para exemplos e inclua a fonte ao cadastrar um ponto verificado.
- As coordenadas são medidas a partir do canto superior esquerdo do SVG. `x` cresce para a direita e `y` para baixo. O Leaflet recebe `[-y, x]` em `CRS.Simple`, com limites derivados das dimensões da imagem.
- Marque `locationSpoiler` se o próprio local revelar informação. Com spoilers ocultos, esse ponto fica fora do mapa, da lista e da contagem. Essa proteção atua na interface. Os dados do mapa continuam no código recebido pelo navegador.


## Mapa e colecionáveis

Em **Mapa interativo**, pesquise por nome, categoria ou região, selecione um ponto e marque os itens rastreáveis. **Colecionáveis** reúne cobertura e metas de referência. Em **Conclusão 100%**, escolha por meta entre contagem manual e itens únicos do mapa. As duas contagens ficam salvas e a troca é reversível.

Em desenvolvimento, **Mapa interativo** abre automaticamente o pôster se `Leonida_Map_Poster.jpg` e `Leonida_Map_Calibration.json` estiverem na raiz do projeto. Se algum arquivo estiver ausente ou inválido, confira a mensagem acima da grade e tente novamente. **Visualizar pôster local** aceita uma seleção manual avançada. O servidor de produção usa a grade por padrão. Os dois arquivos locais são ignorados pelo Git. Consulte os procedimentos de [importação e auditoria](docs/MAP-AUDIT.md), [calibração do pôster](docs/MAP-CALIBRATION.md), [colecionáveis](docs/COLLECTIBLES-AUDIT.md) e [créditos das fontes](docs/THIRD-PARTY-LICENSES.md).

## Easter Eggs

Em **Easter Eggs**, explore a galeria por subcategoria, confirmação e estado de descoberta. Com os spoilers ocultos, cada cartão pode ser revelado individualmente durante a navegação. O mapa reúne os itens com posição verificada e o dashboard exibe um contador independente. O reset de progresso real inclui as descobertas registradas. [Fontes, coordenadas e pendências](docs/EASTER-EGGS-AUDIT.md)


### Testar pela rede local

Execute `npm run dev -- --hostname 0.0.0.0` para permitir conexões de outro dispositivo na sua rede. Nesse dispositivo, abra o endereço IP do computador na porta exibida e vá para `/mapa`. O servidor de desenvolvimento fornece os dois arquivos locais a quem tiver acesso a essa instância. Use uma rede de confiança.

### Navegar no mapa

O mapa abre com a base cartográfica e nenhuma camada ativa. Use o menu à esquerda para combinar tipos específicos, como **Flamingos**, **Smash ’N’ Grabs** e **Veículos especiais**. No celular, abra **Categorias** sobre o mapa. **Limpar mapa** desativa as camadas e restaura os filtros sem alterar a vista. Também é possível ocultar encontrados ou mostrar só pendentes. Links diretos para pontos disponíveis ativam a camada correspondente, respeitando a preferência de spoilers.

Use os botões de zoom, a roda sobre o mapa, a rolagem do trackpad ou a pinça em telas de toque. A seleção mantém a escala. Um agrupamento abre a lista de pontos em qualquer zoom. **Aproximar região** e **Centralizar ponto** alteram a vista quando acionados. A importação manual e os créditos ficam em **Opções do mapa**.

O mapa prioriza exploração. O catálogo de missões e seu progresso continuam em **Missões** e **Guia da campanha**. A contagem no menu descreve posições cadastradas na base em uso e considera a preferência de spoilers. Um ponto pode conter mais de um item ou se relacionar a várias metas. [Curadoria, fontes e cobertura](docs/MAP-DATA-AUDIT.md#etapa-0117--mapa-de-exploração)
