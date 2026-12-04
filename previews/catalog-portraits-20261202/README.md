# Prévias de ilustrações próprias do catálogo

> **Decisão posterior, 03/12/2026:** usuário aprovou e pediu aplicar as quatro artes. Originais aqui preservados; cópias de produção em assets/catalog/portrait-sources, consumidas pelo preparador conforme portrait-illustrations.json. A prancha continua sendo a prévia original apresentada, incluindo o Slime antigo, e não deve ser interpretada como captura atual do jogo. O texto de escopo abaixo conserva a etapa de avaliação anterior.

Escopo confirmado em 02/12/2026: criar quatro ilustrações em alta definição e compará-las no espaço da ficha, usando o Esqueleto como referência. **Somente prévias; nada foi aplicado ao catálogo ou aos sprites.**

## Avaliação

- `comparacao-fichas.png`: mesma área de imagem da ficha nas seis amostras. Primeira linha: Esqueleto atual, Slime atual ampliado, Slime novo. Segunda: Fantasma, Golem de barro e Cogumelo novos.
- `*-ficha.png`: páginas individuais da comparação.
- `slime-blue.png`, `ghost.png`, `golem-clay.png`, `mushroom.png`: originais integrais e transparentes gerados com `image_gen` integrado, preservados sem retoque.
- `prompts.json`: quatro prompts completos, parâmetros, referências por papel e localização original de cada saída.
- `images.json`: dimensões, transparência e limites visíveis das fontes.
- `comparison-metrics.json`: mesmas coordenadas de apresentação para todos. As quatro novas figuras são reduzidas para a ficha; não há ampliação para simular detalhe.

Esqueleto foi referência de acabamento; a folha de cada criatura foi referência de identidade. Cada retrato foi gerado separadamente. As novas figuras têm 836–1214 pixels de largura visível e 651–1116 de altura visível, com alpha. Tamanho de arquivo não prova equivalência artística: estilo, identidade e acabamento continuam sujeitos à avaliação do usuário.

Comparação inspecionada: aparecem as quatro figuras completas, sem quadro vizinho, sobre o pergaminho existente. A diferença de definição do Slime atual pode ser avaliada diretamente ao lado da proposta. As figuras novas mantêm as categorias e cores das referências, mas são interpretações próprias e podem exigir ajustes de expressão, volume ou textura.

`node previews/catalog-portraits-20261202/build-preview.cjs` refaz somente a montagem local. Usa o fundo, fonte e coordenadas atuais; limites visíveis servem apenas ao enquadramento da composição. Não altera os originais nem escreve em assets ativos. A montagem é Canvas e não representa captura de navegador ou modificação da interface.

Aplicação no catálogo depende da aprovação posterior dessas artes. O recorte atual e a pool funcional permanecem intactos. Backup, preservação de arquivos e continuidade estão no status/revisão da Frente 2 e nas evidências privadas `codex-evidence/previas-retratos-catalogo-20261202`.
