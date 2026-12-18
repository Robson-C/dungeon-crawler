# Diagonais inferiores 02 · Humano/Aventureiro · 15/12/2026

A prévia de orientação foi aprovada pelo jogador: “agora sim parece diagonal, pode aplicar nas duas diagonais inferiores e validar, preserve os golpes aprovados”. Aplicação concluída somente na Frente 2, branch `codex/chaos-frente-2`, sobre061b568 e trabalho local preservado. **Não integrado nem publicado.** A aprovação é da prévia de orientação; não substituir isso por um novo aceite da animação armada na partida.

[Visor desta cópia](../../../../visor-sprites.html) · [Comparação com a revisão01](comparar.html) · [Prancha dos dois espelhos](comparacao.png) · [Golpe armado](golpe-armado.png) · [Sem arma e com punhos marcados](golpe-sem-arma.png) · [Resultado dos testes](validation.json).

## Aplicação da prévia aprovada

Foram usadas, sem nova geração, as figuras inteiras da [prévia aprovada](../orientacao-diagonal-inferior-previa-20261215/README.md). Os PNGs das fontes foram copiados byte a byte para `assets/characters/explorer/sources/ataque-diagonal-inferior-02/`. O repouso corresponde a `repouso.png`; preparo/contato/saída/recuperação vêm dos quatro quadrantes de `golpe.png`. Prompts e hashes ficam nos JSON adjacentes; o material anterior permanece arquivado.

A edição é restrita a Humano/Aventureiro, linha3: repouso3:0 e ataque3:5–8. SE/SO espelham a figura inteira e a arma. Cada corpo foi recortado inteiro e redimensionado uniformemente para236px, com o apoio em264 da célula320×288, mantendo a composição usada na prévia. Nenhuma articulação foi deformada separadamente. Os dedos foram marcados nas fontes e convertidos para coordenadas da célula, incluindo o repouso; não se transportaram os punhos da arte rejeitada.

| Pose | Centro do cabo | Ângulo na vista SE | Tempo |
| --- | --- | --- | --- |
| 3:0 · repouso | 145,173 | 25° | Fora do golpe |
| 3:5 · preparo | 104,120 | 160° | 102ms |
| 3:6 · contato | 189,133 | 50° | 70ms |
| 3:7 · saída | 222,91 | −35° | 77ms |
| 3:8 · recuperação | 142,161 | 25° | 51ms |

Total300ms preservado. O arco artístico amplo195° continua independente da regra de colisão. O corpo expõe peito/quadril frontal oblíquo e botas em profundidade, inclusive na recuperação e nos dois espelhos, conforme as pranchas inspecionadas. As corridas diagonais antigas continuam intactas; o teste de entrada/retorno cobre a escolha correta dos quadros, sem provar fluidez visual da transição entre a corrida anterior e esta orientação. Essa percepção na partida permanece sujeita à avaliação do jogador.

## Arquivos e reprodução

Produção: `gameplay-art.js` altera somente cinco registros da linha3 de `explorerFrames`; `assets/characters/explorer/human-adventurer.webp` e `placements.json` recebem as cinco figuras/posições; `assets/characters/runtime-50/human-adventurer-main.webp`, `manifest.json` e `character-resolution-data.js` recebem o derivado e seus hashes. Nenhuma regra, duração, dano, alcance, corrida, outra raça ou classe foi alterada nesta etapa.

`node tools/pack-explorer-ataque-diagonal-inferior-02.cjs` reproduz e verifica sem escrita. Somente `--apply` grava as diferenças do escopo autorizado. Preserva células/placements atuais fora da lista, confere a identidade das fontes e recusa uma linha de empunhaduras desconhecida. Repetição sem escrita aprovada. O preparador01 é histórico e não deve ser reaplicado sobre02.

`node tools/comparar-ataque-diagonal-inferior-02.cjs` reconstrói o comparador arquivado a partir dos desenhos efetivos do renderizador nas revisões01/02. As pausas de apresentação entre ciclos são próprias do comparador; as quatro fases mantêm os tempos reais. O visor universal usa a cópia ativa e testa o ataque partindo do repouso e de cada passada.

## Validações executadas

- `node validation/ataque-diagonal-inferior.cjs`: aprovado. Fontes ativas iguais à prévia aprovada; apenas3:0/5–8 alteradas em pixels visíveis nas duas resoluções; todas as demais poses e registros preservados. Os quatro golpes retos e as diagonais superiores continuam iguais. Preservados manifesto das outras origens, placements não afetados e código fora das cinco empunhaduras. `game.js` não foi alterado nesta etapa.
- O mesmo teste usa os controles reais de `validation/visor-sprites.cjs`, em memória e focado somente nesta origem: oito direções,40entradas/retornos de corrida e8de repouso, fases, arma/marcadores e velocidades1×/½×/¼×. O comparador arquivado também foi executado com os filmes reais em DOM simulado, nos dois lados e três velocidades.
- As25armas foram compostas pelo renderizador real nas duas diagonais, em repouso e nas quatro fases:250desenhos. Verificado carregamento, uma composição por arma, restauração de transformações e margens sem recorte em superfície de teste suficiente para corpo, arma e sombra. Isso não certifica anatomia automaticamente. A primeira superfície do ensaio tocava a cauda quase transparente da sombra; foi ampliada a superfície do teste, sem alterar jogo ou limiar de alfa.
- `node .agents/skills/chaos-crawl-revisao-sprites/scripts/conferir.cjs human-adventurer ataque-diagonal-inferior-02`: aprovado,53poses/80estados/oito direções/três velocidades. Permanecem os cinco alertas anteriores de corrida, sem ocultação ou ampliação de escopo.
- Pranchas reais com e sem espada e ambos os espelhos inspecionadas pelo assistente. Cabeça, peito/quadril, profundidade das botas e recuperação comparados com a prévia. O parecer visual é separado dos testes numéricos.

Sintaxe e `git -c core.whitespace=cr-at-eol diff --check` conferidos no fechamento; `gameplay-art.js` já contém finais de linha mistos. A entrega da Cura foi comparada por hash e permaneceu intacta. Não foi repetida a suíte das100origens porque só esta origem usa o registro alterado. Navegador interno estava indisponível nesta conversa; não houve contorno externo, controle do PC, partida manual nem conferência nativa da fluidez. Não declarar aprovação da aplicação armada em nome do usuário.

## Preservação e próximo passo

[Base da revisão01 antes desta aplicação](base/), prévia aprovada e diagnósticos anteriores preservados. Backup adicional no Git privado: `codex-backups/ataque-diagonal-inferior-02-20261215`, com seis arquivos de produção, registros de arte e status/revisão próprios. Logs e conferência final em `codex-evidence/ataque-diagonal-inferior-02-20261215`.

Reversão: comparar com a base e restaurar seletivamente as cinco células e registros desta revisão, depois regenerar somente o derivado/metadados correspondentes. Não restaurar arquivos inteiros de outra frente nem substituir a Cura ou alterações posteriores. O checkout é parcial, sem exclusões implícitas. A Principal foi avisada da entrega com diferenças reais, fontes, testes e limites; integração/publicação não foram realizadas por esta frente. Diagonais superiores não iniciadas. Próximo passo: jogador conferir a aplicação armada no visor atual antes de avançar ao próximo par.
