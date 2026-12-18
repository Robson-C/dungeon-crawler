# Tempo, simulação e estados da partida

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Regra do relógio

**14/12/2026 · Principal local.** A janela de [regeneração em combate](02-atributos-e-recursos.md) usa o relógio da simulação. O prazo acompanha o herói entre andares. A escolha de atributos congela o tempo restante. O inventário e a perda de foco mantêm a contagem. A nova partida começa com `combatUntil = 0`.

Unidade de efeitos periódicos: **1 pulso = 0,5 s (500 ms)**. Nas descrições, dano por pulso é o aplicado a cada intervalo, não dano por segundo. A padronização textual da Frente2 não muda o relógio da simulação nem seus passos internos; os identificadores pcMs/durationPC continuam internos.

Na partida viva a única pausa deliberada é a distribuição de pontos ao subir de nível. Inventário, escolha de habilidade, mira, blur e aba oculta não interrompem mundo. Menu fora da partida e morte encerram/param relógio da run.

gameTime é tempo simulado em ms. advanceGameClock usa timestamp monotônico, acumula atraso, processa passos≤50 ms e máximo 1200 passos/callback. Sobra fica em simulationDebtMs e é retomada; não concede apenas regeneração descartando dano acumulado.

RAF pinta quando documento visível; timer de fundo 250 ms processa sem foco ou com dívida. Ambos compartilham a referência anterior e clockGeneration evita callbacks antigos. Navegador pode suspender processo: o código recupera atraso ao retornar, sem garantir execução física durante suspensão.

## Ordem do passo

1. Expirar números, aplicar dívida/passivas; se morreu, encerrar antes de novos efeitos.
2. Veneno passivo do Alquimista; retornar se abriu nível.
3. Ordem do jogador, baús, deslocamento/stride, coleta e eventual descida.
4. Acerto/estado de golpe; habilidades e eventos agendados.
5. IA/ataques inimigos; regeneração.
6. Iniciar golpe pendente se cadência permitir.

Checagens de morte/pausa nos trechos tornam a ordem relevante. Dívida letal é processada antes de um veneno matar inimigo e abrir pausa de nível. Não tratar tudo no mesmo timestamp como intercambiável.

## Pausa e ciclo de vida

Nível aberto descarta atraso pendente e referência; fechar retoma sem cobrar tempo escolhendo. Efeitos/recargas em gameTime congelam. Inventário captura entrada, conservando ordem anterior/perigos.

startRun invalida callbacks antigos, limpa efeitos/recargas, cria jogador/seed/inventário e zera tempo/regen/cadência. enterFloor conserva dados do player/recargas e limpa efeitos locais/ordens. finishRun encerra ações/dívida temporal. stopGameClock invalida geração de callbacks. resourceDebt é dano/custo do Monge; simulationDebtMs é tempo a processar: são grandezas diferentes.

## Exemplo e limite

Ocultar aba por 10 s deve incluir inimigos, veneno, dano e possível morte além de regen. Escolher atributos por 10 s não avança nada disso. Teste de relógio existente usa callbacks controlados; não prova política real de suspensão do navegador.

## Estado visual, entrada e pausa são coisas distintas

| Estado | Mundo/efeitos | Entrada |
| --- | --- | --- |
| Inventário, reforja ou escolha/mira de habilidade | Continuam | Interface captura seus comandos; ordem anterior pode continuar |
| Janela sem foco / document.hidden | Continuam pelo timer/recuperação de atraso | Novos comandos exigem foco |
| Distribuição de nível | Pausa; atraso é descartado durante decisão | Gasta pontos; não permite pular a distribuição |
| Menu/criação fora da run | Não há run viva em andamento | Seletores/menu; não simula o herói futuro |
| Morte/finished | Run encerrada | Resumo e nova partida/menu |

`game.hidden` é a seção da partida oculta/fora do fluxo; `document.hidden` é a aba do navegador. Não trocar um pelo outro como se ambos fossem solicitação de pausa. resourceDebt é dano/custo; simulationDebtMs é tempo não processado. Cura não remove tempo pendente; restaurar foco não cancela dívida do Monge.

Na aplicação de um passo, perder o último recurso pela dívida pode encerrar a run antes de um veneno matar o inimigo. Quando uma morte abre nível, não se devem interpretar os demais efeitos daquele timestamp como já executados. A ordenação em updateSimulation é a referência para esses casos.

Timer do código não garante CPU disponível nem execução física contínua quando o navegador suspende o processo. Ao retomar, a recuperação de atraso executa também dano, efeitos e inimigos; não dá somente regen gratuita. O limite de 1200 passos por callback deixa sobra para callbacks seguintes, evitando descartar tempo. A implementação contínua atual está só na Principal local; as duas frentes ainda têm o relógio antigo.

## Relógio das cinco novas —04/12/2026

`prepare` revalida controle e processa o autoveneno de Raiva antes de ordens/IA; pulso fatal encerra o passo. Aura/Raiva usam oito pulsos de0,5s, inclusive o último em4s; reaplicação mantém o próximo tick sem acelerar. Pausa de nível congela a simulação; atraso de segundo plano usa o mesmo relógio e também cobra dano, não apenas regeneração.

Controle Mental guarda início/fim; venenos antigos consultam o instante de cada pulso para suprimir os que pertencem ao período aliado mesmo ao recuperar atraso depois da liberação. Fraqueza expira em4s, e não acumula reduções. Os testes `novas-habilidades.cjs`/`controle-mental.cjs` cobrem nível, segundo plano e transições; [regras canônicas](05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026).

## Fontes e cobertura disponível

- [game.js](../../game.js): gameClockRules, advanceGameClock, updateSimulation, scheduleBackgroundTick, scheduleRenderFrame e stopGameClock.
- [abilities.js](../../abilities.js): tick, scheduled, cooldowns e clearFloor.
- [character-rules.js](../../character-rules.js): tickCharacterPassives e resourceDebt.

Testes relacionados (execuções da integração atual discriminadas no parecer): [segundo-plano.cjs](../../validation/segundo-plano.cjs), [pausa-nivel.cjs](../../validation/pausa-nivel.cjs), [regeneracao.cjs](../../validation/regeneracao.cjs), [inteiros-golpe-duplo.cjs](../../validation/inteiros-golpe-duplo.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.


## Desenho após restauração do Canvas — 04/12/2026

A limpeza explícita de cada quadro e a invalidação do cenário/retrato por contextrestored pertencem à pintura, descritas no capítulo13. A simulação continua usando os estados e o relógio já existentes. Um evento de restauração pede redesenho das superfícies e não reinicia a run, os recursos, o andar ou o relógio. validation/render-recuperacao.cjs exercita os eventos simulados, movimento e gelo normal/evoluído.
