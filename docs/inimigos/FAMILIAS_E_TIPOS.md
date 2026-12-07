> **P-BALANCEAMENTO-INIMIGOS-20261206 — aplicado e validado na Principal:** 24 perfis completos, cinco bases antigas preservadas e19 provisórios substituídos. Curva linear sobre a base12% Força/Poder,6% Vigor/Vontade,2% Armadura por andar adicional; recursos10×atributo e resistências próprias. Nove verificações,96trajetórias numéricas e integridade passaram; sem playtest nativo, integração/publicação. Pool1–50 e legado51+ preservados; continuidade/endgame pendentes. Regras/tabela/resultados: docs/inimigos/balanceamento-20261206/README.md. Notas anteriores sobre19perfis1 e Vigor nos pares são históricas.

# Famílias e tipos de inimigos — Chaos Crawl

> **Integração local na Principal — 03/12/2026:** pool de 24 tipos/andares 1–50, perfis novos provisórios e catálogo importados da Frente 2 por pedido confirmado. Os estados “nesta Frente 2” e “sem integração” abaixo registram a entrega de origem. A integração não publica no GitHub e não implementa o equilíbrio definitivo.

> **Nomes dos Slimes — 03/12/2026:** Slime Límpido (`slime-blue`), Slime Venenoso (`slime`), Slime Incandescente (`slime-fire`), Slime Glacial (`slime-ice`) e Slime Relâmpago (`slime-lightning`). Nomes no registro/metadados/preparadores/prévias e tabela de consulta atualizados. IDs técnicos e regras não mudaram; descrições físicas e históricos/prompts preservam a procedência. As cinco páginas com artes aprovadas estão no catálogo desta frente.

> **Nomes vigentes — 03/12/2026:** `skeleton` = Esqueleto Decapitado; `skeleton-skull` = Esqueleto Errante; `skeleton-worn-armor` = Esqueleto Saqueador; `skeleton-full-armor` = Esqueleto Legionário. Nomes de apresentação atualizados no jogo, metadados/preparadores e prévias. IDs e caminhos técnicos permanecem estáveis. Descrições de aparência e nomes em registros/prompts/imagens históricos conservam a procedência da arte; não são os nomes de apresentação vigentes.

> **Estado vigente nesta Frente 2 — 02/12/2026:** os 24 tipos das seis famílias estão ativos; a tabela 1–50 abaixo foi aplicada, com 19 perfis provisórios de atributos base 1, preservando os cinco anteriores. Naturais importados seletivamente da Principal. Sorteios, estreias, catálogo, validações e limites em [POOL_FUNCIONAL.md](POOL_FUNCIONAL.md). O restante deste documento preserva o planejamento e a cronologia; referências a tipos indisponíveis descrevem etapas anteriores. Não declara equilíbrio, integração na Principal ou publicação.

> Registro histórico da coordenação de 02/12/2026: consultar [PLANEJAMENTO_COMPARTILHADO.md](../../PLANEJAMENTO_COMPARTILHADO.md) e os status vivos das três worktrees. O pool abaixo é planejamento, não spawn implementado. Há artes dos 24 tipos somente na Principal; Frentes 2/3 ainda não receberam os três Naturais. A sincronização documental não copia assets nem habilita tipos.

Catálogo aprovado em 30/11/2026. A família agrupa a natureza das criaturas; o tipo identifica um inimigo específico, com sua própria arte, animação e atributos. A ordem abaixo orienta a progressão visual futura, sem definir andares, pesos de aparição ou superioridade absoluta.

## Catálogo aprovado

