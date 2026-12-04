# Arte, animação e ligação com o jogo

> **Integração04/12 — ativa na Principal:** Ferreiro, Estudioso, Monge, Acumulador humanos e Goblin/Aventureiro somados às seis humanas anteriores. [Estado por cópia](ESTADO_DOS_SISTEMAS.md); módulos/atlas/fontes da Frente3 preservados e ligados a todos os consumidores. Catálogo usa20retratos dedicados/24tipos e camadas recortadas da Frente2. Sem geração de imagem, publicação ou validação nativa de navegador nesta integração.

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Aparência e mecânica

gameplay-art.js desenha corpo/roupa/arma/ambiente; character-rules.js mantém as regras. characterAppearance resolve somente visual: Robô/Anomalia/Boneco→Humano; Estudioso/Monge/Acumulador usam roupa própria no visual Humano e Aventureiro nas demais raças. Goblin/Aventureiro usa módulo próprio; nove outras roupas Goblin seguem as aparências anteriores. Nenhum atributo/passiva é substituído.

Dez classes humanas integradas da Frente3: Aventureiro Explorador, Guardião Aço pesado, Elementalista Casaco dividido, Alquimista sombrio, Berserker Selvagem, Curandeiro Hierofante, Ferreiro Mestre, Estudioso Bibliotecário, Monge Asceta e Acumulador Pedras rúnicas. Goblin/Aventureiro B Esguio também integrado. Repouso/corrida/golpes em oito direções, oito fases laterais e25armas separadas; seis humanos anteriores preservados. As nove outras roupas Goblin são prévias estáticas aprovadas na origem, sem animação/ativação nesta integração.

Na Principal, Robô/Anomalia/Boneco ainda usam corpo Humano com a roupa concluída da classe. Estudioso/Monge/Acumulador têm roupa própria quando o visual é Humano; nas demais raças usam Aventureiro. As100combinações mecânicas resultam em52aparências distintas, com as substituições explícitas acima. Arte e passivas têm estados separados na [matriz](ESTADO_DOS_SISTEMAS.md).

## Atlas, direção e arma

characterView escolhe setor de direção; renderer seleciona repouso/corrida/golpe e espelhamento quando previsto. Corrida usa deslocamento/stride e golpe fase temporal. Recortes/âncoras e mãos foram medidos por atlas. Arma separada usa ponto de mão/rotação e camada atrás/à frente.

25 armas compartilham regra de cadência/alcance; visual longo não dá alcance maior. Fontes têm resolução maior que o desenho em mundo: não há resolução universal 40×40 para toda arte atual. Retrato/ícones/UI têm escalas próprias. Trocar só caminho de atlas pode quebrar recorte/empunhadura.

## Inimigos, chão e prévias

enemy-art-data.js recebe os metadados das seis famílias por active-enemy-art.js; os 24 tipos, inclusive Naturais, são desenhados na partida. Slimes de fogo/raio têm pulsações em repouso, magma tem brilho e Cavaleiro usa chama compartilhada com a prévia. Chefe reaproveita corpo com escala 1,5. Retratos do catálogo são independentes dos sprites: 20 ilustrações aprovadas têm fontes de alta definição próprias; as demais mantêm o pipeline existente.

appearance(seed,number) prepara variações de terreno/materiais/máscaras; costuras/recortes não alteram piso de colisão. drawPlayerPose, drawTargetPose, drawHudPortrait e figura do inventário são consumidores distintos.

## Produção e evidência

Assets ativos em assets; tools contém preparadores/compositores offline, previews opções não automaticamente ativas. Proveniência em [arte da partida](../../assets/ARTE_PARTIDA.md), [inventário](../../assets/ARTE_INVENTARIO.md), [direção dos inimigos](../inimigos/DIRECAO.md) e [Naturais](../inimigos/ANIMACOES_NATURAIS.md).

