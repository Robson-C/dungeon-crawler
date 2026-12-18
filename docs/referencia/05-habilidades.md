## Maestria de Poder

**Principal local em 15/12/2026.** Poder precisa superar Força, Vigor e Vontade, comparando apenas raça, classe, título e pontos distribuídos. A vantagem de um ponto já vale desde a criação. Empate no topo desativa todas as especializações. Itens e efeitos temporários não escolhem a liderança.

- A potência das habilidades usa o Poder efetivo com equipamentos. Para um valor não negativo P, `skillPower = P + max(0, P − 10)`. Até 10 cada ponto vale 1. Depois cada ponto vale 2, ou 20% da base em 10. A curva vale para todas as especializações. Exemplo com Poder 20, potência 30 e Sopro de Fogo de 45 ou 54 com Maestria, antes de defesa e outros modificadores.
- Aplicar o coeficiente da habilidade e os modificadores existentes uma vez, preservando frações. Cura direta, Pele de Ferro e Força extra de Raiva usam a curva. Ataques básicos, passivas, dano do autoveneno, duração dos demais efeitos e recargas conservam suas regras.
- Isca e Controle Mental usam Poder efetivo diretamente para contar marcos. Aos 40 e novamente aos 70, cada marco acrescenta um golpe de resistência à cópia e um segundo de controle. Maestria acrescenta dois golpes ou dois segundos, independentemente desses marcos. Limites de seis golpes e oito segundos.
- As 15 versões melhoradas dependem de Maestria ao confirmar o lançamento. A mira e a dica acompanham a versão disponível. Trocas posteriores preservam a versão de efeitos já lançados, inclusive cortes pendentes. Dano por impacto ou pulso continua sendo recalculado nas habilidades que já faziam isso.
- O Ranking grava `mastery` junto dos atributos finais. Registros sem esse campo conservam a leitura antiga de potência linear, evolução com 50 de Poder e controles sem marcos. Sem migração de dados. O Catálogo apresenta coeficientes sobre a potência e os bônus de Maestria. Como jogar explica a liderança e a curva nos sete idiomas.

[Teste das 15 habilidades](../../validation/maestria.cjs) · [Simulações](../balanceamento/maestria-20261215/README.md). As evidências de dezembro anteriores a esta alteração mantêm os requisitos históricos.

## Controles integrados em 13/12/2026

Clique esquerdo usa a habilidade ou abre a escolha no espaço vazio. Botão direito abre a troca nos espaços editáveis. Habilidades de origem permanecem fixas. A interface traduzida segue esse padrão nos sete idiomas. [Entrega e testes](../publicacoes/20261213/README.md). Os registros anteriores documentam as etapas de cada frente.

## Tradução da apresentação durante a partida — Frente 2 local,12/12/2026

[Fontes de texto e evidências](../habilidades/idiomas-partida-20261212/README.md):15habilidades nossete idiomas existentes, incluindo notas/evoluções/controles/avisos. Modelo numérico e regras intactos; nessa data, a evolução da Cura ainda estava planejada. Reutiliza traduções doRanking sem modificá-las. Sem integração/publicação; conferênciaCSS nativa e revisão linguística pendentes.

## Cura evoluída

**15/12/2026 · integrada na Principal local.** Cura é Potência. Mantém a recuperação imediata e o efeito visual de 600 ms. Com Maestria ao lançar, multiplica a regeneração natural de Vida por 1,5 durante 5 s de simulação. O custo base é 20 e a recarga base é 6 s.

