# Dragão C Robusto — dez classes completas

P-DRAGAO-DEZ-20261205, Principal. Usuário confirmou com pode a produção integral das dez classes, sem aprovação intermediária de prévias, em lotes3 + 3 + 3 + 1. Revisão completa após as dez, conferências essenciais por lote. Não requer nova confirmação por classe/lote. Referência racial aprovada previews/races/dragon-20261205/c-robusto.png; trajes humanos aprovados preservados nas referências da prancha Goblin.

## Estado vigente

As dez classes completas integradas nesta Principal. Teste conjunto das dez aprovado (26.240 desenhos/25 armas/oito direções/90 origens preservadas); pranchas individuais e conjuntas de caminhada/golpes/retratos conferidas. Integridade das fontes, ausência de recorte em bordas de células, sintaxe e registros aprovados. Passaram as13 suítes de regressão descritas no fechamento abaixo. Revisão concluída dentro do escopo, com navegador interno indisponível e sem playtest nativo.

## Conjunto por classe

Diretório assets/characters/draconic-CLASSE com fontes inteiras, referências, prompts/recibos, atlas principal2880 × 1440, lateral2560 × 288, células320 × 288,45 poses e oito laterais. Scale21/236, apoio264 e âncora160, armas separadas e punhos registrados em registration.js. Renderer reutiliza characterView/equippedWeapon. Dois registros em gameplay-art.js e dois scripts em index.html por classe; seleção/mundo/inventário/HUD/Isca usam o perfil correspondente.

Preparação: node tools/prepare-draconic-classes.cjs prepare CLASSE; medir mãos nas pranchas, corrigir registration.js; node tools/prepare-draconic-classes.cjs check CLASSE; só depois integrate CLASSE. Preparadores só isolam/recortam/escalam uniformemente/registram desenhos completos, não animam partes. Mãos devem ser medidas anatomicamente; alpha não basta para selecionar um ponto.

## Testes e evidências

Fixture anterior em validation/fixtures/draconic-dez-preservacao.json preserva90 origens/6.480 poses das outras raças. node validation/draconic-dez.cjs CLASSES executa verificações essenciais do lote; sem argumentos verifica todas as dez. Cada classe verifica2.624 desenhos com25 armas/oito direções/repouso/corrida/golpe/golpe em movimento,53grips,45 poses/oito laterais distintos, seleção/inventário/HUD/renderer da Isca e atributos originais. Gera prévia PNG/WebP16 quadros em previews/races/draconic-CLASSE e recibo porclasse. Revisão integral incluirá inspeção de todas as pranchas/consumidores, regressões funcionais proporcionais, integridade dos arquivos e comportamento de retrato/substituição. Registrar somente o que tiver sido executado.

