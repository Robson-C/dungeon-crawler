# Itens e drops — todas as categorias

Regras aprovadas em 28/11/2026. Todas as seis categorias recebem os sorteios descritos abaixo. Armas usam dano obrigatório e nove extras; elmos, armaduras e botas usam Armadura obrigatória e suas próprias tabelas de extras; acessórios usam uma base independente e doze opções com três níveis de raridade dos status. Os bônus dos equipamentos são agregados ao personagem ao equipar, trocar ou desequipar.

## Sequência dos sorteios

Catálogo local ampliado em 30/11/2026: **75 modelos**, com 25 armas e dez modelos em cada outra categoria. As dez armas aprovadas e sua preparação estão em `docs/armas-75/README.md`. A categoria continua equiprovável (1/6); cada aparência de arma tem agora 1/25 dentro da categoria, sem alteração de dano, raridade, extras ou habilidades por aparência.

1. Cada inimigo comum derrotado faz uma única tentativa de drop, com 50% de chance. Sem drop, os demais sorteios não acontecem. O XP é concedido independentemente do resultado. O chefe extra do andar garante 1–3 itens (chances iguais), cada um seguindo os sorteios abaixo, sem a tentativa de 50%; detalhes em `CHEFE_DE_ANDAR.md`.
2. Confirmado o drop, sorteia-se uma das seis categorias com a mesma chance: arma, elmo, armadura, botas, colar e anel. A quantidade de desenhos de cada categoria não altera essa chance.
3. Para qualquer categoria, sorteia-se o nível como inteiro inclusivo na faixa do andar.
4. Sorteia-se a raridade do item gerado: 60% Normal, 30% Raro e 10% Épico.
5. Sorteia-se a quantidade de extras conforme a raridade.
6. Armas recebem seu dano obrigatório e cada extra é sorteado diretamente entre suas nove opções, com chance de 1/9 para cada uma. Elmos, armaduras e botas recebem Armadura obrigatória e sorteiam cada extra pela tabela da categoria. Acessórios fazem uma tentativa independente de status base e sorteiam cada extra pela tabela de sua posição, conforme a seção de acessórios. Os sorteios permitem repetições e não fazem uma etapa intermediária para escolher entre elemento e atributo.
7. Sorteia-se a aparência entre os itens existentes da categoria, sem alterar os desenhos.
8. Separadamente, há 20% de chance de conceder uma habilidade, sorteada com chances iguais entre as dez disponíveis. Essa tentativa acontece para qualquer categoria, nível, raridade e quantidade de status. Acessórios com base vazia e sem extras também podem ter habilidade. Esse resultado não substitui nem consome um status extra.

Os percentuais são condicionais. Os 60/30/10 são a distribuição de raridade de um item gerado depois de escolhida a categoria; não são a chance de obter esse item em qualquer morte. A quantidade de extras depende da raridade do item. A existência da base de um acessório é independente dessa quantidade. A distribuição real de uma partida curta pode variar.

## Nível de todos os equipamentos gerados

Até o andar 20: mínimo igual à metade do andar e máximo igual a uma vez e meia o andar, arredondando para o inteiro mais próximo e com mínimo absoluto 1. A partir do andar 21: andar menos 10 até andar mais 10.

| Andar | Nível possível |
|---|---|
| 1 | 1–2 |
| 2 | 1–3 |
| 3 | 2–5 |
| 10 | 5–15 |
| 20 | 10–30 |
| 21 | 11–31 |
| 30 | 20–40 |

O exemplo 2–5 foi tratado como andar 3, conforme o escopo confirmado. O nível também determina a escala dos valores dos status, conforme a seção abaixo.

## Escala dos status por nível

Todos os valores usam a mesma escala inteira, sem multiplicador de raridade:

```text
escala = 1 + floor((nível do item - 1) / 5)
```

