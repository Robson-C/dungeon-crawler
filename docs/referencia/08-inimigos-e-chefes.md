> **P-BALANCEAMENTO-INIMIGOS-20261206 — aplicado e validado na Principal:** 24 perfis completos, cinco bases antigas preservadas e19 provisórios substituídos. Curva linear sobre a base12% Força/Poder,6% Vigor/Vontade,2% Armadura por andar adicional; recursos10×atributo e resistências próprias. Nove verificações,96trajetórias numéricas e integridade passaram; sem playtest nativo, integração/publicação. Pool1–50 e legado51+ preservados; continuidade/endgame pendentes. Regras/tabela/resultados: docs/inimigos/balanceamento-20261206/README.md. Notas anteriores sobre19perfis1 e Vigor nos pares são históricas.

# Inimigos, famílias e chefes

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Disponibilidade

enemyTypes registra 24 tipos em seis famílias: undead/slimes/monsters/ghosts/constructs/naturals. Todos estão ativos em availableEnemyTypes e no pool da Principal após integração da Frente 2. Os quatro Mortos-vivos se chamam Esqueleto Decapitado, Errante, Saqueador e Legionário; seus IDs técnicos permanecem skeleton/skeleton-skull/skeleton-worn-armor/skeleton-full-armor.

## Perfis atuais — cinco anteriores preservados

| Tipo | Força | Vigor | Vontade | Poder | Armadura | Fogo/gelo/veneno/raio |
| --- | --- | --- | --- | --- | --- | --- |
| skeleton |27|4|2|2|5|0/25/50/0|
| slime |21|7|1|2|2|25/0/75/0|
| rat |23|3|1|1|1|0/0/25/0|
| beetle |24|5|1|1|6|0/25/0/25|
| armor |30|7|2|3|7|25/25/0/50|

Nível=andar. enemyStatsAtLevel aplica piso(base × (100 + taxa × (andar−1)) /100):12% para Força/Poder,6% para Vigor/Vontade e2% para Armadura por andar adicional, sempre sobre a base, sem crescimento composto. Resistências e fraquezas constantes. Recursos10×Vigor/Vontade, cheios no spawn. Bônus opcionais de encontro entram depois do escalonamento. Perfis inimigos próprios, sem Armadura adicional automática de Vigor.

## Pool e população

enemy-pool.js define 50 linhas com dois a quatro candidatos por andar; todos estreiam até o 40. Cada andar gera 8–15 comuns finitos mais chefe. Dois/três candidatos aparecem todos; quatro candidatos sorteiam três ou quatro. Fora do andar 1, estreantes recebem 1–2 comuns, sem entrar nas vagas extras. Conhecidos dividem as vagas restantes por pesos relativos embaralhados 60/40, 50/30/20 ou 40/30/20/10, após as reservas. A sequência final é embaralhada entre as posições. RNG de encontro separado de mapa/XP/loot; mesma seed/andar/quantidade reproduz a composição. Acima do 50, o fallback legado usa skeleton/slime/rat/beetle/armor com pesos 20/10/20/30/20. Não é a curva infinita definitiva.

## IA e combate

Percepção2,875unidades com linha livre, perda de interesse a6unidades; dano dobra percepção por2s para5,75unidades (internamente46/96/92). Lembra posição vista, não segue automaticamente atrás de parede. Patrulha 1–3 tiles, chance 50% nas verificações 10 s, RNG próprio. Gelo bloqueia atualização da IA.

Velocidade3,0625unidades/s; inicia ataque até1,0625unidade, acerto com alcance1,1875unidade e geometria (internamente:49/s,17e19). Ciclo1,2s, preparação≈0,3667s e resto recuperação. Ataques atuais físicos contra Armadura, inclusive Slime Venenoso: nome não aplica veneno. Isca pode ser vítima; vivos regeneram pelos atributos. Com Controle Mental, a mesma criatura pode atacar hostis ou ser atacada por eles: escolhe adversário visível, conserva atributos/Vida e segue o herói quando aliada sem alvo. Fraqueza reduz seu dano causado; fica suspensa enquanto aliada, com duração correndo. Regras de equipes, mortes/recompensa e imunidade de chefe em [05](05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026).

## Chefe

Geração acrescenta tipo predominante dos comuns; dominantEnemyFamily tem nome histórico, mas conta type. Desempate por RNG próprio. Posição 2–6 tiles da escada com rota acessível mesmo vivo. Vida×2, escala/raio×1,5; outros status iguais. Drop 1–3 garantido. Enfrentar é opcional para descer.

