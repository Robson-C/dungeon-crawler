## Coordenação em casa · 19/12/2026

Neste computador, este protocolo e as identidades abaixo prevalecem sobre os caminhos e cortes históricos. Versão de partida `ac0c8ea` da master do GitHub. As duas cópias são completas. A configuração parcial do computador do serviço permanece específica daquela máquina.

| Conversa autorizada | Raiz | Branch local |
| --- | --- | --- |
| Chaos Crawl Principal | `C:/Users/Robson/Documents/ChatGPT/Hack Slash` | `codex/corrige-recarga-corte-duplo-e-inventario` |
| Chaos Crawl 2 | `C:/Users/Robson/.codex/worktrees/65a2/Hack Slash` | `codex/balanceamento-pool-inimigos` |

1. A Principal organiza a fila e pode encaminhar à Chaos Crawl 2 tarefas que o usuário já autorizou. Informar ID, base, trechos reservados, limites e critérios de entrega. Manter a confirmação de escopo para novos trabalhos. A segunda conversa continua responsável pelos pedidos feitos diretamente nela.
2. Consultar os dois `STATUS_FRENTE.md`, o planejamento central e a skill portátil da Principal. Cada frente registra início, bloqueios e fechamento em seu próprio status e revisão. A Frente 2 avisa a Principal ao reservar uma tarefa, encontrar bloqueio relevante e concluir, inclusive em pedidos diretos. A entrega informa ID, versão de partida, mudanças, testes, limites e o que está pronto para importar.
3. Antes do envio, verificar nome, pasta e o campo `ownerThreadId` de `codex-thread.json` no diretório retornado por `git rev-parse --absolute-git-dir` da destinatária. Usar apenas as duas conversas locais acima e o canal de mensagens do Codex, dentro da autorização do usuário. Se indisponível, registrar aviso pendente e informar ao usuário. Evitar respostas automáticas em cadeia. Nenhuma terceira frente ou subagente.
4. A Principal compara diferenças reais contra o manifesto da última sincronização, inclusive edições sem commit. Ao integrar, preservar mudanças compatíveis e consultar o usuário se houver intenções incompatíveis. A entrega de uma tarefa não sincroniza os arquivos. Publicação e sincronização reversa dependem de pedido próprio. No próximo computador, identificar as cópias reais em uso e seguir o protocolo da máquina correspondente.

# Principal e Frente 2 · 14/12/2026

Esta é a organização vigente no PC do serviço. Os registros anteriores com três frentes são históricos. A base inicial de 14/12 foi `061b568`. Para o corte de 18/12, consulte o [registro da sincronização](docs/publicacoes/20261218/README.md) e o manifesto privado vigente. O checkout de referência mantém o Git comum e não é uma frente ativa.

| Responsável | Pasta em `C:/Users/robson.colaco/.codex/worktrees/` | Branch | Reserva |
| --- | --- | --- | --- |
| Principal | chaos-principal/dungeon-crawler | master | [Principal](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/STATUS_FRENTE.md) |
| Frente 2 | dc50/dungeon-crawler | codex/chaos-frente-2 | [Frente 2](C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/STATUS_FRENTE.md) |

## Como trabalhar

1. A Principal organiza a ordem e distribui as tarefas autorizadas. Conferir os dois status, reservar trechos concretos no próprio status e registrar início e fechamento na própria revisão. O pedido direto na Frente 2 permanece com ela. Avisar a Principal ao reservar, encontrar bloqueio relevante e concluir, inclusive nesses pedidos diretos.
2. Usar somente as duas conversas locais autorizadas. Para enviar aviso, validar nome e pasta da conversa e conferir `ownerThreadId` no `codex-thread.json` do diretório Git privado da destinatária. Se o canal falhar, registrar o aviso pendente e informar ao usuário. Não criar conversas ou subagentes. Não acionar a Frente 3.
3. Na entrega, incluir ID, base, trechos, mudanças locais, testes, limitações e situação da integração. A Principal compara a origem, concilia alterações compatíveis e leva ao usuário decisões de funcionamento incompatíveis. Integrar conforme escopo autorizado. Enviar ao GitHub somente por pedido específico, após revisar a Frente 2 e validar a versão completa.
4. Usar a [documentação central](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/DOCUMENTACAO.md), o [plano vivo](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/PLANEJAMENTO_COMPARTILHADO.md) e o [guia de reservas](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/docs/referencia/COORDENACAO_DE_TRABALHOS.md). O protocolo acima prevalece sobre contagens, nomes de frentes e caminhos anteriores.

## Frente 2 com checkout parcial

A Principal conserva fontes de arte, ferramentas, testes, prévias e documentação completa. A Frente 2 mantém localmente o jogo, os recursos carregados, o manifesto dos personagens e os cinco registros de trabalho. O jogo abre pelo index.html da própria frente. O Git compartilha o histórico entre as cópias. Arquivos editados na Frente 2 são independentes dos arquivos da Principal.

- Conferir `git sparse-checkout list`, `git status` e `git diff HEAD` na Frente 2. Caminho ausente com marca S em `git ls-files -t` não representa remoção. Na integração, comparar as alterações reais, incluindo novos arquivos, com a base individual registrada em `codex-integration-baselines.json` no Git privado da Principal. Nunca espelhar a pasta parcial sobre a Principal.
- Para leitura de materiais adicionais, consultar a Principal. Para editar ou testar com arquivos específicos na Frente 2, incluir somente os caminhos necessários pelo comando `git sparse-checkout add --stdin` na Frente 2, com um padrão por linha iniciado em /, por exemplo `/validation/harness.cjs`. Não editar arquivos da Principal a partir da Frente 2. Manter os arquivos novos no conjunto parcial enquanto necessários. Não usar links graváveis para fontes compartilhadas.
- Quando mudar a versão ou a lista de recursos, revisar as dependências carregadas por index.html, CSS, caminhos dinâmicos e retratos. A lista inicial está em `codex-evidence/duas-frentes-20261214/sparse.txt` no Git privado da Principal. Incluir também fontes CSS importadas. Antes de restringir novamente a lista, conferir e preservar as alterações locais. Para recuperar o checkout completo, usar `git sparse-checkout disable` somente na Frente 2, com autorização e espaço suficiente.
- Confirmar que os testes exercitam a cópia correta. Nesta entrega, o executor privado test-final.cjs usa os scripts de validação da Principal apontando para a pasta do jogo em teste e redireciona as saídas. Não presumir que todo teste aceita essa forma de execução.

## Histórico anterior à redução

# Coordenação das três conversas · 14/12/2026

O usuário confirmou que a Principal organiza o trabalho das outras duas conversas, inclusive entregas pedidas diretamente nelas. Este protocolo prevalece sobre as distribuições e restrições de comunicação de datas anteriores neste PC. O escopo da comunicação é a coordenação do Chaos Crawl entre as três conversas existentes.

| Conversa | Pasta em `C:/Users/robson.colaco/.codex/worktrees/` | Branch | Reserva atual |
| --- | --- | --- | --- |
| Chaos Crawl — Principal | chaos-principal/dungeon-crawler | master | [Principal](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/STATUS_FRENTE.md) |
| Chaos Crawl — Frente 2 | dc50/dungeon-crawler | codex/chaos-frente-2 | [Frente 2](C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/STATUS_FRENTE.md) |
| Chaos Crawl — Frente 3 | 329d/dungeon-crawler | codex/chaos-frente-3 | [Frente 3](C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler/STATUS_FRENTE.md) |

### Como organizar o serviço

1. **Pedido na Principal.** Conferir o plano central e as três reservas. Dividir o escopo autorizado por responsável, trechos, dependências e critérios de entrega. Para cada frente acionada, enviar o ID da tarefa, a base e o escopo aprovado. Uma tarefa sem aprovação fica em análise até a decisão do usuário.
2. **Pedido direto em outra frente.** A conversa que recebeu o pedido mantém a responsabilidade. Após aprovação, registra sua reserva, avisa a Principal antes de editar e segue o escopo se livre. Em sobreposição, aguarda a coordenação dos trechos afetados. A Principal organiza a ordem e as dependências, evitando serviço duplicado.
3. **Execução.** Cada conversa escreve na própria cópia e segue o [guia de reservas e revisão](docs/referencia/COORDENACAO_DE_TRABALHOS.md). Comunicar bloqueios que afetem outra entrega, manter a reserva se o trabalho for interrompido e conferir novamente os trechos antes de gravar. Decisões de funcionamento incompatíveis voltam ao usuário.
4. **Entrega.** Frente 2 ou 3 atualiza seu status e revisão, depois envia à Principal um aviso com ID, branch, base, alterações locais ou commits, arquivos, comportamento, testes, limites e pendências. Indicar se está pronta para integrar. A Principal confere a origem, registra a situação e organiza a revisão e a integração pelo fluxo autorizado. Confirmar separadamente o que foi concluído na origem, integrado, testado e publicado. Um aviso não autoriza push.
5. **Canal.** Usar a ferramenta de mensagens entre conversas do Codex. Identificar o destino pela worktree, conferir no diretório retornado por `git rev-parse --absolute-git-dir` o campo `ownerThreadId` de `codex-thread.json` e validar nome e pasta da conversa no host local. Nunca redirecionar para outra conversa por semelhança de nome. Não criar outras conversas ou subagentes. Se o canal estiver indisponível, registrar aviso pendente no status da origem e informar ao usuário. Conferir mensagens e reservas na retomada. Não há sincronização contínua de arquivos.

### Base de comparação

As três branches avançaram até `061b5682bdc7ccabf778c04c41097d893aeca72c`, incluindo a [entrega de 13/12](docs/publicacoes/20261213/README.md). As reservas antigas abaixo estão encerradas. A Principal mantém o plano central. Os arquivos de coordenação têm alterações locais e cada frente mantém o próprio histórico. Comparar com o manifesto de cada origem em `codex-integration-baselines.json` no diretório Git privado da Principal. As cópias de segurança de 04/12 são históricas. Não reaplicar stashes antigos por cima desta base.

## Registros anteriores

> **11/12/2026 — corte para publicação:** conferidas as duasworktrees históricas destePC emmodo leitura; sem nova entrega funcional desde04/12. Prévias/variantes exclusivas preservadas como material inativo. Nenhuma sincronização reversa/edição deorigem; [auditoria epublicação](docs/publicacoes/20261211/README.md). Principalmaster é a versão ativa; caminhos/estados abaixo deoutrohost são históricos.

> **P-PUBLICACAO-SYNC-20261206 — PUBLICADO / DUAS CÓPIAS ATUALIZADAS:** Código consolidado publicado em origin/master no commit 359183c605eb00c64f9827bc3f0d7157084880ee. Três lotes de artes inativas e commit final enviados por avanço normal, com cada retorno conferido no remoto. Todas as fontes, mestras, animações, prévias, fixtures, ferramentas, testes, documentação e planejamento preservados no Git comum; semLFS, redução/exclusão de imagens ou reescrita. Frente2 recebeu a versão publicada, preservou branch/STATUS/REVISAO próprios e passou quatro verificações nesta cópia. Quatro verificações finais passaram naPrincipal; as11da integração e nove do balanceamento permanecem evidências anteriores da mesma versão funcional. Sem playtest nativo ou benchmark real. [Recibo e retomada](docs/publicacoes/20261206/README.md).

> **P-INTEGRACAO-GOBLIN-MONITOR-20261206 — CONCLUÍDA LOCALMENTE:** Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação. [Relatório](docs/integracoes/goblin-monitor-20261206/README.md).

> **06/12/2026 — Medidores de desempenho prontos na Frente 2:** F8 abre a coleta opcional, exportaçãoJSON manual e medição por fluxo. Nenhuma otimização já aplicada. RAMtotal/GPU não expostas; memóriaJS é parcial. Testes de correção/integração simulada aprovados, sembenchmark nativo (navegador interno indisponível). [Uso, evidências e integração](docs/desempenho/README.md). Sem publicação/importação na Principal.

> **06/12/2026 — Goblin personalizado concluído na Frente 2:** nove classes não-Aventureiro ativas, 63 folhas/477 poses, 23.616 desenhos com25armas, 91 origens preservadas e dez verificações adicionais aprovadas (HUD100). Pronto para importar; Principal e publicação não atualizadas por esta tarefa. [Entrega e limites](docs/arte/GOBLIN_PERSONALIDADE_20261206.md). Históricos de cota/sincronização abaixo descrevem estados anteriores.

> **P-SINCRONIZACAO-20261206 — CONCLUÍDA / CÓPIAS ALINHADAS:** Sincronização concluída em 06/12/2026: código, artes, testes e documentação compartilhada iguais nas duas cópias, mantendo branches e históricos próprios. Conjunto ativo: 100 combinações, incluindo Demônio/Vampiro/Anomalia da Principal e Robô/Boneco de Neve/Fantasma da Frente 2. Dez verificações foram executadas e passaram na própria Frente 2, incluindo 78.720 desenhos/25 armas, 100 retratos e 100 origens. Produção parcial Goblin, fontes/recibos/filas/fixtures mantidos. Human6/63 e Goblin9/63 fontes; Dragão planejado. Nenhuma classe personalizada incompleta ativada. Sem publicação, commit, geração de imagens, troca de branch ou conteúdo novo. Os STATUS/REVISAO conservam identidades próprias; esta fotografia supera avisos anteriores de integração apenas na Principal ou ausência de sincronização reversa. Relatório: docs/integracoes/sincronizacao-20261206/README.md.

> **Distribuição vigente dos sprites —05/12/2026:** Principal coordena e assume Demônio (três prévias Aventureiro); Frente2 assume Boneco de Neve (três prévias e, após escolha do usuário, dez classes completas). Registrar início/andamento/conclusão e trechos reservados no próprio STATUS. Plano e dependências: docs/arte/COORDENACAO_SPRITES_20261205.md. Base comum sincronizada preservada; as cópias poderão divergir durante a produção.

> **P-SINCRONIZACAO-20261205 — CONCLUÍDA / DUAS CÓPIAS ALINHADAS:** entregas concluídas da Frente2 integradas e conjunto devolvido para Chaos Crawl2, preservando os sprites da Principal.31verificações atuais passaram na Principal e4foram executadas na Frente2; limites e evidências no relatório comum. Base Git76fee44mais estado local sincronizado de05/12/2026, apontado por .git/codex-integration-base.json. Ambas trabalharão em sprites com reserva de raça/classes e escopo confirmado; nenhuma nova raça/classe atribuída ainda. Registro vigente: docs/integracoes/sincronizacao-20261205/README.md. Sem commit/push.

## Coordenação vigente neste PC de casa — 04/12/2026

Esta seção prevalece sobre nomes de máquinas, três frentes e bases antigas nos registros históricos abaixo. O usuário confirmou que neste PC há somente Chaos Crawl Principal e Chaos Crawl 2. A versão recebida do GitHub e sincronizada nas duas é76fee4473b5abc149f717949411ddacdc630b4d8. Os caminhos robson.colaco descrevem o PC do serviço. A referência central deste host é C:/Users/Robson/Documents/ChatGPT/Hack Slash.

| Frente | Worktree | Branch local |
| --- | --- | --- |
| Principal | C:/Users/Robson/Documents/ChatGPT/Hack Slash | codex/corrige-recarga-corte-duplo-e-inventario |
| Frente 2 / Chaos Crawl 2 | C:/Users/Robson/.codex/worktrees/65a2/Hack Slash | codex/balanceamento-pool-inimigos |

