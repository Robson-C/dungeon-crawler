# Vontade e Sobrecarga · 15/12/2026

Principal local sobre `061b568` com [Vitalidade](../vitalidade-20261215/README.md). [Capacidade de Energia](../../referencia/02-atributos-e-recursos.md#composição-e-máximos) · [Custo e proteção da sequência](../../referencia/05-habilidades.md#sobrecarga) · [Plano](../../planejamento/ESPECIALIZACOES.md). Sem Maestria, integração da Frente 2 ou publicação.

## O que mudou na prática

No teste de 30 s, a distribuição de 25% em Poder e 75% em Vontade permitiu 16 usos nos primeiros 5 s e 29 nos 25 s restantes. A reserva terminou com 33 de 480. Com toda a distribuição em Vontade, foram 20 usos nos primeiros 5 s e 36 depois. A Energia terminou em 39 de 605. A antecipação permite um início muito rápido, mas esse ritmo não se sustenta.

No andar 50 com exploração completa e 1 s entre alvos, 25% Poder e 75% Vontade completou 20 de 56 séries, contra 5 na versão anterior. Com intervalo de 10 s, Vigor ainda liderou com 55 de 56. Esses números descrevem combates iniciados nesse andar. Não estimam a chance de chegar lá.

## Rotação de três habilidades por 30 segundos

Humano Aventureiro, nível 51, sem título, 100 pontos distribuídos. Só Corrente Elétrica, Sopro de Fogo e Ataque Circular, nessa prioridade. Um alvo imóvel, sem defesa, regeneração ou retaliação. Uma decisão a cada 250 ms, habilidades prontas primeiro. Sem golpes básicos. Nessa origem, 50/50 empata e não habilita Sobrecarga.

Cada célula com três valores segue a ordem **versão anterior → Energia nova esperando a recarga → Energia nova antecipando sempre que possível**. Valores de Energia e dano arredondados para baixo apenas na apresentação. Gasto acumulado inclui a Energia regenerada e gasta novamente.

| Poder / Vontade | Reserva máxima | Usos em 5 s | Usos em 30 s | Dano em 30 s | Energia gasta | Energia final |
| --- | --- | --- | --- | --- | --- | --- |
| 100 / 0 | 110 → 105 → 105 | 5 → 5 → 5 | 11 → 11 → 11 | 2.353 → 2.353 → 2.353 | 202 → 202 → 202 | 14 → 4 → 4 |
| 75 / 25 | 360 → 230 → 230 | 6 → 6 → 6 | 27 → 27 → 27 | 4.661 → 4.661 → 4.661 | 502 → 502 → 502 | 298 → 9 → 9 |
| 50 / 50 | 610 → 355 → 355 | 6 → 6 → 6 | 31 → 31 → 31 | 3.788 → 3.788 → 3.788 | 576 → 576 → 576 | 609 → 261 → 261 |
| 25 / 75 | 860 → 480 → 480 | 6 → 6 → 16 | 34 → 34 → 45 | 2.016 → 2.016 → 2.790 | 632 → 632 → 1.145 | 860 → 480 → 33 |
| 0 / 100 | 1.110 → 605 → 605 | 8 → 8 → 20 | 42 → 42 → 56 | 759 → 759 → 1.061 | 780 → 780 → 1.473 | 1.110 → 605 → 39 |

O maior dano isolado nesse teste veio de 75% Poder e 25% Vontade. Mais lançamentos não compensaram a redução de dano por uso nas distribuições extremas. As evoluções ainda seguem o requisito anterior de 50 de Poder. O ensaio usa o modo de teste para garantir exatamente as três habilidades, sem registrar uma partida.

## Séries de cinco inimigos comuns

Foram 7.168 cenários medidos nas três condições acima, 21.504 execuções. Oito sementes, duas rotas, andares 1, 15, 30 e 50, sete origens, oito distribuições e intervalos de 1 e 10 s. Cada célula conta **séries concluídas entre 56** na mesma ordem das três condições. P e V significam Poder e Vontade em porcentagem dos pontos de nível. A coluna do andar 1 repete o mesmo início sem pontos distribuídos. A liderança efetiva depende da origem, inclusive em 50/50.

### Exploração completa

| Intervalo | Distribuição | 1 | 15 | 30 | 50 |
| --- | --- | --- | --- | --- | --- |
| 1 s | Força | 21 → 20 → 20 | 20 → 20 → 20 | 19 → 19 → 19 | 2 → 2 → 2 |
| 1 s | Vigor | 21 → 20 → 20 | 27 → 26 → 26 | 20 → 19 → 19 | 7 → 7 → 7 |
| 1 s | Poder | 21 → 20 → 20 | 13 → 11 → 11 | 12 → 12 → 12 | 1 → 1 → 1 |
| 1 s | 75 P / 25 V | 21 → 20 → 20 | 20 → 20 → 20 | 9 → 7 → 7 | 2 → 2 → 2 |
| 1 s | 50 P / 50 V | 21 → 20 → 20 | 15 → 14 → 10 | 7 → 4 → 4 | 4 → 2 → 4 |
| 1 s | 25 P / 75 V | 21 → 20 → 20 | 10 → 8 → 7 | 9 → 4 → 15 | 5 → 1 → 20 |
| 1 s | Vontade | 21 → 20 → 20 | 7 → 2 → 4 | 7 → 2 → 12 | 6 → 2 → 12 |
| 1 s | Equilibrada | 21 → 20 → 20 | 27 → 23 → 21 | 10 → 9 → 9 | 2 → 1 → 4 |
| 10 s | Força | 45 → 45 → 45 | 54 → 54 → 54 | 41 → 41 → 41 | 27 → 27 → 27 |
| 10 s | Vigor | 45 → 45 → 45 | 56 → 56 → 56 | 53 → 53 → 53 | 55 → 55 → 55 |
| 10 s | Poder | 45 → 45 → 45 | 54 → 54 → 54 | 44 → 43 → 43 | 28 → 28 → 28 |
| 10 s | 75 P / 25 V | 45 → 45 → 45 | 54 → 54 → 54 | 36 → 36 → 36 | 28 → 25 → 25 |
| 10 s | 50 P / 50 V | 45 → 45 → 45 | 51 → 51 → 50 | 33 → 33 → 32 | 26 → 24 → 25 |
| 10 s | 25 P / 75 V | 45 → 45 → 45 | 46 → 46 → 50 | 23 → 22 → 35 | 21 → 19 → 34 |
| 10 s | Vontade | 45 → 45 → 45 | 38 → 38 → 43 | 14 → 13 → 30 | 17 → 16 → 26 |
| 10 s | Equilibrada | 45 → 45 → 45 | 56 → 56 → 55 | 45 → 45 → 43 | 32 → 31 → 32 |

### Descida rápida

| Intervalo | Distribuição | 1 | 15 | 30 | 50 |
| --- | --- | --- | --- | --- | --- |
| 1 s | Força | 21 → 20 → 20 | 4 → 4 → 4 | 1 → 1 → 1 | 0 → 0 → 0 |
| 1 s | Vigor | 21 → 20 → 20 | 2 → 2 → 2 | 0 → 0 → 0 | 0 → 0 → 0 |
| 1 s | Poder | 21 → 20 → 20 | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 0 |
| 1 s | 75 P / 25 V | 21 → 20 → 20 | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 0 |
| 1 s | 50 P / 50 V | 21 → 20 → 20 | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 1 |
| 1 s | 25 P / 75 V | 21 → 20 → 20 | 0 → 0 → 0 | 1 → 0 → 0 | 0 → 0 → 2 |
| 1 s | Vontade | 21 → 20 → 20 | 0 → 0 → 0 | 1 → 0 → 0 | 0 → 0 → 0 |
| 1 s | Equilibrada | 21 → 20 → 20 | 0 → 0 → 0 | 0 → 0 → 0 | 0 → 0 → 0 |
| 10 s | Força | 45 → 45 → 45 | 37 → 36 → 36 | 5 → 5 → 5 | 5 → 5 → 5 |
| 10 s | Vigor | 45 → 45 → 45 | 40 → 39 → 39 | 14 → 14 → 14 | 22 → 22 → 22 |
| 10 s | Poder | 45 → 45 → 45 | 33 → 33 → 33 | 11 → 10 → 10 | 8 → 8 → 8 |
| 10 s | 75 P / 25 V | 45 → 45 → 45 | 32 → 30 → 30 | 4 → 3 → 3 | 8 → 6 → 6 |
| 10 s | 50 P / 50 V | 45 → 45 → 45 | 27 → 24 → 25 | 5 → 2 → 2 | 9 → 3 → 6 |
| 10 s | 25 P / 75 V | 45 → 45 → 45 | 19 → 16 → 32 | 5 → 1 → 11 | 8 → 3 → 21 |
| 10 s | Vontade | 45 → 45 → 45 | 14 → 10 → 23 | 4 → 1 → 3 | 7 → 1 → 13 |
| 10 s | Equilibrada | 45 → 45 → 45 | 33 → 32 → 30 | 6 → 5 → 4 | 8 → 8 → 10 |

### Reserva vital do Fantasma

Aqui as duas rotas e os quatro andares estão juntos. A coluna de liderança é calculada antes do combate, independentemente de haver habilidade disponível para antecipar.

| Intervalo | Origem | Vontade lidera | Séries por condição | Concluídas nas três condições |
| --- | --- | --- | ---: | --- |
| 1 s | Fantasma Estudioso | Sim | 320 | 193 → 139 → 137 |
| 1 s | Fantasma Estudioso | Não | 192 | 34 → 31 → 31 |
| 1 s | Outros seis | Sim | 576 | 5 → 5 → 60 |
| 1 s | Outros seis | Não | 2496 | 374 → 370 → 370 |
| 10 s | Fantasma Estudioso | Sim | 320 | 287 → 240 → 232 |
| 10 s | Fantasma Estudioso | Não | 192 | 113 → 101 → 101 |
| 10 s | Outros seis | Sim | 576 | 129 → 129 → 272 |
| 10 s | Outros seis | Não | 2496 | 1487 → 1487 → 1487 |

No Fantasma Estudioso, o principal impacto veio da capacidade menor. Com 1 s entre alvos, as séries concluídas passaram de 227 para 170 ao mudar a curva e para 168 ao antecipar. Com 10 s, foram 400, 341 e 333 de 512. Para os outros seis heróis com Vontade na liderança, antecipar aumentou as séries concluídas de 5 para 60 em 576 com 1 s e de 129 para 272 com 10 s. A estratégia automática gasta mesmo quando seria prudente guardar Energia para receber um golpe. Reavaliar a reserva do Fantasma após Maestria.

## Método e limites

- O [diagnóstico](../../../validation/diagnostico-50.cjs) usa Humano Aventureiro, Dragão Elementalista, Vampiro Guardião, Robô Berserker, Demônio Alquimista, Goblin Acumulador e Fantasma Estudioso. Sem título. Distribuição equilibrada alterna Força, Vigor, Poder e Vontade. A divisão híbrida repete o ciclo correspondente a cada ponto.
- Nível e ofertas de itens são projetados pelos andares anteriores. Exploração completa inclui todos os inimigos, chefe e baús. Descida rápida considera cerca de um quarto dos inimigos e 25% de chance por baú. As vitórias projetadas para XP e itens não entram nos resultados das séries.
- Cada série começa cheia. O herói enfrenta cinco inimigos comuns em sequência, com 30 s por alvo. Conserva recursos e recargas entre alvos. As habilidades disponíveis dependem da origem e dos itens. A estratégia usa ataques básicos e prioriza habilidades prontas. Só antecipa Sopro, Corrente, Circular, Duplo e Bola de Neve. A espera de 250 ms entre decisões do simulador é uma escolha de teste. O jogo limita a repetição do mesmo ID.
- Sem movimentação real, grupos simultâneos, escolha humana de quando economizar ou otimização individual de equipamento. Um limite de tempo também interrompe a série. O resultado do Fantasma é de uma combinação com Estudioso.
- [Como repetir](../../../validation/README.md) · [Rotação isolada](../../../validation/sobrecarga-30s.cjs) · [Testes de regras](../../../validation/sobrecarga.cjs). Dados privados em `codex-evidence/P-SOBRECARGA-20261215/{before,wait,after}`. O controle anterior usou os quatro scripts de jogo preservados antes da edição. As quatro distribuições antigas reproduziram os 3.584 registros correspondentes de Vitalidade nos campos comuns. Sementes, progressão, origem, nível, distribuição e liderança conferidos entre condições. Sem liderança em Vontade, esperar e tentar antecipar deram registros idênticos.
