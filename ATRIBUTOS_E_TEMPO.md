# Atributos, períodos e ticks

Regra definida pelo usuário e aplicada à regeneração em 27/11/2026, na Frente 2. Este documento faz parte dos arquivos locais desta worktree para continuidade em outro computador. Não significa que a versão já foi enviada ao GitHub.

Importada depois para a Principal pelo pedido de juntar as correções das outras conversas. As fórmulas vigentes abaixo incluem o rebalanceamento de Armadura e regeneração de Vida aprovado em 29/11/2026; a Principal conserva seu HUD com barras sem números e os controles por mouse.

## Modificadores iniciais de raça e classe

Os modificadores de raça e classe se somam na criação e no início de cada partida. Atributos e Armadura recebem bônus e penalidades entre 1 e 3 por origem. Resistências usam pontos percentuais em grupos de 10. Vigor e Vontade têm base 10. Após os modificadores de origem, Vida máxima = Vigor × 10 e Energia máxima = Vontade × 10. Humano/Aventureiro fica com 100 de Vida e 90 de Energia; Goblin/Aventureiro com 130/90. Os pontos de raça/classe foram preservados, incluindo +1 Vigor do Aventureiro.

| Opção | Bônus | Penalidade |
| --- | --- | --- |
| Humano | +1 Força, +1 Intelecto | −1 Vigor |
| Goblin | +2 Vigor | −1 Armadura |
| Esqueleto | +2 Vontade | −1 Vigor |
| Dracônico | +2 Força, +10 resistência a fogo | −2 Vontade |
| Demônio | Pele de Ferro fixa; atributos raciais neutros provisórios | Balanceamento racial pendente |
| Vampiro | +50% regeneração de vida; atributos raciais neutros provisórios | Balanceamento racial pendente |
| Fantasma | Isca Ilusória fixa; atributos raciais neutros provisórios | Balanceamento racial pendente |
| Aventureiro | +1 Força, +1 Vigor | −1 Vontade |
| Guardião | +2 Armadura, +1 Vigor | −2 Intelecto |
| Elementalista | +1 Vontade, +10 resistências a fogo, gelo e elétrica | −2 Força |
| Alquimista | +1 Intelecto, +1 Vontade, +30 resistência a veneno | −2 Armadura |
| Ferreiro | Sem modificadores ou habilidade fixa da classe nesta etapa; reforja futura | Sem penalidade adicional nesta etapa |
| Curandeiro | Dobro da cura recebida de habilidades; Cura fixa; sem modificadores de atributos | Sem penalidade adicional nesta etapa |
| Berserker | +1% de dano por 1% de Vida perdida; sem outros modificadores iniciais | Sem penalidade adicional nesta etapa |

O Elementalista concentra seus bônus nas três resistências elementais. Os modificadores ficam em `raceDefinitions` e `classDefinitions`, em `game.js`. A evolução por nível está descrita na seção de XP abaixo.

Dracônico recebe Sopro de Fogo como habilidade fixa, Demônio recebe Pele de Ferro, Fantasma recebe Isca Ilusória, Alquimista recebe Frasco Venenoso e Curandeiro recebe Cura. A habilidade da raça ocupa o primeiro slot e a da classe, quando presente, o seguinte. Os campos `fixedAbility` nas mesmas definições vinculam as habilidades às origens. A criação informa os nomes e a ficha lista seus ícones em Feitiços, com o nome ao passar o mouse. Vampiro não possui habilidade racial fixa; sua passiva não ocupa slot. Fantasma conserva colisão, dano e regeneração normais nesta etapa funcional.

## Padrão de tempo

- Um período equivale a 10 segundos.
- Um tick equivale a 0,5 segundo.
- Um período contém 20 ticks, com dois ticks por segundo.
- Quantidades descritas por período são divididas por 20 para aplicação em cada tick. O total por segundo é a quantidade por período dividida por 10.

## Recursos derivados e regeneração

Vida máxima é dez vezes o Vigor efetivo, mais bônus diretos de Vida dos equipamentos; Energia máxima é dez vezes a Vontade efetiva, mais bônus diretos de Energia. Isso vale para herói e inimigos. Equipamentos com Vigor/Vontade também aumentam os máximos em dez por ponto, sem cura/recarga gratuita; remover ou vender limita somente o recurso que ultrapasse o novo máximo.

