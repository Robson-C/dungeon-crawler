## Corrida diagonal inferior humana · Ativa na Principal local

[Dez classes e validação](../arte/revisao-sprites/humanos-diagonal-inferior-05/README.md). Células 3:1 a 3:4 e espelho com o movimento 05, [segunda pintura do Ferreiro e Acumulador](../arte/revisao-sprites/humanos-diagonal-inferior-05-pintura-02/README.md). [Movimento da cabeça corrigido](../arte/revisao-sprites/humanos-diagonal-inferior-05-pintura-02-cabeca/README.md) nas duas classes. Ciclo de 500 ms. Demais movimentos preservados.

## Humano Aventureiro

**21/12/2026 · Principal local.** [Corrida lateral 09](../arte/revisao-sprites/aventureiro-lateral-09/README.md) aprovada e aplicada em 5:0 a 5:7, com espelhamento, oito encaixes de arma e o mesmo ciclo de 500 ms. A 04 é histórica. Demais movimentos preservados.

**15/12/2026 · Principal local.** Oito direções do ataque básico aprovadas na Frente 2 e integradas. [Diagonais inferiores 02](../arte/revisao-sprites/ataque-diagonal-inferior-02/README.md) em 3:0 e 3:5–8, [superiores 01](../arte/revisao-sprites/ataque-diagonal-superior-01/README.md) em 4:5–8, com espelhamento. Mantidos os quatro golpes retos e as corridas. Atlas original, redução a 50%, punhos e manifestos conferidos. [Integração e verificações](../integracoes/cura-humano-20261215/README.md). As revisões abaixo são históricas.

## Revisão de personagens — Frente 2 local, 12/12/2026

13/12/2026 · [Ataque norte 02 do Humano/Aventureiro](../arte/revisao-sprites/REGISTRO.md). Em todas as direções o ataque básico avança à frente do peito. Aplicação visual desta etapa restrita a 2:5–8. Na vista de costas conferir o braço e a arma passando atrás da silhueta. O registro de mão em 6 e 7 é projetado. Validar com `node validation/ataque-norte.cjs` contra a revisão 01. O golpe sul e a corrida norte continuam cobertos pelos testes próprios.

13/12/2026 · [Ataque sul 02 do Humano/Aventureiro](../arte/revisao-sprites/REGISTRO.md). Arco visual centrado no ombro que conduz a mão armada, com deslocamento do tronco e recuperação. A direção orienta o gesto e a colisão é independente. Apenas 1:5–8 receberam nova arte. Usar `node validation/ataque-sul.cjs` para comparar com ataque-sul-01. Verificar mão, ombro e sentido após espelhamento em cada futura revisão.

[Visor universal](../../visor-sprites.html) · [Controles e ordem de avaliação](../arte/revisao-sprites/REGISTRO.md). Ferramenta local independente da página de jogo. O primeiro quadro da sequência de ataque preserva a pose que estava sendo vista. Usar `node --expose-gc validation/visor-sprites.cjs` para conferir a correspondência entre a página e os recursos da partida.

**Exceções posteriores à revisão geral.** O [piloto do Demônio/Estudioso](../arte/revisao-sprites/corrida-01/demon-scholar/comparar.html) mudou o desenho de 4:3. O [Humano/Aventureiro](../arte/revisao-sprites/diagonal-superior-01/human-adventurer/comparar.html) recebeu novos desenhos em 4:1–4. Nessas duas origens a arma fica atrás durante toda a linha 4. Fontes e reprodução em [Demônio/Estudioso](../../assets/characters/demon-scholar/README.md) e [Humano/Aventureiro](../../assets/characters/explorer/README.md).

Para revisar animações dos heróis, consulte a [skill de revisão](../../.agents/skills/chaos-crawl-revisao-sprites/SKILL.md) e o [registro de evidências por origem](../arte/revisao-sprites/REGISTRO.md). O piloto preserva a falha original. A revisão empunhadura-01 ajustou registros, ângulos e composição, preservando as figuras, as oito passadas laterais e a duração dos ciclos.

