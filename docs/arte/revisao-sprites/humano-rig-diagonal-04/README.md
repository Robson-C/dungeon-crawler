# Humano · corrida diagonal · prévia 04

[Comparador](comparar.html) · [Pintura, 03 e 04](painel.png) · [Corrida](corrida.gif) · [Câmera lenta](lento.gif) · [Com espada](armados-fundo.png) · [Espelhos a 50%](escala.png)

Prévia isolada em avaliação. As poses originais servem para comparar pintura. O movimento aprovado vem da 03. O seletor conserva o quadro ao trocar a referência.

## Acabamento

O módulo materiais.cjs calcula a luz, o desgaste, as dobras, os rebites e as costuras no espaço de cada segmento. As sombras usam diferenças locais de profundidade. O gerador controla as paletas das classes, os reflexos das placas e o pigmento na capa, bolsa e ombreira. O mesmo módulo atendeu às duas classes. Novas classes ainda exigem avaliar os materiais e as camadas próprias.

Inspeção das duas fileiras sem arma, com espada e reduzidas nos dois sentidos. A capa acompanha a gola, os dois punhos ficam visíveis e a bota recolhida mantém a forma nas passagens 3:2 e 3:4. O couro e o tecido ficaram mais próximos do original. A bota, as luvas e a joelheira ainda têm volumes mais regulares. O metal das pernas está mais fosco que a referência. Sem aprovação visual do jogador nesta etapa.

## Reprodução

Na pasta, executar com Node gerar.cjs, testar.cjs, painel.cjs e visor.cjs. Mantidos os arquivos da 03, inclusive a referência de poses e as folhas para comparar o canal alfa. As cores das camadas mudam de propósito. Os testes comparam o contorno de cada camada de membros, as coordenadas das articulações e da capa, a empunhadura e o canal alfa de cada pixel das folhas finais contra a 03. As duas animações têm quatro quadros em 500 ms e 2 s, respectivamente.

Passaram 95 hashes de fontes e referências, 32 amostras de visibilidade das mãos, cinco mutações negativas, 96 renderizações e 36 ciclos no visor em DOM simulado e Canvas. Sem navegador ou partida manual. Sem alteração do jogo, integração ou publicação.
