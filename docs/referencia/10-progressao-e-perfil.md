## Ranking e recordes — estado de07/12/2026

`titles.js/createTitleProgress` guarda títulos e campos reservados; `finishRun` encerra e recompensa. Ainda não há ranking/histórico persistente de partidas. [Ranking, recordes e fim de partida](../planejamento/PROXIMOS_FLUXOS_20261207.md#1-ranking-recordes-e-fim-de-partida) aceitos como plano; âmbito local/online e critérios ainda a decidir. Regras10×10/Poder e perfil atual foram publicadas no conjunto06/12; resolução50%é posterior e local. Sem retomada de run criada.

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

unlockedRaces/unlockedClasses são campos reservados sem portão de seleção; todas as origens disponíveis nesta cópia podem ser usadas desde já. Não existe retomada de run nem campo de recorde persistente no perfil atual. As 10 raças/classes e a revisão para Poder constam do conjunto publicado em06/12; as próximas alterações do perfil/ranking continuam planejadas.

## Fontes e cobertura disponível

- [game.js](../../game.js): calculateEnemyExperience, gainExperience, chooseLevelUpAttribute, calculateRunScore e finishRun.
- [titles.js](../../titles.js): titleCatalog, titleScoreBands e createTitleProgress.
- [title-view.js](../../title-view.js): createTitleView.

Testes relacionados (execuções da integração atual discriminadas no parecer): [niveis.cjs](../../validation/niveis.cjs), [pontuacao.cjs](../../validation/pontuacao.cjs), [titulos-integracao.cjs](../../validation/titulos-integracao.cjs), [fim-partida-titulos.cjs](../../validation/fim-partida-titulos.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.