Antes de trabalhar, ler DOCUMENTACAO.md, STATUS_FRENTE.md e REVISAO_OPERACIONAL.md da própria cópia, o status da outra frente e o capítulo afetado na referência central. Cada frente mantém sua própria documentação e registra tarefa/autorização, base comum, arquivos/trechos, dependências, testes realmente executados, limitações e fechamento. Implementação e teste só contam como concluídos na cópia onde ocorreram. A Principal mantém o planejamento central e registra importações; a Frente2 indica claramente a entrega pronta para importar. Atualizar os registros durante o trabalho e após a conclusão. Nenhum conteúdo novo é atribuído por esta coordenação.

Regra de integração esclarecida pelo usuário: comparar cada cópia com a base comum efetivamente sincronizada, incluindo alterações locais. Se só a Frente2 mudou um trecho e a Principal o conserva, importar as alterações concluídas e validar diretamente. Diferença entre arquivo original e atualizado é o resultado esperado desse fluxo. Mudanças independentes compatíveis devem ser conciliadas, inclusive em trechos diferentes do mesmo arquivo. Consultar o usuário quando houver alterações sobrepostas com intenções/funcionamentos incompatíveis sem decisão vigente. Trabalho simultâneo no catálogo deve identificar trechos e responsabilidade antes da edição para facilitar a integração.

Pedidos junte/importar da Frente2 autorizam essa integração local e seus testes. Publicação continua exigindo pedido próprio. Código não é sincronizado continuamente durante o trabalho das duas frentes. A última sincronização incluiu código/artes/testes e documentação atual, preservando branches distintas. Por determinação do usuário, a cópia antiga foi substituída sem criar novo backup de arquivos ou stash. Versões anteriores continuam no histórico Git. Os metadados privados de integração guardam hashes/base, sem duplicar arquivos.

## Atribuição e fechamento racial — 02/12/2026

> **PUBLICADO NO GITHUB —04/12/2026:** versão integrada `b0c4e23` na master, com SHA remoto confirmado. [Recibo e limites](docs/entregas/PUBLICACAO_20261204.md). Avisos de publicação pendente abaixo descrevem etapas anteriores.

> **Entrega consolidada de 04/12/2026 — publicação autorizada:** a candidata da Principal reúne regras10×10,15habilidades,75itens/25armas,pool24tipos/1–50 e artes completas já integradas. Inclui o último corte concluído F2-ICONES-PAGINACAO (ícones sem nome/card e paginação centralizada) e Goblin/Aventureiro da Frente3 com retrato conciliado. [Retomada em outro PC](CONTINUAR_EM_OUTRO_PC.md), [snapshots das frentes](docs/frentes/README.md) e [status do envio](STATUS_FRENTE.md). Avisos anteriores de “não integrado/não publicado” são históricos; não descrevem novas pendências desta candidata. Evolução de Cura, arte final das cinco novas habilidades e animações dos demais trajes Goblin continuam planejadas.

> **Integração local de04/12/2026:** catálogo/correção de cantos/24retratos da Frente2 e Ferreiro/Estudioso/Monge/Acumulador humanos mais Goblin/Aventureiro da Frente3 aplicados à Principal. Quinze habilidades e regras10×10 atuais preservadas; catálogo agora usa8porpágina (duas páginas no filtro geral). Regras e localização na [matriz de estados](docs/referencia/ESTADO_DOS_SISTEMAS.md); sem sincronização reversa, commit ou push.

> **Integração local de 03/12/2026:** importadas as entregas concluídas das Frentes 2 e 3: pool de 24 tipos/1–50, catálogo/retratos/nomes e seis humanos (incluindo Curandeiro Hierofante). Preservadas regras 10×10/Poder/passivas/reforja/relógio/baús. Perfis novos base 1 e fallback legado após 50 são provisórios. Sem commit/push ou sincronização reversa. A matriz de estados da referência e o fechamento da integração prevalecem sobre fotografias anteriores de “não integrado” ou “Curandeiro apenas prévia”.

## Fotografia anterior à integração — 03/12/2026

[Estado dos sistemas e integrações](docs/referencia/ESTADO_DOS_SISTEMAS.md) centraliza funcionalidade por cópia; [DOCUMENTACAO.md](DOCUMENTACAO.md) centraliza regras/interações. Fonte de planejamento permanece PLANEJAMENTO_COMPARTILHADO.md da Principal. Consultar os três status pelos caminhos abaixo antes de depender de uma entrega.

Principal/master e Frentes2/3 estão no HEAD6ecff3d, **mas com alterações locais diferentes**. Principal executa10×10/Poder/passivas/reforja/relógio/baús corrigidos; Frentes2/3 ainda usam regras7×7 e não receberam essas alterações. Frente2 liga pool24tipos/1–50 em tarefa em andamento. Frente3 concluiu cinco novas aparências humanas e corrida lateral de duas, e entregou prévias de Curandeiro; nenhuma foi integrada. GitHub master confirmado em6ecff3d; produção hospedada não conferida.

As regras de isolamento, consulta e integração abaixo permanecem válidas. Tabelas/afirmações antigas de igualdade de código ou estado “sem trabalho pendente” são registros datados; não são a fotografia atual. Esta consolidação modifica somente documentação própria, não copia código nem envia mensagens às conversas.

O usuário indicou Frente 3 para refazer sprites e cuidar das raças, começando pela etapa visual. A Principal consolidou na fonte central PLANEJAMENTO_COMPARTILHADO.md as regras finais e orientações de implementação, sem executar as mecânicas nem alterar a origem. Ler a seção Fechamento racial e orientação de implementação antes de trabalho racial. Não usar cópias antigas das Frentes 2/3 como regras atuais: elas continuam snapshots e apontam para a fonte central.

A consulta inicial do STATUS_FRENTE.md da Frente 3 registrava prévias estáticas do Humano entregues. Durante a conferência, a origem registrou escolha A Explorador e início autorizado do atlas somente Humano/Aventureiro, em andamento; não atesta atlas completo ou passivas implementadas. Não foram enviadas mensagens/tarefas à conversa nem substituído seu status. Cada frente continua seguindo seu escopo aprovado e registrando avanços. A fórmula comum de recarga por Vontade fica para habilidades. Planejamento racial inicial e funcionamento estão fechados nesta rodada, sem declarar equilíbrio perfeito ou implementação concluída.

## Referência vigente — planejamento e acompanhamento, 02/12/2026

Ler primeiro a fonte central: C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/PLANEJAMENTO_COMPARTILHADO.md. Este cabeçalho prevalece sobre mapas/históricos abaixo. O plano local é snapshot desta data; consultar a fonte central antes de cada tarefa.

| Frente | Branch | Status vivo para consulta |
| --- | --- | --- |
| Principal | master | C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/STATUS_FRENTE.md |
| Frente 2 | codex/chaos-frente-2 | C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/STATUS_FRENTE.md |
| Frente 3 | codex/chaos-frente-3 | C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler/STATUS_FRENTE.md |

As três cópias compartilham planejamento e devem consultar os três status; cada uma atualiza apenas seu próprio registro ao trabalhar. Não há notificação ou sincronização automática. Concluído na origem, validado localmente, integrado e publicado são estados distintos. O usuário ainda distribuirá os serviços; este registro não atribui implementação.

Nesta operação apenas documentos foram atualizados. Código base em 6ecff3d nas três branches; reforja, relógio contínuo e Naturais são mudanças locais adicionais somente na Principal. Não assumir cópias jogáveis iguais. Publicação e integração de código continuam por pedido próprio.

## Histórico anterior de coordenação

# Chaos Crawl — três conversas, um projeto

Atualização vigente de 30/11/2026: o usuário determinou manter a Principal na branch `master`, nesta mesma worktree. Frentes 2 e 3 permanecem em `codex/chaos-frente-2` e `codex/chaos-frente-3`. A recuperação das integrações após a troca externa de branch está autorizada; o stash do GitHub Desktop e os backups devem permanecer preservados. Essa escolha de branch não autoriza publicação automática. O fechamento e os manifests da integração prevalecem sobre as tabelas históricas abaixo.

Organização aprovada pelo usuário e preparada em 27/11/2026. As três conversas pertencem ao projeto Hack Slash do Codex, id b3d012de-9b8e-4fc2-a832-7beac13d3c88, e compartilham o repositório Robson-C/dungeon-crawler. Cada conversa possui uma worktree e branch próprias.

| Conversa | Branch | Pasta de trabalho |
| --- | --- | --- |
| Principal | codex/chaos-principal | C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler |
| Chaos Crawl — Frente 2 | codex/chaos-frente-2 | C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler |
| Chaos Crawl — Frente 3 | codex/chaos-frente-3 | C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler |

As duas frentes novas foram derivadas da Principal e receberam seu histórico. Permanecem sem uma funcionalidade atribuída. O usuário escolherá o trabalho de cada uma nas respectivas conversas.

## Base e cópia de referência

O código inicial das três frentes é o commit local fd1954e233a004a896268d197073e0e1c71ae814, que reúne o jogo atual, os 65 itens, as 16 combinações de personagens, criação e inventário, cursores, fontes, revisão e testes locais. Os registros posteriores de inicialização acrescentam somente documentação de coordenação.

O checkout original em C:/Users/robson.colaco/Downloads/CODEX/Hack Slash/dungeon-crawler foi preservado em codex/base-tres-conversas como referência da base. Ele não é a pasta de edição de nenhuma das três conversas. Backups e os scripts históricos da etapa anterior continuam na pasta Hack Slash. O Git sem commits da pasta pai foi preservado e não deve ser escolhido como origem de worktree.

Para testar uma frente, abrir o index.html da pasta correspondente. A janela que já estava aberta no checkout original continuará mostrando aquela cópia até ser aberta a versão da worktree desejada.

## Como trabalhar

1. Antes de implementar, conferir a branch, ler AGENTS.md e REVISAO_OPERACIONAL.md e seguir a aprovação de escopo do usuário.
2. Editar somente a pasta da conversa em uso. As alterações ficam isoladas até uma integração aprovada.
3. Concluir a funcionalidade e os testes pertinentes antes de registrar uma candidata de integração.
4. Solicitar à conversa Principal a integração da frente concluída. Revisar conflitos e validar o resultado conjunto no escopo autorizado.
5. Atualizar as outras frentes para uma base mais nova somente dentro de uma sincronização aprovada e depois de preservar seus trabalhos locais.

As três conversas não publicam automaticamente no GitHub. O commit inicial e o registro de coordenação são locais. A criação das cópias não autoriza implementar funcionalidades, usar subagentes, enviar mensagens entre conversas por iniciativa própria ou controlar o PC.

## Integração e publicação pela Principal

Regra definida pelo usuário em 27/11/2026. Esta conversa é a Principal. Quando o usuário solicitar integração, a Principal verifica as Frentes 2 e 3 e importa as mudanças concluídas na sua própria worktree. Quando solicitar subir ao GitHub, o pedido inclui conferir e reunir o trabalho das três frentes antes do envio, revisar conflitos e executar os testes pertinentes do conjunto.

O usuário esclareceu depois que junte sempre significa trazer as correções das outras conversas do projeto, Frentes 2 e 3. Conferir as duas mesmo quando uma delas não tiver mudança nova. O pedido não autoriza push por si só nem aplicação de propostas ainda não aprovadas ou implementadas nas frentes.

Esse pedido dispensa nova confirmação para repetir as etapas já autorizadas de conferência, integração e publicação. Se houver trabalho incompleto, conflito de intenção ou dúvida sobre uma alteração, a Principal deve perguntar ao usuário e aguardar antes de publicar. Não publicar uma versão parcial omitindo silenciosamente mudanças de uma das frentes. Nenhum arquivo das worktrees de origem será sobrescrito como forma de integração.

## Validação da organização

O teste completo da cópia original passou em 65 itens, 16 combinações e 15.360 desenhos antes de registrar a base. Em cada uma das três worktrees passaram validation/criacao-atributos.cjs, validation/popup-dano.cjs e validation/seletores-cursor.cjs.

Conferidos os três índices Git distintos, o mesmo git-common-dir, o mesmo commit e árvore de arquivos e o estado limpo de cada cópia. Um marcador temporário exclusivo em cada worktree confirmou isolamento das gravações; os três marcadores foram removidos ao fim. O vínculo do projeto e os diretórios das três conversas foram conferidos pela ferramenta de listagem do aplicativo.

A indisponibilidade do navegador interno e as pendências conhecidas de habilidades e balanceamento continuam registradas na revisão operacional. A criação das worktrees não foi tratada como validação visual da interface.

## Identidades das conversas

- Principal — 01a2143c-1bdc-75e1-8321-ad6eee5b6837
- Chaos Crawl — Frente 2 — 01a21e09-0c5d-7eb1-8b44-cb6dd1510a96
- Chaos Crawl — Frente 3 — 01a21e09-8a0d-7441-bcee-b89522ff9be7

As entradas antigas com falha não geraram histórico persistido e não foram apagadas por alteração de banco ou transcrição. Foram substituídas por estas duas derivações operacionais.

## Integração local das funcionalidades — 27/11/2026

Por pedido explícito do usuário para puxar as duas frentes e testar tudo junto, a Principal importou a versão local das dez habilidades da Frente 2 e dos cinco inimigos animados da Frente 3. As duas branches de origem ainda estavam em 6115270 com alterações não commitadas. A importação usou snapshots desses arquivos, preservando o conteúdo local da Principal e sem gravar nas outras worktrees. Não houve merge de branches nem push.

Na Principal prevalecem os controles por mouse já aprovados, com coleta e barras sem números. Os controles alternativos por WASD/Espaço/I que existiam na Frente 2 não foram reintroduzidos. As habilidades receberam a ligação necessária ao drop e à transição de morte. Os novos inimigos receberam as interações de gelo/isca. A Frente 3 estava ociosa, com o último turno interrompido depois de testes locais aprovados e antes do fechamento; a Principal concluiu sua própria revisão e testes de integração, sem declarar conclusão na conversa de origem. A conferência visual no navegador continua pendente.

Backup e snapshots são retornados por git rev-parse --git-path codex-backups/integracao-frentes-20261127. A revisão operacional da Principal registra arquivos, ajustes de integração, evidências e limitações. Para testar o conjunto, abrir C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/index.html; abrir as outras worktrees continua mostrando as versões isoladas. Mudanças futuras nas frentes exigem uma nova importação explícita.

## Segunda importação de correções — 27/11/2026

O pedido junte as correções das outras conversas importou as etapas concluídas de regeneração e acabamento de miras da Frente 2. A Frente 3 não tinha diferenças de arquivos em relação ao snapshot anterior; os valores novos de dano estavam somente propostos e aguardando aprovação na conversa de origem, portanto não havia alteração aplicada para importar. Não foram enviados comandos de trabalho às frentes nem modificadas suas cópias.

Na Principal continuam os acabamentos de Pele de Ferro/Golpe Circular, os controles por mouse, o bloqueio de mira sem energia e de interações nativas em toda a página. Barras continuam sem números; frações da regeneração são exibidas apenas na ficha do inventário. O backup completo anterior e snapshots das duas fontes são retornados por git rev-parse --git-path codex-backups/integracao-correcoes-frentes-20261127. Esta importação é local, sem push; qualquer atualização posterior nas frentes exige outra conferência.

## Conversas atuais nesta máquina e importação — 27/11/2026

As tabelas anteriores registram o outro host e a organização histórica. Nesta máquina, o aplicativo e git worktree list identificam duas cópias atuais do repositório:

| Conversa | Id | Branch | Pasta |
| --- | --- | --- | --- |
| Chaos Crawl Principal | 01a2149b-d863-7b70-abf2-17fb0a103e66 | codex/corrige-recarga-corte-duplo-e-inventario | C:/Users/Robson/Documents/ChatGPT/Hack Slash |
| Chaos Crawl 2 | 01a21f4b-11da-74e1-8d81-5d5c7d3fed38 | codex/balanceamento-pool-inimigos | C:/Users/Robson/.codex/worktrees/65a2/Hack Slash |

