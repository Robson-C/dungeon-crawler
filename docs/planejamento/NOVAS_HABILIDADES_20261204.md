# Cinco novas habilidades — decisões aprovadas e implementação

[Índice central](../../DOCUMENTACAO.md) · [Planejamento compartilhado](../../PLANEJAMENTO_COMPARTILHADO.md) · [Estado vivo da Principal](../../STATUS_FRENTE.md) · [Habilidades atualmente implementadas](../referencia/05-habilidades.md)

**04/12/2026 — IMPLEMENTADAS NA PRINCIPAL LOCAL, NÃO PUBLICADAS.** Planejamento original `P-PLAN-SKILLS5-20261204` seguido da implementação explicitamente confirmada `P-SKILLS5-IMPL-20261204`. As cinco e suas evoluções estão ativas; Orbes saiu da oferta, mantendo fontes/arte. Regras canônicas e interações: [capítulo 05](../referencia/05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026). Este documento conserva os números aprovados; não comprova equilíbrio por playtest.

Os números são uma base de design, sem playtest ou equilíbrio comprovado. Não copiar propostas anteriores já substituídas: Aura e Fraqueza duram4s; Raiva concede25%/50%P e custa2%do máximo por pulso. A versão inicial de Raiva com100%/150%P e3%por pulso foi rejeitada.

## Situação real e direção do conjunto

- As cinco habilidades e evoluções estão no jogo ativo desta worktree Principal. Não foram importadas de outra frente nem enviadas ao GitHub. Frentes2/3 continuam com suas cópias independentes.
- O conjunto ativo tem quinze habilidades: dez anteriores mais cinco novas. Orbes foi retirada da seleção, catálogo e sorteio de habilidades nos itens; código e imagens legados preservados. Aura usa a infraestrutura comum de efeitos ao redor do herói, sem ataque por contato ou consumo de orbes.
- A evolução de Cura do lote anterior continua pendente, separada destas cinco. Consultar o status vivo, sem interpretar este documento como implementação ou conclusão dessa evolução.
- A fonte central é esta worktree da Principal. Frentes2/3 consultam os links centrais; cópias antigas de planos continuam snapshots. Esta tarefa não escreve nas origens nem lhes envia mensagens.

## Regras comuns do planejamento

`P` é Poder efetivo, incluindo equipamento. Evolução automática com50Poder; normal/evoluída usam o mesmo custo e recarga. Versão é escolhida no lançamento confirmado. Valores visíveis inteiros para baixo, frações mantidas internamente. Um pulso equivale a0,5s. Alcances/raios são unidades internas do mapa, não pixels da janela ou quantidade de ataques básicos.

Potência: Bola de Neve, Aura de Fogo e Raiva. Utilidade: Veneno de Fraqueza e Controle Mental. Aplicar as regras comuns de Vontade, Esqueleto e Acumulador; Potência amplia o efeito, Utilidade modifica recarga. Custos preservam as regras de Energia livre do Fantasma/Monge. O autoveneno de Raiva pode matar e não recebe a proteção de1Energia que impede suicídio pelo custo de uma habilidade do Fantasma.

Defesa continua por componente: gelo/fogo/veneno consultam a resistência correspondente. Redução de Fraqueza atua no dano causado, antes da defesa de quem recebe; não reduz diretamente Força ou Armadura do inimigo. Fórmulas ativas e limites comuns estão em [combate](../referencia/03-combate-e-efeitos.md) e [recursos](../referencia/02-atributos-e-recursos.md).

## Bola de Neve

| Característica | Normal | Evoluída — 50 Poder |
| --- | --- | --- |
| Categoria / dano | Potência / gelo | Potência / gelo |
| Mira | Direção, trajetória reta | Direção, trajetória reta |
| Energia / recarga base | 20 / 6s | 20 / 6s |
| Velocidade / alcance máximo | 80unidades/s / 120unidades | 80unidades/s / 120unidades |
| Crescimento | Nas primeiras80unidades percorridas | Nas primeiras80unidades percorridas |
| Raio da bola | 3 até9unidades | 3 até9unidades |
| Dano ao lançar | 100%P | 100%P |
| Dano após40unidades | 200%P | 250%P |
| Dano após80unidades ou mais | 300%P | 400%P |