Na corrida norte dos dez Demônios, acompanhar o braço direito nas poses 2:1 a 2:4. Quando o punho fica encoberto, a posição é estimada. Nas origens sem as exceções acima, a diagonal para cima desenha a arma na frente com cobertura dos dedos apenas em 4:3. As demais poses dessa linha e toda a linha 2 continuam atrás. Conferir 4:5 por classe, pois algumas preparações mostram as costas enquanto outras giram o peito. A regra vale para os dois espelhos.

Executar `node validation/empunhadura.cjs` para as 100 origens com as 25 armas. O teste confere a composição, transformações e espelhamentos nos 80 estados direcionais. O diagnóstico com a espada inicial mede visibilidade e contato com a silhueta. Ainda há movimentos amplos do braço, sobretudo nas diagonais. Usar os visores para julgar continuidade antes de aprovar a fluidez.

## Estado vigente das artes — 07/12/2026

100combinações completas, incluindo todas as roupas Goblin e corpos próprios Robô/Anomalia/Boneco de Neve; fontes consolidadas/publicadas06/12. Derivados50%em200atlas e estáticos em alta estão ativos naPrincipal local desde07/12, não publicados/sincronizados. [Contrato, consumidores e evidências](../desempenho/resolucao-20261207/README.md). Menções antigas a fallback/roupas incompletas abaixo descrevem fotografias anteriores. Arte definitiva das cinco habilidades novas ainda futura; visual nativo da redução pendente.

> **P-PUBLICACAO-SYNC-20261206 — PUBLICADO / DUAS CÓPIAS ATUALIZADAS:** Código consolidado publicado em origin/master no commit 359183c605eb00c64f9827bc3f0d7157084880ee. Três lotes de artes inativas e commit final enviados por avanço normal, com cada retorno conferido no remoto. Todas as fontes, mestras, animações, prévias, fixtures, ferramentas, testes, documentação e planejamento preservados no Git comum; semLFS, redução/exclusão de imagens ou reescrita. Frente2 recebeu a versão publicada, preservou branch/STATUS/REVISAO próprios e passou quatro verificações nesta cópia. Quatro verificações finais passaram naPrincipal; as11da integração e nove do balanceamento permanecem evidências anteriores da mesma versão funcional. Sem playtest nativo ou benchmark real. [Recibo e retomada](../publicacoes/20261206/README.md).

> **P-INTEGRACAO-GOBLIN-MONITOR-20261206 — CONCLUÍDA LOCALMENTE:** Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação. [Relatório](../integracoes/goblin-monitor-20261206/README.md).

> **Produção vigente — 06/12/2026:** Humano e Dragão concluídos localmente nas nove classes não-Aventureiro de cada raça, com personalidade própria em todas as animações. Por raça: 63 fontes aceitas, 18 atlas, 477 poses/mãos revistas e 23.616 desenhos com 25 armas. Preservação das 91 outras origens e seis regressões finais aprovadas para cada produção. Três Aventureiros e regras intactos. Goblin concluído na Frente 2, ainda não importado após essa produção. Sem playtest nativo, sincronização, commit ou publicação. As fotografias de sincronização abaixo são anteriores a esta produção; as cópias divergem atualmente. Referência: docs/arte/PERSONALIDADE_RACAS_20261206.md.

> **P-SINCRONIZACAO-20261206 — CONCLUÍDA / CÓPIAS ALINHADAS:** Sincronização concluída em 06/12/2026: código, artes, testes e documentação compartilhada iguais nas duas cópias, mantendo branches e históricos próprios. Conjunto ativo: 100 combinações, incluindo Demônio/Vampiro/Anomalia da Principal e Robô/Boneco de Neve/Fantasma da Frente 2. Dez verificações foram executadas e passaram na própria Frente 2, incluindo 78.720 desenhos/25 armas, 100 retratos e 100 origens. Produção parcial Goblin, fontes/recibos/filas/fixtures mantidos. Human6/63 e Goblin9/63 fontes; Dragão planejado. Nenhuma classe personalizada incompleta ativada. Sem publicação, commit, geração de imagens, troca de branch ou conteúdo novo. Os STATUS/REVISAO conservam identidades próprias; esta fotografia supera avisos anteriores de integração apenas na Principal ou ausência de sincronização reversa. Relatório: docs/integracoes/sincronizacao-20261206/README.md.

