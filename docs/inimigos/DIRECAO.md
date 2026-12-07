# Direção dos inimigos e ambientes

> **Nomes vigentes — 03/12/2026:** `skeleton` = Esqueleto Decapitado; `skeleton-skull` = Esqueleto Errante; `skeleton-worn-armor` = Esqueleto Saqueador; `skeleton-full-armor` = Esqueleto Legionário. Nomes de apresentação atualizados no jogo, metadados/preparadores e prévias. IDs e caminhos técnicos permanecem estáveis. Descrições de aparência e nomes em registros/prompts/imagens históricos conservam a procedência da arte; não são os nomes de apresentação vigentes.

Diretriz explícita do usuário, registrada em 27/11/2026 na Frente 3.

## Liberdade de variedade

Chaos Crawl não precisa se limitar a monstros típicos de masmorra ou a ambientes inteiramente de pedra. Inimigos podem ser estranhos, variados e inesperados. Andares futuros podem usar terra, grama e outros detalhes de terreno para reduzir a repetição visual da partida.

Essas mudanças de aparência não exigem história, realismo ecológico, física realista ou um bioma exclusivo para cada criatura. Preservar a identidade ilustrada do jogo e a leitura de movimento, ameaça e colisão. A variedade visual deve ajudar a rejogabilidade.

Esta diretriz orienta conteúdo futuro; não autoriza implementar terrenos, inimigos adicionais ou novas regras sem escopo próprio aprovado.

## Primeiro conjunto de famílias

| Família | Versão inicial | Caminho possível de variantes |
| --- | --- | --- |
| Esqueleto | Sem cabeça, ossos gastos e tecido rasgado | Com crânio, capacete, crânio em chamas |
| Gosma | Pequena e verde | Maior, venenosa, núcleo incandescente |
| Rato | Magro, pelagem irregular | Gigante, espinhos de osso, contaminado |
| Carapaça | Besouro com casco de pedra | Casco reforçado, cristais, rachaduras de magma |
| Armadura possuída | Armadura vazia e enferrujada | Peças completas, placas negras, energia elemental |

As variantes futuras reaproveitam identidade, movimentos e partes da arte quando isso funcionar visualmente. Silhueta, equipamento, material e efeitos devem ajudar a distinguir a ameaça; o nome e a cor sozinhos não bastam. As progressões acima são exemplos, não conteúdo produzido ou balanceado.

## Proposta do pool

Cada andar seleciona uma lista elegível de variantes e seus pesos relativos. Faixas de profundidade se sobrepõem: uma variante nova começa rara, fica mais comum e pode substituir gradualmente outra. Um inimigo pode sair do pool depois de alguns andares. O número de inimigos é uma configuração separada dos pesos.

Exemplo de planejamento, sujeito a balanceamento futuro:

| Andares | Pesos relativos |
| --- | --- |
| 1–2 | Esqueleto sem cabeça 60, Gosma 40 |
| 3–4 | Esqueleto sem cabeça 30, Gosma 30, Rato 40 |
| 5–6 | Esqueleto com crânio 40, Rato 35, Carapaça 25 |
| 7–8 | Esqueleto com crânio 25, Gosma venenosa 25, Carapaça 30, Armadura incompleta 20 |
| 9–10 | Esqueleto com capacete 35, Rato gigante 25, Armadura incompleta 40 |

Família, variante e pool são conceitos separados. A seed do andar pode determinar as escolhas para reprodução. Os inimigos continuam finitos, sem reaparecer após serem derrotados. Este trecho registra a proposta inicial; a configuração aplicada está descrita no estado integrado abaixo.

## Prévia estática

As cinco imagens em ../../assets/enemies/concepts são primeiras propostas para avaliação. Foram geradas individualmente pelo imagegen integrado, com gameplay-actors.png como referência de estilo. A prancha previa-cinco-familias.png permite comparar ampliações e escalas menores propostas. A escala reduzida é uma simulação de apresentação, não captura do jogo ou tamanho definitivo.

Esse foi o primeiro estágio de prévia estática. prompts.json guarda o texto completo dessas gerações.

## Estado integrado na Principal — 27/11/2026

O usuário aprovou depois a produção de repouso, movimento e ataque nas oito direções, com preparação, impacto e recuperação. A Frente 3 produziu cinco atlas, cada um com cinco vistas e oito poses; as vistas à esquerda são espelhadas para compor as oito direções. Os arquivos finais WebP ficam em assets/enemies, as fontes e os conceitos foram preservados nas subpastas correspondentes e enemy-art-data.js contém os quadros/âncoras.

As cinco famílias foram importadas na Principal por pedido de reunir as Frentes 2 e 3 para teste. A distribuição por seed usa uma sequência separada para conservar o mapa, posições e quantidade de inimigos. O pool de profundidade está aplicado em `game.js` na constante `enemyPoolByDepth`, com os pesos relativos das faixas acima e uma última faixa que continua depois do andar 10. Para mudar a frequência, basta editar os pesos ou as entradas dessa tabela. Para permitir uma família em uma faixa, adicione seu id em `entries`; para retirá-la, remova a entrada ou use peso zero removendo-a da lista.