## Plano e integração

[Pool 1–50](../inimigos/FAMILIAS_E_TIPOS.md) e [regras funcionais](../inimigos/POOL_FUNCIONAL.md) estão implementados e integrados localmente. Os19perfis antes provisórios agora têm atributos/resistências próprios; tabela completa em [balanceamento06/12](../inimigos/balanceamento-20261206/README.md). Os cinco perfis acima foram preservados na base. Elementos/habilidades, números definitivos e curva acima do 50 continuam pendentes.

## O que já está ligado em cada cópia

A Principal carrega enemy-pool.js/active-enemy-art.js e os metadados das seis famílias. Os 24 tipos têm renderização e perfil ativo; Naturais deixaram de ser exclusivos das prévias. A integração migra o campo provisório Intelecto para Poder e conserva o restante do conteúdo da origem. As duas frentes continuam nas regras antigas de herói, sem sincronização reversa nesta tarefa.

A tabela completa está em FAMILIAS_E_TIPOS; as decisões de implementação, chefes e reservas estão em POOL_FUNCIONAL. A revisão operacional da Frente 2 registrou a conclusão mesmo com STATUS_FRENTE atrasado. O fechamento e os testes da integração na Principal são discriminados no parecer, sem atribuir os testes da origem à versão integrada.

## Interações da IA e dos perfis

| Situação | Comportamento atual da Principal | Relação com outros sistemas |
| --- | --- | --- |
| Alvo visível/próximo | Percebe e inicia perseguição/ataque | Paredes/baús e trajetória limitam movimento; sem habilidade elemental específica por família |
| Dano recebido | Alerta temporário e número/flash | Básico, habilidades e veneno usam notificações de dano |
| Prisão de Gelo | Não atualiza IA enquanto válida | Exceção de veneno passivo/P11 pode causar dano mantendo prisão |
| Isca válida no alcance | Pode redirecionar agressão | Recebe impactos; não coleta nem recompensa por ser destruída |
| Inimigo ferido e vivo | Regen pelo máximo e Vigor | Reduz dano líquido de builds lentas; depende do equilíbrio futuro |
| Morte | Uma recompensa por dropRolled | XP pode abrir nível e interromper a sequência de efeitos até retomar |

Chefe dobra Vida máxima/atual e tamanho; o restante do perfil mantém a base do tipo. Como a regeneração usa percentual do máximo, o dobro de Vida implica recuperação absoluta maior com a mesma taxa. Ser maior altera a colisão, mas a geração testa rota até a escada com ele vivo. Não há arena/fechamento de passagem obrigatório.

Títulos antigos por tipo não abrangem automaticamente parentes novos: um bônus contra skeleton não se estende a skeleton-skull. Família serve ao agrupamento do catálogo e à identidade de conteúdo; cores, asas/fogo e nomes não concedem dano, voo, imunidade, habilidade ou resistência sem perfil/regra explícitos. O herói Fantasma não deve ser confundido com o tipo inimigo ghost.

## Fontes e cobertura disponível

- [enemy-definitions.js](../../enemy-definitions.js): enemyFamilies, enemyTypes e availableEnemyTypes.
- [game.js](../../game.js): enemyBaseAttributes, enemyStatsAtLevel, enemyPoolFor, populateFloor e updateEnemy.
- [floor-boss.js](../../floor-boss.js): dominantEnemyFamily, createFloorBoss e bossItemCount.

Testes relacionados (execuções da integração atual discriminadas no parecer): [familias-tipos.cjs](../../validation/familias-tipos.cjs), [alerta-patrulha.cjs](../../validation/alerta-patrulha.cjs), [chefe-andar.cjs](../../validation/chefe-andar.cjs), [regras-combate.cjs](../../validation/regras-combate.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.


## Controle pelo Gancho — 04/12/2026

`updateEnemy` também consulta `abilities.hookControlled`: o alvo não anda nem ataca durante o arraste, nem no segundo de stun após um Gancho evoluído. A preparação de ataque é interrompida ao iniciar o puxão, e a IA decide novamente quando liberada. Continua recebendo dano. Paredes, baús, outros corpos e o próprio herói interrompem o trajeto no último ponto válido; inimigos maiores usam seu raio normal. O destino é a posição do herói no impacto, sem persegui-lo depois. O controle é independente da Prisão de Gelo e não remove essa prisão por si; o dano do impacto segue a interação comum com Gelo. Ver capítulo 05 para tempos, amostragem e limpeza.
