# Humano · corrida lateral · esqueleto 01

[Abrir visor](comparar.html) · [Normal](normal.webp) · [Lenta com lados](lento.webp) · [Prancha](quadros.png) · [Espelho com arma guia](espelho.png)

Estudo local da Frente 2, ac0c8ea. Robson autorizou o guia e a revisão da skill. Aguardando avaliação antes de pintar. Os arquivos são independentes do jogo. Abrir o HTML junto de rig.js. Os controles isolam a perna próxima ou distante, horizontalmente espelham a figura e comparam anterior ou meia volta. No piso fixo o personagem reinicia à esquerda ou à direita após o oitavo quadro.

A célula mede 320 × 288. O piso está em y=264. Os oito desenhos duram 500 ms ao todo, com avanço equivalente a 4,5 unidades por desenho. Sem interpolação. A próxima é a direita na vista canônica. O espelho conserva a profundidade visual. O braço mais próximo sustenta uma arma guia opcional. A mão distante balança com amplitude menor que a passada.

Em 0 a perna próxima alcança em voo. Em 1 recebe o peso. Em 2 fica em apoio enquanto a distante avança suspensa. Em 3 impulsiona pela ponta. As pernas invertem a função de 4 a 7. As duas cadeias são calculadas com comprimentos fixos. A ponta permanece no mesmo lugar do chão nos três instantes de contato. O movimento da perna em recuperação entre 1→2 e 5→6 é o trecho mais rápido, a conferir antes da pintura. A distância do joelho próximo em 5→6 caiu de 68 para 52 px, a seguinte passou de 11 para 26. O espaço para uma bota pintada ainda depende da espessura e do formato do equipamento.

Gerar com node docs/arte/revisao-sprites/humano-esqueleto-01/gerar.cjs e verificar com node .agents/skills/chaos-crawl-revisao-sprites/scripts/teste-esqueleto.cjs na raiz. Conferidas as pranchas dos dois sentidos, 36 ciclos do visor em Canvas e DOM simulado, testes negativos de alterações nas juntas, pé, troca de lado e ordem inversa. As animações têm oito poses cada. Sem teste em navegador nativo ou partida. SHA256 de poses.json na entrega C77BAA1661AF36ECEF07711A774DD93AB90FF69DD0566DB32E653406FC9488CD. A aprovação visual e o uso em classes ficam pendentes. Descartar a proposta não afeta a produção.
