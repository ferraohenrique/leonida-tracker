# Coordenadas e calibração

Os sistemas envolvidos usam planos bidimensionais. Coordenadas geográficas medem latitude e longitude na Terra. Aqui, o ponto é uma posição no mapa do jogo, como um par de números em um objeto Java.

## Sistemas

1. As coordenadas de jogo `gx` e `gy` são convertidas por `x = (gx + 16384) / 32` e `y = (16384 - gy) / 32`. O catálogo Open publica os valores já convertidos, em um quadrado de 1024 unidades. O GTADB armazena as coordenadas do jogo no vetor da ficha. Os valores originais ficam no catálogo normalizado.
2. A origem da grade do projeto fica no canto superior esquerdo. X cresce para a direita e Y para baixo. O Leaflet `CRS.Simple` recebe sua posição em ordem `[-y, x]`, com eixo vertical invertido para refletir a convenção da biblioteca. Um SVG ocupa o retângulo de 1024 × 1024 na camada inferior.
3. A origem do JPG fica no canto superior esquerdo em pixels. A imagem esperada mede 2.805 × 3.840. Para exibir pins sobre ela, primeiro deve-se ajustar a transformação `u = ax + by + c` e `v = dx + ey + f`. Essa transformação afim permite cisalhamento, rotação, translação e escalas diferentes por eixo.

## Verificação entre bases comunitárias

Foram encontrados 1.020 lugares com o mesmo ID e as duas coordenadas disponíveis. A cada cinco pares, o primeiro foi reservado para validação. Os outros 816 pares ajustaram o modelo afim. Os 204 pares separados mediram erro RMS de 0,3182 e máximo de 2,6751 unidades. A conversão direta documentada obteve RMS de 0,3082 e máximo de 2,5855 nas mesmas referências, por isso foi usada no catálogo. Os 204 locais são independentes do ajuste, mas as duas coleções compartilham a origem desses registros. O erro mede consistência de sistemas. Ele não certifica a posição no jogo.

Entre os maiores resíduos do ajuste afim aparecem L830, L544, L881, L305, L273 e L409. O importador recalcula os resultados em cada execução e gera o relatório. A tolerância de quatro unidades sobre a amostra evita importar uma revisão incompatível sem reauditoria.

## Pôster oficial e medição local

A cópia indicada não estava na pasta inicial nem nos anexos. O JPG de 2.805 × 3.840 e aproximadamente 2,11 MB foi obtido da galeria oficial e guardado na raiz, fora do Git. O pacote oficial para impressão contém um JPG de 5.775 × 7.900, com 46.690.654 bytes. A versão de referência menor precisa de cerca de 41 MiB decodificada em RGBA, comparada a cerca de 174 MiB da versão impressa. A versão menor foi selecionada para o navegador e carregada sob demanda em uma camada de imagem inteira. [Galeria oficial](https://www.rockstargames.com/VI/media/artwork-wallpapers)

Treze janelas de 33 × 33 unidades de costa foram usadas como controles: Zephyr Islands, Draper Island, Frampton Islands, Washington Beach, Mile Zero, Catalan Key, Wild Hog Point, Millport, Bobcat Key, Featherstone, Corsair Key, oeste de Draper e Little Hardin. A análise local comparou a máscara terra/água do JPG com a costa publicada pelo Open GTA 6 Map. Para cada janela, a melhor translação local definiu o centro de referência em pixels. Uma área candidata que se sobrepunha à validação foi retirada do ajuste. A costa do Open já usa o pôster em seu processo, então esta é uma medição de registro cartográfico, com áreas fora do ajuste. Ela não é evidência independente da localização dos pontos no jogo.

| Área reservada | Resíduo afim |
| --- | ---: |
| Belpoint | 2,05 px |
| Waning Sands | 4,43 px |
| Key Lento | 1,90 px |
| Port Vice City | 3,92 px |
| **Erro RMS da validação** | **3,27 px** |

O erro máximo nas áreas reservadas foi 4,43 px. Nos controles o RMS foi 5,42 px e o máximo, 16,46 px. O modelo de escala uniforme com translação calibrada nas áreas de treino também foi avaliado. Ele obteve RMS de 2,83 px e máximo de 4,00 px nas mesmas áreas, uma diferença pequena para esta amostra. A interface aceita uma calibração afim local para manter o procedimento genérico, com tolerância operacional de 12 px RMS e 20 px máximos no conjunto de validação. Uma amostra costeira não mede erros de pistas e cruzamentos no interior. O mapa mantém a classificação de posições aproximadas ou sem confirmação.

Com o JPG e o JSON na raiz, execute `npm run dev` e abra **Mapa interativo**. A aplicação valida a calibração e as dimensões antes de exibir o pôster. A rota de desenvolvimento lê apenas os dois nomes definidos e retorna 404 em produção. Em **Visualizar pôster local**, ainda é possível selecionar um par de arquivos manualmente. O JPG e o JSON de calibração local são ignorados pelo Git. A imagem mantém as proporções e os créditos da Rockstar Games. A validade dos pares se aplica à resolução e versão da imagem verificadas. O JPG para impressão precisa de nova medição antes de uso.

Para reproduzir o cálculo com o JSON local, execute `node scripts/calibrate-map.mjs Leonida_Map_Calibration.json`. O arquivo contém listas `control` e `validation`. Cada registro tem `id`, `map: { x, y }` em unidades da grade e `image: { x, y }` em pixels. Se medir uma nova versão, use referências distribuídas pelo mapa e no mínimo três áreas reservadas. Compare novas referências do interior, como cruzamentos, terminais de aeroporto e pontes, antes de classificar posições como precisas. Os dados auxiliares de costa usados para a medição local ficaram fora do projeto.

## Etapa 011.5 — Recorte visual

A cópia padrão de 2.805 × 3.840 usa um recorte de exibição medido na imagem original. O retângulo útil vai de x = 93 a x = 2712 e de y = 94 a y = 3747, com o limite direito e o inferior exclusivos. A camada continua ancorada no retângulo original de 2.805 × 3.840. Apenas o enquadramento e os limites de navegação passam a usar o retângulo útil. A transformação afim continua produzindo coordenadas no JPG original, então o recorte não desloca os marcadores. O arquivo de imagem permanece intacto e local. Uma imagem selecionada manualmente conserva a moldura e os limites originais.