| Família | Ordem | Tipo | ID | Estado nesta etapa |
| --- | --- | --- | --- | --- |
| Mortos-vivos | 1 | Esqueleto Decapitado | `skeleton` | Atual |
| Mortos-vivos | 2 | Esqueleto Errante | `skeleton-skull` | Arte e animações preparadas; fora das partidas |
| Mortos-vivos | 3 | Esqueleto Saqueador | `skeleton-worn-armor` | Arte e animações preparadas; fora das partidas |
| Mortos-vivos | 4 | Esqueleto Legionário | `skeleton-full-armor` | Arte e animações com espada preparadas; fora das partidas |
| Slimes | 1 | Slime Límpido | `slime-blue` | Arte e animações preparadas; fora das partidas |
| Slimes | 2 | Slime Venenoso | `slime` | Arte verde atual; efeito de veneno ainda não implementado |
| Slimes | 3 | Slime Incandescente | `slime-fire` | Arte e animações preparadas; fora das partidas |
| Slimes | 4 | Slime Glacial | `slime-ice` | Arte e animações preparadas; fora das partidas |
| Slimes | 5 | Slime Relâmpago | `slime-lightning` | Arte e animações preparadas; fora das partidas |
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
| Naturais | 1 | Cogumelo simples | `mushroom` | Arte e animações preparadas; fora das partidas |
| Naturais | 2 | Planta carnívora | `carnivorous-plant` | Arte e animações preparadas; fora das partidas |
| Naturais | 3 | Ent | `ent` | Arte e animações preparadas; fora das partidas |

Total: **6 famílias, 24 tipos com arte/animações preparadas, 5 disponíveis nas partidas e 19 em avaliação fora delas**. Os 19 continuam indisponíveis no registro de geração; arte pronta não define atributos, efeitos ou distribuição. Não há família Aberrações. Rato e besouro pertencem à mesma família. A armadura existente é um espírito protegido por uma carcaça e pertence aos Fantasmas, não aos Constructos.

## Estrutura no código

- `enemy-definitions.js`: `enemyFamilies` registra as seis famílias; `enemyTypes` registra os 24 tipos com ID, nome, família, ordem, disponibilidade e descrição visual. Não contém novos valores de combate nem caminhos de artes inexistentes.
- `availableEnemyTypes`: conserva os cinco IDs disponíveis e sua ordem anterior. `enemyTypesForFamily` retorna apenas os membros disponíveis da família, na ordem aprovada.
- `enemy-art-data.js`: mantém os cinco atlas atuais e os metadados gerados pela ferramenta de preparação. Os nomes antigos nesse arquivo são rótulos legados da arte; os nomes de apresentação vêm de `enemyTypes`.
- `game.js`: atributos continuam definidos por tipo em `enemyBaseAttributes`. `enemyTypeAt` escolhe o tipo pelo mesmo algoritmo de seed e mesmos pesos anteriores. Cada inimigo gerado recebe `type` e `family` separados.
- `catalog.js`: o índice mostra as quatro famílias que já possuem arte disponível. As setas percorrem os membros da família: Rato e Besouro dividem Monstros. Constructos, Naturais e os tipos planejados entram na consulta quando tiverem conteúdo pronto.

## Limites desta etapa

Atualização de Naturais em 01/12/2026: Cogumelo, Planta carnívora e Ent receberam fontes transparentes, repouso, quatro passos e três poses de ataque em cinco vistas, espelhadas para oito direções. Prévia isolada em `previews/naturals/index.html` e metadados em `natural-art-data.js`. Continuam sem atributos ou distribuição e fora das partidas. Detalhes em `ANIMACOES_NATURAIS.md`.

Atualização de Constructos em 30/11/2026: as cinco formas tiveram artes aprovadas e animações preparadas em registro separado, com prévia em `previews/constructs/index.html`. Continuam sem atributos ou distribuição; detalhes em `ANIMACOES_CONSTRUCTOS.md`.

Atualização de Slimes em 30/11/2026: as quatro novas formas tiveram artes aprovadas e animações preparadas em registro separado, com prévia em `previews/slimes/index.html`. Continuam sem novos atributos, dano elemental ou distribuição; detalhes em `ANIMACOES_SLIMES.md`.

Atualização de Fantasmas em 30/11/2026: as três novas formas tiveram artes aprovadas e animações preparadas em registro separado, com prévia em `previews/ghost/index.html`. Continuam sem novos atributos ou distribuição; detalhes em `ANIMACOES_FANTASMAS.md`.

Atualização do Escorpião em 30/11/2026: arte aprovada e animações preparadas, com prévia offline em `previews/scorpion/index.html`. Ainda sem novos atributos ou aparição no pool; detalhes em `ANIMACAO_ESCORPIAO.md`.

Atualização posterior de 30/11/2026: os três tipos novos dos Mortos-vivos tiveram suas artes e animações preparadas em arquivos separados e página de prévia offline. Continuam fora do pool e sem novos atributos. Ver `ANIMACOES_MORTOS_VIVOS.md`. Os limites abaixo descrevem a etapa original de organização das famílias.