Crescimento linear pela distância realmente percorrida pela bola. Com `f = clamp(distância/80, 0, 1)`, raio=`3+6f`, dano normal=`P×(1+2f)` e evoluído=`P×(1+3f)`. Ao completar80unidades conserva tamanho/dano até colidir ou atingir120unidades. Atinge o primeiro hostil e se desfaz; parede também a interrompe. Aliado controlado é ignorado, inclusive para colisão ofensiva. Não acrescentar congelamento ou outro efeito que não foi aprovado.

Exemplos brutos:20P normal causa20a60;50P evoluído causa50a200. Texto laranja: **Acumula mais dano ao crescer.**

## Aura de Fogo

| Característica | Normal | Evoluída — 50 Poder |
| --- | --- | --- |
| Categoria / ativação | Potência / imediata | Potência / imediata |
| Energia / recarga base | 25 / 12s | 25 / 12s |
| Duração / pulsos | 4s / 8pulsos | 4s / 8pulsos |
| Intervalo / primeiro pulso | 0,5s / após0,5s | 0,5s / após0,5s |
| Raio ao redor do jogador | 22unidades | 30unidades |
| Dano de fogo por pulso | 20%P | 25%P |
| Dano bruto em todos os8pulsos, por inimigo | 160%P | 200%P |

Acompanha o jogador durante movimento e ataques. Cada hostil próximo consulta sua própria resistência a fogo e a obstrução por paredes. Aliados são ignorados. Ao sair da área, o inimigo deixa de receber os pulsos dessa aura; não foi aprovado veneno/dano residual para este efeito.

Pulsos de0,5s até4s, incluindo o último no término. Reaplicar durante atividade renova a duração, sem acumular auras ou adiantar o próximo pulso. Texto laranja: **Chamas mais amplas e intensas.**

## Veneno de Fraqueza

| Característica | Normal | Evoluída — 50 Poder |
| --- | --- | --- |
| Categoria / mira | Utilidade / um hostil | Utilidade / um hostil |
| Alcance | 100unidades | 100unidades |
| Energia / recarga base | 20 / 10s | 20 / 10s |
| Dano único de veneno | 100%P | 100%P |
| Redução do dano causado pelo alvo | 25% | 40% |
| Duração da Fraqueza | 4s | 4s |

O dano de veneno ocorre uma única vez na aplicação; depois permanece apenas o enfraquecimento. A resistência a veneno reduz o impacto inicial, sem reduzir intensidade ou duração da Fraqueza. O efeito reduz danos físicos e elementais causados pelo alvo antes das defesas do receptor:100brutos viram75normal ou60evoluído.

Cada reaplicação causa um novo impacto e substitui/renova Fraqueza, sem somar reduções. Utilidade: repetições no Acumulador melhoram recarga, não a intensidade fixa do enfraquecimento. Funciona em chefes; a imunidade aprovada é específica do Controle Mental. Texto laranja: **Reduz ainda mais o dano do inimigo.**

São três usos distintos de veneno: dano contínuo ofensivo já existente, impacto único com enfraquecimento nesta habilidade, e autoveneno para sustentar Força em Raiva.

## Raiva — nome temporário

| Característica | Normal | Evoluída — 50 Poder |
| --- | --- | --- |
| Categoria / ativação | Potência / no próprio jogador | Potência / no próprio jogador |
| Energia / recarga base | 15 / 12s | 15 / 12s |
| Duração | 4s | 4s |
| Força adicional | 25%P | 50%P |
| Autoveneno por pulso de0,5s | 2%da Vida máxima | 2%da Vida máxima |
| Pulsos / total bruto | 8 / 16%da Vida máxima | 8 / 16%da Vida máxima |

