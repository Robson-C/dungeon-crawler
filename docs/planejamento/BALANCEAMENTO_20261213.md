# Próxima etapa de balanceamento · 13/12/2026

**15/12/2026 · Revisão do plano.** O [plano de especializações](ESPECIALIZACOES.md) prevalece sobre a proposta histórica da seção 2. [Maestria](../referencia/05-habilidades.md#maestria-de-poder) ativa na Principal local. Liderança em Poder substituiu o limiar fixo nas 15 habilidades. [Resultados pareados](../balanceamento/maestria-20261215/README.md). As etapas abaixo documentam a situação nas datas dos ensaios.

**15/12/2026 · Vigor aplicado na Principal local.** A [comparação entre Vigor total e pontos de nível](../balanceamento/vigor-20261215/README.md) passa a ser a referência dos próximos ensaios. [Regras atuais](../referencia/02-atributos-e-recursos.md). Poder e Vontade permanecem sem alteração.

**14/12/2026 · Etapa 1 aplicada e testada na Principal local.** [Comparação de regeneração](../balanceamento/regen-20261214/README.md) e [regra ativa](../referencia/02-atributos-e-recursos.md). Sem propagação à Frente 2 ou publicação. Poder segue planejado. Os ensaios da seção 3 são históricos. Nos próximos comparativos, mudar uma variável por vez e usar o estado em combate como referência.

## 1. Estado oculto de combate · concluído localmente

Guardar no herói um prazo no relógio da simulação. Causar ou sofrer dano positivo em uma interação com inimigo inicia ou renova a janela de 3.000 ms. Cada pulso de dano contínuo válido também renova. Após 3 s sem nenhuma dessas interações, termina a janela. Preservar o tempo restante durante pausas. Começar nova partida sem o estado. O estado deve poder servir a outros sistemas e não ocupa lugar na interface.

Aplicar ×0,5 à regeneração natural final de Vida do herói durante a janela, depois da curva, do limite e do bônus racial. Manter o pulso de 500 ms e as frações internas. Fora de combate, taxa integral. Com 100 de Vigor ou mais, o teto usual passa de 5% para 2,5% da Vida máxima por segundo e o do Vampiro de 7,5% para 3,75%. Preservar Energia, cura ativa e recuperação dos monstros. O Fantasma usa Energia como recurso vital e fica fora deste redutor. Verificar Monge e dívida de dano, sobrevida do Boneco de Neve e danos de aliados controlados. Distinguir interação hostil de autoveneno de Raiva. Tratar acertos absorvidos, atribuição de dano indireto e transição de andar explicitamente na proposta de implementação.

Pontos de entrada em `game.js` (aplicação de dano, ataque inimigo, regeneração, relógio e reinício), `character-rules.js` (recursos, raças, passivas) e `abilities.js` (danos diretos, atrasados e áreas). Não reduzir a recuperação genérica usada por Cura. Cobrir 2.999/3.000 ms, novo dano, pausa de nível, inventário aberto, perda de foco e reinício.

## 2. Poder ofensivo

Referência para o próximo ensaio, a confirmar antes de implementar (20% foi a maior taxa testada): dano próprio de cada habilidade ofensiva com 10 de Poder como referência de 100%. Somar **20% do dano base por ponto acima de 10**, linearmente, usando Poder efetivo inclusive equipamento. Buscar Poder nos itens também é especialização. Não usar a alternativa de +1% por ponto distribuído, seu teto de 75% ou um buff universal fixo.

```text
dano bruto = base da habilidade × (1 + 0,20 × (Poder efetivo − 10))
```

Exemplo do Sopro de Fogo com base 15. Com 10, 20 e 30 de Poder, o dano bruto é 15, 45 e 75. Com a evolução aos 50, a base passa a 18 e o dano a 162. O cálculo substitui a multiplicação antiga pelo Poder, sem aplicá-lo duas vezes. Para começar, derivar cada base de 10 × o fator atual do golpe, salto, corte ou pulso na variante correspondente. Manter a possibilidade de ajustar cada habilidade separadamente. Preservar o limiar de 50, potência do Acumulador, Fúria, títulos, resistências, Armadura e dano mínimo. Continuam fora do bônus ataques básicos, passivas raciais, passivo do Alquimista, cura e efeitos de utilidade. Verificar separadamente o dano direto das habilidades mistas.

**Antes de implementar**, definir comportamento abaixo de 10. A extrapolação literal chega a zero com 5 e fica negativa abaixo disso. Não há piso novo aprovado. Conferir origem com Poder baixo, equipamento colocado e removido, instantâneos de efeitos, DOT, Gelo, descrições das habilidades, catálogo, ranking e traduções nos sete idiomas. A fórmula antiga continua ativa nesta versão.

## 3. Comparações concluídas em memória

Mesmo grupo de 7 origens × 8 sementes, só exploração completa e especialização em Poder. Cada célula conta vitórias em 56 séries de cinco comuns, com um segundo entre alvos. Recursos e recargas seguem de um para o outro. Regeneração de Vida permanentemente pela metade e inimigos atuais em todas as colunas. O estudo não exercitou o temporizador de 3 segundos.

| Andar | Atual e base +10% | +1% investido | Base +15% | Base +20% |
| ---: | ---: | ---: | ---: | ---: |
| 5 | 43 | 46 | 49 | 49 |
| 15 | 26 | 34 | 39 | 45 |
| 30 | 21 | 32 | 32 | 35 |
| 50 | 10 | 18 | 15 | 18 |

A referência de +10% reproduziu todos os 224 resultados atuais. As duas últimas colunas somam 448 séries adicionais. A amostra é de combate direto com mira ideal, sem esquiva e com política comum de escolha de itens. No próximo comparativo, separar Força pura (prioriza Força e dano elemental ao escolher os itens), Poder puro (prioriza Poder) e híbrido (pontos em Força e equipamento de Poder). Repetir sementes, ofertas, andares, grupos e tempo entre alvos. Registrar atributos finais e a contribuição de ataques básicos, elementos e habilidades para distinguir a distribuição de pontos dos efeitos da seleção de itens. Não usar essas porcentagens como chance de completar uma partida.

[Diagnóstico anterior e método](../balanceamento/diagnostico-20261213/README.md) · [Ensaio de referência](../../validation/diagnostico-50.cjs). O JSON do diagnóstico original usa a regra anterior de regeneração. Para reproduzir a tabela acima em VM descartável, selecionar apenas `full`, ciclo `power`, andares 5/15/30/50, mesmas sementes e amostras do modo de séries. Multiplicar a regeneração natural de Vida só do jogador por 0,5. Nos ensaios de base, multiplicar a potência ofensiva original por `(10 + taxa × 10 × (Poder − 10)) / Poder` com taxa 0,10, 0,15 ou 0,20, para Poder positivo observado. No alternativo de +1%, usar `1 + min(0,75, pontosDistribuídos × 0,01)`. O ensaio padrão não foi modificado por essas experiências.

## 4. Ainda em discussão

Reavaliar a resistência dos inimigos por andar depois de isolar o efeito dessas duas mudanças. Armadura adicional a cada 2 ou 3 andares, Vigor mínimo de metade da profundidade e ajuste da composição do andar 40 foram sugestões. Nenhuma está aprovada para implementação. Manter as regras atuais como controle. A evolução de Cura, sons, conteúdo e versão oficial são trabalhos separados.
