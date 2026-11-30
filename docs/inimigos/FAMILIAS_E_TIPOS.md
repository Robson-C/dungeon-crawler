# Famílias e tipos de inimigos — Chaos Crawl

Catálogo aprovado em 30/11/2026. A família agrupa a natureza das criaturas; o tipo identifica um inimigo específico, com sua própria arte, animação e atributos. A ordem abaixo orienta a progressão visual futura, sem definir andares, pesos de aparição ou superioridade absoluta.

## Catálogo aprovado

| Família | Ordem | Tipo | ID | Estado nesta etapa |
| --- | --- | --- | --- | --- |
| Mortos-vivos | 1 | Esqueleto simples, sem cabeça | `skeleton` | Atual |
| Mortos-vivos | 2 | Esqueleto com crânio | `skeleton-skull` | Arte e animações preparadas; fora das partidas |
| Mortos-vivos | 3 | Esqueleto com elmo quebrado e armadura desgastada | `skeleton-worn-armor` | Arte e animações preparadas; fora das partidas |
| Mortos-vivos | 4 | Esqueleto com armadura bem conservada | `skeleton-full-armor` | Arte e animações com espada preparadas; fora das partidas |
| Slimes | 1 | Slime azul básico | `slime-blue` | Arte e animações preparadas; fora das partidas |
| Slimes | 2 | Slime verde de veneno | `slime` | Arte verde atual; efeito de veneno ainda não implementado |
| Slimes | 3 | Slime de fogo | `slime-fire` | Arte e animações preparadas; fora das partidas |
| Slimes | 4 | Slime de gelo | `slime-ice` | Arte e animações preparadas; fora das partidas |
| Slimes | 5 | Slime de raio | `slime-lightning` | Arte e animações preparadas; fora das partidas |
| Monstros | 1 | Rato | `rat` | Atual |
| Monstros | 2 | Besouro | `beetle` | Atual; antes chamado Carapaça |
| Monstros | 3 | Escorpião | `scorpion` | Arte e animações com ferrão preparadas; fora das partidas |
| Fantasmas | 1 | Fantasma simples, sem equipamento, mais vulnerável | `ghost` | Arte e animações preparadas; fora das partidas |
| Fantasmas | 2 | Fantasma com espada | `ghost-sword` | Arte e animações preparadas; fora das partidas |
| Fantasmas | 3 | Armadura completa possuída | `armor` | Atual |
| Fantasmas | 4 | Cavaleiro espectral com machado gigante e fogo saindo do elmo | `ghost-knight` | Arte, animações e chama preparadas; fora das partidas |
| Constructos | 1 | Golem pequeno de barro | `golem-clay` | Arte e animações preparadas; fora das partidas |
| Constructos | 2 | Golem grande de rocha | `golem-rock` | Arte e animações preparadas; fora das partidas |
| Constructos | 3 | Golem de rocha com magma | `golem-magma` | Arte e animações preparadas; fora das partidas |
| Constructos | 4 | Golem de ferro | `golem-iron` | Arte e animações preparadas; fora das partidas |
| Constructos | 5 | Gárgula com asas apenas visuais, sem voar | `gargoyle` | Arte e animações terrestres preparadas; fora das partidas |
| Naturais | 1 | Cogumelo simples | `mushroom` | Planejado |
| Naturais | 2 | Planta carnívora | `carnivorous-plant` | Planejado |
| Naturais | 3 | Ent | `ent` | Planejado |

Total: **6 famílias, 24 tipos, 5 disponíveis e 19 planejados**. Não há família Aberrações. Rato e besouro pertencem à mesma família. A armadura existente é um espírito protegido por uma carcaça e pertence aos Fantasmas, não aos Constructos.

## Estrutura no código

- `enemy-definitions.js`: `enemyFamilies` registra as seis famílias; `enemyTypes` registra os 24 tipos com ID, nome, família, ordem, disponibilidade e descrição visual. Não contém novos valores de combate nem caminhos de artes inexistentes.
- `availableEnemyTypes`: conserva os cinco IDs disponíveis e sua ordem anterior. `enemyTypesForFamily` retorna apenas os membros disponíveis da família, na ordem aprovada.
- `enemy-art-data.js`: mantém os cinco atlas atuais e os metadados gerados pela ferramenta de preparação. Os nomes antigos nesse arquivo são rótulos legados da arte; os nomes de apresentação vêm de `enemyTypes`.
- `game.js`: atributos continuam definidos por tipo em `enemyBaseAttributes`. `enemyTypeAt` escolhe o tipo pelo mesmo algoritmo de seed e mesmos pesos anteriores. Cada inimigo gerado recebe `type` e `family` separados.
- `catalog.js`: o índice mostra as quatro famílias que já possuem arte disponível. As setas percorrem os membros da família: Rato e Besouro dividem Monstros. Constructos, Naturais e os tipos planejados entram na consulta quando tiverem conteúdo pronto.

## Limites desta etapa

Atualização de Constructos em 30/11/2026: as cinco formas tiveram artes aprovadas e animações preparadas em registro separado, com prévia em `previews/constructs/index.html`. Continuam sem atributos ou distribuição; detalhes em `ANIMACOES_CONSTRUCTOS.md`.

Atualização de Slimes em 30/11/2026: as quatro novas formas tiveram artes aprovadas e animações preparadas em registro separado, com prévia em `previews/slimes/index.html`. Continuam sem novos atributos, dano elemental ou distribuição; detalhes em `ANIMACOES_SLIMES.md`.

Atualização de Fantasmas em 30/11/2026: as três novas formas tiveram artes aprovadas e animações preparadas em registro separado, com prévia em `previews/ghost/index.html`. Continuam sem novos atributos ou distribuição; detalhes em `ANIMACOES_FANTASMAS.md`.

Atualização do Escorpião em 30/11/2026: arte aprovada e animações preparadas, com prévia offline em `previews/scorpion/index.html`. Ainda sem novos atributos ou aparição no pool; detalhes em `ANIMACAO_ESCORPIAO.md`.

Atualização posterior de 30/11/2026: os três tipos novos dos Mortos-vivos tiveram suas artes e animações preparadas em arquivos separados e página de prévia offline. Continuam fora do pool e sem novos atributos. Ver `ANIMACOES_MORTOS_VIVOS.md`. Os limites abaixo descrevem a etapa original de organização das famílias.

Não foram criadas artes, animações, habilidades, efeitos elementais, novos atributos ou novas regras de aparição. O slime verde continua nos mesmos andares e com o mesmo combate; sua posição depois do azul é planejamento para quando o novo tipo estiver pronto. Fogo no elmo, asas da gárgula e os elementos dos slimes registram a intenção visual, sem conceder automaticamente voo, dano ou resistência.

Próximas etapas dependem de escopo próprio: produzir e avaliar as artes, animar nas oito direções e golpes, definir atributos/efeitos e distribuir o conteúdo até o andar 30. O chefe opcional permanece uma etapa separada.
