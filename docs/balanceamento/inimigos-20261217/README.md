# Rato e Slime azul · bases gerais e simulações do primeiro andar · 17/12/2026

## Escopo

Os valores foram aplicados na Principal local após a simulação. O fator atual de Vida do chefe foi preservado. A simulação abaixo continua registrada para comparação. O Rato foi testado com **26 de Força** em vez de 23. O Slime azul foi testado com **50 de Vida** em vez de 60 e **0 de resistência a veneno** em vez de 25. Os demais atributos e regras permaneceram iguais.

Foram mantidas as 100 combinações, 64 sementes e os mesmos cenários da rodada anterior.

O [levantamento racial](../racas-20261217/README.md) fornece a comparação anterior, com Esqueleto e Fantasma já atualizados. Os dois levantamentos compararam o primeiro andar. Os valores aprovados valem como [bases únicas em todos os andares](../../referencia/08-inimigos-e-chefes.md). A implementação inicial fez uma exceção no andar 1. Essa exceção foi removida. As simulações do primeiro andar continuam válidas, pois os valores nesse nível permaneceram iguais.

## Progressão com a fórmula vigente

| Nível | Força do Rato | Vida do Slime azul | Resistência a veneno do Slime azul |
| ---: | ---: | ---: | ---: |
| 1 | 26 | 50 | 0 |
| 2 | 29 | 50 | 0 |
| 5 | 38 | 60 | 0 |
| 10 | 54 | 70 | 0 |
| 20 | 85 | 100 | 0 |
| 50 | 178 | 190 | 0 |

A tabela mostra os atributos calculados para consulta, independentemente dos andares em que o tipo aparece. O chefe recebe o dobro da Vida já calculada e conserva os atributos ofensivos do comum. A distribuição de inimigos e os fatores de crescimento permaneceram iguais.

## Resultado por raça

Saídas vivas no mapa completo, em 640 tentativas por raça e cenário. Nas 6.400 tentativas por estilo, as saídas agressivas passaram de 494 para 521 e as cautelosas de 3.809 para 4.365.

| Raça | Agressivo anterior | Agressivo ajustado | Cauteloso anterior | Cauteloso ajustado |
| --- | ---: | ---: | ---: | ---: |
| Humano | 38 | 30 | 325 | 407 |
| Dragão | 57 | 78 | 514 | 550 |
| Esqueleto | 30 | 23 | 238 | 272 |
| Vampiro | 35 | 30 | 367 | 428 |
| Goblin | 21 | 10 | 228 | 283 |
| Fantasma | 152 | 175 | 615 | 626 |
| Demônio | 38 | 43 | 367 | 421 |
| Robô | 58 | 65 | 451 | 524 |
| Anomalia | 32 | 26 | 298 | 375 |
| Boneco de Neve | 33 | 41 | 406 | 479 |

O ajuste não deve ser lido como uma tentativa de igualar todas as combinações. O modo cauteloso continua sendo mais seguro, e a diferença entre os estilos faz parte do jogo.

## Cinco encontros consecutivos

Cada valor é o número de vitórias do jogador em 6.400 tentativas (100 combinações × 64 sementes).

| Sequência | Antes | Ajustada |
| --- | ---: | ---: |
| Rato, Rato, Rato, Rato, Rato | 5.801 | 4.815 |
| Slime, Slime, Slime, Slime, Slime | 2.576 | 3.389 |
| Slime, Slime, Rato, Rato, Rato | 3.723 | 4.082 |
| Rato, Rato, Rato, Slime, Slime | 3.914 | 4.153 |
| Rato, Slime, Rato, Slime, Rato | 3.817 | 4.258 |

A diferença entre a sequência só de ratos e a sequência só de slimes caiu de 3.225 para 1.426 vitórias (de 50,4 para 22,3 pontos percentuais). As taxas foram 90,6% contra 40,3% antes e 75,2% contra 53,0% depois.

## Chefe do primeiro andar

O jogador enfrenta o chefe diretamente na arena, sem passar pelos comuns. Cada coluna reúne 6.400 tentativas. Vitória exige sobreviver também aos quatro segundos seguintes.

| Rotação | Antes | Com o ajuste |
| --- | ---: | ---: |
| Com habilidades | 5.597 (87,5%) | 6.082 (95,0%) |
| Apenas ataques básicos | 4.900 (76,6%) | 5.738 (89,7%) |

Com habilidades, o jogador venceu 2.830 de 2.900 encontros contra o Rato e 3.252 de 3.500 contra o Slime azul. A decisão foi manter o chefe opcional como bônus de abertura. Ele herda os atributos ajustados e preserva os multiplicadores de Vida ×2 e tamanho ×1,5. Assim, o Rato chefe tem 60 de Vida e o Slime chefe tem 100. A pressão dos chefes seguintes será avaliada nos respectivos andares.

## Leitura

- O Rato ficou mais perigoso e deixou de ser um alvo quase gratuito.
- O Slime azul deixou de exigir quase cinco golpes médios e passa a exigir aproximadamente quatro.
- A retirada da resistência a veneno foi incluída no pacote. Ela deve beneficiar especificamente o Alquimista e qualquer equipamento ou habilidade de veneno, mas sua influência isolada não foi separada nesta rodada.
- O resultado aproxima os dois inimigos sem apagar suas identidades. O Rato continua agressivo e frágil. O Slime continua mais resistente e vulnerável a eletricidade.
- Ainda não há base para aplicar esses valores aos outros slimes. Cada variante deve ser testada pela própria identidade elemental.

## Limitações

O teste não simula todos os estilos humanos possíveis. Ele usa as rotinas agressiva e cautelosa do simulador, a espada inicial, itens sorteados conforme as regras atuais e as habilidades já disponíveis. O modo de cinco encontros usa 5 segundos entre combates e não representa uma partida inteira. Não houve teste visual em navegador.

Os resultados completos estão em [resultados.json](resultados.json). A tabela por raça está em [comparacao.csv](comparacao.csv). O simulador usado foi [primeiro-andar-racas.cjs](../../../validation/primeiro-andar-racas.cjs). Os resultados vêm do ensaio isolado anterior à aplicação. Após a aplicação, foram conferidos 128 mapas (64 sementes nos andares 1 e 2). Os 12.800 confrontos diretos contra o chefe foram repetidos e reproduziram os totais de cada combinação nos dois cenários. Mapa completo e cinco encontros conservam os resultados do ensaio anterior.

## Conferência das bases únicas · 17/12/2026

As 24 fichas de nível 1 coincidiram com as da simulação aprovada. A curva foi conferida em 12.024 perfis (24 tipos × 501 níveis). Os 128 mapas dos dois primeiros andares e as consultas de nível do Catálogo confirmaram a aplicação das mesmas bases. A suíte do chefe verificou 840 mapas. A simulação adicional de 96 trajetórias mede tempo de combate e não estima sobrevivência. Os resultados de partidas acima são do primeiro andar. O equilíbrio dos andares 2–5 continua em avaliação.

## Reprodução

Execute na raiz `node validation/primeiro-andar-racas.cjs map 64` e repita trocando `map` por `five` e `arena`. Use o jogo atual sem CHAOS_BASELINE. Em resultados.json, cada linha de maps, five e arena contém raça, classe e um vetor por cenário. As chaves scenarios e metrics usam map, five e arena. Os vetores somam as 64 sementes. Para comparar, use os lotes depois-map, depois-five e depois-arena do [JSON racial](../racas-20261217/resultados.json). A divisão por tipo de chefe em bossWithSkills considera apenas o cenário boss.
