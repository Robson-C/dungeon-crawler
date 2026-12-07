# Chefe opcional do andar

Escopo confirmado pelo usuário em 30/11/2026 e implementado localmente na Frente 2. Não implica integração ou publicação.

- Cada andar recebe **um chefe extra**, além dos 8–15 inimigos comuns: total de 9–16.
- A família é a mais numerosa entre os inimigos comuns daquele andar. Empates são sorteados por uma sequência própria derivada da seed e do andar.
- Na geração, o centro do chefe fica a **2–6 células do centro da escada**, por distância em linha reta. Cada célula mede 16 unidades internas: faixa de 32–96.
- O chefe usa os atributos da família no nível do andar, com **Vida atual/máxima em dobro** e **tamanho visual 50% maior**. Vigor, Energia, Força, Armadura, resistências, velocidade, alcance e cadência continuam normais. O pedido atual substitui a antiga ideia de +50% no ataque.
- A escala acompanha sprites, animações, sombra e barra de Vida. A colisão passa de raio0,375para0,5625unidade do mapa (6→9coordenadas internas); a área de clique e a posição dos números de dano acompanham o tamanho.
- A regeneração mantém a fórmula compartilhada. Como a Vida máxima dobra, a recuperação absoluta de Vida também dobra; o coeficiente percentual não muda.
- Não aparece dentro de paredes, baús, outros inimigos ou da área da escada. A geração verifica uma rota do início até a escada com o corpo do chefe vivo como obstáculo, incluindo os segmentos entre células. Inimigos comuns podem exigir combate ao longo do caminho.
- A distância é a posição **inicial**, não uma coleira. O chefe herda percepção, patrulha e perseguição da família, podendo se afastar depois.
- Não há bloqueio de avanço: entrar na escada troca de andar com o chefe vivo. Ele não reaparece dentro do mesmo andar; sair descarta o andar, como antes.

## Recompensas

Matar o chefe garante **1, 2 ou 3 itens**, com chances iguais. Cada item usa os sorteios normais do andar: categoria, nível, raridade, atributos, aparência e possível habilidade. Não há tentativa de 50% antes desses itens; essa tentativa permanece exclusiva dos inimigos comuns.

O chefe conta como uma derrota e concede o XP relativo normal de um inimigo daquele nível, além da pontuação normal por abate. Não há multiplicador extra de XP ou pontuação. A proteção `dropRolled` impede repetir qualquer recompensa, inclusive em mortes causadas por habilidades. Os itens usam a animação de queda e a coleta pela célula; mochila cheia mantém as mesmas instâncias no chão.

## Implementação e seed

`floor-boss.js` concentra regras, escolha da família, posicionamento e quantidade de itens. É carregado antes de `game.js`, que chama a geração após posicionar os baús e aplica escala/recompensas nos fluxos existentes. O harness carrega a mesma sequência de scripts.

A geração do chefe tem RNG independente e não consome o fluxo de geração dos inimigos comuns/baús nem o de XP/drops. Se um layout não comportar posição segura, a geração tenta o próximo layout da mesma sequência determinística. Na amostra validada de 840 mapas, o primeiro layout foi preservado integralmente, acrescentando somente o chefe.

`validation/chefe-andar.cjs` cobre geração, família/empates, atributos, repetibilidade, navegação real com chefe vivo, colisão, seleção, dano normal, escala do renderer, recompensas únicas, mochila cheia e coleta. A prancha `familias-normal-chefe.png` fica em `git rev-parse --git-path codex-evidence/chefe-andar-20261130`; é uma composição com o renderer real em Canvas, não captura do navegador.
