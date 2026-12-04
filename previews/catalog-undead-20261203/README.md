# Mortos-vivos — prévias do catálogo

> **Nomes vigentes — 03/12/2026:** `skeleton` = Esqueleto Decapitado; `skeleton-skull` = Esqueleto Errante; `skeleton-worn-armor` = Esqueleto Saqueador; `skeleton-full-armor` = Esqueleto Legionário. Nomes de apresentação atualizados no jogo, metadados/preparadores e prévias. IDs e caminhos técnicos permanecem estáveis. Descrições de aparência e nomes em registros/prompts/imagens históricos conservam a procedência da arte; não são os nomes de apresentação vigentes.

> **Decisão posterior, 03/12/2026:** usuário aprovou os três retratos e autorizou sua aplicação e as setas da família. Fontes de produção preservadas em assets/catalog/portrait-sources; a comparação e originais deste diretório continuam registrando a proposta aceita, não uma captura do jogo. O texto abaixo conserva a etapa anterior de prévia.

Escopo confirmado pelo usuário em 03/12/2026: começar pela família Mortos-vivos, desenhar os três membros restantes no padrão do Esqueleto atual e mostrar as fichas antes de aplicar. **Estas são prévias; o catálogo e suas setas não foram alterados.**

## Comparação

`comparacao-mortos-vivos.png` mostra quatro páginas na mesma escala:

1. Esqueleto sem cabeça, arte atual preservada.
2. Esqueleto com crânio, sem armadura ou arma.
3. Esqueleto com armadura desgastada: elmo e peças quebrados/enferrujados, uma caneleira, mãos vazias.
4. Esqueleto com armadura conservada: aço escuro e detalhes de latão, duas caneleiras, uma espada.

Os quatro usam a mesma caixa de imagem da ficha, 443,08 × 454,503 na escala de desenho 1672 × 941. As três figuras novas são reduzidas para essa caixa; nenhuma é ampliada a partir de quadros de animação. A referência sem cabeça ocupa naturalmente mais largura em relação à altura. Os nomes longos são ajustados ao espaço da ficha na composição.

## Arquivos

- Três PNGs `skeleton-*.png`: fontes transparentes completas geradas separadamente pela ferramenta integrada `image_gen` com a skill imagegen. Não foram retocadas ou substituídas em assets ativos.
- `prompts.json`: prompts completos, parâmetros, caminho das saídas originais, referência do Esqueleto como estilo/família e folhas de animação como identidade/equipamento.
- `images.json` e `images-initial.json`: dimensões, limites visíveis e margens conferidos.
- Quatro `*-ficha.png`: páginas individuais para inspeção.
- `comparison-metrics.json`: enquadramento e escala das quatro páginas.
- `build-preview.cjs`: reprodução da comparação com o fundo e fonte existentes; escreve somente neste diretório de prévias.

As três fontes têm largura visível de 754–917 pixels e altura de 1120–1246 pixels. Transparência e margens da figura foram conferidas; o elmo desgastado tem margem superior estreita de sete pixels acima do limite de alpha 32, sem recorte da peça observado na inspeção. Rosto e costelas ficam expostos nos três. Somente o conservado carrega espada. Qualidade artística e identidade permanecem sujeitos à avaliação do usuário; dimensões/testes não substituem essa avaliação.

Reproduzir: `node previews/catalog-undead-20261203/build-preview.cjs`. É uma montagem Canvas local, não captura de navegador. O jogo não foi alterado e não houve teste de gameplay nesta etapa de arte.

Próximo passo: aprovação ou retoques das três artes; após aprovação, aplicação no catálogo e habilitação das setas somente para os quatro Mortos-vivos, preservando os outros representantes. Essa aplicação ainda não foi executada. Fontes e comparação permanecerão como registro da proposta apresentada.
