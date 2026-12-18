# Itens, equipamentos e geração de recompensas

> **Frente 2 — 49 fontes concluídas, 05/12/2026:** [relatório](../arte-itens/reconstrucao-49-20261205/README.md). Pinturas maiores preservando identidade e estilo; 147 detalhes/cartões ativos atualizados, mantendo 75 sprites/definições e 26 itens anteriores. Catálogo/integridade/resolução passaram. As pendências históricas de 49 fontes abaixo estão encerradas somente nesta Frente 2; os 15 recortes anteriores do atlas conservam resolução nativa. Sem integração ou publicação.

> **Frente2 — detalhes leves,05/12/2026:** [fontes e resultados](../arte-itens/resolucao-20261205/README.md):19detalhes/cartões recuperados sem redesenho(4armas+15equipamentos),26fontes melhores registradas no total,49itens comoriginalmaior ainda não localizado.75sprites/definições/7artesanteriores preservados. Novas mestras offline e detalhes WebPdeaté600px; nenhum carregamento delas na partida. Integração/publicação pendentes.


> **Frente2,05/12/2026 — sete artes ativas:** espada curtav2e seis identidadesv3aprovadas/aplicadas em catálogo/inventário/chão/mão. Empunhaduras em items.js; fontes/saídas em item-art-standard.json e preparadores.18armas/50equipamentos e nomes/IDs/atributos/drop/renderer preservados. [Relatório](../arte-itens/aplicacao-20261205/README.md) e [auditoria dos demais ícones](../arte/AUDITORIA_ICONES_CATALOGO_20261205.md). Avisos anteriores de prévia pendente descrevem a fase antes desta aplicação. Integração/publicação pendentes.


> **Frente2,05/12/2026 — identidade das armas:** estilo de pintura v2aprovado; [seis conceitosv3](../arte-itens/conceitos-v3/README.md) aguardam aprovação de identidade, sem alterar ativos/nomes/regras. Cristal, gumes em brasa, runas e minerais são aparência e não bônus fixos. Mantidos18desenhos, incluindo frigideira.


> **Frente2,05/12/2026 — somente amostra de arte:** [padrão visual v2](../arte/PADRAO_ITENS.md) define referência equilibrada da primeira página, exceto espada curta, sete redesenhos seletivos e18armas preservadas. Amostras de espada curta/machado de batalha/florete em avaliação visual; nenhuma arte ou regra ativa alterada. Fontes, resolução, exportação e limitações documentadas; aplicação e integração dependem de aprovação futura.


Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Catálogo e instâncias

Há 75 modelos: 25 armas e 50 equipamentos nas categorias elmo (head), armadura, botas, colar e anel. Aparência/modelo e status sorteados são independentes; só a arma altera a aparência em combate. Não há escudo/arco/cajado nesse catálogo. Partida inicia apenas com gameItems.shortSword equipado e mochila vazia.

O modelo é definição de catálogo. O objeto gerado recebe nível, raridade, base/extras e possível grantedAbility; a mesma instância segue chão→mochila→equipamento. Movimentar não sorteia novamente.

## Sequência e escala

createDroppedItem: categoria uniforme entre seis → nível → raridade → quantidade de extras → base/extras → modelo visual uniforme da categoria. O chamador usa createItemInstance para chance independente 20% de habilidade, uniforme entre onze, em qualquer categoria/raridade.

Para andar a≤20, nível inteiro uniforme em [max(1,round(a/2)),round(1,5a)]; acima 20, [a−10,a+10]. Escala s=1+floor((nível−1)/5). Arma gerada tem dano[s,3s+2]. Extras de atributo/Armadura usam valor-base×s; recursos máximos/resistências usam valor-base×5s; extras elementais[s,s].

| Raridade | Peso | Extras: quantidade e peso |
| --- | --- | --- |
| Normal |60|0: 50;1: 50|
| Raro |30|0: 20;1: 50;2: 30|
| Épico |10|1: 30;2: 50;3: 20|

Repetição de extras é permitida. Armas: nove opções iguais (quatro danos elementais, quatro atributos, Armadura). Elmo/armadura/botas: Armadura base e tabelas ponderadas próprias. Colar/anel: 60% de base; ausência não reduz extras. Pesos por atributo individual comum/incomum/raro por posição: 20/4/1,15/8/2,10/10/5. Esses grupos são atributos/resistências/dano elemental, não raridade do item. Tabela completa em itemDropRulesByCategory.

Exemplo: arma nível 11 tem s=3 e dano 3–11; extra Força+3. Em categorias compatíveis, resistência+15 e elemental 3–3.

## Drop, baús e coleta

