# Goblin Aventureiro — B Esguio / Ostentador

> **Principal local — integração04/12/2026:** este pacote completo foi importado da Frente3 e ligado a mundo/seleção/inventário/HUD, preservando fontes/atlas/registro de mãos. Os relatos abaixo descrevem a produção na origem7×7; não significam que a Principal voltou às regras antigas nem que o módulo continue isolado nesta cópia. Integração não implica publicação ou validação visual nativa. Referência atual: [arte](../../../docs/referencia/13-arte-e-animacao.md).

Escopo confirmado em 04/12/2026: somente Goblin/Aventureiro, repouso, corrida e golpe nas oito direções, corrida lateral de oito quadros, 25 armas separadas e prévia animada isolada. Usuário já aprovou as dez roupas estáticas; esta etapa anima apenas Aventureiro. Aparência aprovada em `approved-b.png`, cópia exata da escolha B, mantida como referência.

## Arte e preparação

Treze fontes geradas pela image_gen integrada: cinco pranchas de nove poses (leste, sul, norte, sudeste e nordeste) e oito desenhos laterais independentes. Os originais foram mantidos; cópias locais byte a byte com alpha real. Prompts completos, referências e caminhos em `prompts.json`; recibos `generated-*.json` e relação `generated-results.json`. Desenhos de corpo inteiro, sem membros recortados/rotacionados separadamente e sem armas pintadas.

`goblin-adventurer.webp`: 2880×1440, nove colunas por cinco vistas, células 320×288. Colunas: repouso, quatro passadas, preparação/contato/continuação do golpe e recuperação. Espelhamento conjunto de corpo e arma completa oito direções. `adventurer.webp`: 2560×288, oito quadros laterais, ciclo de 36 unidades e 4,5 por fase; demais vistas conservam cadência de 9 unidades por fase. Escala 21/236, apoio em 264, âncora horizontal 160.

Preparadores `tools/prepare-goblin-explorer-{atlas,lateral}.cjs` somente selecionam a figura, recortam, escalam uniformemente e registram os desenhos inteiros. Rodar da raiz com Node. Ambos reproduzidos por SHA256, incluindo atlases e oito arquivos de posicionamento/pranchas. Fontes humanas em `sources/*reference*` são referências de pose, não identidade ou traje.

`registration.js` contém 45 pontos de mão direcionais e oito laterais medidos sobre a arte nova. `tools/check-goblin-grips.cjs` gera as pranchas de marcação e `hand-check.json`; alpha sólido confirma contato com pixels, não anatomia. Foram inspecionados os pontos nas mãos, as fases de corrida, a prancha armada e o retrato.

## Módulo e limites

`createGoblinExplorerArt()` em `renderer.js` é um módulo isolado que atende somente `goblin/adventurer` e reutiliza `characterView`/`equippedWeapon` do jogo. Corpo e arma compartilham espelhamento. Mantidas 25 armas existentes, fases de golpe e regras visuais de cadência/alcance. Nenhum arquivo do jogo ativo carrega este módulo; não houve troca da arte atual, integração na Principal ou alteração de regra, atributo, passiva, item ou outra classe.

Prévia offline: `previews/races/goblin-explorer/index.html`, com seleção das 25 armas, mãos vazias e pausa. `animacoes.webp`: 36 quadros de 100 ms, repetição contínua. `oito-direcoes.png`, `retrato.png` e `validation.json` estão no mesmo diretório. A prévia não altera o jogo; o link Abrir jogo usa a versão ativa desta worktree.

## Validação e continuidade

`node validation/goblin-aventureiro.cjs` passou: 1.800 desenhos armados, 600 golpes em movimento, 400 desenhos laterais, 72 poses sem arma, 72+16 verificações de mão/espelhamento, oito quadros laterais distintos, 13 fontes/cópias/alpha e controles offline com DOM simulado/Canvas real. Sete scripts com sintaxe válida e `git diff --check` aprovado. Não realizada reprodução nativa de navegador nem teste de gameplay integrado. Naturalidade e preferência estética aguardam avaliação do usuário; hashes/alpha não comprovam anatomia/fluidez.

Preservados por SHA256 os 1.648 arquivos anteriores fora dos dois registros de continuidade. Backup dos dois registros e manifesto dos 1.650 arquivos em `git rev-parse --git-path codex-backups/goblin-aventureiro-20261204`. O teste de preservação consulta esse manifesto privado; isso não é dependência do jogo ou da prévia. Evidências: `git rev-parse --git-path codex-evidence/goblin-aventureiro-20261204`, com resultados específicos, reprodução, escopo e verificação final.

Reversão seletiva deste diretório, preparadores/helper/teste/prévia novos e trechos próprios dos registros após conferir dependências posteriores; preservar outras artes e alterações locais. Sem integração, commit/push, edição de outras worktrees, subagentes, controle do PC ou CLI/API externa. Próximo passo: avaliar a prévia; outras nove classes e aplicação ao jogo são etapas próprias.
