# Chaos Crawl — Frente 3

Atualizado em **04/12/2026**. Worktree `329d/dungeon-crawler`, branch `codex/chaos-frente-3`, base `6ecff3d` com alterações locais.

## Responsabilidade e regra de consulta

**Frente 3:** aparências e animações atribuídas nesta conversa. **Principal:** integração e manutenção das regras ativas. Uma próxima etapa só começa dentro de seu escopo aprovado.

A [documentação oficial](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/DOCUMENTACAO.md) e o [protocolo de alteração](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/docs/referencia/COORDENACAO_DE_TRABALHOS.md) são as fontes vigentes. Consultar as reservas das três frentes antes de propor ou editar; este arquivo registra somente o estado desta frente.

## Última tarefa — F3-APLICAR-GOBLIN-20261204 / CONCLUÍDA

Goblin Aventureiro B Esguio aplicado ao jogo desta worktree: seleção, partida, inventário e retrato, com o módulo pronto e25armas. Validado localmente nos quatro consumidores,3.456poses das outras48aparências preservadas e quatro regressões aprovadas;limite:navegador nativo não conferido. Reserva encerrada. [Abrir jogo](index.html);backup,evidências e reversão no [fechamento](REVISAO_OPERACIONAL.md#f3-aplicar-goblin-20261204--conclusão).

## Entregas na origem

| Entrega | Estado nesta worktree |
| --- | --- |
| Humano — Aventureiro, Guardião, Elementalista, Alquimista, Berserker, Curandeiro e Ferreiro | Arte/animações completas e validadas localmente, ligadas ao jogo desta frente. |
| Humano — Estudioso, Monge e Acumulador | Arte/animações completas e validadas localmente; módulos e prévias isolados. |
| Goblin B Esguio — dez trajes | Prévias estáticas aprovadas pelo usuário; não equivalem a dez classes animadas. [Prancha](previews/races/goblin-classes-20261204/dez-classes-goblin.png). |
| Goblin Aventureiro | Arte/animações completas e validadas localmente, oito direções/oito quadros laterais/25 armas; ativas no jogo desta frente. [Prévia](previews/races/goblin-explorer/index.html) e [fontes/limites](assets/characters/goblin-explorer/README.md). |
| Goblin — outras nove classes | Trajes aprovados; animações não iniciadas. |

Prévias dos humanos isolados: [Estudioso](previews/classes/scholar-librarian/index.html), [Monge](previews/classes/monk-ascetic/index.html), [Acumulador](previews/classes/accumulator-runestones/index.html). Testes anteriores estão registrados nas entregas e na revisão; esta atualização documental não reexecutou gameplay ou animações. Conferência nativa de navegador e avaliação final de naturalidade permanecem limites das entregas artísticas.

## Integração e pendências

A Principal registrou `P-INTEGRACAO-F23-20261204` como concluída na leitura final de04/12/2026, incluindo Humano/Ferreiro,Estudioso,Monge,Acumulador e Goblin/Aventureiro em seus consumidores. Consultar o [status responsável](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/STATUS_FRENTE.md) para evidências daquela integração. Esta tarefa aplicou somente Goblin/Aventureiro na origem e não sincronizou regras/código de volta. Nenhum commit/push nesta tarefa.

Pendência técnica identificada: renderers/preparadores/testes repetidos devem ser avaliados para reuso comum antes de ampliar as próximas aparências. Refatoração geral não iniciada por esta aplicação; o Goblin usa o módulo pronto e o mesmo padrão de cadastro adotado na Principal, sem novo renderer.

Próximo passo desta frente: usuário testar Goblin + Aventureiro no index.html desta worktree e definir próximo escopo. As outras nove classes Goblin permanecem apenas trajes aprovados. Nenhuma implementação em andamento aqui.

## Histórico e evidências

Os acompanhamentos antigos foram preservados integralmente no [arquivo do status anterior](REVISAO_OPERACIONAL.md#arquivo-integral-do-status-anterior-a-f3-doc-status-20261204). Datas, testes, autorizações, backups e reversões detalhadas ficam na [revisão operacional](REVISAO_OPERACIONAL.md). Cabeçalhos antigos ali descrevem etapas históricas e não substituem este estado.
