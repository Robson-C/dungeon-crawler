# Inimigos, famílias e chefes

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Ficha base única por tipo · Principal local · 17/12/2026

Cada tipo mantém uma ficha base em todos os andares. O andar determina o bônus de crescimento. Para ajustar um inimigo, edite sua ficha em `enemyBaseAttributes`. Para ajustar o ritmo de evolução, revise a fórmula de crescimento. O conjunto de inimigos de cada andar só define quais tipos podem aparecer.

Valores no nível 1, antes de qualquer crescimento ou bônus de encontro

| Tipo | Vida comum | Vida do chefe | Força | Vigor | Resistência a veneno | Resistência elétrica |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Rato | 30 | 60 | 26 | 3 | 25 | 0 |
| Slime Límpido (azul) | 50 | 100 | 18 | 5 | 0 | −15 |

Em [game.js](../../game.js), `enemyStatsAtLevel` calcula os valores diretamente da mesma ficha em qualquer nível. A geração, os chefes e o [Catálogo](../../catalog.js) consultam a mesma função. A Força do Rato entra no cálculo de dano físico antes da Armadura. O Slime azul recebe o dano integral de veneno, inclusive de habilidades e equipamentos. Com o Vigor menor, sua Vida máxima e sua regeneração absoluta também caem. O Slime Venenoso tem outro perfil.

No andar 2 o Rato tem 29 de Força. O Slime azul continua com 50 de Vida e 0 de resistência a veneno. Seu Vigor chega a 6 no andar 5, quando sua Vida passa a 60. [Simulação, decisão do chefe e limites](../balanceamento/inimigos-20261217/README.md). A [matriz](ESTADO_DOS_SISTEMAS.md) registra a situação local e o histórico.

## Disponibilidade

enemyTypes registra 24 tipos em seis famílias: undead/slimes/monsters/ghosts/constructs/naturals. Todos estão ativos em availableEnemyTypes e no pool da Principal após integração da Frente 2. Os quatro Mortos-vivos se chamam Esqueleto Decapitado, Errante, Saqueador e Legionário; seus IDs técnicos permanecem skeleton/skeleton-skull/skeleton-worn-armor/skeleton-full-armor.

## Bases de crescimento de seis tipos

| Tipo | Força | Vigor | Vontade | Poder | Armadura | Fogo/gelo/veneno/raio |
| --- | --- | --- | --- | --- | --- | --- |
| skeleton |27|4|2|2|5|0/25/50/0|
| slime |21|7|1|2|2|25/0/75/0|
| slime-blue |18|5|1|2|1|0/0/0/−15|
| rat |26|3|1|1|1|0/0/25/0|
| beetle |24|5|1|1|6|0/25/0/25|
| armor |30|7|2|3|7|25/25/0/50|

O nível corresponde ao andar. Cada atributo cresce sobre sua base fixa pela fórmula `piso(base × (100 + taxa × (andar − 1)) / 100)`. Força e Poder crescem 12%, Vigor e Vontade 6%, Armadura 2%. O jogo arredonda para baixo e depois aplica os bônus de encontro. A Vida equivale a dez vezes o Vigor e a Energia a dez vezes a Vontade. Ambos começam cheios. Vigor não concede Armadura aos inimigos. As resistências vêm do perfil e não crescem com o nível.

## Pool e população

enemy-pool.js define 50 linhas com dois a quatro candidatos por andar; todos estreiam até o 40. Cada andar gera 8–15 comuns finitos mais chefe. Dois/três candidatos aparecem todos; quatro candidatos sorteiam três ou quatro. Fora do andar 1, estreantes recebem 1–2 comuns, sem entrar nas vagas extras. Conhecidos dividem as vagas restantes por pesos relativos embaralhados 60/40, 50/30/20 ou 40/30/20/10, após as reservas. A sequência final é embaralhada entre as posições. RNG de encontro separado de mapa/XP/loot; mesma seed/andar/quantidade reproduz a composição. Acima do 50, o fallback legado usa skeleton/slime/rat/beetle/armor com pesos 20/10/20/30/20. Não é a curva infinita definitiva.

## IA e combate

Percepção2,875unidades com linha livre, perda de interesse a6unidades; dano dobra percepção por2s para5,75unidades (internamente46/96/92). Lembra posição vista, não segue automaticamente atrás de parede. Patrulha 1–3 tiles, chance 50% nas verificações 10 s, RNG próprio. Gelo bloqueia atualização da IA.