Evidências privadas .git/codex-evidence/draconic-dez-20261205: approval/progress.json, protected.json, planned/*, resultados e logs. Essa referência não substitui arquivos de teste públicos. Runtime de regras/itens/habilidades/catálogo protegido por SHA256; sete armas da Frente2 não importadas. Não publicar ou sincronizar automaticamente.

## Interrupção e retomada

Primeira geração interrompida após limite e erro de permissão revogada, com três recibos de Aventureiro salvos. Quatro imagens adicionais recuperadas do destino local da ferramenta e classificadas visualmente, com proveniência explícita sem inventar associação exata de prompt. Uma nova chamada autorizada pelo usuário funcionou, sem alteração de configuração.21prompts do lote1 e49restantes persistidos individualmente para retomada; evitar comando Windows maior que limite de criação de processo. Persistir fonte/recibo a cada retorno, aguardar Promise.allSettled para não descartar outras respostas após uma falha.

Aventureiro/Guardião/Elementalista frontal corrigidos para câmera frontal, pois identidade em3/4 dominou a referência de pose. Duas chamadas laterais não executaram por nome de referência inexistente; corrigidas para o quadro de pose válido sem mudar escopo. Fonte/recibo iniciais preservados como proveniência, nunca como backup integral de código. Código do jogo ativo e outras raças preservados pelos testes.

Nenhuma mecânica/balanceamento/item/catálogo/publicação ou edição da Frente2 autorizada por esta etapa. Reversão seletiva dos novos módulos/registros/documentação após conferir dependências posteriores, preservando outras alterações. Base comum privada76fee44não avançada por tarefa individual.

Retomada adicional: geração integrada voltou a funcionar sem alterar configurações. Vista northeast do Berserker repetida após espera anormal enquanto demais pedidos concluíam; resposta nova salva, pedido anterior ainda pendente. Pontos de mãos medidos nas pranchas; em corrida traseira com punho oculto, ponto estimado na continuidade anatômica do braço e arma desenhada atrás do corpo.

Revisão da proveniência encontrou recibos iniciais das três vistas frontais apontando para o caminho ativo, embora suas imagens já estivessem em south-initial.png. Manifestos recompostos pelos nomes reais dos recibos, accepted=false para iniciais, SHA256 conferidos contra saídas originais. Nenhuma mudança visual ou substituição de fixture para aprovar hashes. Resposta original atrasada da diagonal Berserker chegou ao final, guardada em northeast-initial-late.png; fonte da repetição selecionada restaurada com hash exato do atlas já revisado.

## Fechamento —05/12/2026

Dez classes completas e revisão conjunta concluídas localmente. Passaram node validation/draconic-dez.cjs (26.240 desenhos/25 armas/oito direções/90 origens/6.480 poses preservadas), origens-dez, hud-retrato-camadas (58 aparências/caches/atraso/controles/RNG), render-recuperacao, isca-controlavel e nove suítes Goblin (Guardião/Elementalista/Alquimista/Berserker/Curandeiro/Ferreiro/Estudioso/Monge/Acumulador):13 regressões sem falhas. Seleção/mundo/inventário/HUD/Isca e atributos/slots próprios conferidos; Estudioso mantém seis slots.

As nove suítes Goblin passam a excluir as dez aparências Draconic intencionalmente substituídas e cobertas pela fixture nova de90 origens. Guardião81, Elementalista82, Alquimista83, Berserker84, Curandeiro85, Ferreiro86, Estudioso87, Monge88, Acumulador89origens preservadas por suíte. Fixtures de referência mantidas; não regravar hashes para mascarar diferenças. Falhas históricas Human/Adventurer da integração e Ice100 continuam documentadas e não foram repetidas nem declaradas corrigidas nesta etapa.

Integridade passou:45 scripts com sintaxe válida,67 referências HTML existentes, sete arquivos protegidos inalterados,70 fontes ativas conferidas por SHA256, referência C exata em cada classe e20 atlas sem pixels cortados nas bordas das células.20 atlas de runtime totalizam23.770.492bytes (≈22,7MiB); fontes mestras não são carregadas pelos módulos. Fontes iniciais rejeitadas permanecem como proveniência accepted=false; manifestos apontam para seus nomes reais.

Conferência visual das dez pranchas armadas oito-direcoes.png,80fases laterais, preparação/continuação/recuperação dos golpes, visão conjunta e retratos58 realizada. Prévia conjunta com seletor/pausa em previews/races/draconic-dez-20261205/index.html; porclasse preserva as quatro linhas de animação. Tentativa no navegador interno retornou Local browser access is unavailable for this chat: sem playback/playtest nativo e sem afirmar naturalidade perfeita em partida longa. Evidências efetivas e tentativas em .git/codex-evidence/draconic-dez-20261205/final.json.

Sete arquivos protegidos: game.js, abilities.js, character-rules.js, items.js, inventory.js, catalog.js, catalog.css. Edição desta tarefa em novos módulos/fontes/preparador/testes/prévias e registros gameplay-art.js/index.html, além de documentação. Frente2 segue independente com catálogo de fontes e armas locais; nenhuma importação/edição ou mensagem enviada à origem. Sem commit/push/publicação/backup integral/stash; base comum76fee44não alterada. Reserva encerrada; próxima produção depende de atribuição.
