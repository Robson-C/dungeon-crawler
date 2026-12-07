# Goblin / Monge — Asceta A

P-GOBLIN-MONGE-20261205, produzido na Principal após aprovação com pode. approved.png preserva a referência previews/races/goblin-classes-20261204/goblin-monk.png. Túnica laranja cruzada, camisa bege com mangas dobradas, faixas marfim nos braços, faixa marrom larga na cintura, calças/botas marrons e acessórios dourados. Identidade Esguio e cabelo preservados; mãos livres para armas.

## Fontes e preparação

Sete pedidos imagegen completos em prompts.json, com referências, caminhos originais e cópias locais. Cinco vistas3×3 (Leste/Sul/Norte/Sudeste/Nordeste) e duas metades laterais2×2. Cada vista contém repouso/quatro passos/preparação/impacto/continuação/recuperação. Corpos inteiros desenhados por quadro, armas separadas e53centros de punho em registration.js. Fontes traseiras explicitamente desenhadas pelas costas; oito recortes monk-0.png a monk-7.png alimentam a corrida lateral.

Preparadores existentes reutilizados sem alteração nesta tarefa.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-monk goblin-monk
- node tools/prepare-goblin-explorer-lateral.cjs goblin-monk monk

Atlas goblin-monk.webp2880×1440 e monk.webp2560×288, células320×288, escala21/236, apoio264 e âncora160. Preparação isola/recorta/escala uniformemente/registra desenhos completos; não articula membros. Pranchas registration-*.png e monk-registration.png permitem conferir poses e pontos. Renderer deriva do Estudioso com characterView/equippedWeapon compartilhados; arma atrás do corpo nas vistas traseiras.

## Integração e verificação

Dois registros goblin-monk em gameplay-art.js e dois scripts em index.html ligam seleção/mundo/inventário/HUD/Isca às25armas. characterAppearance já respeita perfis próprios registrados desde Estudioso, sem nova alteração dessa função. Apenas Goblin/Monge deixa de usar visualmente Aventureiro; outras99aparências preservadas por captura anterior à ligação. Crop do HUD51,10,67 em coordenadas lógicas160×144. Mecânicas do Monge, dano adiado, habilidades, balanceamento e catálogo preservados.

node validation/goblin-monge.cjs compara99origens/7.128poses com fixture anterior à ligação, incluindo as oito classes Goblin novas anteriores. Verifica1.824desenhos/25armas, mãos/espelhamento, consumidores, perfil próprio, cinco habilidades e atributos Força9/Vigor11. Gera oito-direcoes.png, animacoes.webp16quadros e validation.json em previews/races/goblin-monk; página offline com seletor de25armas/pausa no mesmo diretório.

Fixtures históricas intactas, excluindo só aparências deliberadamente trocadas depois e cobertas pelos testes novos. Execuções reais/tentativas/limites no fechamento operacional. Canvas/DOM simulado e pranchas não comprovam playback nativo ou naturalidade perfeita. Trabalho local na Principal, sem commit/push/sincronização da Frente2 ou novo backup integral. Reversão seletiva do módulo/registros após conferir dependências posteriores, preservando outras mudanças. Apenas Acumulador aguarda produção completa.
