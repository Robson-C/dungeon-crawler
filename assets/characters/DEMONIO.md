# Demônio — quatro classes atuais

Etapa funcional autorizada em 30/11/2026: Aventureiro, Guardião, Elementalista e Alquimista. Não inclui outras raças/classes nem balanceamento racial. A raça começa com Pele de Ferro fixa e modificadores raciais vazios; a classe conserva seus bônus e habilidade já existentes.

## Artes

Geradas pelo `image_gen.imagegen` integrado, com transparência. O Dracônico de cada classe serviu de referência para poses/trajes; o primeiro Demônio gerado serviu como referência de identidade nas outras três versões. Rosto humanoide vermelho, cabelo escuro e chifres de carvão distinguem a raça da cabeça reptiliana do Dracônico. Não houve CLI/API externa nem novas dependências.

| Classe | Fonte gerada preservada | Atlas usado pelo jogo |
| --- | --- | --- |
| Aventureiro | `sources/demon-adventurer.png` | `demon-adventurer.webp` |
| Guardião | `sources/demon-guardian.png` | `demon-guardian.webp` |
| Elementalista | `sources/demon-elementalist.png` | `demon-elementalist.webp` |
| Alquimista | `sources/demon-alchemist.png` | `demon-alchemist.webp` |

Os prompts completos e nomes dos arquivos originais estão em `demon-prompts.json`. As fontes PNG 1774×887 foram copiadas para o projeto; nenhuma referência de execução aponta para a pasta de geração. Os sprites anteriores foram preservados.

## Preparação e desenho

Executar da raiz: `node tools/prepare-demon-atlases.cjs`.

Cada atlas tem 1440×720, com nove colunas por cinco vistas. As vistas são lateral direita, frente, costas, diagonal inferior direita e diagonal superior direita; o espelhamento existente cobre as outras direções. Colunas: repouso, quatro quadros de corrida, três de ataque e retorno. Armas continuam sendo desenhadas separadamente, com suas quinze aparências atuais.

A preparação isola a figura principal em cada célula e descarta fragmentos externos. Usa escala e base compartilhadas entre as poses de uma mesma vista, preservando a alternância dos pés. Os pixels totalmente transparentes têm RGB zerado após a composição. A empunhadura é específica do Demônio em `demonGrips`, em `gameplay-art.js`; ela não muda as demais raças. Os quatro enquadramentos de rosto ficam em `hudPortraitCrops`, em `game.js`, sem ler pixels durante a partida.

## Validação e limites

`node validation/demonio.cjs` cobre quatro classes, 256 poses nas oito direções, quatro quadros distintos de corrida por vista, 60 trocas de armas, proximidade das mãos, retratos, atributos, seleção, Pele de Ferro, mochila inicial e reinício. As regressões de seleção, habilidades fixas, títulos, retratos, início sem leitura de pixels e integração continuam em `validation/README.md`.

Pranchas e animação do desenho real em Canvas estão em `git rev-parse --git-path codex-evidence/demonio-quatro-classes-20261130-144745`. Não são capturas do navegador. A tentativa de abrir a cópia no navegador interno retornou `Local browser access is unavailable for this chat`; a conferência interativa nativa permanece pendente. Não houve navegador externo ou controle do PC.

Backup seletivo e manifesto anteriores em `git rev-parse --git-path codex-backups/demonio-quatro-classes-20261130-144745`. Reversão deve repor somente os trechos e arquivos desta etapa, preservando as outras frentes e o trabalho posterior. Nenhum commit ou push foi solicitado nesta etapa.
