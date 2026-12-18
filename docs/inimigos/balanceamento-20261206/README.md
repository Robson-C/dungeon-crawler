# Balanceamento dos inimigos — 06/12/2026

> Registro histórico de 06/12. A [revisão de 17/12](../../referencia/08-inimigos-e-chefes.md) atualizou as bases do Rato e do Slime Límpido em todos os andares. Os dados e ensaios abaixo preservam os valores da época.

P-BALANCEAMENTO-INIMIGOS-20261206. Usuário confirmou implemente sua sugestão após a análise de 96 trajetórias numéricas. Implementação somente na Principal. Nove verificações pós-mudança e integridade seletiva concluídas; resultados efetivos em curva.json, validacao.json, integridade.json, simulacao.json e logs. Não integrado à Frente2 ou publicado.

## Regras aplicadas

Os 24 tipos recebem perfis completos. As cinco bases anteriores (skeleton/slime/rat/beetle/armor) permanecem exatas, inclusive resistências. Os outros 19 deixam os atributos provisórios de valor1 e passam a ter funções próprias; nenhuma arte, IA, velocidade ou habilidade inimiga foi acrescentada.

Atributo no andar d = piso(base do tipo × (100 + taxa × (d−1)) / 100). Força/Poder: taxa12; Vigor/Vontade:6; Armadura:2. É crescimento linear sobre o nível1, sem composição do andar anterior. Cada atributo é inteiro. Vida=10×Vigor, Energia=10×Vontade. A regeneração existente e PC500ms continuam compartilhados com o herói. Resistências/ fraquezas não aumentam por andar. Bônus opcionais de encontro entram uma única vez depois de escalar a base; chefe continua dobrando Vida, mantendo os atributos.

Aritmética percentual inteira evita perder um ponto em fronteiras decimais. Níveis não finitos ou abaixo1 usam1; níveis fracionários são arredondados para baixo. Um tipo disponível sem perfil gera erro explícito no início, em vez de surgir silenciosamente com atributos1. O catálogo consulta a mesma função do spawn e descreve a nova curva.

## Perfis base (nível1)

Força (F), Vigor (V), Vontade (W), Poder (P), Armadura (A). Resistências em pontos percentuais, na ordem fogo/gelo/veneno/raio. Valor negativo aumenta o dano do elemento. Estes perfis são a primeira calibração aplicada, não uma garantia de equilíbrio definitivo.

| Tipo | F | V | W | P | A | Vida | Energia | Resistências F/G/V/R |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Esqueleto Decapitado (skeleton) | 27 | 4 | 2 | 2 | 5 | 40 | 20 | 0/25/50/0 |
| Slime Venenoso (slime) | 21 | 7 | 1 | 2 | 2 | 70 | 10 | 25/0/75/0 |
| Rato Voraz (rat) | 23 | 3 | 1 | 1 | 1 | 30 | 10 | 0/0/25/0 |
| Besouro Couraçado (beetle) | 24 | 5 | 1 | 1 | 6 | 50 | 10 | 0/25/0/25 |
| Armadura Assombrada (armor) | 30 | 7 | 2 | 3 | 7 | 70 | 20 | 25/25/0/50 |
| Esqueleto Errante (skeleton-skull) | 29 | 5 | 3 | 4 | 6 | 50 | 30 | 0/25/50/0 |
| Esqueleto Saqueador (skeleton-worn-armor) | 31 | 6 | 3 | 4 | 10 | 60 | 30 | 0/25/50/0 |
| Esqueleto Legionário (skeleton-full-armor) | 34 | 7 | 4 | 5 | 15 | 70 | 40 | 0/25/50/0 |
| Slime Límpido (slime-blue) | 18 | 6 | 1 | 2 | 1 | 60 | 10 | 0/0/25/-15 |
| Slime Incandescente (slime-fire) | 23 | 7 | 2 | 5 | 2 | 70 | 20 | 60/-20/25/0 |
| Slime Glacial (slime-ice) | 22 | 8 | 2 | 5 | 3 | 80 | 20 | -20/60/25/0 |
| Slime Relâmpago (slime-lightning) | 25 | 6 | 3 | 6 | 2 | 60 | 30 | 0/0/25/60 |
| Escorpião Rubro (scorpion) | 28 | 4 | 2 | 4 | 5 | 40 | 20 | 0/0/50/0 |
| Alma Penada (ghost) | 22 | 4 | 5 | 5 | 1 | 40 | 50 | -15/25/50/0 |
| Espectro Duelista (ghost-sword) | 29 | 5 | 5 | 5 | 4 | 50 | 50 | -15/25/50/0 |
| Cavaleiro Espectral (ghost-knight) | 35 | 8 | 5 | 8 | 10 | 80 | 50 | 25/-15/50/25 |
| Golem de Argila (golem-clay) | 24 | 8 | 1 | 2 | 8 | 80 | 10 | 0/0/50/-15 |
| Colosso Rochoso (golem-rock) | 29 | 11 | 1 | 3 | 13 | 110 | 10 | 25/0/50/0 |
| Colosso de Magma (golem-magma) | 32 | 10 | 2 | 7 | 11 | 100 | 20 | 60/-25/50/0 |
| Sentinela de Ferro (golem-iron) | 34 | 10 | 2 | 5 | 18 | 100 | 20 | 25/0/50/-20 |
| Gárgula Vigilante (gargoyle) | 31 | 6 | 3 | 5 | 10 | 60 | 30 | 0/0/50/0 |
| Cogumelo Errante (mushroom) | 17 | 4 | 2 | 3 | 1 | 40 | 20 | -25/0/30/0 |
| Planta Devoradora (carnivorous-plant) | 23 | 6 | 2 | 4 | 2 | 60 | 20 | -25/0/50/0 |
| Druida (ent) | 26 | 10 | 3 | 5 | 6 | 100 | 30 | -25/15/25/0 |

