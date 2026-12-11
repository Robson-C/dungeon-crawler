## Ranking preenchido para testes e escala revista — Principal local,10/12/2026

[Regra vigente e limites](../ranking/amostra-testes-20261210/README.md):15registros fictícios habilitados por padrão e misturados aos reais por autorização explícita; lote/marcador estáveis, sem duplicação ou títulos. IndexedDBv2 preserva runs e acrescenta metadata; limpeza seletiva preparada, ainda não ativada nos perfis do jogador. Retratos rosto/busto, tabela e ícones maiores, nomes sem reticências, plural corrigido e7idiomas. Testes locais passaram; Canvas100retratos/PT/DE inspecionado. Navegador interno indisponível nesta alteração, portanto visual/upgrade nativos atuais aguardam conferência. Sem sync/publicação. **Retirar/desativar o lote antes da versão definitiva**, conforme procedimento vinculado.

## Ranking tabela e IndexedDB5.000 — Principal local,10/12/2026

[Contrato vigente](../ranking/README.md) · [Entrega e testes](../ranking/indexeddb-5000-20261210/README.md). Tabela única, cabeçalhos Pontos/Andar/Data com duas ordens, cinco linhas/página e resumo inferior completo11stats, ícones reais e ficha completa. IndexedDB até5.000snapshots; protege recordes e completa com recentes. Migração do protótipo dispensada explicitamente. Sete idiomas; textos separados da arte. Node/DOM/100combinações e IndexedDB nativo5.003inserções/reabertura/concorrência passaram; navegador interno voltou a funcionar. Ativo só nesta Principal, sem sync/publicação. Os registros anteriores de abas,50/50/30, chave localStorage do ranking e navegador indisponível são históricos superados para esta superfície. A retomada acrescentou serial privado para desempates e corrigiu importação interna atômica; testes locais finais passaram, repetição nativa desses dois ajustes ficou bloqueada pela indisponibilidade posterior do navegador. Detalhes na entrega vinculada.

## Histórico — placas e ranking anterior ao painel tabela,10/12/2026

[Contrato vigente e evidências](../arte/ranking-placas-20261210/README.md): basalto com textura integral nítida, cantos chanfrados e seleção dourada; título Ranking dentro do painel esquerdo e só Voltar abaixo. Exportar/Importar removidos da interface, registros/modelo preservados. Sete idiomas ativos, texto HTML separado das imagens. [Padrão de arte aprovado](../arte/PADRAO_BOTOES_20261210.md) aplicado somente ao ranking; outras telas aguardam etapa própria. Validado localmente, sem sync/publicação; navegador interno indisponível para conferência visual nativa.

## Histórico — primeira organização traduzida do ranking,10/12/2026

[Contrato atual e evidências](../ranking/layout-idiomas-20261210/README.md): detalhe com pontuação ao lado do herói, atributos/resistências em grupos, equipamentos e habilidades em grade. Tela de ranking usa os sete idiomas escolhidos no menu, com texto HTML separado da arte. Nomes/efeitos são traduzidos só na exibição; históricos, cálculos e JSON preservados. Ativo/testado localmente, sem publicação/sync; visual nativo e revisão por falantes nativos pendentes. Plano RANKING_LAYOUT_IDIOMAS_20261210 executado nesta etapa. Outras telas (criação/jogo/catálogo/instruções/morte) ainda não traduzidas.

## Ranking pessoal — ativo localmente em10/12/2026

[Contrato e entrega](../ranking/README.md):5.000snapshots em IndexedDB, tabela com pontos/andar/data, recordes gerais/combinação,11stats e ficha completa. Só runs encerradas, modo teste excluído, sem migração do protótipo. Ativo na Principal local e validado também no navegador interno; sem publicação/sync. Não permite retomar a run.

# Progressão, pontuação e persistência

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## XP e nível

Cada nível exige 1000 XP. Morte inimiga gera base inteira uniforme 70–130, multiplicada por `1,2^(nívelInimigo−nívelHerói)`, para baixo com correção 1e−9 de ruído, limitada 10–300. RNG de XP deriva seed e não desloca loot. dropRolled garante recompensa única. Nível do inimigo normalmente é andar.

A cada 1000 XP consome esse montante, sobe nível e concede dois pontos. Pode acumular níveis; diálogo pausa até gastar em Força/Poder/Vigor/Vontade. Valores da escolha excluem contribuição equipada, preservando origem/título e pontos próprios. Efetivos continuam no personagem. Vigor/Vontade alteram recursos conforme [base](02-atributos-e-recursos.md).

