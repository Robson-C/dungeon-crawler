> HISTÓRICO SUPERADO: interface/armazenamento anteriores ao painel tabela e IndexedDB. Regras vigentes em [README](README.md).

> **Estado vigente após alteração aprovada — 10/12/2026:** [novas placas e cabeçalho simplificado](../arte/ranking-placas-20261210/README.md). Título Ranking dentro do painel esquerdo, sem placa grande superior; só Voltar abaixo, Exportar/Importar retirados da interface. APIs e registros do modelo preservados, avisos não indicam mais exportação. Esta entrega supera as descrições/composições anteriores desses controles; demais funcionalidades continuam como documentadas. Aplicado somente na Principal local, sem publicação/sync.

## Layout e idiomas vigentes — 10/12/2026

A tela de consulta agora usa agrupamento compacto e sete idiomas, com rótulos separados da arte e tradução dos snapshots somente na exibição. [Contrato atual, arquivos e validação](layout-idiomas-20261210/README.md). Ativo apenas na Principal local, sem publicação/sync; regras e dados preservados. O restante deste documento registra o modelo funcional e suas entregas anteriores. Notas de organização/idioma somente planejados abaixo são históricas e foram superadas.

# Ranking pessoal — funcionamento e entrega

Evidência registrada: 10/12/2026 — Principal local, base publicada b91ced1 mais carregamento local já aprovado. Pedido explícito: implementar ranking pessoal com pontuação, profundidade e histórico seguindo o estilo do menu. Implementado e testado localmente; sem commit, push ou sincronização às frentes por esta entrega.

## Interface

O botão Ranking do menu abre “Registros da masmorra”, na largura/altura padrão do menu/criação, reaproveitando o cenário e os dois painéis esculpidos da arte das instruções, título/controles em placas e fonte Lora. O menu usa a placa completa creation-selector-plaque, alinhada em tamanho/largura à do Catálogo, com foco/hover limitados ao seu contorno. Três abas: Pontuação (50 melhores), Profundidade (50 maiores andares) e Histórico (30 mais recentes). Cada linha mostra posição ou data, raça/classe, título, andar e pontos. Clique seleciona a build; lista e detalhes têm rolagem independente dentro dos painéis à esquerda/direita; posições e fontes acompanham proporcionalmente o cenário, mantendo as dimensões padrão do jogo. Voltar e Escape retornam ao menu. Navegação das abas aceita clique, teclado, setas, Home e End.

Detalhes: raça, classe, título, data/hora local, nível, pontos separados por origem, andar, inimigos derrotados, recordes da combinação, atributos finais, equipamentos por slot com nível/raridade/dano/base/extras/habilidade e habilidades nos slots (incluindo slots vazios/iniciais). Mostra seed e identificador das regras para consulta. O retrato reaproveita o estático da combinação; não solicita suas animações. Valores exibidos usam inteiros arredondados para baixo, sem modificar cálculos de combate.

A tela de morte mostra recordes de pontuação e profundidade, gerais e daquela combinação de raça/classe. A primeira conclusão estabelece os primeiros recordes, mesmo em pontuação zero/andar1. Igualar valor não é novo recorde; desempates alteram posição, não o máximo numérico. Card de morte permite rolagem para que os avisos não escondam ações. A run não é recuperada, nem concede benefício permanente pelo ranking.

## Critérios e retenção

Pontuação existente preservada: 100 por andar avançado (`maxDepth - 1`), 10 × andar de cada inimigo derrotado, mais saldo de Pérolas de Mana × 1 (exibido como pontos por vendas). O ranking não adiciona penalidade por tempo. Profundidade usa o maior andar alcançado, não a quantidade de andares limpos.

- Pontuação: total decrescente → andar decrescente → inimigos derrotados decrescente.
- Profundidade: andar decrescente → total decrescente → inimigos derrotados decrescente.
- Empate completo nos rankings mantém a primeira partida registrada. Histórico é por data de término decrescente; empate de data prioriza a mais recentemente registrada.

Persistem a união dos 50 resultados por pontos, 50 por profundidade, 30 recentes e o melhor resultado por cada um dos dois critérios de cada combinação. Uma partida pode pertencer a vários grupos e é armazenada uma vez. Com 100 combinações, até330 registros únicos. Mesmo após sair das listas visíveis, os campeões por combinação continuam guardados e alimentam os recordes no detalhe de uma partida dessa combinação. Não há filtro adicional por raça/classe nesta entrega.

## Registro e interação com o jogo

