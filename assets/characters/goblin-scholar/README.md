# Goblin / Estudioso — Bibliotecário C

P-GOBLIN-ESTUDIOSO-20261205, produzido na Principal após aprovação com pode. approved.png é cópia exata de previews/races/goblin-classes-20261204/goblin-scholar.png. Camisa bordô com mangas dobradas, colete bege abotoado, abas bordô curtas, alça transversal e bolsa com dois livros presos, botas/luvas marrons e acessórios dourados. Cabeça descoberta e identidade Esguio preservadas. Mãos livres para armas.

## Fontes e preparação

Sete pedidos imagegen completos em prompts.json, com referências, caminhos originais e cópias locais. Cinco vistas3×3 (Leste/Sul/Norte/Sudeste/Nordeste), duas metades laterais2×2. Composição de cada vista: repouso/quatro passos/preparação/impacto/continuação/recuperação. Corpos inteiros desenhados por quadro, arma separada e livros presos à bolsa. Instruções explícitas nas vistas traseiras impedem roupa frontal nas costas.53centros de punho em registration.js e oito recortes scholar-0.png a scholar-7.png para a corrida lateral.

Preparadores existentes reutilizados sem alteração nesta tarefa.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-scholar goblin-scholar
- node tools/prepare-goblin-explorer-lateral.cjs goblin-scholar scholar

Atlas goblin-scholar.webp2880×1440 e scholar.webp2560×288, células320×288, escala21/236, apoio264 e âncora160. Preparação isola/recorta/escala uniformemente/registra os desenhos completos; não articula membros. Pranchas registration-*.png e scholar-registration.png permitem conferir poses e pontos. Renderer deriva do Ferreiro com characterView/equippedWeapon compartilhados, arma atrás do corpo nas vistas traseiras.

## Integração e verificação

Dois registros goblin-scholar em gameplay-art.js e dois scripts em index.html ligam seleção/mundo/inventário/HUD/Isca às25armas. characterAppearance passa a respeitar um perfil próprio registrado antes de aplicar substituição por Aventureiro. Isso ativa apenas o novo Goblin/Estudioso nesta entrega; demais substitutos permanecem iguais, comprovados pela fixture99pré-mudança. Crop do HUD51,10,67 em coordenadas lógicas160×144. Habilidades/regras/balanceamento/catálogo preservados.

node validation/goblin-estudioso.cjs compara99origens/7.128poses com captura anterior à ligação, incluindo as sete classes Goblin novas anteriores. Verifica1.824desenhos/25armas, mãos/espelhamento, consumidores, perfil próprio, sexta habilidade e atributos Força9/Vigor8. Gera oito-direcoes.png, animacoes.webp16quadros e validation.json em previews/races/goblin-scholar; página offline com seletor de25armas/pausa no mesmo diretório.

Fixtures históricas intactas, excluindo só aparências deliberadamente trocadas depois e cobertas pelos testes novos. Execuções reais/tentativas/limites no fechamento operacional. Canvas/DOM simulado e pranchas não comprovam playback nativo ou naturalidade perfeita. Trabalho local na Principal, sem commit/push/sincronização da Frente2 ou novo backup integral. Reversão seletiva do módulo/registros/fallback após conferir dependências posteriores, preservando demais mudanças. Monge/Acumulador aguardam produção completa.
