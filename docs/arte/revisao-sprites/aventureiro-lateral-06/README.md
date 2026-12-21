# Humano Aventureiro · corrida lateral 06

**Prévia para avaliação.** A 04 continua ativa. A 05 foi reprovada e permanece no histórico para a regressão da skill. Não houve promoção, integração ou publicação.

[Abrir o comparador](comparar.html) · [GIF com espada](previa.gif) · [Lento sem espada](lento.gif) · [Articulações](biomecanica.html) · [Poses inteiras](quadros.png) · [Espada à direita](comparacao.png) · [Espada à esquerda](esquerda.png)

O visor abre a 1× com a espada, comparando 04 e 06 na mesma escala. Clique em uma pose para pausar. Use ◀ e ▶ ou as setas para ver a emenda. Desmarque a espada para ler as pernas sem marcação. A opção de escala do jogo simula a área de 896 px de largura. Um ciclo dura 500 ms. O GIF normal distribui 60 e 70 ms por causa da resolução do formato. O HTML usa 62,5 ms por pose. A câmera lenta usa 250 ms.

## Desenhos

A referência inicial foi assets/characters/lateral-run-eight/sources/run-v2/matched-v3.png. Cada pose foi produzida como uma única figura. O preparador enquadra cada uma, com uma escala uniforme por desenho. Não há reaproveitamento de membros separados, interpolação de imagens ou rotação de articulações. As anotações de joelho, mão e sola foram feitas a partir dos desenhos prontos. O visor usa a espada curta do jogo, com o punho de cada pose e os mesmos dois espelhos. O comparador lê a 04 preservada na pasta base da 05 e compara seu hash com a folha ativa antes de gerar o HTML. Os HTML já gerados são autônomos.

- Em fontes/passo-a.png usei a primeira linha para 0 e 1. Em fontes/passo-b-final.png usei a primeira linha para 4 e 5.
- Em fontes/passagem-final.png usei a primeira linha para 2 e 3 e a segunda para 6 e 7. As primeiras tentativas de passagem subiam o joelho cedo, traziam a luva para cima da fivela ou clareavam a calça. Os desenhos intermediários ficam como histórico, fora do jogo.

| Pose | Leitura na figura sem arma |
| --- | --- |
| 5:0 | A perna próxima avança a partir da bolsa, as duas botas deixam o piso. |
| 5:1 | A próxima recebe o peso com joelho flexionado, a distante recolhe a bota atrás do joelho. |
| 5:2 | A próxima fica plantada sob o tronco e a distante cruza à frente, joelho ainda abaixo da cintura. |
| 5:3 | A próxima se estende para trás e sai pela ponta. A outra dobra à frente com a bota suspensa. |
| 5:4 | A perna distante se abre à frente, a próxima fica atrás e o braço livre recua. |
| 5:5 | A distante pousa com a sola plana. É possível seguir a coxa próxima desde a bolsa até o joelho dobrado e a bota traseira. |
| 5:6 | A distante passa por baixo do corpo em apoio. A próxima avança na frente, com a bota ainda inclinada para baixo. |
| 5:7 | O impulso passa pela ponta distante e a coxa próxima levanta antes da extensão em 0. A capa encobre parte da mão livre. |

O perfil, a manga verde e a bolsa continuam reconhecíveis. Há pequenas diferenças de luz no couro e no cabelo entre desenhos. Conferir principalmente a descida em 4→5, a passagem em 5→6 e a volta de 7 para 0 antes de aceitar.

## Evidência

A skill compara as máscaras dos pixels em quatro pares opostos. Na 05 a faixa inferior se repetia integralmente nas duas metades. Na 06 as interseções sobre união foram 79,7%, 80,7%, 82,5% e 68,0% em tamanho integral. A redução também foi verificada. Percentuais diferentes não bastam para aprovar movimento. Continuam necessárias a leitura da figura e a decisão do jogador.

A biomecânica reproduziu os quatro avisos laterais da 04 em cada sentido. A 06 não disparou esses avisos. A deriva horizontal estimada da sola durante apoio plano foi 0,22 e 0,16 unidades de mapa, contra 2,01 e 1,56 na 04. O desenho em resolução reduzida indica o piso em y=131 e as botas suspensas em y=124 e 123. O impulso em 3 e 7 continua inconclusivo no teste de deriva da sola porque o contato passa para a ponta.

A regressão histórica de 16 capturas, teste de biomecânica e controle de silhueta da 04/05 passaram. O revisor executado sobre o jogo ativo confirmou a 04 em 53 poses, 80 estados e oito direções. No comparador da 06 foram testados 128 pares e 48 ciclos em Canvas e DOM simulado. Pranchas conferidas visualmente com e sem arma, incluindo o espelho com a espada. O navegador integrado ficou indisponível. Sem teste nativo, sem partida e sem substituição de arte ativa.

## Reprodução local

Na raiz da Principal em ac0c8ea, preservar a pasta da 05 para a base histórica. Os três primeiros comandos recompõem apenas as saídas desta pasta.

```powershell
$pasta = 'docs/arte/revisao-sprites/aventureiro-lateral-06'
node "$pasta/preparar.cjs"
node "$pasta/render.cjs"
node "$pasta/conferir.cjs"
$skill = '.agents/skills/chaos-crawl-revisao-sprites/scripts'
node "$skill/silhueta.cjs"
node "$skill/silhueta.cjs" "$pasta/previa.webp" "$pasta/previa-50.webp"
node "$skill/teste-biomecanica.cjs"
node "$skill/regressao.cjs"
```
