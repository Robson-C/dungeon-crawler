# Chaos Crawl — plano das próximas etapas

Registrado em 29/11/2026 a pedido do usuário. Este documento é um plano de trabalho; os itens abaixo ainda não foram implementados por este registro. A ordem acompanha a lista solicitada, sem iniciar automaticamente nenhuma etapa.

## 1. Melhorar o dano mágico

- [ ] Revisar como o dano mágico funciona e como progride durante a partida.
- [ ] Definir a fórmula e o equilíbrio com os atributos, habilidades e resistências antes de implementar.

## 2. Corrigir a caminhada e a direção do personagem

- [ ] Investigar o caso em que um clique em uma direção quase reta, aproximadamente entre 90° e 105°, faz o herói caminhar para o lado em diagonal.
- [ ] Conferir a direção do clique, a trajetória real e a orientação da animação para identificar e corrigir a divergência.

## 3. Reduzir o crescimento da Vida dos inimigos por andar

Observação da partida: mesmo eliminando todos os inimigos, investindo em dano e conseguindo equipamentos considerados muito bons, o combate voltou a ficar demorado perto do andar 15, sobretudo pela quantidade de Vida dos inimigos.

- [ ] Fazer o Vigor dos inimigos aumentar em **+1 somente nos andares pares**, como 2, 4, 6 e seguintes.
- [ ] Reduzir aproximadamente pela metade o crescimento de Vida vindo dos andares, preservando a Vida base de cada família. A proposta não é cortar a Vida base pela metade.
- [ ] Reavaliar a duração dos combates, inclusive perto dos andares 15 e 30, com progressão e equipamentos plausíveis.

Alterações adicionais de Armadura, dano ou dos outros atributos não estão definidas por este item.

## 4. Coletar itens ao passar por cima

- [ ] Permitir recolher um item ao passar sobre ele, sem precisar clicar no item.
- [ ] Definir o alcance da coleta e o comportamento quando a mochila estiver cheia, preservando os itens que não puderem ser recolhidos.

## 5. Permitir resistências elementais negativas

- [ ] Permitir fraqueza a um elemento por meio de resistência negativa.
- [ ] Uma resistência de **−10** deve fazer o alvo receber **110% do dano** daquele elemento, antes de outros modificadores que vierem a ser definidos.
- [ ] Rever os limites e a apresentação das resistências sem confundir resistência negativa com Armadura física.

## 6. Novas raças, classes e seus bônus

| Opção | Categoria | Característica solicitada |
| --- | --- | --- |
| Demônio | Raça | Resistência a fogo, fraqueza a gelo e habilidade fixa Pele de Ferro. |
| Vampiro | Raça | Bônus de **50% sobre a regeneração total calculada**, podendo ultrapassar o limite comum: **5%/s passa a 7,5%/s**. |
| Curandeiro | Classe | Habilidade de cura. |
| Berserker | Classe | Golpe Duplo como habilidade fixa. |
| Fantasma | Enquadramento a confirmar | Isca Ilusória como habilidade fixa. |

- [ ] Balancear também os bônus e as penalidades de atributos dessas opções, conforme a orientação do usuário.
- [ ] Definir os valores das resistências e fraquezas do Demônio.
- [ ] Para o Vampiro, aplicar o bônus racial sobre a regeneração final, permitindo a exceção ao teto comum. Confirmar, ao detalhar a raça, se o bônus também afeta a Energia ou somente a Vida.
- [ ] Confirmar o enquadramento do Fantasma na criação antes de implementá-lo.

## 7. Novas habilidades e efeitos contínuos

| Habilidade | Efeito solicitado |
| --- | --- |
| Cura | Recuperação de Vida; habilidade do Curandeiro. |
| Incendiar | Deixa o alvo em chamas e causa dano ao longo do tempo, como o veneno. |
| Corrosão | Dura alguns segundos e reduz a regeneração em **50%**, além de reduzir a Força em **10%**. |

- [ ] Definir potência, duração exata, custo, recarga, aplicação e eventual acumulação de cada efeito.
- [ ] Manter a unidade de PC de 0,5s em consideração ao definir os pulsos dos efeitos contínuos, sem confundir dano por pulso com dano por segundo.

## 8. Expandir as famílias de inimigos até o andar 30

- [ ] Criar ao menos **dois novos inimigos ou variantes por família**.
- [ ] Distribuir o conjunto pelos andares para completar, por enquanto, o conteúdo até o **andar 30**.
- [ ] Definir atributos, habilidades e faixas de aparição de cada variante, mantendo o sistema de atributos compartilhado com o herói como referência para o balanceamento.

## 9. Chefe opcional perto da escada

- [ ] Criar um inimigo com bônus de chefe de andar: **Vida em dobro** e **bônus de 50% no ataque**.
- [ ] Posicioná-lo a até **6 unidades da escada**, em local acessível. Confirmar essa distância na escala do mapa antes da implementação.
- [ ] Preservar a possibilidade de descer imediatamente: **não será obrigatório derrotar o chefe para avançar**.
- [ ] Definir a família usada, o comportamento de aparição e eventuais recompensas. Valores não especificados continuam pendentes.

## 10. Baús aleatórios

- [ ] Adicionar baús com posição de aparecimento aleatória.
- [ ] Definir quantidade, chance por andar, conteúdo e interação, mantendo os pontos de aparecimento acessíveis.

## 11. Balancear XP por nível relativo

- [ ] Substituir a recompensa fixa atual por uma progressão que considere o nível do inimigo em relação ao nível do herói.
- [ ] Quando os níveis forem iguais, uma morte deve conceder aproximadamente **7% a 13% do XP necessário para subir de nível**, buscando uma média de **dez inimigos para um nível**.
- [ ] Inimigos acima do nível do herói concedem bônus; inimigos abaixo concedem menos XP. O efeito deve aumentar com a diferença de níveis.
- [ ] Evitar tanto a disparada de níveis no começo quanto a demora excessiva para evoluir mais adiante.
- [ ] Percentuais são a preferência inicial. Também é aceitável usar números absolutos equivalentes, desde que preservem o padrão solicitado.
- [ ] Definir como a faixa de 7%–13% varia, a curva de bônus/penalidade e seus limites antes da implementação.

## 12. Avaliar a transformação em aplicativo

- [ ] **Após as etapas anteriores**, avaliar a possibilidade de transformar o jogo em aplicativo.
- [ ] Definir as plataformas desejadas e verificar controles, persistência de dados, funcionamento offline, empacotamento e distribuição conforme o destino escolhido.

Nenhuma plataforma ou tecnologia de aplicativo foi escolhida por este plano.
