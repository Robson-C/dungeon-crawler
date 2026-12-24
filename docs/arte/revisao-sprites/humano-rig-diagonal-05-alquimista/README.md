# Humano Alquimista · Corrida diagonal inferior

[Comparador](comparar.html) · [Ciclo](corrida.gif) · [Lento](lento.gif) · [Espelhos](escala.png) · [Prancha](painel.png)

Prancha de cima para baixo com a corrida antiga, Aventureiro 05, nova pintura e versão armada. A referência de aparência inclui o repouso da linha 3 do atlas ativo. O modelo é o Aventureiro da [05 aprovada](../humano-rig-diagonal-05/README.md). Apenas estudo, sem instalação no jogo.

A folha gerada com prompt.txt e as duas referências modelo.png e referencia.png conserva as quatro fases. A pintura foi ajustada à máscara fixa da 05. A primeira tentativa estendeu a cor na frente do rosto e deslocou a luva no 3:1. Reajustei escalas e margens e registrei a mesma pintura da cabeça do 3:4 nos quatro quadros pela altura do cabelo. A borda recebe a cor vizinha onde a fonte não cobre a máscara. encaixe.json mede a cobertura antes da padronização da cabeça. A geometria, a duração e a camada da espada vêm da 05. registro.json é a referência herdada da 05, somente as coordenadas do punho são usadas no teste.

## Revisão

- Nos quatro quadros a cabeça acompanha a elevação do corpo. Óculos, gola, mangas, capa vinho e botas identificáveis. A capa é mais longa que a da roupa antiga para seguir a 05. As duas luvas aparecem nos dois espelhos.
- 3:1 e 3:3 alternam as pernas estendidas. A espada permanece visível à frente do tronco. O punho cobre parte dos frascos no 3:3. O bolso e os frascos ainda variam de posição e detalhe na pintura.
- 3:2 e 3:4 alternam o apoio com o joelho recolhido. A passagem de 3:4 para 3:1 conserva a trajetória da 05. Nenhuma pose refeita.
- gerar.cjs, testar.cjs e visor.cjs em Node com sharp e @napi-rs/canvas. 162 hashes, igualdade do alfa sem arma, pontos originais, cobertura da lâmina, 96 composições e 36 ciclos simulados. Inspeção de folhas sem arma e com arma, também espelhadas a 50%. Sem playtest ou navegador. Não extrapolar o resultado para roupas de silhueta diferente.