> **Integração local da Frente 2 — 06/12/2026:** Robô A, Boneco de Neve A e Fantasma B importados nesta Principal, dez classes cada. Preservados Demônio/Vampiro/Anomalia e demais raças/regras da Principal. Fantasma usa opacidade 0,7 no corpo/roupa e 0,35 na Isca, sem duplicação. Preparação parcial do Goblin foi trazida como material inativo; nenhuma classe personalizada incompleta foi ativada. Humano/Dragão continuam na tarefa de personalidade interrompida por cota. Validação nesta Principal concluída: 30 classes/78.720 desenhos/25 armas, 100 retratos e 19 regressões aprovados; sem publicação nem sincronização reversa. Este estado supera avisos anteriores de integração pendente. Relatório: [P-INTEGRACAO-FRENTE2-20261206](../integracoes/frente2-20261206/README.md).

> **P-PERSONALIDADE-RACAS-20261206 — INCOMPLETA / COTA CONFIRMADA:** retomada06/12 confirmou HTTP429; liberação informada20h43Brasília. Human6/63fontes, Goblin9/63naFrente2, Dragão planejado; nenhuma classe nova aplicada. Robot/Snowman/Ghost já integrados, fixture Human91origens/13.104poses capturada sobre essa base. Retomar somente faltantes. Relatório: docs/arte/PERSONALIDADE_RACAS_20261206.md.

> **P-ANOMALIA-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** C Núcleo caótico completo,detalhes por classe,45poses+8laterais/oito direções/25armas. Passaram26.240desenhos,90origens externas preservadas,17regressões atuais (HUD77) e integridade. Fontes/prompts/pranchas/limites em docs/arte/ANOMALIA_DEZ_20261205.md. Sem playtest nativo,importação/sync/publicação. Reserva encerrada;nenhuma nova raça assumida.

> **P-ANOMALIA-PREVIA3-20261205 — TRÊS PRÉVIAS CONCLUÍDAS / AGUARDA ESCOLHA:** A Fenda viva, B Mutação e C Núcleo caótico salvos e revistos em previews/races/anomaly-20261205.49arquivos ativos preservados, transparência/margens/hash e leitura112/56/21px conferidos. Após escolha explícita, dez classes completas já autorizadas. Principal mantém anomaly; Frente2 ghost. Nenhum runtime/regra/integração/publicação. Detalhes: docs/arte/ANOMALIA_DEZ_20261205.md.

> **P-DEMONIO-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** A Devastador completo nas dez classes,personalidade própria,oito direções/45poses/8laterais,25armas. Passaram26.240desenhos/90origens preservadas,15regressões atuais e integridade. Pranchas/recibos/fontes/testes emdocs/arte/DEMONIO_DEZ_20261205.md epreviews/races/demon-dez-20261205. Sem playtest nativo,importação da Frente2 ou publicação. Histórico de testes obsoletos discriminado no relatório.

> **P-SINCRONIZACAO-20261205 — CONCLUÍDA / DUAS CÓPIAS ALINHADAS:** entregas concluídas da Frente2 integradas e conjunto devolvido para Chaos Crawl2, preservando os sprites da Principal.31verificações atuais passaram na Principal e4foram executadas na Frente2; limites e evidências no relatório comum. Base Git76fee44mais estado local sincronizado de05/12/2026, apontado por .git/codex-integration-base.json. Ambas trabalharão em sprites com reserva de raça/classes e escopo confirmado; nenhuma nova raça/classe atribuída ainda. Registro vigente: docs/integracoes/sincronizacao-20261205/README.md. Sem commit/push.

> **P-ESQUELETO-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** base B Esguio, anatomia de ossos e personalidade própria por classe. Seleção/mundo/inventário/HUD/Isca ligados, oito direções, 45 poses e oito fases laterais, 25 armas existentes. Passaram 26.240 desenhos, preservação das outras 90 origens, 14 suítes e integridade. Fontes/prompts/pranchas/documentação salvos. Sem navegador/playtest nativo, importação da Frente2 ou publicação. Detalhes em docs/arte/ESQUELETO_DEZ_20261205.md e previews/races/skeleton-dez-20261205.