`beginPreparedRun` gera um identificador e limpa o recibo de ranking da run somente depois do carregamento concluir. `finishRun` calcula o resultado existente, copia a build final e registra uma vez antes de limpar habilidades/efeitos. Chamadas repetidas de morte não geram outro registro. Só uma run encerrada entra; fechar aba/menu ou escolher personagem não registra partida incompleta. Dados históricos não eram salvos nas versões anteriores e não podem ser recuperados retroativamente.

`skillTestMode` exclui a run inteira do ranking e do histórico, inclusive de recordes, com aviso na morte. Não muda a regra anterior de títulos por esse modo. O snapshot inclui os atributos efetivos finais (incluindo bônus temporários ainda ativos naquele instante), resistências efetivas, sete destinos de equipamento para Goblin e seis habilidades para Estudioso. Dados são cópias: mover/reforjar itens depois não reescreve a build registrada. Guarda nomes/textos de status da época, não recalcula estatísticas usando catálogo futuro. Não inclui mochila inteira, replay, eventos de combate nem personagem ressuscitável.

O `finishRun` continua responsável por pontuação e títulos; `titles.js`/`chaos-crawl.profile` e seus dados permanecem intactos. Ranking não escreve em perfil, não importa títulos/desbloqueios nem altera raça/classe/combate. Módulo de carregamento e seus30s permanecem; a fila é cancelada pela morte como antes.

## Armazenamento e transporte entre PCs

`ranking.js/createPersonalRanking` usa localStorage em `chaos-crawl.personal-ranking`, envelope `kind: chaos-crawl.personal-ranking`, `version: 1`. Não depende de servidor, conta, CDN, bibliotecas ou rede para salvar resultados. Dados pertencem ao navegador/perfil/origem usados. Site GitHub Pages e index local, browsers/perfis diferentes e PCs diferentes não compartilham automaticamente localStorage. Não há sincronização ao vivo entre abas; exportar/importar é o transporte desta versão.

Exportar baixa JSON contendo só os registros retidos. Importar lê no próprio navegador, valida e combina com os existentes. Arquivo: até8MiB,330registros, IDs únicos e versões conhecidas; valida datas ISO, números seguros inteiros, origens, slots, limites de textos/listas e coerência da soma/andares da pontuação. Build limitada a6000caracteres serializados para manter exportação limitada e reimportável. Não executa HTML: textos importados são mostrados via textContent; caminhos de imagens vêm do mapa local aprovado.

Mesma partida/mesmo ID e conteúdo é ignorada como duplicata. Mesmo ID com conteúdo diferente recusa a importação inteira, preservando o conjunto local. Conteúdo inválido/versão futura também é recusado antes de alterar registros. Novas partidas válidas entram, depois os limites de retenção se aplicam. O aviso informa quantas eram novas antes da retenção; não promete guardar resultados que ficaram fora de todos os grupos. Não há envio de dados a serviços externos nem validação antitrapaça: são recordes pessoais, e JSON editado coerente pode ser importado.

Se localStorage estiver indisponível/sem espaço, os resultados continuam na memória da sessão e podem ser exportados; avisos deixam claro que não foram salvos. Nova gravação posterior bem-sucedida pode persistir o conjunto. Se dados previamente salvos estiverem corrompidos/incompatíveis, ficam preservados sem sobrescrita e a sessão opera em leitura protegida, exportando resultados novos se necessário. Não há exclusão/restauração automática de dados ilegíveis nem migração silenciosa de versão futura. Limpar os dados do navegador pode remover o ranking salvo; exportações são a cópia portátil.

## Arquivos e validação

- `ranking.js`: validação, retenção, ordenação, recordes, persistência e combinação de exportações.
- `ranking-view.js`/`ranking.css`: menu/abas, lista/detalhes, recordes de morte e importação/exportação.
- `game.js`: snapshot e fechamento único; `index.html`: imports e seção nova.
- `validation/ranking.cjs`: critérios/empates, limites, retenção de combinação, cópia imutável, reload, deduplicação, importação atômica, falta de espaço, dados ilegíveis e perfil de títulos intocado.
- `validation/ranking-integracao.cjs`: scripts reais com DOM simulado e prontidão de arte isolada, morte/score/build/Goblin/Estudioso, 100 combinações encerradas, modo teste, menu/abas/detalhes/voltar, exportação e importação válidas/inválidas.
- Regressões desta entrega: `character-loading.cjs`, `performance-monitor-integracao.cjs`, pacote `character-resolution-package.cjs`, sintaxe do entrypoint e diff-check. Teste do monitor usa ID fixo somente na fixture para comparar duas runs; IDs de produção continuam únicos. Não foi declarada verde a bateria histórica inteira de combate/arte.