Velocidade3,0625unidades/s; inicia ataque até1,0625unidade, acerto com alcance1,1875unidade e geometria (internamente:49/s,17e19). Ciclo1,2s, preparação≈0,3667s e resto recuperação. Ataques atuais físicos contra Armadura, inclusive Slime Venenoso: nome não aplica veneno. Isca pode ser vítima; vivos regeneram pelos atributos. Com Controle Mental, a mesma criatura pode atacar hostis ou ser atacada por eles: escolhe adversário visível, conserva atributos/Vida e segue o herói quando aliada sem alvo. Fraqueza reduz seu dano causado; fica suspensa enquanto aliada, com duração correndo. Regras de equipes, mortes/recompensa e imunidade de chefe em [05](05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026).

## Chefe

Geração acrescenta tipo predominante dos comuns; dominantEnemyFamily tem nome histórico, mas conta type. Desempate por RNG próprio. Posição 2–6 tiles da escada com rota acessível mesmo vivo. Vida×2, escala/raio×1,5; outros status iguais. Drop 1–3 garantido. Enfrentar é opcional para descer.

## Plano e integração

[Pool 1–50](../inimigos/FAMILIAS_E_TIPOS.md) e [regras funcionais](../inimigos/POOL_FUNCIONAL.md) estão implementados e integrados localmente. A [tabela de 06/12](../inimigos/balanceamento-20261206/README.md) registra os 24 perfis antes da revisão do Rato e do Slime azul. As outras 22 bases permanecem iguais. Elementos/habilidades, números definitivos e curva acima do 50 continuam pendentes.

Os registros da [integração anterior](REVISAO_FINAL.md) documentam a situação de 03/12. A [coordenação atual](../../COORDENACAO.md) mantém a Principal e a Frente 2.

## Interações da IA e dos perfis

| Situação | Comportamento atual da Principal | Relação com outros sistemas |
| --- | --- | --- |
| Alvo visível/próximo | Percebe e inicia perseguição/ataque | Paredes/baús e trajetória limitam movimento; sem habilidade elemental específica por família |
| Dano recebido | Alerta temporário e número/flash | Básico, habilidades e veneno usam notificações de dano |
| Prisão de Gelo | Não atualiza IA enquanto válida | Exceção de veneno passivo/P11 pode causar dano mantendo prisão |
| Isca válida no alcance | Pode redirecionar agressão | Recebe impactos; não coleta nem recompensa por ser destruída |
| Inimigo ferido e vivo | Regen pelo máximo e Vigor | Reduz dano líquido de builds lentas; depende do equilíbrio futuro |
| Morte | Uma recompensa por dropRolled | XP pode abrir nível e interromper a sequência de efeitos até retomar |

O chefe nasce com o dobro da Vida e 1,5 vez o tamanho e o raio do comum. Os demais atributos seguem o perfil do tipo naquele andar. Como a regeneração usa percentual do máximo, o dobro de Vida implica recuperação absoluta maior com a mesma taxa. Ser maior altera a colisão, mas a geração testa rota até a escada com ele vivo. Não há arena/fechamento de passagem obrigatório.

Títulos antigos por tipo não abrangem automaticamente parentes novos: um bônus contra skeleton não se estende a skeleton-skull. Família serve ao agrupamento do catálogo e à identidade de conteúdo; cores, asas/fogo e nomes não concedem dano, voo, imunidade, habilidade ou resistência sem perfil/regra explícitos. O herói Fantasma não deve ser confundido com o tipo inimigo ghost.

## Fontes e cobertura disponível

- [enemy-definitions.js](../../enemy-definitions.js): enemyFamilies, enemyTypes e availableEnemyTypes.
- [game.js](../../game.js): enemyBaseAttributes, enemyStatsAtLevel, enemyPoolFor, populateFloor e updateEnemy.
- [floor-boss.js](../../floor-boss.js): dominantEnemyFamily, createFloorBoss e bossItemCount.

Testes relacionados (execuções da integração atual discriminadas no parecer): [familias-tipos.cjs](../../validation/familias-tipos.cjs), [alerta-patrulha.cjs](../../validation/alerta-patrulha.cjs), [chefe-andar.cjs](../../validation/chefe-andar.cjs), [regras-combate.cjs](../../validation/regras-combate.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.


## Controle pelo Gancho — 04/12/2026

`updateEnemy` também consulta `abilities.hookControlled`: o alvo não anda nem ataca durante o arraste, nem no segundo de stun após um Gancho evoluído. A preparação de ataque é interrompida ao iniciar o puxão, e a IA decide novamente quando liberada. Continua recebendo dano. Paredes, baús, outros corpos e o próprio herói interrompem o trajeto no último ponto válido; inimigos maiores usam seu raio normal. O destino é a posição do herói no impacto, sem persegui-lo depois. O controle é independente da Prisão de Gelo e não remove essa prisão por si; o dano do impacto segue a interação comum com Gelo. Ver capítulo 05 para tempos, amostragem e limpeza.