Exceção explícita do chefe de andar: a Vida atual/máxima do perfil normal da família é multiplicada por dois depois do cálculo de atributos. O Vigor não muda; Energia e demais atributos permanecem normais. A regeneração percentual usa esse máximo ampliado, portanto a cura absoluta também dobra. Ver `CHEFE_DE_ANDAR.md`.

Vida recuperada por segundo = Vida máxima × mínimo(0,05; 0,05 × (máximo(0, Vigor) / 100)^0,2). A taxa cresce mais rapidamente no início e chega ao teto de 5%/s no Vigor 100. Acima de 100, Vigor continua concedendo Vida máxima; a taxa percentual permanece 5% e a recuperação absoluta acompanha esse máximo.

| Vigor | Vida por segundo | Por PC de 0,5s | Tempo para recuperar 60% |
| ---: | ---: | ---: | ---: |
| 10 | 3,155% | 1,577% | 19,5s |
| 20 | 3,624% | 1,812% | 17s |
| 40 | 4,163% | 2,081% | 14,5s |
| 60 | 4,514% | 2,257% | 13,5s |
| 80 | 4,782% | 2,391% | 13s |
| 100 ou mais | 5% | 2,5% | 12s |

Tempos contados em PC completos a partir de um acumulador zerado, sem dano recebido. No teto, recuperar 100% equivale a 20s. Vigor zero/negativo não regenera Vida. Bônus diretos de Vida máxima também entram na recuperação percentual. Não existe cura mínima nem arredondamento por pulso; frações pequenas continuam acumuladas.

Energia permanece inalterada: cada ponto de Vontade recupera 2% da Energia máxima em um período de 10s, ou 0,2% por segundo e 0,1% por PC. Vontade 10 recupera 2%/s; Vontade 20 recupera 4%/s, sem o teto novo de Vida.

Vampiro multiplica por 1,5 a regeneração de Vida já calculada, usando `healthRegenerationMultiplier` de sua definição racial. O bônus vem depois do teto comum da taxa: no Vigor 100, 5%/s torna-se 7,5%/s. Não aumenta Vigor, máximo de Vida, Energia ou cura direta; não ocupa habilidade nem exige ativação. Vida recuperada continua limitada ao máximo, e mortos não regeneram. Os exemplos/tabela anteriores representam a taxa normal; para o Vampiro, aplicar 1,5 somente à parcela de Vida. Sem raça ou nas demais raças, o multiplicador é 1, preservando a regeneração dos inimigos atuais. Descrição visível: +50% regeneração de vida.

Cada PC aplica Vida += Vida máxima × taxa de Vida por segundo × 0,5; Energia += Energia máxima × Vontade × 0,001. O atributo efetivo é consultado no pulso, inclusive após raça, classe, título, nível ou equipamento. Valores negativos são tratados como zero, recursos não ultrapassam seus máximos e uma barra cheia não armazena recuperação extra.

A mesma função de regeneração atende herói e todos os monstros vivos, incluindo Vida e Energia, durante combate, movimento e com o inventário aberto. Não há barra de Energia inimiga. A Energia fica preparada para habilidades futuras, sem criar ataques novos. Ela não ocorre no menu, na criação ou após morte e não ressuscita quem chegou a zero. O tick é processado depois dos ataques inimigos do quadro, com verificação de que o personagem ainda está vivo. Uma troca de andar preserva a fração de tempo acumulada. Nova partida reinicia o contador.

O tempo fracionário dos quadros é acumulado e só aplicado quando completa 500ms. Quadros com duração maior podem processar mais de um tick, sem depender de FPS. A perda de foco ou a página oculta pausa a simulação inteira, inclusive IA, efeitos, regeneração e recargas. Quadros já enfileirados ou executados em segundo plano permanecem pausados. A referência do quadro é reiniciada tanto ao suspender quanto ao retornar; o primeiro quadro de retorno só estabelece a nova referência e não concede recuperação retroativa. A fração de PC acumulada em jogo ativo é preservada. Não foi criado timer de sistema ou simulação offline.

Os valores reais preservam frações. Por correção posterior solicitada pelo usuário, todos os valores visíveis de atributos e recursos usam inteiros arredondados para baixo: 7,75 aparece como 7. Na ficha do inventário, Vida e Energia exibem somente o máximo arredondado; por exemplo, 73,75 de Vida atual com máximo 120,9 aparece como 120. As barras vermelha/dourada mantêm somente cores, sem números, e acompanham os valores atuais fracionários reais. O arredondamento é somente visual e não interfere na recuperação, no custo das habilidades ou no dano.