O pedido puxe as modificações da outra conversa importou os escopos concluídos de Chaos Crawl 2: pool por profundidade, 8–15 inimigos, XP/níveis, regeneração percentual, bônus de origem e habilidades fixas de Dracônico/Alquimista. A conversa de origem estava ociosa e sua versão foi congelada em snapshot; nenhum arquivo ou branch da fonte foi alterado. Não foi enviada mensagem de trabalho à outra conversa.

A integração preserva as alterações da Principal: recarga e I, fogo/raio/gelo/veneno, cancelamento por mira vermelha e isca controlável com dois golpes. Passaram as vinte suítes locais de validation/README.md. Backup e snapshot ficam em git rev-parse --git-path codex-backups/integracao-chaos2-20261127. A revisão operacional registra a resolução dos trechos compartilhados, ajustes dos cenários e limitações. Trabalho integrado somente na Principal, sem commit, push ou sincronização automática da origem.

## Junte: consulta de conflitos e segunda integração de Chaos Crawl 2 — 28/11/2026

O usuário reafirmou que Junte significa importar as modificações concluídas na outra conversa. Acrescentou que qualquer conflito ou decisão de funcionamento deve ser consultado antes da resolução, mesmo sem publicação. A regra também foi registrada no AGENTS.md desta cópia. O fluxo de integração local e testes continua autorizado pelo pedido, sem outra confirmação quando não houver decisão pendente. Não inclui push ou mudanças na worktree de origem.

O aplicativo e o Git continuam identificando somente as duas conversas/cópias atuais listadas acima; as Frentes 2/3 do outro host permanecem como histórico. Chaos Crawl 2 estava ociosa, com a etapa dos acessórios concluída. Foram conferidas suas mudanças desde o snapshot da primeira importação e importadas as três etapas novas: combate inicial com intervalos de 0,7s/1,2s e perfil do esqueleto; geração de armas; geração de colares/anéis com base independente e extras por posição. Propostas de armaduras/botas não implementadas na origem continuam fora da integração.

A Principal consultou os conflitos do tooltip e do ponto de geração dos drops. O usuário confirmou status em linhas, habilidade com ícone e nome na última linha e um sorteio de habilidade separado dos vários sorteios de status do mesmo item. A integração combina esses fluxos sem descartar venda, recargas, habilidades por equipamento, mira, efeitos e isca da Principal. Custos e efeitos existentes foram preservados. Os extras/base continuam registrados e visíveis; sua aplicação ao personagem ainda pertence à etapa futura registrada na origem.

Backup anterior, snapshot da origem, base de comparação e candidata ficam em .git/codex-backups/juntar-chaos2-20261128. São 66 cópias verificadas por SHA256. A origem e a Principal continuam sobre f0b772fc09a6c46ad0da4d3352c2a5ad51de1eb7, com trabalho local. O conjunto de caminhos alterados, hashes e HEAD da origem foi reconferido após a integração e permanece igual. Não houve escrita, mensagem de trabalho, troca de branch ou commit na outra conversa. O snapshot origem deste backup é a referência para uma próxima importação.

Passaram as 25 suítes locais, incluindo 1.200 combinações que verificam o sorteio de habilidade independente dos status, 729 combinações de extras das armas, 1.728 combinações de acessórios e seus fluxos reais simulados de coleta/equipamento/tooltip. A revisão operacional registra validação, limitações e reversão. Integração concluída somente na Principal, sem commit ou push.


## Junte: HUD, minimapa e mapas orgânicos — 28/11/2026

O pedido agora junte autorizou integrar as etapas concluídas de Chaos Crawl 2. A listagem do aplicativo e git worktree list continuam mostrando somente Principal e Chaos Crawl 2 nesta máquina; a antiga Frente 3 pertence ao histórico do outro host e não possui uma terceira cópia atual para importar. A origem estava ociosa, no mesmo HEAD f0b772fc09a6c46ad0da4d3352c2a5ad51de1eb7, com alterações locais.

Entraram HUD superior com portrait e barras empilhadas, minimapa transparente com descida em buraco, gerador de máscaras orgânicas, materiais regionais, textura contínua fora do piso, transições misturadas e tochas animadas. Foram preservados os sorteios de todas as categorias, venda, habilidades por equipamento, recargas, mira, isca e os ajustes recentes da Principal no tooltip, máximos da ficha, ícones de feitiços e portal. A proposta de ampliar a mochila para 30 slots continua aguardando confirmação e não foi implementada pelo pedido de integração.

Backup da Principal, base de comparação, candidata e snapshot da origem estão em .git/codex-backups/juntar-chaos2-hud-mapas-20261128. O snapshot origem deste backup é a referência para a próxima importação, substituindo o snapshot de juntar-chaos2-20261128. HEAD, conjunto de caminhos e hashes da origem foram reconferidos e permanecem iguais. Nenhuma mensagem de trabalho, escrita, commit, troca de branch ou sincronização foi feita naquela cópia.

Passaram as 31 suítes locais, com logs em .git/codex-evidence/juntar-chaos2-hud-mapas-20261128. As três saídas rastreadas geradas pelas regressões foram guardadas nesse diretório e repostas aos bytes anteriores. A revisão de camadas identificou que HUD/minimapa e inventário compartilham z-index 2; a escolha entre manter os painéis atrás da área sobreposta ou ocultá-los enquanto o inventário estiver aberto foi consultada ao usuário e continua pendente. Não foi aplicada uma escolha por iniciativa própria. Integração local, sem commit ou push; conferência nativa no navegador permanece indisponível.


## Sincronização da Principal para Chaos Crawl 2 — 28/11/2026

O usuário pediu exportar a versão consolidada para Chaos Crawl 2 e confirmou o escopo com pode. Esta sincronização atualiza apenas os arquivos, testes e documentos; preserva HEAD, branch, histórico de revisão e trabalho concluído do destino. A cópia de destino estava ociosa e não tinha alterações posteriores ao snapshot da última importação. Não houve commit, push, publicação, merge, rebase ou envio de mensagens de trabalho à conversa.

Principal: C:/Users/Robson/Documents/ChatGPT/Hack Slash, branch codex/corrige-recarga-corte-duplo-e-inventario. Destino: C:/Users/Robson/.codex/worktrees/65a2/Hack Slash, branch codex/balanceamento-pool-inimigos. Esta worktree de destino corresponde a Chaos Crawl 2; a Principal continua centralizando integrações e publicação. As funções históricas descritas em blocos antigos deste documento não mudam essa identidade.

Chegam ao destino as correções de recarga/I, efeitos de fogo/raio/gelo/veneno, cancelamento de mira inválida, isca controlável com dois golpes, venda, habilidades por equipamento, geração das seis categorias de itens, raridade Épica com 30/50/20 para um/dois/três extras e o acabamento recente do tooltip, ficha, feitiços por ícones e portal completo. Permanecem os mapas orgânicos, materiais misturados, textura externa, HUD, minimapa e tochas animadas que já existiam no destino. Os bônus extras dos itens continuam registrados e exibidos, ainda sem aplicação aos atributos do personagem.

PENDÊNCIAS preservadas: mochila continua com 24 slots; a proposta de 30 slots e extensão para atributos aguarda confirmação. HUD/minimapa e inventário continuam com a questão de sobreposição de camadas aguardando a escolha do usuário entre painéis atrás da área sobreposta ou ocultos durante a abertura do inventário. A sincronização não autoriza implementar essas propostas nem outras funcionalidades.

Backup anterior das duas cópias e manifesto SHA256: C:/Users/Robson/Documents/ChatGPT/Hack Slash/.git/codex-backups/exportar-principal-para-chaos2-20261128. A pasta principal desse backup conserva a revisão completa da Principal antes da exportação, como referência de decisões. A revisão existente no destino foi preservada e recebeu este registro. Arquivos históricos de assets/backups e dados internos do Git não foram copiados de uma worktree para outra. A validação desta sincronização foi concluída no destino; os resultados e a base para continuidade estão registrados a seguir.


Validação concluída: 222 arquivos de código, interface, testes, regras e assets atuais coincidem byte por byte entre as cópias, sem incluir as revisões operacionais próprias e arquivos históricos de assets/backups. Referências locais do HTML, sintaxe dos cinco scripts principais e git diff --check passaram. No destino passaram seis suítes: criacao-atributos, popup-dano, equipamentos-categorias, habilidades-equipamentos, venda-itens e hud-minimapa. A bateria de 31 suítes da versão consolidada já havia passado na Principal; não foi repetida integralmente por se tratar da cópia dos mesmos arquivos. Logs no diretório C:/Users/Robson/Documents/ChatGPT/Hack Slash/.git/worktrees/Hack-Slash1/codex-evidence/sincronizacao-principal-20261128. Nenhuma saída rastreada de validação precisou ser modificada por esses seis testes. A conferência continua por DOM/eventos simulados e Canvas local, sem navegador interno disponível.

Para as próximas integrações, usar o snapshot destino-sincronizado em C:/Users/Robson/Documents/ChatGPT/Hack Slash/.git/codex-backups/exportar-principal-para-chaos2-20261128 como nova base de Chaos Crawl 2, em vez dos snapshots anteriores à exportação. principal-sincronizada conserva a referência da Principal neste momento; manifest.json registra caminhos, hashes e branches. Comparar somente o trabalho posterior, preservando diferenças de histórico das revisões. Ao retomar a conversa Chaos Crawl 2, ler este registro e a documentação atual da própria worktree antes de implementar novas alterações.

HEAD e branches das duas cópias continuam preservados. O usuário autorizou esta exportação pontual; futuras sincronizações e publicações seguem o fluxo de aprovação do projeto. Para reverter apenas a exportação, repor seletivamente destino-anterior e os documentos da Principal no backup, retirando somente os arquivos novos listados no manifesto e preservando alterações posteriores. Sem reset destrutivo, limpeza, commit ou push.


## Quinta fileira da mochila na Principal — 28/11/2026

O usuário confirmou adicionar apenas uma fileira de seis slots. A Principal agora tem 30 espaços reais, em cinco fileiras de seis, painel 20 pixels mais alto nos tamanhos calculados para PC e faixa livre abaixo da ficha para futura distribuição de atributos. Não foram implementados botões ou regras dessa distribuição. Passaram drops, venda-itens, drop-animacao, controles-mouse, popup-dano e habilidades-equipamentos, incluindo operações nos seis slots novos e bloqueio do 31º item. Backup e revisão em .git/codex-backups/mochila-30-slots-20261128; evidências em .git/codex-evidence/mochila-30-slots-20261128.

Esta etapa altera somente a Principal. Chaos Crawl 2 permanece na versão exportada anteriormente e não recebeu atualização automática. A base de comparação para integrar trabalho posterior dela continua sendo destino-sincronizado de exportar-principal-para-chaos2-20261128. Preservar a capacidade e o layout novos da Principal ao fazer a próxima integração. A decisão de camadas do HUD/minimapa continua pendente; não foi escolhida nesta tarefa. Sem commit ou push.


## Ficha ampliada para leitura — 28/11/2026

O usuário esclareceu e confirmou usar o espaço extra na própria ficha. Na Principal, inventory-desktop.css agora usa y=424, altura 428 e largura 438, com atributos em 28 unidades e cabeçalho/Feitiços em 26. A altura das linhas também aumentou. Oito feitiços e os nomes longos continuam cabendo nas medidas locais, sem mudar a mochila de 30 slots ou os equipamentos. A referência anterior a uma área livre reservada para controles futuros fica substituída por esta orientação.

Passaram criacao-atributos e habilidades-equipamentos. Backup em .git/codex-backups/ficha-legibilidade-20261128; métricas e comparação Canvas em .git/codex-evidence/ficha-legibilidade-20261128. Conferência nativa indisponível. Somente a Principal foi alterada; preservar este ajuste ao importar trabalho posterior de Chaos Crawl 2, usando a base destino-sincronizado de exportar-principal-para-chaos2-20261128. A decisão de camadas continua pendente. Sem commit, push ou sincronização automática.


## Corredores e tolerância de clique na Principal — 28/11/2026

O usuário aprovou corredores com mínimo de dois blocos e correção de cliques em parede/tocha/borda para destino alcançável próximo. game.js passa a desenhar largura exata de dois a cinco blocos, inclusive nas curvas. A correção procura piso livre até 32 unidades do clique e aceita percurso de até 1,75 vez a distância direta mais 32 unidades, com busca compartilhada entre candidatos. Cliques já válidos, ataque/coleta, mira, colisão, inventário e isca mantêm seus fluxos.

Passaram oito suítes, incluindo navegacao-tolerante e os 2.100 mapas com conectividade de áreas de 2x2 células; três regressões foram repetidas após a otimização da busca. Backup em .git/codex-backups/caminhos-corredores-20261128; logs e comparação Canvas em .git/codex-evidence/caminhos-corredores-20261128. Conferência nativa no navegador indisponível. Somente a Principal foi alterada, sem commit/push. A próxima integração deve preservar este ajuste, a mochila de 30 slots e a ficha ampliada; a base para comparar Chaos Crawl 2 continua destino-sincronizado de exportar-principal-para-chaos2-20261128. Não houve exportação automática desta etapa.


## Reação ao agressor com jogador parado — 28/11/2026

O usuário confirmou implementar na Principal a seleção automática do agressor após golpe conectado, somente sem ordem ativa, movimento, mira ou diálogos. reactToEnemyHit em game.js usa a ordem de ataque básico existente, sem reset de recarga, dano imediato ou habilidades. Caminho/coleta/outro alvo e mira são preservados; não há reação guardada para depois. Clique/Esc continuam substituindo/cancelando.

Passaram nove suítes, incluindo a nova reacao-jogador e regressões de combate, controles, inteiros/Golpe Duplo, regeneração, isca, mira, inimigos e integração. Backup em .git/codex-backups/reacao-jogador-parado-20261128; evidências em .git/codex-evidence/reacao-jogador-parado-20261128. Somente a Principal foi alterada, sem commit/push ou exportação automática. Preservar este ajuste na próxima integração a partir da base destino-sincronizado de exportar-principal-para-chaos2-20261128. A pendência de camadas continua sem decisão, fora desta tarefa.


## Memória de busca dos inimigos na Principal — 28/11/2026

O usuário confirmou memorizar a última posição realmente vista do jogador. Em game.js, inimigos buscam esse ponto após perder a visão, sem rastrear a posição oculta. Mantêm o alcance de busca de 96 e, ao chegar, param se não enxergarem o jogador na área de agressividade de 46. Reencontro retoma perseguição; ponto fora do alcance ou sem rota encerra a busca. A navegação contorna paredes com o raio do inimigo e cache privado por entidade. Velocidade, dano, tempo de ataque, Isca Ilusória e reação do jogador foram preservados.

Passaram dez suítes, incluindo busca-inimigos e regressões de inimigos, combate, clique, isca, reação, integração, habilidades, recursos e mira. Backup em .git/codex-backups/busca-ultima-posicao-20261128; logs em .git/codex-evidence/busca-ultima-posicao-20261128. Somente a Principal foi alterada, sem commit/push ou sincronização automática da outra conversa. Para próxima integração, preservar este comportamento e as etapas anteriores usando destino-sincronizado de exportar-principal-para-chaos2-20261128 como base. Conferência nativa continua indisponível; decisão de camadas não foi alterada.


## Gosma resistente, com dano menor — 28/11/2026

O usuário confirmou na Principal a gosma com Vida 50, Armadura 2 e Força 14, mantendo o esqueleto em 25/5/18. Apenas enemyBaseStats em game.js mudou na produção. Humano/Aventureiro com a espada inicial derrota a gosma em 4–5 golpes, contra 3–4 do esqueleto; contra Armadura 10, recebe 4 de dano da gosma e 8 do esqueleto. Frequência, IA, velocidade, alcances, cadência, XP e drops não foram alterados.

