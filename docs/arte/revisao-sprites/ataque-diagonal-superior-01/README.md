# Diagonais superiores01 · Humano/Aventureiro ·15/12/2026

> Atualização de aceite15/12/2026: jogador aprovou esta aplicação. Com os seis golpes anteriores preservados, os oito ataques básicos estão concluídos e aprovados na Frente2. Limitações técnicas registradas abaixo permanecem; pendência de avaliação do jogador encerrada. Sem integração/publicação.

Prévia aprovada pelo usuário e aplicação autorizada: “ficou bom, pode aplicar nas duas diagonais superiores e validar, preserve os outros golpes aprovados”. Concluída somente na Frente2, branch `codex/chaos-frente-2`, sobre061b568 com entregas anteriores preservadas. Sem integração, commit ou publicação.

[Visor ativo desta cópia](../../../../visor-sprites.html) · [Comparar antes/depois](comparar.html) · [Prancha dos espelhos](comparacao.png) · [Resultado dos testes](validation.json) · [Fonte e prompt](../../../../assets/characters/explorer/sources/ataque-diagonal-superior-01/golpe.json) · [Prévia aprovada](../ataque-diagonal-superior-previa-01/README.md).

## Aplicação

Usado exatamente o PNG aprovado, sem nova geração. As quatro figuras inteiras substituem somente4:5–8 do Humano/Aventureiro, linha compartilhada entre NE/NO por espelhamento do corpo e da arma. Mantidas escala uniforme236px, apoio264 na célula320×288 e registros medidos na prévia. A mão armada continua à direita do dorso no preparo/contato e cruza o lado distante do peito na saída, com encobrimento pelo corpo/capa. A mão livre fica baixa. A recuperação aproxima a pose do repouso original, que não foi alterado.

| Pose | Centro do cabo na célula | Ângulo NE | Duração |
| --- | --- | --- | --- |
| 4:5 · preparo | 220,135 | 20° | 102ms |
| 4:6 · contato | 232,94 | −45° | 70ms |
| 4:7 · saída | 127,97 | −145° | 77ms |
| 4:8 · recuperação | 213,158 | 20° | 51ms |

O total300ms e a camada dorsal da arma foram preservados. Arco artístico165°, independente da colisão do jogo. A saída até a recuperação ainda percorre105,4px e gira165° em uma transição; essa rapidez já existe na proposta aceita e deve ser avaliada na aplicação em velocidade normal. Até o repouso a diferença do punho é15,6px/0°; até as passadas,47,9–55,9px/68–76°. Teste das transições confirma quadros corretos, não certifica naturalidade automaticamente.

## Arquivos e reprodução

Produção: `gameplay-art.js` somente quatro empunhaduras de `explorerFrames[4]`; `assets/characters/explorer/human-adventurer.webp` e `placements.json`; derivado `assets/characters/runtime-50/human-adventurer-main.webp`, `manifest.json` e `character-resolution-data.js`. Fonte, recibo e duas referências ficam em `assets/characters/explorer/sources/ataque-diagonal-superior-01/`. Código de regras, dano, alcance, duração, repouso, corridas, seis golpes anteriores e outras origens não foram alterados nesta etapa.

- `node tools/pack-explorer-ataque-diagonal-superior.cjs`: reprodução aprovada sem escrita. Somente `--apply` grava o escopo autorizado; fonte e registro conhecidos são conferidos, células/placements externos preservados.
- `node tools/comparar-ataque-diagonal-superior.cjs`: compõe comparação arquivada a partir dos desenhos reais das revisões inferior02 (base anterior) e superior01. Pausas de apresentação antes/depois são próprias da comparação; fases mantêm os tempos da partida.
- `node validation/ataque-diagonal-superior.cjs`: teste dirigido atual desta aplicação. Os testes de aplicações históricas continuam com seus limites anteriores; não regravar expectativas de preservação da linha4 de uma revisão anterior para encobrir esta mudança autorizada.

## Evidências e limites

Teste dirigido aprovado: fonte ativa idêntica à prévia; somente4:5–8 mudaram em pixels visíveis nas duas resoluções; seis golpes anteriores, repousos, corridas e demais registros/células intactos. Manifestos das outras origens e placements externos preservados. Código fora dos quatro registros e `game.js` iguais à base desta etapa. O arco NE/NO não apresenta os avisos de contato/inversão da triagem; não se considera isso prova de anatomia.

Executados controles reais do visor universal em memória, focados nesta origem: oito direções,40entradas/retornos da corrida e8de repouso, fases, marcadores e velocidades1×/½×/¼×. Comparador arquivado executado em DOM/Canvas nos dois espelhos, com arma ligada/desligada e três velocidades. As25armas foram desenhadas em repouso e nas quatro fases, nos dois lados:250composições, com carga local, uma composição por arma, transformações restauradas e bordas transparentes na superfície de teste.

`conferir.cjs human-adventurer ataque-diagonal-superior-01` passou53poses/80estados/oito direções/três velocidades. Os mesmos cinco alertas anteriores de corrida permanecem registrados, sem alteração de escopo. Reprodução do empacotador, sintaxe e links locais conferidos. `git -c core.whitespace=cr-at-eol diff --check` respeita os finais de linha mistos preexistentes. Entrega da Cura preservada por hash.

Prancha antes/depois efetivamente inspecionada, com espada e ambos os espelhos, comparada com a prévia aceita e a vista dorsal original. A arte sem arma também foi inspecionada na prévia e na prancha atual do diagnóstico. Sem nova geração nem deformação de membros. Navegador interno estava indisponível nesta conversa; não houve navegador externo, controle do PC, partida manual ou conferência nativa da fluidez. Aceite da prévia não é declaração de aceite da aplicação armada pelo jogador. Não foi repetida a suíte das100origens porque apenas o registro desta origem mudou.

## Preservação e retomada

[Base anterior](base/) conserva atlas, derivado, placements, registros e manifestos antes desta aplicação. Backup adicional no Git privado da Frente2: `codex-backups/ataque-diagonal-superior-01-20261215`, incluindo documentação/status/revisão anteriores. Evidências privadas em `codex-evidence/ataque-diagonal-superior-01-20261215`; diagnóstico atual e prévia aceita preservados nos próprios diretórios.

Reversão seletiva: conferir trabalho posterior, recuperar somente4:5–8 e suas empunhaduras/placements a partir da base, recalcular derivado e metadados correspondentes. Não restaurar arquivos inteiros de outra frente nem a linha inferior aprovada. Checkout parcial não representa exclusões. Principal avisada da reserva e do fechamento pelo canal autorizado; importação/publicação seguem o fluxo autorizado próprio. Próximo passo: usuário avaliar esta aplicação no visor da Frente2. Os seis golpes anteriormente aprovados continuam aprovados e preservados.
