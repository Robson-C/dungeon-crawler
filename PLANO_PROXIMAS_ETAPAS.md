# Chaos Crawl — plano das próximas etapas

> **Integração local de 03/12/2026:** importadas as entregas concluídas das Frentes 2 e 3: pool de 24 tipos/1–50, catálogo/retratos/nomes e seis humanos (incluindo Curandeiro Hierofante). Preservadas regras 10×10/Poder/passivas/reforja/relógio/baús. Perfis novos base 1 e fallback legado após 50 são provisórios. Sem commit/push ou sincronização reversa. A matriz de estados da referência e o fechamento da integração prevalecem sobre fotografias anteriores de “não integrado” ou “Curandeiro apenas prévia”.

## Situação vigente — 03/12/2026

A ordem de design continua origens → habilidades/evoluções → inimigos → itens, com etapas já executadas discriminadas em [ESTADO_DOS_SISTEMAS.md](docs/referencia/ESTADO_DOS_SISTEMAS.md). Ler [DOCUMENTACAO.md](DOCUMENTACAO.md) para funcionamento/interações atuais. Esta lista não inicia tarefas automaticamente.

Origens10×10, Poder/passivas, regen/recarga por Vontade, reforja e relógio contínuo estão ativos na Principal local; baús/Fantasma corrigidos. Cura=Potência já decidido. Evoluções50P, nova tabela de dez habilidades, retirada de Orbes e curva final de monstros/itens continuam planejadas. Pool1–50 está em andamento na Frente2; cinco novas aparências humanas estão concluídas na Frente3 e ainda não integradas. A versão publicada permanece6ecff3d, sem essas mudanças locais.

**Os registros abaixo são históricos.** Suas expressões “não implementado”, “aguarda decisão” e estados antigos de arte não prevalecem sobre matriz, código e decisões posteriores. Continuam preservados para recuperar propostas/autorizações, não para confundir a próxima tarefa.

## Histórico das próximas etapas

> Consolidação posterior de 02/12/2026: plano de Vontade e dez habilidades concluído na Frente 2, agora disponível integralmente na Principal em [HABILIDADES_FRENTE2_20261202.md](docs/planejamento/HABILIDADES_FRENTE2_20261202.md), com referências e conciliação em PLANEJAMENTO_COMPARTILHADO.md. Fórmula aprovada: `base × 100/(100 + max(0, Vontade−10))`. Categoria de Cura permanece divergente (Potência aqui, Utilidade na origem), aguardando decisão. Nenhum código importado ou implementado. Descrições das dez classes aceitas com precisão de resistências elementais do Elementalista.

> Referência vigente de 02/12/2026: [PLANEJAMENTO_COMPARTILHADO.md](PLANEJAMENTO_COMPARTILHADO.md) consolida direção, dez raças, dez classes propostas, estados aplicados e pendências. A ordem mais recente é raças → classes → habilidades/evoluções → monstros → itens. Ler o plano central e os três STATUS_FRENTE.md antes de assumir uma tarefa. A lista histórica abaixo não é fila de execução automática nem comprova estado atual de integração.

Fechamento racial de 02/12/2026: dez tabelas/descrições aceitas, 1 Armadura por 5 Vigor sem duplicar Armadura inicial; regras finais de Fantasma/Cura/Berserker, Robô, Anomalia, slot Goblin e capa de neve documentadas na seção **Fechamento racial e orientação de implementação** do plano central. O usuário indicou a Frente 3 para sprites/raças, começando pelas prévias; a Principal continua no planejamento. Não alterar código nesta tarefa de registro nem antecipar curva de recarga, que fica para as habilidades. A origem registrou durante a conferência a escolha A Explorador e início autorizado do atlas somente Humano/Aventureiro, em andamento; demais classes/raças ainda fora desse escopo visual.

Atualização de fluxos de classes em 02/12/2026: seção **Fluxos das classes — decisões posteriores** do plano central consolida Monge (recurso livre/comprometido e recuperação/morte), Fantasma Monge (custos só pela Energia livre amarela e perda verde gradual), Acumulador por categorias, Elementalista com piso final zero, Alquimista com três níveis de veneno e −4 Força, Ferreiro confirmado com raridade igual ou superior. Primeira tabela de atributos das dez classes registrada como proposta em revisão. O usuário informou que classificação e planejamento das habilidades estão na Frente 2; não impor categorias localmente. Antes de implementar, confrontar os planos das frentes e apresentar divergências/lacunas. Registro documental não publica nem integra código.

