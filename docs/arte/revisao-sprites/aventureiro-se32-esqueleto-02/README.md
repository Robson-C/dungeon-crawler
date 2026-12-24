# Humano/Aventureiro · esqueleto da corrida diagonal inferior 3:2

[Diagonal e perfil](color.png) · [Pernas isoladas](pernas.png) · [Sem cores de diagnóstico](mono.png) · [Espelho](espelho.png) · [Células](celulas.png)

Proposta de 22/12/2026. Guia aprovado por Robson para a prévia pintada. O sprite ativo continua intacto. A [prévia anterior](../aventureiro-se32-previa-01/README.md) foi recusada.

O guia geral usa a ponta do pé próximo no segundo quadro diagonal. Para manter a fase do desenho ativo, esta proposta parte da passada 6 do ciclo lateral, com a perna próxima em avanço e sola distante no chão. A bacia desce quatro unidades. A projeção usa a câmera do guia mestre. O punho permanece em (153, 165). A referência 3:4 mostra a outra passada.

As duas pernas medem 58 na coxa, 59 na canela e 37 na sola, em unidades do modelo antes da projeção. Na diagonal, o joelho próximo fica à frente e acima do outro. A canela volta até o tornozelo e o pé aponta para baixo. O calcanhar e a ponta do pé distante estão na altura zero. De perfil, a canela suspensa encobre parte do joelho de apoio. O painel de pernas isola essa sobreposição.

Executar node guia.cjs nesta pasta para reproduzir as pranchas e [coordenadas](pose.json). O script verifica medidas, apoio, mão, separação projetada dos joelhos e os 12 hashes da base. Os limites de triagem são específicos desta vista. A inspeção desta pose estática não valida o volume da roupa, a leitura da pintura nem a fluidez da corrida.