## Ataques e habilidades

- Ataque básico usa Força + sorteio inclusivo do dano físico da arma. Bônus de Força já equipados entram no atributo efetivo.
- Berserker multiplica o dano bruto por `2 − limitar(Vida atual / Vida máxima, 0, 1)`, antes da Armadura/resistência e do mínimo de 1. Com Vida cheia não há bônus; com metade, +50%; com 10%, +90%. A consulta usa os recursos atuais a cada impacto, inclusive cortes atrasados, pulsos de veneno, orbes e quebra do gelo. Aplica-se também a cada componente elemental do equipamento, uma vez. Os títulos continuam multiplicando depois das defesas. Não multiplica cura, regeneração, Armadura de Pele de Ferro, custo, alcance ou velocidade. Atributos e frações internas ficam preservados; os valores visíveis continuam arredondados para baixo.
- Habilidades físicas usam Força × multiplicador, sem somar arma ou bônus elementais. Golpe Duplo usa 100% por corte e Ataque Circular usa 150% por alvo.
- Dano físico recebido = máximo(1, dano bruto × 30 / (30 + Armadura)). A Armadura não negativa define uma porcentagem própria: 5 = 14,29%; 10 = 25%; 20 = 40%; 30 = 50%; 40 = 57,14%. A mesma curva vale para herói e inimigos.
- Habilidades mágicas usam Intelecto × multiplicador. Cada elemento usa sua resistência em pontos percentuais, com teto de 100 e sem limite inferior: dano = máximo(1; dano bruto × (1 − mínimo(100; resistência)/100)). Resistência −10 recebe 110% do dano, −30 recebe 130% e −100 recebe 200%. A mesma regra vale para parcelas elementais dos equipamentos, pulsos de veneno e quebra da Prisão de Gelo; valores positivos mantêm a redução e o mínimo de 1 anteriores. Orbes mantêm dano mágico sem resistência elemental específica. Fraqueza elemental não altera Armadura física; a ficha e a criação exibem os valores negativos como inteiros arredondados para baixo, sem sinal de porcentagem.
- Cada acerto ofensivo conectado, corte, orbe ou pulso tem mínimo calculado de 1. Erro, parede, alvo fora de alcance, elemento ausente, buffs e Isca não produzem dano artificial. A Vida continua limitada a zero e os números mostram somente a perda efetiva, arredondada para baixo.
- Um ataque básico aplica uma parcela física e uma por elemento presente. Fontes do mesmo elemento, inclusive armas e acessórios, são agregadas antes da resistência e do mínimo. Parcelas distintas têm números separados: físico amarelo fosco, fogo vermelho, raio dourado, veneno verde e gelo azul. As etiquetas simultâneas ficam em linhas distintas. O feedback de dano recebido pelo jogador conserva o vermelho de perigo.

PC significa Pulso de Combate: 1 PC = 500ms. combatRules.pcMs é a referência única para regeneração e dano periódico; cada efeito conta seus pulsos a partir de sua ativação/impacto. O período de regeneração permanece 20 PC (10s), com taxas de Vida e Energia distintas conforme a seção acima e frações preservadas. UC e as distâncias atuais não foram reinterpretadas. Movimento, IA, animações e golpes instantâneos continuam sendo atualizados por quadro, sem serem limitados a dois eventos por segundo.

Frasco Venenoso mantém custo 22, recarga 6s, raio 28 e voo de 350ms. A poça dura 8 PC (4s), com o primeiro dano 1 PC após cair e o oitavo no fim da duração. Cada pulso causa 30% do Intelecto antes da resistência, com mínimo de 1 depois dela. O máximo bruto é 240% do Intelecto; o piso de 1 pode aumentar o total em alvos muito resistentes. Com Intelecto 10, os oito pulsos somam 12 contra esqueleto, 8 contra gosma, 18 contra rato e 24 contra carapaça/armadura. Só recebe o pulso quem estiver dentro da área e com linha desobstruída. Expiração, quadros atrasados e pausa de nível não repetem pulsos.

A espada inicial continua sorteando dano inteiro de 1 a 5. O ataque básico mantém intervalo de 700ms e animação de 300ms. O ciclo inimigo permanece 1,2s, incluindo preparação de 0,55 × 2/3 segundo e a recuperação restante. A progressão de atributos por andar segue a seção abaixo; velocidade, IA, XP, drops e pesos do pool continuam iguais.

