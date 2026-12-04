# Animações dos Naturais — 01/12/2026

Escopo confirmado: completar Cogumelo, Planta carnívora e Ent no estilo pintado dos inimigos existentes, com repouso, caminhada e ataque em oito direções. Arte e prévia isoladas, sem ativação nas partidas, novos atributos, efeitos, balanceamento ou publicação.

## Prévia

Abrir `previews/naturals/index.html` diretamente no navegador. A página usa apenas arquivos locais, sem servidor ou internet: ciclo completo, caminhada, golpe e repouso; pausa, avanço de 100 ms e velocidade. As oito direções aparecem nas escalas ampliada e reduzida. O tamanho efetivo no jogo depende da janela e do zoom.

`previews/naturals/animacoes.webp` contém o ciclo de 3600 ms; `caminhada.png` e `golpe.png` mostram estados de referência. São composições Canvas pela função real `enemy()` de `gameplay-art.js`, não capturas de navegador nem gravações de partida.

## Artes e movimento

| Tipo | Fonte RGBA | Atlas lossless | Altura visual candidata | Ataque |
| --- | --- | --- | --- | --- |
| Cogumelo | `assets/enemies/sources/mushroom.png` | `assets/enemies/mushroom.webp` | 17 unidades | Inclina e avança com o chapéu/corpo |
| Planta carnívora | `assets/enemies/sources/carnivorous-plant.png` | `assets/enemies/carnivorous-plant.webp` | 21 unidades | Abre a boca, morde e recolhe o caule |
| Ent | `assets/enemies/sources/ent.png` | `assets/enemies/ent.webp` | 29 unidades | Prepara e estende o braço de madeira |

As alturas são apenas de desenho, sem alcance, hitbox ou atributos de combate novos. O Cogumelo alterna os pés curtos, a Planta movimenta as raízes e o Ent alterna os apoios largos. Não são recortes de articulações animados separadamente: cada pose é uma figura completa desenhada.

Cada atlas tem 1536×960 pixels e 40 quadros de 192×192: cinco vistas e oito poses (repouso, quatro passos, preparação, contato e recuperação). As vistas são direita, frente/baixo, costas/cima, diagonal para baixo/direita e diagonal para cima/direita; o renderer espelha as outras três direções. São **120 quadros novos**. Metadados em `natural-art-data.js`, separados do manifesto ativo.

Geração com a ferramenta `image_gen` integrada e a skill imagegen. O atlas de rocha foi referência de estilo/grade, sem conservar o personagem. Prompts completos e caminhos de origem em `PROMPTS_ANIMACOES_NATURAIS.md`. Fontes geradas copiadas para o projeto, alpha preservado; sem chroma key, extração de fundo por código, dependências novas ou API externa.

## Reprodução e validação

```powershell
node tools/prepare-natural-atlases.cjs
node --max-old-space-size=384 tools/preview-naturals.cjs
node --max-old-space-size=256 validation/natural-animacoes.cjs
node validation/familias-tipos.cjs
```

`tools/natural-preview-runtime.cjs` executa os scripts da página em Canvas/VM local. O WebP foi amostrado em 72 instantes de 50 ms; o encoder reuniu quadros idênticos em 28 páginas, mantendo o loop e 3600 ms de duração. Repouso permanece na pose própria; não avança a caminhada.

Validações locais aprovadas: 120 quadros com transparência/margens, quatro desenhos distintos de caminhada e três de ataque por vista, 216 combinações de pose/recorte/espelhamento pelo renderer real, seis casos dos modos de prévia, referências offline, duração/loop e isolamento do jogo. `familias-tipos` conserva seis famílias, 24 tipos e cinco ativos, com 1920 verificações de seed e 48 inimigos gerados.

Inspecionadas visualmente as pranchas de caminhada e contato nas oito direções. As verificações não provam automaticamente anatomia, peso percebido ou fluidez. Os controles HTML e um playtest nativo não foram executados: o navegador interno permanece indisponível conforme registro operacional anterior; não houve navegador externo ou controle do PC.

## Estado e reversão

Com os Naturais, os 24 tipos têm arte/animações preparadas. Apenas os cinco originais continuam nas partidas. `index.html`, `enemy-art-data.js`, `enemy-definitions.js`, `game.js` e `gameplay-art.js` não foram alterados nesta etapa; catálogo, atributos, efeitos e distribuição dos dezenove candidatos aguardam tarefa própria.

Somente a Principal/master foi editada. Backup de documentação e manifesto anterior em `git rev-parse --git-path codex-backups/naturais-animacoes-20261201`; evidências em `git rev-parse --git-path codex-evidence/naturais-animacoes-20261201`. Reverter seletivamente os documentos e retirar os arquivos novos listados em `final-files.json` somente após conferir dependências posteriores. Preservar reforja, relógio contínuo e demais alterações anteriores. Sem commit ou push.