Os cinco perfis de nível 1 têm atributos inteiros e recursos derivados. Vida = Vigor × 10, Energia = Vontade × 10. Bases completas:

| Família | Força | Vigor | Vontade | Intelecto | Armadura | Vida | Energia |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Esqueleto | 27 | 4 | 2 | 2 | 5 | 40 | 20 |
| Gosma | 21 | 7 | 1 | 2 | 2 | 70 | 10 |
| Rato | 23 | 3 | 1 | 1 | 1 | 30 | 10 |
| Carapaça | 24 | 5 | 1 | 1 | 6 | 50 | 10 |
| Armadura possuída | 30 | 7 | 2 | 3 | 7 | 70 | 20 |

Resistências e dano contra Armadura 10 no nível 1:

| Família | Vida | Armadura | Força | Fogo | Gelo | Veneno | Elétrica | Dano contra Armadura 10 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Esqueleto | 40 | 5 | 27 | 0 | 25 | 50 | 0 | 20,25 |
| Gosma | 70 | 2 | 21 | 25 | 0 | 75 | 0 | 15,75 |
| Rato | 30 | 1 | 23 | 0 | 0 | 25 | 0 | 17,25 |
| Carapaça | 50 | 6 | 24 | 0 | 25 | 0 | 25 | 18 |
| Armadura possuída | 70 | 7 | 30 | 25 | 25 | 0 | 50 | 22,5 |

A gosma favorece resistência por Vida e dano menor; o rato é frágil; a carapaça tem proteção física maior; a armadura possuída é a ameaça mais forte deste conjunto. As resistências são percentuais e entram no dano elemental das habilidades e dos equipamentos. Contra Humano/Aventureiro com a espada inicial, com K=30 são 3–4 acertos para derrotar o esqueleto, 5–6 para a gosma, 2–3 para o rato, 4–5 para a carapaça e 6–7 para a armadura possuída, antes da regeneração. Com a regeneração ativa, os duelos de nível 1 mediram 3–4 para Esqueleto, 5–7 para Gosma e 4–5 para Carapaça. A Vida máxima acompanha cada perfil para desenhar a barra proporcional. Cada andar tem 8 a 15 inimigos comuns, sem alteração de velocidades, habilidades ou pesos do pool por este ajuste. A etapa de chefe opcional de 30/11/2026 acrescenta um inimigo da família predominante, com Vida em dobro, tamanho 50% maior e drop de 1–3 itens, mantendo os demais atributos normais; regras em CHEFE_DE_ANDAR.md.

A progressão vigente é +1 em Força, Vontade, Intelecto e Armadura por nível adicional, com nível igual ao andar. Vigor recebe +1 somente nos andares pares: base + floor(andar/2). Os recursos crescem +10 por ponto de Vigor/Vontade; as bases acima já substituem os valores fracionários anteriores e permanecem iguais nesta redução de crescimento. A regeneração de Vida/Energia é a mesma do herói, por pulso: Vida = máximo × mínimo(0,05; 0,05 × (máximo(0,Vigor)/100)^0,2) × 0,5; Energia mantém máximo × Vontade × 0,001. Vida chega ao teto de 5%/s com Vigor 100, sem barra de Energia inimiga. A fórmula não mudou, mas a recuperação absoluta diminui junto do Vigor e da Vida menores. Mortos não regeneram, e a pausa de nível congela todos. Não foi acrescentada magia inimiga; Intelecto e Energia preparam futuras habilidades. Resistências, IA, cadência, contagens e pesos do pool foram preservados.

O ataque básico do jogador tem intervalo de 0,7s entre os inícios dos golpes. O ciclo dos inimigos dura 1,2s, incluindo preparação de aproximadamente 0,367s e recuperação de aproximadamente 0,833s. A preparação foi reduzida em um terço. O tempo excedente de um quadro é passado à fase seguinte para evitar deriva do ciclo. A movimentação dos inimigos conserva seu limite de deslocamento por quadro. Os golpes próprios usam a mesma distância básica, com arranhão frontal para o esqueleto e os demais ataques corpo a corpo. O ciclo de corrida depende da distância efetivamente percorrida.

O pool atual coloca esqueleto e gosma nos andares 1–2, acrescenta rato nos andares 3–4, carapaça nos andares 5–6 e armadura possuída nos andares 7–8. A faixa 9–10 aumenta a presença de carapaça e armadura e continua para os andares seguintes. As bases ficam em `enemyBaseAttributes`, no início de `game.js`. `enemyStatsAtLevel` soma nível − 1 nos quatro atributos restantes e floor(nível/2) em Vigor, aplica bônus aditivos de futuras evoluções e deriva recursos; `enemyBaseStats` é somente a projeção de nível 1. Uma família que começa no andar 5 recebe quatro incrementos nos demais atributos e dois em Vigor. Planejamento até o andar 50 e proposta de reaproveitamento sem fim em ../../BALANCEAMENTO_ATE_50_E_INFINITO.md; não há variantes ou curva infinita nova implementadas por esse plano.

