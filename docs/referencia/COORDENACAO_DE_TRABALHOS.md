> **Distribuição vigente dos sprites —05/12/2026:** Principal coordena e assume Demônio (três prévias Aventureiro); Frente2 assume Boneco de Neve (três prévias e, após escolha do usuário, dez classes completas). Registrar início/andamento/conclusão e trechos reservados no próprio STATUS. Plano e dependências: docs/arte/COORDENACAO_SPRITES_20261205.md. Base comum sincronizada preservada; as cópias poderão divergir durante a produção.

> **P-SINCRONIZACAO-20261205 — CONCLUÍDA / DUAS CÓPIAS ALINHADAS:** entregas concluídas da Frente2 integradas e conjunto devolvido para Chaos Crawl2, preservando os sprites da Principal.31verificações atuais passaram na Principal e4foram executadas na Frente2; limites e evidências no relatório comum. Base Git76fee44mais estado local sincronizado de05/12/2026, apontado por .git/codex-integration-base.json. Ambas trabalharão em sprites com reserva de raça/classes e escopo confirmado; nenhuma nova raça/classe atribuída ainda. Registro vigente: docs/integracoes/sincronizacao-20261205/README.md. Sem commit/push.

# Coordenação de trabalhos e manutenção da documentação

> **Esclarecimento do usuário —04/12/2026:** em integração já pedida, consultar divergência real de intenção/funcionamento entre mudanças concorrentes sem decisão vigente. Sobreposição textual da mesclagem ou código defasado deve ser conciliado pela documentação/código e atribuições atuais; não pedir ao usuário que escolha entre versões que apenas se complementam. Se persistir dúvida sobre a regra ou houver alternativas incompatíveis, consultar antes de decidir. Isso não autoriza tarefa nova, edição de outra worktree ou publicação.

[Índice](../../DOCUMENTACAO.md) · [Guia de manutenção](GUIA_PREENCHIMENTO.md) · [Estado dos sistemas](ESTADO_DOS_SISTEMAS.md)

Regra pedida pelo usuário em **04/12/2026**, registrada pela **Frente 2**, tarefa `F2-DOC-20261204`: consultar a referência vigente, identificar quem assumiu cada serviço antes de editar e atualizar a documentação conforme decisões e entregas. Esta regra não atribui tarefas nem dispensa aprovação de escopo. Para a criação deste protocolo e seus links, o pedido autorizou excepcionalmente a escrita documental da Frente 2 na fonte central; não concede acesso permanente para alterar outra worktree.

## Fonte única e ordem de consulta

A fonte central é `C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/DOCUMENTACAO.md`. As cópias de planos nas outras worktrees são snapshots, não substituem a fonte viva.

1. Conferir AGENTS, raiz, branch, alterações locais e revisão operacional da própria frente.
2. Ler o índice central, a matriz de estados e o capítulo do sistema envolvido. Consultar planejamento e decisões posteriores para intenção; conferir código da cópia indicada para comportamento implementado.
3. Ler as reservas e os registros mais recentes das **três** frentes abaixo, inclusive os fechamentos no fim de arquivos históricos. Um cabeçalho antigo não supera um registro posterior.
4. Se houver conflito, informação insuficiente ou tarefa interrompida, consultar a conversa responsável em modo somente leitura, quando disponível e pertinente. Não enviar trabalho, retomar outra conversa ou assumir a tarefa por ela sem pedido específico.

## Reservas vivas: uma fonte por frente

| Responsável | Registro de reserva, andamento e conclusão |
| --- | --- |
| Principal | [STATUS_FRENTE.md](../../STATUS_FRENTE.md) |
| Frente 2 | [STATUS_FRENTE.md](C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/STATUS_FRENTE.md) |
| Frente 3 | [STATUS_FRENTE.md](C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler/STATUS_FRENTE.md) |

Cada frente escreve **somente seu próprio status**. Este índice aponta às reservas vivas, sem duplicar uma tabela central de tarefas que possa ficar desatualizada. O registro é coordenação documental, não um bloqueio técnico de arquivos.

## Antes de começar a alteração

- Após a atribuição/autorização do usuário e **antes de editar os arquivos da tarefa**, colocar a reserva no topo do próprio STATUS_FRENTE.md e registrar o início na própria revisão. O registro inicial de reserva é a primeira escrita.
- Informar ID da tarefa, responsável explícito (Principal, Frente 2 ou Frente 3), autorização, estado, objetivo, worktree/base, arquivos ou trechos envolvidos, dependências, exclusões, validação prevista e próximo passo. Reservar o serviço concreto, não um sistema inteiro sem necessidade.
- Reler as reservas das outras frentes imediatamente antes da edição. Se outra frente já assumiu o mesmo comportamento/arquivo/trecho, não duplicar o serviço nem escolher uma versão silenciosamente. Trabalho diferente no mesmo sistema só prossegue com separação clara de arquivos/trechos e integração futura explícita.
- Se houver colisão entre reservas simultâneas, pausar o trecho conflitante e pedir definição ao usuário. Releitura reduz o risco, mas não cria exclusão mútua automática.
- Interrupção, limite de uso ou ausência de atualização **não liberam** uma reserva. Registrar INTERRUPTA/AGUARDANDO, preservando responsável e próximo passo; transferência exige decisão explícita. Não declarar outra frente concluída em seu lugar.

Modelo mínimo de registro:

