# Animações dos Mortos-vivos — 30/11/2026

> **Nomes vigentes — 03/12/2026:** `skeleton` = Esqueleto Decapitado; `skeleton-skull` = Esqueleto Errante; `skeleton-worn-armor` = Esqueleto Saqueador; `skeleton-full-armor` = Esqueleto Legionário. Nomes de apresentação atualizados no jogo, metadados/preparadores e prévias. IDs e caminhos técnicos permanecem estáveis. Descrições de aparência e nomes em registros/prompts/imagens históricos conservam a procedência da arte; não são os nomes de apresentação vigentes.

Escopo aprovado: preparar as três versões aprovadas com movimento em oito direções, repouso e golpe no padrão do esqueleto atual; a armadura conservada empunha uma espada. Ossos, costelas e rosto permanecem expostos. Não altera atributos, alcance, balanceamento ou distribuição dos inimigos nas partidas.

## Abrir a prévia offline

Abra `previews/undead/index.html` no navegador. Não precisa de servidor ou internet. A página compara os três novos tipos com o esqueleto sem cabeça atual e permite pausar, avançar o tempo, escolher caminhada/golpe/repouso e ajustar a velocidade. Cada célula mostra uma versão maior e uma reduzida; o tamanho efetivo no jogo depende da janela e do zoom.

Também foram exportados `previews/undead/animacoes.webp`, um ciclo animado de 3,6 segundos, e os quadros `caminhada.png` e `golpe.png`. São desenhos feitos pela função real `enemy()` de `gameplay-art.js`, não uma captura de navegador ou uma gravação de partida.

## Arquivos preparados

| Tipo | Fonte PNG transparente | Atlas WebP sem perdas |
| --- | --- | --- |
| Com crânio | `assets/enemies/sources/skeleton-skull.png` | `assets/enemies/skeleton-skull.webp` |
| Armadura desgastada | `assets/enemies/sources/skeleton-worn-armor.png` | `assets/enemies/skeleton-worn-armor.webp` |
| Armadura conservada com espada | `assets/enemies/sources/skeleton-full-armor.png` | `assets/enemies/skeleton-full-armor.webp` |

Metadados: `undead-art-data.js`, separados do manifesto dos inimigos ativos. Cada atlas tem 1536 × 960 pixels, com cinco vistas desenhadas e oito poses por vista, totalizando **40 quadros por inimigo, 120 novos quadros**. O espelhamento das vistas laterais/diagonais completa as oito direções, como nos inimigos atuais.

Linhas: direita, frente/baixo, costas/cima, diagonal para baixo/direita e diagonal para cima/direita. Colunas: repouso, quatro fases alternadas de caminhada, preparação do golpe, contato e recuperação. A espada integra os desenhos da última versão. A altura visual é de 24 unidades, incluindo o crânio, sem alterar colisões ou alcance no jogo.

O ciclo exportado parte de 72 amostras a cada 50 ms. O encoder WebP uniu repetições consecutivas e produziu 28 páginas, conservando a duração de 3600 ms e o loop. A página interativa desenha os sprites diretamente e não depende desse WebP.

## Preparação e validação

Ferramenta de criação: `image_gen` integrada, com a skill imagegen, referências das três prévias aprovadas e do atlas atual. Não houve CLI/API externa. Os prompts completos, incluindo as correções de margem, estão em `docs/inimigos/PROMPTS_ANIMACOES_MORTOS_VIVOS.md`. As primeiras gerações encostavam os golpes nas bordas; as três versões finais foram regeneradas com mais espaço, sem cortar mãos ou ponta da espada nos limites das células.

Para reproduzir:

```powershell
node tools/prepare-undead-atlases.cjs
node tools/preview-undead.cjs
node --max-old-space-size=256 validation/undead-animacoes.cjs
```

`tools/undead-preview-runtime.cjs` fornece o Canvas/VM local para a exportação e os testes. A página offline usa o mesmo script de apresentação, atlas e função de desenho do jogo. Os testes conferem 120 quadros com transparência e margem, quatro desenhos distintos de caminhada por vista, 216 combinações de pose/direção/versão, espelhamento, duração do WebP, referências locais e isolamento dos inimigos ativos. Não automatizam avaliação anatômica ou empunhadura; essas partes foram conferidas nas composições visuais. Os controles da página não foram exercitados em navegador nativo.

## Estado de integração

Os cinco inimigos anteriores e seus arquivos continuam preservados. Os três novos tipos permanecem indisponíveis no registro de combate e fora do pool. Somente a página isolada de prévia reúne os metadados novos e antigos no seu próprio contexto JavaScript. Ativá-los no jogo, definir atributos, preparar entradas no catálogo e distribuir por andares exige uma próxima etapa aprovada.