Testes de DOM/cache não certificam layout, download físico no navegador ou persistência em um browser nativo. Tentativa de navegador interno retornou “Local browser access is unavailable for this chat”; nenhum navegador externo ou controle de PC utilizado. Conferência visual e aceitação no jogo permanecem pendentes. Detalhes quantitativos em [validation.json](validation.json).

## Continuidade e reversão

Backup seletivo antes desta tarefa: `codex-backups/ranking-pessoal-20261210` no Git privado da Principal, com `base.json`. Ele preserva também as alterações de carregamento anteriores; não restaurar cegamente HEAD b91ced1 porque apagaria trabalho já aprovado. Reversão consiste em retirar imports/elementos do ranking e os trechos de snapshot/início/fim, restaurando só arquivos/trechos da reserva após conferir mudanças posteriores. Arquivos pessoais exportados e localStorage não devem ser apagados como reversão.

Estado funcional: Principal local. Frentes2/3 consultadas somente por leitura, sem sincronização, mensagens ou edição. Publicação depende de pedido próprio. Ranking público online, comparação entre versões com temporadas, seleção de combinação diretamente pelo ranking e melhorias do inventário não são implementados nesta entrega. Próximo serviço solicitado: inventário, a propor com escopo próprio.

## Correção visual aprovada — 10/12/2026

Aplicada após as capturas do usuário: saiu o fundo com o menu/logotipo e os botões Jogar/Instruções visíveis; o ranking usa a arte text-free das instruções, com placa de título e painéis esculpidos. Botão do menu com placa inteira; abas, Voltar, Exportar e Importar com placas. Lista dentro do painel esquerdo e detalhes no direito, sem retângulo opaco avulso. Anterior/contador/Próxima das instruções receberam três placas alinhadas e textos centralizados; indisponível mantém placa com menor saturação/opacidade. Assets aprovados foram reutilizados, sem regeneração de arte.

Arquivos desta correção: ranking.css, apresentação textual/agrupamento de valores em ranking-view.js, título/Voltar em index.html e instructions.css. Dados, persistência, ordenação e navegação mantidos; ranking.js/game.js/instructions.js/instructions-content.js conferidos por hash contra o início desta etapa. Testes de ranking e suas100combinações aprovados; asserçõesDOM existentes de instruções passaram7tópicos/17páginas por execução adaptada em memória à entrada assíncrona. Composições Canvas antigas de instruções não foram regeneradas nem usadas como prova da correção visual. Nove controles medidos com Lora cabem nos limites de referência; não é renderização CSS nativa. [Recibo](visual-20261210.json).

Manifesto jogável regenerado:903arquivos/165.103.870bytes. O teste de pacote completo anterior permanece histórico da implementação do ranking; não foi repetido por esta alteração visual. Navegador interno indisponível na tentativa atual; conferência visual nativa ainda pendente. Backup desta correção em codex-backups/ranking-instrucoes-visual-20261210 no Git privado, preservando o estado local anterior. Sem commit/push/sync. Reverter apenas estes trechos visuais, sem retirar o ranking ou o carregamento já aprovados nem apagar dados pessoais.

## Botões do menu — referência Instruções, 10/12/2026

A correção posterior aprovada substituiu somente as artes de Catálogo e Ranking no menu por duas placas próprias no padrão de Instruções, com rachaduras diferentes. [Fonte atual, prompts e comparação](../arte/menu-botoes-20261210/README.md). Jogar/Instruções/fundo original e demais telas preservados por hashes. O uso anterior de creation-selector-plaque no botão Ranking é histórico, não a configuração atual. Aplicado localmente, sem publicação; CSS nativo pendente porque o navegador interno está indisponível.


## Histórico: organização planejada e depois executada em 10/12/2026

A organização do detalhe da partida (resumo ao lado do herói, atributos em grupos e equipamentos em grade) e a tradução em sete idiomas estão descritas em [RANKING_LAYOUT_IDIOMAS_20261210](../planejamento/RANKING_LAYOUT_IDIOMAS_20261210.md). O plano foi executado localmente na etapa seguinte: [layout e idiomas atuais](layout-idiomas-20261210/README.md). O menu e suas configurações permanecem como antes; o ranking agora lê a mesma escolha de idioma.
