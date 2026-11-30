# Constructos — animações e prévia offline

Escopo aprovado em 30/11/2026: cinco artes aprovadas com caminhada nas oito direções, repouso e golpe. Golems golpeiam com os punhos; magma tem pulsação luminosa. A gárgula caminha no chão e golpeia com as garras, mantendo as asas recolhidas e sem voar. Atributos, alcance e distribuição nas partidas não fazem parte desta etapa.

## Avaliar

Abra `previews/constructs/index.html` diretamente no navegador, sem servidor ou internet. A página mostra os cinco tipos em oito direções, com imagens maiores e reduzidas, pausa, avanço de 100 ms, seleção de sequência e velocidade.

`previews/constructs/animacoes.webp` contém um ciclo de 3600 ms; `caminhada.png` e `golpe.png` mostram estados de referência. São composições Canvas pela função real `enemy()` do jogo, não capturas de navegador ou gravações de partida. O tamanho efetivo no jogo depende da janela e do zoom.

## Arquivos

| Tipo | Fonte PNG RGBA em `assets/enemies/sources/` | Atlas sem perdas em `assets/enemies/` | Altura visual candidata |
| --- | --- | --- | --- |
| Barro | `golem-clay.png` | `golem-clay.webp` | 17 unidades |
| Rocha | `golem-rock.png` | `golem-rock.webp` | 28 unidades |
| Magma | `golem-magma.png` | `golem-magma.webp` | 28 unidades |
| Ferro | `golem-iron.png` | `golem-iron.webp` | 28 unidades |
| Gárgula | `gargoyle.png` | `gargoyle.webp` | 23 unidades, incluindo asas |

Metadados em `construct-art-data.js`, separados do manifesto ativo. Cada atlas tem 1536 × 960 pixels, cinco vistas e oito poses: repouso, quatro passos, preparação, contato e recuperação. São **200 quadros novos**. As vistas desenhadas são direita, frente/baixo, costas/cima, diagonal para baixo/direita e diagonal para cima/direita; o espelhamento completa oito direções como nos inimigos atuais.

Os corpos dos golems têm passos alternados e punhos que avançam durante o ataque. A gárgula mantém as asas recolhidas nos desenhos e apoios terrestres. O magma varia nos quadros e recebe uma pulsação suave de luminosidade na prévia, incluindo repouso, entre brilho 1 e 1,12 a cada 1200 ms. O filtro afeta a imagem inteira discretamente, destacando as fissuras já luminosas; não é uma máscara independente de lava. Não muda a pose parada nem afeta os outros inimigos. Esse tratamento permanece no script isolado de prévia.

## Geração

Ferramenta `image_gen` integrada com skill imagegen, usando os conceitos aprovados. Prompts em `docs/inimigos/PROMPTS_ANIMACOES_CONSTRUCTOS.md`. O primeiro atlas da gárgula veio com fundo opaco e foi rejeitado; uma edição usando o atlas transparente de rocha como referência de grade/alpha corrigiu a fonte. Não houve extração cromática por código.

Fontes finais no diretório `C:/Users/robson.colaco/.codex/generated_images/01a21e09-8a0d-7441-bcee-b89522ff9be7`:

- Barro: `exec-75d5654e-56a1-4b7d-a483-ef522cecaf0f.png`.
- Rocha: `exec-900b3852-e438-4de5-a491-d6ce1fec4643.png`.
- Magma: `exec-75313dcd-8356-4813-bb9b-00b0ee39af74.png`.
- Ferro: `exec-39d88701-741a-4295-bc8b-df91d11f23f3.png`.
- Gárgula: `exec-71c0757e-44a4-48f0-9ccf-2f0fd0e28a70.png`.

## Reprodução e validação

```powershell
node tools/prepare-construct-atlases.cjs
node --max-old-space-size=384 tools/preview-constructs.cjs
node --max-old-space-size=256 validation/construct-animacoes.cjs
```

`tools/construct-preview-runtime.cjs` executa os mesmos scripts da página em Canvas/VM local. O WebP foi amostrado em 72 instantes de 50 ms; o encoder reuniu repetições em 61 páginas, mantendo loop e duração de 3600 ms.

Teste: 200 quadros com transparência/margens, quatro desenhos distintos de caminhada por vista, 360 combinações de recorte/pose/direção, espelhamento, 32 verificações de pulsação do magma sem avançar o corpo parado ou vazar o filtro, referências locais, duração/loop e isolamento do jogo. Composições de caminhada e contato foram inspecionadas visualmente. Os testes não provam automaticamente anatomia, peso percebido, rigidez dos materiais ou qualidade das asas. Os controles HTML e um playtest no navegador nativo não foram executados.

## Integração pendente

Os cinco tipos continuam indisponíveis em `enemy-definitions.js`, sem novos atributos, catálogo ou aparição no pool. O jogo não carrega `construct-art-data.js`. A prévia mescla esses metadados somente em seu próprio contexto. Inimigos atuais, código de produção e lotes anteriores foram preservados. Ativação e balanceamento dependem de próxima etapa aprovada.
