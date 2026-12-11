> **Atualização posterior — 10/12/2026:** [ícones e colunas de build, faixa externa de idiomas e troca ao vivo](../../ranking/icones-idioma-externo-20261210/README.md) já aplicados na Principal local. A engrenagem e a faixa usam o mesmo gameLanguage; ranking aberto atualiza conservando contexto. Este documento preserva a entrega anterior; o contrato no link descreve o comportamento vigente.

> **Atualização posterior — 10/12/2026:** o [ranking também foi reorganizado e traduzido](../../ranking/layout-idiomas-20261210/README.md), lendo a mesma escolha da engrenagem. O menu desta entrega continua preservado; referências abaixo a ranking como próxima etapa descrevem o estado histórico desta primeira implementação de idiomas.

# Menu em sete idiomas — 10/12/2026

Estado: **ativo na Principal local**, sem commit, publicação ou sincronização. Escopo confirmado: traduzir somente o menu e acrescentar engrenagem no canto inferior direito; o painel da engrenagem contém o seletor. Ranking interno é apenas o próximo planejamento.

## Uso e funcionamento

A engrenagem abre um painel não modal sobre o próprio menu. Selecionar um idioma atualiza imediatamente Jogar, Instruções, Catálogo, Ranking, os textos de configurações e seus nomes acessíveis. O seletor permanece aberto após a escolha. A engrenagem, o botão fechar, Escape, clique fora e saída por um dos quatro botões fecham o painel. Fechar explicitamente devolve foco à engrenagem; navegar não rouba foco da tela de destino. Tab pode sair do painel e então o fecha.

Idiomas: Português (Brasil), English, Español, Русский, 中文（简体）, Deutsch e Français. A escolha usa somente a chave `chaos-crawl.language` do localStorage. Na primeira visita, valor desconhecido ou erro de leitura, o padrão é pt-BR; não há detecção automática do navegador. Sem permissão de armazenamento, continua funcionando na sessão e avisa se não conseguir gravar. Não apaga dados inválidos nem modifica chaves de perfil, ranking ou cache.

`lang` muda apenas em `#menu` e no painel. O documento e as demais telas continuam pt-BR. Entrar em Instruções, Catálogo, Ranking, criação e jogo continua mostrando o conteúdo português atual. O logotipo Chaos Crawl permanece marca gráfica.

## Arte, tipografia e organização

Aplicada a skill frontend-design, seguindo a arte existente: pedra escura (#302c25), fundo profundo (#111d1c), dourado antigo (#9a7a49), letras creme (#efdab3) e destaque quente (#ffe3ae). Placas, rachaduras, cenário e posições dos quatro botões permanecem intactos. Textos continuam HTML real com relevo curto, sem palavras novas nas imagens. A engrenagem é SVG próprio de metal, sem glifos dependentes de fonte; o painel reutiliza `creation-title-panel.png`.

`menu-locales.js` contém os sete dicionários, com chaves nomeadas estáveis. `menu-i18n.js` aplica textos, persistência e interação do painel, sem dependência de framework. Para editar tradução, alterar o valor da chave no dicionário correspondente e repetir os testes de encaixe. Não traduzir IDs, chaves de armazenamento ou handlers.

Lora existente atende latim e cirílico. Chinês usa fallback local Noto Serif SC, peso 600, em subconjunto dos caracteres desta etapa: **14.880 bytes** no TTF. O CSS incorpora os mesmos bytes para compatibilidade com file:// e inclui integralmente a licença OFL; não consulta fontes remotas durante o jogo. O seletor também usa esse fallback ao mostrar 中文 sob outro idioma. Fonte, licença e procedência em assets/fonts e [font-source.json](font-source.json). Ao acrescentar textos chineses em outra tela, ampliar o subconjunto antes de ativá-los; ele não é uma fonte chinesa completa. Não instalar fontes no Windows.

O tamanho comum dos rótulos segue a escala do jogo: `clamp(7px,3.15cqw,52px)`. O piso menor evita transbordamento no limite mínimo de 200 px do jogo, sem prometer legibilidade confortável nessa dimensão. As placas não foram ampliadas: as traduções atuais cabem em 80% da largura. Configurações se adapta abaixo de 480 px e permite rolagem em alturas muito pequenas.

## Validação efetivamente executada

- `node validation/menu-idiomas.cjs`: sete idiomas, textos/ARIA, reabertura com idioma salvo, valor inválido, armazenamento negado, foco/Escape/clique fora, seleção sem fechar, navegação e preservação de perfil/ranking.
- `node validation/menu-idiomas-visual.cjs`: 196 medidas com as fontes reais — 28 rótulos em 200, 320, 375, 600, 900, 1160 e 1659 px. [Métricas](text-fit.json).
- `node validation/ranking-integracao.cjs`: morte/build/importação/exportação/navegação e 100 combinações.
- `node validation/character-loading.cjs`: carregamento do escolhido, fila após 30s e cache/falhas.
- Asserções DOM de `instrucoes-tela.cjs` reaproveitadas em memória com entrada assíncrona, sem decode de arte nem gerar composições antigas: sete temas/17 páginas, teclado/foco, navegação e perfil/estado preservados. Primeira execução completou as asserções mas precisou ser encerrada por relógio de teste vivo; segunda executou limpeza explícita e terminou com exit 0.
- Sintaxe, diff-check, manifesto jogável e hashes protegidos conferidos. [Proteção](protection.json): 14 arquivos/artes e todo o HTML a partir da tela de ranking iguais ao início da tarefa.

As imagens [sete idiomas](seven-languages-composition.png) e [configurações](settings-composition.png) são composições Canvas de referência, **não screenshots de HTML/CSS**. A tentativa atual do navegador interno retornou `Local browser access is unavailable for this chat`. Não usado navegador externo ou controle do PC. Renderização CSS, select nativo, hover/foco e aceite visual real continuam pendentes. Traduções ainda não passaram por revisão de falantes nativos.

## Continuidade e reversão

Backup seletivo `codex-backups/menu-idiomas-20261210` no Git privado da Principal, com `base.json`, arquivos anteriores e hashes protegidos. Para reverter, restaurar somente os trechos desta entrega em index.html/menu-buttons.css após conferir alterações posteriores e retirar suas novas inclusões de scripts/fonte. Não restaurar HEAD: há ranking, carregamento e artes locais anteriores. Não apagar perfil, ranking nem preferências para reverter apresentação.

Próximo: usuário avaliar o menu local; depois aprovar a execução do [layout do ranking](../../planejamento/RANKING_LAYOUT_IDIOMAS_20261210.md). Outras telas/idiomas completos, sincronização e publicação dependem de tarefa própria. Nenhum subagente ou outra frente foi acionado/editado.

Recibo final: [validation.json](validation.json). Cobertura confirmada de 126 caracteres distintos nas fontes locais, com bytes embutidos idênticos ao TTF. Manifesto jogável: 912 arquivos / 167,092,977 bytes; acréscimo de 35,529 bytes sobre a etapa anterior (arquivo distribuído, não tráfego inicial medido). Teste completo de cópia do pacote não repetido; dependências da entrada e fontes embutidas conferidas.
