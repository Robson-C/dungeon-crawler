# Design vigente — ranking de Chaos Crawl

Escopo deste registro: somente ranking, aprovado em10/12/2026 e refinado em11/12/2026. Menu/criação/jogo/catálogo/instruções continuam com seus contratos próprios. [Direção e região medida](docs/ranking/indexeddb-5000-20261210/BRIEF.md).

Basalto escuro verde-petróleo com moldura bronze estreita e uma divisória horizontal; sem grandes placas de abas. Fundo raster sem texto em assets/ranking/table-background.webp, procedência no recibo da entrega. Marfim principal #f1e4cb, dourado de seleção #f2c783, secundário #bdc3b2. Corpo emLora, fallback Ranking Noto Serif SC local para chinês. Título usa [TIPOGRAFIA-TITULO/v1](docs/interface/tipografia-cabecalhos-a-20261211/README.md): opção A EB Garamond800/Noto Serif SC800 com canvas decorativo, textoHTML acessível/traduzível. Textos e números seguem editáveis, sem palavras fixas no fundo.

Quadro1672×941 proporcional dentro do limite comum do jogo. Título/Voltar/resumo no topo, tabela rolável com herói/andar/pontos/data e cabeçalho fixo. Sem paginação; linhas60unidades e montagem por janela acima de100registros. Ordenação discreta no cabeçalho. Seleção bronze/verde sutil, preservando a rolagem. Rodapé em três regiões: identidade estática,11valores em pares e duas fileiras fixas para equipamentos/habilidades, sem scroll. Cabeçalho32unidades, legendas17com espaço fixo37,4unidades/duas linhas; nomes maiores completos nos tooltips. Equipamentos70 e habilidades60, sem deslocamento da fileira seguinte por texto. Sem ficha completa, ação ou navegação extra ao clicar. Tooltips imediatos por hover/foco, materiais do jogo, sete idiomas, fora do recorte do painel.

Versão atual de desenvolvimento inclui15partidas fictícias por padrão no próprio histórico, conforme autorização explícita; remover lote antes da versão definitiva. Estado vazio continua implementado para banco sem amostras. Carregamento/gravação/falha são estados explícitos, sem declarar sucesso antes do commit.

Revisão: navegador interno1280×720 e painel~984px conferidos com dados sintéticos isolados e7idiomas; tipografia/glifos/medidas complementares em Node/Canvas. Sem diff automatizado da Impeccable ou revisão por falantes nativos; arte do herói/itens vem do jogo, diferente das ilustrações conceituais.

## Histórico — revisão da amostra,10/12/2026

[Contrato histórico](docs/ranking/amostra-testes-20261210/README.md): tabela30unidades/5linhas60, retratos96×58 e busto~200×270 reutilizando HUD/estáticos; identidade/atributos/loadout1,52/1,08/2. Cabeçalho único Equipamentos e habilidades, ação da ficha ao lado para liberar a largura das habilidades. Ícones70/60, legendas17 com quebra completa e rolagem em builds traduzidas extensas. Singular/plural em7idiomas. ComposiçõesCanvas e100retratos inspecionados; renderização CSS atual não conferida por indisponibilidade do navegador interno. A conferência nativa anterior não certifica esta revisão.


## Regra vigente,11/12/2026

[Entrega de rolagem/fileiras](docs/ranking/rolagem-20261211/README.md) supera paginação/ficha/scroll interno descritos na revisão histórica. Validação atual local por DOM/fontes/Canvas; rolagem, cabeçalho fixo e line-clamp nativos ainda pendentes por bloqueio do protocolo local no navegador interno. A conferência nativa antiga não certifica esta revisão. Nenhuma nova arte ou tipografia visual nesta etapa.


## Voltar — ajuste de11/12/2026

[Contrato vigente](docs/ranking/voltar-20261211/README.md): placa sem texto assets/menu/help-blank.png reutilizada literalmente no Voltar, proporção454:84 em310×57,3568unidades, Lora25e recuo32por lado. Texto emHTML separado, hover/foco só na arte com mesmo recorte de Instruções; foco sublinha, sem retângulo. Substitui apenas a antiga placa comprimida do ranking. Tamanho/moldura das telas preservados: largura comum, ranking~15px menor em altura com1160px de largura, diagnóstico sem mudança de layout. Métricas/Canvas/testes locais aprovados; hover/CSS nativo ainda pendente.


## Altura externa vigente — 11/12/2026

[Contrato](docs/ranking/altura-skill-20261211/README.md): mesma expressão de altura do menu em vez da proporção1672:941 anterior. Em1.160px de largura,668px de altura externa; fundo acompanha a caixa, com adaptação vertical de2,32%, sem nova arte. Conteúdo percentual se adapta; escala por largura de textos/ícones/Voltar preservada. Testes locais de dimensões/fileiras aprovados; renderização CSS nativa pendente. Supera somente o diagnóstico anterior de altura menor.


## Direção vigente — cabeçalho e moldura, 11/12/2026

[Contrato](docs/interface/cabecalhos-ranking-20261211/README.md) supera o cabeçalho/moldura fina anteriores: CABECALHO/v2 do Catálogo em ranking e instruções, Voltar à esquerda e título HTML central ornamentado, sem placa. MOLDURA-PAINEL/v1 no ranking, pedra escura/bronze mais espessos, duas regiões largas com divisória horizontal. Tabela e ficha mantêm organização/informações; recuos mínimos preservam área útil. Mesma altura externa do menu. Referências confirmadas; aplicação local testada, aceite visual do usuário e CSS nativo pendentes. Registro de padrões é a fonte vigente para outras superfícies.


## Respiro do cabeçalho — vigente,11/12/2026

[Contrato](docs/interface/ranking-catalogo-respiro-20261211/README.md): fundo table-background-v3.webp com borda superior próxima194/941, títuloA integral centralizado emfaixa ampliada. Rejeitada a tentativa anterior de encaixar o título com95% e margens quase nulas. Em1160px, aproximadamente29px acima e30px abaixo do conjunto. Lista inicia33,3% e tem26,1% de altura; resumo28%. Final da lista59,4% e ficha63%/bottom5% preservados. Avisos abaixo do resumo reservam espaço ao aparecer. Fonte/tabela/detalhes inalterados. Aplicado/testado localmente, visual nativo pendente.