## Exemplos independentes — Esqueleto Decapitado

| Andar | Força | Vigor | Vida | Armadura |
| --- | ---: | ---: | ---: | ---: |
| 1 |27|4|40|5|
| 10 |56|6|60|5|
| 30 |120|10|100|7|
| 50 |185|15|150|9|
| 51 |189|16|160|10|
| 100 |347|27|270|14|
| 200 |671|51|510|24|
| 500 |1643|123|1230|54|

## Simulação reproduzível

node validation/simular-balanceamento-inimigos.cjs gera simulacao.json com96 trajetórias (6origens ×8seeds ×2ritmos), XP relativo, loot normal e baús das seeds. Origem/atributos/loot reais; distribuição de pontos e escolha de equipamento por política simples declarada. Compara a fotografia histórica, só bases novas com curva antiga e perfis/curva efetivamente aplicados. Referência numérica histórica em validation/fixtures/enemy-balance-20261206.json; nenhuma fixture de arte é regravada.

As trajetórias assumem que o herói avança. As medições de combate são duelos ofensivos com alvo parado, recursos cheios a cada duelo e sem ataques recebidos. Não representam taxas de sobrevivência, navegação, esquiva ou uma run completa. Cinco habilidades ofensivas são usadas somente se vierem da origem ou dos itens selecionados; utilidade/controle/cura e área contra grupos não são avaliados. Berserker começa cheio, sem Fúria de Vida perdida. Veneno acerta todos os pulsos e Corrente usa apenas o primeiro alvo. Chefes, títulos e reforja não participam da comparação. A pressão recebida é cálculo potencial de ataques físicos a cada1,2s, sem esquiva/controle; a regen indicada é potencial sobre Vida ferida, sem contar cura ativa. analise-inicial.json conserva a análise anterior à aplicação; o relatório pós-mudança usa a função real e aritmética inteira.

## Limites e próxima etapa

Pool1–50, seeds, estreias, população, XP, loot, recursos do herói, fórmulas de dano/regen, habilidades e artes preservados. Poder/Vontade do inimigo estão preparados numericamente, mas os24tipos ainda atacam fisicamente; cor/nome não cria um ataque elemental.

O cálculo de atributos continua além50 e é conferido em100/200/500. Isso não fecha o equilíbrio infinito: o pool51+ ainda usa os cinco tipos legados. Recombinar a biblioteca completa, acrescentar mecânicas de endgame e testar grupos/chefes em partidas reais são etapas seguintes. Não aplicar escalonamento pela build real do jogador: bons itens e exploração devem manter vantagem.

## Validação e reversão

curva.json registra invariantes e spawns. validacao.json e logs registram somente os testes realmente executados; limites Canvas/DOM são explícitos. Sem teste nativo neste chat. Sintaxe e integridade seletiva completam a revisão.

Reversão seletiva: restaurar apenas o bloco de perfis/crescimento de game.js, nota do catálogo e expectativas/documentação deste escopo. Não substituir arquivos compartilhados inteiros, desfazer sprites ou regravar fixtures históricas. Não há cópia antiga de código/stash; hashes anteriores estão no Git privado e as cinco bases anteriores também na referência numérica. Base comum de integração não é alterada por esta tarefa.

## Fechamento

Passaram nove verificações: curva-inimigos (12.024 perfis/níveis1–501,394spawns e fronteiras/recursos/bônus/defesas), progressao-inimigos, perfis-inimigos, pool-50 (80mil composições,1.000mapas,250comparações de geometria,24duelos), catalogo-menu, chefe-andar, status-elementais-inimigos, regras-combate e simular-balanceamento-inimigos (96trajetórias numéricas reproduzidas após aplicação). Integridade seletiva passou: game.js alterado apenas em perfis/crescimento, index.html apenas na nota do catálogo, enemy-definitions apenas no comentário; nove arquivos restantes do baseline preservados,245scripts de runtime e testes/ferramentas novos válidos. Nenhuma fixture histórica regravada. Canvas/DOM e modelos numéricos, sem playtest nativo ou prova de equilíbrio infinito.

Próximo: testar a sensação em partidas/grupos/chefes e depois planejar a composição51+. O cálculo de atributos continua acima50, mas o pool51+ ainda sorteia cinco tipos legados. Suporte a habilidades elementais dos monstros e conteúdo de endgame continuam pendentes. Goblin/medidores daFrente2 permanecem prontos só na origem, sem integração nesta tarefa.
