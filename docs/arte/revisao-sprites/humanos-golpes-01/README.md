# Golpes das classes humanas · prévias · 18/12/2026

O usuário autorizou preparar as outras nove classes humanas usando o Humano/Aventureiro como referência de movimento e avaliar pelas pranchas. Esta etapa produz **pré-visualizações**, sem aplicar atlas, trocar registros do jogo ou alterar o Aventureiro aprovado.

[Galeria das nove classes](previews/galeria.png) · [Manifesto e hashes](previews/manifest.json) · [Referência das 20 poses do Aventureiro](referencias/aventureiro-20-poses.png).

O [visor de sprites](../../../../visor-sprites.html) mostra os golpes em uso no jogo. Para avaliar os novos desenhos, abra a galeria acima.

## Classes e fases

Cada folha possui quatro figuras inteiras: preparo, contato, saída e recuperação. O jogo espelha as vistas para completar as oito direções. A roupa e a identidade foram mantidas a partir dos retratos atuais:

- Guardião
- Elementalista
- Alquimista
- Berserker
- Curandeiro
- Ferreiro
- Estudioso
- Monge
- Acumulador

As nove folhas estão em `previews/*.png`; cada uma tem fundo transparente e quatro fases. A galeria usa fundo escuro apenas para facilitar a leitura. A fonte do Aventureiro foi usada como guia de ritmo, trajetória do ombro e recuperação. As classes preservam suas roupas próprias; a composição da arma será feita apenas depois da aprovação das pranchas.

## Verificação

`previews/validation.json` confirma nove classes, quatro fases por folha, transparência e `activeProductionChanged: false`. Os hashes de cada folha estão em `previews/manifest.json`. A fonte de produção e os manifestos continuam preservados pelo snapshot `production-before.json` criado no início da reserva; não houve escrita em `gameplay-art.js`, atlas, placements ou manifestos.

Os desenhos foram gerados como prévias de identidade e movimento. A galeria permite avaliar diferenças de fase, roupa, mãos, pernas e recuperação antes de qualquer aplicação. Ainda não há espada composta, espelhamento em oito direções ou validação de colisão nesta etapa. Esses passos dependem da escolha do usuário e da revisão individual de cada classe.

Rascunhos laterais anteriores de algumas classes permanecem como estudos históricos fora desta galeria; a entrega atual usa folhas completas de quatro fases. O Aventureiro aprovado não foi regenerado nem alterado.

A Principal integrou as pranchas como documentação em be192c7. Após a aprovação da galeria, a aplicação seguirá uma classe por vez, com validação das oito direções e novo aceite antes da próxima classe.