## Pontuação e término

`total=(profundidadeMáxima−1)×100 + soma(10×andar de cada morte) + Pérolas atuais`. Chefe conta uma morte; vantagem extra é loot. Venda rende 1/2/3 Pérolas. finishRun fixa resultado/recibo, encerra ações e abre resumo. Exemplo: morto no andar 2, uma morte no 1 e saldo 2: 100+10+2=112. Profundidade 2 não é 200 pontos de descida.

## Títulos e perfil

Trinta títulos: faixas 0–500 (5), 501–1000 (5), 1001–3000 (10), 3001+ (10). Ao terminar, sorteio uniforme de um ainda bloqueado da faixa atingida. Esgotada não migra. Selecionado concede efeitos na próxima partida; catálogo integral em titleCatalog e tela de títulos.

Persistência confirmada: localStorage, chave chaos-crawl.profile, version 1. Campos unlockedTitles, selectedTitle, unlockedRaces, unlockedClasses. Últimos dois são reservas, não bloqueiam origens atuais. Não há seed/personagem ativo/mochila/XP da run/recorde numérico nesse formato.

IDs de títulos inválidos/desconhecidos são filtrados; selecionado precisa estar desbloqueado. Versão incompatível ou JSON/leitura inválido deixa armazenamento sem gravação, preservando original; falha de escrita retorna status sem destruir estrutura em memória. Seleção é gravada só junto da conclusão. WeakMap evita recompensar duas vezes o mesmo objeto de resultado.

## Ausências e planejado

Não foi encontrado salvamento/retomada de run em startRun/finishRun ou perfil: recarregar não restaura a partida. Não se declara leaderboard persistente sem campo ou fluxo correspondente. Recorde pessoal é objetivo de design; desbloqueios graduais de raça/classe continuam futuros. Dados persistidos por arquivo local podem depender do contexto de armazenamento do navegador, não testado nesta etapa.

## Interações e fronteira de persistência

| Fluxo | Consome/lê | Escreve/aciona |
| --- | --- | --- |
| Derrota única | Nível do inimigo e nível atual do herói, RNG próprio | XP e pontos da morte; loot é sorteio separado |
| XP atinge limiar | 1000 por nível | Nível e dois pontos; abre a única pausa deliberada da run viva |
| Escolha de atributo | Um ponto pendente | Atributo próprio, capacidade/atual e Armadura conforme Vigor; retoma após gastar todos |
| Venda | Instância do item e raridade | Saldo da run; o saldo entra no resultado final |
| Término | Profundidade, mortes e saldo | Resultado imutável/recibo e sorteio de título da faixa |
| Próxima criação | selectedTitle desbloqueado do perfil | Bônus uma vez no novo herói; não altera a run encerrada |

XP adicional no mesmo golpe/efeito pode abrir a distribuição e interromper a continuação naquele passo; o tempo de decisão não é cobrado ao voltar. Dois pontos não significam avanço automático de todos os atributos. O painel de distribuição mostra valores próprios sem o equipamento; atributos efetivos de combate continuam incluindo os itens.

Desbloquear todos os títulos de uma faixa esgota a recompensa dessa faixa; não avança nem sorteia uma faixa inferior automaticamente. Trocar a seleção de título muda memória do perfil, mas a gravação atual ocorre só ao concluir uma run. Falha de armazenamento não altera o cálculo da pontuação; não inventar um servidor de resultados ou salvar o personagem em localStorage.

unlockedRaces/unlockedClasses são campos reservados sem portão de seleção; todas as origens disponíveis nesta cópia podem ser usadas desde já. Não existe retomada de run; recordes persistem agora no IndexedDB próprio do ranking, fora do perfil de títulos. As 10 raças/classes e a revisão para Poder constam do conjunto publicado em06/12; o ranking pessoal10/12é local; serviços online continuam planejados.

## Fontes e cobertura disponível

- [game.js](../../game.js): calculateEnemyExperience, gainExperience, chooseLevelUpAttribute, calculateRunScore e finishRun.
- [titles.js](../../titles.js): titleCatalog, titleScoreBands e createTitleProgress.
- [title-view.js](../../title-view.js): createTitleView.

Testes relacionados (execuções da integração atual discriminadas no parecer): [niveis.cjs](../../validation/niveis.cjs), [pontuacao.cjs](../../validation/pontuacao.cjs), [titulos-integracao.cjs](../../validation/titulos-integracao.cjs), [fim-partida-titulos.cjs](../../validation/fim-partida-titulos.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.
