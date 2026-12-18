[Integração na Principal · 15/12/2026](../../../docs/integracoes/cura-humano-20261215/README.md). Oito direções aprovadas. Registros de origem abaixo.

## Superiores01 · aplicada15/12/2026

Prévia aprovada aplicada somente4:5–8, com os seis golpes anteriores, corridas e repousos preservados. [Entrega](../../../docs/arte/revisao-sprites/ataque-diagonal-superior-01/README.md), [fonte/prompt](sources/ataque-diagonal-superior-01/golpe.json) e [comparador](../../../docs/arte/revisao-sprites/ataque-diagonal-superior-01/comparar.html). Preparador tools/pack-explorer-ataque-diagonal-superior.cjs semescrita passou; --apply apenas para reconstrução autorizada. Teste atual validation/ataque-diagonal-superior.cjs. Sem integração/publicação ou aceite nativo da aplicação armada.

## Diagonais inferiores02 · aplicada15/12/2026

Orientação da prévia aprovada pelo jogador, aplicada em3:0/5–8 semgerar de novo. [Entrega](../../../docs/arte/revisao-sprites/ataque-diagonal-inferior-02/README.md), [fontes/prompt](sources/ataque-diagonal-inferior-02/) e [comparador](../../../docs/arte/revisao-sprites/ataque-diagonal-inferior-02/comparar.html). Preparador02 atual e teste validation/ataque-diagonal-inferior.cjs passaram. Preparador01 é histórico; não reaplicar. Quatro golpes retos/corridas/superiores preservados. Sem integração/publicação; aplicação armada aguarda avaliação nativa.

## Ataque diagonal inferior01 · Frente2 ·15/12/2026

Aplicado somente em3:5–8, com repouso/corrida e quatro golpes retos aprovados preservados. [Fonte](sources/ataque-diagonal-inferior-01/golpe.png), prompt/recibo adjacente e referência arquivada. Preparar por tools/pack-explorer-ataque-diagonal-inferior.cjs (somente --apply grava); validar por validation/ataque-diagonal-inferior.cjs. [Comparar antes/depois](../../../docs/arte/revisao-sprites/ataque-diagonal-inferior-01/comparar.html). Novo par aguarda aceite; diagonais superiores permanecem fora desta etapa.

# Humano / Aventureiro — Explorador

### Ataque norte 02 · 13/12/2026

Versão ativa. Os quatro quadrantes de [golpe.png](sources/ataque-norte-02/golpe.png) correspondem a 2:5–8 na ordem de leitura. [Referência e prompt](sources/ataque-norte-02/golpe.json). Conferir com `node tools/pack-explorer-ataque-norte.cjs` e `node validation/ataque-norte.cjs`. O atributo gripReference em placements distingue os punhos visíveis e os dois centros de cabo estimados no lado distante do corpo. [Base para reversão](../../../docs/arte/revisao-sprites/ataque-norte-02/base/).

### Ataque norte 01 · histórico · 13/12/2026

O preparador tools/pack-explorer-ataque-norte.cjs monta somente 2:5–8. Os quadrantes superiores de [golpe.png](sources/ataque-norte-01/golpe.png) fornecem preparo e contato. A saída inicial erguia o punho acima da cabeça e o retorno fechava a postura cedo. Usar as figuras inteiras [saida.png](sources/ataque-norte-01/saida.png) e [retorno.png](sources/ataque-norte-01/retorno.png). Fontes, referência, prompts e hashes no mesmo diretório. Verificação sem escrita com `node tools/pack-explorer-ataque-norte.cjs`, montagem com --apply sobre base compatível. Os punhos da linha 2 de explorerFrames em gameplay-art.js correspondem às coordenadas impressas pelo preparador. [Base para reversão](../../../docs/arte/revisao-sprites/ataque-norte-01/base/) e [registro visual](../../../docs/arte/revisao-sprites/REGISTRO.md).

### Ataque sul 02 · 13/12/2026

O empacotador tools/pack-explorer-ataque-sul.cjs usa [golpe.png](sources/ataque-sul-02/golpe.png) para preparo, contato e retorno, e a figura inteira de [saida.png](sources/ataque-sul-02/saida.png) para a saída. A primeira saída ficou alta demais ao equipar a espada. Fontes, referência, prompts e hashes estão juntos. A revisão 01 é histórica. Preservados o atlas anterior e placements em [base](../../../docs/arte/revisao-sprites/ataque-sul-02/base/). Conferir sem escrita com `node tools/pack-explorer-ataque-sul.cjs` e `node validation/ataque-sul.cjs`.