Na etapa original de organização não foram criadas artes, animações, habilidades, efeitos elementais, novos atributos ou novas regras de aparição. As atualizações acima documentam os lotes posteriores de arte. O slime verde continua nos mesmos andares e com o mesmo combate; sua posição depois do azul é planejamento para quando o novo tipo entrar nas partidas. Fogo no elmo, asas da gárgula e os elementos dos slimes registram a intenção visual, sem conceder automaticamente voo, dano ou resistência.

Próximas etapas dependem de escopo próprio: avaliar as artes/animações preparadas, definir atributos/efeitos e distribuir o conteúdo. O planejamento abaixo amplia o horizonte anterior de 30 para 50 andares. O chefe opcional já implementado reutiliza os tipos ativos e não habilita os dezenove candidatos.

## Plano detalhado do pool — andares 1 a 50

Registrado em 01/12/2026 a pedido explícito do usuário: apenas anotar o plano; planejar os demais sistemas antes de começar a implementação. Esta seção substitui a proposta anterior de distribuição em trinta andares. Os tipos e intervalos abaixo são uma proposta de design documentada, não uma configuração ativa ou declaração de equilíbrio testado. Detalhes novos desta tabela ainda podem ser revistos no fechamento do planejamento.

### Objetivo e sequência de decisões

Aproveitar os 24 tipos existentes durante cinquenta andares, apresentando todos até o 40 e usando os dez últimos para recombinações. O andar 50 é um marco de conteúdo, sem encerramento obrigatório. A continuação depois do 50 reutilizará a biblioteca sem reiniciar a dificuldade; fórmula, pesos e sequência além desse marco ficam pendentes.

Ordem de planejamento definida pelo usuário: distribuição dos inimigos → atributos base, bônus e penalidades das raças/classes → atributos e crescimento dos inimigos usando o herói como referência → equipamentos e sua contribuição para compensar a diferença de progressão. Só implementar depois de concluir o planejamento e receber autorização própria. Não começar o balanceamento das raças/classes como parte deste registro.

Itens devem fornecer progresso e escolhas relevantes; é necessário conferir se a combinação Vida × Armadura × regeneração dos inimigos não cria uma diferença excessiva que nenhum equipamento plausível consiga compensar. Essa ressalva não define novas fórmulas. O andar não equivale ao nível do personagem: explorar e descer cedo produzem XP e equipamento diferentes.

### Pool por andar

Cada linha contém dois a quatro tipos elegíveis para aquele andar. Nomes completos/IDs constam no catálogo acima. Nesta tabela, “sem cabeça”, “com crânio”, “armadura desgastada” e “armadura conservada” referem-se aos quatro tipos de esqueleto; “armadura possuída” é sempre o fantasma `armor`. “Slime Venenoso” corresponde a `slime`. As estreias são de encontros comuns na futura distribuição, inclusive para tipos que já aparecem mais cedo na versão atual.