Passaram gosma-balanceamento, inimigos, integracao-frentes e drops. Backup em .git/codex-backups/balanceamento-gosma-20261128; evidências em .git/codex-evidence/balanceamento-gosma-20261128. Somente a Principal foi alterada, sem commit/push ou exportação automática. Preservar este perfil e as etapas anteriores ao importar Chaos Crawl 2 a partir da base destino-sincronizado de exportar-principal-para-chaos2-20261128.


## Três perfis restantes de inimigos — 28/11/2026

O usuário confirmou na Principal Rato com Vida 18/Armadura 1/Força 15, Carapaça 35/6/16 e Armadura possuída 45/7/20. Somente os três registros foram acrescentados a enemyBaseStats. Esqueleto e gosma, velocidades, IA, habilidades, frequência, tempos, XP e drops foram preservados. Humano/Aventureiro com espada inicial precisa de 2, 4–5 e 5–8 golpes; recebe 5, 6 e 10 de dano por acerto contra Armadura 10.

Passaram perfis-inimigos, gosma-balanceamento, inimigos, integracao-frentes e drops. Backup em .git/codex-backups/perfis-restantes-20261128; evidências em .git/codex-evidence/perfis-restantes-20261128. Apenas a Principal foi alterada, sem commit/push ou exportação automática. Na próxima integração, preservar estes perfis e o trabalho anterior ao comparar Chaos Crawl 2 com destino-sincronizado de exportar-principal-para-chaos2-20261128.


## Subida de nível com pausa e pontos livres — 28/11/2026

O usuário confirmou botões +, dois pontos livres por nível e repetição do mesmo atributo. Na Principal, levelUpPending agora conta pontos, não níveis, e levelUpSelection foi removido. Cada ponto é aplicado imediatamente. Vigor/Vontade mantêm +5 ao recurso atual/máximo por ponto, portanto repetir concede +10. Níveis acumulados somam o saldo na mesma tela, que fecha somente ao zerar. Os ids dos quatro botões foram preservados, com valores e contador novos.

A simulação inteira pausa com o diálogo aberto: gameTime fica congelado e previous é reiniciado para não acumular espera real. O acerto/pulso atual é concluído, e as próximas etapas/eventos aguardam; inventário continua em tempo real. game.js, abilities.js, index.html, style.css, testes e documentação foram ajustados. Preservar a nova semântica do contador e a separação entre atualização e pintura ao integrar.

Passaram as 37 suítes. Backup em .git/codex-backups/nivel-pontos-pausa-20261128; evidências em .git/codex-evidence/nivel-pontos-pausa-20261128. Saídas rastreadas dos testes foram preservadas separadamente e repostas. Conferência nativa no navegador permanece indisponível. Somente a Principal foi alterada, sem commit/push ou exportação automática. A base para comparar Chaos Crawl 2 continua destino-sincronizado de exportar-principal-para-chaos2-20261128; preservar esta pausa, pontos livres e todo o trabalho posterior à exportação.

## Bônus dos equipamentos aplicados — 28/11/2026

O usuário confirmou aplicar os bônus dos equipamentos antes do balanceamento geral. Em game.js, refreshEquipmentBonuses remove somente a agregação anterior e soma base/extras dos seis slots. Armadura, Força, Vigor, Vontade, Intelecto, resistências, Vida/Energia máximas e dano elemental ficam efetivos enquanto equipados. A troca mantém Vida/Energia atuais, limita somente quando o novo máximo é menor e não concede cura ou recarga ao aumentar o máximo. O bônus temporário da Pele de Ferro permanece preservado durante a troca.

O ataque básico agora combina dano físico da arma com as faixas elementais dos extras, mitigando cada elemento pela resistência correspondente do alvo. As habilidades mantêm suas fórmulas, custos e recargas; habilidades concedidas por equipamentos continuam sendo sincronizadas separadamente. O inventário chama a recomposição ao equipar, trocar, desequipar, vender e reiniciar.

Entrou validation/bonus-equipamentos.cjs, cobrindo os seis slots, repetição sem duplicação, máximos sem cura, remoção, resistência, faixas elementais e dano real no ataque básico. Passaram a suíte nova e as regressões de criação, habilidades, equipamentos, acessórios, armas, regeneração, níveis, pausa, venda, Pele de Ferro e combate. Sem novos assets ou dependências, sem commit/push/exportação. Backup seletivo em .git/codex-backups/aplicacao-bonus-equipamentos-20261128. A validação é local por DOM/eventos/Canvas; conferência nativa do navegador continua indisponível.

## Escala fechada dos status dos itens — 28/11/2026

O usuário aprovou fechar os valores dos itens antes de balancear inimigos. Em items.js, o nível usa `1 + floor((level - 1) / 5)`. Armas geradas recebem dano físico de escala até `escala × 3 + 2`: níveis 1–5 ficam em 1–5, 6–10 em 2–8 e 26–30 em 6–20. Armadura obrigatória e atributos usam a escala; resistências e Vida/Energia máximas usam cinco vezes a escala; dano elemental usa escala–escala. A raridade continua alterando apenas a quantidade de extras, sem multiplicador, e os pesos/categorias/habilidades permanecem iguais.

A geração aplica essa escala à base e a cada extra de armas, elmos, armaduras, botas, colares e anéis. O nível continua sendo sorteado pela faixa do andar. O valor físico da espada inicial e os modelos de catálogo não foram alterados. Atualizados ITENS_E_DROPS.md, validation/README.md, armas-aleatorias.cjs, acessorios-aleatorios.cjs e drops.cjs; entrou validation/escala-itens.cjs para os seis tipos de item e níveis 1–30.

Passaram 39 suítes locais, incluindo a escala nova, sorteios, aplicação de bônus, combate, habilidades, inventário, mapas, inimigos, regeneração, níveis e venda. Saídas rastreadas geradas pelos testes foram repostas aos bytes anteriores. Sintaxe e git diff --check passaram. Sem assets, dependências, commit, push, integração ou alteração de inimigos; pontuação, Pérolas e fechamento da partida permanecem fora. Backup seletivo em .git/codex-backups/escala-status-itens-20261128. A validação continua local por DOM/eventos/Canvas, sem conferência nativa do navegador.

## Resistências elementais dos inimigos — 28/11/2026

O usuário aprovou fechar os status dos inimigos depois da escala dos itens. Em game.js, os cinco perfis preservam Vida, Armadura, Força, velocidade, cadência e pool, e recebem resistências percentuais: Esqueleto 0/25/50/0, Gosma 25/0/75/0, Rato 0/0/25/0, Carapaça 0/25/0/25 e Armadura possuída 25/25/0/50, na ordem fogo/gelo/veneno/elétrica. enemySpawn recebe zeros como padrão para fixtures e alvos sem perfil. As resistências entram no dano elemental das habilidades e dos equipamentos; o dano físico não muda.

Atualizados game.js, docs/inimigos/DIRECAO.md, ATRIBUTOS_E_TEMPO.md, HABILIDADES_TESTE.md, validation/README.md e as suítes de perfis/inimigos. Entrou validation/status-elementais-inimigos.cjs, cobrindo os cinco perfis e a mitigação de dano elemental. Passaram 40 suítes, incluindo as novas validações de status, escala, bônus de equipamento, combate, habilidades, mapas, inventário e venda. Saídas rastreadas geradas foram repostas aos bytes anteriores; sintaxe e git diff --check passaram. Backup seletivo em .git/codex-backups/status-elementais-inimigos-20261128. Sem novos inimigos, escalonamento por andar, assets, dependências, commit ou push; pontuação, Pérolas e fechamento continuam fora. A validação nativa do navegador permanece indisponível.


## Integração completa e sincronização das duas conversas — 28/11/2026

O usuário pediu junte e exigiu consulta sobre todas as divergências, sem presumir que uma conversa é sempre a referência de front ou backend. Foram comparados os snapshots da exportação anterior, arquivos atuais e histórico da conversa Chaos Crawl 2. As três decisões foram apresentadas e o usuário confirmou siga as recomendações, acrescentando autorização explícita para atualizar os arquivos e a conversa Chaos Crawl 2 ao final.

Decisões finais: (1) preservar pausa total, dois pontos livres e quatro botões +, permitindo repetir atributo, com acabamento novo; (2) preservar 30 slots em cinco fileiras, painel de 900 unidades e ficha ampliada, somando as camadas corrigidas acima de HUD/minimapa; (3) importar arte da morte e contadores de andar máximo/inimigos, deixando pontuação adiada e retirando a afirmação de desbloqueios permanentes ainda inexistentes. Não foi importada a fórmula de pontuação da outra frente. Não há novo conflito de fluxo pendente nesta integração. A antiga pendência de camadas foi resolvida.

Chegaram da Chaos Crawl 2: HUD aprovado e retratos com recortes fixos, correção do início sem leitura de pixels, botão de mochila e barra fina de XP, painel de habilidades com dano base atualizado, poça de veneno abaixo dos atores, recorte da recuperação do esqueleto e gerador correspondente, repouso das combinações/famílias, barra contínua dos inimigos e dano flutuante, halos circulares de drops com pequena flutuação, telas de nível/morte, detalhes do cenário e composição contínua do piso com ferramenta offline de verificação. Os três assets de HUD/mochila e sua procedência foram preservados. Não foram geradas novas artes.

Permanecem da Principal: aplicação de bases/extras dos seis equipamentos, escala por nível 1 + floor((nível - 1)/5), Armadura/atributos na escala, resistências e máximos em cinco vezes a escala, arma de escala até 3×escala+2, dano elemental escala–escala; raridade somente na quantidade de extras e habilidade independente de 20%. Trocar equipamento não cura/recarrega e retirar máximos limita recursos atuais, preservando níveis e Pele de Ferro. Espada inicial e catálogo mantêm seus modelos anteriores. Permanecem também os corredores de 2–5 blocos, clique tolerante com desvio limitado, reação ao agressor somente parado e sem mira/ordem, busca da última posição vista e cinco perfis físicos/elementais já definidos, sem escalonamento automático por andar. XP continua 10 por inimigo e 100 por nível, com dois pontos livres e pausa completa. Cálculos internos fracionários e números visíveis arredondados para baixo foram preservados.

A integração funcional está em game.js, abilities.js, gameplay-art.js, enemy-art-data.js, index.html, style.css, abilities.css, inventory-desktop.css, ferramentas, assets e validações. items.js e inventory.js permaneceram idênticos à versão anterior da Principal; cálculos de dano, regeneração, agregação de bônus, geração, navegação, reação, distribuição de pontos e atualização da simulação foram comparados com o backup. O dano flutuante mostra a Vida efetivamente removida, inclusive em excesso de dano; o ataque básico exibe seu total físico/elemental e gelo mantém o feedback próprio.

Passaram 52 comandos de validação locais: todas as suítes do README e o verificador offline de emendas. A nova integracao-ui-sistemas.cjs cruza equipamentos gerados, tooltip de atributos efetivos, venda, pontos repetidos, pausa do feedback, dano elemental/resistência, excesso de dano e contadores únicos. As expectativas antigas dos três blocos de Vida foram adaptadas à barra de 17 unidades; drop-animacao passou a exigir posição de coleta fixa e pequena flutuação visual aprovada, em vez de altura visual zero. A primeira execução e a repetição desse teste estão registradas separadamente. Passaram sintaxe de 60 scripts, ids/referências locais do HTML e git diff --check. Saídas rastreadas dos testes foram guardadas em artefatos-gerados e repostas aos bytes anteriores.

Foram inspecionadas as pranchas do HUD e o cenário realmente renderizado no início da partida; a validação de layout/diálogos usa DOM/CSS simulado e medidas locais. O navegador interno permanece indisponível, sem navegador externo, controle do PC ou subagentes. A aparência e interação nativas continuam pendentes; os testes locais não equivalem a screenshot de navegador.

Backup verificado e decisões: C:/Users/Robson/Documents/ChatGPT/Hack Slash/.git/codex-backups/integracao-chaos2-completa-20261128. principal-anterior e chaos2-origem preservam as versões auditadas, base-principal/base-chaos2 preservam a referência anterior, destino-antes-sincronizacao guarda os arquivos que serão atualizados no destino. Evidências e resultados em .git/codex-evidence/integracao-chaos2-completa-20261128 da Principal. A nova base para a PRÓXIMA integração será principal-final/chaos2-final deste backup, com hashes em sincronizacao-final.json; substituir a base antiga de exportar-principal-para-chaos2-20261128 nas comparações futuras.

A sincronização alcança somente C:/Users/Robson/Documents/ChatGPT/Hack Slash (codex/corrige-recarga-corte-duplo-e-inventario) e C:/Users/Robson/.codex/worktrees/65a2/Hack Slash (codex/balanceamento-pool-inimigos). O código, assets e documentação de regras devem coincidir; os históricos de REVISAO_OPERACIONAL.md de cada conversa ficam preservados e recebem este registro comum. HEAD/branches permanecem em f0b772fc09a6c46ad0da4d3352c2a5ad51de1eb7, sem commit, push, reset, merge ou publicação. O pedido autorizou esta sincronização e a mensagem de atualização à Chaos Crawl 2, sem autorizar conteúdo novo ou futuras sincronizações automáticas. Para reverter, repor seletivamente os arquivos dos snapshots anteriores e retirar apenas arquivos introduzidos nesta integração, preservando alterações posteriores.


Sincronização concluída: 247 arquivos atuais de código, assets, regras, ferramentas e testes coincidem byte por byte entre as duas cópias; 38 arquivos foram atualizados no destino. REVISAO_OPERACIONAL.md conserva o histórico próprio em cada worktree. No destino passaram oito verificações: integracao-ui-sistemas, pausa-nivel, navegacao-tolerante, status-elementais-inimigos, escala-itens, hud-retrato-camadas, inicio-sem-leitura-pixels e telas-progresso. A bateria de 52 comandos passou na Principal; referências/ids locais, sintaxe e git diff --check foram conferidos. HEAD e branches foram preservados. A nova base final está em principal-final/chaos2-final com manifesto sincronizacao-final.json neste backup; nenhum arquivo da versão atual deve ser substituído pela antiga base exportar-principal-para-chaos2-20261128. Os históricos anteriores servem somente como registro, e as decisões desta seção prevalecem para continuidade. A conversa Chaos Crawl 2 será avisada para ler este registro e aguardar a próxima funcionalidade do usuário. Sem commit ou push.


## Vida e ataque ×1,5 na Principal — 29/11/2026

Escopo aprovado pelo usuário com pode: multiplicar Vida e Força das cinco famílias por 1,5 antes da Armadura do jogador. Novos valores Vida/Força: Esqueleto 37,5/27; Gosma 75/21; Rato 27/22,5; Carapaça 52,5/24; Armadura possuída 67,5/30. A geração aplica os mesmos máximos; frações internas permanecem. Armadura, resistências, IA, cadência, pool, habilidades, itens e interface foram preservados. A produção difere do backup somente nos dez números de enemyBaseStats em game.js.

Atualizados quatro testes de perfis/combate e as regras atuais em docs/inimigos/DIRECAO.md, ATRIBUTOS_E_TEMPO.md e validation/README.md. Passaram nove suítes, incluindo 21 duelos, cem seeds, dano fracionário, barras, resistências, bônus, drops e integração da interface. Sintaxe e diff conferidos; saídas rastreadas restauradas. Nos nove duelos de Rato/Carapaça/Armadura, apenas a fixture do jogador tem Vida 1000 para permitir medir todos os acertos. O navegador interno permanece indisponível; a validação é local por DOM/Canvas.

