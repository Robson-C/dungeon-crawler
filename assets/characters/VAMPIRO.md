# Vampiro — quatro classes atuais

Escopo confirmado em 30/11/2026: Vampiro com Aventureiro, Guardião, Elementalista e Alquimista, com repouso/corrida/ataque nas oito direções, seleção/sorteio e retratos. A descrição é exatamente **+50% regeneração de vida**. Não existe habilidade racial fixa nem modificador de atributos adicional nesta etapa.

## Artes e preparação

Quatro fontes foram geradas pelo `image_gen.imagegen` integrado, com transparência, usando os atlases do Dracônico para trajes/poses e o primeiro Vampiro como referência de identidade nas outras três classes. Pele pálida, cabelo preto, olhos vermelhos e ausência de chifres distinguem a raça. Os prompts completos e nomes dos arquivos gerados estão em `vampire-prompts.json`. Não houve CLI/API externa, novas dependências ou substituição de sprites anteriores.

| Classe | Fonte preservada | Atlas do jogo |
| --- | --- | --- |
| Aventureiro | `sources/vampire-adventurer.png` | `vampire-adventurer.webp` |
| Guardião | `sources/vampire-guardian.png` | `vampire-guardian.webp` |
| Elementalista | `sources/vampire-elementalist.png` | `vampire-elementalist.webp` |
| Alquimista | `sources/vampire-alchemist.png` | `vampire-alchemist.webp` |

Da raiz, executar `node tools/prepare-vampire-atlases.cjs`. O algoritmo anterior do Demônio foi extraído para `tools/prepare-character-atlases.cjs`, com wrappers para cada raça. Atlases têm 1440×720: nove poses em cinco vistas, espelhadas para oito direções, mantendo arma separada e a estrutura de animação atual. A preparação isola a figura principal de cada célula e compartilha escala/base entre as poses de cada vista. A empunhadura está em `vampireGrips` e os enquadramentos em `hudPortraitCrops`, sem leitura de pixels durante a partida.

## Passiva

Em `game.js`, `healthRegenerationMultiplier: 1.5` multiplica a recuperação normal de Vida depois do teto da taxa. Não altera Energia, Vigor, máximo de Vida, custo/recarga ou cura direta. O máximo de Vida continua respeitado e mortos não regeneram. A característica acompanha equipamentos e níveis sem duplicar sua aplicação. Monstros e outras raças conservam a taxa anterior.

## Validação e limites

`node validation/vampiro.cjs` verifica as quatro classes, 256 poses, quatro quadros distintos de corrida por vista, 60 trocas entre as quinze armas, mãos/retratos, descrição, seleção, atributos, ausência de slot racial e reinício. Confere 49 comparações de regeneração em raças/Vigor distintos, além de limite normal ultrapassado, máximo, mortos, Energia, pulsos de 500ms, equipamentos, Vigor, nível, foco e andar. As regressões de origem trabalham com seis raças e quatro classes, totalizando 24 combinações.

Evidências da etapa em `git rev-parse --git-path codex-evidence/vampiro-quatro-classes-20261130-151644`: pranchas, animação, logs, reprodutibilidade e revisão final. São Canvas real e DOM/eventos simulados, sem ler perfil real. A indisponibilidade do navegador interno foi verificada na etapa do Demônio nesta mesma sessão; conferência nativa permanece pendente, sem alternativa externa ou controle do PC.

Backup anterior, preservando o Demônio e os demais arquivos locais, em `git rev-parse --git-path codex-backups/vampiro-quatro-classes-20261130-151644`. Reverter somente os arquivos/trechos relacionados a esta etapa e os novos arquivos identificados no manifesto, respeitando o trabalho posterior. Não restaurar o checkout inteiro nem alterar outras worktrees. Sem commit ou push nesta etapa.