### Ataque sul 01 · 13/12/2026

As quatro figuras de corpo inteiro em [golpe.png](sources/ataque-sul-01/golpe.png) usam a referência local de repouso. [Prompt e hashes](sources/ataque-sul-01/golpe.json). O atlas e o derivado 50% preservam as demais células. O registro de punho, cobertura circular e ângulo fica na linha 1 de explorerFrames, colunas 5–8. Conferir com `node tools/pack-explorer-ataque-sul.cjs` sem escrita. A opção `--apply` empacota este recorte e atualiza os manifestos. Executar somente sobre uma base compatível. [Revisão](../../../docs/arte/revisao-sprites/REGISTRO.md).

### Diagonal superior 01 · 12/12/2026

[Comparação](../../../docs/arte/revisao-sprites/diagonal-superior-01/human-adventurer/comparar.html) · [Fontes e recibos](sources/diagonal-superior-01/) · [Base local anterior](../../../docs/arte/revisao-sprites/diagonal-superior-01/base/). Imagegen integrado com referências de repouso e corrida diagonal, norte e lateral. O primeiro quadrante de [corrida](sources/diagonal-superior-01/corrida.json) fornece 4:1. Para corrigir o apoio repetido e a leitura das pernas, usei figuras completas de [apoio direito](sources/diagonal-superior-01/apoio-direito.json), [extensão direita](sources/diagonal-superior-01/extensao-direita.json) e [apoio esquerdo](sources/diagonal-superior-01/apoio-esquerdo.json) em 4:2, 4:3 e 4:4. Os JSON registram os prompts e hashes.

Verificar com `node tools/pack-explorer-diagonal-superior.cjs`. Só `--apply` grava. O preparador usa escala uniforme por figura, compensação de exposição, placements, atlas completo e derivado e dois manifestos. Pontos e ângulos em explorerFrames de gameplay-art.js. A linha 4 inteira desenha a arma atrás do corpo. Testar com `node validation/diagonal-superior.cjs`.

### Diagonal inferior 03 · 12/12/2026

[Folha de quatro figuras](sources/diagonal-03/corrida.png) · [Prompt, referências e hashes](sources/diagonal-03/corrida.json) · [Comparação](../../../docs/arte/revisao-sprites/diagonal-03/human-adventurer/comparar.html). Imagegen integrado com referências do repouso, da primeira passada antiga e da lateral aprovada. As quatro figuras substituem 3:1–4 e se espelham. Os centros medidos nas luvas estão no preparador e em explorerFrames de gameplay-art.js. As quatro poses usam a mesma cobertura circular dos dedos já usada no sul.

Na raiz, verificar com `node tools/pack-explorer-diagonal-03.cjs`. Somente `--apply` reempacota e grava atlas, placements, derivado e manifestos. O preparador diagonal sem sufixo pertence à versão antiga. Manter intactos os recortes e [a base anterior](../../../docs/arte/revisao-sprites/diagonal-03/base/). Validação dirigida em `node validation/diagonal-03.cjs`.

### Norte 01 · 12/12/2026

Somente linha 2, colunas 1–4. [Comparação](../../../docs/arte/revisao-sprites/norte-01/human-adventurer/comparar.html). Referência extraída do atlas anterior. A [folha integrada](sources/north-01/norte.png) fornece 1, 2 e 4. Na terceira célula, o antebraço ocultava a luva. Foi substituída por [outra figura inteira](sources/north-01/terceira-ajustada.png). Os recibos [da folha](sources/north-01/norte.json) e [da pose](sources/north-01/terceira-ajustada.json) guardam prompts, referências e hashes. Na montagem, a terceira pose recebe compensação de cor, com ajuste próprio para a capa. A capa original das outras poses foi mantida. Nenhuma deformação ou animação de partes.

Na raiz, `node tools/pack-explorer-north.cjs` verifica a reprodução da montagem, que inclui placements, atlas, versão de meia resolução, manifesto e character-resolution-data.js. Somente com `--apply` escreve as saídas. A linha de punhos fica em explorerFrames em gameplay-art.js. Verificar com `node validation/norte-explorer.cjs` na versão norte-01. [Base anterior](../../../docs/arte/revisao-sprites/norte-01/base/) para comparação. Preservar atualizações posteriores ao reverter qualquer célula.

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