Ao trocar arte, conferir alpha, baseline/pés, direção, mãos/armas, consumidores, metadados e origem/prompts. Compositor que recorta não gera anatomia. Nesta etapa não houve geração/render/inspeção de prancha nem navegador. Testes de poses/metadados existentes são cobertura disponível, não prova nova de fluidez. Slots cavados são direção aceita do inventário; aparência final exige observação, não apenas hashes.

## Consumidores, efeitos e cuidados de integração

| Arte/metadado | Consumidores | Não altera por si só |
| --- | --- | --- |
| Corpo/roupa e ponto de mão | Desenho no mapa, seleção, inventário e retrato | Atributos, alcance, recarga, raça/classe mecânica |
| Arma separada | Corpo e poses de golpe/repouso | Dano por tamanho do sprite; o item define status |
| Atlas/direção de inimigo | Renderer e prévias; só ativos entram no pool | Disponibilidade/perfil/elementos de dano |
| Textura/material do mapa | Chão, paredes, luz e minimapa | Célula de colisão/visibilidade e caminho |
| Tom de Pele de Ferro | Filtro cinza aplicado ao desenho do jogador no mundo | Não exige novo atlas para cada origem; o bônus vem de abilities.js |

Novos atlases da Frente 3 mudam fontes/células, pontos de mão, renderer e crops dos retratos/seleção; importar só uma imagem pode quebrar escala/empunhadura. A integração deve preservar characterAppearance e regras da Principal, levando apenas as alterações visuais pertinentes. Mapas, cursores, molduras de inventário, menu e seleção já têm arte ativa; trocar corpo não substitui esses sistemas.

Proveniência não é disponibilidade: assets pode conter arquivo ativo, fonte de produção ou candidato. Verificar caminho realmente carregado e branch/worktree. tools e previews são utilitários de produção/avaliação, não scripts obrigatórios da partida. Nenhuma nova arte foi gerada por esta consolidação.

## Ligação dos módulos completos —04/12/2026

`additionalCharacterProfiles` registra atlas e recorte de retrato. `createGameplayArt` instancia módulos somente com `characterView`/`equippedWeapon` compartilhados, sem recursão do construtor padrão. `character` resolve o visual e despacha ao módulo; previews offline que carregam só um módulo mantêm seu funcionamento. `prepareCharacter` conhece os caminhos adicionais.

Mundo, seleção, figura do inventário, HUD e cópia da Isca chegam à mesma resolução. Novos retratos usam fonte320×288 e recortes fixos, sem ler pixels no navegador. Corrida e golpe reutilizam os quadros/empunhaduras da origem, com corpo/arma espelhados juntos. Não foi feita geração, articulação, ajuste de alcance ou mudança de cadência.

A integração tem uma fixture capturada do renderer da Principal ANTES da alteração:80aparências/5.760poses preservadas. Os cinco testes específicos exercitam as novas artes/25armas; recibos antigos de preservação do checkout7×7 continuam históricos, não são usados para exigir que regras antigas substituam as atuais. Naturalidade/fluidez em navegador nativo continuam sem comprovação.

## Fontes e cobertura disponível

- [gameplay-art.js](../../gameplay-art.js): characterAppearance, prepareCharacter, characterView, character e drawArmedPose.
- [game.js](../../game.js): drawPlayerPose, drawTargetPose, drawHudPortrait e drawInventoryFigure.
- [enemy-art-data.js](../../enemy-art-data.js): metadados ativos.
- [natural-art-data.js](../../natural-art-data.js): metadados de prévia.
- [weapon-art-production.json](../../weapon-art-production.json): metadados/proveniência.

Testes relacionados (execuções da integração atual discriminadas no parecer): [origens-dez.cjs](../../validation/origens-dez.cjs), [hud-retrato-camadas.cjs](../../validation/hud-retrato-camadas.cjs), [natural-animacoes.cjs](../../validation/natural-animacoes.cjs), [novas-armas.cjs](../../validation/novas-armas.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.
