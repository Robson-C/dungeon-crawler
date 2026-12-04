# Visão do jogo e fluxo da partida

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Funcionamento

Jogo web estático de ação em tempo real, com partidas independentes, criação de personagem, andares procedurais e morte permanente. A partida começa no andar 1; alcançar a escada já permite descer, sem exigir limpar o andar ou matar o chefe. Não há retorno de andar no fluxo atual.

Menu → Jogar → criação → entrar → explorar/combater/coletar → escada → próximo andar. Morte → resumo e recompensa de título → nova partida/menu. Jogar sorteia raça e classe ao abrir a criação; setas, nomes vizinhos e dados permitem mudar a escolha. A seleção de título vem do perfil.

## Inventário de sistemas

Implementados na Principal: dez raças e dez classes, quatro atributos, títulos, combate, quinze habilidades, equipamento e mochila, reforja, loot e venda, baús, 24 tipos de inimigos ativos, chefe por andar, IA/patrulha, mapa/minimapa, XP/níveis, pontuação e perfil de títulos, HUD, catálogo de consulta e simulação em segundo plano.

Os 24 tipos das seis famílias estão ativos na Principal após integração da Frente 2, com pool dos andares 1–50 e 19 perfis provisórios. A Frente 3 forneceu seis novas aparências humanas, agora integradas; Robô/Anomalia/Boneco e Estudioso/Monge/Acumulador continuam com fallback. O Golpe Duplo ganha terceiro corte, o Ataque Circular amplia raio/dano e o Sopro de Fogo amplia alcance/dano e a Corrente Elétrica fortalece sua sequência decrescente e o Frasco amplia duração/aplica residual e o Gelo se torna denso e o Gancho atordoa após puxar aos 50 Poder; as demais evoluções e a nova tabela numérica das habilidades permanecem planejadas.

## Vida útil dos dados

`startRun` cria seed, personagem, recursos, estatísticas e inventário novos. `enterFloor` troca o mapa e suas entidades, conservando o personagem da partida. `finishRun` fixa um resultado e pede uma recompensa ao perfil. A persistência confirmada é de títulos; não há salvamento da partida ativa no fluxo lido. Ver [perfil](10-progressao-e-perfil.md).

## Limites de conferência

As fases foram rastreadas em seus handlers e funções. Layout, sensação de combate, equilíbrio e fluxo interativo nativo não foram ensaiados nesta tarefa. O jogo atual inclui conteúdo provisório: não tratar este inventário como produto final.

## Situação e fronteiras do fluxo

O fluxo principal está ativo e tem base já publicada, mas o herói criado pela Principal usa regras novas locais de dez raças/classes. Abrir index.html de uma frente executa outra cópia; não lê automaticamente o código novo da Principal. Sem backend ou salvamento de run, fechar/recarregar perde a partida; o perfil de títulos é separado.

| Entrada | Resultado | Sistemas envolvidos |
| --- | --- | --- |
| Jogar no menu | Sorteia raça/classe e mostra criação | Seletores, títulos do perfil, painel de atributos e aparência |
| Entrar | Novo herói, seed, inventário vazio e espada inicial, andar 1 | Origens → recursos → equipamento → habilidades → geração |
| Matar | Marca morte única, soma XP/pontos e sorteia drop | Combate → progressão → possível pausa de nível → loot |
| Descer | Troca entidades do mundo, conserva a run | Mundo → efeitos/cooldowns → passivas/recursos → HUD |
| Morrer | Fixa resultado e recompensa, encerra a run | Recurso racial → relógio/controles → perfil → resumo |

A run não tem fim obrigatório no andar 50; esse é um marco do pool futuro, não uma campanha concluída. Chefes não são objetivos obrigatórios. Saldo, itens e atributos da run não são transferidos ao próximo herói.

## Fontes e cobertura disponível

- [game.js](../../game.js): startRun, enterFloor, finishRun, showMenu e handler de play.
- [index.html](../../index.html): telas e scripts defer.
- [PLANEJAMENTO_COMPARTILHADO.md](../../PLANEJAMENTO_COMPARTILHADO.md): estado vigente e seção final de implementação.

Testes relacionados (execuções da integração atual discriminadas no parecer): [criacao-atributos.cjs](../../validation/criacao-atributos.cjs), [catalogo-menu.cjs](../../validation/catalogo-menu.cjs), [pausa-nivel.cjs](../../validation/pausa-nivel.cjs). Consultar a [bateria vigente](../../validation/README.md) e seus limites; resultados de etapas anteriores não equivalem a novas execuções.