| Nível do item | Escala | Dano físico da arma | Atributo/Armadura | Resistência | Vida/Energia máxima | Dano elemental |
|---:|---:|---:|---:|---:|---:|---:|
| 1–5 | 1 | 1–5 | +1 | +5 | +5 | 1–1 |
| 6–10 | 2 | 2–8 | +2 | +10 | +10 | 2–2 |
| 11–15 | 3 | 3–11 | +3 | +15 | +15 | 3–3 |
| 16–20 | 4 | 4–14 | +4 | +20 | +20 | 4–4 |
| 21–25 | 5 | 5–17 | +5 | +25 | +25 | 5–5 |
| 26–30 | 6 | 6–20 | +6 | +30 | +30 | 6–6 |

Armadura obrigatória, Força, Vigor, Vontade e Intelecto usam o valor de Atributo/Armadura. Resistências usam sua coluna própria; Vida máxima e Energia máxima usam a coluna de recursos. O dano elemental de cada extra usa a última coluna. O dano físico da arma usa a faixa indicada e é sorteado a cada golpe. Os demais status têm valor determinístico pelo nível do item.

## Quantidade de extras por raridade do item

Esta tabela é compartilhada por todas as categorias. O dano físico obrigatório da arma e os status base de elmos, armaduras, botas e acessórios não contam como extras.

| Raridade | Nenhum extra | Um extra | Dois extras | Três extras |
|---|---:|---:|---:|---:|
| Normal | 50% | 50% | 0% | 0% |
| Raro | 20% | 50% | 30% | 0% |
| Épico | 0% | 30% | 50% | 20% |

## Extras das armas

As nove opções são dano de fogo, gelo, veneno e elétrico; Força, Vigor, Vontade e Intelecto; Armadura. Cada escolha tem a mesma chance, mesmo que já tenha aparecido no item. Dois extras de fogo são duas entradas independentes, com suas próprias faixas de dano, sem substituir ou eliminar um deles.

As armas geradas usam a faixa física da tabela de escala. Cada extra elemental usa a faixa fixa da mesma tabela; cada extra de atributo ou Armadura usa seu valor de Atributo/Armadura. A raridade determina a quantidade de extras, sem multiplicar valores.

## Status base e extras dos acessórios

Colares e anéis usam as mesmas regras nesta etapa. Há 60% de chance de receber um status base e 40% de ficar sem base. Esse sorteio não bloqueia nem reduz os extras definidos pela raridade. Uma base vazia pode coexistir com um, dois ou três extras; um acessório Normal pode também ficar sem nenhum status. O item continua ocupando seu slot normalmente.

Os status têm uma classificação de raridade própria dentro da categoria, separada da raridade Normal/Raro/Épico do item:

| Raridade do status nos acessórios | Grupo | Opções |
|---|---|---|
| Comum | Atributos secundários | Força, Vigor, Vontade, Intelecto |
| Incomum | Resistências | Fogo, gelo, veneno, elétrica |
| Raro | Dano elemental | Fogo, gelo, veneno, elétrico |

Cada linha abaixo é um sorteio direto entre doze opções. Os percentuais são por opção, com quatro opções em cada grupo:

| Posição | Cada atributo | Cada resistência | Cada dano elemental | Totais por grupo |
|---|---:|---:|---:|---|
| Base, quando presente, e 1º extra | 20% | 4% | 1% | 80% / 16% / 4% |
| 2º extra, quando existir | 15% | 8% | 2% | 60% / 32% / 8% |
| 3º extra, quando existir | 10% | 10% | 5% | 40% / 40% / 20% |

O sorteio de 60% de existência da base vem antes da escolha de qual status ela terá. Assim, por acessório, cada atributo tem 12% de chance de ocupar a base, cada resistência 2,4%, cada dano elemental 0,6%, e os 40% restantes representam base vazia. Esses percentuais não são usados para os extras: cada extra que já foi definido recebe obrigatoriamente um dos doze status pela sua tabela.

Base ausente não muda a numeração dos extras. Com dois extras e base vazia, o primeiro usa 20/4/1 e o segundo 15/8/2. Com três extras, só o terceiro usa 10/10/5. A base usa sempre a primeira tabela, mesmo em um Épico com três extras. Repetir o status da base ou de outro extra é permitido; cada resultado mantém sua própria entrada e, quando elemental, sua própria faixa de dano.