| Andar | Tipos do pool | Primeira aparição planejada |
| ---: | --- | --- |
| 1 | Rato; slime límpido | Rato; slime límpido |
| 2 | Rato; slime límpido; cogumelo | Cogumelo |
| 3 | Cogumelo; rato; esqueleto decapitado | Esqueleto Decapitado |
| 4 | Esqueleto Decapitado; slime límpido; besouro | Besouro |
| 5 | Cogumelo; besouro; slime venenoso | Slime Venenoso |
| 6 | Esqueleto Decapitado; rato; esqueleto errante | Esqueleto Errante |
| 7 | Slime Límpido; cogumelo; besouro | — |
| 8 | Esqueleto Errante; esqueleto decapitado; slime venenoso | — |
| 9 | Rato; besouro; cogumelo | — |
| 10 | Esqueleto Errante; slime límpido; slime venenoso | — |
| 11 | Cogumelo; slime venenoso; planta carnívora | Planta carnívora |
| 12 | Planta carnívora; besouro; slime límpido | — |
| 13 | Besouro; rato; escorpião | Escorpião |
| 14 | Escorpião; cogumelo; planta carnívora | — |
| 15 | Esqueleto Errante; slime límpido; fantasma simples | Fantasma simples |
| 16 | Fantasma simples; esqueleto decapitado; slime venenoso | — |
| 17 | Planta carnívora; besouro; golem de barro | Golem de barro |
| 18 | Golem de barro; escorpião; cogumelo | — |
| 19 | Esqueleto Errante; fantasma simples; esqueleto saqueador | Esqueleto Saqueador |
| 20 | Esqueleto Saqueador; golem de barro; slime venenoso | — |
| 21 | Cogumelo; planta carnívora; Ent | Ent |
| 22 | Golem de barro; escorpião; golem de rocha | Golem de rocha |
| 23 | Fantasma simples; esqueleto errante; fantasma com espada | Fantasma com espada |
| 24 | Esqueleto Saqueador; besouro; armadura possuída | Armadura possuída |
| 25 | Golem de barro; escorpião; slime incandescente | Slime Incandescente |
| 26 | Fantasma simples; fantasma com espada; slime glacial | Slime Glacial |
| 27 | Ent; planta carnívora; slime venenoso; cogumelo | — |
| 28 | Golem de rocha; golem de barro; slime incandescente; besouro | — |
| 29 | Armadura possuída; esqueleto saqueador; fantasma simples; slime glacial | — |
| 30 | Ent; golem de rocha; escorpião; fantasma com espada | — |
| 31 | Golem de rocha; slime incandescente; gárgula | Gárgula |
| 32 | Golem de barro; fantasma simples; slime relâmpago | Slime Relâmpago |
| 33 | Esqueleto Saqueador; fantasma com espada; esqueleto legionário | Esqueleto Legionário |
| 34 | Ent; gárgula; planta carnívora; slime glacial | — |
| 35 | Golem de rocha; slime incandescente; golem de magma | Golem de magma |
| 36 | Esqueleto Legionário; escorpião; fantasma simples; slime venenoso | — |
| 37 | Armadura possuída; slime relâmpago; golem de ferro | Golem de ferro |
| 38 | Golem de magma; gárgula; golem de barro; slime incandescente | — |
| 39 | Ent; golem de ferro; planta carnívora; slime glacial | — |
| 40 | Fantasma simples; fantasma com espada; cavaleiro espectral | Cavaleiro espectral |
| 41 | Esqueleto Legionário; esqueleto saqueador; fantasma com espada; slime glacial | — |
| 42 | Ent; planta carnívora; escorpião; slime venenoso | — |
| 43 | Golem de ferro; golem de barro; slime relâmpago; besouro | — |
| 44 | Cavaleiro espectral; fantasma simples; armadura possuída; slime límpido | — |
| 45 | Golem de magma; golem de rocha; gárgula; slime incandescente | — |
| 46 | Ent; cogumelo; fantasma com espada; slime glacial | — |
| 47 | Esqueleto Legionário; armadura possuída; escorpião; slime relâmpago | — |
| 48 | Golem de ferro; golem de magma; golem de barro; slime límpido | — |
| 49 | Cavaleiro espectral; gárgula; fantasma simples; slime venenoso | — |
| 50 | Cavaleiro espectral; golem de magma; Ent; esqueleto legionário | — |

### Distribuição dentro do andar — proposta inicial

