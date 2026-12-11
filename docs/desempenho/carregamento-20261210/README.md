# Carregamento do personagem — 10/12/2026

Estado: implementado na Principal local, base master b91ced1. Autorização: “pode implementar esse fluxo com a tela de carregamento do personagem escolhido e baixar as outras combinações em segundo plano após 30s”. Sem sincronização às frentes, commit ou publicação por esta tarefa. Ranking e inventário continuam próximos serviços, com escopo próprio.

## Fluxo ativo

A criação usa as imagens estáticas existentes das 100 combinações. Os módulos de desenho são construídos, mas suas imagens recebem estáticos provisórios: a abertura não solicita os 200 atlas animados. Nenhuma arte ou resolução foi regenerada. A confirmação do personagem abre uma seção no tamanho do menu/criação, usando a arte já existente escurecida e “Carregando” com um, dois e três pontos. Não há atraso mínimo artificial. Após 5 segundos aparece uma pequena chama em CSS; movimento reduzido do sistema é respeitado. Falha mostra Tentar novamente e Voltar à criação.

Antes de criar a run, aguarda as duas folhas da combinação (principal/lateral), o estático do retrato e as imagens de cena compartilhadas, texturas e inimigos. Repetir clique não cria runs simultâneas. Resposta antiga não inicia outro personagem. O jogo não avança antes da conclusão; depois mantém a simulação e as regras existentes, inclusive em segundo plano. Falha não concede uma run parcialmente iniciada. Mostrar menu ou encerrar a partida cancela a fila.

Depois de uma run iniciar, um timer de 30 segundos de tempo real permite a fila automática. Ela lê um arquivo por vez e aguarda 1,5 segundo entre transferências, sem teto exato de KB/s. Inclui as demais folhas animadas e os estáticos no manifesto atual. Bytes secundários não são decodificados em imagens; somente o personagem escolhido recebe os atlas em memória. Ao trocar de herói, a transferência secundária é abortada e a combinação escolhida recebe prioridade. Depois da próxima partida, os 30 segundos reiniciam. Não há tentativa de estimar transferência “quase pronta”. Timers podem sofrer limitação do próprio navegador quando a aba está oculta.

## Cache e limites offline

Em HTTP/HTTPS, usa Cache Storage `chaos-crawl-character-bytes-v1`, com URLs versionadas pela fonte e tamanho do manifesto. Resposta precisa ser bem-sucedida e ter o tamanho esperado; tamanho incorreto no cache é descartado e baixado novamente. A preparação das imagens também precisa ser bem-sucedida; falha de decodificação permite novo download. Não é uma auditoria criptográfica dos bytes remotos. Alteração futura do formato/gerador exige revisar o identificador da versão, não apenas manter o mesmo tamanho.

Arquivos válidos guardados são reutilizados entre runs e sessões. Só URLs de blob do herói atual são mantidas; URLs anteriores são liberadas após a troca. Download prioritário tem limite de 30 segundos; preparação de imagens/cena, 20 segundos. Falha de rede na fila encerra essa tentativa; uma nova run pode retomá-la. Se Cache Storage não existir, não abrir ou ficar sem espaço, a run ainda pode iniciar pela rede e a fila secundária não continua gastando banda sem retenção. Não apaga perfil ou caches de outras versões para contornar falta de espaço.

Este cache preserva sprites. **Não instala o site offline completo:** código, fontes, interface e demais recursos ainda dependem da distribuição/cache normal. Nenhum indicador de “offline completo”, service worker ou atualização atômica do aplicativo foi adicionado. O usuário pode repetir um sprite armazenado sem baixar suas folhas; isso não comprova reabertura de todo o site sem rede. A preparação offline integral continua planejada. Cache do navegador pode ser removido pelo usuário ou pelo próprio navegador; não é instalação garantida.

Pacote completo por `file://` continua sem fetch/Cache Storage; espera imagens locais e inicia normalmente, sem downloads secundários. A atualização do manifesto de distribuição inclui character-loading.js e os arquivos alterados. Código modular, fontes e atlas originais continuam preservados.

## Arquivos e interações

- `character-resolution.js`: registro das imagens, estáticos provisórios e ativação das duas folhas apenas do escolhido; coordenadas, armas e poses intactas.
- `character-loading.js`: transferência, versão/cache, cancelamento, reutilização e fila serial sem alterar relógio de combate.
- `gameplay-art.js`: preparação das imagens de cena, compartilhando as esperas em tentativas repetidas.
- `game.js`: porta de entrada assíncrona, proteção de cliques/requisições, falha/retorno e início/fim da fila.
- `index.html`/`style.css`: seção intermediária, pontos animados, chama CSS e ações de falha.
- `validation/harness.cjs`: aguarda a entrada real assíncrona. O teste do monitor continua sem arte por definição e isola explicitamente somente sua prontidão; não certifica download.

## Validação e reversão

`node validation/character-loading.cjs`: fábricas reais das 100 combinações, nenhum atlas antes da escolha, duas folhas prioritárias, gatilho 30.000ms, intervalo 1.500ms, cancelamento/preempção, solicitações antigas, reutilização em outra sessão/offline, cache truncado, timeout, ausência de cache/cota, arquivo local e fluxo real de início/falha/voltar em DOM simulado. Rede/Cache Storage simulados: não é medição de banda, teste de persistência nativa nem playtest.

`node validation/character-resolution-production.cjs`: 257.400 casos de geometria, 418.671 recortes, 200 estáticos exatos e 200 fontes originais preservadas. `node validation/performance-monitor-integracao.cjs`: nove quadros, mesmo estado com monitor ligado/desligado. Pacote local900arquivos/165.075.383bytes:100combinações com HUD/inventário sem originais, aprovado. Sintaxe249scripts e diff-check aprovados. [Recibo](validation.json). A cópia temporária desse pacote foi removida após o teste.

Navegador interno tentou abrir o index e retornou “Local browser access is unavailable for this chat”. Sem navegador externo/controle do PC. Conferência visual real, GitHub Pages, rede real, cold cache, RAM/FPS e quota nativa continuam não validados. Não alegar duração garantida abaixo de 5 segundos.

Backup seletivo anterior às edições: `codex-backups/carregamento-heroi-20261210` no Git privado da Principal. Base/hashes em base.json; documentos/teste do monitor adicionais preservados no mesmo local antes da edição. Reverter somente os trechos desta tarefa, após conferir mudanças posteriores; retirar o novo import e carregador se for reverter o início assíncrono. Não resetar frentes, limpar cache genérico nem remover arte. Registros anteriores de planejamento são históricos nos pontos concluídos aqui.

### Uso de fixtures antigas

O início agora é assíncrono. Fixtures antigas que chamam `startRun()` ou disparam o botão e imediatamente alteram/leem `player`/`floor` precisam aguardar `startRunPending` antes de continuar. O harness compartilhado já aguarda a entrada inicial. Não foi executada nem declarada verde toda a bateria histórica de combate, arte e regras; cenários posteriores com reinícios síncronos devem ser adaptados ao usar essas suítes. Os testes específicos desta entrega exercitam a porta de entrada real e não modificam o jogo para atender expectativas síncronas antigas.
