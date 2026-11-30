# Catálogo do menu — 29/11/2026

Atualização de 30/11/2026: a Principal reúne 75 itens, 11 habilidades e 49 combinações de personagem. O registro abaixo conserva o histórico da construção visual. Para a navegação de inimigos vigente, prevalece a separação entre família e tipo descrita em Organização e dados: quatro famílias disponíveis, com Rato/Besouro compartilhando as setas de Monstros; seis famílias e 24 tipos no planejamento completo. Os cinco tipos atuais permanecem ativos; as animações dos dezesseis novos tipos recebidas da Frente 3 estão nas prévias, sem habilitação no jogo ou neste catálogo. As antigas referências a cinco famílias com um membro cada representam a versão anterior.

Escopo escolhido e confirmado pelo usuário: reproduzir a amostra de **itens em grade**, a de **inimigos no livro** e a de **habilidades em galeria**. O botão Catálogo fica abaixo de Instruções no menu inicial. A página é de consulta: não concede itens, não sorteia atributos, não altera a partida e não cria requisitos de desbloqueio.

## Organização e dados

- `catalog.js`: navegação, abas acessíveis pelo teclado, filtros, paginação, seleção, retorno pelo botão ou Esc e consulta às regras existentes.
- `catalog.css`: composição nas coordenadas das três amostras de 1672 × 941; proporções para PC, sem rolagem. O catálogo usa mais largura disponível sem alterar o tamanho da partida ao voltar.
- `index.html`: botão e seção do catálogo; carrega o componente depois de `game.js`.
- `assets/catalog/`: fundos preparados, bordas, placas e ilustrações recortadas. Textos variáveis, valores, controles e seleção permanecem em HTML.
- `tools/prepare-catalog-art.cjs`: preparação offline e reproduzível das peças a partir das artes preservadas. Não é executado pelo jogo e não faz parte da bateria de testes.
- `docs/catalogo-amostras/`: três imagens aprovadas, mantidas como referência de composição.

Itens: os 75 modelos existentes, seis categorias, 18 por página, ícone e nome do modelo. A ficha indica valores de referência do nível 1, base obrigatória ou chance de base de acessório, grupos de extras possíveis e habilidade aleatória. Usa `itemCatalog`, `itemDropRulesByCategory`, `scaleWeaponDamage` e `copyItemStat`; não chama geradores de loot. Todos os cartões usam o ícone original de `item.icon` sobre a mesma moldura/fundo, preparados em `assets/catalog/items`. Armas recebem somente rotação e ajuste de encaixe da miniatura; suas ilustrações e sprites do jogo não são redesenhados. A imagem maior conserva a cópia recortada das margens transparentes da arte original do modelo.

Inimigos: seis famílias e 24 tipos registrados em enemy-definitions.js, dos quais cinco possuem arte e combate disponíveis. O índice mostra as quatro famílias com membros disponíveis: Mortos-vivos, Slimes, Monstros e Fantasmas. Rato e Besouro dividem Monstros e são consultados pelas setas inferiores do livro; as setas param nos limites da família. Famílias sem arte e tipos planejados ficam fora desta consulta. O título da página identifica o tipo, enquanto o índice identifica a família. O seletor de nível consulta enemyStatsAtLevel e não muda nenhum inimigo da partida. O catálogo completo planejado está em docs/inimigos/FAMILIAS_E_TIPOS.md.

Habilidades: dez entradas, seis por página, filtros Físicas/Elementais/Utilidade e ficha de custo, recarga, dano ou proteção, tipo de alvo e efeito. Usa `abilityCatalog` e o PC de `combatRules`. Os seis cartões presentes na amostra usam suas próprias ilustrações recortadas; os demais usam os ícones atuais. O texto completo da habilidade também está disponível no `title` da entrada e da descrição. Não altera ícones ou efeitos durante o combate.

## Arte e ferramenta

Os fundos limpos foram preparados com a ferramenta integrada **image_gen** (skill imagegen), a partir das três imagens aprovadas. Os resultados selecionados foram convertidos em `assets/catalog/items-background.webp`, `enemies-background.webp` e `skills-background.webp`. Os arquivos PNG originais permanecem no diretório de imagens geradas do Codex. As peças derivadas são preparadas com Canvas/Sharp já disponíveis no host, sem novas dependências.

