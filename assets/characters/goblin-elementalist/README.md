# Goblin / Elementalista — Casaco dividido B

P-GOBLIN-ELEMENTALISTA-20261204, produzido pela Principal de casa. Pedido do usuário: próxima classe Goblin com agilidade, seguindo a ordem da prancha aprovada e o conjunto completo já definido. Identidade/traje em approved.png, cópia da referência previews/races/goblin-classes-20261204/goblin-elementalist.png.

## Fontes e preparação

Sete pedidos imagegen integrados em prompts.json, com textos completos/referências/caminhos originais. Cinco fontes3×3 em sources representam Leste/Sul/Norte/Sudeste/Nordeste, com repouso/quatro passos/preparação/impacto/continuação/recuperação. Fonte lateral4×2 e correção2×2 para os quatro quadros opostos; oito recortes individuais alimentam o preparador. Corpo inteiro desenhado em cada quadro, arma separada. O casaco azul/dourado com punhos/faixa marfim segue a referência aprovada.

Preparadores existentes reutilizados, sem alterar seu código nesta etapa.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-elementalist goblin-elementalist
- node tools/prepare-goblin-explorer-lateral.cjs goblin-elementalist elementalist

Atlas goblin-elementalist.webp2880×1440 e lateral elementalist.webp2560×288, células320×288. Escala21/236, apoio264, âncora160. registration.js contém centros medidos dos punhos/ângulos; renderer.js deriva do módulo já usado pelo Guardião, usando characterView/equippedWeapon compartilhados. Preparação isola/recorta/escala uniformemente/posiciona; não articula pedaços do corpo.

## Jogo e validação

Registro específico goblin-elementalist em index.html/gameplay-art.js. Mundo, seleção, inventário, HUD e Isca usam o conjunto, com25armas separadas e as regras originais da classe. Crop do HUD51,10,67 em coordenadas lógicas160×144; fonte320×288. Outras origens preservadas por fixture capturada antes desta tarefa.

Teste node validation/goblin-elementalista.cjs compara99origens/7.128poses e verifica1.824desenhos com25armas, oito fases laterais, mãos/espelhamento/seleção/inventário/HUD/renderer da Isca e valores mecânicos. Gera previews/races/goblin-elementalist/oito-direcoes.png, animacoes.webp e validation.json. Página offline com25armas/pausa no mesmo diretório. Teste histórico do Guardião exclui somente a aparência Elementalista substituída deliberadamente; novo teste cobre a preservação do Guardião. Teste histórico de integração exclui ambas as trocas deliberadas, sem regravar fixtures antigas. Teste de atraso de retrato usa Goblin/Alquimista ainda legado, pois Elementalista agora possui módulo e imagem próprios.

Resultados executados e limitações no fechamento operacional. Canvas/DOM simulado não comprova playback nativo ou naturalidade perfeita; avaliação estética cabe ao usuário. Entrega local, sem commit/push/propagação à Frente2. Base Git e registros permitem reversão seletiva do módulo/registros, preservando demais alterações. Sete classes Goblin ainda aguardam sua etapa. Nenhuma regra de habilidade, atributo, alcance ou dano foi alterada.