Na Principal, gelo interrompe essas famílias, a isca pode atraí-las e mortes por qualquer caminho compartilham o drop de 50%, animação e coleta por clique. Passaram os testes locais de inimigos e de integração; a conferência visual e interativa no navegador permanece pendente pela indisponibilidade do navegador interno. As worktrees de origem permanecem preservadas. Este registro não declara encerrada a conversa interrompida da Frente 3 nem altera a sua cópia.

## Recorte da recuperação do esqueleto — Chaos Crawl 2, 28/11/2026

Os quadros 7 e 31 (coluna 7, vistas 0 e 3) do atlas atual contêm na borda esquerda um fragmento do golpe do quadro vizinho. O usuário aprovou limitar somente sua pintura. `enemy-art-data.js` registra `clip` com left 16, top 0, width 176 e height 192; `tools/prepare-enemy-atlases.cjs` conserva esses metadados ao regenerar. `drawFigure` aplica a janela depois da transformação/espelhamento e somente sobre o sprite, mantendo a sombra, célula, âncora e chão originais. As imagens não foram editadas. A janela deve ser revista caso essas artes sejam substituídas.

Passaram `esqueleto-recuperacao.cjs` e `inimigos.cjs`: corpo e demais poses intactos, recuperação nas oito direções, desenho normal/atingido, geração dos metadados e regressões das cinco famílias. A prancha local foi inspecionada e há GIF do ciclo nas oito direções. Aplicado somente nesta worktree, sem integração/publicação; as cópias das outras conversas permanecem preservadas.

A mitigação física atual usa máximo(1, dano bruto × 30 / (30 + Armadura)), igualmente para herói e inimigos. Os atributos acima foram preservados; os danos recebidos e faixas de acertos refletem essa curva. Cada componente elemental presente e cada pulso ofensivo também têm mínimo de 1 após sua resistência.

## Alerta por dano e patrulha — Chaos Crawl 2, 29/11/2026

O dano efetivamente retirado aumenta o raio de detecção inicial de2,875para5,75unidades do mapa (internamente46→92) por2.000ms do relógio da partida. Cada novo dano renova o prazo e mantém o multiplicador em 2. Entram dano físico/elemental da arma, habilidades, projéteis, veneno e dano da quebra de gelo. Notificações de dano zero, congelamento sem dano e inimigos mortos não ativam alerta. Na integração, a resistência de 100% conserva o mínimo de 1 de dano por componente presente e, portanto, esse acerto ativa o alerta. Frações de dano também contam, mesmo sem número flutuante visível. Só o alvo atingido recebe o efeito. A visão continua exigindo caminho livre: receber dano não revela a posição escondida do jogador. Ao detectar, continua a perseguição/busca normal, com limite de6unidades (96coordenadas internas) e memória da última posição realmente vista; a expiração do alerta não encerra uma perseguição válida.

Sem alvo visível nem busca pendente, cada inimigo faz um sorteio de 50% a cada 10.000ms para patrulhar. A primeira verificação recebe uma fase independente entre 0 e 10s, para distribuir as saídas. Os sorteios usam uma sequência própria por inimigo, derivada de seed, andar, índice e posição, sem consumir o RNG de dano/drops nem alterar a geração. Um quadro demorado não acumula sorteios. Durante combate, a próxima verificação é adiada; patrulhas ativas terminam seu percurso antes de considerar outra saída.

A origem é a posição do inimigo ao iniciar aquela saída. Sorteia uma direção e um comprimento de1–3unidades do mapa; tenta comprimentos menores/direções vizinhas se houver parede. Caminha usando velocidade, animação e colisões existentes e retorna à origem com tolerância de0,125unidade do mapa (2coordenadas internas). A navegação de retorno pode contornar um obstáculo. Se a ida ficar bloqueada por 2s, inicia a volta; se não houver rota de retorno, ou a volta também permanecer bloqueada por 2s, cancela a rotina na posição segura atual. Não força passagem nem teleporta. Apenas a checagem de segmentos da patrulha usa amostras de0,03125unidade do mapa (0,5coordenada interna) para lidar com cantos; a visão e a navegação de perseguição mantêm suas regras anteriores.

Detectar jogador ou isca interrompe a patrulha imediatamente. Congelamento impede caminhar. A pausa de nível congela tempo, alerta e patrulha; abrir o inventário continua deixando o mundo em andamento. Os estados privados são associados à entidade e ao andar, sem carregar patrulha/alerta para novos inimigos ou outra partida. Dano, perfis, cadência de ataques, resistências, pool, quantidade, XP, drops e mapa não mudaram nesta etapa.

Ajustes futuros ficam no início de game.js, em enemyBehaviorRules: alertMs/alertMultiplier; patrolIntervalMs/patrolChance; patrolMinTiles/patrolMaxTiles; patrolReturnTolerance e patrolBlockedMs. Alerta é ligado em alertEnemyFromDamage e no callback enemyDamaged de abilities.js. validation/alerta-patrulha.cjs cobre os novos comportamentos junto das suítes existentes de busca, combate, habilidades, isca, pausa e controles. Conferência nativa do navegador permanece pendente.