Diretrizes dos prompts de edição usados: manter exatamente a composição, proporções, molduras, cenário, iluminação, título e navegação de cada amostra; retirar apenas o conteúdo dinâmico para receber componentes HTML. Não redesenhar a interface, não acrescentar conteúdo ou sistemas, não criar retângulos pretos de cobertura; preencher as regiões limpas com a própria textura de pedra ou pergaminho. Saída opaca, em paisagem.

- **Itens:** limpar a faixa dos sete filtros em x130–990/y248–307, a grade em x130–990/y334–771 e o conteúdo da ficha em x1040–1538/y215–800. Conservar os três separadores ornamentais, molduras, cabeçalho, abas e botões Anterior/Próxima.
- **Livro:** limpar os cinco botões do índice em x140–380/y240–800; retirar título, subtítulo, esqueleto e sombra da página esquerda. Na direita, limpar seletor de nível, textos, números, ícones e frase inferior; conservar linhas de atributos, separadores, pergaminho, encadernação, cantos e setas de página.
- **Galeria:** limpar filtros em x210–1025/y160–216, seis cartões em x100–1116/y229–794 e conteúdo interno da ficha direita. Conservar sua moldura e separador inferior; manter setas e placa central de paginação, retirando somente o número.

Não usar as imagens de referência completas como substituto de uma página interativa. Os fundos consumidos pelo jogo são as versões limpas; as amostras completas ficam apenas na documentação.

### Correção da placa Catálogo — 29/11/2026

O preenchimento anterior da placa do menu foi rejeitado pelo usuário: o centro tinha uma textura de outro painel, esticada e com emenda visível. Foi substituído por uma ilustração completa de pedra, incluindo a inscrição Catálogo, preparada com a ferramenta integrada `image_gen`, usando o menu aprovado como referência. A peça tem bordas transparentes e textura contínua, sem aplicar uma faixa de preenchimento sobre a placa original.

Fonte preservada: `docs/catalogo-amostras/botao-catalogo-pedra.png`; prompt completo e parâmetros em `botao-catalogo-pedra.json` no mesmo diretório. A peça consumida pelo jogo continua em `assets/catalog/menu-plaque.png` (455 × 85). `node tools/prepare-catalog-art.cjs --menu-only` prepara exclusivamente esse botão e não altera as outras peças do catálogo. A preparação completa também usa esta fonte, para não restaurar o preenchimento antigo.

Em `catalog.css`, a inscrição visual é parte da arte; o texto HTML continua sendo o nome acessível do botão. A imagem preserva sua silhueta transparente sem o recorte poligonal anterior. Posição, dimensões e ação permanecem iguais. Foram conferidos sintaxe, transparência, dimensões e preservação dos estilos internos da página, do HTML, do JavaScript e das outras artes. `catalogo-menu.cjs` passou novamente. Composição local dos três botões em `.git/codex-evidence/botao-catalogo-pedra-20261129/botoes.png`, sem representar screenshot do navegador. Backup seletivo e manifesto em `.git/codex-backups/botao-catalogo-pedra-20261129`.

### Relevo, espaçamento e cursor — 29/11/2026

Após confirmação do novo escopo, os botões desativados do catálogo passaram a conservar `var(--cursor-point)`, incluindo paginação e a seta de nível mínimo do livro. A propriedade `disabled` e o comportamento dos cliques não mudaram. O botão Catálogo subiu de y635 para y625 na escala da arte 1659 × 948 (`top:65.92827%`), igualando os dois vãos de 27 pixels entre Jogar/Instruções/Catálogo. Isso substitui o registro anterior de posição preservada; largura e altura continuam iguais.

O relevo e o contraste da inscrição Instruções foram refinados com **image_gen integrado**, usando o menu e a placa Catálogo como referências. Fonte recortada em `docs/catalogo-amostras/instrucoes-relevo.png`; prompt completo em `instrucoes-relevo.json`. Somente sua silhueta original em x599/y514, 454 × 84, foi aplicada em `assets/chaos-crawl-menu.png`. Comparação de pixels confirmou zero mudanças fora dessa silhueta, incluindo o destaque dourado de Jogar e todo o cenário.