Backup: .git/codex-backups/vida-ataque-inimigos-15x-20261129. Evidências: .git/codex-evidence/vida-ataque-inimigos-15x-20261129. Reversão seletiva pelo backup, preservando trabalho posterior. Sem commit, push ou sincronização automática da outra conversa. Esta etapa altera somente a Principal. Para futura integração, comparar com principal-final/chaos2-final de integracao-chaos2-completa-20261128 e preservar o multiplicador aprovado.


## Inventário com ações contínuas — 29/11/2026

O usuário aprovou com aplique manter o personagem ativo com inventário aberto. Em game.js foram retirados apenas três bloqueios: a limpeza de ordem/golpe ao alternar inventário e as verificações de inventário aberto em updatePlayerOrder e reactToEnemyHit. Caminho, coleta, ataques repetidos, golpe iniciado e reação ao agressor continuam. I/botão/Esc/clique fora preservam a ação existente; o clique que fecha não cria outra ordem. A mira não confirmada/seletor continuam sendo cancelados ao abrir, os cliques do painel continuam isolados e a tela de nível continua pausando o mundo inteiro. Perfis de inimigos com Vida/Força ×1,5 e todo o balanceamento/layout permanecem preservados.

Entrou validation/inventario-acoes-continuas.cjs e foram ajustadas as expectativas de controles-mouse.cjs e reacao-jogador.cjs. Atualizados HABILIDADES_TESTE.md e validation/README.md. Passaram nove suítes: teste novo, controles, reação, pausa de nível, recargas, venda, integração da interface, integração das frentes e isca. Sintaxe, diff e comparação exata da produção com o backup conferidos; saídas rastreadas restauradas. A validação usa DOM/eventos e loop/Canvas locais, sem interação nativa do navegador; o navegador interno permanece indisponível.

Backup seletivo: .git/codex-backups/inventario-acoes-continuas-20261129. Evidências: .git/codex-evidence/inventario-acoes-continuas-20261129. Reversão pelos arquivos do backup e retirada somente do teste novo, preservando trabalho posterior. Sem commit, push, alteração de outra worktree ou sincronização automática. A alteração permanece na Principal; para próxima integração, usar principal-final/chaos2-final de integracao-chaos2-completa-20261128 como base e preservar esta correção e o aumento anterior dos inimigos.


## Regras de combate K=10, parcelas e PC — 29/11/2026

Escopo confirmado pelo usuário: aplicar fórmula e mudanças combinadas. A Principal agora centraliza em abilities.js combatRules (PC 500ms, K 10 e mínimo 1), physicalDamageAfterArmor, elementalDamageAfterResistance e damageColors. game.js mantém dano básico Força + arma, mas usa mitigação máximo(1, bruto × 10 / (10 + Armadura)); inimigos e habilidades físicas usam a mesma curva. Elementos presentes têm mínimo 1 após resistência percentual. Fontes do mesmo elemento da arma/acessórios são agregadas; físico e cada elemento aparecem separadamente, em linhas distintas: amarelo fosco, fogo vermelho, raio dourado, veneno verde e gelo azul. Recebido pelo jogador continua vermelho; Orbes continuam magia púrpura sem elemento.

Golpe Duplo = 100% Força por corte; Circular = 150%. Frasco = 30% Intelecto por PC, 8 PC/4s, primeiro após 1 PC da queda e último no oitavo. O piso de 1 também vale nos pulsos. Regeneração compartilha PC sem mudar taxas, vinte PC por período. Não limitar movimento/IA/animação a PC. UC permanece sem reinterpretação. Custos, recargas, alcance, efeitos visuais, sete outras habilidades, itens, bônus e atributos/pool/IA dos inimigos foram preservados; inclusive o multiplicador anterior de Vida/Força ×1,5. A pausa de nível e inventário contínuo seguem funcionando. Não migrar Pele de Ferro para Vigor sem nova decisão do usuário.

Teste novo regras-combate.cjs e vinte regressões atualizadas. Passaram 54 comandos do README, sintaxe de 63 scripts, diff e comparações dos trechos preservados. Logs, resultados e componentes-canvas.png em .git/codex-evidence/combate-armadura-elementos-pc-20261129. Backup SHA256 em .git/codex-backups/combate-armadura-elementos-pc-20261129; restaurar seletivamente e retirar só o teste novo para reversão, preservando etapas posteriores. Saídas rastreadas dos testes foram repostas aos bytes anteriores. Conferência visual local por Canvas, sem interação nativa de navegador; o navegador interno continua indisponível.

As regras atuais estão em ATRIBUTOS_E_TEMPO.md, HABILIDADES_TESTE.md, ITENS_E_DROPS.md, docs/inimigos/DIRECAO.md e validation/README.md. Sem commit, push, sincronização automática, subagentes ou alteração das outras worktrees. Para próxima integração, usar principal-final/chaos2-final de integracao-chaos2-completa-20261128 como base e preservar as decisões desta seção.


## Atributos e recursos compartilhados; crescimento dos monstros — 29/11/2026

O usuário confirmou a progressão e revisou recursos para 10 por Vigor/Vontade em herói e inimigos, com regeneração dos monstros. Exigiu atributos inteiros e aprovou bases menores: Esqueleto 40 de Vida, Gosma 70, Rato 30, Carapaça 50 e Armadura possuída 70; Energia 20/10/10/10/20. Os duelos mantiveram Gosma 70/Carapaça 50, sem subir para 80/60.

Em game.js, resourceMaximums/withFullResources e resourcesPerAttribute=10 derivam máximos de atributos. Origens continuam com os mesmos pontos; Aventureiro permanece +1 Vigor. Humano/Aventureiro tem Vida 100/Energia 90; cada ponto de nível concede +10 ao recurso atual/máximo. Vigor/Vontade equipados também dão +10 ao máximo por ponto, com bônus diretos separados; troca não cura/recarrega e remoção/venda limita só o excedente. Mantidos fórmulas de dano, mínimo de 1, cores e PC do veneno.

Bases Força/Vigor/Vontade/Intelecto/Armadura em enemyBaseAttributes: Esqueleto 27/4/2/2/5; Gosma 21/7/1/2/2; Rato 23/3/1/1/1; Carapaça 24/5/1/1/6; Armadura 30/7/2/3/7. enemyStatsAtLevel aplica andar - 1 aos cinco atributos e deriva recursos. enemyBaseStats é projeção de nível 1, sem Vida independente. A função aceita modificadores de futuras evoluções; nenhuma variante foi criada. Resistências, pool, posições, contagens, IA e cadência foram preservados. Monstros vivos regeneram ambos os recursos pela mesma função/taxa do herói em PC; mortos não voltam, pausa de nível congela tudo, inventário continua ativo. Sem barra de Energia inimiga ou habilidade nova.

Passaram 55 comandos, sintaxe de 64 scripts e diff. O novo progressao-inimigos.cjs confere níveis até 500, inteiros, recursos, 2.271 spawns, herança de atributos, origens/equipamentos/níveis, regeneração dos dois lados e nove duelos. Esqueleto inicial manteve 4–5 golpes; Gosma 6–7 e Carapaça 5–7 com regeneração real. Comparados 36 mapas com o backup: geometria, spawn, escada, famílias e posições idênticos. abilities.js, items.js e inventory.js permanecem intactos nesta etapa. Saídas rastreadas restauradas. Evidências em .git/codex-evidence/atributos-progressao-regeneracao-20261129; backup SHA256 em .git/codex-backups/atributos-progressao-regeneracao-20261129. Reversão seletiva pelo backup e retirada só do teste novo, preservando etapas posteriores.

Ponto de balanceamento registrado, sem alterar a regra aprovada: regeneração cresce quadraticamente com Vigor/Vontade. No andar 50, Esqueleto regenera 56,18 Vida/s; referência sem outros equipamentos/habilidades, todos os pontos em Força e arma do próprio nível tem 29,24 DPS físico. Conferir equipamento completo e partidas humanas antes de afirmar equilíbrio de longo prazo. Não acrescentar teto silencioso. projecao-andares-altos.json guarda as hipóteses. Navegador interno indisponível; testes são locais por DOM/Canvas.

Sem integração automática, alteração das outras worktrees, commit ou push. Para próxima integração, usar principal-final/chaos2-final de integracao-chaos2-completa-20261128 como base e preservar estas decisões. Regras atuais e testes estão nos documentos da Principal.


## Catálogo do menu — 29/11/2026

O usuário esclareceu que Pérolas são pontuação e que a venda já concede pontos na outra conversa, onde pontuação e títulos estão em implementação. Todo conteúdo atual deve começar liberado; novas opções e formas de desbloqueio ficam para o futuro. Foram aprovadas três amostras e, depois, o escopo de implementação foi confirmado com pode: itens em grade, inimigos no livro e habilidades em galeria, reproduzindo suas composições, com botão Catálogo abaixo de Instruções.

Implementação somente na Principal: index.html inclui o botão, a seção e os arquivos novos catalog.js/catalog.css; o componente oferece abas/filtros/seleção/paginação, consulta de nível dos inimigos, retorno/Esc e foco/teclado. Os dados vêm de itemCatalog/regras de loot, abilityCatalog/combatRules e enemyStatsAtLevel, sem sorteio ou concessão de itens. São 65 itens, cinco famílias e dez habilidades. A mochila, os equipamentos e o estado da partida devem permanecer intactos durante a consulta. O catálogo de teste antigo permanece separado.

Fundos limpos preparados com image_gen a partir das amostras aprovadas e salvos em assets/catalog; peças recortadas por tools/prepare-catalog-art.cjs. As referências estão em docs/catalogo-amostras. Textos, números e controles são HTML; não é a imagem completa da amostra usada como página. As primeiras 18 miniaturas de equipamentos e seis ilustrações de habilidades aproveitam os recortes aprovados; os demais modelos usam suas artes existentes. Detalhes, regras, fontes, preparação e reversão em docs/CATALOGO.md.

Backup anterior verificado por SHA256 de 17 arquivos em .git/codex-backups/catalogo-menu-20261129. Comparação em preservacao.json confirmou game.js, items.js, inventory.js, abilities.js/abilities.css, enemy-art-data.js, gameplay-art.js, inventory-desktop.css e style.css idênticos ao backup; index.html só recebeu as inserções do catálogo e não há IDs duplicados. Combate, balanceamento, geração e o trabalho da outra conversa ficaram preservados.

O navegador interno foi tentado: o painel retornou queued e o serviço de navegação respondeu Local browser access is unavailable for this chat. Não foi usado navegador externo nem controle de aplicativos. A nova validação catalogo-menu.cjs usa DOM/eventos simulados e composições Canvas das artes/valores; essas imagens não são screenshots nem comprovam CSS/interação nativos. A conferência nativa continua pendente. A bateria de regressão está em execução; o resultado final será registrado abaixo.

Sem commit, push, publicação ou alteração de outra worktree. Na próxima integração explícita, preservar este componente e os assets novos, usando principal-final/chaos2-final de integracao-chaos2-completa-20261128 como base anterior de comparação. Este trabalho não redefine essa base nem sincroniza automaticamente a Chaos Crawl 2. Para reverter, repor seletivamente os arquivos anteriores e retirar somente os novos desta etapa, preservando alterações posteriores.


Catálogo concluído nesta cópia. Passaram os 56 comandos do README, incluindo a suíte nova. Após o acabamento dos recortes/bordas, catalogo-menu.cjs foi repetido e passou novamente, agora também com item real na mochila para conferir ausência de concessão/remoção e com os equipamentos na comparação de estado. Conferidas sintaxe dos três scripts novos/alterados desta etapa, referências locais, IDs únicos e git diff --check. As três saídas rastreadas dos testes foram repostas aos bytes anteriores e verificadas por SHA256; branch e HEAD permaneceram iguais. Logs e manifestos em .git/codex-evidence/catalogo-menu-20261129 (results.json, preservacao.json, verification.json e composições). A primeira tentativa da suíte nova manteve o bloqueio de RNG também ao iniciar outra partida; o guard da fixture foi limitado à consulta, sem mudar a produção. As imagens finais foram revistas por composição Canvas; a limitação do navegador interno e da conferência CSS nativa permanece. Sem dependências novas, commit, push, publicação, integração ou alteração de outra worktree.


## Correção da placa Catálogo — 29/11/2026

O usuário rejeitou o botão do menu por parecer um recorte, com textura de preenchimento esticada e emenda visível. O trabalho foi retomado a pedido explícito para verificar onde havia parado e continuar. Mantido o escopo da correção do botão já implementado: somente sua arte, CSS correspondente, preparação offline e documentação. Não houve mudança na página interna, comportamento, combate, pontuação ou outras conversas.

A nova placa completa, incluindo a inscrição, foi gerada com image_gen a partir do menu aprovado: pedra contínua, bordas naturais e fundo transparente. Fonte/prompt preservados em docs/catalogo-amostras/botao-catalogo-pedra.png e .json. O asset usado é assets/catalog/menu-plaque.png, 455 × 85. catalog.css mantém posição/dimensões, usa a inscrição da imagem e preserva o texto HTML acessível. Removido o recorte poligonal que cortava a borda. tools/prepare-catalog-art.cjs usa a nova fonte, incluindo a opção --menu-only, sem reintroduzir o centro esticado.

Passaram node --check de catalog.js e tools/prepare-catalog-art.cjs e a suíte validation/catalogo-menu.cjs (65 itens, dez habilidades, cinco famílias, filtros/páginas, consulta de níveis, teclado, retorno e estado preservado). Comparações SHA256 confirmam HTML/JS e todas as demais artes do catálogo intactos; estilos internos depois de main:has também idênticos. Dimensões/transparência dos quatro cantos e git diff --check passaram. Não foi repetida a bateria completa de 56 comandos porque esta correção só alcança a placa do menu. Evidências em .git/codex-evidence/botao-catalogo-pedra-20261129, com verificação JSON, log da suíte e composição Canvas do menu.

Inspecionada a composição local dos três botões, incluindo a placa corrigida no lugar. A imagem não é screenshot; o navegador interno já havia informado indisponibilidade nesta conversa, e não houve alternativa externa ou controle do PC. Backup de seis arquivos com SHA256 em .git/codex-backups/botao-catalogo-pedra-20261129. Reversão seletiva por esse backup, retirando somente as fontes novas se necessário e preservando mudanças posteriores. Sem commit, push, integração, publicação ou alterações em outra worktree. Preservar esta correção na próxima integração explícita.


## Menu: relevo, espaçamento e cursor desativado — 29/11/2026

Escopo apresentado e confirmado com pode: manter cursor do jogo nos botões desativados do catálogo sem liberar cliques; dar relevo/contraste a Instruções mantendo destaque dourado de Jogar; igualar os vãos visuais entre os três botões. Conferidos branch, raiz, estado local e revisão. Backup de seis arquivos com SHA256 em .git/codex-backups/menu-relevo-espacamento-cursor-20261129; nove arquivos adicionais registrados como protegidos.

Em catalog.css, as duas regras de cursor default dos controles desativados passam a var(--cursor-point). Catálogo sobe de top 66.98312% (y635) para 65.92827% (y625), mantendo dimensões. Os dois vãos equivalem a 2.8481% da altura, 27 pixels da arte. Nenhum listener, condição disabled ou fluxo foi alterado.

Instruções recebeu refinamento de relevo/contraste com image_gen integrado, usando menu e placa Catálogo como referência. Aplicada apenas a silhueta da placa original, em x599/y514, 454×84, no asset assets/chaos-crawl-menu.png. Fontes novas em docs/catalogo-amostras/instrucoes-relevo.png, seu .json com prompt completo e menu-base-antes-relevo.png. O preparador offline tem --menu-help-only e usa a base imutável para resultado idempotente. Não foi aplicado o cenário regenerado completo. Comparação de pixels: 35.298 alterados dentro da placa e zero fora; Jogar, título e cenário preservados.

