# Catálogo completo em sete idiomas — 11/12/2026

**Principal local: implementado e testado em DOM simulado/Canvas. Não sincronizado nem publicado. Conferência CSS nativa e aceite visual pendentes.** Tarefa P-CATALOGO-IDIOMAS-20261211, confirmada pelo usuário. Ranking e Como jogar não foram alterados.

## Comportamento e fontes

O idioma do menu/seletor externo atualiza o Catálogo aberto: Voltar, abas, filtros, famílias, nomes, fichas, unidades, níveis, paginação acessível, descrições, evoluções, títulos nativos e alternativas de imagem. Idiomas: português brasileiro, inglês, espanhol, russo, chinês simplificado, alemão e francês. Não é tradução global do jogo.

`catalog-locales.js` concentra os textos próprios do Catálogo. Nomes dos 75 itens, 15 habilidades, atributos e categorias reutilizam `rankingContentLocales` por ID; os arquivos do Ranking permanecem intocados. Algumas frases curtas também reutilizam o tradutor de tooltip existente. As palavras portuguesas continuam como fontes de compatibilidade; nomes e regras dos modelos do jogo não são regravados. Números das frases são parâmetros preservados na ordem original, incluindo os derivados das regras. Novos textos sem tradução permanecem legíveis no idioma original e entram no diagnóstico `translation.missing()`; o teste exige zero ausências para o conteúdo atual.

`catalog.js` atualiza a apresentação por assinatura de `gameLanguage`. Trocar idioma preserva aba, filtros, página, seleção e nível consultado. Os controles fixos mantêm o foco; cartões recriados restauram o foco pelo ID do item/habilidade. Consultar não consome RNG, concede itens ou altera a partida. A evolução da Cura continua descrita como **planejada**; traduzir sua descrição não implementa o efeito.

## Correção posterior dos filtros — vigente

As capturas do usuário revelaram quebra de palavras nos filtrosPT/EN/RU. O medidor anterior aceitava duaslinhas e superestimava largura útil; os testes abaixo são históricos nesse aspecto. [Correção e novas evidências](../filtros-linha-20261211/README.md): filtros de itens/habilidades emuma linha, nomes completos, fonte ajustada pela área útil real, mesmas placas/posições.

## Arte, texto e encaixe

Os três fundos `*-localized.webp` mantêm posições, dimensões, molduras e cenários dos anteriores `*-textless.webp`. Somente as faces internas de Voltar/Itens/Inimigos/Habilidades foram reconstruídas sem letras por imagegen integrado. [Fonte](header-edit-source.png), [entrada](header-edit-input.png) e [prova](art.json) preservadas: **zero pixels alterados fora das máscaras** nos três derivados. `tools/prepare-catalog-localized-art.cjs` refaz a composição. Não regenera as artes originais.

Os quatro rótulos são HTML sobre as mesmas placas, com texto creme/Lora e relevo discreto; não há uma imagem por idioma. O hover mantém o recorte da placa e sua arte, com o rótulo acima. Título entalhado, posição, ornamentos, organização dos três painéis e paginação existentes foram preservados. As placas originais definem o padrão; a inspeção das composições não substitui o aceite desta aplicação.

`catalog-typography.js` mede texto em unidades da referência 1672×941, mantém as regiões e reduz a fonte apenas quando necessário. Nomes longos, rótulos e parágrafos têm limites próprios; os dois parágrafos normais de uma habilidade usam a mesma escala. Não acrescenta scroll, muda a ordem de leitura ou oculta trechos. A fonte chinesa local Noto Serif SC600 cobre também a pontuação: [proveniência/cobertura](fonts.json), licença `assets/fonts/OFL-NotoSerifSC.txt`. CSS incorpora o subconjunto para funcionar em `file://`, sem requisição de fonte externa. O carregamento explícito das fontes solicita nova medição quando termina; não bloqueia o jogo.

## Validação executada

- `node validation/catalogo-idiomas.cjs`: 798 consultas = 75 itens + 24 inimigos + 15 habilidades × sete idiomas; zero textos ausentes. Compara números das fichas traduzidas com PT, preservação de estado/foco e nível80, perfil/regras/partida; bloqueia RNG durante a consulta. [Resultado](functional.json), [fichas](entries.json), [controles](controls.json).
- `node validation/catalogo-idiomas-layout.cjs`: 2.436 medidas das fichas e 210 controles com fontes reais; sem extrapolar as regiões medidas. Isso não certifica o motor de layout do navegador. [Medidas](layout.json).
- `node validation/catalogo-idiomas-regressao.cjs`: reutiliza os testes funcionais existentes sem decodificar atlas alheios nem regravar fixtures históricas: 75/15/24, filtros, páginas, valores reais, teclado, Esc, retorno e imutabilidade. [Resultado](regression.json).
- `node validation/catalogo-idiomas-composicao.cjs`: sete cabeçalhos e 105 painéis de texto das habilidades, com fonte/tamanho medidos. [Cabeçalhos](headers-seven-languages.png) e `skills-*.png` são composições Canvas, não screenshots CSS; painéis de texto omitem deliberadamente as métricas/ícones e não representam a tela completa. Inspecionados cabeçalhos dos sete idiomas e textos DE/ZH.
- FontTools: todos os 672 caracteres distintos dos textos coletados cobertos por Lora/subconjunto chinês; bytes embutidos iguais ao TTF. Primeira passagem detectou cinco sinais chineses ausentes; incluídos antes do fechamento. Primeira medida encontrou filtro russo longo; rótulo reduzido semanticamente para “Suporte”. Rascunhos `translation-gaps.json` e `source-strings.json` são inventário inicial, não falhas atuais.
- Hashes de fontes protegidas e backups, preservação do cenário, sintaxe dos scripts e fechamento do pacote jogável conferidos. `tools/package-playable.cjs` atualiza o manifesto; não exporta nem publica sem `--copy`/pedido próprio.

O navegador interno retornou **“Local browser access is unavailable for this chat”** nesta tarefa. Nenhum navegador externo/controle do PC foi usado. CSS nativo, rasterização real das fontes e revisão por falantes dos outros idiomas não foram certificados. O aviso de FontFaceSet nos testes é o fallback esperado do harness, que não implementa essa API.

## Backup e continuidade

Backup seletivo de 13 arquivos e hashes das demais fontes no Git privado, `codex-backups/catalogo-idiomas-20261211/base.json`. [Conferência](preservation.json). Reverter somente imports, caminhos, scripts/CSS e documentos desta entrega após avaliar dependências posteriores; não usar reset global. Fontes/artes novas podem permanecer inativas como evidência. Sem subagentes, alterações de outra worktree, sync, commit ou push. Próximo passo: avaliação visual do Catálogo nesta cópia local.
