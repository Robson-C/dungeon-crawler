# Goblin / Berserker — Selvagem A

P-GOBLIN-BERSERKER-20261204, produzido na Principal de casa após confirmação explícita do escopo. approved.png é cópia exata da referência previews/races/goblin-classes-20261204/goblin-berserker.png. Traje de couro marrom sem mangas, ombreira de pelo, braços verdes expostos, faixas nos punhos, tecido vermelho curto na cintura, botas marrons e acessórios dourados. Identidade Esguio aprovada preservada.

## Fontes e preparação

Sete pedidos imagegen integrados em prompts.json, com textos completos, referências, caminhos originais e cópias locais. Cinco pranchas 3×3 representam Leste, Sul, Norte, Sudeste e Nordeste: repouso, quatro passos, preparação, impacto, continuação e recuperação. Duas fontes laterais 2×2 completam oito fases com apoios opostos. Corpo inteiro desenhado por quadro, arma separada e punhos fechados. Berserker-0 a7 são recortes individuais das fontes laterais, usados pelo preparador.

Preparadores existentes reutilizados sem alteração nesta tarefa.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-berserker goblin-berserker
- node tools/prepare-goblin-explorer-lateral.cjs goblin-berserker berserker

Atlas goblin-berserker.webp 2880×1440 e berserker.webp 2560×288; células320×288, escala21/236, apoio264 e âncora160. Preparação isola, recorta, escala uniformemente e registra desenhos completos. Pranchas registration-*.png e berserker-registration.png permitem conferir os53pontos dos punhos em registration.js. Renderer deriva do módulo Alquimista com funções characterView/equippedWeapon compartilhadas, armas e espelhamento atuais.

## Integração e verificação

Dois registros específicos goblin-berserker em gameplay-art.js e dois scripts em index.html. Seleção, mundo, inventário, HUD e Isca usam a mesma aparência. Crop do retrato51,10,67 em coordenadas lógicas160×144. Nenhuma alteração de regra, atributo, dano, habilidade, catálogo ou arma.

node validation/goblin-berserker.cjs compara99origens/7.128poses com fixture capturada ANTES da ligação, incluindo as quatro classes Goblin novas anteriores. Verifica1.824desenhos/25armas, mãos/espelhamento, consumidores e atributos (Força12/Vigor7). Gera oito-direcoes.png, animacoes.webp de16quadros e validation.json em previews/races/goblin-berserker. Página offline com seletor de25armas e pausa no mesmo diretório.

Fixtures históricas mantidas; testes anteriores excluem somente as aparências deliberadamente substituídas após suas capturas, cobertas pelas fixtures mais novas. Registros realmente executados, tentativas e limitações no fechamento da revisão operacional. Canvas/DOM simulado e pranchas não comprovam playback nativo ou naturalidade perfeita. Trabalho local na Principal, sem commit/push/propagação à Frente2; sem backup integral novo. Reversão seletiva do módulo e ligações após conferir dependências posteriores, preservando demais mudanças. Cinco classes Goblin aguardam produção completa.
