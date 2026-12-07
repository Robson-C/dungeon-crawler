# Guia para preencher a referência interna

[Índice geral](../../DOCUMENTACAO.md)

> **Manutenção vigente — 04/12/2026:** antes de alterar, seguir o [protocolo de reserva e atualização entre frentes](COORDENACAO_DE_TRABALHOS.md). Consultar os três status, registrar responsável/escopo no próprio registro e preservar tarefas já assumidas. As seções abaixo também conservam o histórico do preenchimento inicial; não são novas atribuições de trabalho.

## Objetivo e limites

O usuário pediu primeiro a estrutura, depois o preenchimento por outro modelo e uma revisão final nesta conversa. Esta entrega prepara o trabalho: não contém a auditoria completa nem autoriza mudanças funcionais.

Na etapa de preenchimento atribuída pelo usuário, editar apenas documentação da worktree autorizada. Não alterar código, arte, testes ou fórmulas; não integrar frentes, gerar sprites, publicar ou delegar trabalho automaticamente. Uma inconsistência encontrada deve virar registro, não correção silenciosa. As instruções de AGENTS.md continuam valendo.

## Antes de preencher

1. Ler AGENTS.md e REVISAO_OPERACIONAL.md; conferir raiz, branch, HEAD e git status. Identificar também as mudanças sem commit: o HEAD sozinho não descreve a versão real.
2. Ler o planejamento central e os três STATUS_FRENTE.md, localizados em COORDENACAO.md. Consultar outras worktrees somente para leitura. Se alguma estiver inacessível, registrar a limitação.
3. Preservar o trabalho existente e fazer backup proporcional dos documentos que serão editados. Registrar início e escopo no próprio status/revisão.
4. Inventariar scripts carregados, dados, telas, ferramentas e testes. O índice é inicial: se faltar um sistema, acrescentar a página documental e o link correspondente, sem criar uma funcionalidade.

## Ordem de preenchimento

1. Levantamento: páginas 01 e 14, com lista dos sistemas e mapa dos arquivos responsáveis.
2. Base comum: 02, 03 e 12 (atributos, combate e tempo).
3. Personagem e escolhas: 04 e 05 (origens, títulos, habilidades).
4. Objetos e mundo: 06 a 10 (itens, inventário, inimigos, andares e progressão).
5. Apresentação: 11 e 13 (interface e arte).
6. Consolidação: mapa de interações, glossário, pendências e conferência de todos os links.

Pode ser necessário voltar a uma página após descobrir uma dependência. Não inventar valores para terminar uma seção.

## Como escrever cada página

- Começar pelo comportamento visível ao jogador. Depois explicar regras, cálculos e implementação.
- Usar os nomes exibidos no jogo e indicar o ID interno quando isso ajudar a localizar o código.
- Registrar arquivo e nome de função/constante; números de linha podem complementar, mas mudam com edições.
- Fórmula compartilhada tem uma página responsável. Nas outras, usar um link e descrever apenas o modificador específico.
- Diferenciar valor base, bônus, total derivado, valor atual e limite; registrar unidades e quando o valor é calculado.
- Incluir casos de borda: recurso insuficiente, zero, limites, morte, cancelamento, troca de equipamento/andar e efeitos simultâneos, quando pertinentes.
- Tratar ausência como informação verificável. Usar AUSÊNCIA CONFIRMADA com a busca realizada, ou NÃO CONFERIDA quando não houver evidência suficiente.
- Se um tópico não se aplica, registrar isso com o motivo; não deixar uma lacuna ambígua.

## Código, decisões e versões diferentes

O código da Principal é a evidência do comportamento implementado nessa cópia, não prova de que o comportamento esteja correto ou aprovado. O planejamento registra a intenção. Se houver divergência, documentar ambos e a decisão pendente.

Decisões posteriores podem superar trechos históricos na mesma página. Conferir a sequência e citar a seção vigente. Não modificar snapshots históricos para simular concordância. Distinguir cada funcionalidade pronta na origem, integrada na Principal e publicada; consultar os registros reais, não apenas nomes de branches.

O conteúdo de outras frentes pode mudar durante o preenchimento. Registrar data/base da leitura e reconferir antes da entrega. Se houver mudança material, apontar quais páginas precisam de nova conferência.

