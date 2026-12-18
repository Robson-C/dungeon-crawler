# Vitalidade · 15/12/2026

Aplicada na Principal local sobre `061b568` com Vigor, regeneração em combate, especializações e Ímpeto. [Regra em execução](../../referencia/02-atributos-e-recursos.md#regeneração) · [Etapas seguintes](../../planejamento/ESPECIALIZACOES.md). Sem integração da Frente 2 ou publicação.

## Comparação

Cada célula mostra quantas das 56 séries terminaram com os cinco inimigos comuns derrotados, antes → depois. O intervalo vale entre alvos. Os quatro perfis indicam como distribuir pontos ao subir de nível. A especialização efetiva depende também da origem. No andar 1 ainda não há pontos distribuídos.

### Exploração completa

| Intervalo | Pontos | Andar 1 | Andar 15 | Andar 30 | Andar 50 |
| --- | --- | ---: | ---: | ---: | ---: |
| 1 s | Força | 21 → 21 | 23 → 20 | 25 → 19 | 3 → 2 |
| 1 s | Vigor | 21 → 21 | 27 → 27 | 20 → 20 | 7 → 7 |
| 1 s | Poder | 21 → 21 | 17 → 13 | 15 → 12 | 1 → 1 |
| 1 s | Equilibrado | 21 → 21 | 30 → 27 | 14 → 10 | 4 → 2 |
| 10 s | Força | 49 → 45 | 55 → 54 | 49 → 41 | 37 → 27 |
| 10 s | Vigor | 49 → 45 | 56 → 56 | 53 → 53 | 56 → 55 |
| 10 s | Poder | 49 → 45 | 56 → 54 | 46 → 44 | 35 → 28 |
| 10 s | Equilibrado | 49 → 45 | 56 → 56 | 48 → 45 | 42 → 32 |

### Descida rápida

| Intervalo | Pontos | Andar 1 | Andar 15 | Andar 30 | Andar 50 |
| --- | --- | ---: | ---: | ---: | ---: |
| 1 s | Força | 21 → 21 | 6 → 4 | 2 → 1 | 0 → 0 |
| 1 s | Vigor | 21 → 21 | 2 → 2 | 0 → 0 | 0 → 0 |
| 1 s | Poder | 21 → 21 | 0 → 0 | 0 → 0 | 0 → 0 |
| 1 s | Equilibrado | 21 → 21 | 1 → 0 | 0 → 0 | 0 → 0 |
| 10 s | Força | 49 → 45 | 48 → 37 | 20 → 5 | 15 → 5 |
| 10 s | Vigor | 49 → 45 | 42 → 40 | 15 → 14 | 23 → 22 |
| 10 s | Poder | 49 → 45 | 45 → 33 | 13 → 11 | 13 → 8 |
| 10 s | Equilibrado | 49 → 45 | 46 → 33 | 12 → 6 | 19 → 8 |

### Efeitos por origem

As duas rotas, os quatro andares e os quatro perfis somam 256 séries por origem e intervalo. Cada raça foi testada com uma classe específica. A comparação válida é entre versões para a mesma combinação.

| Combinação | Especialização | Séries por intervalo | 1 s | 10 s |
| --- | --- | ---: | ---: | ---: |
| Vampiro Guardião | Com Vitalidade | 160 | 42 → 42 | 135 → 135 |
| Vampiro Guardião | Sem Vitalidade | 96 | 10 → 9 | 61 → 47 |
| Fantasma Estudioso | Com Vitalidade | 48 | 7 → 7 | 34 → 29 |
| Fantasma Estudioso | Sem Vitalidade | 208 | 104 → 91 | 181 → 147 |

Nos heróis com Vida e Vitalidade ativa, os resultados completos das 400 séries de cada intervalo permaneceram idênticos. A mudança reduz a recuperação das outras especializações e a do Fantasma. Com 10 s e exploração completa, a distância entre Vigor e as demais distribuições aumentou no andar 50. A única derrota entre as 56 séries de Vigor foi do Fantasma Estudioso. Reavaliar essa diferença após Sobrecarga e Maestria.

## Método e limites

O [diagnóstico](../../../validation/diagnostico-50.cjs) repetiu 1.792 séries por intervalo e por versão, totalizando 3.584 pares. As oito sementes, progressão, origens, distribuição, andar e liderança foram conferidos par a par. A versão anterior com 1 s reproduziu integralmente os resultados arquivados de Ímpeto. Os perfis puros destinam todos os pontos a um atributo. O equilibrado alterna Força, Vigor, Poder e Vontade.

O simulador projeta o equipamento e o nível ao alcançar cada andar. A exploração completa considera inimigos, chefe e baús dos andares anteriores. A descida rápida considera cerca de um quarto dos inimigos, 25% de chance por baú e ignora o chefe. Cada série começa com recursos cheios e preserva recursos e recargas entre alvos. O modelo usa alvos parados, acertos sem erro de mira, habilidades disponíveis na rotação e limite de 30 s por inimigo. Não estima a probabilidade de alcançar o andar em uma partida real.

[Comandos de validação](../../../validation/README.md). Arquivos locais em `codex-evidence/P-VITALIDADE-20261215` no diretório Git da Principal. As pastas `before` e `after` guardam `series.json` e `series10.json`. O resumo comparativo está em `paired.txt`. Não houve teste manual.