- Manter como referência os 8–15 inimigos comuns atuais e um chefe opcional adicional. O conteúdo muda sem depender de aumentar continuamente a quantidade; mexer nessa quantidade também altera XP, drops e pressão de ataques simultâneos.
- Pool elegível não é uma fila fixa de inimigos nem exige quantidades iguais. Usar dois a quatro tipos efetivamente presentes, respeitando o máximo da linha. Nos andares com quatro candidatos, alternar entre três e quatro presentes permite variar a composição. Garantir a presença do tipo estreante no seu andar de apresentação, sem exigir que o jogador o mate para descer.
- Na estreia de uma espécie, reservar um ou dois exemplares comuns, incluídos no total do andar. Preencher o restante com os tipos conhecidos daquela linha. O andar 1 é a exceção inicial: os dois tipos básicos já compõem o encontro inteiro. Não permitir que o sorteio comum acrescente exemplares além do limite de estreia.
- Escolher predominância pela seed entre os tipos conhecidos selecionados, de maneira que partidas diferentes possam destacar criaturas diferentes na mesma profundidade. Faixas candidatas de peso: dois tipos 60/40; três tipos 50/30/20; quatro tipos 40/30/20/10. Pesos são relativos para o sorteio restante, não porcentagens finais garantidas após reservas/arredondamento. Números e restrições aguardam revisão junto dos atributos; não são aprovados como balanceamento final.
- Quando houver poucas criaturas, reservar ao menos um exemplar de cada tipo selecionado antes de distribuir as vagas restantes. Evitar que um sorteio independente gere acidentalmente um andar inteiro de uma única espécie. Em estreia, a reserva de um ou dois exemplares substitui a reserva comum daquela espécie.
- Selecionar/embaralhar tipos e posições com fluxo de seed próprio, preservando a independência da geração do mapa e do loot. A mesma seed, andar e versão das regras devem reproduzir o encontro; variedade não deve depender de relógio, ordem de chamadas da interface ou da build equipada.
- A tabela evita pools idênticos consecutivos, alterna famílias e traz tipos antigos de volta em novas companhias. A ordem dos nomes na linha não determina peso, ameaça ou chefe. Predominância não deve ficar presa ao primeiro nome listado.
- A estreia deve permitir leitura do adversário: evitar colocar os novos exemplares sobrepostos em um único encontro e preservar a área inicial protegida. Distâncias, agrupamento e limites de ameaças simultâneas serão definidos depois dos atributos/comportamentos, sem prometer algoritmo espacial novo nesta etapa.
- Inimigos básicos que reaparecem continuam escalando conforme a profundidade, mas devem conservar seu papel relativo. Um cogumelo tardio pode ser acompanhante mais frágil de um Ent; não precisa virar equivalente ao Ent em resistência. Famílias não significam automaticamente uma hierarquia universal de força.

### Chefes e identidade dos encontros

O chefe atual copia o tipo mais numeroso dos comuns (apesar de a função se chamar dominantEnemyFamily), com desempate pela seed, Vida dobrada e tamanho 1,5. Conservar essa regra é a referência inicial: variar predominância tende a variar o chefe. O chefe permanece adicional e opcional, com rota de acesso à escada preservada.

Não há chefe exclusivo ou obrigatório no andar 50. O limite de um ou dois estreantes refere-se aos comuns: se houver empate na maioria, a regra atual pode escolher a espécie estreante como chefe. Decidir no fechamento do plano se isso será permitido ou se a estreia ficará excluída do sorteio de chefe; não alterar silenciosamente a regra existente.

Para aproveitar cinquenta andares, a futura ficha de cada espécie precisa diferenciá-la por alguma combinação de resistência, fragilidade, dano, ritmo ou movimento. Não são necessárias 24 habilidades exclusivas. Evitar composições em que todos sejam simultaneamente muito resistentes, muito regenerativos e perigosos; a dificuldade também depende de quais inimigos podem alcançar o herói juntos.

Slime Incandescente/gelo/raio/veneno, chama do cavaleiro, madeira do Ent e asas da gárgula descrevem arte/identidade; não implementam automaticamente dano elemental, fraquezas, controle, regeneração ou voo. Esses comportamentos/atributos precisam de definição própria. Não assumir habilidade à distância por causa da aparência da criatura.

### Pendências antes da implementação

1. Revisar os pools acima junto das identidades e atributos finais de raças/classes.
2. Definir a ficha dos 24 tipos e sua curva usando personagens físicos, mágicos e defensivos como referências, sem escalar pela build real do jogador.
3. Fechar pesos, escolha de três/quatro espécies, quantidade de estreantes, proteção de estreia/chefe e limites de encontros simultâneos.
4. Planejar equipamentos, raridade, extras e drops com a progressão plausível de XP/loot de quem explora e de quem desce cedo. Bons itens devem continuar sendo vantagem.
5. Conferir os marcos 1/5/10/15/20/25/30/35/40/45/50 e as transições de estreia. Medir tempo para matar, acertos suportáveis, gasto/recuperação de Energia e impacto de Armadura/regeneração. Essas medições ainda não foram executadas para o pool proposto.
6. Planejar a continuação após o 50, sem reiniciar números ou exigir arte nova por faixa; não usar repetição automática do andar 50 como se fosse a proposta final do infinito.
7. Somente após concluir o planejamento, apresentar o escopo de implementação e aguardar autorização. O registro documental atual não habilita os dezenove candidatos, não muda os cinco ativos e não autoriza commit/push.