O bônus é Força adicional, não multiplicador geral de todo dano: fortalece ataques básicos e efeitos que já usam Força. Evolução aumenta somente esse bônus. Se50%P ficar forte no teste futuro,40%P é alternativa de revisão, não valor já aprovado para substituir50%P.

Autoveneno contínuo durante a habilidade, com primeiro pulso após0,5s, considera resistência a veneno e pode matar. Fantasma usa Energia máxima como referência e recebe o dano em Energia. Sobrevida e compromisso do Monge seguem suas regras comuns; resistência, cura e regeneração podem compensar parte do custo. Autodano não recebe multiplicadores ofensivos; Acumulador aumenta apenas a Força concedida, não o custo percentual.

Reaplicar substitui o bônus e renova a duração sem acumular Força ou adiar o próximo pulso. Ao terminar, o bônus temporário precisa ser removido sem desfazer contribuições de raça/classe/título/equipamentos. Texto laranja: **Concede mais Força.**

## Controle Mental e aliados

| Característica | Normal | Evoluída — 50 Poder |
| --- | --- | --- |
| Categoria / mira | Utilidade / um hostil | Utilidade / um hostil |
| Alcance | 100unidades | 100unidades |
| Energia / recarga base | 30 / 16s | 30 / 16s |
| Duração do controle | 4s | 6s |
| Máximo de controlados simultaneamente | 1 | 1 |
| Chefes | Imunes | Imunes |

O alvo vira aliado: ataca hostis próximos e segue o jogador quando não está combatendo. Inimigos podem atacá-lo. Conserva sua Vida, posição e atributos; entrar/sair não cura, não recria o ator e não concede recompensa. Chefes têm `isBoss:true` e são recusados pela habilidade, sem gasto de Energia/recarga.

Ao terminar, volta a ser hostil. Controlar outro hostil libera o anterior. **Enquanto aliado, não é alvo válido de nenhuma habilidade de alvo, inclusive do próprio Controle Mental.** Portanto não é possível clicar nele para renovar o controle; esta regra posterior do usuário supera a proposta anterior de reaplicar no mesmo aliado. Repetições de Utilidade afetam recarga, não estatísticas do aliado. Texto laranja: **Controle mais duradouro.**

### Seleção e fogo amigo — decisão obrigatória do usuário

1. **Clique comum:** o aliado não é selecionado como inimigo. O clique segue o fluxo de chão; não cria ordem de ataque contra ele.
2. **Habilidade de alvo:** aliado é inelegível. Clicar nele não lança habilidade nem gasta Energia/recarga; aplicar o tratamento comum de alvo inválido. Sem alvo hostil, o clique não se converte em alvo aliado.
3. **Direção/projétil:** a habilidade pode ser lançada na direção normalmente, mas ignora o aliado e continua o percurso. O aliado não consome o projétil nem intercepta o impacto destinado a um hostil.
4. **Área/cone/aura:** aliados não entram na lista de atingidos e não recebem dano ou efeitos ofensivos do herói.
5. **Efeitos anteriores:** áreas/venenos já aplicados não ferem o aliado enquanto controlado. Seus relógios continuam consumindo duração; não congelar ou renovar o veneno para conceder tempo adicional. Se ainda existir efeito válido quando voltar a hostil, a proteção de aliado termina.
6. **Transição:** revalidar ordens, alvos, cortes agendados, projéteis em voo e ticks pendentes quando um ator vira aliado ou volta a hostil. Uma ação já preparada não autoriza dano ao aliado.
7. **Dano central:** seleção visual e filtro de alvos devem usar a mesma regra de hostilidade; manter também uma proteção no recebimento/resolução do dano para alcançar rotas indiretas, pulsos e efeitos antigos. O aliado controlado também não ataca o jogador ou aliados.

