# Criação do herói — encaixe de duas placas em 12/12/2026

A captura do jogador mostrou o contorno de Instruções sob o dourado do Jogar e o texto alto na pedra. A revisão anterior verificava se o centro da textura se mantinha idêntico. Esse teste deixava passar as duas silhuetas visíveis nas pontas. A aplicação anterior foi rejeitada.

## Alteração local na Principal

- Em `creation.css`, Entrar usa uma peça inteira de `assets/menu/play-blank.png`, inclusive a face castanha escura de Jogar. As fatias laterais preservam a proporção das extremidades. A parte central se alonga para ocupar o botão. Voltar mantém sua placa original. O texto segue editável e o foco e o realce usam a mesma peça.
- No mesmo CSS, a origem vertical do título passa de 1,1% para 1,6%. A pedra útil do cenário fica entre y=10 e y=83 na arte de 948 px. O texto fica centrado a 47% do raster devido ao espaço da sombra. Em `screen-headers.js`, o Canvas da criação ocupa seu tamanho físico dividido pela densidade da tela, centralizado com margem automática. A densidade participa da chave do cache.
- Referências usadas foram o [dourado solicitado](../nitidez-dourado-20261212/reference-enter-gold.png), os dois recortes do jogador e a placa real do menu. Nenhuma imagem do jogo foi editada. Sem mudança no restante da tela, controles ou regras.

## Conferência

[Recortes do jogador à esquerda e composição Canvas à direita](comparison.png) na escala aproximada da captura, com largura interna estimada de 908 px. [Sete traduções](languages.png) em português, inglês, espanhol, russo, chinês simplificado, alemão e francês. A comparação mostra uma borda única, sem o arco interno cinza, e reposicionamento do título. Os lados preservam a textura da placa dourada.

- `node validation/criacao-nitidez-dourado.cjs` — [28 combinações](entry.json) de proporção das pontas e espaço para a legenda. O primeiro teste procurava os seletores individuais de foco e hover. Corrigida a leitura do seletor agrupado, mantendo o teste dos dois estados em código.
- `node validation/criacao-resolucao.cjs` — [63 combinações](resolution.json), diferença máxima de 2,36 px entre as folgas superior e inferior, equivalente a 1,18 px do centro estimado. 21 cabeçalhos das demais telas preservados por hash. Testa densidade, resize, reabertura, descarte e cache.
- `node validation/criacao-layout.cjs` — [1.449 medidas](layout.json) sem estouros. O DOM simulado emite aviso de FontFaceSet indisponível e usa texto de reserva. A composição Canvas registra as fontes locais separadamente.

O navegador interno bloqueou a página local. Não houve inspeção CSS nativa, teste interativo de foco ou aceite do jogador nesta etapa. A comparação é uma simulação com arte e fontes do projeto. Preservar os registros históricos anteriores. Sem sincronização ou publicação.
