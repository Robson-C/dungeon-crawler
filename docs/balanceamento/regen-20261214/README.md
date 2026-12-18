# Regeneração de Vida em combate · 14/12/2026

Principal local sobre `061b568`. A regeneração natural de Vida fica em 50% por 3 segundos após cada dano hostil do herói ou contra ele. [Regra e exceções](../../referencia/02-atributos-e-recursos.md) · [Dados comparados](comparacao.json) · [Protocolo e referência de 13/12](../diagnostico-20261213/README.md). Poder continua com a fórmula anterior.

## Resultado no andar 50

Cada distribuição enfrentou 56 séries de cinco inimigos comuns por rota. O recurso vital é Vida, ou Energia para o Fantasma. A última coluna compara somente as mesmas séries vencidas nas duas versões da rota completa.

| Distribuição | Vitórias, completa | Vitórias, rápida | Reserva nas vitórias em comum, completa |
| --- | ---: | ---: | ---: |
| Força | 25 → 19 | 7 → 2 | 42,3% → 20,6% |
| Poder | 13 → 10 | 1 → 0 | 39,1% → 26,5% |
| Vigor | 56 → 56 | 55 → 38 | 94,3% → 74,1% |
| Equilibrada | 42 → 35 | 15 → 5 | 59,0% → 35,1% |

Em exploração completa, Vigor ainda permite aguentar os cinco combates, mas agora o dano se acumula. Na semente 42, o Humano Aventureiro tem 1.440 de Vida e recupera 36 por segundo em combate, antes 72. Contra o golem de magma, recebe 69,77 a cada 1,2 s. A recuperação potencial média nesse intervalo caiu de 86,4 para 43,2.

Sem revidar, a regeneração de Vigor cobria o dano médio de um comum em 110 de 168 casos da rota completa. Agora cobre 8, dos quais 5 do Vampiro Guardião e 3 do Fantasma Estudioso. Sobreviver por 60 s é um critério diferente. Com a reserva inicial, 162 casos chegavam ao limite de observação e agora 75 chegam. A média limitada a 60 s passou de 59,76 para 50,03 s.

| Rota completa, vitórias em comum | Séries | Tempo de combate médio | Dano recebido médio |
| --- | ---: | ---: | ---: |
| Força | 19 | 7,64 → 7,55 s | 522 → 522 |
| Poder | 10 | 5,87 → 5,80 s | 396 → 386 |
| Vigor | 56 | 19,82 → 19,42 s | 1.243 → 1.223 |
| Equilibrada | 35 | 10,62 → 10,43 s | 791 → 777 |

O dano recebido soma os acertos após mitigação, antes de descontar recuperação. O tempo exclui os quatro intervalos de 1 s. Os pontos de Vida restantes podem alterar o dano do Berserker. As amostras vencedoras de cada distribuição são diferentes.

## Progressão e limites

| Andar, exploração completa | Força | Poder | Vigor | Equilibrada |
| --- | ---: | ---: | ---: | ---: |
| 1 | 33 → 27 | 33 → 27 | 33 → 27 | 33 → 27 |
| 15 | 40 → 35 | 30 → 26 | 56 → 56 | 52 → 50 |
| 30 | 34 → 28 | 34 → 21 | 56 → 56 | 55 → 46 |
| 50 | 25 → 19 | 13 → 10 | 56 → 56 | 42 → 35 |

O primeiro andar ainda não tem pontos distribuídos. Suas quatro colunas repetem os mesmos casos. No conjunto das duas rotas, foram 1.005 → 806 séries completas em 1.792. Nos duelos isolados com habilidades foram 19.002 → 18.877 vitórias em 19.712. Só com básicos foram 17.125 → 16.728 em 19.712. A perda aparece principalmente em confrontos seguidos. No andar 50 com exploração completa, Poder ainda venceu 167 de 168 duelos comuns com habilidades e apenas 10 de 56 séries. Avaliar essa diferença antes de aumentar o dano inicial.

Por condição, 8 sementes, 7 origens, 4 distribuições, 2 rotas, 39.424 duelos, 19.712 testes defensivos e 1.792 séries. Mesmas ofertas, distribuição de XP condicionada à rota, mira ideal, sem esquiva e sem descanso prolongado. Cada encontro isolado começa cheio. As séries mantêm recursos e recargas. Não são partidas completas nem estimativas das chances de chegar ao andar 50.

## Reprodução na raiz do projeto

O controle desliga apenas o multiplicador na máquina virtual de teste. Os agregados comuns reproduziram o diagnóstico de 13/12. O comparador verifica a progressão, a identidade dos casos, a redução de taxa e a igualdade integral dos resultados do Fantasma. O campo `series` usa todas as vitórias de cada versão e `sameWinningSeries` apenas o subconjunto pareado.

```sh
node validation/diagnostico-50.cjs --control
node validation/diagnostico-50.cjs --control --series
node validation/diagnostico-50.cjs --control --report
node validation/diagnostico-50.cjs
node validation/diagnostico-50.cjs --series
node validation/diagnostico-50.cjs --report
node validation/comparar-regen.cjs
```

Saída privada em `git rev-parse --git-path codex-evidence/P-REGEN-20261214`, incluindo `before`, `after` e `comparacao.json`. O relatório histórico fica preservado. Testes auxiliares em [validation](../../../validation/README.md). Execução local com Node e DOM simulado, sem teste manual de partida.