- Um novo uso evoluído renova o prazo sem empilhar bônus. Ao passar para [Sobrecarga](#sobrecarga), o herói pode antecipar uma Cura comum. Uma Cura sem Maestria não renova nem remove o bônus anterior. Uma tentativa recusada também preserva o prazo. Vida livre cheia impede o uso normal.
- O bônus age sobre a [regeneração natural](02-atributos-e-recursos.md#regeneração), depois da curva, do fator racial e da redução em combate. Cada pulso usa apenas o tempo em que o bônus esteve ativo, inclusive quando um pulso atravessa duas aplicações separadas por um intervalo.
- Curandeiro dobra só a cura direta. Vampiro mantém o multiplicador racial. O Monge recupera primeiro a Vida comprometida. A capa de neve não recebe cura. Fantasma pode gastar Energia e executar a animação sem receber cura ou bônus de regeneração.
- Retirar equipamento, perder Poder ou descer de andar preserva o tempo restante. O relógio pausa ao distribuir pontos. Nova partida cria o herói sem esse efeito.

[Teste integrado](../../validation/cura-evolucao.cjs) · [Relatório de integração](../integracoes/cura-humano-20261215/README.md) · [Entrega de origem](../habilidades/cura-evolucao-20261215/README.md).

# Habilidades, categorias e evoluções

> **Escala de distância — Frente2, F2-UNIDADE-MAPA-20261204:**1unidade=1célula do mapa56×56=16coordenadas internas. Alcances/raios/velocidades são apresentados nessa escala, sem mudar a geometria ou o combate. Frações exatas com vírgula decimal; valores técnicos explicitamente identificados continuam internos. Padronização local, pendente de integração na Principal.


> **Nomenclatura atual — Frente2, F2-UNIDADE-PULSO-20261204:** a unidade de efeitos periódicos passa a ser chamada **pulso**. Um pulso dura0,5s (500ms); catálogo/tooltips usam Dano por pulso e durações em pulsos e segundos. Mudança textual local, sem alterar cadência, dano ou versões. Nomes internos pcMs/durationPC e registros históricos ficam preservados; integração na Principal ainda depende de pedido.

> **Entrega local de04/12/2026:** quinze habilidades ativas, incluindo as cinco novas com evolução, aliados e modo de testes. Orbes fora da oferta. Regra das novas na seção abaixo; revisão/testes da versão exata em P-SKILLS5-IMPL-20261204 na revisão operacional. Não publicado; arte das cinco usa ícones provisórios. Este aviso supera estados anteriores desta página.

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Uso e disponibilidade

Habilidades fixas vêm de raça/classe; outras vêm de equipamentos, não de itens na mochila. Há cinco slots, seis para Estudioso. Clique esquerdo no ícone ou tecla numérica ativa. Clique esquerdo no espaço vazio ou direito no editável abre a escolha. Fixas não são substituíveis. Recarga é por ID de habilidade, compartilhada entre slots/fontes; trocar o item não deve limpar o mapa de recargas.

A ativação checa jogo ativo, recarga e Energia livre antes de abrir mira. Lançamento revalida, verifica alvo/local e gasta custo; então grava recarga, chama `api.stop()` e executa o efeito. Esse comando cancela a ordem atual de movimento/ataque, o golpe básico em andamento e o golpe pendente (`clearPlayerOrder`/`clearSwings`). Abrir a mira não equivale a lançar; o cancelamento descrito ocorre no lançamento bem-sucedido, não em toda tentativa. Mira pode ser cancelada por clique inválido, direito ou Esc. O custo do Fantasma preserva ao menos 1 livre.

## Sobrecarga

**Principal local · 15/12/2026.** Quando Vontade lidera sozinha entre os [atributos próprios](02-atributos-e-recursos.md#especialização-do-herói), é possível usar uma habilidade antes de a recarga acabar. Equipamentos podem mudar a Energia e a duração de novas recargas, mas não escolhem a especialização. O contador racial do Robô é independente.

- `castStatus` usa o tempo de jogo e a duração efetiva gravada no último lançamento daquele ID. Custo antes do desconto do Esqueleto = `base × (1 + 1,5 × fração restante)`. A fração vai de 0 a 1. Os 250% são o teto do custo total. Na metade da recarga, um custo de 20 passa a 35. Quando pronta, a habilidade volta a custar 20.
- Cada ID espera pelo menos 250 ms após o lançamento. O Golpe Duplo espera o fim da sequência iniciada, 470 ms com dois cortes e 705 ms com três. A proteção vale mesmo se a animação for interrompida ou a recarga já tiver acabado. Não há espera compartilhada entre habilidades diferentes.
- A ativação e a confirmação da mira consultam liderança, prazo e Energia livre naquele instante. Só o lançamento aceito cobra e reinicia a recarga. Cancelar, errar o alvo ou ficar sem Energia não consome nada. O Fantasma preserva pelo menos 1 de Energia livre. Para o Fantasma Monge, o custo integral fica comprometido antes de decair.
- O tooltip da partida acompanha o custo atual em inteiro para baixo. A cobrança e o aviso de Energia insuficiente usam o valor fracionário. Exemplo com recarga de 5 s e custo 20, após 250 ms aparecem 48 e são necessários 48,5. O cronômetro continua mostrando a espera pelo custo normal, respeitando o fim da sequência. Catálogo e ranking mantêm os valores de referência.
- Empatar ou perder a liderança bloqueia novas antecipações. Recuperá-la volta a permitir o uso com o prazo original. Mudar de slot, trocar a fonte ou descer de andar conserva os prazos. Uma nova partida limpa os registros.

[Teste dirigido](../../validation/sobrecarga.cjs) · [Simulações](../balanceamento/sobrecarga-20261215/README.md).

## Catálogo atual — números base antes dos modificadores

| ID / nome | Mira | Energia | Recarga s | Alcance em unidades do mapa | Efeito atual |
| --- | --- | --- | --- | --- | --- |
| double / Golpe Duplo | direction | 12 | 3 | 1,5625 | Dois cortes à frente, cada um com 100% da potência; três cortes com Maestria. |
| hook / Gancho de Guerra | direction | 15 | 5 | 6,25 | Primeiro alvo recebe 100% da potência como dano físico e é arrastado visivelmente por até 1 s. Com Maestria ao lançar, atordoa por 1 s após o puxão, inclusive se bloqueado. |
| circle / Ataque Circular | instant | 18 | 4 | 1,875 | 150% da potência em raio 1,875 unidades; com Maestria, 180% em raio 2,8125 unidades. |
| iron / Pele de Ferro | instant | 15 | 8 | 0 | Proteção física fixa após Armadura: 25% da potência por4s; com Maestria,40% por6s. Não acumula. |
| fire / Sopro de Fogo | direction | 18 | 4 | 4,0625 | 150% da potência em cone de alcance 4,0625 unidades; com Maestria, 180% e alcance 5,28125 unidades, mesma abertura. |
| poison / Frasco Venenoso | ground | 22 | 6 | null | Poça de 4 s/8 pulsos, 30% da potência por pulso. Com Maestria, 6 s/12 pulsos e residual de 15% por até 2 s, limitado à poça válida do alvo. Poças não somam/aceleram pulsos. |
| ice / Prisão de Gelo | target | 20 | 7 | 6,25 | Normal3s/quebra ao próximo dano; com Maestria cada impacto/pulso retira1s. Estilhaça100% da potência ao terminar/quebrar/reaplicar; venenos também contam. |
| chain / Corrente Elétrica | target | 20 | 5 | 6,875 | 200/150/100/50% da potência por alvo na ordem dos acertos; com Maestria, 250/200/150/100%. Até 4 alvos, saltos de até 3,125 unidades. |
| snowball / Bola de Neve | direction | 20 | 6 | 7,5 | Velocidade 5 unidades/s, raio 0,1875→0,5625 unidades nas primeiras 5 unidades; gelo100→300% da potência ou100→400% da potência com Maestria. Primeiro hostil/parede encerra. |
| aura / Aura de Fogo | instant | 25 | 12 | 0 | 4s/8pulsos de0,5s. Fogo20% da potência em raio 1,375 unidades; com Maestria,25% da potência e raio 1,875 unidades. |
| weakness / Veneno de Fraqueza | target | 20 | 10 | 6,25 | Impacto único100% da potência de veneno; reduz dano causado em25% por4s, ou40% com Maestria. |
| rage / Raiva | instant | 15 | 12 | 0 | 4s: Força extra25% da potência ou50% da potência com Maestria. Autoveneno2%máximo vital por pulso,8pulsos,letal. |
| mind / Controle Mental | target | 30 | 16 | 6,25 | Aliado por 4 s ou 6 s com Maestria. +1 s aos 40 e 70 de Poder. Chefes imunes. Sem fogo amigo nem seleção hostil. |
| decoy / Isca Ilusória | ground | 16 | 7 | null | Cópia do jogador com 50% de transparência por até 6 s. Aguenta 2 golpes ou 4 com Maestria, mais 1 aos 40 e aos 70 de Poder. Clique direito move a isca. Atrai inimigos em até 5,625 unidades, sem causar dano. |
| heal / Cura | instant | 20 | 6 | 0 | Recupera Vida igual à potência até o máximo. Curandeiro dobra a cura direta. Maestria aumenta a regeneração de Vida em 50% por 5 s. |

Uma unidade de distância equivale a uma célula do mapa56×56 (16coordenadas internas). Tabela, raios, alcances e velocidades abaixo usam unidades do mapa, com frações exatas e vírgula decimal. Os números guardados nas regras continuam nas coordenadas internas originais. `null` em local indica ausência de limite de distância, mas ainda exige linha de visão e chão válido. Ataque Circular usa raio 1,875 ou2,8125unidades evoluído; Sopro cone de meia abertura π/6 e alcance 4,0625 ou5,28125unidades evoluído; Golpe Duplo dois/três cones de alcance 1,5625 unidades, com 170 ms de intervalo; Corrente até quatro alvos e salto 3,125 unidades. Gancho projétil velocidade 13,75 unidades/s, puxão até distância 0,875 unidades com validação de colisão. Isca atrai dentro de 5,625 unidades e recebe dois/quatro impactos conforme versão definida ao lançar; pode receber ordem pelo clique direito.

## Evolução ativa do Golpe Duplo — 03/12/2026

São dois cortes ou três com Maestria. A dica indica ×3 e **Um golpe adicional.** em laranja com Maestria. O custo, a recarga, o coeficiente de cada corte e o alcance permanecem iguais.

A quantidade de cortes é fixada no lançamento. Tirar equipamento durante uma sequência não cancela seu terceiro corte; ganhar Poder durante uma sequência normal não acrescenta outro. O dano de cada impacto conserva a consulta dinâmica existente a Poder, Acumulador, Fúria, defesa e título. Este escopo não introduziu amostragem geral de atributos no lançamento.

Impactos em 0/170 ms no normal e 0/170/340 ms no evoluído. A animação normal permanece em 470 ms; a evoluída dura 705 ms (+50%), reutilizando as poses e estendendo a recuperação final. Movimento continua permitido e cliques ofensivos adicionais ficam bloqueados durante toda a sequência. Custo e recarga são únicos e compartilhados por ID. Escada/nova run limpam eventos locais conforme as regras existentes; morte impede impactos restantes. Além do Duplo, Circular, Sopro, Corrente, Frasco, Gelo, Gancho, Pele de Ferro e Isca possuem as evoluções descritas abaixo. As cinco novas também têm evolução na seção própria de04/12; a evolução de Cura foi integrada em 15/12.

## Evolução ativa do Ataque Circular — 03/12/2026

Mantém nome, ícone, descrição principal, custo 18 Energia, recarga base 4 s e duração visual 350 ms. Sem Maestria: raio 1,875 unidades e dano físico de 150% da potência em cada alvo. Com Maestria: raio 2,8125 unidades (+50%) e dano de 180% da potência (+20%). A mesma linha laranja do tooltip passa a exibir **Corte ampliado e mais poderoso.**, e o valor numérico usa o coeficiente evoluído.

A elegibilidade continua sendo distância até o herói menor ou igual ao raio mais o raio do corpo do inimigo, com linha de acerto desobstruída. Mortos ficam fora da busca. Cada alvo recebe o mesmo coeficiente, aplicando sua própria Armadura e os modificadores existentes de Acumulador, Fúria e título. A fórmula futura que multiplica pela quantidade de inimigos não foi implementada nesta etapa.

O dano é imediato. O efeito visual conserva o raio escolhido ao lançar, mesmo após trocar itens; a dica e o próximo lançamento acompanham a potência e a liderança vigentes. O rastro e seu recorte aumentam em 50%, conservando poses, ritmo, mão e tamanho da arma. A animação normal permanece idêntica às cinco amostras anteriores. A mesma recarga compartilhada por ID impede cobranças/acertos extras ao repetir entradas ou mudar de slot.

## Evolução ativa do Sopro de Fogo — 03/12/2026

Mantém nome, ícone, descrição principal, custo 18 Energia, recarga base 4 s, abertura de 60 graus (meia abertura π/6) e duração visual de 350 ms. Sem Maestria: alcance 4,0625 unidades e dano de fogo de 150% da potência por alvo. Com Maestria: alcance 5,28125 unidades (+30%) e dano de 180% da potência (+20%). A linha laranja abaixo da descrição mostra **Chamas mais longas e poderosas.**, e o valor numérico usa o coeficiente evoluído. A recarga de 6 s do snapshot continua planejada.

A mira acompanha a Maestria até a confirmação. O lançamento revalida Energia/recarga e escolhe a versão então vigente; trocar equipamento pode mudar o dano, sem conceder a especialização. Cada alvo vivo deve estar no cone, na distância de alcance mais seu raio corporal e ter linha de acerto desobstruída, como antes. Armadura não reduz o Sopro; resistência a fogo, fraquezas, Acumulador, Fúria e títulos continuam seguindo os cálculos existentes. O dano é imediato, uma vez por alvo.

O efeito guarda o alcance no lançamento; trocar itens depois não altera as chamas em curso. Animação e mira conservam o centro visual do corpo; os testes de colisão/linha continuam nas coordenadas do piso, sem introduzir mudança nessa projeção. A animação usa o mesmo desenho/tempo, ampliado pelo alcance. A mira e cinco fases normais são idênticas às amostras capturadas antes da alteração. Custo/recarga são únicos por ID, inclusive slots repetidos; Energia insuficiente não abre a mira e é revalidada ao confirmar. Fantasma/Monge conserva pelo menos 1 Energia livre e compromete o custo conforme sua regra.

## Corrente Elétrica — dano por salto e evolução ativa, 03/12/2026

O normal agora causa 200%, 150%, 100% e 50% da potência nos quatro alvos, em ordem de acerto, substituindo os 120% iguais anteriores. Com Maestria, a sequência passa a 250%, 200%, 150% e 100%. A redução é de 50 pontos percentuais por salto, não metade do dano. A versão é escolhida ao lançar. O dano é imediato e cada alvo consulta seus próprios modificadores/defesa no processamento, sem novos acertos durante a animação.

Mantidos nome, ícone, descrição principal do tooltip, custo 20 Energia, recarga base 5 s, alcance inicial de 6,875 unidades e saltos de até 3,125 unidades entre centros, linha desobstruída e animação de descargas de 400 ms. O primeiro alvo é o clicado; cada próximo é o vivo elegível mais próximo do anterior, sem repetir. Empate conserva a ordem anterior da lista. Até quatro alvos no total; saltos podem alcançar inimigos fora das 6,875 unidades iniciais. Matar um alvo não interrompe a corrente se houver próximo válido a partir da sua posição. Armadura é ignorada; cada alvo aplica sua resistência elétrica uma vez, incluindo fraquezas/teto/mínimo, além dos modificadores de Acumulador, Fúria e títulos existentes.

Tooltip mostra os quatro danos inteiros para baixo, em ordem, sob **Dano por salto**. Com Maestria, acrescenta **Descargas mais poderosas.** em laranja. Os números ficam abaixo do rótulo e podem quebrar linha para caber no painel; isso é exclusivo da Corrente. Ao confirmar a mira, a potência considera os itens atuais e a versão depende da liderança própria. Trocar depois não gera dano adicional nem altera as posições das descargas já lançadas. Energia e recarga são revalidadas; slots repetidos compartilham um custo/relógio por ID. Fantasma/Monge preserva pelo menos 1 livre e compromete o custo conforme sua regra. Custo 25/recarga 8 s da tabela futura não foram implementados.

## Frasco Venenoso — evolução e poças sem acumulação, 03/12/2026

Mantidos nome, ícone, mira de local visível/chão válido sem limite de distância, voo de 350 ms, raio 1,75 unidades, arte/animação, custo 22 Energia e recarga base 6 s. Normal: poça por 8 pulsos (4 s), com 30% da potência por pulso de 0,5 s; primeiro pulso 500 ms depois de cair, último no término. Com Maestria: 12 pulsos (6 s), mesmo dano por pulso. Versão/duração ficam definidas no lançamento, inclusive durante o voo; mudar Poder depois não estende/reduz a poça nem concede residual a um frasco normal. Poder, Acumulador, Fúria, resistência de cada alvo e título continuam consultados em cada pulso, sem guardar a potência anterior.

Ao sair de uma poça evoluída com a qual teve contato válido, o inimigo conserva veneno de 15% da potência por pulso por até 2 s, limitado ao término das poças evoluídas que ele realmente tocou com linha desobstruída. Entre essas fontes válidas prevalece o término mais distante; outra poça lançada longe não prolonga seu efeito. Uma poça normal não concede nem estende residual. O prazo é individual por inimigo. Dentro de qualquer poça válida prevalece o dano cheio; fora, apenas o residual ainda vigente. Reentrar restaura o cheio sem somar os dois estados, e uma nova saída de área evoluída abre seu prazo de até 2 s conforme a nova exposição.

Um relógio por inimigo conserva intervalos de 500 ms: sobrepor poças, mesmo defasadas, sair/reentrar ou mudar de fonte não cria pulso extra nem acumula dano. Primeiro contato usa o próximo pulso pendente da poça, sem recuperar pulsos anteriores a uma entrada já observada. Tanto normal quanto evoluída usam o mesmo fator de dano cheio dinâmico; por isso não há escolha entre potências antigas de lançamentos diferentes. Misturar versões muda apenas a duração/elegibilidade do residual, preservando a cadência. Distância da poça não acrescenta raio do corpo do inimigo, como no comportamento anterior; exige centro dentro do raio e linha de acerto. Residual já aplicado continua mesmo afastado/atrás de parede, enquanto o prazo válido não termina.

Pulsos passam por hurt e respeitam resistência a veneno/teto/mínimo. Com a regra de Gelo de 04/12, cada pulso positivo, inclusive residual, quebra a prisão normal ou retira 1 s da densa; o veneno passivo também segue essa regra. O veneno passivo de três níveis do Alquimista mantém fonte, dano, prazo e contador próprios; ambos podem causar dano no mesmo instante. Um pulso do Frasco termina para todos os expostos antes da pausa de nível; pulsos seguintes esperam, sem repetir o já resolvido. Descer andar/nova run limpa poças, frascos e toda memória de exposição/cadência/residual; morte do herói impede avanço, e do alvo só recompensa uma vez.

Tooltip adapta a duração para 8 pulsos (4 s) ou 12 pulsos (6 s), mantém o dano por pulso cheio e mostra **Poça duradoura e veneno persistente.** em laranja com Maestria. Nome/ícone e demais habilidades preservados. Custo 25/recarga 12 s da tabela futura não foram migrados. A ambiguidade de potência entre poças foi resolvida nesta aprovação mantendo valores dinâmicos por pulso; as bordas do Gelo foram fechadas na tarefa de 04/12 abaixo; o Gancho foi fechado na seção de 04/12 abaixo e Cura continua própria.

## Prisão de Gelo — evolução ativa e interação unificada, 04/12/2026

Normal congela por até 3 s e quebra no próximo impacto positivo. Com Maestria, congela por 3 s e cada impacto/pulso positivo causa seu dano normalmente e remove 1 s do prazo da prisão. O tempo decorrido também conta: dois golpes em um segundo podem concluir a prisão antes de um terceiro. Cada básico multicomponente conta uma vez; cada corte de Golpe Duplo, pulso cheio/residual do Frasco e pulso do veneno passivo do Alquimista conta separadamente uma vez. Pulso com dano zero não encurta/quebra. A divergência P11 foi resolvida por aprovação explícita, não preservada como exceção.

Terminar naturalmente, quebrar por impacto ou reaplicar provoca um estilhaçamento de 100% da potência, com a resistência de gelo do alvo e os modificadores existentes. A prisão é removida antes do estilhaçamento para não haver recursão. O término natural agora causa dano, substituindo a antiga expiração silenciosa. Reaplicar sempre estilhaça a anterior e, se o alvo sobreviver, cria uma nova prisão completa de 3 s, com a versão então selecionada. Matar no estilhaçamento não cria outra prisão nem acrescenta dano/números zerados do impacto posterior; XP/loot são entregues uma vez.

Versão densa/normal e potência × multiplicador do Acumulador do estilhaçamento são guardados ao lançar, como a amostragem anterior do Gelo. Mudar Poder ou equipamentos depois não altera a prisão existente. Fúria, resistência e título são consultados ao estilhaçar; Acumulador integra a potência guardada, sem ampliar duração ou resistência aos golpes. Nos impactos o estilhaçamento, quando devido, antecede o dano que o provocou, conservando a ordem anterior; o dano posterior só continua se houver alvo vivo. Expirações de vários alvos param entre alvos se houver pausa de nível; retomar não repete uma já resolvida.

Mantidos nome, ícone, alcance 6,25 unidades, custo20Energia, recarga base7s e desenho dos cristais. Tooltip mostra **Gelo denso: golpes reduzem sua duração.** em laranja com Maestria, descrição sem prometer quebra imediata na versão densa e nota de término/reaplicação. Número continua o dano do estilhaçamento inteiro para baixo. O custo é único por ID e revalidado ao confirmar; Fantasma/Monge conserva1Energia livre. A recarga8s do snapshot continua planejada. Sem novos sprites ou mudanças nas outras evoluções.

## Gancho de Guerra — arraste visível e evolução ativa, 04/12/2026

Mantidos nome, ícone, custo 15 Energia, recarga base 5 s, mira direcional, alcance de projétil 6,25 unidades e velocidade 13,75 unidades/s. O primeiro alvo vivo tocado pelo projétil recebe 100% da potência como dano físico, sujeito à Armadura, Fúria e títulos existentes. A habilidade é Utilidade: Acumulador reduz recarga, sem multiplicar dano, duração do puxão ou do atordoamento. Poder e modificadores de dano são consultados no impacto; a versão normal/evoluída fica definida no lançamento. Trocar itens durante o voo pode alterar o dano, mas não conceder ou remover o atordoamento daquele Gancho.

Se sobreviver, o inimigo passa ao arraste visível com a corrente metálica presa a ele. Copia-se a posição do herói no impacto como destino; movimento posterior do herói não muda esse destino. A chegada pretendida é a 0,875 unidade desse ponto, com colisões prevalecendo para corpos maiores, paredes, outros inimigos, baús e o próprio herói. Duração em ms, nesta fórmula técnica usando coordenadas internas: `min(1000, max(0, distânciaNoImpacto−14) / (100−14) × 1000)`, proporcional ao trajeto e no máximo 1 s. Deslocamento é percorrido em passos de até0,1875unidade (3coordenadas internas) para não atravessar obstáculos em quadros longos. Interromper por colisão conclui o puxão no último ponto válido. Distância já próxima de 14 pode concluir imediatamente, sem empurrar o alvo para longe.

Durante o arraste, o inimigo não anda por IA nem ataca; o início cancela sua preparação de ataque e o deixa em estado idle. Ele continua recebendo dano e pode morrer, caso em que o controle/corrente são descartados sem atordoar cadáveres ou gerar nova recompensa. Reatingir um alvo em arraste substitui seu trajeto, sem movimentos concorrentes. O Gancho não causa dano repetido durante a volta. Os desenhos anteriores do projétil/elos são reaproveitados; o cabo visual parte do corpo atual do herói, sem mudar o destino de colisão registrado no impacto.

Com Maestria ao lançar, o alvo sobrevivente fica atordoado por 1 s **depois** da conclusão observada do arraste, tanto na chegada quanto em bloqueio. Sem movimento/ataque durante esse segundo; depois a IA normal volta a decidir, sem disparar o ataque antigo interrompido. Um prazo de stun já vigente é preservado se for mais longo; novas aplicações não somam durações. Inventário/perda de foco não congelam o efeito; a pausa de seleção de atributos congela o relógio. Descer andar/nova run limpa projéteis, puxões e stuns. Morte do herói impede avanço da simulação.

Tooltip acrescenta **Atordoa por 1s após puxar.** em laranja com Maestria; dano, nome e ícone continuam iguais. Revalidação de Energia/recarga e compartilhamento por ID preservados, incluindo Fantasma/Monge e limite de 1 Energia livre. A recarga 6 s do snapshot continua planejada. As bordas de destino, duração proporcional, bloqueio de ações e stun por obstáculo foram aprovadas expressamente nesta etapa.

## Pele de Ferro — proteção física e evolução ativa, 04/12/2026

Ativa na Principal local. A habilidade substituiu seu antigo bônus de Armadura por uma proteção fixa contra cada componente físico recebido. Ordem: físico bruto → Armadura (com o mínimo ofensivo comum) → Pele → sobrevida → Vida/Energia ou compromisso do Monge.

`físico recebido = max(0, físico após Armadura − potência × coeficiente da Pele)`

Normal: coeficiente0,25 por4s. Com Maestria no lançamento: coeficiente0,40 por6s. Redução, versão e prazo ficam guardados ao lançar; trocar equipamentos/Poder depois não altera o efeito existente. Reaplicar substitui valor/prazo, sem somar. A Armadura do painel não muda na ativação, troca de equipamento, expiração ou reset. A redução guarda frações internas; a interface mostra inteiro para baixo.

A proteção pode zerar o físico; não reaplicar mínimo1 depois dela. Não reduz fogo/gelo/veneno/raio, custo de Energia, dano já comprometido ou outros consumos de recurso. Sobrevida só recebe o restante; o Monge compromete somente esse restante, inclusive na Energia do Fantasma. Um golpe totalmente bloqueado não perde recurso/sobrevida nem gera novo compromisso. A rota elemental/genericamente recebida continua independente: a chamada de Pele pertence exclusivamente ao componente físico. Ataques inimigos atuais chegam por essa rota física; isso não implementa ataques elementais novos para eles.

Pele é Utilidade: repetições do Acumulador reduzem recarga, sem aumentar proteção/duração. Fúria e títulos ofensivos não ampliam a proteção. Perder a fonte equipada ou descer andar preserva o efeito até seu prazo; reset/nova run o limpa sem subtrair Armadura. Tempo continua com inventário aberto/segundo plano; somente a escolha de atributos ao subir nível pausa a simulação. Não há proteção após o prazo, mesmo antes do próximo tick de limpeza.

Mantidos nome, ícone, custo15Energia, recarga base8s e cinza metálico suave no personagem, sem círculo/sprites novos. Tooltip mostra redução física/duração atuais e, com Maestria, **Proteção mais forte e duradoura.** na linha laranja compartilhada. Custo25/recarga12s do snapshot permanecem planejados. Cobertura local: [pele-ferro-evolucao.cjs](../../validation/pele-ferro-evolucao.cjs); execução e limitações na revisão operacional, sem publicação nesta etapa.

## Isca Ilusória — evolução ativa, 04/12/2026

A Isca suporta 2 golpes ou 4 com Maestria. Cada marco de Poder efetivo (40 e 70) acrescenta mais um. A cópia guarda o total ao confirmar o local e expira em até 6 s. Trocar itens ou liderança não modifica uma cópia ativa.

Cada golpe inimigo que realmente conecte conta uma vez, independentemente do dano do inimigo. Golpes que erram não contam; vários ataques no mesmo passo consomem impactos individualmente até a Isca desaparecer. A Isca não causa dano, não coleta/recompensa itens nem abre baús. Reaplicar cria uma única Isca nova com impactos/posição/aparência/prazo novos, substituindo a anterior; não acumula cópias ou impactos. Recarga porID impede gastos simultâneos indevidos.

Mantidos atração em 5,625 unidades com visão direta, colocação em chão visível/adequado ao corpo sem limite de distância, velocidade/tamanho e caminho de ilusão que contorna paredes/baús e pode atravessar criaturas. Botão direito continua movendo a Isca sem interromper a ordem do herói; cancelar mira/seletor tem prioridade. Raça/classe/arma são copiadas ao criar, com animação própria e50%de opacidade; a evolução não muda arte, cor ou silhueta. Escada/reset/morte removem a Isca; perder fonte equipada não remove a já lançada. Inventário/segundo plano mantêm o prazo, somente a distribuição de atributos pausa a simulação.

Utilidade: repetições do Acumulador modificam apenas recarga, nunca número de impactos ou duração. Energia e recarga são revalidadas na confirmação; Fantasma mantém1Energia livre e Monge/Fantasma compromete o custo conforme a regra comum, sem alterar a Isca. Nome/ícone/custo16Energia/recarga base7s preservados; custo20/recarga12s do snapshot continuam planejados.

A dica mostra o número real de golpes da próxima cópia. O texto laranja aparece apenas com Maestria, inclusive quando o total de quatro golpes também seria alcançável sem Maestria.

## Cinco novas habilidades — implementação local, 04/12/2026

As versões normais/evoluídas estão ativas na Principal, sobre as nove evoluções anteriores. Cura recebeu a evolução em 15/12. Orbes foram retiradas de abilityCatalog: não aparecem na seleção, catálogo ou sorteio de habilidades de equipamentos. Seus arquivos e trechos legados não foram apagados; a presença de assets/rotinas antigas não significa oferta ativa.

potência × multiplicador do Acumulador, versão e parâmetros da habilidade são guardados ao lançar. Fúria, resistência do alvo e título são consultados no impacto/pulso. Essa regra das cinco novas não reescreve a amostragem das habilidades antigas. Categorias: Bola/Aura/Raiva são Potência; Fraqueza/Controle são Utilidade. Os números aprovados e exemplos históricos estão no [plano das cinco](../planejamento/NOVAS_HABILIDADES_20261204.md).

- **Bola de Neve:** cresce linearmente pela distância percorrida até 5 unidades, conserva o máximo até alcance 7,5 unidades, desloca 5 unidades/s. Corpo varrido testa tamanho atual contra piso/baús e primeiro hostil. Ignora aliado e não atravessa paredes. Não congela. Corpo e trilha visual são efeitos Canvas, não sprites finais novos.
- **Aura:** acompanha o corpo, testa raio+corpo do alvo e parede, causa um pulso em0,5/1/1,5/2/2,5/3/3,5/4s. Reaplicar enquanto ativa renova prazo/substitui potência/raio, preservando o próximo pulso, sem soma/aceleração. Sair da área interrompe o dano dessa aura; não há residual.
- **Fraqueza:** dano100% da potência de veneno somente ao aplicar; resistência altera o impacto, não duração/redução. Reduz o dano causado antes das defesas, via outgoingDamageMultiplier; não subtrai atributos do inimigo. Reaplicar causa outro impacto e substitui redução/prazo. Chefes aceitam Fraqueza. Enquanto aliado, a redução é suspensa, com relógio correndo.
- **Raiva:** soma Força temporária, sem multiplicar a Força já existente; evolução altera apenas o bônus. O máximo vital de referência também é capturado no lançamento: Vida máxima ou Energia máxima do Fantasma. Autoveneno percentual considera resistência efetiva, preserva frações sem mínimo1 e não recebe Fúria/títulos/Acumulador ofensivos. Sobrevida e Monge recebem o dano pelas regras comuns. Custo de Energia ainda preserva1livre no Fantasma, mas autoveneno pode matar. Reaplicar substitui o bônus sem somar, conserva o próximo pulso; expirar/reset/morrer remove só a contribuição temporária. Trocar equipamentos não apaga nem duplica o bônus.
- **Controle:** preserva Vida/posição/atributos do ator, cancela prisão/puxão/stun de Gancho sem estilhaçar. Um aliado por vez: dominar outro libera o anterior; o aliado atual não pode ser selecionado para renovar. Ao terminar volta a hostil, sem cura. Procura hostil visível próximo; sem combate segue o jogador por navegação, parando em 1,5 unidade, sem teleporte. Hostis podem escolher o aliado próximo como vítima; Isca conserva sua prioridade. Ataques usam atributos próprios, não os do jogador. Morte de hostil pelo aliado ou do aliado por hostil usa a resolução normal única de XP/loot; dominar por si não recompensa.

### Seleção e dano de aliados

isControlledAlly/isHostileTarget são a regra comum. Clique normal não encontra aliado em enemyAt e segue o fluxo de terreno; habilidades de alvo rejeitam-no sem gasto. Direção/projétil ignora o corpo aliado e continua; área/cone/aura/corrente não o inclui. applyEnemyDamage protege também a resolução central, ataque básico/componentes raciais, agendamentos e passivo do Alquimista. Alquimista e poças anteriores continuam seus relógios, sem dano nos pulsos do intervalo aliado; não acumulam dano para cobrar depois. A janela de controle no ator permite rejeitar pulsos antigos mesmo quando processados após a liberação. Aliado não ataca jogador/aliados.

clearFloor encerra controle/projéteis/efeitos do andar; Aura/Raiva e Pele, ligados ao herói, conservam seus prazos originais na descida. Nova run limpa tudo; morte remove também os bônus de Raiva/Aura. A preparação dos estados precede ordens/IA: expirados não vazam para um ataque básico e pulso letal encerra a run. A pausa de atributos congela o relógio; inventário/segundo plano não pausam esses efeitos.

### Acesso de teste e arte provisória

Na criação há **Testar todas as habilidades**, desmarcado ao entrar pelo Jogar. Marcar vale para a partida: o seletor dos slots editáveis oferece as15sem exigir itens, mantendo fixas raciais/de classe, Energia e recargas reais. Reiniciar mantém a opção corrente; voltar ao menu/Jogar a desmarca. Teste não fabrica equipamentos e não conta como repetição do Acumulador. Boneco de Neve mantém Prisão de Gelo inicial.

Os cinco ícones são cópias provisórias dos existentes: snowball←ice,aura←fire,weakness/rage←poison,mind←decoy. Efeitos Canvas funcionais; arte definitiva pendente. Catálogo integrado da Frente2:15fichas/2páginas de8, bloco comum de evolução e moldura/cantos corrigidos. As cinco usam ícones provisórios atuais, as anteriores usam derivações limpas dos originais; HUD não foi trocado.

Cobertura específica: [novas-habilidades.cjs](../../validation/novas-habilidades.cjs), [controle-mental.cjs](../../validation/controle-mental.cjs). Não interpretar testes locais Canvas/DOM como reprodução nativa ou equilíbrio validado de uma run inteira.

## Modificadores e amostragem

Recarga efetiva é o maior entre **0,5 s** e `base × 100/(100+max(0,Vontade−10)) × max(0,1−0,2n)`. O número n conta repetições de Utilidade para o Acumulador. A recarga é fixada ao lançar. Vontade abaixo de 10 não gera penalidade. Desde 17/12 o Esqueleto segue a mesma fórmula.

**Vontade Inabalável (Esqueleto).** Após calcular a Sobrecarga, se houver, o custo final é `max(1, custo × limitar(Vida atual / Vida máxima, 0,01, 1))`. Vale para todas as habilidades e especializações. O jogo usa a Vida efetiva no momento da cobrança, antes da própria Cura. O dano verde do Monge só aumenta o desconto conforme a Vida cai. O bônus do Berserker continua independente, limitado a 50%.

A barra, a abertura da mira e a confirmação consultam o custo atual. Se a Vida subir antes da confirmação e faltar Energia, a tentativa termina sem gasto nem recarga. O tooltip mostra o inteiro inferior e o cálculo conserva frações. Com metade da Vida, custo 20 vira 10 quando disponível ou 17,5 com metade da recarga restante em Sobrecarga. O ranking sem Vida corrente e o catálogo usam o custo de referência.

Gancho/Pele/Isca/Fraqueza/Controle são Utilidade; as dez demais ativas, inclusive Cura/Bola/Aura/Raiva, são Potência na Principal. Para Potência, Acumulador multiplica efeito por `1+0,2n`, sendo n repetições extras equipadas. O dano também recebe Fúria; Cura usa bônus de Curandeiro, não Fúria.

Cura é imediata, limitada pelo recurso/recuperação; com Vida cheia não gasta, exceto Fantasma que pode usar animação/custo sem recuperar nada. Gelo guarda potência × multiplicador do Acumulador na prisão; efeitos que chamam `amount` recalculam os atributos no impacto/pulso, incluindo segundo corte e veneno da poça. Pele guarda redução fixa/versão/prazo e expira sem alterar Armadura; reaplicar substitui. Essa diversidade não é a padronização futura de amostragem.

## Transições e plano futuro

`clearFloor` limpa efeitos do andar, mísseis, cortes agendados, isca, controle e mira; não limpa recargas ou efeitos próprios do herói ainda válidos. `reset` limpa recargas/Pele/Aura/Raiva, removendo o bônus temporário de Força. Perder fonte cancela acesso/mira, não desfaz automaticamente tudo que foi lançado.

A tabela futura de dez habilidades está em [snapshot da Frente 2](../planejamento/HABILIDADES_FRENTE2_20261202.md). Nesta cópia estão implementadas as evoluções de Golpe Duplo, Ataque Circular, Sopro de Fogo, Corrente Elétrica, Frasco Venenoso, Prisão de Gelo, Gancho de Guerra, Pele de Ferro e Isca Ilusória; o restante da tabela continua planejado, inclusive a recarga de 4 s sugerida para o Duplo e o Circular baseado na quantidade de inimigos. A recarga atual de 3 s e o custo 12 foram preservados por orientação de manter o golpe atual. Orbes não são mais ofertadas; as cinco novas estão ativas conforme seção própria. A classificação de Cura como Potência foi decidida posteriormente na Principal e supera apenas essa parte do snapshot. Poças sem acumulação e residual do Frasco já estão implementados conforme seção própria; consultar a seção de Cura e os critérios de amostragem antes de outras migrações.

## Fontes, troca de equipamento e fronteiras

Habilidades de raça ocupam primeiro slot e de classe o seguinte, quando existem. IDs válidos dos equipamentos são deduplicados para a lista de acesso; a contagem de itens repetidos do Acumulador é separada dessa lista. Um ID pode ser atribuído em slots editáveis, mas usa uma única recarga compartilhada. Retirar a última fonte equipada apaga a atribuição editável/cancela mira correspondente; manter uma fonte preserva acesso. Sync preenche vagas com habilidades disponíveis ainda não atribuídas.

| Evento | Acesso/recarga | Efeito já lançado |
| --- | --- | --- |
| Tirar fonte equipada | Sem fonte fixa/alternativa, perde acesso; cooldown por ID não é zerado | Não desfaz automaticamente o lançamento |
| Trocar Poder | Próximos efeitos consultam conforme a amostragem atual | Pele guarda redução física/versão/prazo; Gelo guarda potência × multiplicador do Acumulador; outros usam amount no impacto/pulso |
| Trocar Vontade/repetições | Muda o cálculo do próximo lançamento | Não recalcula o prazo de cooldown já gravado |
| Descer andar | Cancela mira/escolha; conserva cooldowns | Limpa poças/frascos/mísseis/agendamentos/Isca e encerra Controle. **Pele/Aura/Raiva persistem** até seus prazos originais |
| Nova run | Reinicia fontes/slots/recargas | Remove Pele e demais efeitos da run anterior |
| Pausa de nível | Sem avanço do relógio simulado | Congela duração, pulsos e recargas; abrir inventário ou mudar de aba não faz isso |

O Gancho já tem arraste temporal com colisão e stun evoluído após puxar; detalhes na seção própria de 04/12. Gelo já estilhaça ao terminar/quebrar/reaplicar e tem versão densa; regras na seção de 04/12. Legado preservado de Orbes, fora da oferta: as orbes sumiam uma a uma ao acertar, em rota mágica sem elemento. Isso não descreve Aura de Fogo nem uma habilidade selecionável atual.

A mira considera posição/corpo conforme a habilidade; chão inválido, linha bloqueada ou alvo ausente cancelam o lançamento. Entrada sem Energia não abre mira; se o recurso mudar depois de mirar, o lançamento revalida e não gasta indevidamente. Fantasma pode usar Cura sem recuperação; no Monge comum, dano pendente significa Vida livre faltante, permitindo curar mesmo com total aparente alto.

## Separação da futura revisão de habilidades

Pele já usa proteção física fixa depois da Armadura, conforme a seção de04/12; revisão de custo/recarga continua planejada. Gelo já tem término/reaplicação/evolução implementados conforme a seção de 04/12. Poças do Frasco já compartilham a cadência por alvo e não somam dano; versão evoluída inclui residual conforme descrito acima. Orbes já foram retiradas da oferta na implementação das cinco novas. Restam planejadas as demais revisões numéricas do snapshot. As 15 melhorias são ativadas por Maestria.

A decisão posterior vigente é **Cura=Potência**, substituindo a categoria Utilidade do snapshot da Frente 2. Fórmula de Vontade e piso 0,5 s já estão implementados na Principal; isso não significa que custos, durações, coeficientes ou outras evoluções da nova tabela também estejam. As pendências restantes estão em P03; P11 foi resolvida na implementação do Gelo de 04/12, sem alterar os registros históricos.

## Fontes e cobertura disponível

- [abilities.js](../../abilities.js): abilityCatalog, createAbilitySystem: activate, cast, tick, amount, clearFloor, reset e syncEquipment.
- [character-rules.js](../../character-rules.js): abilityDuplicates, abilityPotency e abilityCooldown.
- [PLANEJAMENTO_COMPARTILHADO.md](../../PLANEJAMENTO_COMPARTILHADO.md): Implementação funcional das origens — autorização de 02/12/2026.

Testes relacionados (execuções da integração atual discriminadas no parecer): [gancho-guerra-evolucao.cjs](../../validation/gancho-guerra-evolucao.cjs), [prisao-gelo-evolucao.cjs](../../validation/prisao-gelo-evolucao.cjs), [frasco-venenoso-evolucao.cjs](../../validation/frasco-venenoso-evolucao.cjs), [corrente-eletrica-evolucao.cjs](../../validation/corrente-eletrica-evolucao.cjs), [sopro-fogo-evolucao.cjs](../../validation/sopro-fogo-evolucao.cjs), [habilidades.cjs](../../validation/habilidades.cjs), [recarga-habilidades.cjs](../../validation/recarga-habilidades.cjs), [cancelamento-mira.cjs](../../validation/cancelamento-mira.cjs), [curandeiro-cura.cjs](../../validation/curandeiro-cura.cjs), [habilidades-equipamentos.cjs](../../validation/habilidades-equipamentos.cjs). Consultar a [bateria vigente](../../validation/README.md) e seus limites; resultados de etapas anteriores não equivalem a novas execuções.
