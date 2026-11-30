# Fantasmas — animações e prévia offline

Preparado na Frente 3 em 30/11/2026 após aprovação dos três conceitos e do escopo: flutuação nas oito direções e golpe de mãos para o fantasma simples, flutuação e corte de espada para o espadachim, caminhada/golpe de machado/chama no elmo para o cavaleiro. A armadura possuída atual foi preservada.

## Avaliar

Abra `previews/ghost/index.html` diretamente no navegador, sem servidor ou internet. A página reúne as quatro formas da família nas oito direções, com versões maiores e reduzidas, pausa, avanço de 100 ms, seleção de sequência e velocidade. As formas novas continuam fora das partidas.

`previews/ghost/animacoes.webp` é a exportação do ciclo de 3,6 segundos; `caminhada.png`, `golpe.png` e `repouso.png` mostram estados de referência. O tamanho na partida depende da janela e do zoom. Essas imagens usam Canvas local e a função `enemy()` do jogo, não são capturas de navegador ou gravações de partidas.

## Assets preparados

| Tipo | Fonte RGBA | Atlas WebP sem perdas | Altura visual candidata |
| --- | --- | --- | --- |
| Fantasma simples | `assets/enemies/sources/ghost.png` | `assets/enemies/ghost.webp` | 23 unidades |
| Fantasma com espada | `assets/enemies/sources/ghost-sword.png` | `assets/enemies/ghost-sword.webp` | 23 unidades |
| Cavaleiro espectral | `assets/enemies/sources/ghost-knight.png` | `assets/enemies/ghost-knight.webp` | 28 unidades, incluindo chama |

Metadados em `ghost-art-data.js`, separados do manifesto ativo. Cada atlas tem 1536 × 960 pixels, cinco vistas e oito poses: repouso, quatro fases de movimento, preparação, contato e recuperação. As vistas são direita, frente/baixo, costas/cima, diagonal para baixo/direita e diagonal para cima/direita. O espelhamento completa as oito direções como nos inimigos atuais. São **120 novos quadros**.

Os fantasmas não receberam pernas: o deslocamento usa faixas espectrais em posições diferentes. O cavaleiro usa pernas e arma empunhada com as duas mãos. Durante movimento/golpe, a chama varia nos próprios desenhos; em repouso, a prévia mantém o corpo parado e sobrepõe cinco recortes superiores do atlas a cada 140 ms. Quatorze faixas com opacidade decrescente suavizam a transição sobre a base da chama. Esse tratamento está isolado em `previews/ghost/preview.js`; não foi adicionado ao renderizador de produção.

## Geração e ajustes

Ferramenta `image_gen` integrada, com a skill imagegen, usando os conceitos aprovados como referências. Prompts completos em `docs/inimigos/PROMPTS_ANIMACOES_FANTASMAS.md`.

Foi necessário corrigir o espaçamento dos três atlas, a vista traseira diagonal do cavaleiro e a transparência de uma revisão do fantasma simples que veio com fundo claro. Somente as versões finais foram preparadas como fontes do projeto. Não foram substituídos assets anteriores.

Fontes finais no diretório `C:/Users/robson.colaco/.codex/generated_images/01a21e09-8a0d-7441-bcee-b89522ff9be7`:

- Simples: `exec-d77c5798-c181-4193-b975-b25755a294ff.png`.
- Espadachim: `exec-1531e45d-2271-4c0b-a739-123fca12fc88.png`.
- Cavaleiro: `exec-d34515ab-6df0-43d1-9c7d-74da31f4d500.png`.

## Reprodução e validação

```powershell
node tools/prepare-ghost-enemy-atlases.cjs
node --max-old-space-size=384 tools/preview-ghost.cjs
node --max-old-space-size=256 validation/ghost-animacoes.cjs
```

`tools/ghost-preview-runtime.cjs` fornece o ambiente Canvas/VM isolado. O WebP é exportado a partir de 72 amostras de 50 ms; o encoder reúne quadros idênticos em 28 páginas, mantendo loop e duração de 3600 ms.

O teste verifica os 120 quadros, margens/transparência, quatro desenhos distintos de movimento por vista, 216 combinações de poses/direções, espelhamento, 40 verificações da chama independente em repouso, referências offline e isolamento do jogo. Composições de repouso, movimento e golpe foram inspecionadas. Os testes não comprovam automaticamente anatomia, empunhadura ou fluidez percebida. Os controles HTML e um playtest no navegador nativo permanecem sem validação.

## Estado de integração

Os três tipos permanecem indisponíveis em `enemy-definitions.js`, sem novos atributos, catálogo ou distribuição. O jogo não carrega `ghost-art-data.js`; a prévia mescla as artes apenas em seu próprio contexto. A armadura atual, os cinco inimigos ativos e os lotes anteriores permanecem preservados. A ativação nas partidas é uma próxima etapa, com escopo próprio.
