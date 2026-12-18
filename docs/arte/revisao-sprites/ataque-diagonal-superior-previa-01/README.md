# Diagonais superiores · prévia01 · Frente2 ·15/12/2026

O usuário aprovou visualmente as inferiores02 depois de abrir o visor correto e pediu prévia das superiores antes de aplicar, preservando os golpes aprovados. Esta entrega é **somente prévia**, sem mudanças no jogo, atlas, empunhaduras ativas ou manifestos. Quatro golpes retos e duas inferiores aprovados intactos.

[Reproduzir prévia isolada](previa.html) · [Dois espelhos com espada](previa-com-espada.png) · [Sem arma](previa-sem-arma.png) · [Fonte inteira](golpe-candidato-01.png) · [Prompt/recibo](golpe-candidato-01.json) · [Validação](validation.json).

## Mapeamento e proposta

NE/NO compartilham a linha4 espelhada do Humano/Aventureiro. No estado atual, o preparo4:5 vira o peito para a câmera, ergue o braço do lado oposto e contrasta com a vista dorsal das fases seguintes. A arma permanece registrada no punho à direita da tela enquanto a figura ergue o outro punho. A orientação superior do repouso/contato existente é melhor que a antiga inferior rejeitada e foi mantida como referência de vista, conforme observação do usuário.

A proposta usa quatro figuras completas novas, geradas por imagegen integrado com `repouso-superior-atual.png` e `costas-aprovadas.png`. O corpo fica de costas em trêsquartos, mirando para cima e para a direita. O ombro direito conduz preparo baixo, avanço na direção e varredura pelo lado distante do peito. Na saída, o tronco/capa encobrem o braço e parte da mão; a mão livre continua baixa e aberta à esquerda da imagem. Não girar o rosto/peito para a câmera para tornar a espada visível. A recuperação se aproxima da vista de repouso. NO espelha todo o conjunto uma única vez.

As fontes foram inspecionadas sem arma e comparadas com o repouso dorsal existente. Na prancha armada, cabeça/ombros/quadril e pés mantêm a leitura de diagonal superior em cada fase e nos dois espelhos. O mesmo braço é acompanhado pela manga e pelo cotovelo direito, com oclusão no seguimento. Esse é o parecer visual do assistente; anatomia/naturalidade e aceite da prévia não são certificados pelo teste de controles.

## Composição isolada

`tools/previa-ataque-diagonal-superior.cjs` recorta/redimensiona cada figura inteira de forma uniforme para236px, apoio264 na célula320×288. O repouso de referência vem da célula4:0 atual. A espada curta é desenhada pela função real `equippedWeapon` de `gameplay-art.js`, atrás da figura. Corpo/arma da prévia não são registrados no jogo. Centros de cabo medidos na proposta, em células: preparo220,135; contato232,94; saída127,97; recuperação213,158. Ângulos20/−45/−145/20 graus na NE. Na saída, a mão aparente à esquerda está na frente distante do peito, parcialmente encoberta; não é o braço livre que permanece baixo.

O HTML permite pausar, avançar/voltar quadros, tirar a espada e reproduzir1×/½×/¼× com os dois lados simultâneos. Fases102/70/77/51ms preservadas como referência; as pausas maiores no repouso/fim são para observação. Ainda há deslocamento considerável entre saída e recuperação; avaliar o gesto em reprodução antes de aceitar. Não houve tentativa de alterar colisão ou tempos do jogo.

## Validação e preservação

O controlador da prévia foi efetivamente executado com DOM simulado e Canvas: dez imagens, dois espelhos, cinco estados, avanço das fases nas três velocidades e alternância da arma. PNGs com e sem espada inspecionados. `validation.json` registra limites; não se declara teste nativo ou partida manual. Não foi executada uma nova regressão de gameplay porque esta etapa não altera a produção.

Os seis hashes de `production-before.json` foram reconferidos e permaneceram iguais. Fontes e prompts preservados sem CLI. Backup dos registros próprios em `codex-backups/ataque-diagonal-superior-previa-01-20261215` no Git privado da Frente2. Nenhuma edição em outra worktree, subagente, integração, commit ou publicação. Principal avisada da reserva e da entrega pelo canal autorizado.

Próximo passo: usuário avaliar esta prévia. Aplicação nas superiores depende desse aceite; preservar todas as seis direções de ataque aprovadas, corridas e demais origens. Registrar punhos/oclusões ativos e validar pixels/transições na etapa de aplicação, sem transportar automaticamente este parecer para o jogo.