```text
ID / responsável / estado / data:
Autorização e objetivo:
Worktree, base e arquivos/trechos reservados:
Dependências e fora do escopo:
Validação, evidências e backup/reversão:
Próximo passo; integração e publicação:
```

## Como atualizar sem transformar plano em implementação

- Avaliar primeiro a solução comum mais simples e reaproveitável; evitar repetir estrutura, estilos ou testes pesados para cada item quando basta alterar dados/textos. Validar proporcionalmente ao risco e ao comportamento alterado.
- Decisão nova fica identificada como PROPOSTA ou APROVADA/PLANEJADA, com data, origem e responsável. Não alterar fórmulas ativas ou snapshots históricos para aparentar que já foi implementada.
- Ao implementar, atualizar a regra no capítulo responsável, seus consumidores afetados, estados e pendências relevantes. Referenciar a fórmula canônica; não reproduzi-la em vários documentos divergentes.
- Uma entrega na Frente 2/3 atualiza sua documentação, status e revisão. A Principal consolida a referência central durante integração aprovada. Se o usuário autorizar edição documental central direta, reservar os arquivos/trechos antes e limitar a escrita a essa autorização; nunca copiar código nem alterar o status alheio como consequência.
- Preservar conteúdo anterior e fazer backup proporcional. Antes de gravar, reler o trecho e verificar se mudou desde a leitura/backup; se mudou, reconciliar o acréscimo sem sobrescrever trabalho concorrente. Reverter apenas os próprios trechos, após conferir dependências posteriores.
- Separar os campos: planejado; em andamento; aplicado na origem; validado nessa versão; integrado na Principal; publicado. Teste existente não é teste executado, e texto de catálogo não implementa efeito de habilidade.
- No fechamento, marcar a reserva CONCLUÍDA e liberada ou INTERRUPTA com o motivo, listar evidências/limites e próximo passo. Integração e publicação continuam pendentes até haver ação autorizada e evidência própria. Uma nova tarefa precisa de nova reserva.

## Estado vivo curto e revisão detalhada — 04/12/2026

Complemento pedido e confirmado pelo usuário à Principal. Preserva as regras de reserva, isolamento e aprovação acima.

- **Responsabilidade de um lote:** registrar no próprio status quem conduz o conjunto até sua conclusão. Isso não reserva todos os arquivos nem autoriza implementar etapas ainda não aprovadas. A reserva de execução continua específica por tarefa/trecho; transferir responsabilidade exige decisão do usuário.
- **Em andamento:** manter no topo uma única reserva atual, com ID/responsável/autorização, etapa e avanço real, base/arquivos, dependências/exclusões, validações/evidências disponíveis, pendências/bloqueios e próximo passo. Atualizar esse bloco no avanço relevante em vez de acrescentar outro relatório de estado a cada retomada.
- **Interrompido ou aguardando:** conservar dono, contexto mínimo, ponto de parada e próximo passo. Limite de uso não conclui a tarefa nem libera sua reserva.
- **Concluído:** encerrar a reserva específica, deixando no status apenas identificação, localização da entrega, validação local ou limite relevante e situação de integração/publicação. Exemplo: `Gancho de Guerra — na Principal, validado localmente, não publicado`. A responsabilidade do lote pode continuar com etapas pendentes.
- **Histórico e evidências:** deixar regras definitivas no capítulo do sistema; comandos, tentativas, testes realmente executados, limites, backup/reversão e autorizações na revisão operacional. Relatórios de avanço antigos podem ser arquivados lá integralmente, com backup e link, sem apagar histórico. Evitar copiar o mesmo acompanhamento para protocolo, índice, plano e matriz.
- **Atualizações de localização:** uma entrega na Frente2/3 só muda para `na Principal` após integração explícita; `publicado no GitHub` exige publicação confirmada, e `produção` exige evidência da implantação correspondente. Não deduzir produção a partir do commit, do texto do catálogo ou de testes locais.

A Principal assumiu as **mecânicas das evoluções**; o acompanhamento vigente fica no [STATUS da Principal](../../STATUS_FRENTE.md#responsabilidade--evoluções-das-habilidades). A Frente2 mantém os **textos informativos do catálogo**, em sua reserva própria. São responsabilidades distintas; qualquer sobreposição nova de comportamento/arquivo/trecho deve ser tratada antes de editar. Este protocolo não espelha contagens ou progresso das três frentes: consultar seus registros vivos na tabela acima.

A fotografia inicial desta página foi arquivada na [revisão da Principal](../../REVISAO_OPERACIONAL.md#arquivo-do-status-anterior-a-p-doc-evol-20261204). Não usar fotografias históricas como reservas atuais.


## Operação neste PC de casa — 04/12/2026

O mapa vigente das duas worktrees está na seção inicial de COORDENACAO.md e AGENTS.md. A documentação central pertence à Principal de casa, com a Frente2 sincronizada na mesma versão76fee44. Aplicar a comparação de três vias contra a base comum: alterações apenas na Frente2 entram diretamente e são testadas; alterações independentes compatíveis são combinadas; decisões de intenção/funcionamento incompatíveis são apresentadas ao usuário. Uma diferença entre origem atualizada e destino ainda original não exige nova confirmação da mesma integração autorizada.

Cada frente atualiza o próprio status/revisão e o capítulo correspondente em sua cópia por tarefa, incluindo base, arquivos/trechos, testes e conclusão. A Principal consolida esses registros na integração. As referências às três frentes do serviço abaixo/acima são históricas para este host. A sincronização contínua de arquivos entre conversas não foi criada.
