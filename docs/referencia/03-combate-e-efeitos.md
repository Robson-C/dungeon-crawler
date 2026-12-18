# Combate, dano e efeitos

**Principal local · 15/12/2026.** Ataque básico e Ímpeto revisados sobre `061b568` com alterações locais. A consolidação de 03/12/2026 permanece como referência histórica para as demais seções. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md).

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Ataque básico e alcance

Clique no inimigo ordena aproximação e ataques repetidos. O intervalo básico é 700 ms; animação de golpe dura 300 ms. `attackDistance=18` é a distância de aproximação, não uma unidade abstrata única de todo dano. O acerto efetivo usa a varredura de `bladePose/checkSwordHit`, corpo do inimigo e linha desobstruída. Não deduzir alcance da aparência ou comprimento da arma.

## Ímpeto

**Principal local · 15/12/2026.** [Força precisa liderar sozinha](02-atributos-e-recursos.md#especialização-do-herói). Cada acerto básico concede um nível para o próximo ataque básico, até três níveis de 10% cada. Com dano base 100, a sequência antes da defesa é 100 → 110 → 120 → 130. A cadência e o alcance permanecem iguais.

- Os [três losangos sob o emblema](../interface/especializacoes-20261216/README.md) indicam o bônus do próximo ataque básico. A dica mostra o total de níveis e o bônus atual.
- Cada acerto renova os **5 segundos de simulação**, mesmo no terceiro nível ou ao matar o alvo. Trocar de inimigo ou descer um andar preserva o tempo restante. O inventário deixa o relógio correr. A escolha de atributos pausa a contagem.
- Ao completar 5 segundos sem acerto, empatar no topo ou perder a liderança, os níveis zeram. Recuperar a liderança começa outra sequência. Uma nova partida começa sem níveis.
- O ataque inteiro usa o nível anterior. O bônus multiplica todas as parcelas físicas e elementais, inclusive a descarga do Robô ou o resultado da conversão da Anomalia. Acumula multiplicativamente com a Fúria. O Robô mantém seu próprio contador.
- `checkSwordHit` confirma alcance e caminho. `confirmedBasicAttackHits` calcula os componentes contra o alvo hostil vivo e registra um único nível quando há dano positivo. Errar, consultar o dano ou passar por aliado não concede nem renova níveis. Habilidades, pulsos de veneno e dano de quebra do gelo não recebem o bônus nem geram níveis extras.

O estado fica em `player.momentum` e usa `gameTime`. A indicação visual segue [planejada](../planejamento/ESPECIALIZACOES.md). [Teste de acertos e transições](../../validation/impeto.cjs).

## Composição e ordem do dano

`rollBasicAttackHits` sorteia Força + faixa física da arma, depois cada fonte elemental equipada; fontes do mesmo tipo são somadas. Acrescenta fogo racial do Demônio e descarga do Robô quando pertinente. Anomalia soma tudo cru e sorteia um único tipo entre físico/fogo/gelo/veneno/raio. Aplica os multiplicadores de Fúria e Ímpeto antes da defesa e bônus de título depois, por componente. Componentes ausentes não são criados para ganhar dano mínimo.

Físico: `max(1, max(0,cru) × 30/(30+min(90,max(0,Armadura))))`. Armadura 30 reduz pela metade; 90 reduz 75%; valores acima não ampliam a redução.

Elemental: `max(1,max(0,cru) × (1-min(75,resistência)/100))`. Resistência negativa amplifica: −25 recebe 125% do cru. Elementalista aplica piso zero em suas resistências efetivas. O mínimo de 1 vale para as funções comuns de dano; o veneno passivo do Alquimista usa fração sem esse mínimo.

Habilidade física usa a [potência derivada de Poder](05-habilidades.md#maestria-de-poder) para o dano, mas passa por Armadura. Habilidade elemental usa a resistência do elemento; As novas habilidades elementais usam resistência; Orbes saíram da oferta. Fraqueza multiplica dano causado antes das defesas, incluindo em ataques entre criaturas. Ver catálogo em [habilidades](05-habilidades.md).

## Dano recebido e recuperação

Ataque inimigo atual calcula físico com Força/arma e Armadura do jogador, aplica `abilities.reducePhysicalDamage` para a Pele de Ferro vigente e então chama `receiveCharacterDamage`. A proteção pode zerar esse componente, sem novo mínimo1; valores/versões e amostragem na [regra canônica da Pele](05-habilidades.md#pele-de-ferro--proteção-física-e-evolução-ativa-04122026). Componentes elementais não passam por essa redução. Sobrevida é drenada imediatamente; o restante vai para Vida ou Energia do Fantasma. Monge compromete a parcela ainda livre em quatro segundos; excedente remove diretamente o total já comprometido. Cada parcela conserva seu próprio prazo.

Exemplo Monge com 300 livres recebe 400 após defesa: compromete 300 e perde 100 imediatamente; fica com 200 totais comprometidos. Cura 100 converte metade em livre. Um dano muito alto pode matar imediatamente; a classe não garante quatro segundos de imortalidade.

## Equipes e dano entre criaturas — 04/12/2026

Controle Mental cria aliado temporário no mesmo ator. enemyAt/ordens/contatos e a resolução applyEnemyDamage impedem fogo amigo; projéteis atravessam e áreas ignoram aliados. Venenos anteriores consomem duração sem ferir durante a janela de controle. O calculador rollBasicAttackHits continua aceitando perfis puros de defesa para consulta, mas recusa aliado; contato vivo/equipe é revalidado na aplicação.

updateEnemy escolhe vítimas de equipes opostas: aliado ataca hostil visível próximo ou segue o herói; hostil conserva prioridade da Isca, podendo escolher aliado próximo como vítima. Ao trocar equipe, limpa preparação/rota/patrulha pendentes. Ataques próprios de criaturas são físicos e passam por Armadura/Fraqueza; não usam bônus ofensivos do jogador. Morte em qualquer dos dois sentidos usa dropEnemyItem uma vez. [Regras das cinco e interações](05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026).

## Controles e efeitos

Gelo impede a IA enquanto a prisão está vigente. A normal termina ao primeiro impacto positivo ou aos3s; a densa (Maestria ao lançar) perde1s por impacto/pulso positivo além do tempo decorrido. Básico com componentes elementais conta uma vez, cortes e pulsos contam separadamente. Frasco cheio/residual e veneno passivo do Alquimista seguem a mesma regra desde04/12, resolvendoP11. Estilhaçar remove a prisão antes de causar100% da potência de gelo, ao quebrar/expirar/reaplicar; só continua o dano que provocou a quebra se o alvo sobreviver, sem duplicarXP/loot. Alquimista mantém veneno independente de até três níveis, renovado por2s, pulso0,5s sem adiar contador, dano por nível igual a 5% do Poder efetivo do último acerto com variação de ±30%, sem a curva das habilidades. Detalhes da prisão/amostragem no capítulo05.

`dropEnemyItem` protege morte/XP/drop com `dropRolled`. A simulação processa dívida/morte antes do veneno do jogador. Efeitos e danos simultâneos exigem rastrear essa ordem, não presumir simultaneidade real. Diferenças de amostragem entre efeitos estão registradas nas pendências.

## Acerto, efeitos e consumidores

O básico acerta **no máximo um inimigo por golpe**: checkSwordHit marca swing.hit e retorna no primeiro contato válido. Uma animação sobre vários inimigos não é um ataque de área. Habilidades como Circular/Sopro e cada corte de Duplo têm sua própria busca de alvos. Acerto básico, não tentativa ou clique, gera carga do Robô e nível de veneno do Alquimista; pulsos e habilidades não contam como acertos básicos.

Ordem no contato básico: sorteia componentes e calcula seus danos com o nível atual → registra Ímpeto para o próximo básico → aplica/renova veneno passivo → quebra eventual prisão → aplica os componentes enquanto o alvo ainda vive → marca derrota/drop uma vez. A quebra do Gelo pode matar antes de o físico ser descontado. A ordem de amostragem não deve ser confundida com a ordem de retirada de Vida.

O veneno passivo guarda a potência sorteada do último acerto; novos acertos renovam duração/aumentam até três níveis, sem adiar o próximo pulso. No pulso, Fúria e título são aplicados pelos valores então consultados. Não é dano elemental instantâneo adicional por golpe. O Frasco é outra fonte: poças simultâneas compartilham uma cadência por inimigo, sem somar/acelerar dano. Com Maestria a poça dura 6 s e, ao sair, há residual de metade do dano por até 2 s, limitado à poça evoluída que realmente expôs o alvo. Tanto o cheio/residual do Frasco quanto o passivo do Alquimista interagem com Gelo uma vez por pulso positivo: quebram normal ou retiram1s da densa. Regras completas no capítulo 05.

| Resultado | Quem recebe a informação | Efeito seguinte |
| --- | --- | --- |
| Dano real em inimigo | alertEnemyFromDamage / número de dano | Reação/percepção de IA e feedback; não muda resistência por si só |
| Saúde inimiga chega a0 | dropEnemyItem com proteção dropRolled | XP, pontos, fade e drop; sem respawn |
| Recurso vital do herói chega a0 | actorAlive / finishRun | Encerra ações/relógio e abre resultado; para Fantasma é Energia |
| Fúria | Básicos, danos de habilidades e veneno | Multiplica dano antes da defesa; não multiplica Cura |
| Título de dano | Cada componente pós-defesa | Soma bônus aplicáveis. Conversão da Anomalia usa o tipo final |

Sem arma equipada, o físico cru usa somente Força; bônus elementais de outros equipamentos continuam no básico. Quando o herói parado e sem ordem recebe golpe inimigo e sobrevive, reactToEnemyHit inicia ataque ao agressor. Ordem existente/movimento são preservados; foco e inventário não pausam essa reação da simulação. O jogo atual não implementa cadência/alcance variável por raça ou arma, crítico, projéteis de arma nem dano elemental novo de monstros só por sua aparência.

## Fontes e cobertura disponível

- [abilities.js](../../abilities.js): physicalDamageAfterArmor, elementalDamageAfterResistance, outgoingDamageMultiplier, amount, hurt e breakIce.
- [game.js](../../game.js): rollBasicAttackHits, applyAlchemistPoison, tickAlchemistPoison, checkSwordHit e updateEnemy.
- [titles.js](../../titles.js): titleDamage.
- [character-rules.js](../../character-rules.js): commitResource e receiveCharacterDamage.

Testes relacionados (execuções da integração atual discriminadas no parecer): [regras-combate.cjs](../../validation/regras-combate.cjs), [origens-dez.cjs](../../validation/origens-dez.cjs), [berserker-passiva.cjs](../../validation/berserker-passiva.cjs), [resistencias-negativas.cjs](../../validation/resistencias-negativas.cjs). Consultar a [bateria vigente](../../validation/README.md) e seus limites; resultados de etapas anteriores não equivalem a novas execuções.
