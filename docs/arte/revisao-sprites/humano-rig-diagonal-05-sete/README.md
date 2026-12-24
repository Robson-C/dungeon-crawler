# Diagonal inferior humana · Sete pinturas sobre a 05

[Galeria](comparar.html) · [Ciclo](armados-normal.gif) · [Lento](armados-lento.gif) · [Sem espada](figuras-fundo.png) · [Espelho](armados-espelho.png)

Estudo isolado sobre a [05 aprovada](../humano-rig-diagonal-05/README.md), após avaliação positiva do Alquimista. Nenhuma aplicação em atlas, registro ou jogo. Modelo com quatro fases da linha 3 e espelho. Cada par modelo e roupas contém a referência de pose e os recortes da classe ativa. As três fontes transparentes e os prompts estão preservados.

## Método e limites

As pinturas completas seguem o modelo. O registro de cada célula alinha os punhos à projeção do esqueleto e a altura inferior das botas a 249, 263, 254 e 264 px. As camadas da espada e os dados de braços e pernas são da 05. Não há alteração de ângulos ou tempo. A roupa pode alterar o contorno. Não há garantia de correspondência pixel a pixel dos cotovelos e joelhos por baixo do tecido. A galeria usa quatro poses discretas de 125 ms. Os GIFs alternam 120 e 130 ms pela precisão do formato. As peças pequenas variam entre quadros.

## Revisão visual

Inspeção das figuras inteiras sem arma e depois equipadas, inclusive em espelho a 50%. Alternância das botas estendidas em 3:1 e 3:3, apoios em 3:2 e 3:4, passagem de 3:4 ao alcance seguinte. Os dois punhos reaparecem separados e a espada passa à frente da roupa. Não identifiquei mão ausente, pé cortado nem lâmina oculta.

| Classe | Observação |
| --- | --- |
| Elementalista | Faixa e rabo de cavalo, punhos claros, casaco azul e faixa branca. A cauda do casaco abre mais no 3:4. |
| Berserker | Trança e ombros de pele, braço exposto, bandagens e botas legíveis. Manto mais longo que o da arte antiga. |
| Curandeiro | Mecha, ombreira e faixas claras. O tecido sobrepõe parte da coxa dobrada, com botas separadas. |
| Ferreiro | Óculos, barba e avental. A mão passa sobre as ferramentas, que variam de detalhe e inclinação. |
| Estudioso | Óculos finos e colete, bolsa junto ao cotovelo. Menos detalhe dos livros na redução. |
| Monge | Coque, túnica e bandagens claras visíveis. A faixa sobrepõe a cintura e preserva a leitura dos joelhos. |
| Acumulador | Bandoleira e bolsa distinguíveis. A bolsa varia de largura e o antebraço encobre parte das peças no 3:3. |

Em Node com sharp e @napi-rs/canvas disponíveis junto ao executável, executar gerar.cjs, galeria.cjs e testar.cjs nesta ordem. Passaram 213 hashes de referência, 224 composições, 28 conferências de arma e 36 ciclos simulados de controles. A revisão visual foi por pranchas. Sem navegador ou partida. Aguardando avaliação do usuário.
