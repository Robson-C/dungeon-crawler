# Inventário de Chaos Crawl

Em 26/11/2026, o inventário passou a ser um painel de componentes dentro da área da masmorra. Seu tamanho considera a altura disponível acima dos cinco espaços de habilidades. A masmorra continua visível ao redor do painel. Os rótulos, os valores, os itens e o retrato são renderizados pelos componentes da interface.

## Arquivos

| Arquivo | Alteração |
| --- | --- |
| `index.html` | Estrutura acessível de equipamentos, ficha, saldo, zona de venda e mochila. |
| `inventory-desktop.css` | Dimensiona e posiciona o painel dentro da moldura do jogo. Distribui equipamentos, ficha, saldo, venda e mochila. Mantém cinco encaixes quadrados de habilidades abaixo do painel. |
| `style.css` | Fornece os componentes e a apresentação compacta para áreas de jogo estreitas. |
| `game.js` | Atualiza os valores da ficha e abre o inventário com I. Esc ou clique fora fecham a tela. |
| `inventory.js` | Move e destaca os itens durante o arraste. Cada encaixe desenha seu conteúdo atual. |
| `assets/inventory-desktop.png` | Referência aprovada usada como atlas dos ícones individuais e do encaixe de habilidade. |
| `assets/inventory-frame.png`, `assets/inventory-carved-stone.png`, `assets/inventory-items-painted.png` | Molduras, superfícies, nicho e ícones da interface. |

No PC, somente o painel do inventário cobre parte da área jogável. O posicionamento usa a moldura da masmorra como referência. A barra real de habilidades permanece centralizada na parte inferior ao abrir e fechar o inventário. A partida continua aceitando movimento e ataque. O retrato acompanha a seleção de Raça e Classe. Soltar um item fora cancela o arraste e mantém o painel aberto. A zona de venda é uma área visual reservada para essa integração.

Os espaços de mochila e equipamento usam a transparência do atlas ao redor das molduras. Os cinco espaços de habilidades recortam os cantos externos da amostra. Isso permite ver a superfície de baixo entre os encaixes.

## Integração com o trabalho de sprites

O trabalho visual do inventário foi feito na cópia local de `master`, com base em `996ef6f`. O trabalho de sprites usa o worktree separado do outro chat. Ao integrar, preserve as alterações de Raça e Classe na criação e combine os trechos de `index.html` e `style.css` por seção. A composição de PC fica em `inventory-desktop.css`. As regras de movimentação de itens ficam em `inventory.js`.

## Validação

No Chrome, o painel e os cinco espaços quadrados couberam dentro da masmorra nas janelas de 900 × 600, 1024 × 768, 1366 × 768, 1536 × 900, 1920 × 1080 e 2560 × 1080. As medições confirmaram ausência de rolagem interna e posição idêntica da barra com o inventário aberto ou fechado. Também foram verificados abertura com I, fechamento com Esc ou clique fora, movimento e ataque com a mochila aberta, atualização visível da ficha, arraste entre mochila e equipamento e retratos das quatro combinações de Raça e Classe.

## Slots de equipamento e backup — 26/11/2026

O backup anterior a este ajuste está em `assets/backups/inventory-equipment-2026-11-26/`. Ele contém `inventory-desktop.css`, `style.css`, `inventory.js` e `assets/ARTE_INVENTARIO.md`, com conteúdo verificado por SHA-256 no momento da cópia.

Os seis espaços de equipamento passaram de 118 × 70 para 118 × 102 unidades do layout. O painel ganhou de 12 a 24 pixels de altura conforme a área do jogo. A coluna esquerda foi reorganizada e os espaçamentos da ficha foram compactados. Em uma janela de 1536 × 900, o painel passou de 544 para 567 pixels de altura, e cada espaço de equipamento passou de 79 × 47 para 79 × 68 pixels.

Quando um espaço de equipamento está vazio, `inventory.js` desenha uma silhueta da categoria. O CSS aproveita a transparência do atlas `inventory-items-painted.png`, com filtro monocromático e opacidade de 22%. Os nomes continuam disponíveis no rótulo acessível e na dica ao passar o mouse. Equipar troca a silhueta pelo item e desequipar restaura a silhueta, limpando os estilos específicos da arma anterior.

Os testes no Chrome verificaram as seis silhuetas, arraste de elmo e arma nos dois sentidos, seleção por teclado, movimento e ataque com o painel aberto e fechamento com Esc ou clique externo. Nas janelas de 900 × 600, 1024 × 768, 1366 × 768, 1536 × 900 e 1920 × 1080, o painel coube acima da barra de habilidades sem rolagem interna. As medições também conferiram a largura do painel, o tamanho dos espaços da mochila e a posição da barra de habilidades.

## Prompt da moldura

A imagem `assets/chaos-crawl-creation.png` foi a referência de estilo.