Os acessórios usam a escala de nível para seus atributos, resistências e dano elemental. Não recebem dano físico obrigatório. Base e extras ficam registrados e visíveis no tooltip e alteram os atributos, máximos, regeneração e resistências enquanto o item estiver equipado. Dano elemental de equipamentos é aplicado ao ataque básico e mitigado pela resistência correspondente do alvo; habilidades mantêm suas fórmulas próprias.

## Elmos, armaduras e botas

As três categorias têm Armadura obrigatória como status base. Esse status não conta como extra e usa a coluna de Atributo/Armadura da escala. Os extras permitem repetição e usam a coluna correspondente ao tipo de status. Nível e raridade ficam registrados; a raridade só altera a quantidade de extras.

Elmos favorecem magia, energia e resistências. Cada extra é sorteado entre Intelecto 20%, Vontade 15%, Energia máxima 15%, Resistência a fogo 10%, Resistência a gelo 10%, Resistência a veneno 10%, Resistência elétrica 10%, Força 5% e Vigor 5%.

Armaduras favorecem sobrevivência e recursos. Cada extra é sorteado entre Vida máxima 20%, Energia máxima 20%, Resistência a fogo 10%, Resistência a gelo 10%, Resistência a veneno 10%, Resistência elétrica 10%, Força 5%, Vigor 5%, Vontade 5% e Intelecto 5%.

Botas favorecem Vigor e proteção elemental. Cada extra é sorteado entre Vigor 20%, Força 10%, Vontade 10%, Intelecto 5%, Vida máxima 10%, Energia máxima 5%, Resistência a fogo 10%, Resistência a gelo 10%, Resistência a veneno 10% e Resistência elétrica 10%.

## Inventário e combate atuais

O tooltip mostra nível, raridade, dano obrigatório da arma, Armadura obrigatória de elmos/armaduras/botas ou base presente do acessório e cada extra em uma linha. Base ausente não cria uma linha de atributo; um acessório completamente sem status ainda mostra nível e raridade. Repetições continuam visíveis. Quando houver habilidade, seu ícone e nome ocupam a última linha do tooltip, sem descrição, custo ou recarga nesse painel. Coletar, desenhar, arrastar, equipar, desequipar ou descer um andar preserva a instância sorteada, sem novo sorteio. Itens no chão pertencem ao andar atual e são perdidos ao descer; uma nova partida descarta os itens da anterior.

Coleta automática: o item entra na mochila quando os pés do herói estão na mesma célula do seu ponto de queda, depois do voo e do pequeno quique. O mapa tem 56 × 56 células; cada uma mede 16 unidades internas. Não há raio de dez células nem coleta em células vizinhas: a comparação usa tileAt. O trajeto até o item deve estar desobstruído. Clicar no item continua criando uma ordem de aproximação, agora até sua célula, com destino no centro para alcançar quedas próximas a paredes; a coleta ocorre assim que entrar na célula. A coleta automática não interrompe caminhada, ataque ou inventário aberto. A mochila aceita somente até a capacidade disponível, sem equipar nem vender automaticamente. Se estiver cheia, o item e sua instância permanecem no chão, sem avisos automáticos repetidos; liberar uma vaga enquanto estiver sobre o item permite recolhê-lo na próxima atualização. Um clique deliberado com a mochila cheia mantém o aviso anterior. Pausa, morte e fim da partida impedem a coleta. Na célula da escada, recolhe os itens que couberem antes de descer; os que sobrarem continuam sujeitos à perda normal do andar abandonado.

## Baús — primeira versão