**Principal local · 16/12/2026.** `launchGroundItem` reserva uma célula (16 unidades do mapa) além dos limites da área de descida para itens de chefe, inimigo comum e baú. Se o lançamento puder atingir essa margem, considera o destino original e os centros do anel externo do piso 5 × 5 ao redor da saída. Prioriza o lado em que o jogador está no momento do lançamento, com caminho direto sem parede nem baú. Entre opções equivalentes, prefere células sem outro item. Se esse lado estiver bloqueado, permite outro pouso seguro. A escolha de destino não consome sorteios. Se nenhum ponto servir, o baú mantém os itens pendentes e o andar preserva as instâncias dos drops de inimigos para nova tentativa enquanto o jogador estiver nele. [Teste de regressão](../../validation/drop-escada.cjs).

Comum morto sorteia uma vez: 50% de um item. Chefe gera 1–3 garantidos. Salto 420 ms, quique 180 ms; figura morta desvanece 180 ms. launchGroundItem tenta pousos sem parede/baú. Auto-coleta exige vivo, mesma célula, linha livre, item no chão e vaga. Mochila cheia conserva item.

Baú sólido: sorteio 0/1/2 em 50/40/10%, sujeito a locais disponíveis; dois itens após 240 ms, animação 360 ms. Sem pouso válido conserva objetos pendentes e tenta depois. Desde a correção de 03/12/2026, openChest/updateChests usam actorAlive: Fantasma vivo por Energia abre e recebe itens normalmente; morte ou encerramento bloqueiam. P01 resolvido, com regressão das dez classes e coleta.

## Interações e pendências

Equipar recompõe bônus/habilidades sem preencher capacidade nova: [recursos](02-atributos-e-recursos.md), [inventário](07-inventario-e-reforja.md). Loot/dano usam Math.random; seed do mapa não determina tudo. Curvas de itens e oferta de habilidades ainda precisam de equilíbrio após os novos heróis/inimigos.

## O que o item representa e onde produz efeitos

[Catálogos ativos](CATALOGOS_ATIVOS.md) lista os 75 modelos, 30 títulos e 24 tipos registrados; também expõe as tabelas de extras por categoria. Dano/base/extras do loot são gerados pelas regras, não deduzidos do desenho. A espada inicial tem dano 1–5 do modelo e não passa pelo sorteio de habilidade do loot.

| Estado do objeto | Efeito ativo | Transição |
| --- | --- | --- |
| Catálogo de consulta | Nenhum sobre a run; mostra referências | Não cria instância jogável |
| Drop em voo/quique/pousado | Instância preservada, sem bônus no herói | Só coleta após pouso/condições de alcance e vaga |
| Mochila | Conserva nível/raridade/extras/habilidade, sem concedê-los | Arraste pode equipar, mover, vender ou reservar sacrifício |
| Equipado | Base/extras recompõem atributos e capacidades; habilidade concede acesso | Arma também muda sprite; outros equipamentos não trocam roupa |
| Doador reservado | Ainda é o item da mochila, sem novo sorteio | Cancelar libera; confirmar reforja consome |
| Vendido/sacrificado | Deixa inventário/equipamento | Recompõe acessos/bônus; não retorna no próximo andar/run |

Danos elementais de equipamentos entram apenas no cálculo dos básicos. Poder de um item pode fortalecer habilidades por ser atributo; possuir um extra de fogo no item não acrescenta automaticamente fogo ao Golpe Duplo. Resistências equipadas passam pelo modificador do Elementalista; atributos Vigor/Vontade passam pelos máximos/regeneração; habilidade repetida passa pelo Acumulador. O acessório extra do Goblin participa das mesmas consultas.

Categoria, nível, raridade, extras, modelo e habilidade são sorteios distintos. Matar comum tem chance 50% de gerar um item; a chance 20% de habilidade é aplicada ao item efetivamente criado, não significa que 20% dos inimigos concedam habilidade. Chefe/baú usam o mesmo gerador de itens e as regras do andar atual. Regra de atributo do modelo inicial não deve sobrescrever stats sorteados ao recolher.

Moeda entra pela venda e alimenta pontuação da run; não compra itens nem paga reforja no sistema atual. Ao descer, drops não recolhidos e itens pendentes de baús antigos são perdidos com o andar. Mochila cheia não destrói o drop, mas não mantém o andar após a descida.

## Fontes e cobertura disponível

- [items.js](../../items.js): itemCatalog, createItemInstance, createDroppedItem, itemLevelRange e itemStatScale.
- [game.js](../../game.js): dropEnemyItem, launchGroundItem, dropPose e collectGroundDrop.
- [chests.js](../../chests.js): chestRules, chestCount, openChest e updateChests.

Testes relacionados (execuções da integração atual discriminadas no parecer): [drops.cjs](../../validation/drops.cjs), [drop-animacao.cjs](../../validation/drop-animacao.cjs), [coleta-automatica.cjs](../../validation/coleta-automatica.cjs), [baus.cjs](../../validation/baus.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.
