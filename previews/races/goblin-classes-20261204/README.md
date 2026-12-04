# Goblin B Esguio — prévia das dez classes

Escopo confirmado em 04/12/2026 após o usuário escolher B Esguio da rodada Ostentador. Uma prancha estática com o mesmo Goblin/pose de seleção e os dez trajes humanos aprovados adaptados. Aventureiro reutiliza a fonte escolhida sem alteração; nove outras figuras foram geradas. Nenhuma animação ou aplicação ao jogo nesta etapa.

`dez-classes-goblin.png` é a prancha 2000×1320, duas filas de cinco classes, figuras ampliadas e amostras a 112 px. `linha-1.png` e `linha-2.png` permitem ampliar cada fila separadamente. Fontes transparentes em `goblin-*.png`.

Ordem: Aventureiro, Guardião Aço pesado B, Elementalista Casaco dividido B, Alquimista Sombrio C, Berserker Selvagem A; Curandeiro Hierofante A, Ferreiro Mestre ferreiro C, Estudioso Bibliotecário C, Monge Asceta A, Acumulador Pedras rúnicas A. Trajes seguem as referências humanas aprovadas, não propõem novas classes/regras. Anéis/colares do Goblin são detalhes visuais da personalidade ostentadora, não novos itens.

Ferramenta image_gen integrada: nove chamadas, uma por traje. Originais preservados, cópias locais idênticas por SHA256 e alpha real. `prompts.json` guarda prompts completos, referências, caminhos originais e estados; `generated-*.json` guarda os recibos. `classes.json` localiza as fontes humanas e a escolha B; `references/` conserva cópias exatas de nove trajes e da identidade aprovada. `references/trajes-aprovados.png` é uma prancha de referência humana, não uma entrega Goblin.

Recompor com `node previews/races/goblin-classes-20261204/make-preview.cjs`. O compositor só recorta, escala uniformemente e dispõe imagens/textos. `validacao.json` verifica dez fontes/cópias/alpha, nove referências de traje e medidas; `verificacao.json` registra backup/preservação/sintaxe. As nove fontes, identidade, trajes e prancha foram inspecionados. Hash/alpha não comprovam anatomia ou preferência estética; avaliação do usuário ainda pendente. Sem teste de animação/gameplay ou navegador nesta etapa estática.

Backup dos dois registros e manifesto anterior: `git rev-parse --git-path codex-backups/previa-goblin-classes-20261204`. Reversão seletiva deste diretório novo e dos trechos próprios nos registros após conferir dependências posteriores. Jogo ativo, outras artes e rodadas anteriores intactos. Sem integração, commit/push, escrita noutras worktrees, subagentes ou controle do PC. Outras classes aqui são propostas estáticas: sprite completo/animação depende de escopo próprio confirmado.
