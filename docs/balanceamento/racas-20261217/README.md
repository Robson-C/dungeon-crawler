# Esqueleto e Fantasma no primeiro andar

17/12/2026 · Principal local · master 061b568 com alterações locais · sem publicação.

O Esqueleto passou de **18,9% para 37,2%** de saídas cautelosas. O Fantasma manteve **96,1%**. O primeiro andar testa sobretudo a resistência física. A nova vulnerabilidade elemental do Fantasma ainda precisa de avaliação contra inimigos que usem esses elementos.

[Comparação das 20 combinações por classe em CSV](comparacao.csv) · [Amostras agregadas por combinação e sementes em JSON](resultados.json) · [Simulador](../../../validation/primeiro-andar-racas.cjs) · [Teste das regras](../../../validation/racas-desespero.cjs)

## O que mudou

- [Esqueleto](../../referencia/04-racas-classes-e-titulos.md) passa de 8 para 9 de Vigor, de 14 para 13 de Vontade e de 6 para 8 de Armadura. Na base, 80 → 90 de Vida e 120 → 115 de Energia. Força 10 e Poder 9 permanecem. [Vontade Inabalável](../../referencia/05-habilidades.md#modificadores-e-amostragem) substitui os 10% de redução racial de recarga. Com metade da Vida, uma habilidade de 20 custa 10. Se a Sobrecarga elevar o custo para 35, o Esqueleto paga 17,5 e o painel exibe 17. O desconto chega a 99%, respeitando o mínimo de 1 Energia.
- **Fantasma** recebe −20 de resistência racial a fogo, gelo, veneno e eletricidade. A conversão da Vida em Energia continua igual. O teste dirigido confirmou que 100 de dano elemental passam a 120 com −20 de resistência e que um pulso de Raiva desconta 2,4% da Energia máxima do Fantasma Aventureiro. Com Elementalista o piso é zero. Com Alquimista a resistência inicial a veneno fica em +10.

## Saída pela escada

Cada célula de contagem reúne 10 classes × 64 sementes. Saída significa chegar vivo ao próximo andar. Pode ocorrer ao cruzar a escada antes de eliminar todos os inimigos. Os cortes por tempo continuam no denominador.

| Raça e versão | Agressivo | Cauteloso | Mortes cautelosas | Cortes cautelosos | Nível 2 cauteloso | Usos de habilidades cautelosos |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Esqueleto anterior | 13 (2,0%) | 121 (18,9%) | 511 | 8 | 71 | 1.967 |
| Esqueleto com atributos novos e passiva antiga | 27 (4,2%) | 230 (35,9%) | 401 | 9 | 145 | 2.406 |
| Esqueleto atual | 30 (4,7%) | 238 (37,2%) | 396 | 6 | 150 | 2.498 |
| Fantasma anterior e atual, por versão | 152 (23,8%) | 615 (96,1%) | 8 | 17 | 418 | 2.222 |

Dos 117 avanços adicionais do Esqueleto cauteloso, 109 já aparecem com a mudança de atributos. A troca da passiva acrescentou 8 saídas líquidas e 92 usos de habilidades sobre esse controle. Essa comparação mede o efeito conjunto de perder o bônus antigo e ganhar o desconto, nessa ordem de alterações. São contagens agregadas. Não permitem dizer quantas sementes individuais mudaram de resultado.

As dez classes de Esqueleto tiveram mais saídas cautelosas que antes. Guardião passou de 33 para 57 em 64 e Berserker de 11 para 47. Acumulador passou de 0 para 1 e Estudioso de 2 para 7. O Esqueleto ficou em penúltimo nessa amostra, acima do Goblin (228). O Fantasma seguiu em primeiro, à frente do Dragão (514).

## Combate isolado

Contagens por 640 tentativas. A coluna de limpeza conta as vitórias contra todos os comuns. A coluna seguinte exige vencer também o chefe e sobreviver aos 4 s finais. O duelo direto começa no nível 1, sem comuns.

| Raça e versão | Limpeza com 5 s | Com chefe, 5 s | Limpeza com 1 s | Limpeza com 10 s | Limpeza sem progressão, com habilidades iniciais, 5 s | Duelo direto com chefe |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Esqueleto anterior | 63 | 49 | 0 | 148 | 31 | 369 |
| Esqueleto com atributos novos e passiva antiga | 120 | 97 | 0 | 228 | 75 | 481 |
| Esqueleto atual | 121 | 99 | 3 | 239 | 53 | 472 |
| Fantasma anterior e atual, por versão | 457 | 370 | 90 | 640 | 367 | 640 |

A troca da passiva custou 22 limpezas sem progressão e 9 vitórias em duelo frente ao controle. A recarga antiga ajudava mesmo com Vida cheia. O desconto novo ganha utilidade quando a Energia limita a rotação. O Esqueleto começa sem habilidade racial e o agente conserva Energia para usar Sobrecarga. A amostra não mede o potencial de uma sequência deliberada de habilidades perto da morte.

Os resultados do Fantasma coincidiram em todas as métricas agregadas de cada classe e cenário. Em `game.js`, os ataques recebidos desses inimigos passam pela defesa física. Raiva fica fora da rotação. O teste direto da resistência é a evidência da penalidade nesta versão.

## Protocolo para repetir

Esta rodada antecede o [ajuste dos inimigos](../inimigos-20261217/README.md). Para reproduzir os números históricos, use também o game.js anterior ao ajuste em uma cópia isolada. Nesta máquina ele está em codex-backups/P-INIMIGOS-20261217/game.js do Git privado. CHAOS_BASELINE por si só substitui apenas os três arquivos raciais. O jogo atual já usa os inimigos ajustados.

Foram executados **113.280 cenários**. A versão atual cobre as 100 combinações × 64 sementes × 14 cenários (89.600). A anterior cobre as 20 combinações das raças alteradas (17.920). O controle cobre o Esqueleto nas dez classes em mapa e arena (5.760). As sementes são compartilhadas entre versões. Os cenários usam o motor local em Node, sem desenho, sem título, com a espada inicial. O teste não grava no histórico pessoal.

- **map** gera o andar e usa o movimento e o combate reais em passos de 50 ms. O agressivo procura o próximo alvo. O cauteloso pode esperar até 12 s após abater se o recurso vital livre estiver abaixo de 75% e não houver ameaça próxima. Limites de 360 s totais ou 40 s sem abate. Sem esquiva manual ou abertura de baús. A coleta é simulada diretamente após abates comuns com sorteios por semente. O chefe rende XP no mapa, sem equipamento simulado. O agente equipa pela pontuação definida no script e investe os dois pontos no maior atributo intrínseco inicial.
- **arena** enfrenta os comuns em ordem embaralhada, um de cada vez, com 5, 1 ou 10 s de intervalo e progressão. Repete com 5 s sem progressão, com e sem habilidades, e testa apenas o chefe com e sem habilidades. Passivas permanecem ativas.
- **five** testa cinco encontros sem progressão, com 5 s de intervalo e 4 s de sobrevivência ao fim. R é rato e S é slime azul. A ordem está no JSON.
- A rotação prioriza Cura, Sopro, Corrente, Circular, Duplo, Prisão, Bola de Neve, Frasco, Aura e Pele de Ferro quando disponíveis. Usa Sobrecarga só em cinco ataques e com mais de 60% de Energia livre. O Fantasma evita Cura e poupa habilidades abaixo de 40% de Energia livre. Os resultados descrevem esses comportamentos no primeiro andar, sem projeção para andares posteriores.

Na raiz, com Node 24 e as dependências dos testes, execute cada modo separadamente. A saída padrão contém o JSON. Os avisos da fonte gráfica do ambiente simulado vão para a saída de erro.

```sh
node validation/primeiro-andar-racas.cjs map 64
node validation/primeiro-andar-racas.cjs arena 64
node validation/primeiro-andar-racas.cjs five 64
```

Para a versão anterior, indique em `CHAOS_BASELINE` o diretório absoluto com os três arquivos anteriores (`character-rules.js`, `abilities.js` e `creation-locales.js`) e acrescente `skeleton ghost` ao comando. Nesta máquina a cópia está em `codex-backups/P-RACAS-20261217` do diretório Git privado. O controle em `codex-evidence/P-RACAS-20261217/apenas-atributos` altera nessa cópia só o vetor do Esqueleto para `[10,9,9,13,8]`. Use apenas `skeleton` como filtro e os modos map e arena. Remova a variável para medir o jogo atual.

Em [resultados.json](resultados.json), cada linha de `rows` contém raça, classe e um vetor por cenário na ordem de `scenarios`. Cada vetor soma as 64 execuções conforme `metrics`. As colunas de controle vazias do CSV não se aplicam ao Fantasma.

Como conferência, substituir os totais atuais das duas raças pelos anteriores reproduziu as 477 saídas agressivas, 3.692 cautelosas e as contagens cautelosas das 100 combinações do levantamento de 16/12. Também coincidiram os totais anteriores de limpeza e chefe na arena e das cinco sequências curtas. As demais 80 combinações foram executadas na versão atual.
