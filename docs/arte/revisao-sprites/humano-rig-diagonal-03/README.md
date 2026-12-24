# Humano · diagonal inferior · prévia 03

[Comparar com a 02](comparar.html) · [Corrida](corrida.gif) · [Câmera lenta](lento.gif) · [Sem espada](figuras-fundo.png) · [Com espada](armados-fundo.png) · [Reduções e espelhos](escala.png)

Estudo isolado. Os quatro desenhos usam a passada e os braços da 02. O Aventureiro ganhou dobras sobre a manga, ligadas ao fecho. No Guardião, as placas sobrepostas giram com a fase do braço. A capa é desenhada em camadas atrás do corpo, com onda periódica defasada ao longo do tecido, um atraso adicional no Guardião e limite de queda da barra. O efeito de inércia é desenhado para esse ciclo de 500 ms. Não há simulação física dinâmica.

## Conferência

A primeira versão tocava a bota recolhida. Na versão entregue, a ponta sobe em 3:2, se estende em 3:3 e desce em 3:4, retomando a curva de 3:1. A gola fica ancorada ao tronco. Em 3:3 a ombreira acompanha o recuo e a mão livre segue visível. Conferidos rostos, golas, cintura, braços, pernas e espada nas pranchas e espelhos reduzidos. As linhas do tecido e do metal ainda são mais regulares que a pintura original.

Executar gerar.cjs, testar.cjs e visor.cjs com Node nessa ordem. Comparação RGBA antes da sobreposição da roupa em 16 camadas de braço contra a 02 e oito camadas de pernas contra a 01. Coordenadas, ângulos e hashes das pernas conferidos contra a 02. A comparação da figura final exclui a área de composição da roupa, incluindo a barra antiga até y=192. As primeiras diferenças no topo foram eliminadas preservando o recorte da cabeça. Testes de ancoragem, quatro posições da barra, 32 amostras de mãos, 68 hashes, 96 renderizações, GIFs e 30 ciclos de visor em DOM simulado e Canvas. Sem teste em navegador ou partida. Avaliação visual do jogador pendente.