`node tools/prepare-catalog-art.cjs --menu-help-only` reaplica somente esse acabamento. Usa `docs/catalogo-amostras/menu-base-antes-relevo.png` como base imutável, para não acumular transparências ao executar novamente. A geração completa das peças também aplica o refinamento. Futuras edições do menu devem considerar essa base e a fonte de Instruções para não restaurar arte antiga.

Passaram novamente `catalogo-menu.cjs`, sintaxe dos scripts, cálculo dos dois espaçamentos, comparação dos arquivos protegidos, reprodução idêntica da preparação e `git diff --check`. A prévia em `.git/codex-evidence/menu-relevo-espacamento-cursor-20261129/botoes.png` é uma composição Canvas, não screenshot; a conferência nativa continua indisponível nesta conversa. Backup seletivo em `.git/codex-backups/menu-relevo-espacamento-cursor-20261129`. Sem mudança de conteúdo, combate, estado da partida ou outra worktree.

### Aba Itens: cartões e placas uniformes — 29/11/2026

O usuário confirmou corrigir somente Itens, usando a primeira imagem como referência para o padrão de slots. Durante a execução, esclareceu que os ícones devem ser os mesmos do jogo, para preservar a identidade com equipamentos e animações. As variações de armas que haviam sido geradas foram retiradas da implementação e seus arquivos descartados. Nenhuma arma ou habilidade nova foi incluída. A orientação de conservar ícones originais prevalece sobre a reprodução das ilustrações diferentes dos recortes da amostra.

`tools/prepare-catalog-items.cjs` prepara os 65 cartões no mesmo tamanho e com o mesmo fundo escuro/moldura. Não existe mais um tratamento CSS diferente para os primeiros 18. Os desenhos vêm exclusivamente dos arquivos originais de `item.icon`; todas as armas usam o mesmo procedimento de rotação e encaixe da miniatura. Detalhes ampliados mantêm os mesmos arquivos derivados dos ícones originais anteriores. A origem e o SHA256 de cada ícone ficam em `assets/catalog/items/sources.json`. O preparador geral também chama esta etapa; pode-se executar somente `node tools/prepare-catalog-items.cjs` para atualizar a aba.

A ferramenta integrada **image_gen** foi usada somente nas artes finais de interface: slot vazio e kit de placas completas, com fontes/prompt em `docs/catalogo-amostras/itens-v2`. Os recortes das placas mantêm as pontas e bordas completas com `fit:"fill"`; o encaixe anterior recortava extremidades ou esticava uma faixa central de outro painel. Em Itens, filtros, categoria e títulos de seção usam peças próprias, sem `border-image` ou preenchimento emprestado. Esses seletores não alteram as placas das outras abas. Ajustados respiro das descrições, mínimo de fonte dos nomes longos, imagem de cartão em bloco e contorno do sombreado de paginação.

`catalogo-menu.cjs` passou a conferir a origem uniforme dos cartões e a compor todas as quatro páginas gerais e seis filtros. A conferência de espaço dos textos percorreu os 65 itens e registrou 2.256 medidas. As dez composições e `text-layout.json` ficam em `.git/codex-evidence/catalogo-itens-unificado-20261129`; `paginas-revisadas.png` reúne a revisão visual. São composições Canvas e eventos DOM simulados, não screenshots nem uma validação do CSS no navegador. A indisponibilidade do navegador interno continua registrada.

Comparações SHA256 preservaram as 105 artes anteriores do catálogo, o menu, HTML e código do jogo. O trecho de habilidades/inimigos de `catalog.js`, a seção correspondente do CSS e os estilos compartilhados anteriores ao bloco de Itens ficaram idênticos. Todos os detalhes ampliados novos são cópias idênticas dos anteriores. A preparação das peças é idempotente. Backup da etapa em `.git/codex-backups/catalogo-itens-unificado-20261129`. Sem push, commit, integração ou alterações em outra worktree.

### Aba Inimigos: livro, famílias e cabeçalho — 29/11/2026

