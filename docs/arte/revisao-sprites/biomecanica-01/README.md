# Corrida lateral · diagnóstico 01

[Abrir comparador interativo](comparar.html) · [Protocolo da skill](../../../../.agents/skills/chaos-crawl-revisao-sprites/references/biomecanica.md)

O comparador começa em 5:4 → 5:5. A primeira aba usa os filmes do [Aventureiro lateral 04](../lateral-04/human-adventurer/revisao.html). A segunda guarda apenas a corrida do Guardião lateral 01 reprovado, extraída de `guardiao-lateral-01/human-guardian/revisao.html` da Frente 2. Nada foi instalado no jogo. A nova prévia 02 ficou fora desta avaliação.

1. Pause em 5:5 e observe a bota laranja, mais distante. Com piso fixo, a posição do herói inclui o avanço entre poses. A outra bota já volta pelo ar.
2. Compare com 5:0 → 5:1, depois avance para 5:2 e 5:6. Alterne direção, velocidade e espada. Desligue os rastros para ver apenas a figura. Desligue também as articulações para conferir a silhueta.
3. Examine 5:7 → 5:0. A extensão tem contato ambíguo e a saída pela ponta não possui um ponto de sola confiável. O painel não certifica essas fases.

| Medida | Aventureiro 04 | Guardião 01 |
| --- | ---: | ---: |
| Recuo no atlas, 5:0 → 5:1 | 71 px | 77 px |
| Recuo no atlas, 5:4 → 5:5 | 77 px | 78 px |
| Deriva estimada no apoio, 5:1 → 5:2 | +2,01 un. | +2,01 un. |
| Deriva estimada no apoio, 5:5 → 5:6 | +1,56 un. | +1,83 un. |

Recuo é deslocamento no desenho. Deriva é uma estimativa em unidades do mapa com o avanço do personagem descontado do recuo, calculada só em apoios consecutivos. Os centros das botas e a mão livre vieram dos registros da respectiva classe. Ombro, cotovelo, joelhos e apoio da sola foram estimados visualmente. O cabo é o ponto de encaixe medido pelo renderizador. O desenho do corpo e as marcas devem ser conferidos juntos antes de mudar a arte. O comparador usa as folhas históricas, identificadas pelos hashes guardados em cada caso.

## Verificação na Principal

Base ac0c8ea. Passaram as 16 capturas históricas e o [teste temporal](../../../../.agents/skills/chaos-crawl-revisao-sprites/scripts/teste-biomecanica.cjs), incluindo inversão, troca de pares, repetição, apoio estável, deriva, salto de articulação, quadril, marcação incompleta, emenda e imagem divergente. O visor foi exercitado nos dois espelhos, três velocidades e quatro controles por DOM simulado e Canvas. A captura do par e os relatórios completos estão no Git privado da Principal em `codex-evidence/P-BIOMECANICA-01`.

O gerador e o conferidor foram repetidos em duas origens da Principal com saída redirecionada para a pasta privada. Cada uma incluiu 53 poses e 80 estados direcionais. Aventureiro com 13 transições sinalizadas, incluindo as oito laterais em ambos os sentidos somados. Guardião da Principal com 21, incluindo o contato da espada nas seis vistas não laterais. Sua corrida é outra imagem e ficou inconclusiva para a marcação do Guardião 01. Não houve sessão nativa, modificação de sprites, alteração de combate ou avaliação artística da lateral 02.