| Família | Vida | Armadura | Força | Dano contra Armadura 10 | Golpes da espada inicial com Força 12 |
| --- | ---: | ---: | ---: | ---: | --- |
| Esqueleto | 40 | 5 | 27 | 20,25 | 3–4 |
| Gosma | 70 | 2 | 21 | 15,75 | 5–6 |
| Rato | 30 | 1 | 23 | 17,25 | 2–3 |
| Carapaça | 50 | 6 | 24 | 18 | 4–5 |
| Armadura possuída | 70 | 7 | 30 | 22,5 | 6–7 |

A tabela representa bases de nível 1 e isola os golpes sem regeneração. Em duelos reais com regeneração ativa, Força 12 e espada inicial com rolagem mínima/média/máxima, Esqueleto, Gosma e Carapaça levaram respectivamente 4/4/3, 7/6/5 e 5/5/4 golpes. Os valores fracionários anteriores das famílias foram normalizados: Esqueleto 40, Gosma 70, Rato 30, Carapaça 50 e Armadura 70 de Vida; Força do Rato 23. Pele de Ferro conserva bônus de 50% da Força à Armadura por 6s e agora se beneficia da curva percentual, sem zerar diretamente o ataque inimigo.

## Arquivos e verificação

game.js define attributeTiming e regenerateResources e integra a recuperação ao frame. formatResource é usado nos valores do inventário; as barras da Principal usam a proporção real. O atalho R de recuperação foi removido; Energia volta somente pelos mecanismos normais do jogo. A mira continua bloqueada abaixo do custo e pode ser aberta quando um tick recuperar energia suficiente.

node validation/regeneracao.cjs verifica os limites de tempo, vinte ticks por período, atributos diferentes e alterados, precisão das frações, vários tamanhos de quadro, máximos, ausência de reserva extra, inventário com inteiros, barra precisa, habilidade gastando Energia, troca de andar, perda de foco, nova partida e morte no mesmo quadro. O teste de habilidades zera Vigor/Vontade nas suas situações isoladas para medir dano e custos sem misturar regeneração. As regras reais dos personagens não foram modificadas por isso. validation/inteiros-golpe-duplo.cjs confere a formatação na ficha/criação e que o arredondamento não altera os cálculos.

Backup anterior em backups/antes-regeneracao com game.js, abilities.js, revisão, documento das habilidades e teste de habilidades anteriores, conferidos por hash. Restaurar game.js e abilities.js e o teste habilidades.cjs correspondente reverte o comportamento desta etapa. Sem commit, push, publicação ou integração às outras frentes nesta tarefa. Para continuar em casa, esta worktree ainda precisa ser transferida ou publicada por um fluxo autorizado; somente documentar localmente não sincroniza outro computador.

O parágrafo acima descreve a etapa original da Frente 2 e seu backup naquela worktree. O backup da importação na Principal é retornado por git rev-parse --git-path codex-backups/integracao-correcoes-frentes-20261127, com a cópia anterior da Principal e snapshots das fontes. Reverter a importação exige essas cópias atuais, preservando os efeitos e controles posteriores à base antiga. As duas worktrees de origem não foram editadas na integração. A importação local não equivale a envio ao GitHub.

## XP e níveis

Cada nível exige 1.000 XP. Um inimigo do mesmo nível do herói concede um inteiro sorteado entre 70 e 130, inclusive, com chances iguais para os 61 valores e média de 100. Para cada nível acima do herói, multiplica-se a base por 1,20; para cada nível abaixo, divide-se por 1,20. Recompensa = limitar(arredondar para baixo(base × 1,20^(nível do inimigo − nível do herói)); 10; 300). O arredondamento final remove somente ruído numérico a menos de 1e−9 de uma fronteira inteira. Os limites finais de 10 e 300 equivalem a 1% e 30% do próximo nível. O cálculo usa o nível efetivo do inimigo e o do herói no momento de cada morte; se faltar nível em um objeto legado/teste, usa o andar atual. Não usa Vida, Armadura, família, tempo de combate ou pontuação como multiplicador adicional.

