# Goblin B Esguio — prévia das dez classes

Escopo confirmado em 04/12/2026 após o usuário escolher B Esguio da rodada Ostentador. Uma prancha estática com o mesmo Goblin/pose de seleção e os dez trajes humanos aprovados adaptados. Aventureiro reutiliza a fonte escolhida sem alteração; nove outras figuras foram geradas. Nenhuma animação ou aplicação ao jogo nesta etapa.

`dez-classes-goblin.png` é a prancha 2000×1320, duas filas de cinco classes, figuras ampliadas e amostras a 112 px. `linha-1.png` e `linha-2.png` permitem ampliar cada fila separadamente. Fontes transparentes em `goblin-*.png`.

Ordem: Aventureiro, Guardião Aço pesado B, Elementalista Casaco dividido B, Alquimista Sombrio C, Berserker Selvagem A; Curandeiro Hierofante A, Ferreiro Mestre ferreiro C, Estudioso Bibliotecário C, Monge Asceta A, Acumulador Pedras rúnicas A. Trajes seguem as referências humanas aprovadas, não propõem novas classes/regras. Anéis/colares do Goblin são detalhes visuais da personalidade ostentadora, não novos itens.

Ferramenta image_gen integrada: nove chamadas, uma por traje. Originais preservados, cópias locais idênticas por SHA256 e alpha real. `prompts.json` guarda prompts completos, referências, caminhos originais e estados; `generated-*.json` guarda os recibos. `classes.json` localiza as fontes humanas e a escolha B; `references/` conserva cópias exatas de nove trajes e da identidade aprovada. `references/trajes-aprovados.png` é uma prancha de referência humana, não uma entrega Goblin.

Recompor com `node previews/races/goblin-classes-20261204/make-preview.cjs`. O compositor só recorta, escala uniformemente e dispõe imagens/textos. `validacao.json` verifica dez fontes/cópias/alpha, nove referências de traje e medidas; `verificacao.json` registra backup/preservação/sintaxe. As nove fontes, identidade, trajes e prancha foram inspecionados. Hash/alpha não comprovam anatomia ou preferência estética; avaliação do usuário ainda pendente. Sem teste de animação/gameplay ou navegador nesta etapa estática.

Backup dos dois registros e manifesto anterior: `git rev-parse --git-path codex-backups/previa-goblin-classes-20261204`. Reversão seletiva deste diretório novo e dos trechos próprios nos registros após conferir dependências posteriores. Jogo ativo, outras artes e rodadas anteriores intactos. Sem integração, commit/push, escrita noutras worktrees, subagentes ou controle do PC. Outras classes aqui são propostas estáticas: sprite completo/animação depende de escopo próprio confirmado.


## Atualização da Principal de casa — 04/12/2026

Além do Aventureiro, Guardião Aço pesado está animado e ligado ao jogo nesta cópia. Fontes/registro em assets/characters/goblin-guardian e prévia completa em previews/races/goblin-guardian. As oito demais figuras desta prancha continuam referências estáticas aprovadas, sem nova animação nesta etapa. Conferir os resultados e limites na revisão operacional.


## Elementalista — Principal de casa, 04/12/2026

Elementalista Casaco dividido B agora animado e ligado à partida, seleção, inventário, HUD e Isca na Principal, somando-se a Aventureiro/Guardião. Demais sete classes permanecem referências estáticas aprovadas para produção posterior. Fontes/prompts/atlas em assets/characters/goblin-elementalist; prévia completa em previews/races/goblin-elementalist. Resultados e limites no fechamento operacional desta etapa.


## Alquimista ativo — 04/12/2026

Sombrio C agora completo em assets/characters/goblin-alchemist e ligado na Principal. Prévia em previews/races/goblin-alchemist/index.html. Aventureiro, Guardião, Elementalista e Alquimista ativos com a arte nova; Berserker, Curandeiro, Ferreiro, Estudioso, Monge e Acumulador ainda aguardam produção completa. Esta nota supera a contagem histórica anterior; sem publicação ou sincronização da Frente 2.


## Berserker ativo —04/12/2026

Selvagem A completo em assets/characters/goblin-berserker e ligado na Principal. Prévia em previews/races/goblin-berserker/index.html. Cinco classes Goblin com arte nova: Aventureiro/Guardião/Elementalista/Alquimista/Berserker. Curandeiro/Ferreiro/Estudioso/Monge/Acumulador aguardam produção completa. Contagem vigente supera notas históricas acima; sem publicação/sincronização da Frente2.


## Curandeiro ativo —04/12/2026

Hierofante A completo em assets/characters/goblin-healer e ligado na Principal. Prévia em previews/races/goblin-healer/index.html. Seis classes Goblin com arte nova: Aventureiro/Guardião/Elementalista/Alquimista/Berserker/Curandeiro. Ferreiro/Estudioso/Monge/Acumulador aguardam produção completa. Esta contagem supera as notas históricas anteriores; sem publicação/sincronização da Frente2.


## Ferreiro ativo —05/12/2026

Mestre Ferreiro C completo em assets/characters/goblin-blacksmith e ligado na Principal. Prévia em previews/races/goblin-blacksmith/index.html. Sete classes Goblin com arte nova: Aventureiro/Guardião/Elementalista/Alquimista/Berserker/Curandeiro/Ferreiro. Estudioso/Monge/Acumulador aguardam produção completa. Esta contagem supera notas históricas anteriores; sem publicação/sincronização da Frente2.


## Estudioso ativo —05/12/2026

Bibliotecário C completo em assets/characters/goblin-scholar e ligado na Principal; deixa de usar a arte do Aventureiro. Prévia em previews/races/goblin-scholar/index.html. Oito classes Goblin com arte nova; Monge/Acumulador aguardam produção completa. Esta contagem supera notas históricas anteriores; sem publicação/sincronização da Frente2.


## Monge ativo —05/12/2026

Asceta A completo em assets/characters/goblin-monk e ligado na Principal, substituindo visualmente o Aventureiro. Prévia em previews/races/goblin-monk/index.html. Nove classes Goblin com arte nova; somente Acumulador aguarda produção completa. Esta contagem supera notas históricas anteriores; sem publicação/sincronização da Frente2.


## Acumulador ativo e lote completo —05/12/2026

Pedras Rúnicas A completo em assets/characters/goblin-accumulator e ligado na Principal, substituindo visualmente o Aventureiro. Prévia em previews/races/goblin-accumulator/index.html. As dez classes Goblin desta prancha têm agora arte completa/animações na Principal. Esta nota supera as pendências históricas anteriores de produção; publicação e sincronização da Frente2 não ocorreram. Testes efetivamente executados e limites na revisão operacional.
