# Comparação de resolução — Humano / Guardião

Teste local aprovado em07/12/2026. Não é otimização geral nem publicaçãoGitHub. Original e demais combinações preservados.

## Usar no jogo

Abra [index.html](../../index.html) desta cópia, crie **Humano + Guardião**, entre na masmorra e pressione **F7**. Escolha Original,75%ou50%, caminhe e ataque. Pode manter o painel aberto ou ocultá-lo comF7/Ocultar. O jogo não pausa. F8 continua sendo o monitor de desempenho.

As duas folhas da variante são carregadas apenas na primeira escolha. A versão anterior continua visível durante o carregamento ou em caso de erro. A última escolha prevalece, inclusive se voltar aoOriginal enquanto outra termina de baixar. Não há preferência salva: recarregar volta aoOriginal. O painel é ferramenta temporária de avaliação, não seleção gráfica global.

O renderer da partida/inventário/Isca e o retratoHUD usam a variante; a imagem estática da criação permanece original. Armas, posições/mãos, tamanho na tela, tempo das animações e regras não mudam. Sem comparação de desempenho de rede: o carregamento geral antigo continua ativo e este experimento adiciona cópias quando escolhidas.

## Arquivos e tamanhos

Cada quadro original320×288 vira240×216em75%ou160×144em50%. Folha principal2880×1440→2160×1080ou1440×720; lateral2560×288→1920×216ou1280×144. Derivação mecânicaSharp/Lanczos3 e armazenamentoWebP lossless; a redução espacial descarta resolução, portanto não é uma transformação sem perda da imagem original. Nenhuma arteAI regenerada.

| Duas folhas | Bytes | MiB | Redução |
| --- | ---: | ---: | ---: |
| Original | 2262394 | 2.16 | — |
| 75% | 1276348 | 1.22 | 43.58% |
| 50% | 607434 | 0.58 | 73.15% |

[Caminhos/dimensões](../../assets/characters/human-guardian/resolution-test/sizes.json). [Prancha](comparacao.png), com corpo a126px de altura nominal noCanvas, mesmo desenho nas três colunas; não é captura do navegador/CSS. Original tem mais detalhes finos;75%mais próximo e50%mais suave. Aceitação final depende de observar movimento no tamanho real da tela.

## Validação e reversão

`node validation/guardiao-resolucao.cjs`:7.800desenhos/25armas/oito direções/13estados/3resoluções;2.600empunhaduras por resolução com mesmas coordenadas;104comparações de pixelsOriginal contra o renderer histórico2fd9537; carregamento sob demanda, troca tardia, erro/retry, teclado/painel e recusa de outra raça. O teste deOriginal consulta esse commit no históricoGit, não backup privado. Resultados em[validation.json](validation.json). `performance-monitor-integracao.cjs` passou9quadros com mesmo estado de jogo com monitor ligado/desligado. Canvas/DOM simulados; não playback nativo/benchmark ou medição de memória.

Backup seletivo no Git privado codex-backups/humano-guardiao-resolucao-20261207, logs/prancha emcodex-evidence homônimo. Reverter renderer próprio/imports contra o backup e remover apenas arquivos novos deste experimento após conferir dependências; não restaurar worktree inteira. Voltar aoOriginal noF7 já desfaz visualmente o experimento, sem editar arquivos. Sem commit/push.