## Evidência e validação

Ler um teste não equivale a executá-lo. Citar o teste como cobertura existente e registrar separadamente qualquer execução, base, comando, resultado e limitação. Não executar testes que reescrevam assets/saídas sem avaliar o escopo. Para esta documentação, priorizar leitura do código, rastreamento das chamadas e conferência de links.

Não declarar equilíbrio comprovado por uma fórmula correta, nem visual conferido por um teste de lógica. Navegador e controle do PC seguem as restrições do projeto.

## Passagem ao revisor

Ao terminar cada página, marcar PREENCHIDA, AGUARDA REVISÃO e atualizar o índice. Não marcar REVISADA em nome do próximo modelo. Ao entregar o conjunto:

- Listar páginas preenchidas, incompletas e situações não verificadas.
- Consolidar divergências e decisões em PENDENCIAS.md, sem solucioná-las implicitamente.
- Registrar base, arquivos alterados, verificações feitas, limitações e reversão no status/revisão próprios.
- Deixar REVISAO_FINAL.md para a conferência posterior, distinguindo auto-checagem de revisão final.

## Texto sugerido para o próximo modelo

> Preencha a referência interna a partir de DOCUMENTACAO.md e deste guia. Confira o código real da Principal, as instruções e o planejamento; distinga implementado, planejado e existente somente em outras frentes. Edite apenas a documentação autorizada. Não altere o jogo nem integre/publice mudanças. Registre dúvidas e divergências sem inventar regras. Ao concluir, deixe as páginas como preenchidas, aguardando revisão, com fontes e limitações para a conferência final.

## Estado desta passagem — 02/12/2026

Preenchimento das 14 páginas e complementos entregue por leitura estática; todas aguardam revisão final. O texto acima permanece como método de manutenção. Não confundir a validação de links/preservação desta etapa com a revisão externa de conteúdo no roteiro REVISAO_FINAL.md. Pendências registradas, nenhuma corrigida no jogo.


## Fechamento da revisão — 03/12/2026

A passagem acima registra o estado de 02/12. A revisão posterior foi concluída, com correções documentais autorizadas e diagnósticos locais dirigidos. Consultar [REVISAO_FINAL.md](REVISAO_FINAL.md) para cobertura, resultados e limites. A referência está revisada com limitações; P01 (baús/Fantasma) foi resolvido em etapa funcional posterior autorizada e testada em 03/12; P11 (rotas de dano/Gelo) continua aberto.


## Manutenção da referência consolidada — 03/12/2026

A referência foi ampliada para consulta por sistema e por cópia. Começar pela matriz ESTADO_DOS_SISTEMAS: separar implementação/ativação, validação, integração e publicação. Usar CATALOGOS_ATIVOS para IDs/efeitos/tabelas e manter as fórmulas nas páginas responsáveis. O mapa mostra quem lê/escreve e quais efeitos atravessam uma fronteira; atualizar junto com a regra.

Antes de declarar uma entrega concluída, verificar fontes e símbolos reais da cópia, não somente o status. Confirmar que o código está carregado no fluxo, que os consumidores relevantes foram considerados e que a versão de teste é a mesma. Se a origem ainda está em andamento, registrar código aplicado em andamento; não promover a “pronto para integrar”. Quando uma frente avançar durante a consulta, registrar a última leitura datada sem alterar os arquivos daquela frente.

Um cabeçalho de “revisada” vale para a documentação daquela fotografia, não eternamente para o código. Após implementação posterior, atualizar estado/regra/teste afetados e preservar o parecer histórico. A consolidação atual não executou integração, publicação ou mudanças do jogo.


## Reafirmação de07/12/2026 — documentação como guia atual

A cada mudança, conferir código consumidor, atualizar diretamente a tabela atual/pendência e capítulo responsável, e só então registrar o histórico. Avisos novos no topo não bastam quando a tabela ainda diz que uma entrega atual está faltando. Conservar planos futuros identificados e evidências passadas datadas/arquivadas; manter links ao estado vigente. Confirmar publicação pelo recibo/remoto, e integração por cópia; um snapshot antigo das frentes não representa código atual em outro PC. Descrições de catálogo não comprovam efeitos implementados (exemplo: Cura evoluída, planejada+50%regen/5s, ainda sem buff no código em07/12).
