# Humano / Aventureiro — Explorador

Atualização de 02/12/2026: a corrida lateral de quatro poses descrita na etapa original abaixo apresentou repetição visual de uma perna. Foi substituída em tarefa própria por oito quadros completos em `assets/characters/lateral-run-eight/adventurer.webp`, somente durante movimento lateral sem ataque. Repouso/golpes e outras seis direções continuam neste atlas, preservado por hash. Detalhes e limites no README do novo diretório e teste `validation/corrida-lateral-oito.cjs`. A validação anterior de integração não comprovava alternância anatômica; não usar aquele resultado como prova de qualidade da corrida antiga.

Escopo confirmado pelo usuário em 02/12/2026: implementar somente Humano/Aventureiro com a proposta A Explorador, incluindo traje aprovado, repouso, corrida e golpe nas oito direções e todas as armas existentes. As outras seis classes e as outras raças permanecem iguais; seus trajes serão definidos em etapa posterior. Nenhuma regra racial, atributo, alcance, velocidade, dano ou controle foi modificada.

## Arte e preparação

Cinco fontes transparentes criadas com `image_gen.imagegen` integrado a partir de `previews/races/human-20261202/humano-proposta-a.png`. Os prompts completos e caminhos originais estão em `prompts.json`; fontes copiadas para `sources/`, sem dependência da pasta externa de geração.

Cada fonte contém nove desenhos completos numa grade 3×3: repouso, quatro passos alternados, preparação/contato/finalização do golpe e recuperação. Não há arma pintada no corpo nem animação por articulações recortadas. São cinco vistas E/S/N/SE/NE; o espelhamento completa oito direções.

A inspeção identificou repetição de apoio nas poses 3/4 de E/N/SE/NE. Novos pares foram desenhados pela mesma ferramenta, com pernas e braços da metade oposta do ciclo; prompts em `correction-prompts.json`, fontes `sources/*-opposite.png`. O preparador substitui somente esses dois desenhos por vista, normalizando a figura inteira por escala uniforme. As fontes iniciais e os recortes anteriores permanecem preservados para comparação.

`node tools/prepare-explorer-atlas.cjs` empacota as fontes num atlas lossless de 2880×1440, nove colunas e cinco linhas, células 320×288. A fonte tem o dobro da resolução anterior, mantendo a mesma dimensão no mundo pelo fator 21/236. O preparador mantém uma escala comum por vista, faz registro por cabeça/base e retira apenas fragmentos transparentes desconectados do personagem. `placements.json` conserva os recortes e escalas; `registration-*.png` servem à conferência offline das mãos. A anatomia não é deformada nem repintada pelo preparador.

## Uso no jogo

Somente `adventurer()` em `gameplay-art.js` usa este atlas e as empunhaduras medidas de `explorerFrames`. As 25 armas continuam sendo desenhadas separadamente, com seus metadados anteriores; nenhuma arma ganha alcance ou cadência nova. Corpo e arma se espelham juntos, preservando a ordem preparação/contato/finalização nos dois lados. O movimento do jogador continua a cargo da lógica anterior.

A seleção e o inventário usam a primeira célula por CSS. O retrato do HUD recebe um recorte próprio e fonte intermediária com o dobro de resolução apenas para esta aparência. As demais 48 aparências preservam seu renderer e enquadramento. Arquivos antigos do Humano/Aventureiro permanecem disponíveis para reversão.

## Evidências e limites

`previews/races/human-explorer/index.html` é a prévia offline interativa do renderer real, com seleção das 25 armas, pausa e oito direções em repouso/corrida/golpe/deslocamento durante o golpe. `animacoes.webp`, `oito-direcoes.png`, `retrato.png` e `validation.json` são gerados por `node validation/humano-explorador.cjs`. São Canvas e DOM/eventos simulados; não são capturas nem comprovação de reprodução nativa no navegador.

A tentativa de abrir a prévia pelo navegador interno nesta conversa retornou `Local browser access is unavailable for this chat`. Não houve navegador alternativo, controle do PC, servidor externo ou agente de execução. A avaliação interativa nativa continua pendente.

Backups dos arquivos alterados e manifest anterior: `git rev-parse --git-path codex-backups/humano-explorador-aventureiro-20261202`. Reverter seletivamente as referências/renderer/retrato e retirar estes novos arquivos apenas após conferir trabalho posterior. Nenhuma integração, commit ou publicação foi feita por esta etapa.