> **P-DRAGAO-DEZ-20261205 — CONCLUÍDA /10 DE 10 ATIVAS NA PRINCIPAL:** Dragão C Robusto completo nas dez classes, seleção/mundo/inventário/HUD/Isca. Passaram26.240 desenhos/25 armas,90 origens externas preservadas,13 suítes de regressão e integridade/sintaxe/registros. Pranchas das dez e ciclos/retratos conferidos. Navegador interno indisponível, sem playtest nativo. Fontes/prompts/testes/documentação e prévia conjunta em previews/races/draconic-dez-20261205. Sem commit/push/importação da Frente2. Detalhes em docs/arte/DRAGAO_DEZ_20261205.md e revisão operacional.

> **P-DRAGAO-PREVIA3-20261205 — C ROBUSTO / BASE VISUAL APROVADA:** usuário escolheu c em05/12/2026. Referência previews/races/dragon-20261205/c-robusto.png, registro/hash em selection.json. Focinho curto/largo, chifres grossos e proporções robustas serão a base da raça. Aprovação visual somente; nenhuma adaptação de classes, animação ou aplicação ao jogo nesta etapa. Draconic ativo permanece anterior.

> **P-GOBLIN-ACUMULADOR-20261205 — ativo na Principal de casa:** Goblin/Acumulador Pedras Rúnicas A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Perfil próprio substitui visualmente o Aventureiro, preservando bônus da classe. As dez classes Goblin da prancha aprovada agora têm arte completa nesta cópia. Fontes/prompts em assets/characters/goblin-accumulator e prévia em previews/races/goblin-accumulator. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-MONGE-20261205 — ativo na Principal de casa:** Goblin/Monge Asceta A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Perfil próprio substitui visualmente o Aventureiro, preservando mecânicas da classe. Nove classes Goblin agora têm arte nova; somente Acumulador aguarda produção completa. Fontes/prompts em assets/characters/goblin-monk e prévia em previews/races/goblin-monk. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-ESTUDIOSO-20261205 — ativo na Principal de casa:** Goblin/Estudioso Bibliotecário C ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. O perfil próprio substitui visualmente o Aventureiro, preservando regras e sexta habilidade. Oito classes Goblin agora têm arte nova; Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-scholar e prévia em previews/races/goblin-scholar. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-FERREIRO-20261205 — ativo na Principal de casa:** Goblin/Ferreiro Mestre Ferreiro C ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Sete classes Goblin agora têm arte nova; Estudioso, Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-blacksmith e prévia em previews/races/goblin-blacksmith. Reforja/regras preservadas. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-CURANDEIRO-20261204 — ativo na Principal de casa:** Goblin/Curandeiro Hierofante A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Seis classes Goblin agora têm arte nova: Aventureiro, Guardião, Elementalista, Alquimista, Berserker e Curandeiro. Ferreiro, Estudioso, Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-healer e prévia em previews/races/goblin-healer. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-BERSERKER-20261204 — ativo na Principal de casa:** Goblin/Berserker Selvagem A ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e 25 armas separadas. Cinco classes Goblin agora têm arte nova: Aventureiro, Guardião, Elementalista, Alquimista e Berserker. Curandeiro, Ferreiro, Estudioso, Monge e Acumulador aguardam produção completa. Fontes/prompts em assets/characters/goblin-berserker e prévia em previews/races/goblin-berserker. Atualização local posterior a76fee44, sem publicação. Resultados efetivos e limites na revisão operacional.

> **P-GOBLIN-ALQUIMISTA-20261204 — ativo na Principal de casa:** Goblin/Alquimista Sombrio C ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e 25 armas separadas. Agora Aventureiro, Guardião, Elementalista e Alquimista têm a arte nova; seis classes Goblin ainda aguardam produção completa: Berserker, Curandeiro, Ferreiro, Estudioso, Monge e Acumulador. Fontes/prompts em assets/characters/goblin-alchemist e prévia em previews/races/goblin-alchemist. Atualização local posterior a 76fee44, sem publicação. Resultados executados e limitações na revisão operacional.