> Create an original, directly usable game inventory panel frame for Chaos Crawl. Image 1 is the existing character-creation screen, provided only as a style reference. Match its illustrated dark fantasy stone plaques, worn brown-charcoal rock, restrained warm bronze/gold highlights, carved bevels, and dramatic yet subtle material detail. Produce one wide 3:2 rectangular 2D frame, perfectly straight front view, flat orthographic UI asset for CSS nine-slice scaling. Center the rectangle on canvas with about 3 percent transparent margin on each side. Four straight continuous edges of consistent modest thickness, about 7 percent of image height, slightly chamfered carved corners. Small warm brass inlays are concentrated only in the corners, straight border spans should be comparatively simple and suitable for stretching. The middle must be entirely empty and genuinely transparent, the exterior transparent too. Keep all stone fully opaque. No text, letters, symbols, icons, characters, slots, screen mockup, background scenery, drop shadows or flare. Present a single isolated rectangular border, almost filling the image.

## Popup dos itens e dano inicial — 27/11/2026

O inventário mostra um popup ao apontar para um item ocupado ou focar o espaço pelo teclado. O painel usa a moldura e a textura existentes do inventário, com ícone, nome e a linha Dano 1–2 para as armas. Espada de guarda reta, sabre, espada de cristal e lança usam o intervalo definido em items.js. Os outros itens apresentam ícone e nome.

O painel fica junto ao slot, com coordenadas fixas no corpo da página e posição limitada à janela. Nas bordas ele pode aparecer à esquerda ou mais acima. A largura acompanha janelas estreitas. O arraste, a troca, o fechamento do inventário, a perda de foco da janela e a rolagem fecham o popup. Os itens usam aria-describedby para vincular o conteúdo ao espaço focado. O título nativo foi substituído pelo painel nos espaços ocupados.

O teste local ../../validacao-popup-dano.cjs conferiu todos os espaços ocupados, nome, ícone e intervalo de dano, foco pelo teclado, espaços vazios, troca, cancelamento de arraste, fechamento, perda de foco, rolagem e reposicionamento. Os limites de posição usaram retângulos e dimensões de janela simulados. A conferência visual interativa está pendente porque o navegador interno informou indisponibilidade neste chat. O teste também cobre a regra de dano e os fluxos de morte e reinício.

O backup ../../backup-antes-popup-dano guarda os arquivos anteriores desta etapa. Os demais elementos do inventário seguem o fluxo já existente.


## Quinta fileira da mochila — 28/11/2026

O usuário confirmou acrescentar somente uma fileira de seis slots: a mochila passa de 24 para 30 espaços reais, todos liberados na partida inicial e no reinício. A grade de PC usa seis colunas e cinco fileiras; sua altura passa de 476 para 596,5 unidades da arte, preservando 114,5 unidades por fileira e seis de intervalo. As variantes compactas também passam a declarar cinco fileiras, sem criar uma linha implícita fora da grade.

O painel de PC usa 900 unidades de altura e reserva oito pixels, além da altura do HUD, na parte inferior. Nos seis tamanhos calculados entre 701 e 1160 pixels da área do jogo, cresce 20 pixels em relação ao layout anterior, com topo preservado e sem deslocar a barra de habilidades. A escala do painel se adapta levemente à altura disponível. A ficha mantém suas dimensões na arte e deixa livre abaixo dela uma faixa de 438 por 48 unidades para futura distribuição de atributos. Essa faixa ainda não tem botões nem regras novas.

A arte, os seis equipamentos, as silhuetas e o portal continuam usando os mesmos arquivos e coordenadas. A questão de sobreposição de HUD/minimapa com o inventário permanece pendente da escolha do usuário, fora deste ajuste. A medição desta etapa é estática; não foi possível conferir em navegador interno. Não confundir os registros históricos de Chrome acima com validação nativa desta versão.


## Legibilidade da ficha — 28/11/2026

A orientação mais recente do usuário é usar a área disponível para ampliar a própria ficha de atributos. A ficha agora começa em y=424 e tem 428 unidades de altura, terminando em y=852, junto ao limite inferior da mochila em y=850,5 e com oito unidades até a borda interna do painel. A largura de 438 unidades foi preservada. O intervalo para os equipamentos acima continua positivo, com seis unidades.

Os atributos usam fonte de 28 unidades, contra 24 antes, aumento de aproximadamente 17%. Nível/XP e Feitiços passam a 26 unidades, com cabeçalho de 36. Com oito feitiços disponíveis, a altura de cada linha de atributo passa de 24 para aproximadamente 28,18 unidades. Os ícones continuam com 28 unidades e intervalo de quatro; os oito ícones usam 252 unidades e ainda cabem nas 257,59 disponíveis após o título. Mochila, equipamentos, habilidades e valores não mudaram.

Foram medidas a fonte Georgia do Windows, todos os nomes e o valor 9999 em seis larguras de PC. A comparação renderizada em Canvas mostra os estados vazio e com oito ícones, mas não é captura de navegador. Métricas e prévia em .git/codex-evidence/ficha-legibilidade-20261128. O navegador interno continua indisponível.

## Camadas e HUD integrados — 28/11/2026

Na integração aprovada, foram preservados os 30 slots, o painel de 900 unidades e a ficha ampliada. O inventário agora usa camada 4 acima dos painéis de canto e não recebe a antiga sobrescrita de camada 2 no CSS de PC. A reserva inferior inclui a barra fina de XP e mantém os cinco slots de habilidade fora do painel. A pendência histórica de sobreposição está resolvida por esta decisão.
