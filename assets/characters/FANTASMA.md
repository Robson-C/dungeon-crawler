# Fantasma — quatro classes atuais

Escopo confirmado em 30/11/2026: Fantasma com Aventureiro, Guardião, Elementalista e Alquimista, com seleção/sorteio, retratos e repouso/corrida/ataque nas oito direções. A raça começa com **Isca Ilusória fixa**, sem modificadores de atributos nesta etapa. Fantasma Alquimista mantém também Frasco Venenoso, no segundo slot.

## Artes

Quatro fontes foram geradas pelo `image_gen.imagegen` integrado, com transparência. Os atlas de cada classe do Vampiro serviram de referência para trajes/poses; a primeira versão do Fantasma serviu como referência de identidade para as outras três. Pele azul-clara, cabelo branco e olhos luminosos distinguem a raça. Os trajes continuam próprios de cada classe, sem trocar o personagem por um lençol genérico ou modificar sua colisão.

| Classe | Fonte preservada | Atlas do jogo |
| --- | --- | --- |
| Aventureiro | `sources/ghost-adventurer.png` | `ghost-adventurer.webp` |
| Guardião | `sources/ghost-guardian.png` | `ghost-guardian.webp` |
| Elementalista | `sources/ghost-elementalist.png` | `ghost-elementalist.webp` |
| Alquimista | `sources/ghost-alchemist.png` | `ghost-alchemist.webp` |

Prompts completos e nomes dos arquivos gerados estão em `ghost-prompts.json`. As fontes foram copiadas para o projeto; nenhum recurso de execução depende da pasta de geração. Não houve CLI/API externa, dependência nova ou substituição de sprites anteriores.

## Preparação e desenho

Executar da raiz: `node tools/prepare-ghost-atlases.cjs`. O preparador compartilhado recebeu apenas a nova raça permitida e mantém o algoritmo usado por Demônio e Vampiro. Cada atlas tem 1440×720, com nove poses em cinco vistas, espelhadas para as oito direções. Colunas: repouso, quatro passos de corrida, três poses de golpe e retorno. As armas continuam separadas, com as quinze aparências existentes.

Empunhaduras do Fantasma ficam em `ghostGrips`, com ajuste da pose frontal de contato por classe em `ghostFrontContactGrips`, dentro de `gameplay-art.js`. Os enquadramentos de rosto estão em `hudPortraitCrops`, em `game.js`, sem leitura de pixels durante a partida. Corpo e trajes têm bordas suaves na arte, sem mudar a opacidade global das outras raças.

## Isca Ilusória

A implementação da habilidade foi preservada: custa 16 de Energia, recarga de 7s e duração máxima de 6s, desaparecendo no segundo impacto conectado. A cópia conserva raça/classe/arma do momento da criação, move-se por clique direito e não ataca. Corpo e arma são compostos antes de aplicar 50% de opacidade uma única vez. Essa cópia é mais transparente que o personagem principal, sem acrescentar um novo efeito de invulnerabilidade ou travessia de paredes ao jogador.

## Validação e limites

`node validation/fantasma.cjs` verifica quatro classes, 256 poses em oito direções, quatro passos distintos de corrida por vista, 60 trocas de armas, empunhaduras, retratos, atributos, seleção, custos/recarga e aparência/controle/dois impactos da Isca, mochila inicial e reinício. A regressão `isca-controlavel.cjs` também percorre todas as sete raças/quatro classes, conferindo a cópia real de corpo/arma com 50% de opacidade. Sua prancha acompanha a quantidade real de raças e classes.

Evidências em `git rev-parse --git-path codex-evidence/fantasma-quatro-classes-20261130-161213`: pranchas, animação, logs, reprodutibilidade e revisão final. São desenhos reais em Canvas e DOM/eventos simulados, sem ler perfil real. A tentativa de abrir `index.html` no navegador interno foi rejeitada pela política de URL por usar `file://`; a conferência nativa ficou pendente. Não houve servidor de contorno, navegador externo ou controle do PC.

Backup seletivo e hashes dos arquivos anteriores, incluindo Demônio e Vampiro não commitados, em `git rev-parse --git-path codex-backups/fantasma-quatro-classes-20261130-161213`. Reverter somente os trechos/arquivos desta etapa e os novos arquivos identificados no manifesto final, preservando avanços anteriores/posteriores e outras worktrees. Sem commit ou push nesta etapa.
