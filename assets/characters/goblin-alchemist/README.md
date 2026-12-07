# Goblin / Alquimista — Sombrio C

P-GOBLIN-ALQUIMISTA-20261204, produzido na Principal de casa, seguindo o pedido de próxima classe e a prancha aprovada. approved.png preserva a referência previews/races/goblin-classes-20261204/goblin-alchemist.png. Couro escuro, faixa bordô, duas poções verdes fixas e acessórios; cabeça descoberta e identidade do Goblin mantidas.

## Fontes e preparação

Sete pedidos imagegen completos em prompts.json, com referências, caminhos originais e fontes locais. Cinco pranchas 3×3 representam Leste, Sul, Norte, Sudeste e Nordeste: repouso, quatro passos, preparação, impacto, continuação e recuperação. Duas fontes laterais 2×2 completam oito fases com apoios opostos. Cada quadro contém o corpo inteiro desenhado; armas continuam separadas. Recortes individuais alchemist-0.png a alchemist-7.png alimentam o preparador lateral.

Preparadores existentes reutilizados sem mudança nesta etapa.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-alchemist goblin-alchemist
- node tools/prepare-goblin-explorer-lateral.cjs goblin-alchemist alchemist

Atlas goblin-alchemist.webp 2880×1440 e alchemist.webp 2560×288, células 320×288, escala 21/236, apoio 264, âncora 160. Preparação isola, recorta, escala uniformemente e registra os desenhos. registration.js contém os centros medidos dos punhos; renderer.js reutiliza o padrão Elementalista e as funções compartilhadas characterView/equippedWeapon. Pranchas registration-*.png e alchemist-registration.png permitem conferir poses e coordenadas.

## Integração e verificação

Somente o perfil/módulo goblin-alchemist foi ligado em gameplay-art.js e index.html. Seleção, mundo, inventário, HUD e Isca usam a mesma arte e as 25 armas atuais. Crop do HUD 51,10,67 em coordenadas lógicas 160×144. Regras de atributos, dano e habilidades não mudaram.

Teste node validation/goblin-alquimista.cjs compara 99 origens/7.128 poses com captura anterior à mudança, verifica 1.824 desenhos/25 armas, mãos, espelhamento, consumidores e atributos. Gera oito-direcoes.png, animacoes.webp e validation.json em previews/races/goblin-alchemist. Página offline com seleção das 25 armas e pausa nesse diretório. Execuções realmente concluídas e tentativas no fechamento da revisão operacional.

Os testes históricos de Guardião/Elementalista preservam suas fixtures e excluem somente as aparências substituídas posteriormente, agora cobertas pelos testes novos. HUD de carregamento atrasado usa Fantasma/Guardião, ainda legado, preservando as asserções. Canvas/DOM simulado não comprova playback nativo, naturalidade perfeita ou equilíbrio de uma run; conferência estética continua necessária. Entrega local, sem commit/push ou propagação à Frente 2. Reversão seletiva do novo módulo/registros após conferir dependências posteriores. Seis classes Goblin aguardam produção completa.
