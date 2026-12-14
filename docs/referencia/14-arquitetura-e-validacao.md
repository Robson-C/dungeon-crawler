## Ranking tabela e IndexedDB5.000 — Principal local,10/12/2026

[Contrato vigente](../ranking/README.md) · [Entrega e testes](../ranking/indexeddb-5000-20261210/README.md). Tabela única, cabeçalhos Pontos/Andar/Data com duas ordens, cinco linhas/página e resumo inferior completo11stats, ícones reais e ficha completa. IndexedDB até5.000snapshots; protege recordes e completa com recentes. Migração do protótipo dispensada explicitamente. Sete idiomas; textos separados da arte. Node/DOM/100combinações e IndexedDB nativo5.003inserções/reabertura/concorrência passaram; navegador interno voltou a funcionar. Ativo só nesta Principal, sem sync/publicação. Os registros anteriores de abas,50/50/30, chave localStorage do ranking e navegador indisponível são históricos superados para esta superfície. A retomada acrescentou serial privado para desempates e corrigiu importação interna atômica; testes locais finais passaram, repetição nativa desses dois ajustes ficou bloqueada pela indisponibilidade posterior do navegador. Detalhes na entrega vinculada.

## Desempenho e carregamento — 07/12/2026

Monitor F8 integrado e publicado no conjunto06/12; resolução50%aplicada apenas naPrincipal local. [Arquitetura da redução](../desempenho/resolucao-20261207/README.md). `createGameplayArt()` ainda inicializa todas as combinações. Fila automática30s, cache offline completo, cache de minimapa/retrato e agrupamento de scripts estão [planejados](../planejamento/PROXIMOS_FLUXOS_20261207.md). Pacote157,41MiB não mede tráfego inicial ou RAM. Testes/recibos anteriores não são novas execuções desta revisão documental.

> **P-PUBLICACAO-SYNC-20261206 — PUBLICADO / DUAS CÓPIAS ATUALIZADAS:** Código consolidado publicado em origin/master no commit 359183c605eb00c64f9827bc3f0d7157084880ee. Três lotes de artes inativas e commit final enviados por avanço normal, com cada retorno conferido no remoto. Todas as fontes, mestras, animações, prévias, fixtures, ferramentas, testes, documentação e planejamento preservados no Git comum; semLFS, redução/exclusão de imagens ou reescrita. Frente2 recebeu a versão publicada, preservou branch/STATUS/REVISAO próprios e passou quatro verificações nesta cópia. Quatro verificações finais passaram naPrincipal; as11da integração e nove do balanceamento permanecem evidências anteriores da mesma versão funcional. Sem playtest nativo ou benchmark real. [Recibo e retomada](../publicacoes/20261206/README.md).

> **P-INTEGRACAO-GOBLIN-MONITOR-20261206 — CONCLUÍDA LOCALMENTE:** Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação. [Relatório](../integracoes/goblin-monitor-20261206/README.md).

# Arquitetura, execução e validação

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Abrir e identificar a versão

Web estático: abrir index.html da worktree correspondente, sem build obrigatório no carregamento atual. Principal em master, C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler. Frentes têm cópias/branches próprias: [coordenação](../../COORDENACAO.md). HEAD igual não significa código local igual, pois há arquivos sem commit.

Esta revisão usa o manifesto anterior à consolidação de 03/12/2026, incluindo as alterações locais da Principal. O preenchimento original de 02/12 é histórico; código/arte/testes são preservados nesta consolidação. Regras de integração/publicação continuam em AGENTS.md. Não há backend do jogo nos scripts lidos.

## Carregamento e estado

Scripts clássicos defer na ordem: titles → title-view → items → inventory → enemy-definitions → enemy-art-data → undead-art-data → slime-art-data → scorpion-art-data → ghost-art-data → construct-art-data → natural-art-data → active-enemy-art → enemy-pool → gameplay-art → character-rules → abilities → chests → floor-boss → game → catalog. Compartilham escopo global; não são módulos ES isolados. Funções podem referenciar nomes definidos depois se só chamadas após inicialização correta; reordenar exige rastrear contratos.

