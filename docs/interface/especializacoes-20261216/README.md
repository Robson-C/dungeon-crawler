# Emblema da especialização na partida

Principal local · 16/12/2026 · P-HUD-ESPECIALIZACAO-20261216

O emblema fica à direita das barras. Para o retrato de 82 px, a arte mede 64 × 64 px. Em telas compactas, retrato, emblema e marcadores diminuem juntos. O retrato e as barras conservam suas posições. As dicas abrem ao passar o mouse ou dar foco e usam o idioma ativo do jogo. O mapa continua recebendo o clique sob o emblema.

| Arte | Atributo líder | O que a dica informa |
| --- | --- | --- |
| Espadas vermelhas | Força | Ímpeto. Cada losango vale 10% para o próximo ataque básico. De zero a três níveis, com renovação por acerto e expiração em 5 s de simulação. |
| Coração verde | Vigor | Vitalidade. O limite natural de regeneração de Vida sobe de 3% para 5% por segundo. Para o Fantasma, Vigor rege a regeneração de Energia com o mesmo limite de 3%. |
| Raio azul | Vontade | Sobrecarga. Antecipar o uso de habilidades custa até 250% do valor normal. |
| Cristal violeta | Poder | Maestria. Ao lançar uma habilidade, o aprimoramento em laranja fica ativo. |
| Pedra vazia | Empate na liderança | Sem especialização. Para desempatar, contam os atributos próprios, incluindo título e pontos distribuídos. |

O [componente](../../../specialization-hud.js) lê a especialização do jogador e consulta `momentumLevel` com o relógio da simulação. A mudança de idioma, o início da partida e a atualização das barras usam o mesmo estado. O contador racial do Robô permanece independente. O efeito, a duração, a recarga e o cálculo de dano continuam definidos pelas [regras das especializações](../../planejamento/ESPECIALIZACOES.md).

## Arte

[Prévia aprovada](previa.png) · [Fonte RGBA](fonte.png) · [Pedido de geração](geracao.txt) · [Comparação em 64 px](comparacao.png) · [WebP do jogo](../../../assets/hud-specializations.webp)

A comparação mostra a fonte acima e o arquivo de jogo abaixo. Empacotamento em Canvas com suavização alta. Para cada índice de 0 a 4, a região de origem começa em x = 15 + 428,3 × índice e y = 141, com largura 426 e altura 430. Cada célula final mede 192 × 192 px. A faixa WebP sem perdas tem 960 × 192 px e 284.602 bytes. O jogo usa apenas essa faixa. Textos e losangos ficam separados da imagem.

## Conferência local

O [teste de HUD](../../../validation/hud-especializacao.cjs) passou em Node com DOM simulado e Canvas. Cobriu 42 combinações em sete idiomas, incluindo a exceção do Fantasma, quatro acertos da rotina de combate, renovação, expiração exata, empate, foco, saída do ponteiro, inventário, mira, escolha de atributos, fim da partida e ordem de movimento sob o emblema. A comparação de transparência considera a fonte aprovada, cujo centro é levemente translúcido. As suítes de identificação, Ímpeto, Vitalidade, Sobrecarga e Maestria também passaram. O simulador usa texto alternativo nos títulos por não oferecer FontFaceSet.

A prancha compara a arte em escala. O teste de eventos usa retângulos simulados. Conferência visual no navegador interno pendente. Não houve alteração em outras telas, sincronização ou publicação.