Passaram validation/catalogo-menu.cjs, node --check de catalog.js e tools/prepare-catalog-art.cjs, git diff --check, cálculo dos dois vãos e idempotência da preparação. SHA256 confirmou index.html, game.js, catalog.js, style.css, items.js, inventory.js, abilities.js, validation/catalogo-menu.cjs e a arte Catálogo anterior intactos. A alteração CSS foi comparada e ficou somente nos três pontos aprovados. Não foi repetida a bateria completa por se tratar de arte/estilo local, sem mudanças de lógica. Evidências, log e verification.json em .git/codex-evidence/menu-relevo-espacamento-cursor-20261129.

Revisada a composição Canvas dos três botões; não é screenshot do navegador. O navegador interno já havia informado indisponibilidade nesta conversa; sem alternativa externa ou controle do PC. Atualizado docs/CATALOGO.md. Branch/HEAD preservados, sem dependências, commit, push, publicação, sincronização, integração ou alteração de outra worktree. Reversão seletiva pelo backup e retirada somente das fontes novas, preservando trabalho posterior. Preservar esta etapa na próxima integração explícita; a base anterior de comparação entre conversas continua principal-final/chaos2-final de integracao-chaos2-completa-20261128.


## Catálogo: correção isolada da aba Itens — 29/11/2026

O usuário apontou fundos diferentes entre páginas, três tratamentos de armas, filtros/títulos e placas com aspecto de recorte. Apresentado escopo restrito a Itens e confirmado com aplique: unificar cartões conforme a referência, corrigir encaixe/apresentação e placas, revisar páginas e os 65 modelos sem alterar regras ou as outras abas. Durante a execução, o usuário esclareceu manter ícones originais do jogo, vinculados aos sprites/animações, sem redesenho só para o catálogo. Essa orientação foi aplicada: as variações de armas inicialmente geradas foram retiradas da implementação e os arquivos novos dessas variações descartados. Não há novo modelo de arma ou ícone alternativo sendo usado.

Backup de sete arquivos e das 105 artes anteriores em .git/codex-backups/catalogo-itens-unificado-20261129; manifesto SHA256 inclui oito arquivos de produção protegidos. Novo tools/prepare-catalog-items.cjs prepara 65 cartões a partir dos próprios item.icon, todos no mesmo fundo/moldura, sem exceção por página. Armas recebem apenas rotação e ajuste de encaixe; todos os detalhes ampliados conservam cópias idênticas dos derivados anteriores. assets/catalog/items/sources.json registra os caminhos e hashes dos ícones originais. Todas as ilustrações de itens, sprites, animações e definições do jogo permanecem nos arquivos originais.

image_gen foi usado nas artes finais de interface somente: slot vazio e kit de placas, com fontes/prompt em docs/catalogo-amostras/itens-v2. A preparação gera 135 arquivos isolados em assets/catalog/items. Filtros, categoria e títulos da ficha passam a usar placas inteiras sem faixa de preenchimento, duplicação de borda ou border-image compartilhado. Corrigido o encaixe do resize para fit fill, preservando as pontas das placas. catalog.js usa o mesmo tipo de cartão em todas as páginas; catalog.css retira a rotação/escala adicional e os estilos especiais dos primeiros 18, coloca a imagem em bloco, ajusta espaço dos textos e recorte do estado de paginação. O preparador geral chama a etapa nova, sem precisar refazer as outras artes nesta correção.

Passaram validation/catalogo-menu.cjs, integracao-ui-sistemas.cjs e controles-mouse.cjs; sintaxe dos quatro scripts alcançados e git diff --check. A suíte do catálogo percorre todos os 65 itens, quatro páginas gerais e seis filtros; registrou 2.256 verificações locais de espaço de textos e produziu dez composições de página. Foram revistas a prancha paginas-revisadas.png e as composições maiores, incluindo armas e descrições. Passaram origem dos cartões, valores, estados/filtros, paginação, ausência de mutação e fluxo menu/partida. A preparação foi repetida com resultado idêntico por SHA256. Não se repetiu a bateria completa de 56 comandos porque os cálculos e o renderer de combate ficaram intactos.

Comparações confirmaram as 105 artes anteriores do catálogo e os arquivos protegidos inalterados, incluindo menu, HTML, jogo, itens, inventário, habilidades e estilos gerais. O trecho de habilidades/inimigos de catalog.js, o trecho correspondente de catalog.css e os estilos compartilhados anteriores aos Itens ficaram byte por byte iguais. Sem alterações em menu, Inimigos, Habilidades, regras, status, pontuação, outras worktrees ou fontes dos ícones do jogo. Evidências e verification.json em .git/codex-evidence/catalogo-itens-unificado-20261129.

As pranchas são composições Canvas dos valores reais do DOM simulado e das artes aplicadas, não screenshots nem verificação do layout CSS nativo. A indisponibilidade anterior do navegador interno continua registrada; não houve navegador externo, controle do PC ou subagentes. Atualizado docs/CATALOGO.md. Sem dependências novas, commit, push, publicação, integração ou sincronização. Reversão seletiva pelo backup e retirada somente dos arquivos novos desta etapa, preservando trabalho posterior. Para próxima integração explícita, preservar este componente/arte e a orientação de usar somente ícones originais; a base de comparação entre conversas segue principal-final/chaos2-final de integracao-chaos2-completa-20261128.


## Catálogo: revisão da aba Inimigos — 29/11/2026

Escopo apresentado e confirmado com aplique: padronizar cabeçalho, corrigir linhas que riscam textos, placas com aspecto de recorte e navegação do livro por membros da família, mantendo valores/ilustrações. O usuário autorizou adiar Habilidades se a padronização exigisse reorganizá-la. A exceção foi usada e comunicada: Habilidades mantém todo o layout/cabeçalho anterior, pois usa outra altura próxima dos filtros. Itens e Inimigos usam a mesma geometria de título, retorno e abas; a arte de título/retorno da região comum foi comparada pixel a pixel.

Conferidos branch, raiz, estado local e revisão. Backup verificado de oito arquivos e 240 artes anteriores em .git/codex-backups/catalogo-inimigos-revisao-20261129, com manifesto SHA256 e oito arquivos de jogo protegidos. Implementação em index.html, catalog.js/catalog.css, novo tools/prepare-catalog-enemies.cjs, preparação geral, validação e docs/CATALOGO.md. Os três assets finais ficam em assets/catalog/enemies: background.png, family.png e level.png. Fontes e prompts integrados image_gen em docs/catalogo-amostras/inimigos-v2. Só a interface foi gerada; nenhuma ilustração/sprite de criatura foi refeita.

O pergaminho fica sem as linhas fixas do título e da tabela. O sublinhado é borda inferior dos elementos HTML, com espaço abaixo das letras, inclusive cedilha. Ajustados tamanho/altura de linhas e placas completas de famílias/nível, sem faixas esticadas ou pontas recortadas. O cabeçalho foi composto nas margens vazias para evitar faixa reta cortando cenário/livro. A ordem das camadas foi ajustada após a primeira comparação detectar sobreposição mínima na base do título; a comparação final da área comum passou sem diferença de pixel.

O índice lateral escolhe as cinco famílias. As setas de virar página agora têm nomes acessíveis referentes a membros da família, disabled/aria-disabled e estado visual discreto. Sua ligação antiga com changeFamily foi removida; não mudam seleção nem nível quando acionadas. Cada família atual tem um membro, por isso ambas permanecem bloqueadas. O seletor de nível segue ativo e consultando enemyStatsAtLevel; valores, resistências, nível, combate e geração não foram alterados. A futura adição de membros deve ligar essas setas aos dados da família selecionada.

Passaram catalogo-menu.cjs e integracao-ui-sistemas.cjs, sintaxe dos quatro scripts e git diff --check. A suíte ampliada confere ambas as setas bloqueadas para cada família, valores em múltiplos níveis, navegação e ausência de mutação. Foram compostas as cinco famílias e o nível 100, com 72 verificações do texto acima do sublinhado; as pranchas foram revistas, incluindo Carapaça e Armadura possuída. A preparação foi repetida e gerou os mesmos bytes. A composição inicial de validação foi ajustada para medir os descendentes com textBaseline alfabético antes de posicionar texto; isso só corrige a prancha local e não altera o cálculo ou o renderer do jogo.

SHA256 preservou as 240 artes anteriores, os oito arquivos protegidos de jogo, a seção Itens do CSS, toda a seção de Habilidades e os renderizadores dessas abas. As cinco ilustrações originais de inimigos ficaram intactas. Evidências, logs, underlines.json, familias-revisadas.png e verification.json em .git/codex-evidence/catalogo-inimigos-revisao-20261129. As imagens são composições Canvas dos dados reais do DOM simulado; não são screenshots nem validação do layout CSS nativo. A indisponibilidade anterior do navegador interno permanece registrada, sem alternativa externa ou controle do PC.

Somente a Principal mudou. Branch/HEAD preservados, sem dependências, subagentes, commit, push, publicação, integração ou sincronização. Reversão seletiva pelo backup e retirada somente das fontes/preparador/assets novos, preservando alterações posteriores. Na próxima integração explícita, preservar a semântica das setas e a arte corrigida; a base entre conversas segue principal-final/chaos2-final de integracao-chaos2-completa-20261128. Cabeçalho de Habilidades fica registrado para a revisão futura autorizada pelo usuário.


## Catálogo: Habilidades e paginação comum — 29/11/2026

Escopo apresentado e confirmado com pode: padronizar o cabeçalho de Habilidades com Itens/Inimigos, reduzir somente o necessário da galeria, conter imagens nos cantos, substituir placas com aspecto de recorte e compartilhar uma paginação centralizada entre Habilidades/Itens. Antes de editar, conferidos raiz, branch, HEAD, estado local e revisão. Backup verificado de oito arquivos e 243 artes em .git/codex-backups/catalogo-habilidades-paginacao-20261129, mais hashes de 19 arquivos protegidos do jogo e ícones.

Alterados index.html, catalog.css/catalog.js, tools/prepare-catalog-art.cjs e validation/catalogo-menu.cjs. Novo tools/prepare-catalog-skills.cjs, chamado também pela preparação geral. Fontes e prompts de image_gen integrado em docs/catalogo-amostras/habilidades-v2; somente interface foi gerada. Os fundos finais novos ficam em assets/catalog/skills/background.png e items-background.png. As artes anteriores não foram sobrescritas. O fundo de Itens preserva pixels fora da região inferior de paginação; título/retorno são pixel a pixel iguais nas três abas.

Habilidades usa o cabeçalho comum, grade três por duas com aproximadamente 10 pixels a menos por cartão e deslocamento de 20 pixels para baixo na referência 1672 × 941. Cartões, imagem da ficha e seus cantos têm contenção explícita. Filtros/rótulos/tipo usam placas inteiras aprovadas em Itens, sem faixas esticadas ou border-image. Mais margem e ajuste de fonte na descrição lateral. A paginação HTML compartilhada tem setas reais e contador centrado nos dois eixos, conservando limites e cursor do jogo quando desativada. O JavaScript muda somente as fontes dos fundos e a fonte da descrição; lógica, dados, habilidade exibida e seleção permanecem preservados.

Passaram catalogo-menu.cjs e integracao-ui-sistemas.cjs, sintaxe dos quatro scripts envolvidos e git diff --check. A suíte ampliada percorre todas as dez fichas, duas páginas e quatro filtros de Habilidades e as 65 entradas de Itens, com medidas de texto, origem das ilustrações, limites dos controles, teclado/foco, retorno e ausência de mutação/RNG. Revisadas as fichas e a paginação de Itens em composições Canvas; não são screenshots nem verificação do CSS no navegador. Indisponibilidade anterior do navegador interno continua registrada, sem alternativa externa, controle do PC ou subagentes.

Comparações SHA256 preservaram as 243 artes anteriores e os 19 arquivos protegidos. A seção Inimigos e o conteúdo de Itens no CSS permaneceram idênticos; não houve mudança em código/efeitos de combate nem novas ilustrações de habilidades, itens ou monstros. Preparação repetida gerou os mesmos bytes. Evidências em .git/codex-evidence/catalogo-habilidades-paginacao-20261129: dez fichas, quatro filtros, paginas-revisadas.png, text-layout.json e verification.json. Documentação atualizada em docs/CATALOGO.md.

Somente a worktree da Principal foi alterada. Branch codex/corrige-recarga-corte-duplo-e-inventario e HEAD f0b772fc09a6c46ad0da4d3352c2a5ad51de1eb7 preservados. Sem novas dependências, commit, push, publicação, integração ou sincronização. Na próxima integração explícita, preservar a padronização das três abas, o componente real de paginação e os cantos de encaixe. Base entre conversas continua principal-final/chaos2-final de integracao-chaos2-completa-20261128. Reversão seletiva pelo backup e retirada somente dos arquivos novos desta etapa, preservando trabalhos posteriores.


## Integração de Chaos Crawl 2 — 29/11/2026

O usuário pediu junte e depois retomar o trabalho. Pela regra do projeto, isso autorizou importar localmente as etapas concluídas das outras conversas e testar, sem publicação. Conferidos raiz, branch, HEAD, estado local, revisão operacional, worktrees e a conversa Chaos Crawl 2 pelo aplicativo. Ela estava concluída/ociosa. A máquina continua com Principal e Chaos Crawl 2; a antiga Frente 3 não tem uma terceira worktree atual para importar. Nenhuma cópia de origem foi editada ou recebeu mensagens de execução.

Base anterior: .git/codex-backups/integracao-chaos2-completa-20261128/principal-final e chaos2-final. A comparação por SHA256 encontrou 27 arquivos novos/alterados na origem desde essa base. Foi criado backup verificado em .git/codex-backups/integracao-chaos2-20261129, com principal-antes, origem-snapshot, base-origem, candidata, manifestos dos arquivos atuais e decisões. Nenhum merge de branch, rebase, reset, limpeza ou troca de branch foi executado.

Antes de resolver, foram apresentados todos os grupos de divergências: recursos dos títulos ainda em 5 por atributo; dano/agregação/cores contra novos hooks de título/alerta; cargas compartilhadas de catálogo/títulos no HTML e harness; documentação e expectativas dos testes. O usuário respondeu Aprovo essas resoluções. Foram combinados os trechos, sem escolher silenciosamente uma versão.

Entraram a barra de XP ampliada, alerta de inimigo ferido e patrulha com RNG próprio, pontuação por avanço/abates/vendas, venda Normal/Raro/Épico por 1/2/3 Pérolas, títulos/perfil local, grade de 40 espaços (30 títulos atuais e dez reservas de missão), recompensa no fim e mapa 56×56. O mapa mantém blocos, zoom, regras geométricas e quantidade de inimigos, adapta minimapa/biomas, exige spawn largo e limita os detalhes desenhados à câmera. Os títulos permanecem sorteados apenas ao concluir a tentativa e o perfil não salva uma partida em andamento.

Resoluções aplicadas: 10 Vida por Vigor e 10 Energia por Vontade também nos títulos, com textos ajustados e a mesma escala passada por initialCharacterStats; curva física K=10, mínimo ofensivo de 1, PC de 0,5s e componentes elementais separados por cor; bônus do título uma única vez após mitigação de cada componente; alerta somente pelo dano efetivo. Resistência de 100% agora ainda recebe o mínimo de 1 e alerta; a cobertura de notificações de zero/frações foi preservada diretamente na suíte. A rotina de regeneração de herói/monstros, progressão por atributos, inventário contínuo, ordens e cálculo físico anteriores foram mantidos. Dez dessas funções foram comparadas byte a byte com o backup local.