Atualização posterior de 02/12/2026: o usuário aceitou a **tabela revisada das dez classes** e pediu registro sem implementação. Valores exatos de Humano + classe, custos/benefícios e parâmetros de passivas na seção **Tabela numérica revisada das classes — aceita para planejamento**, em PLANEJAMENTO_COMPARTILHADO.md; substituem a primeira tabela acima. Dez descrições curtas foram acrescentadas para avaliação, sem repetir os atributos do painel. Nenhuma atribuição de categorias à revelia da Frente 2, nenhum código alterado e nenhuma afirmação de equilíbrio testado em partidas.

Registrado em 29/11/2026 a pedido do usuário. Este documento é um plano de trabalho; cada etapa registra sua própria implementação e validação. A ordem da lista original não inicia automaticamente nenhuma etapa.

## 1. Melhorar o dano mágico

Atualização de planejamento em 01/12/2026: [quatro atributos e evolução por Poder](ATRIBUTOS_E_TEMPO.md#planejamento-vigente--quatro-atributos-e-evolução-por-poder-01122026). Força = dano básico; Vigor = sobrevivência/desgaste; Vontade = Energia/frequência de habilidades; Poder substitui Intelecto e governa potência de habilidades físicas, mágicas e suporte, com evolução automática planejada a partir de 50. Regeneração de Energia seguirá a curva da Vida; teto defensivo proposto de 75% para Armadura e elementos. Coeficientes de Armadura por Vigor e recarga por Vontade permanecem sugestões para calibrar. Tudo documental, sem implementação.

Próxima ordem explícita: ajustar cada habilidade e sua evolução → raças/classes → monstros → itens, concluindo o planejamento antes de implementar. O documento reúne os onze rascunhos de evolução, distingue decisões de hipóteses e conserva as fórmulas vigentes em seção própria. Não iniciar automaticamente a próxima etapa.

- [ ] Revisar como o dano mágico funciona e como progride durante a partida.
- [ ] Definir a fórmula e o equilíbrio com os atributos, habilidades e resistências antes de implementar.

## 2. Corrigir a caminhada e a direção do personagem

- [x] Investigar o caso em que um clique em uma direção quase reta, aproximadamente entre 90° e 105°, faz o herói caminhar para o lado em diagonal.
- [x] Conferir a direção do clique, a trajetória real e a orientação da animação para identificar e corrigir a divergência.

Aplicado localmente na Frente 3 em 30/11/2026: poses do herói escolhidas em oito setores de 45°, mantendo o ângulo contínuo da trajetória e do combate. Validação local em Node/Canvas: 128 verificações de setores, 4.096 comparações de desenho nas dezesseis combinações e 17 trajetórias por eventos de mouse simulados; regressão de controles aprovada. Conferência visual no navegador não executada; ainda não integrado/publicado pela Principal.

## 3. Reduzir o crescimento da Vida dos inimigos por andar

Observação da partida: mesmo eliminando todos os inimigos, investindo em dano e conseguindo equipamentos considerados muito bons, o combate voltou a ficar demorado perto do andar 15, sobretudo pela quantidade de Vida dos inimigos.

- [x] Fazer o Vigor dos inimigos aumentar em **+1 somente nos andares pares**, como 2, 4, 6 e seguintes.
- [x] Reduzir aproximadamente pela metade o crescimento de Vida vindo dos andares, preservando a Vida base de cada família. A proposta não é cortar a Vida base pela metade.
- [x] Comparar a duração dos combates nos andares 1, 5, 15, 30 e 50, com XP e equipamentos gerados. Os modelos e duelos locais não substituem avaliação de partidas completas pelo usuário.

Aplicação local na Frente 2 em 30/11/2026, após pesquisa e confirmação: Vigor base + floor(andar/2). Outros atributos, XP, itens e fórmulas de regeneração permanecem anteriores. validation/crescimento-vida.cjs compara as duas curvas e exercita o loop real até o andar 50; resultados e limitações em REVISAO_OPERACIONAL.md. O usuário definiu como direção planejar conteúdo/equilíbrio até o andar 50 e reutilizar essa base numa continuação sem limite de andares. BALANCEAMENTO_ATE_50_E_INFINITO.md registra diagnóstico e proposta futura; a curva infinita e novo conteúdo não foram implementados nesta etapa.

Alterações adicionais de Armadura, dano ou dos outros atributos não estão definidas por este item.

## 4. Coletar itens ao passar por cima

- [x] Permitir recolher um item ao passar sobre ele, sem precisar clicar no item.
- [x] Definir o alcance da coleta e o comportamento quando a mochila estiver cheia, preservando os itens que não puderem ser recolhidos.

Aplicação local na Frente 2 em 30/11/2026: coleta na mesma célula do ponto de queda, depois da animação de voo/quique, sem interromper movimento/ataque. O clique leva até essa célula. Mochila cheia mantém a instância no chão; liberar espaço sobre o item permite a próxima tentativa automática. Não há raio de coleta nas células vizinhas. Estado de testes e integração em REVISAO_OPERACIONAL.md.

## 5. Permitir resistências elementais negativas

- [x] Permitir fraqueza a um elemento por meio de resistência negativa.
- [x] Uma resistência de **−10** faz o alvo receber **110% do dano** daquele elemento, antes dos modificadores posteriores.
- [x] Rever os limites e a apresentação das resistências sem confundir resistência negativa com Armadura física.

Aplicação local na Frente 2 em 30/11/2026: resistência sem limite inferior, teto anterior de 100 e mínimo ofensivo de 1 preservados. Nenhum atributo de raça, classe, item do catálogo ou família de inimigo foi rebalanceado nesta etapa. A validação e o estado de integração ficam em REVISAO_OPERACIONAL.md. Sequência atribuída a esta frente: resistências negativas → coleta ao passar por cima → baús → XP relativo → crescimento de Vida dos inimigos; as etapas seguintes aguardam escopo e confirmação próprios.

## 6. Novas raças, classes e seus bônus

Etapas funcionais aplicadas em 30/11/2026 na Principal: Demônio, Vampiro e Fantasma selecionáveis com Aventureiro, Guardião, Elementalista e Alquimista, seguidos do Berserker com as sete raças. Demônio começa com Pele de Ferro fixa; Vampiro tem +50% regeneração de vida sem habilidade racial fixa; Fantasma começa com Isca Ilusória fixa. Berserker tem arte própria e passiva de +1% de dano por 1% de Vida perdida, sem habilidade fixa da classe. Curandeiro também foi incluído nas sete raças, com Cura fixa e dobro da cura recebida de habilidades, sem alterar a regeneração natural. Ferreiro teve a etapa visual/jogável concluída nas sete raças, sem bônus ou habilidade fixa adicional e com a reforja indicada como futura. São sete raças e sete classes jogáveis, totalizando 49 combinações. Essas três raças, Berserker, Curandeiro e Ferreiro usam modificadores de atributos neutros provisórios; resistência a fogo/fraqueza a gelo do Demônio e demais balanceamentos permanecem pendentes. O sistema de reforja do Ferreiro continua para etapa posterior.

| Opção | Categoria | Característica solicitada |
| --- | --- | --- |
| Demônio | Raça | Resistência a fogo, fraqueza a gelo e habilidade fixa Pele de Ferro. |
| Vampiro | Raça | Bônus de **50% sobre a regeneração total calculada**, podendo ultrapassar o limite comum: **5%/s passa a 7,5%/s**. |
| Ferreiro | Classe | Seleção e arte nas sete raças. Reforja de um extra por sacrifício aplicada em 01/12/2026, sem habilidade ativa fixa; conferência visual nativa pendente. |
| Curandeiro | Classe | Cura fixa instantânea em si mesmo e dobro da cura recebida de habilidades. Sem bônus adicional de regeneração natural. Aplicado às sete raças. |
| Berserker | Classe | Passiva de +1% de dano por 1% de Vida perdida, antes das defesas. Sem habilidade fixa da classe; Golpe Duplo continua disponível por equipamentos. Aplicado às sete raças. |
| Fantasma | Raça | Isca Ilusória fixa, aplicada nas quatro classes atuais. |

- [ ] Balancear também os bônus e as penalidades de atributos dessas opções, conforme a orientação do usuário.
- [ ] Definir os valores das resistências e fraquezas do Demônio.
- [x] Vampiro: bônus racial aplicado sobre a regeneração normal, depois do teto da taxa. Afeta somente Vida; Energia e o máximo de Vida permanecem sujeitos às regras anteriores. Descrição do card: +50% regeneração de vida.
- [x] Fantasma confirmado como raça e incluído na criação, seleção/sorteio, retratos e partida, com Isca Ilusória fixa e atributos raciais neutros provisórios.

## 7. Novas habilidades e efeitos contínuos

| Habilidade | Efeito solicitado |
| --- | --- |
| Cura | Aplicada: 100% do Intelecto, 20 Energia, recarga de 6s, sem mira, limitada à Vida máxima. Curandeiro recebe o dobro. Também disponível pelo pool existente de habilidades dos equipamentos. |
| Incendiar | Deixa o alvo em chamas e causa dano ao longo do tempo, como o veneno. |
| Corrosão | Dura alguns segundos e reduz a regeneração em **50%**, além de reduzir a Força em **10%**. |

- [ ] Definir potência, duração exata, custo, recarga, aplicação e eventual acumulação de cada efeito.
- [ ] Manter a unidade de PC de 0,5s em consideração ao definir os pulsos dos efeitos contínuos, sem confundir dano por pulso com dano por segundo.

## 8. Planejar as famílias de inimigos até o andar 50

- [x] Registrar as seis famílias e os 24 tipos aprovados e separar família de tipo no código, preservando os cinco inimigos atuais. Aplicado localmente na Frente 3 em 30/11/2026; detalhes em `docs/inimigos/FAMILIAS_E_TIPOS.md`. Esta organização não conclui as artes, animações, balanceamento ou distribuição abaixo.

- [x] Preparar artes/animações dos 24 tipos nas seis famílias; os dezenove candidatos permanecem exclusivos das prévias. Naturais concluídos localmente em 01/12/2026.
- [x] Registrar uma proposta detalhada de pool dos **50 andares**, ampliando o horizonte anterior de trinta. Tabela, estreias, regras candidatas de sorteio e pendências em [Famílias e tipos — plano do pool](docs/inimigos/FAMILIAS_E_TIPOS.md#plano-detalhado-do-pool--andares-1-a-50).
- [ ] Revisar e fechar a distribuição junto dos demais planos, antes de implementar. Todos os tipos são apresentados até o andar 40; 41–50 recombinam conteúdo conhecido.
- [ ] Implementar o pool somente após concluir o planejamento e receber autorização própria.
- [ ] Definir atributos, habilidades e faixas de aparição de cada variante, mantendo o sistema de atributos compartilhado com o herói como referência para o balanceamento.

Direção explícita de 01/12/2026: por enquanto apenas documentação. Ordem de planejamento: pool de inimigos → valores base e modificadores de raças/classes → atributos e crescimento dos inimigos → itens. O ajuste dos equipamentos será feito por último para calibrar sua contribuição à progressão; conferir antes se Vida/Armadura/regeneração dos inimigos não produzem uma diferença excessiva. Não iniciar a próxima implementação ou o balanceamento das origens automaticamente. As regras numéricas propostas de composição são hipóteses, não testes de equilíbrio concluídos.

## 9. Chefe opcional perto da escada

- [x] Criar um chefe extra com **Vida em dobro** e **tamanho 50% maior**, mantendo ataque e demais atributos normais. Escopo atualizado e confirmado em 30/11/2026; substitui o antigo bônus de ataque.
- [x] Posicioná-lo inicialmente a **2–6 células da escada** (32–96 unidades internas), com colisão ampliada e rota livre até a escada com ele vivo.
- [x] Preservar a possibilidade de descer imediatamente: **não será obrigatório derrotar o chefe para avançar**.
- [x] Usar a família mais numerosa do andar, com desempate pela seed, fora dos 8–15 comuns. Garantir 1–3 itens pelas regras normais do andar; XP/pontos normais de um abate. Detalhes em `CHEFE_DE_ANDAR.md`. Aplicação local da Frente 2; integração/publicação não realizadas.

## 10. Baús aleatórios

- [x] Adicionar baús com posição de aparecimento aleatória.
- [x] Definir quantidade, chance por andar, conteúdo e interação, mantendo os pontos de aparecimento acessíveis.

Aplicação local na Frente 2 em 30/11/2026, aprovada com confirmo: zero/um/dois baús com chances 50/40/10, em posições acessíveis afastadas da entrada e da escada. Clique aproxima e abre ao lado. Dois equipamentos pelas regras normais do andar são lançados no chão; mochila cheia preserva os itens. O baú permanece aberto/vazio, sem repetir recompensa nem dar XP/pontos. A abertura tem arte própria em quatro quadros. Correção física aprovada na sequência: a célula inteira bloqueia passagem, fechado ou aberto; atores contornam e itens caem fora dela. O bloqueio separado preserva terreno e inimigos anteriores da seed. Não há chaves ou armadilhas nesta versão. Testes e pendência de conferência nativa em REVISAO_OPERACIONAL.md; integração/publicação não realizadas por esta etapa.

## 11. Balancear XP por nível relativo

- [x] Substituir a recompensa fixa por uma progressão que considere o nível do inimigo em relação ao nível do herói.
- [x] Quando os níveis forem iguais, uma morte concede **7% a 13% do XP necessário para subir de nível**, buscando aproximadamente **dez inimigos para um nível**.
- [x] Inimigos acima do nível do herói concedem bônus; inimigos abaixo concedem menos XP. O efeito aumenta com a diferença de níveis.
- [x] Aplicar curva e limites iniciais para conter ganhos extremos e manter retorno contra inimigos fracos; equilíbrio de partidas reais continua sujeito à avaliação do usuário.
- [x] Usar números absolutos equivalentes ao padrão percentual solicitado: **1.000 XP por nível** e recompensas inteiras.
- [x] Definir a variação, a curva de bônus/penalidade e seus limites antes da implementação.

Aplicação local na Frente 2 em 30/11/2026, após confirmação explícita: base uniforme entre 70 e 130, multiplicador 1,20^(nível do inimigo − nível do herói), arredondamento final para baixo e limites de 10–300. Preserva excedente, dois pontos por nível e pausa. Sorteio próprio de XP não muda os drops. Testes, limitações e estado de integração/publicação em REVISAO_OPERACIONAL.md. O crescimento de Vida dos inimigos permanece como próxima etapa, sem alteração automática.

## 12. Avaliar a transformação em aplicativo

- [ ] **Após as etapas anteriores**, avaliar a possibilidade de transformar o jogo em aplicativo.
- [ ] Definir as plataformas desejadas e verificar controles, persistência de dados, funcionamento offline, empacotamento e distribuição conforme o destino escolhido.

Nenhuma plataforma ou tecnologia de aplicativo foi escolhida por este plano.


## Ferreiro — reforja, segunda etapa

A etapa 1 adicionou somente a classe e sua arte. A segunda etapa foi proposta e aprovada em 01/12/2026: dados por extra, slot de sacrifício por arraste e confirmação pelo botão Reforjar. Implementação funcional aplicada na Principal; resultados e limitação visual na revisão operacional.

- Um dado ao lado de cada atributo extra permite ressorteá-lo individualmente: três extras, três dados.
- O sacrifício deve ser um equipamento da mesma categoria e de raridade igual ou superior ao item trabalhado: Épico pode servir para Raro; Raro não pode servir para Épico.
- O resultado é um novo sorteio, sem escolher o atributo desejado; pode repetir ou piorar.
- Preservar nível, raridade, status base e os demais atributos do item.
- O alvo pode estar equipado ou na mochila. O sacrifício vem da mochila e permanece reservado no slot original até confirmar; cancelar não consome nem ressorteia.
- O drop é processado antes do clique sintetizado ao soltar; esse clique não fecha o slot. Um clique fora separado cancela. Fechar o inventário, perder foco ou reiniciar também cancela.
- Usar nível e tabelas de extras do alvo, incluindo os pesos da posição para colares/anéis. Manter a habilidade e a instância do item. Nenhuma Pérola ou Energia adicional é cobrada.


Atualização vigente em 01/12/2026: a reforja descrita acima está funcional na Principal; as referências anteriores a reforja futura descrevem a etapa visual de 30/11. Falta a avaliação interativa/visual nativa, pois o navegador interno não inicializou. Nenhuma nova habilidade, raça, balanceamento, integração de frente ou publicação foi incluída nesta etapa.


## Regra global de pausa — aplicada em 01/12/2026

Por confirmação explícita do usuário, somente a distribuição de atributos ao subir de nível pausa uma tentativa ativa. Abrir inventário, reforja, seletor/mira ou alternar janela/aba não congela movimento, ataques, IA, efeitos, recargas, baús/coleta e recursos. RAF/timer compartilham relógio e compensam intervalos observados sem duplicar, preservando dívida em lotes finitos. Retomar após distribuição não compensa o período que ficou pausado. Encerramento/abandono termina a tentativa; não é um menu de pausa retomável. Testes e limites reais do agendamento de navegador estão documentados em ATRIBUTOS_E_TEMPO.md e na revisão operacional.


## Etapa funcional das origens — 02/12/2026

Principal executa o escopo confirmado de dez raças/dez classes com placeholders visuais, migração para Poder e passivas/slots. Não depende de aguardar sprites da Frente 3; `characterAppearance` separa o visual e as regras. Cura é Potência por decisão posterior ao snapshot da Frente 2. Evoluções50P, reescrita/balanceamento das habilidades e pool1–50 não estão sendo antecipados. Estado e validações na revisão operacional/status e bateria vigente em validation/README.md. Artes definitivas e integração dependem de pedido próprio; sem publicação.
