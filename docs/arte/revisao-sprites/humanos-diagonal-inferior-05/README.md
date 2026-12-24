# Corrida diagonal inferior · Dez classes humanas

> Ferreiro e Acumulador substituídos pela [pintura 02](../humanos-diagonal-inferior-05-pintura-02/README.md). As evidências abaixo registram a primeira aplicação.

Aplicada na Principal local sobre f5029eb e alterações já existentes. [Ciclo do visor](corrida.gif) · [Ambos os sentidos](revisao.png) · [Acessórios anteriores](antes.png) · [Correção](corrigidos.png).

As células 3:1 a 3:4 usam a [05](../humano-rig-diagonal-05/README.md), o [Alquimista](../humano-rig-diagonal-05-alquimista/README.md) e as [sete pinturas](../humano-rig-diagonal-05-sete/README.md). As pranchas antigas continuam históricas. Ferreiro e Acumulador recebem somente o recorte dos acessórios de fonte.png, com máscara da figura aprovada, por acessorios.cjs. Martelo e tenaz ficam lado a lado e a bolsa tem fecho circular. A mão pode encobrir parte das ferramentas. As demais oito pinturas foram usadas diretamente.

aplicar.cjs registra fontes e hashes em aplicacao.json. As mãos derivam da projeção da 05. Aventureiro usa explorerFrames em gameplay-art.js e os outros nove usam registration.js em cada pasta. Atlas WebP principal e runtime a 50%, placements e os dois registros de resolução foram atualizados. Sem alteração em duração, entrada, ataques, repouso ou outras corridas.

verificar.cjs recebe a pasta do backup. Comparação direta com arquivos anteriores e fontes aprovadas nas duas resoluções, 80 células alteradas e 820 preservadas. Registros, hashes, tamanhos e igualdade do manifesto com o JS verificados. visor.cjs reutiliza validation/visor-sprites.cjs em Node/Canvas com os renderizadores do jogo. Rodar com node --expose-gc. Foram 400 transições em oito direções e 80 poses diagonais com e sem arma. Inspeção das pranchas bare5, bare7, last5 e last7. Apoios alternados e punhos visíveis, sem sumiço da espada. GIF do visor ampliado, quatro quadros por 500 ms. Sem partida manual nem navegador.

Backup privado em codex-backups/humanos-diagonal-inferior-05 na pasta Git da Principal. Reverter somente arquivos de aplicacao.json conferindo alterações posteriores e entradas documentais correspondentes. Sem commit ou publicação.