O catálogo, sua paginação/cabeçalho, artes e ícones aprovados foram preservados por SHA256. Os componentes de catálogo e títulos são carregados juntos. Os conflitos de documentação foram unidos sem perder o histórico da Principal; a revisão recebeu somente as etapas novas concluídas da origem. Valores antigos de 5 nos registros históricos ficam substituídos pela regra desta integração. Ajustadas expectativas antigas de dano/recursos nas suítes importadas, mantendo os cenários. Detalhes atuais em TITULOS_E_PERFIL.md, ITENS_E_DROPS.md, docs/inimigos/DIRECAO.md e validation/README.md.

Resultados automatizados e logs ficam em .git/codex-evidence/integracao-chaos2-20261129. A validação usa os scripts reais, DOM/eventos/Canvas e armazenamento em memória; não lê nem grava o perfil real. Foram revistas as pranchas locais do catálogo, estados de títulos e parte inferior do mapa ampliado. Não são screenshots nem conferência do CSS/localStorage/desempenho nativos. A indisponibilidade anterior do navegador interno continua registrada, sem alternativa externa, controle do PC, subagentes ou novas dependências.

A próxima integração deve comparar separadamente principal-final e chaos2-final de .git/codex-backups/integracao-chaos2-20261129. Essas bases registram a Principal integrada e a origem preservada; as duas worktrees continuam diferentes, sem exportação automática. Não voltar à base de 28/11 para reaplicar as mesmas etapas. Branches e HEADs preservados. Sem commit, push ou publicação.

Reversão: manifest.json/aplicado.json identificam os arquivos alcançados. Repor seletivamente principal-antes, retirar apenas os arquivos novos desta integração listados no manifesto, preservar o catálogo e trabalhos posteriores. Não apagar a chave de perfil nem outros dados do jogador. A reversão de código não exige apagar dados locais.

A bateria integrada detectou um cenário antigo de regeneração posicionando ambos os atores dentro de paredes após a ampliação do mapa. A inspeção confirmou clearPath=false e piso inválido para os dois. validation/regeneracao.cjs recebeu somente piso livre e uma guarda de caminho no caso isolado de golpe letal; a expectativa de morte antes do pulso foi mantida, sem alterar o código do jogo. Backup adicional em principal-antes/validation/regeneracao.cjs e diagnóstico em ajustes-testes.json.

Validação concluída: 62 de 62 suítes aprovadas. A primeira bateria teve 61 aprovações e a falha de preparação de piso descrita acima; somente esse teste foi corrigido e repetido, passando com as mesmas exigências de morte/regeneração. Passaram também a sintaxe de 79 scripts, IDs/referências HTML, git diff --check e comparações de preservação. As saídas rastreadas geradas pela bateria foram repostas aos hashes anteriores. A origem permaneceu igual em arquivos, branch e HEAD; o catálogo e artes aprovados ficaram intactos. A nova base completa está em principal-final/chaos2-final de integracao-chaos2-20261129, com final.json e o apontador local .git/codex-integration-base.json. Sem sincronização da origem ou publicação.


## Foco, remoção das ferramentas e títulos iniciais — 29/11/2026

Após a revisão do jogo, o usuário pediu corrigir perda de foco, retirar as ferramentas e toda a faixa inferior de informações/botões, além de separar os dez títulos iniciais em dois grupos de cinco. Foi apresentado o escopo e a divisão nominal, confirmado com confirmo. Somente esta worktree da Principal foi editada. Conferidos raiz, branch, HEAD, revisão e estado local. Backup verificado de 533 arquivos e manifesto SHA256 em .git/codex-backups/foco-rodape-titulos-20261129; as saídas de validação existentes também estão preservadas.

Foco: game.js mantém estado explícito de foco e consulta document.hidden. blur e visibilitychange suspendem a simulação; focus e retorno de visibilidade reiniciam a referência do quadro. O primeiro quadro após a volta só estabelece o timestamp. Quadros já enfileirados, repetidos ou tardios enquanto a janela está inativa não avançam relógio, IA, efeitos, recursos ou recargas. A fração de PC acumulada durante jogo ativo é preservada. Permanecem o cancelamento de mira/ordem/golpe ao perder foco e a pausa independente da escolha de nível. O inventário continua em tempo real quando a janela está ativa. Habilidades, movimento, comandos e vendas também respeitam a inatividade. Não houve mudança nas fórmulas, duração das habilidades ou escala de regeneração.

Remoção: index.html perdeu o footer inteiro e o diálogo gerador de itens. game.js perdeu os listeners, a construção da grade geradora, suas referências e o atalho R. abilities.js não exporta mais testingRefill e não depende de ability-feedback. style.css/abilities.css perderam somente os estilos desses componentes. Não há modo escondido ou atalho alternativo que conceda itens/Energia. O catálogo principal de consulta, inventário, cinco slots, barras, mapa e posições do HUD foram preservados. Avisos de habilidades usam o game-feedback temporário já existente dentro do jogo; a instrução permanente de início foi retirada.

Títulos: initial agora contém Braço forte, Tenaz, Resoluto, Erudito e Reforçado em 0–500. initial-family contém Quebra-ossos, Caça-ratos, Racha-cascos, Dissolve-gosmas e Exorcista em 501–1.000. Continuam dez intermediários em 1.001–3.000, dez avançados em 3.001+ e dez reservas de missão. IDs, efeitos, ordem da grade e schema 1 não mudaram. Cada conclusão sorteia somente um faltante da própria faixa; esgotamento não migra o sorteio. Nenhum título já desbloqueado foi removido ou revogado, incluindo os que mudaram de faixa. O perfil real do jogador não foi lido, editado ou apagado pelas validações.

Validação: novo validation/foco-jogo.cjs reproduz a falha de blur seguida por um quadro enfileirado e um intervalo de 90s; cobre também visibilidade sem blur, foco enquanto oculto, intervalos repetidos, efeitos reais de veneno, IA, recursos, recarga, comandos, primeiro quadro, fração de PC, interação com nível e inventário. Confere remoção de controles/API, R sem efeito, catálogo principal e avisos transitórios. As fixtures antigas agora concedem itens somente pela API do inventário dentro da VM; os testes não dependem de ferramentas expostas ao jogador. Retorno de foco é explícito após cenários de cancelamento. Atualizados os testes de feedback e limites dos títulos; fim-partida-titulos percorre oito conclusões em 0/500/501/1000/1001/3000/3001/282. Evidências e logs em .git/codex-evidence/foco-rodape-titulos-20261129.

Comparações iniciais preservaram 410 arquivos de artes, catálogo principal, inventário, dados de itens, pintor e inimigos. Sintaxe de 80 scripts, IDs HTML únicos e referências locais conferidos. Não houve geração ou modificação de arte, novas dependências, subagentes ou controle do PC. As validações são por código real em DOM/eventos/Canvas e armazenamento em memória; não substituem observação nativa de foco, CSS ou localStorage. O navegador interno foi tentado na revisão imediatamente anterior e continua indisponível; não houve alternativa externa.

Atualizados TITULOS_E_PERFIL.md, ATRIBUTOS_E_TEMPO.md, HABILIDADES_TESTE.md e validation/README.md. A base para próxima integração continua principal-final/chaos2-final de integracao-chaos2-20261129; preservar esta etapa ao importar mudanças posteriores, sem restaurar ferramentas/rodapé ou a faixa antiga de dez títulos. Nenhuma outra worktree foi alterada ou sincronizada. Sem commit, push ou publicação.

Reversão seletiva: os arquivos alterados desta etapa estão identificados pelo manifesto do backup e registro final de verificação. Repor somente seus trechos a partir de before, retirar o teste novo se necessário e preservar mudanças posteriores. Reverter o código dos títulos não exige apagar a chave de perfil nem revogar títulos.

Validação final concluída: 63 de 63 suítes aprovadas, sem falhas na bateria desta etapa. Os testes iniciais incluem foco-jogo, títulos, 480 combinações de origens/títulos, 44 casos de bônus em habilidades e oito conclusões de partida; a bateria restante cobriu controles, inventário contínuo, pausa por nível, mapas, IA, recargas, equipamento e apresentação. As saídas rastreadas geradas pelos testes foram repostas aos hashes anteriores. A comparação preservou oito funções de mecânicas/combate/geração e as identidades, ordem e efeitos dos 40 títulos, além dos 410 arquivos protegidos. Limites nativos do navegador permanecem conforme descrito. Registro final em .git/codex-evidence/foco-rodape-titulos-20261129/verification.json.

Durante a conferência somente leitura, Chaos Crawl 2 já apresentava alterações próprias posteriores à base de integração em titles.css, titles.js, validation/titulos-visuais.cjs e index.html. Elas não foram importadas, revertidas ou modificadas por esta etapa. A próxima solicitação explícita de integração deve conciliá-las preservando as faixas novas, o foco corrigido e a retirada das ferramentas.


## Atributos próprios na escolha de nível — 29/11/2026

O usuário apontou que os valores da escolha de nível incluíam os equipamentos, fazendo a referência cair após uma troca de itens. Confirmou aplique e restringiu explicitamente a mudança visual aos números, sem indicar sem equipamentos ou mudar textos. Conferidos raiz, branch, estado local e revisão. Backup seletivo verificado e hashes da cópia atual em .git/codex-backups/nivel-atributos-base-20261129.

Única linha de produção alterada: resetLevelUpChoice em game.js formata player[stat] menos a contribuição correspondente de player.equipmentBonuses, com zero quando ausente. Permanecem raça, classe, título e pontos distribuídos. Não altera os atributos efetivos do herói, equipamentos, combate, recursos ou inventário. Nenhum texto, HTML, CSS, botão, arte ou posição foi modificado. Comparação integral de game.js confirmou somente essa substituição.

validation/niveis.cjs ganhou um cenário com título Tenaz, dois equipamentos e bônus repetidos nos quatro atributos. Confere os números próprios, totais efetivos no herói/inventário, aplicação imediata dos quatro pontos, troca para item inferior, venda da outra fonte, nova escolha, repetição no mesmo atributo e remoção final. Passaram niveis, pausa-nivel, bonus-equipamentos e integracao-ui-sistemas; sintaxe e git diff --check também conferidos. Não foi repetida a bateria completa de 63 suítes por se tratar somente da apresentação dos quatro valores, com mecânicas preservadas. Evidências/manifesto final em .git/codex-evidence/nivel-atributos-base-20261129. A validação usa DOM/eventos e cálculos reais em memória; o navegador interno permanece indisponível para observação nativa.

Somente a Principal foi editada. Sem integração, sincronização, commit, push, dependências, subagentes ou alterações de perfil real. A base futura de integração continua principal-final/chaos2-final de integracao-chaos2-20261129; preservar esta correção de exibição e as etapas anteriores. Para reverter, repor apenas a linha de game.js e o trecho novo da suíte a partir do backup, ajustando estes registros e preservando trabalho posterior.


## Principal — rebalanceamento aprovado em 29/11/2026

Nesta cópia, K físico passou a 30 e a Vida regenera a 5% × (Vigor/100)^0,2 por segundo, com teto de 5%/s no Vigor 100, nos PC de 500ms existentes. Mesma regra para herói e monstros vivos; Energia mantém a escala anterior, recursos continuam 10 por atributo. Fora disso, nenhum script de produção foi alterado. Preservar também foco/rodapé removido, títulos em 0–500/501–1000 e números próprios na escolha de nível já concluídos.

Passaram 64 suítes (incluindo novas curvas e duelos de andar 9) e a sintaxe de 81 scripts. Detalhes, limitações e reversão na última seção de REVISAO_OPERACIONAL.md; backup em .git/codex-backups/armadura-regen-20261129 e resultados em .git/codex-evidence/armadura-regen-20261129. Navegador interno indisponível; testes locais não equivalem a partidas completas ou conferência nativa. Outras worktrees preservadas, sem exportação/integração/commit/publicação. Base de integração não avançada.


## Integração da criação e grade 5×6 — Principal, 29/11/2026

Pedido junte autoriza esta importação local. A conferência encontrou apenas Chaos Crawl Principal e Chaos Crawl 2 no projeto atual; não há terceira worktree/conversa ativa ou arquivada registrada nesta cópia. A origem está em C:/Users/Robson/.codex/worktrees/65a2/Hack Slash, branch codex/balanceamento-pool-inimigos. Foi comparada à sua base chaos2-final, enquanto a Principal foi comparada a principal-final de integracao-chaos2-20261129. O usuário confirmou Aprovo essas resoluções após consulta sobre descrições, reservas de missão, faixas, recursos e combinação dos testes/documentos.

Entraram novo cenário/altar elevado, descrições centralizadas, moldura/slots da criação, ações inferiores nas posições aprovadas e 30 títulos em cinco colunas/seis linhas, sem reservas de missão. As descrições de seis títulos ficam curtas, sem reexplicar efeitos derivados. Mantidos os IDs, efeitos e desbloqueios dos trinta títulos e as faixas desta Principal: cinco atributos em 0–500, cinco famílias em 501–1000, dez intermediários e dez avançados. Permanecem recursos 10 por atributo, K=30, curva de Vida limitada a 5%/s, PC de 500ms, Energia anterior, números próprios na escolha de nível, foco, catálogo, inventário contínuo, retirada de ferramentas/rodapé e ícones sem Energia. Não importar a regra antiga da origem de dez iniciais/5 recursos ao sincronizar no futuro.

A origem permanece intacta e não recebeu os avanços da Principal. Snapshot/decisões estão em .git/codex-backups/integracao-criacao-titulos-20261129; evidências em .git/codex-evidence/integracao-criacao-titulos-20261129. Após 65 validações aprovadas, o apontador de integração foi atualizado com snapshots separados principal-final/chaos2-final deste backup. As cópias podem continuar diferentes; junte não significa exportar ou publicar. Nenhum commit, push, rebase, troca de branch, reset, nova dependência ou agente foi autorizado/realizado nesta etapa.


## Sincronização autorizada das Frentes 2 e 3 — 30/11/2026

Estado vigente neste computador: as três conversas continuam no mesmo repositório e em worktrees separadas. A autorização desta tarefa permite atualizar as duas frentes; futuras implementações permanecem restritas à worktree de cada conversa, e a Principal continua centralizando a integração/publicação. Os relatos anteriores de apenas duas conversas descrevem o outro computador, não esta organização atual.

| Conversa | Pasta | Branch | Base atual |
|---|---|---|---|
| Chaos Crawl — Principal | C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler | master, já selecionada antes desta tarefa | 2bfe5f2 |
| Chaos Crawl — Frente 2 | C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler | codex/chaos-frente-2 | 2bfe5f2 |
| Chaos Crawl — Frente 3 | C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler | codex/chaos-frente-3 | 2bfe5f2 |

As duas branches avançaram para 2bfe5f242dc6a1bf9c033f69af25fa9f85055d67, sem reaplicar as alterações antigas já integradas, sem criar conteúdo novo e sem publicar. Backup completo verificado em C:/Users/robson.colaco/Downloads/CODEX/Hack Slash/dungeon-crawler/.git/worktrees/dungeon-crawler/codex-backups/atualizacao-frentes-20261130-110601; stashes preservados 9a225941d8ad277a4d1661df7bad568d6fe0fd9f e 5968cbb58576dfa5faebbe81b5ef835e8c3320f7. Não aplicar esses stashes automaticamente na versão atual.

