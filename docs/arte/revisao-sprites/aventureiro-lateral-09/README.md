# Corrida lateral 09 · Humano Aventureiro

[Comparador interativo](comparar.html) · [Animação](previa.gif) · [Câmera lenta sem espada](lento.gif) · [Passagem 08 e 09](passagem.png)

Aprovada e ativa na Principal em 21/12/2026. A 04 fica como comparação. A 08 foi reprovada. O visor abre com o [guia lateral 01](../humano-esqueleto-01/rig.js) ao lado da 09. É possível sobrepor o guia e comparar com a 04. Na ampliação usa a fonte integral e na escala de jogo usa a redução. A espada é a inicial, composta com os pontos de mão da prévia e os ângulos do guia.

## Desenho e leitura visual

A 08 foi montada com segmentos e a conferência deixou passar o corte do braço junto à capa. Na 09 cada pose é uma figura inteira. A pasta fontes guarda pranchas de referência, pinturas transparentes, prompts e nomes dos originais. Os números das folhas identificam tentativas, sem determinar a ordem de animação. A seleção está em [enquadramento](enquadramento.json). O preparador recorta apenas o entorno, dimensiona uniformemente e posiciona cada figura inteira. A primeira tentativa da segunda passada repetiu a sobreposição da coxa e foi descartada. O guia de volumes utiliza os mesmos pontos do esqueleto para explicitar a profundidade.

[Sem arma](quadros.png) · [Espelho](espelho.png) · [Sobreposição e escala reduzida](sobreposicao.png) · [Espada](comparacao.png) · [Espada à esquerda](esquerda.png)

| Poses | Leitura sem arma nos dois sentidos |
|---|---|
| 0 e 4 | Voo. Coxa próxima à frente em 0 e atrás em 4. Punho livre sob a capa, afastado da bolsa. A perna que recupera em 4 está mais dobrada que no guia. |
| 1 e 5 | Pouso com descida da cintura. A manga distante sai por baixo da capa, a luva acompanha o braço recolhido acima da bota levantada. O volume do cabelo diminui um pouco em 5. |
| 2 e 6 | A luva distante fica junto à bolsa em 2, com dedos, braçadeira e antebraço visíveis. Em 6 há mais espaço entre mão e bolsa. As botas se separam nas duas escalas. A bota em recuperação fica mais perto do chão em 6 que em 2. |
| 3 e 7 | Impulso na ponta. O braço distante recua sob a capa com o punho abaixo da manga. A perna erguida passa de distante a próxima. O pé atrás solta o apoio em 7→0. |

As dobras acompanham cotovelos e joelhos. A gola, broche, luvas, cinto, bolsa e botas mantêm a identidade da referência. A luz da calça e o caimento da capa variam entre desenhos. A comparação com a 04 indica diferenças de luz, material e joelhos. A pose segue as fases e o tempo do guia, com variações de desenho. Na célula de 320 × 288, a distância estimada das marcações ao guia chega a 23 px no joelho e 17 px no punho da espada. As marcas manuais têm incerteza e a projeção do guia não mede espessura de roupa.

## Evidências

- [Leitura das pernas](observacoes.json), [marcos](marcos.json), [medidas](medidas.json), [identidade](identidade.json), [silhueta](silhueta.json) e [painel](biomecanica.html). Anotações visuais da mesma revisão. Sem detecção anatômica automática.
- O primeiro enquadramento acusou recuo e deslizamento. Após ajustar a figura inteira e transportar as marcações, a triagem de biomecânica, identidade e silhueta ficou sem alertas nos dois sentidos. Há seis contatos em y=263 e dois voos em y=240 na folha integral. Na reduzida, 131 e 120. SHA-256 da redução 03516e0f113d63c1e851ffbf797daac24db63b6ea2a307ad545369f31c5c5d55.
- Oito quadros de 62,5 ms. GIF de 500 ms com arredondamento por quadro e versão a ¼×. Testados 512 pares e 192 ciclos no Canvas com DOM simulado. Pranchas inspecionadas. O aceite da prévia abrange apenas a corrida lateral.

## Aplicação local

Conferidos os dois atlas e os quatro conjuntos de quadros com e sem espada contra a prévia antes da ativação. O empacotador reproduziu a 09. Verificadas as 200 fontes e reduções, 400 encaixes das 25 armas, 512 pares de imagens e 192 ciclos. Visor em DOM simulado com as 100 origens em cinco lotes, incluindo 40 transições corrida/ataque e oito de repouso do Humano/Aventureiro. Sem partida manual em navegador.

A revisão das 53 poses e 80 estados conservou 13 avisos. Seis laterais correspondem à mudança de altura entre voo e apoio e dois ao movimento curto do braço livre sob a capa. Os outros cinco são de corridas anteriores ao sul e nas diagonais. Conferidas as pranchas, sem modificar as poses aprovadas. [Revisão ativa](../aventureiro-ativo-09/human-adventurer/revisao.html) · [Articulações](../aventureiro-ativo-09/human-adventurer/biomecanica.html). Os ensaios de encaixe conferem posição e ângulo, sem avaliação estética individual de todas as armas.

Para reproduzir com as fontes guardadas, executar nesta pasta em ordem com o runtime Node do projeto.

    node montar.cjs
    node marcar.cjs
    node render.cjs
    node conferir.cjs
    node passagem.cjs

Os geradores de guia são separados. Qualquer outra pintura exige nova leitura e novos marcos.
