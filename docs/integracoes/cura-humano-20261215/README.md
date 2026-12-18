# Integração da Cura e do Humano Aventureiro · 15/12/2026

A pedido de Robson, a Principal integrou as entregas concluídas da Frente 2 em `master` local. Ambas partiram de `061b568`. Os registros de origem descrevem testes anteriores à integração. Nenhuma alteração na Frente 2, sincronização reversa, implementação de Maestria, commit ou publicação.

## Regras

[Contrato da Cura](../../referencia/05-habilidades.md#cura-evoluída) · [Entrega de origem](../../habilidades/cura-evolucao-20261215/README.md) · [Teste integrado](../../../validation/cura-evolucao.cjs).

Em `abilities.js` e `game.js`, o bônus usa o instante do lançamento aceito e o intervalo de cada pulso de regeneração. Mantidas as regras de Vitalidade, combate, Vontade, Sobrecarga, origens e equipamentos da Principal. A correção de espera assíncrona em `regeneracao.cjs` já estava presente. Catálogo, dicas da partida e ranking refletem a evolução nos sete idiomas. As 15 habilidades têm evolução ativa. A troca do requisito de 50 de Poder pela liderança continua no [plano de Maestria](../../planejamento/ESPECIALIZACOES.md).

No teste de renovação, uma Cura aos 250 ms expira aos 5.250 ms. Outra aos 5.350 ms deixa 100 ms sem bônus dentro do pulso de 5.000 a 5.500 ms. A versão recebida descartava os 250 ms iniciais desse pulso. A integração conserva a parte da janela anterior que ainda pertence ao pulso. Com recuperação base de 15, o teste passou de 17,25 para os 21 esperados.

## Arte

[Registro](../../arte/revisao-sprites/REGISTRO.md) · [Comparação inferior](../../arte/revisao-sprites/ataque-diagonal-inferior-02/comparar.html) · [Comparação superior](../../arte/revisao-sprites/ataque-diagonal-superior-01/comparar.html) · [Visor da Principal](../../../visor-sprites.html).

Os quatro golpes retos já estavam na base. As diagonais inferiores 02 e superiores 01 completam as oito direções aprovadas pelo jogador na Frente 2. Integrados atlas original e redução a 50%, registros de mão e poses, manifestos, fontes, preparadores, comparadores, testes e histórico da revisão. Inferiores 01 permanece apenas como histórico. As corridas e o tempo de ataque foram preservados.

Contra o backup anterior da Principal, as diferenças de pixels visíveis em ambas as resoluções ficam nas nove células 3:0, 3:5–8 e 4:5–8. Nenhuma mudança no renderizador fora dos registros de punho ou nos outros 199 registros de fontes do manifesto. A [suíte das superiores](../../../validation/ataque-diagonal-superior.cjs) cobre a versão final. A suíte das inferiores isoladas espera o estágio anterior à aplicação das superiores.

## Validação na Principal

- Passaram 12 suítes Node. Cura evoluída teve 28 cenários, incluindo o limiar com equipamento, reativação por Sobrecarga, intervalos parciais, redução em combate, Vitalidade, Vampiro, Curandeiro, Monge, Fantasma, capa de neve, troca de andar e reinício. Habilidades em sete idiomas teve 210 cartões e o ranking teve 84.
- Passaram também vitalidade, sobrecarga, regeneracao, regen-combate, origens-dez em modo de regras, inteiros-golpe-duplo, impeto e balanceamento-curvas.
- Ataque diagonal superior exercitou 40 transições de corrida e 8 de repouso no visor, além de 500 composições com 25 armas nas quatro diagonais. Conferidor da skill em 53 poses, 80 estados, oito direções e três velocidades. Permanecem cinco alertas anteriores de corrida. As pranchas comparativas dos dois pares foram inspecionadas.
- A revisão técnica incluiu sintaxe de 26 scripts e conferência de arquivos contra a Frente 2. A fonte parcial foi comparada à base individual. Entre os 120 arquivos de origem, 113 ficaram idênticos, dois scripts do jogo e dois testes foram conciliados e três registros de arte receberam a situação local.
- DOM e Canvas simulados. Sem navegador ou partida manual. O teste de Cura exerceu a ficha do catálogo nos sete idiomas. A suíte histórica completa de capturas do catálogo não foi executada.

Backup e evidências no Git privado da Principal, em `codex-backups/INT-CURA-HUMANO-20261215` e `codex-evidence/INT-CURA-HUMANO-20261215`. Para reverter, usar os manifestos antes, origem e resultado, preservar mudanças posteriores e retirar apenas as adições desta integração.
