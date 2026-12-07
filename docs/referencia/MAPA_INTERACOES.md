# Mapa de dependências e interações

**CONSOLIDADO — 03/12/2026.** Rotas abaixo são do código ativo da Principal local. [Estado por cópia](ESTADO_DOS_SISTEMAS.md) é responsável por integração/publicação; não transportar este mapa como prova de que as frentes executam as mesmas regras. Fontes rastreadas por leitura; testes novos e históricos separados no [parecer](REVISAO_FINAL.md).

[Índice](../../DOCUMENTACAO.md) · [Pendências](PENDENCIAS.md)

## Dependências

| Sistema | Lê | Altera ou notifica | Fonte principal |
| --- | --- | --- | --- |
| Criação | raça/classe/título | preview e jogador inicial | game.js: updateCharacter, initialCharacterStats |
| Equipamento | instâncias/slots | atributos, capacidades, habilidades | refreshEquipmentBonuses, syncEquipment |
| Básico | Força/arma/fontes raciais e itens | dano, veneno, morte/XP/drop | rollBasicAttackHits, checkSwordHit |
| Habilidades | fontes/slots, Poder, recursos, tempo | custo, recarga, efeitos, dano/cura | abilities.js: activate, cast, tick |
| Equipes/Controle Mental | equipe e janela de controle, visibilidade, estados anteriores | seleção/clique, colisão, IA aliada/hostil, dano e morte única | isControlledAlly, isHostileTarget, enemyVictim, applyEnemyDamage |
| Cinco novas habilidades | Poder/potência/máximo vital capturados; Fúria/defesa atuais | Bola crescente, pulsos de Aura, Fraqueza, Força/autoveneno de Raiva e aliado | abilities.js: snapshot, prepare, tickAura, syncControl; [05](05-habilidades.md) |
| Modo opcional de testes | checkbox capturado na criação | libera quinze escolhas nos slots editáveis | syncEquipment; mantém custos/CD e usa apenas itens reais para repetição |
| Defesa/recursos | tipo, Armadura/resistência, sobrevida | recurso atual, dívida, morte | damageAfter..., receiveCharacterDamage |
| Mundo | seed, andar, pool e geometria | floor, spawn, escada, baús, chefe | generateFloor, enterFloor |
| Relógio | timestamp, estado de nível/run | todo passo simulado | advanceGameClock, updateSimulation |
| Inventário/reforja | posições/instâncias, classe e tabelas | recomposição, venda e sacrifício confirmado | inventory.js: moveItem, sellItem, confirmForge |
| Catálogo | definições e disponibilidade | interface de consulta, sem conceder item ou editar run | catalog.js: createGameCatalog |
| Arte | IDs de aparência/pose, metadados e item armado | desenho nos consumidores de mundo e retrato | characterAppearance, drawPlayerPose, drawHudPortrait |
| Perfil | resultado final/títulos | desbloqueio e armazenamento | createTitleProgress.completeRun |

## Fluxos de ponta a ponta

Criação: Jogar sorteia raça/classe → jogador escolhe título/origem → combina raça/classe → deriva recursos com ajustes do título e Armadura → converte Vida do Fantasma se aplicável → resolve aparência → startRun zera run/inventário → enterFloor(1).

Combate básico: clique seleciona inimigo → caminho/aproximação → cadência → varredura do golpe → sorteia físico e fontes → passivas de origem → conversão Anomalia se houver → Fúria → defesa → título → aplica veneno/renova → quebra eventual Gelo → retirada dos componentes enquanto alvo vivo → morte única → XP/pontuação/drop. Veneno passivo é aplicado no acerto e segue tick separado.

Habilidade: tecla → fonte/slot válido → Energia/recarga → mira se necessária → revalidar destino e custo → gasto/compromisso → gravar recarga → cancelar ordem de movimento/ataque e golpes básico/pendente → efeito imediato/agendado → dano ou recuperação. Escolha de slot não lança habilidade.

Recompensa: morte ou abertura → sorteio de item e habilidade → instância lançada → pouso → mesma célula e vaga → mochila → arraste a equipamento → recompor bônus/capacidades/acesso. Venda transforma objeto em saldo; reforja reserva doador e só consome ao confirmar.

Andar: atravessar escada → descartar floor/efeitos locais → gerar próximo → reposicionar → manter atributos/inventário/recursos e recargas. Morte encerra ações → fixa resultado → recompensa da faixa → grava perfil quando disponível.

Segundo plano: timestamp acumulado → passos limitados → mesmas regras de dano/regen/IA/efeitos → possível morte; pausa de nível descarta atraso e só retoma após gastar pontos.

## Combinações e bordas

