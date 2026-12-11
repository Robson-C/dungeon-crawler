# Cabeçalhos com tipografia A — 11/12/2026

**Principal local: aplicado e validado por código/DOM/Canvas. Conferência nativa e aceite da aplicação pendentes. Não publicado.** Tarefa P-TIPOGRAFIA-CABECALHOS-A-20261211; escolha explícita do usuário pela [opção A](../tipografia-previa-20261211/README.md), com autorização de aplicar aos cabeçalhos de Catálogo, Ranking e Como jogar nos sete idiomas.

## Regra ativa

`screen-headers.js` mantém os três h2 em texto real, com idioma próprio e traduções existentes de pt-BR/en/es/ru/zh-CN/de/fr. `carved-lettering.js` desenha esse texto com o material aprovado: pedra clara, bisel, profundidade curta, granulação e pequenas fraturas. O canvas filho é decorativo, `aria-hidden`; o texto do h2 continua disponível para tecnologia assistiva. Não há uma imagem por palavra/idioma. Trocar idioma substitui o texto e refaz o desenho. Atualizações das próprias telas que substituem textContent são observadas e restauram o canvas. Nenhuma alteração de persistência ou regras do jogo.

`screen-header.css` aplica a mesma caixa aos três títulos, centro em50% da largura, como o título pintado do Catálogo; caixa836×100 na referência1672. Fonte latina/cirílica90unidades, chinesa86; limita largura para preservar ornamentos. A integração ajustou somente a escala da opção A para dar folga a acentos/descendentes; a primeira escala98cortava esses glifos e foi corrigida antes da entrega. Material e desenho da opção A preservados.

O retorno, abas, corpo, organização, paginação e dimensões externas das telas não foram redesenhados. **Somente o título do Catálogo recebeu tradução nesta etapa**; conteúdo, abas e retorno pintados continuam como antes. As capturas de composição não devem ser apresentadas como Catálogo integralmente traduzido.

## Fontes e falhas

EB Garamond ExtraBold800 com subconjunto latino/cirílico, derivado da mesma fonte da prévia, renomeado internamente como Chaos Crawl Carved Titles. Chinês usa Noto Serif SC800 com os nove caracteres dos títulos. Mesma técnica de acabamento nos dois alfabetos; não prometer desenho latino para glifos chineses. Licenças OFL/proveniência/cobertura em [fonts.json](fonts.json) e assets/fonts/OFL-*.txt. Os arquivos TTF são fontes preservadas; runtime usa `assets/fonts/carved-titles.css` com fontes incorporadas, compatível com abertura local file:// e sem requisição externa.

O efeito espera FontFaceSet carregar ambas as fontes; evita armazenar desenho de fallback como resultado definitivo. Não repinta enquanto o texto/família/canvas estiverem intactos. Sem fontes, FontFaceSet ou Canvas utilizável, preserva texto HTML legível; não bloqueia a navegação ou partida. Sem MutationObserver, usa atualização direta de idioma, com limitação de não observar resets externos de textContent. Esses recursos existem nos navegadores modernos; o tratamento também permite testes isolados sem APIs de navegador.

## Fundo do Catálogo

Os três fundos anteriores continham a palavra Catálogo. Novos `*-textless.webp` removem somente essa palavra; originais mantidos. Arte produzida por imagegen integrado, fonte preservada em catalog-textless-source.png; recorte composto em x642/y0/390×88 sobre cada fundo e codificação WebP sem perdas. [art.json](art.json) comprova **zero pixels alterados fora dessa região** nos três derivados. Ornamentos/aba/botões ficam na arte original. catalog.js/catalog.css só trocam caminhos desses fundos, sem outra mudança. [Prompt e proveniência](PROMPT.md).

## Validação efetivamente executada

- `node validation/tipografia-cabecalhos.cjs`:21títulos/sete idiomas, máscara sem corte, troca de texto/idioma, restauração após reset da tela, ausência de repintura redundante/loop, fallback de Canvas,54fontes protegidos e18backups. Confere mudanças limitadas a caminhos em catalog.js/catalog.css e retorno preservado em CSS. `functional.json`.
- FontTools: cobertura completa dos caracteres dos21títulos; fontes800 e bytes incorporados iguais aosTTF. `fonts.json`.
- `node validation/tipografia-telas.cjs`: aproveita verificações funcionais existentes do Catálogo com carga isolada:75itens/15habilidades/24inimigos, filtros/páginas/valores/teclado/Escape/retorno e estado do jogo preservado. `catalog-regression.json`. Não regenera composições históricas nem decodifica atlas alheios à tarefa.
- `node validation/ranking-idiomas.cjs`:21vistas/sete idiomas, ordenação/seleção e snapshots preservados.
- Teste existente instrucoes-idiomas.cjs executado em memória com destino de evidência redirecionado para esta entrega:119visitas/sete idiomas, foco/estado, navegação e regras dinâmicas. `instrucoes/functional.json`.
- `headers-*.png`: sete composições dos cabeçalhos, mesmo renderizador/fontes do runtime, escala de tela1160px. Inspecionadas PT/FR/DE/RU/ZH. São composições Canvas, não screenshots CSS. Retornos foram preservados; sua tradução é fornecida pelas telas existentes, não pela tipografia.

A primeira tentativa de regressão antiga catalogo-menu.cjs carregou todos os atlas e terminou por falta de memória nativa (SkBitmap). Não é teste aprovado; foi substituída por carga isolada sem ampliar recursos do jogo. A tentativa de instruções revelou ausência de MutationObserver/FontFaceSet no harness, corrigida com fallback seguro no componente; a repetição passou. Fixtures antigas não foram alteradas para ocultar falhas.

Navegador interno tentou abrir a cópia correta e retornou “Local browser access is unavailable for this chat”. Nenhum navegador externo, controle do PC ou contorno foi usado. Conferência CSS nativa, rasterização real de FontFaceSet e aceite visual do usuário continuam pendentes. Não declarar a tela inteira revisada por causa do teste do cabeçalho.

## Backup, estado e reversão

Backup seletivo18arquivos no Git privado: codex-backups/tipografia-cabecalhos-a-20261211/base.json. Preserva alterações locais anteriores;54fontes fora do escopo protegidos por hash, incluindo os três fundos originais. Reverter somente scripts/imports/CSS/caminhos e documentação desta tarefa após conferir dependências posteriores; não executar reset global. Novos derivados e fontes podem permanecer como evidência inativa. Sem subagentes, edições em outras frentes, sync, commit ou push.

TIPOGRAFIA-TITULO/v1 é a opção A aprovada, aplicada nestes três cabeçalhos. Outros títulos/botões não são automaticamente divergências: têm papéis e referências próprios e não foram auditados nesta tarefa. Histórico da tipografia rejeitada preservado na prévia/revisão; não representa o estado atual destas três aplicações.
