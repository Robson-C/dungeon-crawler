# Chaos Crawl — trabalho nas três conversas

## Reserva de tarefas e documentação — 04/12/2026

Por pedido explícito do usuário, antes de editar consultar a referência central e seguir [COORDENACAO_DE_TRABALHOS.md](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/docs/referencia/COORDENACAO_DE_TRABALHOS.md). Ler os três status e registrar no topo do próprio STATUS_FRENTE.md: ID, **Frente 2**, autorização, estado, objetivo, arquivos/trechos, dependências e validação. Não assumir serviço de outra frente por interrupção/limite; registrar conclusão ou interrupção sem liberar trabalho alheio. Reservas não são bloqueios técnicos: reconferir antes de gravar e tratar colisões sem sobrescrever.

Avaliar a solução comum mais simples antes de implementar e validar proporcionalmente. Atualizar documentação conforme decisão/entrega, separando planejado, aplicado na origem, validado, integrado e publicado. A referência central permanece mantida pela Principal; a escrita documental da Frente 2 no protocolo/links em F2-DOC-20261204 foi exceção expressamente pedida, não permissão geral para editar outras worktrees. Nenhuma reserva autoriza código novo ou dispensa aprovação de escopo.

O usuário autorizou em 27/11/2026 três conversas no mesmo projeto e repositório, cada uma com sua worktree. São conversas do usuário, não subagentes. Cada frente aguarda a definição de uma funcionalidade pelo usuário antes de implementar conteúdo novo.

## Antes de trabalhar

- Ler REVISAO_OPERACIONAL.md nesta worktree e conferir git status, branch e git rev-parse --show-toplevel.
- O repositório real é dungeon-crawler e suas worktrees. A pasta original Hack Slash contém outro Git sem commits e não serve de base para criar worktrees.
- Trabalhar somente na worktree atribuída à conversa. Usar caminhos explícitos nos comandos. Não editar arquivos das outras conversas ou do checkout de referência para propagar mudanças.
- As instruções globais do usuário em C:/Users/robson.colaco/.codex/AGENTS.md continuam aplicáveis. Investigações são somente leitura. Apresentar escopo antes de implementar e aguardar aprovação explícita para cada tarefa nova.
- Não usar subagentes, agente de execução externo ou controle do PC sem a autorização específica exigida pelas regras globais. Navegação somente pelo navegador interno do Codex. Indisponibilidade desse navegador deve ser registrada, sem alternativa externa.

## Validação e continuidade

- O jogo é web estático. Abrir index.html da worktree correta para avaliar a cópia correspondente.
- Testes locais disponíveis em validation/README.md. Esses testes usam o runtime Node/Canvas já disponível no host Codex e não substituem a conferência visual.
- Atualizar a revisão operacional da própria worktree após mudança material, com escopo aprovado, arquivos, testes executados, limitações e reversão.
- Valores visíveis de atributos e recursos usam somente inteiros arredondados para baixo. Preservar frações nos cálculos internos de regeneração, custos e dano; as barras continuam sem números.
- Alterações das outras frentes só entram nesta cópia por integração explícita. Conferir a base antes de integrar e preservar alterações locais.

## Git

- A Principal permanece na branch master por determinação explícita do usuário em 30/11/2026. Essa exceção substitui somente sua branch anterior de trabalho; Frentes 2 e 3 continuam em branches codex/ distintas, e o checkout de referência permanece separado. Manter a Principal na master não autoriza commit ou push automaticamente.
- O usuário autorizou um commit exclusivamente local da base atual para iniciar as três frentes. Isso não autoriza push ou publicação de trabalho futuro.
- Não executar merges, rebase, reset destrutivo, limpeza de arquivos ou troca de branch nas outras worktrees por iniciativa própria. Integração de funcionalidade e publicação exigem escopo próprio aprovado pelo usuário.
- Enviar ao remoto somente uma versão completa, revista e validada dentro do fluxo de aprovação já existente.
- A conversa Principal centraliza a integração. Quando o usuário pedir importar, conferir as Frentes 2 e 3 e integrar na própria worktree da Principal, preservando as cópias de origem.
- Neste projeto, pedidos como junte ou junte as correções sempre significam conferir e importar as alterações concluídas das outras conversas, Frentes 2 e 3. Não interpretar como apenas agrupar mudanças da Principal. Esse pedido autoriza a integração local e seus testes, sem novo pedido de confirmação do mesmo fluxo; publicação exige pedido próprio.
- Se a integração apresentar conflito ou exigir decisão de funcionamento, perguntar ao usuário antes de resolver, mesmo sem publicação. Não escolher silenciosamente entre as versões. Resoluções já confirmadas podem ser aplicadas e testadas sem repetir a pergunta.
- Quando o usuário pedir subir ao GitHub, esse pedido autoriza primeiro conferir e integrar as mudanças concluídas das Frentes 2 e 3, revisar e testar o conjunto e só então publicar. Não solicitar novamente a autorização desse fluxo já definido. Conflitos de intenção, dúvidas ou trabalho incompleto exigem esclarecimento antes do envio; não excluir silenciosamente uma frente pendente para publicar uma versão parcial.

## Planejamento e status entre frentes — 02/12/2026

Por pedido explícito do usuário, antes de propor/implementar tarefa ou integrar: ler a fonte central C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/PLANEJAMENTO_COMPARTILHADO.md, os documentos detalhados nela indicados e STATUS_FRENTE.md de Principal, Frente 2 e Frente 3 nos caminhos registrados em COORDENACAO.md. Cópias locais dos planos são snapshots; conferir a fonte central. Esta consulta é somente leitura das outras worktrees. Se estiver inacessível, informar a limitação.

Registrar início, interrupção e conclusão no STATUS_FRENTE.md da própria worktree e na própria revisão: tarefa e autorização, base/arquivos, dependências, testes/evidências/limites, backup, próximo passo e integração/publicação reais. Não sobrescrever status de outra frente nem assumir que implementado na origem significa integrado. Não iniciar item do plano sem atribuição/escopo aprovado. Alterações do plano central são consolidadas pela Principal a pedido do usuário. Não enviar mensagens, disparar outras conversas ou criar subagentes automaticamente.

O usuário autorizou nesta tarefa específica a Principal escrever documentação de planejamento/coordenação nas Frentes 2/3, com backups e preservação do código. Isto não concede permissão permanente para editar outras worktrees, sincronizar código ou publicar. As regras anteriores de aprovação e integração continuam válidas.