| Caso | Resultado observado no código | Referência |
| --- | --- | --- |
| Fantasma + Monge | Energia total inclui verde; habilidade exige livre e compromete custo em 4 s; regen cancela dívida primeiro | character-rules.js: spendEnergy, commitResource |
| Fantasma + Berserker | proporção de Energia perdida alimenta Fúria até 50% | abilities.js: outgoingDamageMultiplier |
| Fantasma + Cura | permite animação/custo/recarga; recuperação de Vida é zero, sem cancelar dívida de Energia | cast, recoverResource |
| Monge + recuperação | cancela dívida mais antiga, depois recupera total faltante | removeResourceDebt, recoverResource |
| Boneco + Monge | capa perde imediatamente; só restante vira dívida; dívida impede condição de Vida cheia para recompor | receiveCharacterDamage, tickCharacterPassives |
| Vampiro + teto | ×1,5 só na regen de Vida, depois da taxa comum limitada | regenerateActorResources |
| Elementalista + raça/item/debuff | negativos iniciais zerados; resistências de equipamento dobradas; efetiva final entre 0–75 | initialCharacterStats, refreshEquipmentBonuses, effectiveResistance |
| Anomalia + múltiplas fontes | sorteia fontes cruas, soma e converte para um tipo, aplica uma defesa | rollBasicAttackHits |
| Robô + alvo/inatividade | cargas globais por acerto; terceiro descarrega; cada 1 s sem acerto perde 1 | rollBasicAttackHits, tickCharacterPassives |
| Frasco + Poder/equipamento | 50 Poder escolhe 6 s/residual no lançamento; normal4s. Dano cheio30%/residual15% usa Poder/modificadores por pulso, independente da versão já lançada | poisonFlaskValues, cast, tickPoison |
| Frasco + sobreposição/alvos | Um relógio por inimigo; cheio prevalece dentro da área, residual fora por até2s limitado a poças evoluídas que o expuseram. Sem soma/pulsos extras; poça distante não prolonga | poisonTargets, tickPoison, clearFloor/reset |
| Alquimista + Frasco | veneno passivo de três níveis independente da poça/residual; último acerto atualiza potência sem reiniciar tick | applyAlchemistPoison, tickAlchemistPoison, tickPoison |
| Goblin + repetição | acessório extra entra nos itens equipados normalmente | getEquippedItems, abilityDuplicates |
| Acumulador + categoria | conta extras repetidos equipados; Potência multiplica efeito; Utilidade recarga com piso 0,5 s | abilityPotency, abilityCooldown |
| Corrente + Poder/alvos/resistência | Normal200/150/100/50%P; com50P,250/200/150/100%. Primeiro alvo clicado, três saltos para vivo mais próximo sem repetir/atravessar parede; cada um aplica resistência elétrica, não Armadura. Versão ao lançar, tooltip em ordem | chainLightningValues, cast, hurt, drawLightning |
| Sopro + Poder/equipamento/mira | Com 50 Poder, alcance 5,28125 unidades/fator1,8; abaixo,4,0625unidades/fator1,5. Mira acompanha Poder até confirmar; chamas guardam alcance ao lançar. Mesmo cone/parede/corpo; dano de fogo aplica resistência, não Armadura | fireBreathValues, cast, cone, draw, drawFire |
| Circular + Poder/equipamento | Com 50 Poder, raio 2,8125 unidades e fator 1,8 por alvo; abaixo, raio 1,875 unidades/fator 1,5. Parede/corpo preservados; rastro guarda raio ao lançar; não multiplica por quantidade | circularAttackValues, cast, circularPose |
| Golpe Duplo + Poder/equipamento | 50 Poder efetivo escolhe três cortes ao lançar; troca posterior só altera o dano dinâmico dos impactos e o tooltip do próximo uso, não a quantidade já agendada | doubleAttackCuts, cast, beginDouble |
| Estudioso + slots | sexto slot/tecla, mesma recarga por ID | slotCount, cooldowns, keydown |
| Equipamento durante efeito | capacidades não curam; Pele guarda redução/prazo ao lançar, independente da recomposição de Armadura; vários danos leem atributo no impacto | refreshEquipmentBonuses, amount |
| Morte + XP no mesmo passo | dívida/morte precede veneno e nível | updateSimulation |
| Gancho + inimigo/mapa/herói | Dano físico no primeiro alvo, destino no herói do impacto; arraste até1s com varredura/corpos/baús. Bloqueia IA, aceita dano; com50P ao lançar, stun1s após terminar/incluir bloqueio | beginHookPull, tickHooks, hookControlled, updateEnemy |
| Gelo + impactos/venenos | Básico multicomponente conta uma vez; cada corte/pulso positivo retira1s do denso ou quebra normal. Inclui Frasco e passivo Alquimista; P11 resolvida | checkSwordHit, tickAlchemistPoison, hurt, breakIce |
| Gelo + término/reaplicação/morte | Remove prisão antes de estilhaçar100%P; reaplicar prende novamente só sobrevivente; ordem preservada e XP/loot únicos | cast, shatterIce, dealDamage, dropEnemyItem |
| Básico + vários inimigos | primeiro contato válido marca swing.hit e retorna; máximo um alvo por golpe | checkSwordHit |
| Pele + sobrevida/Monge/Fantasma | Reduz só físico após Armadura, podendo zerar; só o restante alcança sobrevida/recurso/compromisso. Elementos e custo não são reduzidos. [Regra](05-habilidades.md#pele-de-ferro--proteção-física-e-evolução-ativa-04122026) | reducePhysicalDamage, receiveCharacterDamage |
| Isca + Poder/equipamento/impactos | Dois/quatro impactos conforme Poder ao criar; mudar fonte/Poder não modifica a Isca ativa. Cada golpe conectado conta; utilidade altera só recarga, mesma duração/atração/controle. [Regra](05-habilidades.md#isca-ilusória--evolução-ativa-04122026) | decoyHitCount, cast, hitDecoy, updateEnemy |
| Efeitos pessoais + andar | Pele/Aura/Raiva e recargas persistem; poças/mísseis/Isca/Controle Mental são encerrados; morte/reset também remove o bônus de Raiva | clearFloor, enterFloor, reset |
| Título + variantes | bônus legado por tipo não amplia para família inteira; Quebra-ossos só skeleton | titleDamage; CATALOGOS_ATIVOS.md |
| Catálogo + Acumulador | filtros visuais Físico/Elemental/Utilidade não são as duas categorias mecânicas | skillCategory vs utilityAbilities |
| Herói sem ordem + golpe recebido | sobrevivendo parado, gera ordem de atacar agressor; não substitui movimento/ordem existente | reactToEnemyHit |
| Fantasma + baú | actorAlive permite abertura e liberação com Energia positiva, mesmo com Vida zero; morte/encerramento bloqueiam. P01 resolvido em 03/12 | chests.js; validation/fantasma-baus.cjs |

Este mapa não substitui todos os cruzamentos possíveis das 100 combinações. A revisão final conferiu essas rotas por leitura e executou diagnósticos dirigidos, descritos no parecer. Não executou todas as combinações; P03 continua aberto.

## Interações das cinco novas —04/12/2026

Controle Mental: clique no aliado vira ordem de terreno; habilidade de alvo recusa, projétil atravessa, área/cone/veneno ignora. Relógios negativos correm durante controle e pulsos daquele período não são cobrados depois. IA escolhe adversário visível/faz acompanhamento, com dano normal e XP/drop único nas mortes dos dois lados. Gelo/Gancho antigos são encerrados sem estilhaço ao dominar.

Raiva concede Força aditiva, capturada e removida sem apagar bônus do equipamento; autoveneno é percentual do máximo capturado, fracionário e letal, mitigado por veneno e pelas regras de sobrevida/Monge/Fantasma. Aura e Raiva persistem entre andares; Controle Mental e efeitos de mundo são encerrados. Morte/reinício removem todos. Categorias, fórmulas e limites em [05](05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026).

## Contratos entre fronteiras

| Fronteira | Entrada | Saída/efeito | O que não atravessa automaticamente |
| --- | --- | --- | --- |
| Instância → equipado | Objeto e slot compatíveis | Bônus/capacidade, habilidade e aparência da arma | Itens na mochila não contribuem; desenhar o item não concede status |
| Equipado → atributos | Remove contribuição antiga e soma atual | Vigor/Armadura, capacidades, resistências, fontes elementais | Aumento de máximo por item não cura; capa não é Vida atual |
| Habilidade → combate | Custo livre, ID, alvo e modificadores | Recarga, efeito/dano/recuperação | Dano elemental do equipamento não é acrescentado automaticamente à habilidade |
| Dano → recurso vital | Componente após mitigação | Capa imediata → Vida/Energia ou dívida → possível morte | Cura de Vida não vira Energia nem cura a capa |
| Derrota → recompensa | Saúde 0, dropRolled falso | XP/pontos/drop uma vez | Recolher item não reabre o sorteio de morte |
| Run → perfil | Resultado final válido e objeto de recibo | Título desbloqueado e seleção salva quando possível | Não salva mapa, personagem, inventário ou progresso da run |
| Frente → Principal | Entrega concluída + integração autorizada | Mudanças revisadas/testadas na cópia de destino | Copiar planejamento/status não importa código; mesmo HEAD não garante mesma cópia |
| Principal → GitHub | Publicação autorizada e versão completa | Commit remoto verificado | Estar ativo localmente não comprova publicação ou produção hospedada |

Para mudanças futuras, seguir a cadeia até o consumidor final e reconferir morte, pausa, troca de item/andar e limites do recurso. Não há teste exaustivo de todo produto cartesiano de itens/títulos/origens nesta consolidação.


## Fronteiras futuras — planejamento07/12/2026

[Plano canônico](../planejamento/PROXIMOS_FLUXOS_20261207.md). Ranking liga resultado imutável, perfil e fim/reinício; comparação/proteção/ordenação liga instância de item, slots, venda, sacrifício e concessão de habilidades; fila de assets liga seleção, pré-início, armazenamento/versionamento e offline, sem pausar simulação; Cura evoluída ligará regeneração natural, Vampiro, Monge, Fantasma e teto, mas ainda não existe no código. Cache de minimapa/retrato precisa invalidar em mudanças e restauração de contexto. Todas essas conexões adicionais são planejadas, não ativas.
