# Escorpião — animações e prévia offline

Preparado em 30/11/2026 na Frente 3, após aprovação da arte e do escopo de caminhada nas oito direções, repouso e ataque com ferrão. Pertence à família Monstros, junto do rato e do besouro.

## Avaliar

Abra `previews/scorpion/index.html` no navegador, diretamente do disco. A página compara o escorpião ao rato e ao besouro atuais nas oito direções, com versões ampliadas e reduzidas. Permite pausar, avançar em 100 ms, selecionar repouso/caminhada/golpe e ajustar a velocidade. Não precisa de servidor ou internet.

`previews/scorpion/animacoes.webp` contém o mesmo ciclo exportado de 3,6 segundos; `caminhada.png` e `golpe.png` são quadros de referência. São composições Canvas com a função `enemy()` do jogo, não capturas de navegador ou gravações de partida. O tamanho efetivo na partida depende da janela e do zoom.

## Arquivos

- Fonte RGBA: `assets/enemies/sources/scorpion.png`.
- Atlas sem perdas: `assets/enemies/scorpion.webp`, 1536 × 960 pixels.
- Metadados separados: `scorpion-art-data.js`.
- Preparação: `tools/prepare-scorpion-atlas.cjs`.
- Prévia/exportação: `previews/scorpion/preview.js`, `tools/preview-scorpion.cjs` e `tools/scorpion-preview-runtime.cjs`.
- Teste: `validation/scorpion-animacoes.cjs`.
- Prompts completos: `docs/inimigos/PROMPTS_ANIMACAO_ESCORPIAO.md`.

O atlas tem cinco vistas desenhadas e oito poses por vista: repouso, quatro fases de caminhada, preparação da cauda, contato do ferrão e recuperação. As vistas são direita, frente/baixo, costas/cima, diagonal para baixo/direita e diagonal para cima/direita. O espelhamento completa as oito direções como nos inimigos atuais. Altura visual candidata de 18 unidades, incluindo a cauda; não altera colisões ou alcance do jogo.

Criação com image_gen integrada e skill imagegen, a partir da prévia aprovada. O primeiro atlas ficou próximo das bordas; uma geração corretiva deu mais margem para pinças, patas e cauda e reforçou a curva do ferrão no ataque. Somente a versão corrigida foi preparada nos arquivos finais. Preservada a carapaça marrom avermelhada/âmbar e os olhos turquesa discretos, sem efeito visual ou regra de veneno.

## Reprodução e validação

```powershell
node tools/prepare-scorpion-atlas.cjs
node --max-old-space-size=384 tools/preview-scorpion.cjs
node --max-old-space-size=256 validation/scorpion-animacoes.cjs
```

O teste confere os 40 quadros, transparência e margens, quatro desenhos distintos de caminhada por vista, 72 combinações de pose/direção pelo renderizador real, espelhamento, duração/loop/dimensões do WebP, referências locais e isolamento do jogo. O WebP foi criado a partir de 72 amostras de 50 ms; o encoder reuniu repetições em 28 páginas mantendo os 3600 ms. As composições de caminhada e contato foram inspecionadas visualmente; os controles HTML não foram testados em navegador nativo. Os testes não provam automaticamente qualidade anatômica ou fluidez percebida.

## Integração pendente

O escorpião permanece indisponível em `enemy-definitions.js`, sem atributos novos e fora do pool. A prévia mescla sua arte com os inimigos atuais apenas no contexto isolado da página. O jogo não carrega `scorpion-art-data.js`; os inimigos atuais e as animações dos Mortos-vivos foram preservados. Ativar aparições, catálogo, status e balanceamento exige uma etapa própria aprovada.
