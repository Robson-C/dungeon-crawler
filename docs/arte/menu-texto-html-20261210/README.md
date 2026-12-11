# Placas e textos separados no menu — 10/12/2026

Estado: aplicado na Principal local, sem commit/push/sincronização. Escopo aprovado: separar texto e imagem nos quatro botões do menu, relevo mais discreto e preparação para tradução futura, sem mexer nas outras telas. Skills frontend-design e imagegen utilizadas.

## Funcionamento vigente

Os botões Jogar, Instruções, Catálogo e Ranking conservam seus IDs, posições/dimensões e ações. As quatro placas runtime não têm letras: `assets/menu/play-blank.png`, `help-blank.png`, `catalog-blank.png` e `ranking-blank.png`. Mantêm materiais, brilho do Jogar e rachaduras próprias. Originais com letras continuam preservados. O menu usa uma cópia própria do fundo em `assets/menu/background.webp`, com os textos antigos removidos dos dois botões que faziam parte da imagem. A imagem compartilhada `assets/chaos-crawl-menu.png` permanece intacta, inclusive para as outras telas que já a utilizavam.

Rótulos visíveis agora são spans dentro dos botõesHTML, não pixels nem texto em pseudo-elemento. Rótulos iniciais em português: Jogar/Instruções/Catálogo/Ranking. Cada um possui chave estável `data-i18n`: `menu.play`, `menu.help`, `menu.catalog` e `menu.ranking`. Trocar `span.textContent` permite traduzir o rótulo sem nova arte. Não definir aria-label fixo independente do texto: o nome acessível acompanha o rótulo visível. Não substituir o próprio botão nem seusIDs ao traduzir, para preservar handlers.

`menu-buttons.css` centraliza fonte Lora600, tamanho `clamp(12px,3.15cqw,52px)`, cor creme e sombra curta de1/2px. Jogar tem tom ligeiramente mais quente. Todos compartilham a mesma tipografia; não há letras rasterizadas/extrusão pesada. Placa é camada `::before`, rótulo é HTML real. Hover/foco iluminam somente a arte; foco acrescenta sublinhado no rótulo. Jogar/Instruções conservam seus contornos conhecidos para evitar área retangular iluminada. Nomes atuais medidos com a fonte real cabem na largura útil de80%; textos futuros muito longos devem ser revisados no navegador no idioma correspondente, não existe promessa universal de encaixe para qualquer frase.

As regras antigas de aparência dos botões foram retiradas exclusivamente dos blocos do menu em style.css/catalog.css/ranking.css; esse novoCSS vem depois deles. As partes de ranking interno, catálogo interno, criação, instruções e carregamento permanecem intactas. Nenhum JavaScript de lógica ou tradução foi adicionado. O atributo data-i18n prepara pontos de ligação; não implementa dicionário, seletor, detecção ou persistência de idioma e não traduz o resto do jogo. O nome Chaos Crawl no logotipo continua sendo arte/marca, fora do escopo destes quatro rótulos.

## Produção das placas

Built-in image_gen removeu as letras dos quatro recortes como referência, preenchendo a pedra atrás. Prompts exatos: [Jogar](play-prompt.json), [Instruções](help-prompt.json), [Catálogo](catalog-prompt.json), [Ranking](ranking-prompt.json). Fontes antes/geradas em sources, também conservadas no diretório generated_images original. Não houveAPI/CLI ou dependência nova instalada.

`tools/prepare-textless-menu.cjs` normaliza as saídas e usa máscaras das letras/sombra antigas para preencher apenas o miolo. Preserva bordas/glow/lascados originais; não aplica a placa inteira regenerada. Gera as quatro placas finais e fundo específico do menu. O WebP do fundo é lossless: RGBA idêntico ao candidatoPNG. Originais com letras não foram removidos/sobrescritos; ferramentas históricas permanecem como documentação de etapas anteriores, não regeneram os novos assets desta entrega.

## Validação e limites

[Recibo](validation.json): quatro rótulos/chaves únicos no HTML; métricas da fonte real para os nomes atuais; ações/IDs de botões preservados. Ranking-integracao passou menu, detalhes, importação/exportação e encerramento100combinações; character-loading passou; asserçõesDOM existentes de instruções7tópicos/17páginas passaram por execução em memória adaptada à entrada assíncrona, sem regravar composiçõesCanvas históricas. Sintaxe do script e diff-check passaram.

Seis arquivos de lógica/instruções preservados por SHA, além da imagem compartilhada original. Comparação dos blocos de HTML e CSS fora do menu confirmou as outras telas intactas. O novo fundo muda26.079pixels apenas onde havia os rótulos de Jogar/Instruções; todos os outros pixels RGBA coincidem com o menu anterior. Fundo WebP confirmado pixel-exato em relação à composiçãoPNG. Manifesto jogável908arquivos/167.057.448bytes atualizado; pacote completo não foi recopiado/testado por esta alteração visual.

[Comparação dos botões](buttons-comparison.png) e [composição completa](menu-labels-composition.png) usam as placas finais e a fonteLora em Canvas para inspeção de arte/tamanho. São aproximação da composição, não screenshot deCSS nem prova de renderização doHTML. Tentativa navegador interno retornou Local browser access is unavailable for this chat, sem outro navegador/controlePC. Conferência CSS ao vivo, foco/hover nativos e validação de idiomas futuros permanecem pendentes. Não alegar screenshot ou teste visual nativo aprovado.

## Backup e continuidade

Backup seletivo do estado local anterior em `codex-backups/menu-texto-html-20261210` no Git privado, base.json guarda hashes/versão. Osrecortes/fontes da entrega também são preservados. Runtimefundo original e antigas placas com texto intactos; para reverter, retirar menu-buttons.css/import, restaurar apenas os blocos/HTML do menu a partir deste backup após conferir alterações posteriores. Não restaurar HEAD cegamente porque apagaria ranking/carregamento anteriores. Não apagar registros pessoais/cache como reversão.

Ativo apenas na Principal local, reserva encerrada. Sem edição/sync/mensagens às outras frentes, subagentes ou publicação. Próximo seguro: usuário avaliar menu local. Tradução completa ou mudanças em outras telas dependem de escopo próprio.