A nova referência de comparação das Frentes 2 e 3 é esse commit mais os registros comuns desta sincronização, com hashes em C:/Users/robson.colaco/Downloads/CODEX/Hack Slash/dungeon-crawler/.git/worktrees/dungeon-crawler/codex-evidence/atualizacao-frentes-20261130-110601/baseline-files.json. Manter cada frente separada e conferir mudanças posteriores contra essa base antes de importar. Conflitos continuam sujeitos à decisão do usuário. O checkout antigo em Downloads não foi atualizado.

Passaram 18 testes locais; o teste de inteiros/Golpe Duplo ficou inconclusivo por três encerramentos do Node (0xC0000409), ainda sem causa determinada. Resultados e perfis temporários ficam na pasta de evidências e não alteram o jogo. Detalhes, limites e reversão na seção de mesma data da revisão operacional. Somente estes registros locais ficam fora do commit de base; sem commit novo ou push.

## Principal — Demônio funcional nas quatro classes, 30/11/2026

Escopo reduzido e confirmado: somente Demônio com Aventureiro, Guardião, Elementalista e Alquimista. A Principal agora está na branch codex/demonio-quatro-classes, baseada em 2bfe5f2, com vinte combinações jogáveis. As outras worktrees permanecem independentes; este registro não exporta a nova raça para elas. Seleção por nomes/setas/dado, quatro atlases novos, empunhadura e enquadramentos próprios, movimento/ataque nas oito direções e Pele de Ferro fixa foram incluídos. A raça usa atributos neutros provisórios; mantém os bônus da classe. Não importar valores antigos das raças por acidente ao integrar outras frentes.

Preservar a definição demon em raceDefinitions, o input da raça, as quatro entradas demon-* de hudPortraitCrops, demonGrips em gameplay-art.js e os assets em assets/characters, incluindo fontes/prompts e preparação. Pele de Ferro e Frasco coexistem em Demônio Alquimista. O harness lê as opções do HTML, e os testes de seleção usam o tamanho real da lista; não voltar a listas fixas de quatro raças. Alterações de combate geral, progressão e resistências não fazem parte desta etapa.

Passaram nove suítes locais; sintaxe de 86 scripts, IDs/referências HTML, preservação dos 414 assets anteriores e reprodutibilidade dos quatro atlases conferidas. Testes de origem cobrem vinte combinações, retratos, habilidades fixas e títulos; a suíte específica cobre poses, armas, atributos e reinício. A avaliação nativa do navegador continua indisponível, sem substituição externa. Backup e evidências: codex-backups/demonio-quatro-classes-20261130-144745 e codex-evidence/demonio-quatro-classes-20261130-144745 no diretório Git da Principal. Sem commit, push ou sincronização. Estado e reversão seletiva completos na seção correspondente de REVISAO_OPERACIONAL.md.

## Principal — Vampiro funcional nas quatro classes, 30/11/2026

Escopo confirmado: Vampiro com Aventureiro, Guardião, Elementalista e Alquimista, quatro sprites, oito direções, seleção/sorteio e retratos. A Principal agora oferece seis raças/quatro classes, totalizando 24 combinações. A descrição é +50% regeneração de vida; a característica multiplica a recuperação normal de Vida depois do teto da taxa e não ocupa slot. Energia, cura direta, demais raças e inimigos atuais conservam as regras anteriores. Modificadores raciais do Vampiro são neutros provisórios; não adicionar habilidade racial fixa ao integrar outra frente.

Preservar vampire em raceDefinitions e healthRegenerationMultiplier, as quatro entradas de retrato, o input, vampireGrips e os assets próprios. O multiplicador está na parcela de Vida de regenerateActorResources, sem alterar a função base ou a parcela de Energia. A Frente 2 deve preservar essa característica ao conciliar futuras regras de regeneração, seguindo a consulta obrigatória se houver conflito. tools/prepare-character-atlases.cjs agora concentra o algoritmo anterior, com wrappers separados; os oito atlases foram conferidos por hash, incluindo preservação do Demônio.

Passaram treze suítes locais, sintaxe de 89 scripts e revisão estática. Preservados os 429 assets anteriores e o trabalho local não commitado do Demônio. Backup/evidências desta etapa: codex-backups/vampiro-quatro-classes-20261130-151644 e codex-evidence/vampiro-quatro-classes-20261130-151644 no diretório Git da Principal. Detalhes, limitações nativas e reversão estão na revisão operacional. Branch codex/demonio-quatro-classes mantida, sem commit/push, exportação ou alteração de outra worktree. Os registros de integração anteriores continuam válidos como base, acrescidos desses avanços locais que deverão ser preservados.

## Principal — Fantasma funcional nas quatro classes, 30/11/2026

Escopo confirmado: Fantasma com Aventureiro, Guardião, Elementalista e Alquimista, arte espectral, oito direções, seleção/sorteio e retratos. São sete raças/quatro classes (28 combinações) na Principal. A definição ghost em raceDefinitions concede Isca Ilusória fixa; o Alquimista conserva Frasco no slot seguinte. Não foram adicionados bônus/penalidades raciais nem regras especiais de colisão/dano. Preservar também a passiva do Vampiro e o Demônio já existentes ao integrar outras frentes.

Preservar input ghost, os quatro recortes de retrato, ghostGrips/ghostFrontContactGrips e fontes/atlases/prompts em assets/characters. O preparador compartilhado permite ghost sem mudar o algoritmo das outras raças; os doze atlases foram reconstruídos com hashes iguais. O código da Isca foi preservado, incluindo cópia de classe/raça/arma, composição e opacidade de 50%, movimento por clique direito e duração/dois impactos. O harness lê as opções reais do HTML; testes não devem voltar a uma lista fixa anterior. A prancha do teste da Isca agora acompanha a quantidade de raças/classes.

Passaram treze suítes locais, sintaxe de 91 scripts, revisão de escopo e preservação dos 439 assets anteriores. Backup/evidências em codex-backups/fantasma-quatro-classes-20261130-161213 e codex-evidence/fantasma-quatro-classes-20261130-161213 no diretório Git da Principal. A conferência nativa foi bloqueada pela política de protocolo file:// no navegador interno, sem contorno. Detalhes e reversão na revisão operacional. Branch codex/demonio-quatro-classes e HEAD 2bfe5f2 mantidos; sem commit/push, sincronização ou alteração de outra worktree. As classes novas aguardam definição/aprovação próprias.


## Principal — Berserker nas sete raças, 30/11/2026

Escopo confirmado: Berserker com sete sprites completos, seleção/sorteio/retratos e passiva de +1% de dano por 1% de Vida perdida. São sete raças/cinco classes, 35 combinações. Sem modificadores adicionais de atributos ou habilidade fixa da classe; preservar Sopro/Pele de Ferro/Isca das raças e +50% de regeneração do Vampiro. O plano antigo de Golpe Duplo fixo foi substituído pela passiva aprovada.

Preservar classe/radio/recortes Berserker, berserkerGrips, fontes/atlases/prompts e novo wrapper de preparação. outgoingDamageMultiplier em abilities.js é consultado antes da defesa nos ataques básicos, componentes elementais e habilidades, inclusive quebra do gelo. O fator usa Vida atual/máxima a cada impacto e não deve ser aplicado novamente em titleDamage ou depois do mínimo ofensivo. Títulos continuam posteriores à defesa. Dano recebido e suporte não mudaram. A preparação compartilhada aceita a lista de classes; os wrappers anteriores conservam suas quatro classes.

Vinte e nove suítes passaram, com repetição isolada da suíte de habilidades após um encerramento nativo do Node; histórico, flags temporárias, limitações e reversão registrados na revisão operacional. Sete atlases reconstruídos por hash e 449 assets anteriores preservados. Backup/evidências em codex-backups/berserker-sete-racas-20261130 e codex-evidence/berserker-sete-racas-20261130 no Git privado da Principal. Navegador nativo continua bloqueado para arquivo local; Canvas/DOM simulado não o substituem. Branch codex/demonio-quatro-classes e HEAD 2bfe5f2 mantidos. Sem commit/push, integração/exportação ou edição de outra worktree.


## Principal — Curandeiro nas sete raças, 30/11/2026

Escopo confirmado e aplicado: Curandeiro com sete artes completas, oito direções, retratos, seleção/sorteio e Cura fixa. São sete raças/seis classes, 42 combinações. Cura é imediata em si mesmo, 100% do Intelecto, 20 Energia e 6s de recarga; Curandeiro recebe o dobro de cura de habilidades, sem alterar regeneração natural. Preservar a passiva do Vampiro e o bônus de dano do Berserker separados da cura. A habilidade racial continua antes da de classe. Modificadores de atributos são neutros provisórios.

Preservar healer/class/radio/recortes, healerGrips, sete fontes/atlases/prompts e wrapper próprio. abilities.js recebeu abilityHealingPower/receiveAbilityHealing e heal; suporte respeita máximo, não revive, não recebe bônus de dano e não gasta quando Vida cheia. O pool existente de itens agora possui onze habilidades, mantendo chance global de 20%; itens.js não foi alterado. Catálogo, ícone e tooltip da Cura estão integrados.

Trinta e duas suítes passaram. A suíte geral de habilidades precisou dispensar somente pintura de cenário nas simulações lógicas e restaurá-la na fase visual, preservando todas as asserções e desenhando as onze habilidades; diagnósticos da retenção de memória nativa, tentativas, limites e reversão estão na revisão operacional. Sete atlases determinísticos, 465 assets anteriores preservados e 143 backups verificados. Evidências/backup: codex-evidence/curandeiro-sete-racas-20261130 e codex-backups/curandeiro-sete-racas-20261130 no Git privado da Principal. Conferência nativa de navegador continua pendente pelo bloqueio do arquivo local. Branch/HEAD preservados, sem commit/push, integração/exportação ou mudança em outra worktree.


## Principal — Ferreiro, etapa 1 nas sete raças, 30/11/2026

Etapa confirmada e concluída: classe Ferreiro com sete artes completas, oito direções, retratos e seleção/sorteio. São sete raças/sete classes, 49 combinações. Sem modificadores de atributos, habilidade fixa de classe ou novos bônus. Características raciais, habilidades dos equipamentos e regras atuais de combate preservadas. A descrição marca Reforja em breve. Sistema de dados, sacrifício e ressorteio não foi iniciado; depende de escopo próprio aprovado para a segunda etapa.

Preservar blacksmith em classDefinitions, radio e sete recortes de retrato, blacksmithGrips e fontes/atlases/prompts/wrapper. game.js recebeu apenas classe/recortes; gameplay-art.js somente a tabela/seleção de mão; HTML somente uma opção. Itens/inventário/habilidades/catálogo/estilos/preparador compartilhado não mudaram. As suítes de origem foram ampliadas a sete classes; a específica verifica movimento por clique e ataque real nas sete raças além de 448 poses e 105 trocas de armas.

Dezenove suítes locais aprovadas, 99 scripts com sintaxe válida, 483 assets anteriores preservados, 148 backups verificados e sete atlases determinísticos. Pranchas inspecionadas e GIF gerado pelo renderer em Canvas local; navegador nativo continua pendente pelo bloqueio do arquivo local. Backup/evidências em codex-backups/ferreiro-sete-racas-20261130 e codex-evidence/ferreiro-sete-racas-20261130 no Git privado da Principal. Branch/HEAD mantidos, sem commit/push, mensagens de execução, integração/exportação ou edição de outra worktree. Detalhes e reversão na revisão operacional.


## Integração vigente da Principal — 30/11/2026

Frentes 3 e 2 importadas e validadas localmente na Principal, branch master por determinação do usuário, sem commit ou push. Origens preservadas nas respectivas worktrees e branches. Sessenta suítes do conjunto aprovadas; conferência nativa pendente. Próximas importações usam os snapshots por frente indicados em `git rev-parse --git-path codex-integration-baselines.json`. Não reaplicar os stashes históricos nem o stash de recuperação como conteúdo novo. Detalhes, autorizações, evidências e reversão na revisão operacional e em final-verification.json da recuperação.


## Base vigente nas três conversas — 01/12/2026

Sincronização proposta e confirmada pelo usuário com sincronize: Principal/master, Frente 2/codex/chaos-frente-2 e Frente 3/codex/chaos-frente-3 usam agora 6ecff3d5d2bd60a9339a3f1d2e1b5ac896ab253c. Os registros desta seção prevalecem sobre as tabelas históricas. Dez suítes locais e a sintaxe de 144 scripts por frente foram aprovadas. As duas branches avançaram por fast-forward e o conteúdo foi comparado integralmente, preservando backups/stashes das mudanças já integradas. Não reaplicar esses stashes como conteúdo novo. Não houve conteúdo novo, novo commit ou push.

A base para futuras integrações é o snapshot por frente indicado no registro central C:\Users\robson.colaco\Downloads\CODEX\Hack Slash\dungeon-crawler\.git\worktrees\dungeon-crawler\codex-integration-baselines.json. Esse caminho pertence ao Git privado da Principal; executar git rev-parse --git-path a partir de outra worktree resolve outro diretório privado. A revisão operacional registra os caminhos, stashes, evidências e reversão. Cada conversa continua trabalhando na própria pasta e a Principal centraliza importações/publicação quando solicitadas.


## Principal — reforja do Ferreiro, 01/12/2026

Implementada e validada localmente somente na Principal/master, por aprovação explícita. Dados por extra, sacrifício reservado da mochila, confirmação Reforjar, drop antes do clique e cancelamento sem consumo. Onze suítes locais aprovadas; visual nativo pendente pela falha do navegador interno. Frentes 2/3 permanecem na base sincronizada de 6ecff3d e não receberam esta implementação. Registro completo, backup e evidências na revisão operacional. Sem commit ou push.


## Principal — única pausa no nível, 01/12/2026

Regra aprovada e aplicada apenas na Principal/master: tentativa ativa continua em segundo plano e nos menus internos; somente distribuir atributos ao subir de nível pausa. Relógio compartilhado, compensação sem duplicar, ordens e ataques preservados, baús/coleta vivos e reforja preservada. Trinta e uma suítes locais aprovadas; comportamento do agendador nativo não medido. Evidências e reversão na revisão operacional. Frentes 2/3 não receberam esta alteração nesta tarefa. Sem commit ou push.

## Principal — artes e animações dos Naturais, 01/12/2026

Escopo próprio proposto e confirmado: Cogumelo, Planta carnívora e Ent, com sprites transparentes, repouso/caminhada/golpe em oito direções e prévia isolada. Aplicados somente na Principal, sem ativar os tipos nas partidas ou definir atributos/efeitos/distribuição. São 120 quadros novos e agora 24 tipos com arte/animações preparadas; dezenove permanecem candidatos. Prévia em previews/naturals/index.html. Duas suítes locais aprovadas (natural-animacoes e familias-tipos); conferência de HTML nativo pendente. Reforja, simulação contínua, arte existente e outras worktrees preservadas. Evidências e reversão na revisão operacional; sem commit ou push. Não sobrescrever a tarefa equivalente de outra frente: em futura integração, comparar os arquivos e confirmar qualquer conflito de intenção.


## Origem funcional na Principal — 02/12/2026

Usuário autorizou implementar dez raças/classes com Humano e roupa Aventureiro como fallback onde não houver arte. Principal trabalha somente em sua worktree/master, preservando a arte existente; Frente 3 continua sprites e Frente 2 pool em seus escopos próprios. Nenhuma integração ou envio foi feito nesta tarefa. Dados/passivas em character-rules.js; seleção de aparência em characterAppearance de gameplay-art.js. Ao incorporar arte, retirar o fallback correspondente e atualizar atlas/âncoras/retratos sem duplicar identidade de gameplay; não criar nova raça/classe por causa do visual. Consultar status mais recente e plano central: Cura foi resolvida como Potência. Não importar alterações desta etapa por cópia de arquivo sobre trabalho em andamento; integração permanece explícita e conflitos exigem decisão do usuário.