| Responsabilidade | Arquivo | Estado |
| --- | --- | --- |
| Loop/mundo/integração | game.js | player, floor, depth, seed, gameTime, runStats, ordens |
| Origens/recursos | character-rules.js | definições e resourceDebt no ator |
| Habilidades | abilities.js | closure slots/cooldowns/efeitos/mísseis/agendados |
| Modelos/geradores | items.js | tabelas e instâncias |
| Inventário/reforja | inventory.js | posições/arraste/tooltip/reserva |
| Perfil/títulos | titles.js, title-view.js | perfil em memória/storage |
| Inimigos/arte | enemy-definitions.js, enemy-art-data.js, gameplay-art.js | dados e renderer |
| Recompensas do mundo | chests.js, floor-boss.js | objetos de floor |
| Consulta | catalog.js | API de leitura fornecida pelo game |

CSS: style, inventory-desktop, abilities, catalog e titles; cascata é parte da implementação. Assets/metadados são dependências locais. Ferramentas offline/testes não são carregados como parte obrigatória da partida.

## Validação e histórico

Início de [validation/README.md](../../validation/README.md) definia 32 suítes na base revisada para dez raças/classes. Em 03/12/2026 foi acrescentada fantasma-baus, totalizando 33; a integração das frentes acrescenta 25 suítes de pool/arte, chegando a 58 disponíveis no conjunto. Na etapa anterior dos baús foram executadas apenas fantasma-baus, baus e coleta-automatica. Node/harness simula DOM/eventos/relógio e usa Canvas; alguns testes escrevem saídas. Roteiros de sete origens e resultados antigos são históricos, não critérios atuais automaticamente.

Nesta consolidação: leitura de código/definições e comparação entre cópias, conferência de links, catálogos e preservação por SHA256. As 32 suítes aprovadas na implementação de origens e as três aprovadas na correção de baús são evidências históricas das respectivas versões, não execuções novas. Não foi rodada a bateria completa nem o navegador para documentação; os diagnósticos dirigidos da auditoria estão discriminados no parecer.

## Manutenção

Após alteração aprovada, atualizar regra na página responsável, exemplos e interações; informar versão/testes/limitações e pendências resolvidas. Manter plano como intenção e histórico como histórico. Integração de frente exige reconferir páginas afetadas, sem presumir propagação automática.

A revisão final foi concluída em 03/12/2026, com diagnósticos dirigidos documentados no parecer; isso não substitui uma nova execução da bateria completa. Usar [revisão final](REVISAO_FINAL.md) e [pendências](PENDENCIAS.md). Navegador interno anteriormente indisponível; nesta tarefa não houve navegador nem alternativa externa/headless/controle do PC.

## Contratos de manutenção da referência

[ESTADO_DOS_SISTEMAS.md](ESTADO_DOS_SISTEMAS.md) é responsável pela localização/integração/publicação; capítulos 01–14 são responsáveis por regras da Principal; [catálogos](CATALOGOS_ATIVOS.md) listam IDs e tabelas; [mapa](MAPA_INTERACOES.md) registra os caminhos entre sistemas; [pendências](PENDENCIAS.md) distingue implementação, decisão, validação e integração.

Ao mudar um sistema, registrar: regra observável; entrada/saída; ordem de cálculo/limites; quem chama e quem recebe alterações; comportamento em troca, pausa, morte e andar; fonte/símbolo; base/cópia; testes realmente executados e limitações. Atualizar a linha de estado e a continuidade na mesma entrega. Não declarar implementado a partir de plano nem integrado a partir de mensagem/status da origem.

O código publicado é o commit confirmado no remoto. Não considerar git status limpo, nome master, mesmo HEAD entre frentes ou comparação de branch suficiente para comprovar conteúdo ativo: há alterações não commitadas. Antes de integrar, consultar status e arquivos da origem; conflitos de funcionamento pedem decisão, sem substituir silenciosamente a versão atual da Principal.

A referência não cria backend, dependência, serviço de sincronização nem automação de publicação. Hospedagem de produção permanece não conferida. O perfil local e a run em memória têm ciclos distintos; scripts defer compartilham globais pela ordem de carregamento, não uma API remota.

## Fronteiras novas —04/12/2026

`abilities.js` expõe a regra comum de hostilidade e mantém versões capturadas dos cinco efeitos. `game.js` fornece recebimento de dano entre criaturas/autodano e revalidação de controle, preservando a função pura de calcular dano para perfis de defesa. Seleção e resolução usam equipe; a IA não transforma o aliado em um segundo jogador. Checkbox de testes é estado de criação capturado na run, sem criar fontes de equipamento.

Os dois testes novos e41suítes de regressão rodaram localmente na versão exata desta entrega. Logs/hashes/reversão no fechamento `P-SKILLS5-IMPL-20261204` da revisão operacional. Canvas/DOM simulados não substituem validação nativa do layout ou playtest; ícones novos continuam provisórios.

