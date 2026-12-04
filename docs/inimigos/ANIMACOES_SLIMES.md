# Slimes — animações e prévia offline

> **Nomenclatura posterior — 03/12/2026:** Slime Límpido (`slime-blue`), Slime Venenoso (`slime`), Slime Incandescente (`slime-fire`), Slime Glacial (`slime-ice`) e Slime Relâmpago (`slime-lightning`). Os nomes internos de apresentação e preparadores foram alinhados; imagens/poses e os arquivos de animação anteriores não foram regenerados. As novas ilustrações do catálogo são independentes dos sprites; referências antigas de cor/elemento abaixo são histórico/descrição física.

Escopo aprovado em 30/11/2026: quatro novas formas com repouso, deslocamento gelatinoso nas oito direções e ataque por avanço do corpo, preservando o verde atual. Fogo e eletricidade têm movimento visual; cristais acompanham a massa. Sem atributos, dano elemental ou distribuição nos andares.

## Avaliar

Abra `previews/slimes/index.html` diretamente no navegador, sem servidor ou internet. A página reúne Azul, Verde atual, Fogo, Gelo e Raio nas oito direções, em versões maiores e reduzidas. Oferece pausa, avanço de 100 ms, seleção de sequência e velocidade.

`previews/slimes/animacoes.webp` contém um ciclo de 3600 ms, e `caminhada.png`/`golpe.png` são estados de referência. São composições Canvas pelo renderizador de inimigos real, não capturas ou playtests do navegador. O tamanho efetivo na partida depende da janela/zoom.

## Assets

| Tipo | Fonte PNG RGBA | Atlas WebP sem perdas | Altura visual candidata |
| --- | --- | --- | --- |
| Azul | `assets/enemies/sources/slime-blue.png` | `assets/enemies/slime-blue.webp` | 11 unidades |
| Fogo | `assets/enemies/sources/slime-fire.png` | `assets/enemies/slime-fire.webp` | 14 unidades |
| Gelo | `assets/enemies/sources/slime-ice.png` | `assets/enemies/slime-ice.webp` | 14 unidades |
| Raio | `assets/enemies/sources/slime-lightning.png` | `assets/enemies/slime-lightning.webp` | 14 unidades |

As alturas incluem cristais/chamas/faíscas e não alteram colisões ou alcance. Metadados em `slime-art-data.js`, separados do manifesto ativo. São **quatro atlas de 1536 × 960, 40 quadros cada, 160 quadros novos**.

Cada atlas tem cinco vistas: direita, frente/baixo, costas/cima, diagonal para baixo/direita e diagonal para cima/direita. O espelhamento completa oito direções como nos inimigos atuais. As oito poses por vista são repouso, quatro deformações de deslocamento, preparação, contato do avanço e recuperação. O gelo mantém cristais presos à massa nos desenhos. Fogo e raio variam seus efeitos nos quadros; no repouso da prévia, alternam lentamente entre as poses 0/1/0/4 a cada 240 ms para pulsar sem recorrer ao quadro alto de recuo. Essa composição está apenas em `previews/slimes/preview.js`.

## Preparação

Criação com `image_gen` integrada, skill imagegen, usando os conceitos aprovados e o verde atual. As primeiras saídas de fogo e raio vieram com fundos coloridos; tentativas de extração não resolveram. Novas edições partiram do atlas azul transparente com referências de material e produziram versões com alpha utilizável. Os quatro atlas receberam revisão de margem para evitar quadros altos cruzando as linhas. Prompts completos em `docs/inimigos/PROMPTS_ANIMACOES_SLIMES.md`.

Fontes finais em `C:/Users/robson.colaco/.codex/generated_images/01a21e09-8a0d-7441-bcee-b89522ff9be7`:

- Azul: `exec-09656226-dfdb-4f51-9069-085314deba1d.png`.
- Fogo: `exec-aa615f1f-113f-4760-8c94-ce2b7dd84b79.png`.
- Gelo: `exec-fc25b4f2-c67d-4a16-ad69-e91275ef8118.png`.
- Raio: `exec-e8a32470-05b5-40ab-b661-63aab372adeb.png`.

O fogo tem uma grade com recuo em relação às bordas da fonte. Seu preparador usa centros medidos e recortes iguais de 188 × 180, preservando escala em vez de inferir células pelas bordas do arquivo. Exige fonte de 1585 × 992 e interrompe se uma substituição mudar essas dimensões; uma nova arte exige nova medição. Os outros três usam a grade uniforme. Nenhum asset anterior foi substituído, e não houve extração cromática por código.

## Reprodução e validação

```powershell
node tools/prepare-slime-atlases.cjs
node --max-old-space-size=384 tools/preview-slimes.cjs
node --max-old-space-size=256 validation/slime-animacoes.cjs
```

`tools/slime-preview-runtime.cjs` executa a prévia em Canvas/VM local. O WebP deriva de 72 amostras a cada 50 ms; o encoder reuniu quadros repetidos em 28 páginas, mantendo duração e loop.

O teste verifica 160 quadros com transparência/margens, quatro desenhos distintos por vista, 288 combinações de poses e direções, 64 verificações das pulsações elementais de repouso, espelhamento, referências offline, duração/loop/dimensões e isolamento das partidas. Caminhada e contato foram inspecionados visualmente. Isso não prova automaticamente a qualidade percebida da deformação ou a rigidez anatômica dos cristais. Os controles HTML não foram exercitados em navegador nativo.

## Integração pendente

Os quatro tipos novos continuam indisponíveis em `enemy-definitions.js`, sem novos atributos, efeitos ou aparição no pool. A página do jogo não carrega `slime-art-data.js`; somente a prévia reúne esses metadados com os existentes em seu próprio contexto. Verde, outros inimigos ativos e lotes anteriores foram preservados. Ativar o conteúdo, catálogo, dano/status e distribuição depende de etapa própria aprovada.
