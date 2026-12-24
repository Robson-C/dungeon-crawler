# Humano/Aventureiro · diagonal inferior 3:2 · pintura sobre o guia 02

[Comparar os quatro quadros](comparar.html) · [Sem arma](sem-espada.png) · [Com espada](com-espada.png) · [Câmera lenta](lento.gif) · [Sobreposição](guia-pintura.png)

22/12/2026. Robson aprovou o [esqueleto](../aventureiro-se32-esqueleto-02/README.md). Pintura 02 reprovada por avanço excessivo do joelho e projeção do calcanhar. Prévia isolada da Principal sobre f5029eb e lateral 09 local. Nenhum arquivo de execução foi alterado.

## Revisão visual

A [primeira tentativa](estudo-inicial.png) nesta etapa deixou a capa e o corpo mais estreitos que nas poses vizinhas. A [segunda pintura](pintura-02.png) conserva melhor o volume do cabelo, a direção do rosto, o broche, a capa, a bolsa e a fivela. Pequenas diferenças de luz e dobras permanecem. As duas figuras foram desenhadas inteiras. Apenas recorte do entorno, escala uniforme e enquadramento foram usados para colocar a segunda na célula.

Na leitura sem espada, a coxa sob a bolsa avança para o joelho e a canela volta na diagonal até a bota suspensa. A dobra da calça, a borda do cano e o espaço entre as botas ajudam a separar a perna de apoio. O joelho de apoio está parcialmente atrás da canela que avança. O pé recolhido aponta para baixo e tem comprimento aparente semelhante ao do pé no chão. Em 3:4, a perna que avança troca de lado. As semelhanças entre as extensões 3:1 e 3:3 já existiam. Conferidos [espelho sem arma](espelho-sem.png) e [com arma](espelho.png).

A sobreposição usa as coordenadas aprovadas, sem remarcação. A ponta da bota suspensa fica um pouco atrás da posição sugerida e a sola de apoio tem menor inclinação na pintura. O ombro distante é encoberto pela capa e a projeção do guia chega junto ao rosto. As linhas mostram a referência e não constituem medição automática da anatomia. O teste da espada inicial usa o punho ativo em (153, 165) a −42°.

## Reprodução

- [Referência de pose](referencia.png) a partir de pose.json e [personagem atual](../aventureiro-se32-previa-01/base-3-2.png). [Estudo](fonte-3-2.png), [pedido inicial](prompt.txt), [pedido final](prompt-02.txt). Imagegen, originais exec-a4cd68ef-1714-49fd-a540-fde2f662a9ba.png e exec-00374c1b-88c2-459c-9566-1aa60a7b5f65.png. Dois retornos 429 antes da geração final.
- Executar node gerar.cjs, node conferir.cjs e node sobrepor.cjs nesta pasta com o runtime do projeto. A folha proposta é montada em memória e reduzida pelo fluxo WebP do jogo. [Célula](proposta-3-2.png) e [hashes de controle](base.json).
- 4.895 pixels visíveis distintos na redução, todos em 3:2. Quadros 3:1, 3:3 e 3:4 idênticos nos dois sentidos com e sem espada. Quatro quadros de 125 ms na velocidade normal. Controles exercitados em 36 ciclos com DOM simulado e Canvas. Sem partida manual ou aplicação.