> **P-GOBLIN-ELEMENTALISTA-20261204 — ativo na Principal de casa:** Goblin/Elementalista Casaco dividido B ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas. Somado a Aventureiro/Guardião, totaliza três classes Goblin novas; sete outras mantêm referências estáticas aprovadas e arte anterior. Fontes/atlas/prompts em assets/characters/goblin-elementalist; prévia em previews/races/goblin-elementalist. Etapa local posterior a76fee44, sem publicação. Resultados efetivamente executados e limites no fechamento operacional.

> **P-GOBLIN-GUARDIAO-20261204 — arte ativa na Principal de casa:** Goblin/Guardião Aço pesado ligado à seleção, mundo, inventário, HUD e Isca, com oito direções, oito quadros laterais e25armas separadas. Fontes/prompts/atlas/registro em assets/characters/goblin-guardian e prévia em previews/races/goblin-guardian. Atualização posterior à versão publicada76fee44, ainda local. Oito outras classes Goblin continuam com referências estáticas aprovadas. Fechamento e resultados efetivamente executados em STATUS_FRENTE.md/REVISAO_OPERACIONAL.md; Canvas/DOM não substituem avaliação nativa.

# Arte, animação e ligação com o jogo

> **Integração04/12 — ativa na Principal:** Ferreiro, Estudioso, Monge, Acumulador humanos e Goblin/Aventureiro somados às seis humanas anteriores. [Estado por cópia](ESTADO_DOS_SISTEMAS.md); módulos/atlas/fontes da Frente3 preservados e ligados a todos os consumidores. Catálogo usa20retratos dedicados/24tipos e camadas recortadas da Frente2. Sem geração de imagem, publicação ou validação nativa de navegador nesta integração.

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Aparência e mecânica

gameplay-art.js desenha corpo/roupa/arma/ambiente; character-rules.js mantém as regras. characterAppearance resolve somente visual: Robô/Anomalia/Boneco→Humano; Estudioso/Monge/Acumulador usam roupa própria no visual Humano e Aventureiro nas demais raças. Goblin/Aventureiro e Goblin/Guardião usam módulos próprios; oito outras roupas Goblin seguem as aparências anteriores. Nenhum atributo/passiva é substituído.

Dez classes humanas integradas da Frente3: Aventureiro Explorador, Guardião Aço pesado, Elementalista Casaco dividido, Alquimista sombrio, Berserker Selvagem, Curandeiro Hierofante, Ferreiro Mestre, Estudioso Bibliotecário, Monge Asceta e Acumulador Pedras rúnicas. Goblin/Aventureiro B Esguio integrado e Goblin/Guardião Aço pesado ativo nesta etapa da Principal. Repouso/corrida/golpes em oito direções, oito fases laterais e25armas separadas; seis humanos anteriores preservados. As oito outras roupas Goblin são prévias estáticas aprovadas, sem animação nova nesta etapa.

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


## Recuperação de superfícies de desenho — 04/12/2026

P-RENDER-RECUPERACAO: frame apaga explicitamente o canvas principal em coordenadas de tela, pinta uma base opaca e normaliza alpha/composição/filtro/sombras antes de aplicar a câmera e desenhar o mundo. A limpeza independe de o cache do terreno conseguir repintar a cena. Assim, um buffer vazio deixa a base visível em vez de conservar desenhos de quadros anteriores.

createGameplayArt expõe invalidateTerrain, usada quando o canvas principal ou o cache do terreno emite contextrestored. O próximo desenho reconstrói o cache pela mesma seed/mapa/aparência. Restauração do canvas principal, fonte do retrato ou HUD invalida hudPortraitAppearance, permitindo sua repintura. Cada listener é registrado uma vez na superfície persistente. Não há leitura de pixels em produção para detectar a perda.

O relato original depois de Prisão de Gelo foi intermitente e não se repetiu na investigação. O teste novo reproduz artificialmente a ausência de repintura e descarta buffers antes de emitir contextrestored. Isso valida limpeza e recuperação; não confirma o gatilho original do navegador. Testes e limitações no fechamento operacional, script validation/render-recuperacao.cjs.