Escopo confirmado com aplique: corrigir Inimigos e padronizar cabeçalho com Itens. O usuário autorizou adiar o cabeçalho de Habilidades se fosse preciso reorganizar essa aba. Essa exceção foi usada: Habilidades ocupa outra altura, próxima de seus filtros, e permaneceu integralmente como estava para revisão posterior.

O livro novo usa `assets/catalog/enemies/background.png`. O pergaminho da tabela e do nome do inimigo fica livre das linhas fixas que atravessavam os textos; os sublinhados são `border-bottom` do título e das linhas HTML, acompanhando o conteúdo. Ajustados fonte, altura da linha e espaço inferior para que a linha permaneça abaixo dos caracteres, inclusive a cedilha em Carapaça. As placas inteiras do índice e de nível ficam em `family.png`/`level.png` no mesmo diretório. Não usam faixas de textura de outro painel nem recorte das pontas pelo encaixe de imagem.

Título, decoração e Voltar ao menu usam a mesma referência e geometria de Itens. Os controles das abas também mantêm essa geometria, com Inimigos selecionado. A arte foi preparada com **image_gen integrado**, sem gerar criaturas: livro limpo e estado de navegação. Fontes/prompts em `docs/catalogo-amostras/inimigos-v2`. O preparador `tools/prepare-catalog-enemies.cjs` aplica o cabeçalho com transições nas margens vazias, preservando a continuidade do cenário e do livro; também é chamado pelo preparador geral. As cinco ilustrações existentes não foram modificadas.

As setas inferiores têm `disabled`, `aria-disabled` e indicação visual discreta. Não possuem ligação com a mudança de família. O índice lateral continua escolhendo as cinco famílias; o seletor de nível continua funcionando. A futura introdução de membros exigirá conectar a paginação aos dados da família selecionada, sem voltar ao ciclo entre famílias.

`catalogo-menu.cjs` confere ambas as setas bloqueadas individualmente para cada família, valores em diferentes níveis e manutenção da seleção após tentativa de clicar nas setas. Compõe as cinco famílias e o nível 100; confere 72 relações entre a posição inferior dos caracteres e o sublinhado. As imagens/logs ficam em `.git/codex-evidence/catalogo-inimigos-revisao-20261129`. Continuam sendo composições Canvas/eventos simulados; o navegador interno permanece indisponível para conferência CSS nativa.

Backup de oito arquivos e 240 artes em `.git/codex-backups/catalogo-inimigos-revisao-20261129`. A revisão mantém Itens, Habilidades, ícones, ilustrações dos monstros, regras e código de combate. Sem integração, alteração de outra worktree, commit ou publicação.

### Habilidades: cabeçalho comum, encaixes e paginação — 29/11/2026

Escopo confirmado com pode: padronizar o cabeçalho de Habilidades com Itens/Inimigos, preservar as ilustrações e os dados, corrigir imagens que escapavam pelos cantos das molduras e placas com aspecto de recorte, centralizar e estilizar o contador e compartilhar a mesma paginação com Itens. Esta etapa conclui o cabeçalho de Habilidades adiado na revisão anterior.

As três abas agora usam as mesmas coordenadas para Catálogo, Voltar ao menu e as três categorias. Título e retorno usam os mesmos pixels da arte aprovada. A grade de habilidades mantém três colunas por duas linhas, deslocada 20 pixels para baixo, com aproximadamente 10 pixels a menos na altura de cada cartão na escala 1672 × 941. A imagem de cada cartão tem encaixe nos cantos internos e o cartão contém seus filhos. A ficha à direita usa uma moldura inteira e uma imagem interna com cantos próprios; não usa mais `border-image`. Filtros, rótulos dos cartões e tipo da habilidade usam placas completas já aprovadas em `assets/catalog/items`, preservando bordas e pontas. A descrição lateral ganhou margem e ajuste pequeno de fonte para permanecer dentro da ficha.

Itens e Habilidades usam o componente HTML `.catalog-pagination`: seta anterior, placa central com contador e seta seguinte. O contador é centralizado nos dois eixos, com números de largura uniforme. As setas desativadas conservam o cursor do jogo e os limites de página. As três famílias de controles do livro não foram alteradas. A lógica de seleção, filtros, páginas e valores continua a mesma; em `catalog.js` mudaram somente as fontes dos fundos e o tamanho de apresentação da descrição.

