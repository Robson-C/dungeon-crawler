# Ataque diagonal inferior 01 · Humano/Aventureiro · Frente 2

15/12/2026 · aplicado somente na Frente 2, sobre `061b568` com Cura local preservada. O usuário autorizou mapear, definir, aplicar e validar um par de diagonais por vez. Os quatro ataques retos foram aprovados explicitamente; superiores ficam para a etapa seguinte. **Este par aguarda avaliação do jogador.** Sem integração ou publicação.

[Comparar antes e depois](comparar.html) · [Prancha](comparacao.png) · [Visor desta cópia](../../../../visor-sprites.html) · [Validação](validation.json) · [Diagnóstico atual](human-adventurer/revisao.html) · [Anterior](../ataque-diagonal-inferior-antes-20261215/human-adventurer/revisao.html).

## Mapeamento e decisão

SE e SO compartilham a linha 3 espelhada do atlas. Apenas 3:5–8 representam preparo, contato, saída e recuperação; repouso/corrida são 3:0–4. A sequência anterior elevava o punho de preparo a (117,89), perto da cabeça, e estendia o braço quase horizontalmente em (238,99), lâmina a −5°, embora a vista fosse diagonal inferior. O resultado visual lembrava um soco para o lado. A revisão automática de arco já apontava contato fora da direção nos dois espelhos; não havia aceite desses ataques. Anatomia e intenção não são certificadas só por contato da arma com pixels opacos.

Foi escolhida uma varredura ampla à frente do peito, começando abaixo do rosto e passando pelo espaço diagonal. O mesmo braço armado acompanha o ombro e o tronco. A saída atravessa a região superior do peito e a recuperação aproxima o punho do repouso, sem trocar o braço. As quatro figuras inteiras foram geradas com imagegen integrado usando o repouso aprovado como referência; não se recortaram articulações para deformar o corpo. A integração recorta apenas cada figura inteira, usa escala uniforme e registra os dedos separadamente da direção da lâmina.

| Pose | Punho anterior | Punho atual | Ângulo anterior → atual | Duração |
| --- | --- | --- | --- | --- |
| 3:5 · preparo | 117,89 | 88,128 | −125 → 160 | 102ms |
| 3:6 · contato | 238,99 | 198,145 | −5 → 50 | 70ms |
| 3:7 · saída | 222,156 | 227,96 | 45 → −35 | 77ms |
| 3:8 · recuperação | 147,173 | 129,154 | 25 → 25 | 51ms |

Ângulos em graus na vista SE; SO espelha a pose inteira. O arco avança continuamente 110° + 85° na primeira vista e inverte o sinal no espelho, total de 195°. Esta amplitude foi permitida pelo usuário. Não se alterou a trajetória de colisão para acompanhar o arco artístico. O punho da recuperação fica a 26,2px do repouso e entre 18 e 29,7px das quatro passadas, na célula original de 320×288. O retorno da saída à recuperação ainda percorre 113,9px em uma transição; essa rapidez e a amplitude de entrada precisam de avaliação a 1× no visor, sem confundir preservação de duração com aprovação de fluidez.

## Aplicação e reprodução

- Fonte e prompt/recibo: [golpe.png](../../../../assets/characters/explorer/sources/ataque-diagonal-inferior-01/golpe.png), [golpe.json](../../../../assets/characters/explorer/sources/ataque-diagonal-inferior-01/golpe.json) e referência adjacente.
- Preparador: `node tools/pack-explorer-ataque-diagonal-inferior.cjs` verifica a reprodução, sem escrita. `--apply` grava exclusivamente o escopo autorizado. Preserva o atlas/placements atuais fora das quatro células e recusa registro de mão desconhecido.
- Consumidores: `gameplay-art.js`, `assets/characters/explorer/human-adventurer.webp`, `placements.json`, `assets/characters/runtime-50/human-adventurer-main.webp`, `manifest.json` e `character-resolution-data.js`. Mesma resolução, escala de jogo e composição de equipamentos.
- Comparação arquivada: `node tools/comparar-ataque-diagonal-inferior.cjs`, a partir dos desenhos efetivos dos dois diagnósticos. O comparador usa pausas de apresentação antes/depois; as quatro fases do golpe mantêm os 300ms reais. Visor universal exercita entrada do repouso e de cada passada.

## Evidências obtidas

`node validation/ataque-diagonal-inferior.cjs` passou. Reproduz o defeito anterior de contato, verifica arco contínuo atual, mão coberta/arma visível, piso e duração; compara todos os estados fora de 3:5–8, pixels visíveis das duas resoluções e manifestos das outras origens. Confirma que o único trecho alterado de `gameplay-art.js` é a lista dessas quatro empunhaduras e que `game.js` não mudou nesta etapa.

O teste reutiliza o controlador real de `validation/visor-sprites.cjs` em memória, focado em Humano/Aventureiro, sem alterar o teste universal: oito direções, 40 entradas/retornos de corrida e oito de repouso, velocidades 1×/½×/¼×, marcadores e quadros. Também executa o comparador arquivado com os filmes reais: ambos os lados, espada ligada/desligada, avanço de fases e três velocidades. Não foi executada a suíte das 100 origens porque o registro alterado atende apenas esta origem.

`conferir.cjs human-adventurer ataque-diagonal-inferior-01` passou: 53 poses, 80 estados, oito direções e três velocidades em DOM simulado/Canvas. Permanecem os mesmos cinco alertas anteriores de corrida; não se ocultaram nem corrigiram nesta tarefa. A inspeção das pranchas com e sem arma confirmou visualmente a mão sobre o cabo, postura em cada fase e os dois espelhos. O arco automático não acusa mais contato fora da direção em SE/SO, mas não reconhece sozinho anatomia, naturalidade ou fluidez.

O navegador interno respondeu `Local browser access is unavailable for this chat`. Não houve navegador externo, controle do PC ou contorno por servidor. A conferência nativa da animação permanece bloqueada para o agente. A avaliação do jogador no visor é pendente; não declarar aceite visual. Sintaxe dos scripts/HTML e `git -c core.whitespace=cr-at-eol diff --check` conferidos no fechamento, respeitando os finais de linha mistos preexistentes. Sem mudança de dano, alcance, velocidade de ataque ou regras.

## Preservação e próximo passo

As bases anteriores de atlas, derivado, empunhaduras, placements e manifestos estão em [base](base/); registro anterior preservado em revisão de nome próprio. Backup adicional no Git privado da Frente 2: `codex-backups/ataque-diagonal-inferior-01-20261215`, com registros próprios e skill antes da edição. Logs em `codex-evidence/ataque-diagonal-inferior-01-20261215`. Cura e documentação de coordenação preexistentes preservadas. A skill recebeu um roteiro específico para distinguir contato angular, soco e varredura, com os golpes aprovados como controles.

Reverter seletivamente as quatro células, empunhaduras e placements a partir da base, regenerando somente o registro de resolução correspondente; comparar antes para manter trabalho posterior. Não restaurar `game.js`, habilidades ou arquivos inteiros de outra frente. Próximo passo: avaliação deste par pelo usuário. Só depois avançar para as diagonais superiores. A Principal recebeu os avisos de reserva e fechamento; importar apenas a entrega concluída quando autorizado.
