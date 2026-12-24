# Humano · prova 02 · braços e mãos

[Comparador](comparar.html) · [Corrida](corrida.gif) · [Câmera lenta](lento.gif) · [Sem arma](figuras-fundo.png) · [Com arma](armados-fundo.png) · [Guia](guia-fundo.png) · [Redução e espelhos](escala.png)

Pernas da [01](../humano-rig-diagonal-01/README.md) aprovadas pelo jogador. Braços da 02 em avaliação. Somente arquivo de estudo, sem ativação. O seletor de braços antigos usa a folha da 01 com as mesmas pernas.

## O que mudou

Na 01 o recorte do Guardião encobria a mão armada em 3:2 e a mão livre já não aparecia no tronco fonte de 3:3. Na 02 a trajetória em bracos.json é compartilhada. Braço de 36 e antebraço até o centro da mão de 40 em espaço local. A palma armada posiciona a espada e a mão cobre o cabo. A mão livre segue o outro braço, atrás do tronco. Verde indica o braço armado e dourado o livre. O recorte do tronco e a capa de cada classe partem de uma pose fixa com deslocamento vertical e preenchimento local da cintura. Isso reduz o balanço da capa. O encaixe da ombreira e a transição para o couro são provisórios.

## Revisão

Sem guias, nas duas classes a mão armada avança em 3:1, baixa em 3:2, recua em 3:3 e retorna por 3:4. A livre aparece junto à lateral em 3:1, sai em 3:2, avança em 3:3 e retorna em 3:4. Parte do braço mais distante fica atrás do tronco. O punho reaparece à frente da cintura nas passagens. Conferidos rosto, gola, ombros, cintura, joelhos e botas nas pranchas, inclusive redução com e sem arma e espelhos. A textura dos volumes difere da pintura, especialmente no ombro do Aventureiro. Aprovação artística e fluidez pendentes.

Na pasta, executar em ordem com Node gerar.cjs, testar.cjs e visor.cjs. O gerador usa o código preservado da 01 para comparar os oito buffers RGBA das pernas antes da composição. O movimento das pernas também é idêntico. As 32 amostras de mão com e sem espada comparam a área de 17 × 17 ao redor da palma com uma renderização omitindo aquele braço. Mínimo observado de 245 pixels diferentes entre 289. Isso testa visibilidade local, não a anatomia dos dedos. Evidências em pernas.json, visibilidade.json e validacao.json. 44 hashes conferidos, cinco mutações negativas, 96 renderizações e 24 ciclos no visor em DOM simulado e Canvas. Sem navegador ou partida.