- Um sorteio por andar define zero baús (50%), um (40%) ou dois (10%). Posições usam uma sequência própria derivada da seed e do andar, sem consumir a sequência que gera mapa ou inimigos. Se não houver posições seguras suficientes, aparecem menos baús em vez de forçar um local inválido.
- Só aparecem em áreas caminháveis alcançáveis, com região 3×3 livre, ao menos oito células de distância da entrada, quatro da escada, duas dos inimigos iniciais e cinco entre baús. A célula 16×16 ocupada pelo baú é um obstáculo físico permanente, fechado ou aberto. Herói, inimigos e Isca precisam contorná-la, com folga para o tamanho do corpo e sem cortar as diagonais. A região livre ao redor mantém caminhos e escada acessíveis. O bloqueio é separado do terreno pintado: a célula continua com piso e a arte do baú, sem virar uma parede visual. A visão e as fórmulas de dano permanecem anteriores.
- Clique no baú fechado: o herói percorre uma rota normal e abre quando estiver a até 24 unidades internas (1,5 célula), com visão desobstruída. Isso é distância para abrir, não para coletar itens. Não há abertura automática ao passar por cima. Inimigos e drops têm prioridade sobre o baú quando as áreas clicáveis coincidem. Mira de habilidade conserva prioridade sobre essas ordens.
- A tampa abre em 360ms. A partir de 240ms, libera exatamente dois equipamentos, cada um criado separadamente com createDroppedItem(depth) e createItemInstance. Categorias, nível, raridade, extras, habilidade aleatória e instância seguem as regras normais do andar. Não há garantia adicional de raridade, chave, armadilha, XP, pontos ou Pérolas por abrir nesta etapa.
- Os itens saltam para perto do baú, com distância inicial de1,25unidade do mapa (20coordenadas internas), procurando piso e trajetória livres fora da célula sólida. A posição de queda reserva espaço para o corpo do herói; há alternativa nos centros das oito células vizinhas. O lançamento pode sair do próprio baú, mas não atravessar outro baú. Drops de inimigos também respeitam essas células ao escolher onde cair. Usam o mesmo voo/quique, ícone e coleta dos drops comuns. A mochila cheia não impede abrir: ambos permanecem no chão até caberem ou até abandonar o andar. Abrir o baú não equipa, vende ou concede diretamente à mochila.
- opened e lootReleased separam a abertura da emissão única dos itens. Cliques e atualizações repetidas não duplicam nem sorteiam novamente. Se não houver nenhuma posição física de queda válida, pendingItems conserva as duas instâncias sorteadas e tenta o lançamento novamente em atualizações posteriores, sem ressorteio ou perda. O baú aberto fica vazio e visível depois de liberar os itens; nenhuma rotina de desenho sorteia recompensas.
- A ordem continua com o inventário aberto. Esc, nova ordem, perda de foco e demais cancelamentos existentes funcionam normalmente. A escolha de nível e perda de foco/tela oculta pausam a animação e a emissão usando o relógio do jogo. Morte/fim não liberam nova recompensa. Troca de andar e reinício descartam o estado anterior, incluindo baús e itens não recolhidos.

Configuração e limites físicos: chestRules, chestCellBounds, chestBlocksPoint e chestBlocksPath em chests.js; movimento usa clearMovementFloor e clearMovementPath em game.js. Projéteis físicos/posições de habilidades consultam o piso disponível e o puxão respeita a colisão dos inimigos; a linha de visão conserva a consulta anterior ao terreno. Arte e prompt: assets/ARTE_BAUS.md e chest-art-production.json. Testes locais: validation/baus.cjs e validation/baus-colisao.cjs, com eventos reais do jogo sobre DOM simulado; conferência no navegador interno da arte original ainda pendente por indisponibilidade.

O dano físico obrigatório já é consultado pelo ataque básico existente. Os extras e a base dos acessórios são aplicados aos atributos, recursos máximos, regeneração e resistências do personagem quando equipados. A troca preserva os valores atuais de Vida e Energia e apenas limita o recurso se o novo máximo for menor; aumentar o máximo não cura nem recarrega. O dano elemental dos extras entra no ataque básico com sua faixa sorteada por golpe e a resistência elemental do inimigo. Não houve mudança no cálculo das habilidades, em custos ou recargas.

A espada inicial permanece com dano 1–5, sem nível, raridade, extras novos ou habilidade. O catálogo de teste usa os modelos originais para conferir suas artes e slots; suas cópias recebem apenas a tentativa independente de habilidade já existente na Principal. Ele não simula os sorteios de nível, raridade e status da morte. Os modelos não são modificados ao gerar itens.

## Onde ajustar

