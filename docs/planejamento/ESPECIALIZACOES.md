# Especializações do herói

Decisões de Robson em 15/12/2026. A Principal mantém este plano. [Regras em execução](../referencia/02-atributos-e-recursos.md) · [Planejamento compartilhado](../../PLANEJAMENTO_COMPARTILHADO.md).

## Situação por etapa

| Ordem | Etapa | Situação | Conferência para concluir |
| --- | --- | --- | --- |
| 1 | Identificar a especialização | Implementada e testada na Principal local | Criação, título, liderança, empate, equipamento, Raiva, nível, andar e reinício |
| 2 | Força · Ímpeto | Implementada e testada na Principal local | Acertos básicos, troca de alvo, duração e perda da liderança |
| 3 | Vigor · Vitalidade | Implementada e testada na Principal local | Curvas, combate, Vampiro, Fantasma, Monge, capa e Cura direta |
| 4 | Vontade · Sobrecarga | Implementada e testada na Principal local | Capacidade, custo durante a recarga, mira, repetição e Energia livre |
| 5 | Poder · Maestria | Implementada e testada na Principal local | 15 habilidades, [escala, controle e Cura](../referencia/05-habilidades.md#maestria-de-poder) |
| 6 | [Indicador da partida](../interface/especializacoes-20261216/README.md) | Implementado na Principal local em 16/12 | Emblema, empate, acúmulos e dicas nos sete idiomas. Outras telas, incluindo o Catálogo, fora desta entrega. |
| 7 | Balanceamento conjunto | Parcial | [Simulações pareadas](../balanceamento/maestria-20261215/README.md) concluídas. Falta testar em partidas e decidir ajustes |

As quatro especializações estão ativas na Principal local. Cura integrada e regra de Maestria aplicada em 15/12. Sem publicação desta etapa.

## Regra comum aprovada

- Desde a criação, comparar Força, Vigor, Poder e Vontade da raça, classe, título e pontos de nível. Um único ponto de vantagem basta.
- Só o maior valor isolado identifica uma especialização. Empate de dois, três ou quatro **no maior valor** deixa o herói sem especialização. Empate abaixo do líder é irrelevante.
- Cada ponto distribuído reavalia a liderança imediatamente, inclusive o primeiro dos dois pontos de um nível. Trocar de andar mantém o resultado. Uma nova partida parte da origem e do título selecionados.
- Itens e efeitos temporários continuam alterando os valores efetivos de combate. Ficam fora da disputa pela liderança. Armadura, Vida, Energia e resistências também ficam fora.
- Exemplo com Humano Aventureiro sem título. Os quatro atributos começam em 11. Um ponto em Vigor identifica Vitalidade. Um ponto em Poder empata a liderança em 12. O próximo em Poder identifica Maestria.

Liderança em Vontade permite antecipar habilidades. Liderança em Poder libera Maestria. Nenhuma das duas depende de um mínimo de 50 pontos.

## Benefícios e perda da liderança

### Força · Ímpeto

[Regras de acerto, duração e composição do dano](../referencia/03-combate-e-efeitos.md#ímpeto) · [Teste dirigido](../../validation/impeto.cjs). Etapa concluída em 15/12/2026 na Principal local, sem integração ou publicação.

### Vigor · Vitalidade

[Curvas e regras de regeneração](../referencia/02-atributos-e-recursos.md#regeneração) · [Comparação de 3.584 pares com Ímpeto](../balanceamento/vitalidade-20261215/README.md) · [Teste dirigido](../../validation/vitalidade.cjs). Etapa concluída em 15/12/2026 na Principal local, sem integração ou publicação. A integração posterior da Cura preserva a curva.

### Vontade · Sobrecarga

Ativa na Principal local. A [capacidade de Energia](../referencia/02-atributos-e-recursos.md#composição-e-máximos) segue a mesma curva da Vida. Regeneração e redução de recarga preservadas.

A [antecipação](../referencia/05-habilidades.md#sobrecarga) depende da liderança em Vontade. Custo total de até 250%, intervalo de 250 ms por habilidade e proteção de 470 ou 705 ms no Golpe Duplo. O objetivo é permitir uma emergência ou uma sequência curta, com gasto real de Energia.

[Simulações com e sem antecipação](../balanceamento/sobrecarga-20261215/README.md). [Comparação com Maestria e recorte do Fantasma](../balanceamento/maestria-20261215/README.md).

### Poder · Maestria

Poder efetivo inclui equipamento. Para a potência, cada ponto até 10 vale 1 e cada ponto adicional vale 2, com frações. Multiplicar pelo coeficiente uma única vez. A Isca começa com dois impactos e o Controle Mental com quatro segundos. Aos 40 e aos 70 de Poder efetivo, somar um impacto e um segundo, respectivamente, por marco. Maestria soma outros dois impactos ou dois segundos, até seis impactos e oito segundos.

Somente a liderança em Poder libera os aprimoramentos especiais, como o terceiro corte do Golpe Duplo e o gelo denso. Efeitos já lançados mantêm o aprimoramento até terminar, inclusive projéteis, pulsos e cortes agendados. Preservar a avaliação de dano e defesa de cada evento quando aplicável. Novos lançamentos consultam a liderança atual.

[Cura integrada](../referencia/05-habilidades.md#cura-evoluída) e verificada com Vitalidade, Vampiro, Sobrecarga e redução em combate. Maestria no lançamento concede 5 s de regeneração de Vida ×1,5. Trocar para Sobrecarga conserva o tempo restante. A Cura comum não o renova.

## Evidências e limites

### Ímpeto · Principal local · 15/12/2026

O diagnóstico comparou 1.792 séries com a versão de Vigor anterior ao Ímpeto, mantendo as mesmas sementes, rotas, origens e alvos. As 1.344 séries sem liderança isolada de Força deram resultados idênticos. Das 448 com liderança, 301 tiveram alguma mudança nos resultados registrados.

Séries em que o herói derrotou cinco inimigos comuns, com 1 s entre alvos, exploração completa e todos os pontos destinados a Força. Cada andar teve 56 séries por versão.

| Andar | Antes | Com Ímpeto |
| ---: | ---: | ---: |
| 1 | 21 | 21 |
| 15 | 20 | 23 |
| 30 | 8 | 25 |
| 50 | 1 | 3 |

O maior ganho nessa amostra foi no andar 30. Cada série começa no andar indicado. Os resultados não medem quantas partidas chegam até ele. [Como repetir o diagnóstico](../../validation/README.md).

### Outros ensaios e próximos passos

- A [curva de capacidade de Vida](../balanceamento/vigor-20261215/README.md) foi mantida. A [versão com Vitalidade](../balanceamento/vitalidade-20261215/README.md) foi o controle da etapa de Sobrecarga. Robson decidiu manter essa curva e adiar o equilíbrio fino até testar as especializações.
- Ensaios exploratórios em memória. Em 457 deslocamentos estimados em 40 mapas, com 1 s de decisão e 0,15 s até o próximo acerto, 386 couberam em 5 s e 124 em 2 s. Os inimigos estavam parados. Para Vitalidade, a simulação no andar 50 com 10 s entre alvos e sem Fantasma manteve 48/48 séries de Vigor. Força passou de 28 a 21 e Poder de 31 a 25. Os outros bônus ainda faltavam.
- A simulação de Sobrecarga com teto de 250% e uso constante consumiu quase toda a Energia em 30 s. A simulação do Fantasma antecipou a curva de Energia hoje em uso. Esses ensaios precedem a regra de liderança e não medem o equilíbrio das quatro especializações juntas.
- Manter as próximas comparações com sementes, ofertas e alvos pareados. Registrar a liderança em cada etapa, empates, intervalos de 1 s e 10 s e o Fantasma separadamente. O diagnóstico de séries não mede a chance de terminar uma partida real.