## Fontes e cobertura disponível

- [index.html](../../index.html): ordem scripts/folhas.
- [game.js](../../game.js): instanciação de APIs e estado.
- [validation/README.md](../../validation/README.md): bateria vigente.
- [validation/harness.cjs](../../validation/harness.cjs): ambiente simulado.
- [AGENTS.md](../../AGENTS.md): escopo/Git.

Testes relacionados (execuções da integração atual discriminadas no parecer): [origens-dez.cjs](../../validation/origens-dez.cjs), [integracao-frentes.cjs](../../validation/integracao-frentes.cjs), [segundo-plano.cjs](../../validation/segundo-plano.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.

## Medidores opcionais — Frente2,06/12/2026

performance-monitor.js/css instalados após os scripts do jogo; coleta local e JSON manual. Desde 12/12, usar `chaosPerformance.toggle()` para abrir o painel. Sem alteração dos módulos de regras, relógio, arte, gameplay ou perfil. Tempos por função são inclusivos; FPS é cadência de chamadas, não apresentaçãoGPU; heapJS opcional não é RAMtotal. Roteiro, APIs, testes reais executados e limites em [docs/desempenho](../desempenho/README.md). Três verificações aprovadas (sintaxe, correção determinística e integração com estado idêntico em9quadros reais de código/DOMsimulado). Navegador interno indisponível; não chamar debenchmark ou medição de economia. Entrega pronta paraimportar seletivamente naPrincipal, sem publicação.

## Carregamento por combinação — 10/12/2026

Ativo na Principal local: nova seção no tamanho padrão entre confirmação e início; aguarda recursos do herói/cena. “Carregando” com pontos, chama após5s e ações de falha; sem espera artificial. Fila de sprites após30s reais, serial, pausa/cancelamento na troca/morte/menu, cache de bytes separado de imagens decodificadas. Nenhuma pausa adicional na run viva. [Contrato, módulos, testes e limites offline](../desempenho/carregamento-20261210/README.md). Sem publicação ou validação nativa nesta etapa.

## Ranking pessoal — 10/12/2026

Botão novo no menu, seção no tamanho padrão, três abas/lista/detalhes, recordes na morte e transporte JSON. `ranking.js` é responsável por persistência própria/ordenação/retenção; `ranking-view.js` e ranking.css apresentam dados; game.js faz snapshot único na morte e cria ID após carregamento. [Regras, interações, testes e limitações](../ranking/README.md). Ativo apenas na Principal local; sem publicação/sync e conferência visual nativa pendente.

## Dependência vigente do ranking

index.html carrega ranking-store.js antes de ranking.js. O primeiro é o adaptador IndexedDB; o segundo mantém snapshots em memória e valida/ordena/pagina, com ready/flush/subscribe. startRun espera ready com carregamento dos sprites, sem bloquear jogo ativo; finishRun registra uma vez e a UI acompanha confirmação/erro. validation/harness.cjs usa adapter explícito de memória; validation/ranking-browser.html testa IndexedDB nativo em banco exclusivo. APIs internas JSON não são botões de transporte.


## Apresentação compartilhada dos tooltips — 11/12/2026

`describeAbilityTooltip(skill, actor, {items, time, key})`, em abilities.js, é o modelo puro usado no tooltip ao vivo e pelo ranking. `inventoryStatIcon` expõe somente os símbolos do inventário. ranking-tooltips.js mantém duas instâncias de apresentação somente leitura, fora do contêiner recortado; ranking-tooltip-locales.js traduz seus textos, sem regravar dados ou fórmulas. [Contrato, dados históricos e evidências](../ranking/tooltips-20261211/README.md). Ativo/testado localmente na Principal, sem sync/publicação; CSS/hover nativos aguardam conferência por bloqueio do navegador interno.


## Ranking: lista contínua — 11/12/2026

ranking-view consulta até5.000registros da API existente e monta integralmente até100ou somente uma janela visível acima disso. Linhas fixas de60unidades e espaçadores preservam a extensão; cabeçalho aderente e teclado alcançam os extremos. Seleção atualiza apenas o resumo. A API interna list(offset/limit) continua disponível, sem paginação visual. Removida a ficha/handlers/markup; regras de banco e snapshots intactos. Fileiras e legendas limitadas por CSS; tooltips compartilhados preservados. [Contrato/evidências/limites](../ranking/rolagem-20261211/README.md).
