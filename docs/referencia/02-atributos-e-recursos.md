# Atributos, recursos e recuperação

> **15/12/2026 · Principal local** — Vigor total do herói com duas faixas e sem Armadura derivada. [Ensaio e comparação](../balanceamento/vigor-20261215/README.md). A Frente 2 e a versão publicada permanecem na curva anterior.

> **14/12/2026 · Principal local** — A seção de regeneração incorpora [P-REGEN-20261214](../balanceamento/regen-20261214/README.md) sobre `061b568`. O registro de consolidação abaixo é histórico.

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Funcionamento

Força alimenta o ataque básico; Poder alimenta habilidades; Vigor aumenta Vida e regeneração de Vida; Vontade aumenta Energia, regeneração de Energia e frequência das habilidades. Armadura e quatro resistências reduzem dano. Os valores de atributos e recursos são exibidos como inteiros arredondados para baixo; cálculos internos mantêm frações.

## Especialização do herói

**Principal local · 15/12/2026.** Desde o nível 1, a liderança isolada em Força identifica Ímpeto (`momentum`), em Vigor identifica Vitalidade (`vitality`), em Vontade identifica Sobrecarga (`overcharge`) e em Poder identifica Maestria (`mastery`). Empate no maior valor deixa `player.specialization` em `null`. O contador racial `overload` do Robô continua independente.

Na prévia e na partida, `initialCharacterStats` chama `setIntrinsicAttributes` após o título. O campo `intrinsicAttributes` guarda só esses quatro atributos da origem, do título e dos pontos de nível. `grantHeroAttribute` atualiza os valores próprios e a liderança a cada ponto. A tela de nível usa os mesmos valores. Troca de equipamentos e bônus temporários como Raiva afetam os valores de combate, preservando os próprios. O andar mantém a escolha, e cada partida começa com os valores do novo herói.

