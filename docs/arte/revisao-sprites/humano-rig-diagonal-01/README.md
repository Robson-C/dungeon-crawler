# Humano · corrida diagonal inferior compartilhada

[Visor](comparar.html) · [Original](originais.png) · [Sem espada](figuras-fundo.png) · [Com espada](armados-fundo.png) · [Marcos](guia-fundo.png) · [Espelhos a 50%](escala.png) · [Lento](lento.gif)

Prova de conceito isolada, aguardando avaliação. A prévia 03 anterior foi reprovada por encurtamento e perda de espessura da perna levantada. O teste anterior garantia isolamento do quadro, mas não as proporções. Não usar essa pintura como referência de anatomia.

## Reuso e limites

O gerador usa o comprimento de coxa e canela do guia humano 02, alvos próprios por fase e cinemática inversa. Quatro poses em 500 ms. As classes usam os mesmos pontos 3D em movimento.json, incluindo ajustes de abertura das pernas na passagem. A recuperação de cada lado tem alvos distintos para legibilidade da diagonal. O mesmo gerador desenha volumes com profundidade e materiais de couro ou metal. Os troncos originais são sobrepostos sem deformação, com recortes e mão ajustados por classe. Não há transferência de braço, capa ou tronco. O visor desenha a espada inicial com a escala do jogo. A prova não substitui uma pintura integral final.

## Revisão

- Ambas sem arma, 3:1 e 3:3 alternam a perna estendida. No 3:2 a canela e a bota recolhida estão visíveis e a outra bota sustenta a figura. No 3:4 a canela recua perto da perna de apoio. O contato visual dos joelhos e a forma da joelheira ainda merecem avaliação.
- No ciclo 1→2→3→4→1, cada perna recolhe, avança e recebe peso. Os quatro desenhos não demonstram sozinhos ausência de deslizamento entre amostras. A câmera é fixa.
- Cabeça, expressão, capa, ombros e mãos vêm do atlas de cada classe. A mão do Guardião percorre um arco maior em 3:3→3:4. A dobra da cintura e a iluminação das pernas, sobretudo do couro, ainda se distinguem da pintura. Não extrapolar a outras classes.
- Inspeção das pranchas com e sem espada, marcos, redução e espelhos. Sem navegador ou partida. A avaliação de fluidez e estética fica aberta.

Executar com Node na pasta, em ordem, gerar.cjs, testar.cjs e visor.cjs. Os testes medem coxa 58, canela 59 e sola 37 em espaço local, rejeitam três adulterações e verificam alternância e apoio, 96 renderizações, GIFs e 22 hashes. O visor passou 24 ciclos em DOM simulado e Canvas. Resultados em validacao.json. Nenhum teste atribui aprovação artística. Sem instalação ou dependência no jogo.