A recompensa é registrada uma única vez por inimigo após sua Vida zerar, em experienceReward junto da resolução já protegida por dropRolled. Sorteio próprio por partida, derivado da seed e preservado entre andares, não consome Math.random dos drops, habilidades aleatórias dos itens ou títulos. Repetir a resolução de uma morte não consome outro sorteio nem concede XP. Na mesma seed e ordem de mortes/níveis, a sequência de XP é reproduzível; abrir uma nova partida reinicia essa sequência. Baús, coleta e escada continuam sem XP. As regras ficam em experienceRules, calculateEnemyExperience e nextExperienceRoll em game.js.

Ao alcançar 1.000 XP, o personagem sobe um nível e preserva o excedente inteiro para o seguinte. A ficha usa XP atual/1000; a barra, sem contador numérico visível, acompanha o mesmo máximo e os valores acessíveis. Cada recompensa inteira é aplicada antes de resolver a morte seguinte, inclusive em um ataque de área que faça o herói subir de nível; o inimigo seguinte considera o nível já aumentado. gainExperience aceita somente valores finitos e arredonda para baixo a quantidade recebida. Essa quantização é exclusiva do XP: regeneração, custos e dano mantêm frações internas.

Cada nível concede dois pontos livres. A tela mostra Força, Vigor, Vontade e Intelecto, seus valores atuais e um botão + por atributo. Cada clique gasta um ponto e acrescenta 1 imediatamente ao atributo escolhido; pode gastar ambos no mesmo atributo. Cada ponto em Vigor também acrescenta 10 à Vida atual e máxima; cada ponto em Vontade acrescenta 10 à Energia atual e máxima. Dois pontos nesses atributos concedem +20 ao recurso correspondente, preservando suas frações. Força e Intelecto afetam os danos físico e mágico já existentes; Vigor aumenta a porcentagem de regeneração de Vida até o teto de 5%/s; Vontade mantém a escala anterior de Energia. Armadura e resistências do herói continuam sem aumento automático; monstros seguem a progressão descrita abaixo.

A partida fica pausada enquanto a tela de nível estiver aberta. O relógio de simulação, inimigos, ataques, efeitos, projéteis, regeneração e recargas ficam congelados. O acerto ou pulso que concede XP é concluído; as próximas etapas da simulação aguardam a escolha. Ao gastar o último ponto, o relógio real de referência é reiniciado para retomar sem acumular o tempo de pausa. Se vários níveis forem ganhos, todos os pontos se somam na mesma tela e a pausa continua até zerar o saldo. Esc não fecha a escolha. Inventário e seletor de habilidades mantêm o funcionamento em tempo real.

O nível, XP e escolhas pertencem à partida e são reiniciados ao começar outro personagem. Ainda não existe XP pela escada ou por exploração. A meta continua aproximadamente dez inimigos de mesmo nível por evolução. O número exato varia com o sorteio, o excedente e as diferenças de nível; matar inimigos acima concede mais, abaixo concede menos. A média de 100 XP por morte equivale a 10% da barra, sem garantir evolução exatamente na décima morte.

## Bônus de equipamentos

Os seis slots somam seus status base e extras enquanto ocupados. Armadura, Força, Vigor, Vontade, Intelecto e resistências entram nos valores efetivos do personagem; Vida máxima e Energia máxima também são agregadas. A troca conserva os recursos atuais, sem cura ou recarga por aumentar o máximo, e limita o valor atual quando o novo máximo é menor. O dano elemental dos extras participa do ataque básico e usa a resistência elemental do alvo. As fórmulas das habilidades continuam separadas e não somam dano de equipamento.

Os inimigos também possuem resistências elementais percentuais por família. Esqueleto: fogo 0, gelo 25, veneno 50, elétrica 0; gosma: 25, 0, 75, 0; rato: 0, 0, 25, 0; carapaça: 0, 25, 0, 25; armadura possuída: 25, 25, 0, 50. Esses valores entram no dano elemental das habilidades e dos equipamentos, sem alterar Vida, Armadura, Força, velocidade ou cadência dos perfis.


## Progressão dos inimigos por andar