Novos fundos consumidos: `assets/catalog/skills/background.png` e `items-background.png`. Em Itens, somente a área dos antigos botões impressos abaixo da moldura foi substituída por piso limpo; todo o restante da imagem preserva os pixels da versão anterior. As 243 artes anteriores do catálogo e 19 arquivos protegidos do jogo/ícones permaneceram iguais por SHA256. Nenhuma habilidade, arma ou criatura foi redesenhada. A arte nova é exclusivamente de interface, preparada com **image_gen integrado**; fontes e prompts completos ficam em `docs/catalogo-amostras/habilidades-v2`. `node tools/prepare-catalog-skills.cjs` prepara somente os dois fundos e é chamado pelo preparador geral. Sua saída é idempotente.

Passaram `catalogo-menu.cjs`, `integracao-ui-sistemas.cjs`, sintaxe dos scripts envolvidos e `git diff --check`. A suíte cobre todas as dez habilidades nas duas páginas, quatro filtros, as 65 entradas de Itens, limites da paginação, seleção, valores, teclado/foco, retorno e ausência de mutação. As dez fichas e os quatro filtros foram compostos para revisão e os textos medidos dentro dos encaixes. Evidências em `.git/codex-evidence/catalogo-habilidades-paginacao-20261129`, incluindo `paginas-revisadas.png`, `text-layout.json` e `verification.json`. São composições Canvas, sem execução do layout CSS nativo; o navegador interno continua indisponível.

Backup seletivo em `.git/codex-backups/catalogo-habilidades-paginacao-20261129`. Somente a Principal foi editada. Sem integração, sincronização, commit ou publicação. Preservar esta paginação, as referências dos fundos e o encaixe das imagens na próxima integração explícita; não restaurar o cabeçalho antigo de Habilidades nem os botões impressos de Itens.

## Validação e limites

`node validation/catalogo-menu.cjs` percorre todos os modelos e habilidades, confere filtros/páginas, os cinco perfis em diferentes níveis, valores de habilidades, navegação por teclado e foco, Esc/retorno, ausência de RNG/mutação e criação de nova partida após consultar o catálogo. Produz composições de revisão em `.git/codex-evidence/catalogo-menu-20261129`. Essas imagens combinam as artes e os valores reais do DOM simulado em Canvas: não são capturas do navegador nem comprovam o layout CSS nativo.

O navegador interno foi tentado nesta conversa e respondeu `Local browser access is unavailable for this chat`; a abertura pelo painel do Codex retornou `queued`. Não foi utilizado navegador externo nem controle de aplicativos. A conferência nativa de layout e interação continua pendente.

## Continuidade

Pérolas são pontuação e a venda já concede pontos, conforme esclarecimento do usuário. Pontuação e títulos estão na outra conversa. Todo conteúdo atual começa liberado; novos conteúdos e desbloqueios ficam para depois. Este catálogo não implementa economia, progresso permanente, novas habilidades ou novos inimigos.

Somente a worktree da Principal recebeu esta etapa. Preservar o componente e seus assets na próxima integração explícita, conciliando apenas os pontos de entrada do menu com o trabalho da outra conversa. Não houve sincronização automática, commit ou push.

Reversão: backup seletivo em `.git/codex-backups/catalogo-menu-20261129/before`, com manifesto SHA256. Repor somente os trechos desta etapa e retirar somente seus arquivos novos, preservando alterações posteriores e o trabalho já existente.


## Cura — 30/11/2026

A consulta agora inclui onze habilidades. Cura fica no filtro de suporte, com arte própria, nome Cura, linha Cura em vez de Dano, alvo Próprio, custo de 20 Energia e recarga de 6s. A potência base é 100% do Intelecto; a descrição informa o dobro recebido pelo Curandeiro. A consulta permanece somente leitura e não executa a habilidade, cura personagens ou sorteia itens. Arte integral em assets/catalog/skill-heal.png e ícone do HUD em assets/abilities/heal.webp.
