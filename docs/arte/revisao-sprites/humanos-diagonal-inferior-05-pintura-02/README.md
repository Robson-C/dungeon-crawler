# Corrida diagonal inferior · Segunda pintura

[Comparador](comparar.html) · [Ciclo](corrida.gif) · [Ampliação](painel.png) · [Redução nos dois sentidos](escala.png)

Pintura 02 aprovada e aplicada na Principal local sobre f5029eb. Ferreiro e Acumulador humanos, corrida diagonal inferior 3:1 a 3:4 e espelho. Atlas original e 50%, placements e registros de resolução. Punhos, tempo e outros movimentos preservados. Verificação de pixels visíveis passou em 16 células alteradas e 164 preservadas. Visor simulado com dez classes, 400 transições e inspeção das duas direções com e sem espada. Sem partida manual, sincronização ou publicação. Reversão seletiva dos oito arquivos de aplicação pelo backup codex-backups/diagonal-pintura02-ativa.

[Visor após aplicação](jogo.gif) · [Direita](last5.png) · [Esquerda](last7.png). aplicar.cjs reproduz sem escrita, verificar.cjs recebe a pasta de backup. O recorte inicial do teste do visor falhou na adaptação do script e na contagem de imagens. visor-jogo.cjs conserva o percurso completo das dez classes. Os scripts de prévia e o comparador abaixo usam a base anterior.

## Histórico da prévia

Prévia isolada. A versão ativa ainda contém a montagem anterior. Na prancha de ampliação cada classe ocupa três linhas, na ordem jogo sem arma, nova sem arma e nova armada.

A máscara retangular anterior deixou peças antigas do Ferreiro fora do recorte e cobriu os dedos do Acumulador em 3:3. A luva de 3:1 já era longa antes da montagem. Os testes técnicos de cobertura do cabo não identificavam esses defeitos. A nova fonte usa modelo.png para gesto e roupas.png para aparência. A geração integral está em fonte.png e prompt.txt. Os desenhos ativos servem apenas à comparação. gerar.cjs alinha a pintura aos punhos e à altura das solas da 05. O ajuste inicial alongou a luva e outros ensaios deslocaram o calçado ou curvaram as ferramentas. A versão final limita o ajuste ao redor do braço e preserva a camada de espada da 05.

- Ferreiro, 3:1 a 3:4. Óculos e barba legíveis, punhos separados. Um martelo e uma tenaz ao lado do avental, sem duplicação. O antebraço passa à frente da parte alta da tenaz. Inclinação e visibilidade variam com a passada.
- Acumulador, 3:1 a 3:4. Luvas curtas e pele exposta nos antebraços. Em 3:3 os dedos permanecem visíveis à frente da bolsa. Bolsa com aba e fecho pequeno, mais para trás. Pequenas variações de inclinação e das peças da bandoleira.
- Em ambas as classes, pernas em extensão em 3:1 e 3:3, apoio alternado em 3:2 e 3:4. O braço livre diferencia as extensões. Conferência em pranchas com e sem espada e nos espelhos reduzidos. A pintura não é idêntica pixel a pixel ao modelo.

Node com sharp e @napi-rs/canvas. gerar.cjs, testar.cjs e visor.cjs passaram. 76 hashes, 96 composições, 36 ciclos no simulador. Sem navegador ou partida. Aguardando avaliação antes de eventual aplicação.