As únicas bases editáveis estão em enemyBaseAttributes, com os quatro atributos, Armadura e resistências de cada família. enemyBaseStats é uma projeção derivada do nível 1; não cadastrar Vida ou Energia independentes. enemyStatsAtLevel cria a cópia completa no nível do andar. Força, Vontade, Intelecto e Armadura mantêm o acréscimo nível − 1. Vigor usa somente floor(nível/2): +1 nos andares 2, 4, 6 e seguintes, sem aumento nos ímpares. Depois calcula Vida = Vigor × 10 e Energia = Vontade × 10 e preenche os recursos. O andar 1 mantém as bases, sem um ponto adicional indevido. Bônus futuros de variantes continuam somados depois desse crescimento, sem modificar a base da família. O cálculo não para no andar 50: esta fórmula continua nos andares seguintes, mas isso não significa que o modo infinito esteja balanceado.

| Família | Força | Vigor | Vontade | Intelecto | Armadura | Vida | Energia |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Esqueleto | 27 | 4 | 2 | 2 | 5 | 40 | 20 |
| Gosma | 21 | 7 | 1 | 2 | 2 | 70 | 10 |
| Rato | 23 | 3 | 1 | 1 | 1 | 30 | 10 |
| Carapaça | 24 | 5 | 1 | 1 | 6 | 50 | 10 |
| Armadura possuída | 30 | 7 | 2 | 3 | 7 | 70 | 20 |

Todos esses atributos e máximos são inteiros. Dano e regeneração mantêm frações internas. As famílias mais tardias recebem crescimento desde o nível 1, portanto a primeira Carapaça no andar 5 tem Vigor 7, Vida 70, Força 28 e Armadura 10. Esqueleto no andar 10 tem Vigor 9, Vida 90, Vontade 11, Energia 110, Força 36, Intelecto 11 e Armadura 14. Nos andares 15/30/50, o esqueleto passa de 180/330/530 de Vida na curva antiga para 110/190/290, preservando seus 40 de base. Resistências não crescem com andar. A fórmula de regeneração não mudou; recuperar menos Vida por segundo é consequência do Vigor e do máximo menores.

A função aceita bônus aditivos dos cinco atributos para futuras evoluções sem alterar a base: crânio com +2 Vigor e +2 Intelecto gera +20 de Vida e mais poder mágico. Nenhuma variante ou magia inimiga nova foi criada nesta etapa. Os atuais continuam usando o ataque físico pela Força. Futuros danos elementais/habilidades devem usar os mesmos atributos e funções de dano do herói.

Vida usa a curva com teto de 5%/s no Vigor 100 descrita acima, tanto para herói quanto para monstros. Energia conserva máximo × Vontade × 0,001 por PC. A antiga escala linear percentual de Vida foi substituída; não usá-la para novas famílias ou títulos. O jogador mantém dois pontos livres por nível e usa XP relativo com 1.000 por nível, conforme a seção de XP. A amostra antiga de 1.000 andares encontrou 11,435 inimigos por andar; o valor anterior de 1,1435 nível por andar pressupunha XP fixo e não descreve a curva relativa atual. O Vigor dos monstros agora cresce nos pares, conforme esta seção. Comparação e direção futura até o andar 50 e além em BALANCEAMENTO_ATE_50_E_INFINITO.md; nenhuma outra curva de status ou conteúdo infinito foi aplicada por essa documentação.

## Cura direta e Curandeiro

Cura é instantânea no próprio herói, sem mira: 100% do Intelecto, 20 Energia e recarga compartilhada de 6s. receiveAbilityHealing aplica o dobro somente para a classe Curandeiro e limita o resultado à Vida máxima; não revive. Vida cheia não gasta Energia nem inicia recarga. Frações ficam internas; potência visível é arredondada para baixo. Não passa por Armadura/resistências nem recebe bônus de dano do Berserker ou títulos ofensivos. Aumentar o Intelecto por item/título/nível atualiza a potência normalmente.

O bônus é de cura recebida de habilidades, separado da regeneração por Vigor. Vampiro Curandeiro conserva +50% regeneração natural e recebe o dobro da cura direta; o bônus racial não multiplica essa cura outra vez. Cura usa o mesmo sorteio já existente de habilidades em itens: a chance de um item receber habilidade permanece em 20%, e as onze habilidades têm chances iguais nesse sorteio. Sem alterar atributos/raridade/status/categoria do item.


Ferreiro, etapa 1 (30/11/2026): selecionável com as sete raças, mantendo seus atributos e características raciais. Não recebe multiplicador de dano/cura/regeneração, habilidade fixa de classe ou alteração de itens nesta etapa. As habilidades continuam vindo da raça e dos equipamentos. A característica de reforja está indicada como futura, sem dados, sacrifício ou ressorteio ativos.