- `enemyDropChance`, no início de `game.js`: chance de qualquer item por morte. Alterar só esse valor preserva os sorteios condicionais.
- `itemSaleValues`, em `game.js`: valores de venda por raridade, em Pérolas (Normal 1, Raro 2, Épico 3). Tipo, nível, atributos e habilidade não entram no preço. Modelos sem raridade explícita usam Normal.
- `itemDropCategories`, ao final de `items.js`: categorias com chances iguais.
- `itemLevelRange`, em `items.js`: faixa de nível conforme o andar.
- `itemRarityRules`: pesos das raridades e da quantidade de extras, compartilhados pelas categorias já geradas. Os pesos atuais somam 100 em cada sorteio.
- `itemStatScale` e `scaleWeaponDamage`, em `items.js`: escala por nível compartilhada e faixa física das armas.
- `weaponDropRules.damage` e `weaponDropRules.extraStats`: dano obrigatório, nove extras exclusivos das armas e seus valores-base. Cada entrada de `extraStats` participa com a mesma chance.
- `accessoryDropRules.baseChance`: chance independente de existir base em um colar/anel.
- `accessoryDropRules.statRarities`: classificação dos status em três níveis de raridade dentro da categoria de acessórios, sem mudar a raridade do item.
- `accessoryDropRules.weightsByExtra`: pesos por opção nos três sorteios posicionais; a base presente também usa o primeiro.
- `accessoryDropRules.extraStats`: doze status dos acessórios, sua classificação, rótulos e valores-base multiplicados pela escala do nível.
- `itemDropRulesByCategory`: vincula as seis categorias às suas próprias regras. `helmetDropRules`, `armorDropRules` e `bootsDropRules` mantêm base Armadura e pesos dos extras aprovados.
- `createDroppedItem`: sequência de sorteios e criação de uma instância independente.
- `itemAbilityChance` e `createItemInstance`: chance independente de habilidade e escolha entre as dez, sem restrição de categoria. `dropEnemyItem` combina `createDroppedItem(depth)` com `createItemInstance`, sem repetir as etapas ao coletar ou equipar.
- `refreshEquipmentBonuses`, em `game.js`: remove a agregação anterior e soma novamente base/extras dos seis slots, preservando efeitos temporários e sem conceder cura ou recarga ao trocar.
- `rollEquipmentElementalDamage`, em `game.js`: sorteia as faixas elementais equipadas no ataque básico e aplica a resistência correspondente do alvo.

Para validar: `node validation/armas-aleatorias.cjs`, `node validation/acessorios-aleatorios.cjs`, `node validation/drops.cjs` e os testes de integração listados em `validation/README.md`. Usam DOM/eventos simulados e Canvas local, sem comprovar o layout ou os eventos nativos do navegador.

## Componentes do ataque — 29/11/2026

Armas e acessórios continuam podendo fornecer dano elemental. Fontes equipadas do mesmo elemento são agregadas em uma parcela; um golpe aplica uma parcela física e até quatro elementais presentes, separadamente. Cada parcela tem mínimo de 1 após Armadura/resistência e seu próprio número: físico amarelo fosco, fogo vermelho, raio dourado, veneno verde e gelo azul. Elementos ausentes não ganham dano mínimo. A parte física usa Força + sorteio da arma, mitigada pela curva de Armadura K=30. Habilidades continuam sem adicionar arma ou extras elementais. Geração, chances, raridade, escala dos itens e seus bônus não mudaram.

## Vigor e Vontade nos equipamentos — 29/11/2026

Cada ponto equipado de Vigor acrescenta 10 à Vida máxima, e cada ponto de Vontade acrescenta 10 à Energia máxima, além de afetar a taxa de regeneração existente. Bônus diretos de Vida/Energia continuam somados separadamente. A troca mantém os recursos atuais, sem cura/recarga gratuita, e limita o excedente ao remover máximos. Nível, raridade, tabelas e valores diretos dos itens continuam iguais.

## Pontuação da partida — 29/11/2026

A pontuação total soma três parcelas: 100 por andar atravessado, 10 vezes a profundidade por inimigo derrotado e 1 por Pérola de Mana obtida vendendo itens. Começar no andar 1 vale zero; alcançar o andar 2 concede os primeiros 100. Os pontos de cada abate são registrados no andar em que ele ocorreu e não são recalculados ao descer. Tempo de jogo, pausa, exploração sem venda e itens ainda na mochila/equipados/chão não acrescentam pontos.

