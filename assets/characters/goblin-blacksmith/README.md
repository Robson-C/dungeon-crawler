# Goblin / Ferreiro — Mestre Ferreiro C

P-GOBLIN-FERREIRO-20261205, produzido na Principal após aprovação com pode. approved.png preserva a referência previews/races/goblin-classes-20261204/goblin-blacksmith.png. Camisa cinza com mangas dobradas, avental marrom dividido com alças cruzadas nas costas, ferramentas presas à cintura, luvas/botas marrons e acessórios dourados. Identidade Esguio e cabeça descoberta mantidas; martelo e tenaz presos ao traje, mãos livres para armas do jogo.

## Fontes e preparação

Nove pedidos imagegen em prompts.json, sete fontes ativas. Cinco vistas3×3 (Leste/Sul/Norte/Sudeste/Nordeste) e duas metades laterais2×2. Norte/diagonal traseira iniciais mostraram o corpo frontal e foram substituídos por duas correções explícitas. Arquivos north-initial.png e northeast-initial.png guardam apenas proveniência, accepted=false no manifesto; não entram no atlas nem no jogo. A arte aprovada está nas fontes sem sufixo inicial. Cada pedido registra prompt completo, referências, caminho original e cópia local.

Cada vista contém repouso, quatro passos, preparação, impacto, continuação e recuperação. Corpos completos desenhados, armas separadas,53centros de punho medidos em registration.js. Oito recortes blacksmith-0.png a blacksmith-7.png alimentam a corrida lateral; preparadores existentes reutilizados sem mudança nesta tarefa.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-blacksmith goblin-blacksmith
- node tools/prepare-goblin-explorer-lateral.cjs goblin-blacksmith blacksmith

Atlas goblin-blacksmith.webp2880×1440 e blacksmith.webp2560×288, células320×288, escala21/236, apoio264 e âncora160. Preparação isola/recorta/escala uniformemente/registra os corpos; não articula partes. Pranchas registration-*.png e blacksmith-registration.png conferem poses e coordenadas. Renderer deriva do Curandeiro com characterView/equippedWeapon compartilhados; arma atrás do corpo nas vistas traseiras, inclusive mão oculta.

## Integração e verificação

Dois registros goblin-blacksmith em gameplay-art.js e dois scripts em index.html ligam seleção/mundo/inventário/HUD/Isca às25armas atuais. Crop do HUD51,10,67 em coordenadas lógicas160×144. Reforja, regras, atributos, dano, habilidades e catálogo preservados.

node validation/goblin-ferreiro.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as seis classes Goblin novas anteriores. Verifica1.824desenhos/25armas, mãos/espelhamento, consumidores e atributos Força10/Vigor8. Gera oito-direcoes.png, animacoes.webp16quadros e validation.json em previews/races/goblin-blacksmith; página offline com seletor de25armas/pausa no mesmo diretório.

Fixtures históricas mantidas, excluindo somente aparências deliberadamente trocadas depois e cobertas por testes novos. Execuções reais/tentativas/limites no fechamento operacional. Canvas/DOM simulado e pranchas não comprovam playback nativo ou naturalidade perfeita. Trabalho local na Principal, sem commit/push/propagação à Frente2 ou novo backup integral. Reversão seletiva do módulo/ligação após conferir dependências posteriores, preservando demais mudanças. Estudioso/Monge/Acumulador aguardam produção completa.