O [plano de especializações](../planejamento/ESPECIALIZACOES.md) separa as próximas etapas. [Ímpeto](03-combate-e-efeitos.md#ímpeto) já afeta o ataque básico. Vitalidade já altera a regeneração. [Sobrecarga](05-habilidades.md#sobrecarga) já permite antecipar habilidades em recarga. [Maestria](05-habilidades.md#maestria-de-poder) libera os 15 aprimoramentos pela liderança isolada. A potência usa o Poder com itens, contando em dobro apenas os pontos acima de 10. Isca e Controle Mental usam os marcos de 40 e 70. [Indicador da partida](../interface/especializacoes-20261216/README.md) ativo na Principal local em 16/12. A [validação dirigida](../../validation/especializacoes.cjs) cobre a identificação e suas transições.

## Composição e máximos

`initialCharacterStats` soma raça, diferença da classe em relação a 10 e título. A Armadura inicial permanece a da combinação, acrescida de bônus diretos. Vigor não concede Armadura em nenhuma origem.

Para o herói, `heroHealthFromStamina` usa o Vigor total V, limitado inferiormente a zero, incluindo raça, classe, título, níveis e equipamento. Vida máxima = `10 × min(V, 10) + 5 × max(V − 10, 0)` mais os bônus diretos de Vida. Para a Energia, `heroEnergyFromWillpower` aplica a mesma curva à Vontade total W, limitada inferiormente a zero. Energia máxima = `10 × min(W, 10) + 5 × max(W − 10, 0)` mais os bônus diretos de Energia. Isso vale para todos os heróis, mesmo sem Sobrecarga. Fantasma converte a Vida teórica em Energia e mantém Vida atual e máxima em zero. Inimigos mantêm 10 de Vida por Vigor e 10 de Energia por Vontade antes dos ajustes de chefe.

Ao trocar título na criação ou recalcular equipamento, vale a diferença entre as capacidades calculadas antes e depois da troca, para Vigor e Vontade separadamente. Uma peça com +4 Vigor sobre 8 pontos leva a Vida máxima de 80 para 110. Equipar mais capacidade não cura. Remover limita o recurso atual ao novo máximo. A subida de nível acrescenta também ao recurso atual o ganho de capacidade daquele ponto.

## Regeneração

A [Cura evoluída](05-habilidades.md#cura-evoluída) multiplica por 1,5 a recuperação natural de Vida na parte ativa de cada pulso. Os tetos abaixo descrevem a taxa anterior a esse bônus temporário. Com Vitalidade e Vigor 100, um Vampiro em combate passa de 3,75% para 5,625% por segundo enquanto durar o efeito. Energia não recebe o bônus.

**Vitalidade · Principal local · 15/12/2026.** Vigor precisa ser o maior [atributo próprio](#especialização-do-herói), sem empate. A taxa usa o atributo efetivo, incluindo equipamento. Para um recurso de máximo M, atributo A e coeficiente C, a curva é

`recuperação por segundo = M × C × (min(100,max(0,A))/100)^0,2`.

| Recurso | Sem Vitalidade | Com Vitalidade | Atributo da taxa |
| --- | ---: | ---: | --- |
| Vida | 3% | 5% | Vigor |
| Vida do Vampiro, já com o multiplicador racial | 4,5% | 7,5% | Vigor |
| Energia das raças com Vida | 5% | 5% | Vontade |
| Energia do Fantasma | 3% | 3% | Vontade sem Vitalidade, Vigor com Vitalidade |

Os valores da tabela são os máximos por segundo fora de combate. A curva inteira muda. Com 10 de Vigor, a Vida comum regenera cerca de 1,89% por segundo ou 3,15% com Vitalidade. O Vampiro multiplica o resultado da Vida por 1,5 uma única vez. Acima de 100 pontos, a taxa percentual para de crescer. A recuperação absoluta acompanha a capacidade.

Os pulsos ocorrem a cada 500 ms e preservam as frações. Mudar de especialização altera o cálculo do próximo pulso sem preencher a barra ou reiniciar o relógio. O ganho de capacidade ao gastar um ponto de nível continua valendo. Inimigos mantêm a curva de 5% nos dois recursos, inclusive os inimigos do tipo fantasma. Cura de habilidade segue outra regra. [Comparação e testes](../balanceamento/vitalidade-20261215/README.md).

### Regeneração durante o combate

Em cada pulso, se `gameTime < player.combatUntil`, multiplicar a recuperação natural final de Vida por 0,5, inclusive depois do bônus racial. Com Vigor 100 ou mais, os máximos por segundo em combate ficam em 1,5% sem Vitalidade e 2,5% com ela. Para o Vampiro, ficam em 2,25% e 3,75%, respectivamente. A partir de 3.000 ms sem dano válido, vale a taxa integral. A cadência dos pulsos continua a mesma.

O prazo é renovado quando o herói causa dano positivo a um inimigo, inclusive por habilidade, dano atrasado ou veneno, ou recebe um golpe positivo do inimigo. A camada do Boneco de Neve e a dívida do Monge contam no impacto. O pagamento de parcelas, o autoveneno de Raiva, os golpes de aliados controlados, ataques a iscas e tentativas sem dano não renovam o prazo.

Energia, inclusive a do Fantasma, cura ativa e regeneração inimiga seguem integrais. O Monge usa a regeneração já ajustada para quitar primeiro a dívida. [Relógio e troca de andar](12-tempo-e-estados.md). Em `game.js`, consultar `applyEnemyDamage`, `receiveEnemyHit`, `registerHeroCombat`, `combatHealthMultiplier` e `regenerateActorResources`.

## Total, livre, comprometido e sobrevida

No Monge, o total atual inclui a parte verde comprometida. Livre = total − dívida. Recuperação primeiro cancela dívida, depois restaura recurso faltante. Com 200 totais/200 comprometidos, recuperar 100 deixa 100 livres/100 comprometidos, ainda 200 totais.

A sobrevida do Boneco de Neve é separada: 10% da Vida máxima, preenchida após 3 segundos com Vida cheia, sem dívida nem dano recebido. Começa vazia. Cura não a preenche; dano é absorvido por ela antes de atingir o recurso vital. Sua faixa é cinza na altura integral da barra.

## Custos e bordas

`canSpendEnergy` exige custo disponível em Energia livre; Fantasma deve conservar pelo menos 1. Fantasma/Monge compromete o custo para decair em quatro segundos. Outros gastam de imediato. Fantasma não recebe recuperação de Vida nem conversão da Cura em Energia. Mortos não regeneram. Recarga e defesa têm suas fórmulas nas páginas de habilidades e combate.

## Interações e ordem da recomposição

| Origem da mudança | Efeito nos atributos/recursos | Limite ou interação |
| --- | --- | --- |
| Raça + classe + título | Forma atributos iniciais e máximos; recursos começam cheios | Título entra uma vez; não reaplicar ao trocar equipamento |
| Equipar/remover | Remove contribuição anterior, soma a nova, recalcula capacidade e limita atuais | Aumentar capacidade por item não cura. Frações de Armadura e recursos são preservadas |
| Vigor em nível | +10 de Vida máxima e atual até o 10º ponto inclusive, depois +5 | No Fantasma, o mesmo ganho em Energia máxima e atual |
| Vontade em nível | +10 de Energia máxima e atual até o décimo ponto, depois +5. Modifica a regeneração e as recargas futuras | Uma recarga já iniciada não é reescrita pela troca de atributos |
| Cura/regen no Monge | Cancela dívida mais antiga e só depois aumenta total atual | Não precisa esperar perder a parte verde; Vida não quita dívida de Energia do Fantasma |
| Dano | Mitigação → sobrevida → recurso vital/dívida | Ataque à capa reinicia o prazo de 3 s mesmo sem retirar Vida |

Fantasma equipado com bônus direto de Vida máxima ou Vigor transfere essa capacidade para Energia. Remover o item também remove a capacidade convertida, limitando o atual e a dívida quando necessário. Só a regeneração de Energia recupera sua reserva. Humano pode gastar Energia até zero. A reserva mínima de 1 é específica do Fantasma. Falta de Energia não mata as demais raças.

Capa do Boneco inicia vazia; completa 10% do máximo após 3 s de Vida totalmente livre e sem golpe. Dano em capa parcial reinicia o prazo para recompor a capa inteira. Dívida do Monge impede a condição de Vida cheia. Cura não restaura sobrevida; o teto muda com Vida máxima.

O teto de regen é taxa percentual, não um teto de pontos recuperados. Vigor/Vontade acima 100 ainda podem aumentar capacidade, e a recuperação absoluta cresce com ela. Vontade continua reduzindo recarga acima 100. Armadura pode continuar numericamente acima 90, mas não amplia redução física. Estes números estão ativos somente na revisão local da Principal; o [capítulo05](05-habilidades.md) e o [status vivo](../../STATUS_FRENTE.md) registram as 15 evoluções ativas. Raiva concede Força temporária e autoveneno fracionário, com máximo vital capturado; seu custo pode matar mesmo o Fantasma.

## Fontes e cobertura disponível

- [game.js](../../game.js): resourceMaximums, initialCharacterStats, refreshEquipmentBonuses, chooseLevelUpAttribute, healthRegenerationPerSecond, resourceRegenerationPerSecond e regenerateResources.
- [character-rules.js](../../character-rules.js): freeResource, recoverResource, canSpendEnergy, spendEnergy, clampCharacterResources e tickCharacterPassives.

Testes relacionados (execuções da integração atual discriminadas no parecer): [origens-dez.cjs](../../validation/origens-dez.cjs), [regeneracao.cjs](../../validation/regeneracao.cjs), [bonus-equipamentos.cjs](../../validation/bonus-equipamentos.cjs), [niveis.cjs](../../validation/niveis.cjs). Consultar a [bateria vigente](../../validation/README.md) e seus limites; resultados de etapas anteriores não equivalem a novas execuções.