Pérolas representam a parcela de vendas da pontuação. A venda usa somente a raridade: Normal vale 1 Pérola, Raro vale 2 e Épico vale 3. Tipo, nível, atributos, número de extras e habilidade não alteram o preço. A espada inicial é tratada como Normal; os modelos de catálogo sem raridade explícita também valem 1, sem alterar seus atributos ou metadados. A mesma consulta de preço alimenta a prévia ao arrastar e o crédito efetivo. Vender retira o item e libera seu espaço com o mecanismo já existente. Geração, chances, status e capacidade permanecem iguais.

Em game.js, runScoreRules centraliza perFloor=100, enemyPerDepth=10 e perPearl=1. runStats.enemyPoints acumula abates junto do contador protegido por dropRolled. calculateRunScore compõe as parcelas a partir desse acumulador, da maior profundidade e das Pérolas. finishRun registra um resultado imutável em runStats.result com contadores, parcelas e total; a tela final usa esse registro. Uma nova partida zera acumuladores, Pérolas e resultado. O sistema de títulos usa essa pontuação final para sortear um faltante da faixa correspondente e gravar somente o perfil de desbloqueios; detalhes em TITULOS_E_PERFIL.md. A integração inclui a grade de títulos na criação e a apresentação da recompensa final. Recordes e salvamento de partida não foram implementados.

Exemplo: alcançar o andar 3 após derrotar um inimigo no 1, dois no 2 e um no 3 gera 200 de avanço e 80 de abates. Vender dois itens normais soma 2: total 282. Uma venda de cada raridade soma 1 + 2 + 3 = 6. Validar com node validation/pontuacao.cjs, node validation/venda-itens.cjs e as integrações do README. As regras de pausa por nível continuam preservadas.


## Reforja do Ferreiro — 01/12/2026

Exclusiva da classe Ferreiro com personagem vivo e inventário ativo. Um dado no popup de cada extra abre o slot de sacrifício e o botão Reforjar. O alvo pode estar equipado ou na mochila; dano/status base não recebem dados. O material vem somente da mochila, precisa ter a mesma categoria e raridade igual ou superior (Normal < Raro < Épico). Um Épico pode servir a um Raro, mas um Raro não serve a um Épico. Nível do material não limita nem melhora o sorteio.

O material permanece reservado na sua posição original até confirmar; nenhum item é removido ao arrastar. O drop é validado antes do clique sintetizado ao soltar. Esse clique é ignorado; um clique fora separado cancela e libera a reserva. Fechar inventário, perder foco ou reiniciar também cancela. Itens inválidos são rejeitados sem consumo.

Somente ao confirmar é sorteado um substituto para aquele índice de extra: distribuição atual da categoria, pesos da posição para colares/anéis e escala do nível do alvo. Pode repetir, piorar ou duplicar outro extra, como nos drops atuais. Não há escolha do resultado, prévia de sorteio, transferência dos atributos do material, sorteio de raridade/habilidade ou pagamento de Energia/Pérolas. Preservados instância, aparência, nível, raridade, dano/status base, habilidade concedida e demais extras.

Confirmação revalida classe/estado, alvo, extra e material reservado. O consumo é único; confirmação repetida não executa outra transação. Falha de sorteio não consome; falha de atualização devolve a mesma instância do material e os extras anteriores. Reforja equipada recalcula os bônus, limita Vida/Energia aos máximos e preserva as habilidades. Cancelar não oferece resultado sorteado para tentar de novo gratuitamente.


## Integração das origens — 02/12/2026

Status Intelecto migrado para Poder em base/extras, ícone e título, sem alterar chances, níveis, modelos ou pesos. Goblin tem sétimo equipamento normal, abaixo do personagem entre botas/anel, aceitando anel ou colar; participa dos mesmos cálculos e concessão de habilidades. Não cria categoria de drop nova. Acumulador conta fontes equipadas de mesmo ID, incluindo esse slot, sem contar mochila ou fontes raciais/de classe. Interface de reforja preservada para Ferreiro; Fantasma é considerado vivo pela Energia. Arte de itens não mudou.
