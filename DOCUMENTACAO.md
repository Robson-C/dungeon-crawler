> **Publicado no GitHub em 07/12/2026:** código, sprites a 50%, ferramentas, testes e documentação no commit `e5382df1c27bd08d76e5c198ee1a7444358982ae` da `origin/master`, confirmado por consulta remota após push normal. Planos futuros continuam não implementados. Frentes 2/3 conferidas, sem nova entrega a importar e sem sincronização reversa. GitHub Pages e playtest nativo não verificados. Os registros anteriores de estado local descrevem etapas históricas.

## Guia vigente — atualização documental de 07/12/2026

Consultar primeiro a [matriz atual](docs/referencia/ESTADO_DOS_SISTEMAS.md#matriz-funcional-vigente--conferida-em-07122026), as [pendências reconciliadas](docs/referencia/PENDENCIAS.md) e o [planejamento futuro aceito](docs/planejamento/PROXIMOS_FLUXOS_20261207.md). Ranking/recordes, fila automática após30s, melhorias de inventário, otimizações e áudio estão planejados. Cura+50%regen/5s está definida, mas não implementada. Resolução50%está ativa na Principal e publicada no GitHub. Os avisos datados mais antigos abaixo preservam histórico; não representam reservas ou pendências novas.

Regra de manutenção: cada implementação/integração deve atualizar o capítulo dono, matriz, pendências e status; arquivar estados substituídos, preservar decisões/recibos e não declarar efeito ativo apenas porque o catálogo o descreve. Local, frentes e publicado devem permanecer distintos.

> **07/12/2026 — personagens a 50% APLICADOS na Principal local:** 100 combinações, animações reduzidas e quadros estáticos em alta para seleção/HUD/inventário. Pacote temporário 157,41 MiB validado em Canvas/DOM sem atlas originais. [Regras, testes, peso e limites](docs/desempenho/resolucao-20261207/README.md). Navegador interno indisponível; aceite visual nativo pendente. Sem sincronização/commit/push. Supera somente o estado de planejamento da redução abaixo.

> **07/12/2026 — redução de resolução PLANEJADA:** [Plano completo em seis etapas](docs/planejamento/RESOLUCAO_PERSONAGENS_20261207.md). Animações a 50%, estáticos em alta, auditoria de carregamento/pacote e validação das 100 combinações. Somente planejamento; ativo localmente apenas o experimento F7 Humano/Guardião. Sem implementação geral, sincronização ou publicação.

> **P-PUBLICACAO-SYNC-20261206 — PUBLICADO / DUAS CÓPIAS ATUALIZADAS:** Código consolidado publicado em origin/master no commit 359183c605eb00c64f9827bc3f0d7157084880ee. Três lotes de artes inativas e commit final enviados por avanço normal, com cada retorno conferido no remoto. Todas as fontes, mestras, animações, prévias, fixtures, ferramentas, testes, documentação e planejamento preservados no Git comum; semLFS, redução/exclusão de imagens ou reescrita. Frente2 recebeu a versão publicada, preservou branch/STATUS/REVISAO próprios e passou quatro verificações nesta cópia. Quatro verificações finais passaram naPrincipal; as11da integração e nove do balanceamento permanecem evidências anteriores da mesma versão funcional. Sem playtest nativo ou benchmark real. [Recibo e retomada](docs/publicacoes/20261206/README.md).

> **P-INTEGRACAO-GOBLIN-MONITOR-20261206 — CONCLUÍDA LOCALMENTE:** Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação. [Relatório](docs/integracoes/goblin-monitor-20261206/README.md).

> **P-BALANCEAMENTO-INIMIGOS-20261206 — aplicado e validado na Principal:** 24 perfis completos, cinco bases antigas preservadas e19 provisórios substituídos. Curva linear sobre a base12% Força/Poder,6% Vigor/Vontade,2% Armadura por andar adicional; recursos10×atributo e resistências próprias. Nove verificações,96trajetórias numéricas e integridade passaram; sem playtest nativo, integração/publicação. Pool1–50 e legado51+ preservados; continuidade/endgame pendentes. Regras/tabela/resultados: docs/inimigos/balanceamento-20261206/README.md. Notas anteriores sobre19perfis1 e Vigor nos pares são históricas.

> **Produção vigente — 06/12/2026:** Humano e Dragão concluídos localmente nas nove classes não-Aventureiro de cada raça, com personalidade própria em todas as animações. Por raça: 63 fontes aceitas, 18 atlas, 477 poses/mãos revistas e 23.616 desenhos com 25 armas. Preservação das 91 outras origens e seis regressões finais aprovadas para cada produção. Três Aventureiros e regras intactos. Goblin concluído na Frente 2, ainda não importado após essa produção. Sem playtest nativo, sincronização, commit ou publicação. As fotografias de sincronização abaixo são anteriores a esta produção; as cópias divergem atualmente. Referência: docs/arte/PERSONALIDADE_RACAS_20261206.md.

> **P-SINCRONIZACAO-20261206 — CONCLUÍDA / CÓPIAS ALINHADAS:** Sincronização concluída em 06/12/2026: código, artes, testes e documentação compartilhada iguais nas duas cópias, mantendo branches e históricos próprios. Conjunto ativo: 100 combinações, incluindo Demônio/Vampiro/Anomalia da Principal e Robô/Boneco de Neve/Fantasma da Frente 2. Dez verificações foram executadas e passaram na própria Frente 2, incluindo 78.720 desenhos/25 armas, 100 retratos e 100 origens. Produção parcial Goblin, fontes/recibos/filas/fixtures mantidos. Human6/63 e Goblin9/63 fontes; Dragão planejado. Nenhuma classe personalizada incompleta ativada. Sem publicação, commit, geração de imagens, troca de branch ou conteúdo novo. Os STATUS/REVISAO conservam identidades próprias; esta fotografia supera avisos anteriores de integração apenas na Principal ou ausência de sincronização reversa. Relatório: docs/integracoes/sincronizacao-20261206/README.md.

> **Integração local da Frente 2 — 06/12/2026:** Robô A, Boneco de Neve A e Fantasma B importados nesta Principal, dez classes cada. Preservados Demônio/Vampiro/Anomalia e demais raças/regras da Principal. Fantasma usa opacidade 0,7 no corpo/roupa e 0,35 na Isca, sem duplicação. Preparação parcial do Goblin foi trazida como material inativo; nenhuma classe personalizada incompleta foi ativada. Humano/Dragão continuam na tarefa de personalidade interrompida por cota. Validação nesta Principal concluída: 30 classes/78.720 desenhos/25 armas, 100 retratos e 19 regressões aprovados; sem publicação nem sincronização reversa. Este estado supera avisos anteriores de integração pendente. Relatório: [P-INTEGRACAO-FRENTE2-20261206](docs/integracoes/frente2-20261206/README.md).

> **P-PERSONALIDADE-RACAS-20261206 — INCOMPLETA / COTA CONFIRMADA:** retomada06/12 confirmou HTTP429; liberação informada20h43Brasília. Human6/63fontes, Goblin9/63naFrente2, Dragão planejado; nenhuma classe nova aplicada. Robot/Snowman/Ghost já integrados, fixture Human91origens/13.104poses capturada sobre essa base. Retomar somente faltantes. Relatório: docs/arte/PERSONALIDADE_RACAS_20261206.md.

> **P-ANOMALIA-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** C Núcleo caótico completo,detalhes por classe,45poses+8laterais/oito direções/25armas. Passaram26.240desenhos,90origens externas preservadas,17regressões atuais (HUD77) e integridade. Fontes/prompts/pranchas/limites em docs/arte/ANOMALIA_DEZ_20261205.md. Sem playtest nativo,importação/sync/publicação. Reserva encerrada;nenhuma nova raça assumida.

> **P-ANOMALIA-PREVIA3-20261205 — TRÊS PRÉVIAS CONCLUÍDAS / AGUARDA ESCOLHA:** A Fenda viva, B Mutação e C Núcleo caótico salvos e revistos em previews/races/anomaly-20261205.49arquivos ativos preservados, transparência/margens/hash e leitura112/56/21px conferidos. Após escolha explícita, dez classes completas já autorizadas. Principal mantém anomaly; Frente2 ghost. Nenhum runtime/regra/integração/publicação. Detalhes: docs/arte/ANOMALIA_DEZ_20261205.md.

> **P-VAMPIRO-DEZ-20261205 — DEZ CLASSES ATIVAS NA PRINCIPAL:** B Predador completo, personalidade por classe, 45 poses e oito fases laterais/oito direções/25 armas. Passaram 26.240 desenhos, 90 origens externas preservadas, dezesseis regressões atuais (HUD67) e integridade. Fontes, prompts, prévias e limites em docs/arte/VAMPIRO_DEZ_20261205.md. Sem playtest nativo, integração da Frente2 ou publicação. Produção encerrada; nenhuma nova raça assumida. Frente2: Robô/Snowman concluídos na origem e Fantasma em prévias, conforme STATUS consultado.

> **P-DEMONIO-DEZ-20261205 — CONCLUÍDA / DEZ CLASSES ATIVAS NA PRINCIPAL:** A Devastador completo nas dez classes,personalidade própria,oito direções/45poses/8laterais,25armas. Passaram26.240desenhos/90origens preservadas,15regressões atuais e integridade. Pranchas/recibos/fontes/testes emdocs/arte/DEMONIO_DEZ_20261205.md epreviews/races/demon-dez-20261205. Sem playtest nativo,importação da Frente2 ou publicação. Histórico de testes obsoletos discriminado no relatório.

> **Distribuição vigente dos sprites —05/12/2026:** Principal coordena e assume Demônio (três prévias Aventureiro); Frente2 assume Boneco de Neve (três prévias e, após escolha do usuário, dez classes completas). Registrar início/andamento/conclusão e trechos reservados no próprio STATUS. Plano e dependências: docs/arte/COORDENACAO_SPRITES_20261205.md. Base comum sincronizada preservada; as cópias poderão divergir durante a produção.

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

# Chaos Crawl — referência interna dos sistemas

> **Frente 2 — Instruções, 05/12/2026:** [Como jogar](docs/instrucoes/README.md) agora é uma tela própria com sete temas e 17 páginas curtas: comandos, andares, XP, atributos, habilidades/miras, sorteios, inventário/reforja, pontuação/títulos/perfil. Textos editáveis separados da lógica, números básicos lidos das regras, sem modificar gameplay. Navegação e catálogo passaram nos testes Canvas/DOM; revisão nativa pendente. Ativa nesta Frente 2, integração/publicação pendentes.

> **Frente 2 — 49 fontes concluídas, 05/12/2026:** [produção, resultados e limites](docs/arte-itens/reconstrucao-49-20261205/README.md). Os 49 itens antes limitados foram reconstruídos fielmente em fontes maiores, aplicando 147 detalhes/cartões. Preservados 75 sprites/definições e os 26 itens anteriores. Todos os testes de resolução, integridade e catálogo passaram. Este resultado substitui as pendências de 49 fontes nas notas históricas abaixo; os 15 recortes anteriores do atlas permanecem na resolução nativa. Integração/publicação pendentes.

> **Frente2 — detalhes leves,05/12/2026:** [fontes e resultados](docs/arte-itens/resolucao-20261205/README.md):19detalhes/cartões recuperados sem redesenho(4armas+15equipamentos),26fontes melhores registradas no total,49itens comoriginalmaior ainda não localizado.75sprites/definições/7artesanteriores preservados. Novas mestras offline e detalhes WebPdeaté600px; nenhum carregamento delas na partida. Integração/publicação pendentes.


> **Frente2,05/12/2026 — arte dos itens aplicada localmente:** [sete armas aprovadas e validação](docs/arte-itens/aplicacao-20261205/README.md), com18armas/50equipamentos preservados e regras intactas. [Auditoria dos demais ícones](docs/arte/AUDITORIA_ICONES_CATALOGO_20261205.md) registra cinco habilidades provisórias e fontes antigas a revisar; sem redesenho extra. Não integrado à Principal ou publicado.


> **Escala de distância — Frente2, F2-UNIDADE-MAPA-20261204:**1unidade=1célula do mapa56×56=16coordenadas internas. Alcances/raios/velocidades são apresentados nessa escala, sem mudar a geometria ou o combate. Frações exatas com vírgula decimal; valores técnicos explicitamente identificados continuam internos. Padronização local, pendente de integração na Principal.


> **PUBLICADO NO GITHUB —04/12/2026:** versão integrada `b0c4e23` na master, com SHA remoto confirmado. [Recibo e limites](docs/entregas/PUBLICACAO_20261204.md). Avisos de publicação pendente abaixo descrevem etapas anteriores.

> **Entrega consolidada de 04/12/2026 — publicação autorizada:** a candidata da Principal reúne regras10×10,15habilidades,75itens/25armas,pool24tipos/1–50 e artes completas já integradas. Inclui o último corte concluído F2-ICONES-PAGINACAO (ícones sem nome/card e paginação centralizada) e Goblin/Aventureiro da Frente3 com retrato conciliado. [Retomada em outro PC](CONTINUAR_EM_OUTRO_PC.md), [snapshots das frentes](docs/frentes/README.md) e [status do envio](STATUS_FRENTE.md). Avisos anteriores de “não integrado/não publicado” são históricos; não descrevem novas pendências desta candidata. Evolução de Cura, arte final das cinco novas habilidades e animações dos demais trajes Goblin continuam planejadas.

> **Integração local de04/12/2026:** catálogo/correção de cantos/24retratos da Frente2 e Ferreiro/Estudioso/Monge/Acumulador humanos mais Goblin/Aventureiro da Frente3 aplicados à Principal. Quinze habilidades e regras10×10 atuais preservadas; catálogo agora usa8porpágina (duas páginas no filtro geral). Regras e localização na [matriz de estados](docs/referencia/ESTADO_DOS_SISTEMAS.md); sem sincronização reversa, commit ou push.

> **04/12/2026 — cinco novas habilidades ativas na Principal local:** regras, equipes/IA, modo opcional de testes e evoluções no [capítulo05](docs/referencia/05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026). Orbes saiu da oferta; quinze habilidades. Validação local e detalhes no STATUS/revisão; sem publicação.

> **Isca Ilusória — atualização local de04/12/2026:** evolução implementada na Principal; [regra vigente](docs/referencia/05-habilidades.md#isca-ilusória--evolução-ativa-04122026). Este registro supera os estados anteriores desta habilidade. Responsabilidade/avanço no [STATUS](STATUS_FRENTE.md); demais revisões da tabela continuam planejadas. Sem publicação nesta etapa.

> **Pele de Ferro — atualização local de04/12/2026:** proteção física e evolução implementadas na Principal; [regra vigente](docs/referencia/05-habilidades.md#pele-de-ferro--proteção-física-e-evolução-ativa-04122026). Este registro supera os estados anteriores desta habilidade. Avanço/responsabilidade no [STATUS](STATUS_FRENTE.md); revisão numérica restante continua planejada. Sem publicação nesta etapa.

> **Antes de alterar — regra de 04/12/2026:** consultar as reservas das três frentes e registrar responsável, tarefa e arquivos no próprio status **antes de editar**. Seguir o [protocolo de coordenação e manutenção](docs/referencia/COORDENACAO_DE_TRABALHOS.md); interrupção não libera uma tarefa e documentação não comprova implementação.

> **Gancho de Guerra — evolução local de 04/12/2026:** arraste visível por até 1 s para perto da posição do herói no impacto, respeitando colisões. Com 50 Poder ao lançar, atordoa por 1 s após terminar o puxão, inclusive por obstáculo. Mantidos dano100%P físico, alcance 6,25 unidades, custo15/recarga5s, nome/ícone. Tooltip laranja “Atordoa por 1s após puxar.”. Sete evoluções ativas na Principal; demais revisões planejadas. Este aviso/capítulo05 prevalecem sobre fotografias anteriores.

> **Prisão de Gelo — evolução local de 04/12/2026:** com50Poder efetivo, prisão densa de3s perde1s por impacto/pulso positivo, básico multicomponente conta uma vez. Normal quebra no próximo dano; ambas estilhaçam100%P ao terminar/quebrar/reaplicar. Venenos unificados, incluindo passivo Alquimista: P11 resolvida. Tooltip laranja “Gelo denso: golpes reduzem sua duração.”. Nome/ícone/alcance 6,25 unidades/custo20/recarga7s preservados. Seis evoluções ativas na Principal; demais revisões planejadas. Este aviso/capítulo05 prevalecem sobre fotografias anteriores.

> **Frasco Venenoso — evolução local de 03/12/2026:** normal 4 s/8 pulsos; com 50 Poder efetivo, 6 s/12 pulsos e residual de metade do dano por até 2 s, limitado à poça evoluída que expôs cada inimigo. Poças não somam dano nem aceleram pulsos; veneno do Alquimista independente. Dano dinâmico por pulso; duração/versão no lançamento. Tooltip laranja “Poça duradoura e veneno persistente.”. Custo 22/recarga 6 s preservados. Duplo/Circular/Sopro/Corrente/Frasco são cinco evoluções ativas; demais revisões permanecem planejadas. Este aviso e capítulo 05 prevalecem sobre fotografias anteriores.

> **Corrente Elétrica — evolução local de 03/12/2026:** dano normal de 200/150/100/50% do Poder em até quatro alvos; com 50 Poder efetivo, 250/200/150/100%. Tooltip laranja “Descargas mais poderosas.” e danos por salto. Mantidos nome, ícone, animação, custo 20, recarga 5 s, alcance 6,875 unidades e salto 3,125 unidades. Duplo/Circular/Sopro/Corrente são quatro evoluções ativas; custo 25/recarga 8 s e demais mudanças futuras não foram migrados. Este aviso e capítulo 05 prevalecem sobre fotografias anteriores.

> **Sopro de Fogo — evolução local de 03/12/2026:** com 50 Poder efetivo, alcance 4,0625→5,28125 unidades (+30%) e dano150→180% (+20%), mesma abertura60graus. Mira/chamas acompanham o alcance; tooltip laranja “Chamas mais longas e poderosas.”. Mantidos nome/ícone/custo18/recarga base4s/duração350ms. Duplo, Circular e Sopro são as três evoluções ativas; demais mudanças da tabela permanecem planejadas, inclusive recarga6s do Sopro. Este aviso e capítulo05 prevalecem sobre fotografias anteriores.

> **Ataque Circular — evolução local de 03/12/2026:** com 50 Poder efetivo, raio 1,875→2,8125 unidades e dano 150→180% do Poder por alvo. Mantidos nome/ícone/custo 18/recarga base 4 s/duração; tooltip laranja “Corte ampliado e mais poderoso.”. A fórmula baseada na quantidade de inimigos segue planejada. Duplo e Circular são as duas evoluções ativas; outras continuam pendentes. Conferir capítulo 05 e fechamento da tarefa antes de usar tabelas históricas.

> **Golpe Duplo — evolução local de 03/12/2026:** terceiro corte ativo com 50 Poder efetivo; mantém nome/ícone/custo 12/recarga base 3 s e dano atual por impacto. Tooltip mostra “Um golpe adicional.” em laranja; sequência evoluída dura 50% mais. Quantidade definida ao lançar, dano dinâmico preservado. Demais evoluções e revisão numérica continuam planejadas. Conferir capítulo 05 e fechamento/testes desta tarefa antes de usar tabelas históricas.

> **Integração local de 03/12/2026:** importadas as entregas concluídas das Frentes 2 e 3: pool de 24 tipos/1–50, catálogo/retratos/nomes e seis humanos (incluindo Curandeiro Hierofante). Preservadas regras 10×10/Poder/passivas/reforja/relógio/baús. Perfis novos base 1 e fallback legado após 50 são provisórios. Sem commit/push ou sincronização reversa. A matriz de estados da referência e o fechamento da integração prevalecem sobre fotografias anteriores de “não integrado” ou “Curandeiro apenas prévia”.

**Referência consolidada em 03/12/2026.** Descreve o código ativo da **Principal local**, suas regras/interações e a situação das entregas. Principal local, versão publicada no GitHub, Frentes 2/3 e planos são estados distintos. Produção hospedada permanece não conferida. A documentação não sincroniza código automaticamente.

## Por onde começar

1. [Estado dos sistemas e integrações](docs/referencia/ESTADO_DOS_SISTEMAS.md): veja primeiro onde a funcionalidade está ativa, se foi validada/concluída, integrada ou publicada.
2. Escolha o capítulo abaixo para comportamento, fórmulas, casos de borda e arquivos responsáveis.
3. [Mapa de interações](docs/referencia/MAPA_INTERACOES.md): siga entradas/saídas entre os sistemas envolvidos.
4. [Catálogos ativos e registrados](docs/referencia/CATALOGOS_ATIVOS.md): consulte 75 modelos de itens, tabelas de extras, 30 títulos e 24 tipos de inimigos, com disponibilidade explícita.
5. [Pendências](docs/referencia/PENDENCIAS.md) e [parecer/evidências](docs/referencia/REVISAO_FINAL.md): confira decisões, falhas conhecidas, integrações e limites da validação.

A fonte de intenção é [PLANEJAMENTO_COMPARTILHADO.md](PLANEJAMENTO_COMPARTILHADO.md); a regra implementada é conferida no código da cópia correspondente. Histórico de tarefas fica em [REVISAO_OPERACIONAL.md](REVISAO_OPERACIONAL.md) e [STATUS_FRENTE.md](STATUS_FRENTE.md). Nenhum plano autoriza implementação por si só.

## Páginas por sistema

A numeração é uma ordem de consulta. A arquitetura (14) localiza os responsáveis. Cada capítulo descreve a Principal local; a matriz distingue o código publicado e as versões das frentes. Estado documental revisado não significa ausência de bugs ou equilíbrio comprovado.

| Ordem | Página | Conteúdo documental | Revisão final |
| --- | --- | --- | --- |
| 01 | [Visão do jogo e fluxo da partida](docs/referencia/01-visao-e-fluxo.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 02 | [Atributos, recursos e recuperação](docs/referencia/02-atributos-e-recursos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 03 | [Combate, dano e efeitos](docs/referencia/03-combate-e-efeitos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 04 | [Raças, classes e títulos](docs/referencia/04-racas-classes-e-titulos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 05 | [Habilidades, categorias e evoluções](docs/referencia/05-habilidades.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 06 | [Itens, equipamentos e geração de recompensas](docs/referencia/06-itens-e-equipamentos.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 07 | [Inventário, venda e reforja](docs/referencia/07-inventario-e-reforja.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 08 | [Inimigos, famílias e chefes](docs/referencia/08-inimigos-e-chefes.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 09 | [Mundo, geração e transição de andares](docs/referencia/09-mundo-e-andares.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 10 | [Progressão, pontuação e persistência](docs/referencia/10-progressao-e-perfil.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 11 | [Interface, controles e apresentação dos valores](docs/referencia/11-interface-e-controles.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 12 | [Tempo, simulação e estados da partida](docs/referencia/12-tempo-e-estados.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 13 | [Arte, animação e ligação com o jogo](docs/referencia/13-arte-e-animacao.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |
| 14 | [Arquitetura, execução e validação](docs/referencia/14-arquitetura-e-validacao.md) | CONSOLIDADA | REVISADA COM LIMITAÇÕES |

## Apoio à consulta

- [Cinco novas habilidades — decisões e números aprovados](docs/planejamento/NOVAS_HABILIDADES_20261204.md): implementadas na Principal local; o [capítulo05](docs/referencia/05-habilidades.md) é a referência das regras ativas. Ícones provisórios; arte final e Cura evoluída separadas e pendentes.
- [Estado dos sistemas](docs/referencia/ESTADO_DOS_SISTEMAS.md): matriz funcional/arte e condições de integração.
- [Catálogos](docs/referencia/CATALOGOS_ATIVOS.md): IDs, nomes, efeitos, distribuição de extras e disponibilidade.

- [Mapa de dependências e interações](docs/referencia/MAPA_INTERACOES.md): consultar a ordem dos fluxos e as combinações que exigem cuidado.
- [Glossário](docs/referencia/GLOSSARIO.md): termos usados pelo jogador, unidades e nomes internos.
- [Pendências e diferenças entre código e plano](docs/referencia/PENDENCIAS.md): distinguir falta de documentação, falta de decisão e falta de implementação.
- [Guia de preenchimento](docs/referencia/GUIA_PREENCHIMENTO.md): fontes, método e limites da etapa.
- [Revisão final](docs/referencia/REVISAO_FINAL.md): critérios para conferir a documentação preenchida.

## Como interpretar os estados

O **estado documental** é separado do **estado funcional do jogo**:

- Documentação: A PREENCHER → EM CONFERÊNCIA → PREENCHIDA, AGUARDA REVISÃO → REVISADA.
- Funcionalidade: ATIVA NA PRINCIPAL; CONCLUÍDA NA ORIGEM; EM ANDAMENTO; PRÉVIA; PLANEJADA; RESERVADA; ou NÃO CONFERIDA. Integração, validação e publicação são campos separados na matriz. Uma página pode conter várias situações, discriminadas por regra.

Implementado não significa testado, integrado ou publicado. Registrar validação, integração e publicação em campos separados quando pertinentes. Um item de planejamento não autoriza código novo.

## Referências de coordenação

- [Instruções](AGENTS.md), [coordenação das frentes](COORDENACAO.md) e [status local](STATUS_FRENTE.md).
- [Planejamento central](PLANEJAMENTO_COMPARTILHADO.md) e [próximas etapas registradas](PLANO_PROXIMAS_ETAPAS.md).
- [Testes disponíveis e bateria vigente](validation/README.md).

Os documentos anteriores e históricos permanecem preservados. Esta referência descreve a cópia local conferida e cita as fontes; foi revisada com os limites do parecer final. Havendo divergência, consultar o código, as decisões posteriores e PENDENCIAS.md, sem inferir autorização para corrigir o jogo.

## Histórico de preenchimento e fechamento

Preenchimento concluído por Codex gpt-6.1-sol, leitura estática da Principal/master em 02/12/2026, HEAD 6ecff3d com alterações locais. Manifesto-base e evidências no Git privado: codex-backups/referencia-preenchimento-20261202 e codex-evidence/referencia-preenchimento-20261202. Nenhuma integração, commit ou push. As outras frentes continuam com versões próprias.

Revisão final concluída em 03/12/2026, com autorização posterior para corrigir os trechos documentais e aprofundar o diagnóstico dos baús. [PENDENCIAS.md](docs/referencia/PENDENCIAS.md) registra P01 resolvido após correção aprovada e mantém P11. [REVISAO_FINAL.md](docs/referencia/REVISAO_FINAL.md) discrimina cobertura, testes novos e limitações. Não equivale a aprovação de equilíbrio ou validação visual do jogo.

## Consolidação por cópia — 03/12/2026

Matriz acrescentada após nova auditoria; regras e interações dos 14 capítulos ampliadas, catálogos completos de consulta gerados das definições e exemplos/estados conferidos. Código remoto confirmado em 6ecff3d, enquanto a Principal mantém mudanças locais. Frente 2 tem pool ligado mas tarefa sem fechamento; Frente 3 concluiu os cinco novos humanos e entregou conceitos estáticos de Curandeiro, sem integração. Ver a fotografia datada na matriz antes de decidir o próximo trabalho.

Para manter esta referência: após cada implementação ou integração, atualizar os capítulos afetados, a matriz, interações e pendências; registrar somente os testes executados daquela versão. Não repetir uma fórmula divergente em vários lugares nem usar uma seção histórica como regra vigente.

## Arte dos itens em avaliação

[Padrão visual dos itens — amostra v2](docs/arte/PADRAO_ITENS.md):7redesenhos seletivos e18preservados; trêsamostras aguardam aprovação visual, sem substituição de ativos.
