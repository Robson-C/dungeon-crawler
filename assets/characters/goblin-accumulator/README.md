# Goblin / Acumulador — Pedras Rúnicas A

P-GOBLIN-ACUMULADOR-20261205, produzido na Principal após aprovação com pode, última classe da prancha Goblin. approved.png preserva a referência previews/races/goblin-classes-20261204/goblin-accumulator.png. Colete longo verde petróleo, camisa oliva com mangas dobradas, alça diagonal com pedras claras gravadas na frente, bolsa de pedras na cintura, calças/botas/luvas marrons e acessórios dourados. Identidade Esguio e cabeça descoberta mantidas; mãos livres para armas.

## Fontes e preparação

Oito pedidos imagegen completos em prompts.json, sete fontes ativas. Cinco vistas3×3 (Leste/Sul/Norte/Sudeste/Nordeste) e duas metades laterais2×2. A diagonal traseira inicial colocou pedras na alça das costas, inexistentes na referência; edição específica removeu esses adornos preservando poses/traje e pedras da bolsa. northeast-initial.png guarda somente proveniência accepted=false, nunca entra no atlas/runtime. Fontes sem sufixo inicial são as aprovadas. Todos os pedidos registram referências, prompts e caminhos originais/copias locais.

Cada vista contém repouso/quatro passos/preparação/impacto/continuação/recuperação. Corpos inteiros desenhados por quadro, armas separadas,53centros de punho em registration.js e oito recortes accumulator-0.png a accumulator-7.png para corrida lateral. Preparadores existentes reutilizados sem alteração.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-accumulator goblin-accumulator
- node tools/prepare-goblin-explorer-lateral.cjs goblin-accumulator accumulator

Atlas goblin-accumulator.webp2880×1440 e accumulator.webp2560×288, células320×288, escala21/236, apoio264 e âncora160. Preparação isola/recorta/escala uniformemente/registra os desenhos completos; não articula membros. Pranchas registration-*.png e accumulator-registration.png conferem poses/pontos. Renderer deriva do Monge com characterView/equippedWeapon compartilhados e arma atrás do corpo nas vistas traseiras.

## Integração e verificação

Dois registros goblin-accumulator em gameplay-art.js e dois scripts em index.html ligam seleção/mundo/inventário/HUD/Isca às25armas. Fallback já respeita perfis registrados desde Estudioso, sem nova alteração de characterAppearance. Apenas Goblin/Acumulador deixa de usar Aventureiro visualmente. Crop do HUD51,10,67 em coordenadas lógicas160×144. Bônus/repetições/habilidades/balanceamento/catálogo preservados.

node validation/goblin-acumulador.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as nove classes Goblin novas anteriores. Verifica1.824desenhos/25armas, mãos/espelhamento, consumidores, perfil próprio, cinco habilidades e atributos Força8/Vigor8. Gera oito-direcoes.png, animacoes.webp16quadros e validation.json em previews/races/goblin-accumulator; página offline com seletor de25armas/pausa no mesmo diretório.

Fixtures históricas intactas, excluindo só aparências deliberadamente trocadas depois e cobertas pelos testes novos. Execuções reais/tentativas/limites no fechamento operacional. Canvas/DOM simulado e pranchas não comprovam playback nativo ou naturalidade perfeita. Trabalho local na Principal, sem commit/push/sincronização da Frente2 ou novo backup integral. Reversão seletiva do módulo/registros após conferir dependências posteriores, preservando outras mudanças. Dez classes Goblin da prancha agora completas nesta cópia; isso não representa publicação/sincronização.
