# Goblin / Curandeiro — Hierofante A

P-GOBLIN-CURANDEIRO-20261204, produzido na Principal de casa após aprovação com aplique. approved.png preserva a referência previews/races/goblin-classes-20261204/goblin-healer.png. Túnica longa bordô aberta, ombreira e faixas marfim com bordas bordô/douradas, gola alta, luvas sem dedos, botas marrons e acessórios dourados. Identidade Esguio aprovada e cabeça descoberta.

## Fontes e preparação

Sete pedidos imagegen integrados em prompts.json, com textos completos, referências, caminhos originais e cópias locais. Cinco fontes3×3 representam Leste/Sul/Norte/Sudeste/Nordeste: repouso/quatro passos/preparação/impacto/continuação/recuperação. Duas fontes laterais2×2 completam oito fases com apoios opostos. Corpos inteiros desenhados por quadro, arma separada, punhos fechados; túnica abre ao correr mostrando as pernas. Recortes individuais healer-0.png a healer-7.png alimentam o preparador lateral.

Preparadores existentes reutilizados sem alteração nesta tarefa.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-healer goblin-healer
- node tools/prepare-goblin-explorer-lateral.cjs goblin-healer healer

Atlas goblin-healer.webp2880×1440 e healer.webp2560×288, células320×288, escala21/236, apoio264 e âncora160. Preparação isola/recorta/escala uniformemente/registra desenhos completos; nenhuma articulação por partes. registration.js registra53centros de punho; pranchas registration-*.png e healer-registration.png permitem inspeção. Renderer deriva do Berserker e usa characterView/equippedWeapon compartilhados, com a arma atrás do corpo nas vistas traseiras, inclusive quando a mão está oculta pelo tronco.

## Integração e verificação

Dois registros goblin-healer em gameplay-art.js e dois scripts em index.html. Seleção/mundo/inventário/HUD/Isca usam a mesma aparência e25armas. Crop do HUD51,10,67 em coordenadas lógicas160×144. Cura, atributos, dano, habilidades e catálogo preservados.

node validation/goblin-curandeiro.cjs compara99origens/7.128poses com fixture capturada antes da ligação, incluindo as cinco classes Goblin novas anteriores. Verifica1.824desenhos/25armas, mãos/espelhamento, consumidores e atributos Goblin/Curandeiro Força9/Vigor9. Gera oito-direcoes.png, animacoes.webp de16quadros e validation.json em previews/races/goblin-healer; página offline com seletor de25armas/pausa no mesmo diretório.

Fixtures históricas preservadas, excluindo só aparências deliberadamente trocadas depois e cobertas pelos testes mais novos. Execuções reais/tentativas/limites no fechamento operacional. Canvas/DOM simulado e pranchas não comprovam playback nativo ou naturalidade perfeita. Trabalho local na Principal, sem commit/push/propagação à Frente2 ou novo backup integral. Reversão seletiva do módulo/ligação após conferir dependências posteriores, preservando outras mudanças. Quatro classes Goblin aguardam produção completa.