Mortes de hostis pelo aliado e a morte do próprio aliado por um hostil concedem XP/drop normais, uma vez por morte. Dominar não concede recompensa. Não há cura, cópia de estatísticas ou transferência de Vida ao jogador.

### Implementação e fronteiras conferidas

`isControlledAlly`/`isHostileTarget` centralizam a equipe e a janela temporal de controle. Seleção/clique, ataque básico/racial/Alquimista, golpes agendados, alvos, áreas/cones/correntes, projéteis e resolução de dano respeitam essa regra. `applyEnemyDamage` centraliza dano/morte entre criaturas; a função pura de cálculo ainda aceita um perfil de defesa sem ator vivo.

Consumidores conferidos: `game.js` (`enemyAt`, ordens, `checkSwordHit`, `tickAlchemistPoison`, `enemyVictim`, `updateEnemy`, `applyEnemyDamage`) e `abilities.js` (seleção, colisão, efeitos, dano, `dominate`/`syncControl`). Os testes novos exercitam as transições; a cobertura e limites reais estão na revisão operacional.

## Acesso temporário para testar

Acesso implementado: marcar **Testar todas as habilidades** na criação. A run libera as quinze nos slots editáveis, sem depender de itens; slots raciais/de classe permanecem fixos. Custos e recargas são reais, e a liberação não conta como repetição de equipamento para Acumulador.

O modo começa desmarcado; clicar Jogar no menu volta a desmarcá-lo. A escolha é capturada ao iniciar a run. A Prisão de Gelo inicial do Boneco de Neve foi preservada. Sem a opção, o acesso continua dependendo das origens e dos equipamentos.

## Bordas aprovadas e resolvidas na implementação

- Guardar Poder efetivo, potência real dos equipamentos, versão e máximo vital ao lançar. Fúria e defesa/resistência consultadas no impacto/pulso. Não alterar retroativamente os efeitos antigos, que têm contratos próprios.
- Raiva: autoveneno percentual fracionário, sem mínimo ofensivo de1 nem multiplicadores de dano causado; continua sujeito à resistência a veneno e pode matar.
- Dominar encerra Prisão de Gelo e Gancho/puxão/atordoamento sem estilhaçar. Fraqueza e venenos continuam consumindo duração, mas não afetam o aliado. A janela histórica impede cobrar depois os pulsos que pertenciam ao período aliado.
- Aliado escolhe o hostil visível mais próximo; sem alvo segue o jogador até24unidades. Demais inimigos podem atacá-lo. Recompensa de morte normal uma vez, nos dois sentidos.
- Aura/Raiva são efeitos pessoais e persistem ao descer, como Pele de Ferro. Controle Mental e efeitos de mundo são limpos; morte/reinício removem os efeitos e o bônus de Raiva.
- Ícones reutilizados provisoriamente e efeitos funcionais Canvas aprovados. Arte final e renomeação de Raiva continuam fora desta entrega, assim como Cura evoluída.

## Validação executada e limites

Conferir normal/evoluída nos limiares49/50Poder, equipamentos/repetições, recursos/Fantasma/Monge, recarga compartilhada, pulsos sem acumular/adiantar, paredes/corpos, transições de andar/run/morte, pausa por nível e relógio em segundo plano. Controle exige testes de clique como terreno, alvo inválido, projétil atravessando aliado, área/pulso/veneno ignorando aliado, ordens/ataques anteriores, imunidade de chefe, aliados versus hostis e crédito único de morte.

Implementação validada em41suítes locais da versão exata, incluindo `novas-habilidades.cjs` (23casos,500ativações em100combinações e5tooltips) e `controle-mental.cjs` (31cenários), além das nove evoluções anteriores e regressões de combate/recursos/equipamentos/tempo/catálogo. Composição Canvas inspecionada; não equivale a playtest nem validação do navegador nativo. Logs, hashes, tentativas e reversão na revisão operacional, tarefa `P-SKILLS5-IMPL-20261204`. Sem integração, commit ou push.
