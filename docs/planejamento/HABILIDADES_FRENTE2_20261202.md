# Habilidades — balanceamento aprovado na Frente 2

Fechamento de design em **02/12/2026**, confirmado pelo usuário após a tabela final: «confirmo esse balanceamento, anote nos planos». **Documento de planejamento aprovado, sem implementação ou playtest desse balanceamento.** O código atual continua com as regras anteriores até tarefa própria autorizada.

Esta entrega da Frente 2 substitui os rascunhos anteriores de habilidades/evoluções na sua área de responsabilidade. A fonte central de coordenação continua sendo `C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/PLANEJAMENTO_COMPARTILHADO.md`. A Principal deve consultar este arquivo para consolidar o resultado; esta tarefa não edita a outra worktree nem sincroniza código.

## Atributos, categorias e evolução

- **P = Poder efetivo**. Substitui Intelecto e é a fonte da potência das habilidades físicas, elementais, cura e redução fixa da Pele de Ferro. Dano da arma e Força não entram nas fórmulas de habilidade. Básico conserva Força + arma e as regras próprias.
- **N = quantidade de inimigos realmente atingidos** no Circular, vivos e elegíveis no instante do golpe, dentro do raio e com caminho de acerto desobstruído. Contar uma vez antes de resolver danos/mortes.
- Categoria **Poder**: Golpe Duplo, Ataque Circular, Sopro de Fogo, Frasco Venenoso, Prisão de Gelo e Corrente Elétrica. Modificadores do grupo melhoram potência, não recarga por categoria.
- Categoria **Utilidade**: Gancho de Guerra, Pele de Ferro, Isca Ilusória e Cura. Modificadores do grupo melhoram recarga. A potência básica dessas habilidades ainda pode usar P; elas não recebem os dois grupos automaticamente.
- O nome Poder da categoria não cria outro atributo. Na documentação da Principal, o grupo correspondente aparece como Potência; a lista acima, incluindo Cura como Utilidade e Gelo como Poder, é a classificação aprovada nesta frente. Conciliar o nome na integração, sem reclassificar por conta própria.
- Evolução automática com **50 Poder efetivo**, incluindo equipamento, sem pontos gastos, árvore ou escolha. Abaixo de 50, os próximos usos são normais; acima de 50, a potência continua crescendo. A versão de efeito já lançado permanece a da ativação, conforme direção central. Detalhes técnicos de amostragem dos demais modificadores constam nas pendências de integração abaixo.
- Normal e evoluída têm **mesmo custo e recarga**. Frações são preservadas internamente, apresentação inteira para baixo. Um tick/PC equivale a **0,5s**.

## Tabela aprovada

Recargas base antes de Vontade e outros modificadores. Dano bruto antes da defesa correspondente.

| Habilidade | Categoria | Recarga base | Energia | Normal | Evoluída |
| --- | --- | ---: | ---: | --- | --- |
| Golpe Duplo / Triplo | Poder | 4s | 12 | Dois cortes de 100% P cada | Três cortes de 100% P cada |
| Ataque Circular | Poder | 4s | 25 | 100% P × N em cada alvo | 120% P × N em cada alvo; raio × 1,5 |
| Sopro de Fogo | Poder | 6s | 18 | 150% P de fogo | 180% P de fogo; alcance × 1,3, mesma abertura |
| Corrente Elétrica | Poder | 8s | 25 | 200 / 150 / 100 / 50% P em quatro alvos | 250 / 200 / 150 / 100% P em quatro alvos |
| Frasco Venenoso | Poder | 12s | 25 | 30% P de veneno por tick durante poça de 4s | 30% P por tick durante poça de 6s; residual ao sair |
| Prisão de Gelo | Poder | 8s | 20 | Até 3s de prisão; estilhaçamento de 100% P em gelo | Mesmos 3s; cada golpe retira 1s; estilhaçamento de 100% P |
| Gancho de Guerra | Utilidade | 6s | 15 | 100% P físico; arraste progressivo de até 1s | Mesmo dano/arraste; 1s de stun após o puxão |
| Pele de Ferro | Utilidade | 12s | 25 | Subtrai 25% P do físico após Armadura, por 4s | Subtrai 40% P, por 6s |
| Isca Ilusória | Utilidade | 12s | 20 | Até 6s, suporta dois impactos | Até 6s, suporta quatro impactos |
| Cura | Utilidade | 10s | 20 | Recupera 100% P de Vida imediatamente | Mesma cura + 50% regeneração natural de Vida por 5s |

**Orbes Sentinelas:** código/arte preservados, mas desativadas na futura versão deste conjunto e marcadas em revisão. Não há novo balanceamento delas nem substituta autorizada. Ficam dez habilidades habilitadas como alvo desta rodada. A desativação ainda não foi aplicada ao código, catálogo, slots ou loot.

## Efeitos e fluxos fechados

### Golpe Duplo / Triplo

Conservar comportamento/área do Duplo; somente migrar a fonte para Poder e acrescentar um corte na evolução. Cada corte vale 100% P, sem arma. Normal soma 200% e evoluída 300% se todos acertarem. Não reduzir o arco por proposta antiga. Manter movimento permitido e impedir que cliques criem um básico extra durante a sequência, como no fluxo existente.

### Ataque Circular

Potência por alvo cresce com o grupo inteiro elegível, sem teto artificial adicional. Com P=20 e N=6, são 120 brutos em cada alvo normal e 144 na evolução; cada alvo usa sua própria Armadura. Mortes na resolução não mudam N. Há 8–15 comuns e um chefe extra no sistema atual; não transformar a referência informal de quinze inimigos em limite de alvo. O risco/tempo de reunir adversários é parte do equilíbrio. Evolução aumenta o **raio** em 50%, não apenas a superfície, e não acrescenta empurrão.

### Gancho de Guerra

Projétil/garra acerta o primeiro alvo e causa 100% P físico. O inimigo deve ser trazido visivelmente pelo arraste, não aparecer instantaneamente junto ao herói. Referência de até 1s de puxão no alcance máximo; evolução aplica stun de 1s **após terminar o arraste**, não 2s fixos desde o impacto. Detalhes sobre destino móvel, trajetos interrompidos e distância curta permanecem na seção de implementação, sem inventar teleporte através de colisões.

### Pele de Ferro

Ordem: físico bruto → Armadura → subtração da Pele → dano físico recebido. Não concede Armadura, não é porcentagem do dano recebido e não disputa o teto percentual da Armadura.

`físico final = max(0, físico após Armadura − P × coeficiente da Pele)`

Coeficiente normal 0,25 por 4s; evoluído 0,40 por 6s. Com P=100 e físico pós-Armadura de 60, recebe 35 normal ou 20 evoluído. Pode zerar o componente físico; não reaplicar mínimo ofensivo depois da Pele para desfazer essa decisão. Não reduz fogo/gelo/veneno/raio, nem converte bônus de Utilidade em potência adicional da proteção. Especialização que mantenha a proteção ativa é permitida; percentual/fórmula, frequência e duração poderão ser revistos após teste, sem nerf preventivo silencioso. Outra habilidade de resistência elemental é possibilidade futura, não parte desta rodada.

### Sopro, Frasco e venenos

Sopro conserva cone frontal. Evolução: alcance +30% e dano +20% sobre o normal: 1,5 P × 1,2 = 1,8 P. Não aumentar abertura automaticamente.

Frasco conserva alvo de local com visão direta, sem limite de distância, animação de lançamento e poça. Normal: oito ticks de 0,3 P em 4s, total potencial 2,4 P por alvo presente em todos; evolução: doze ticks em 6s, potencial 3,6 P dentro da área. Esses totais não incluem mitigação ou bônus externos.

Na evolução, ao sair da área, mantém veneno de **metade do dano por tick** (0,15 P) por até 2s, sem ultrapassar o término da poça válida. Se restar 1s, residual dura no máximo 1s. Ao voltar para área, retoma dano completo sem somar os dois estados. Manter cadência de 0,5s sem criar pulso extra pela transição. Poças sobrepostas não somam dano.

O prazo é **individual por inimigo** e considera somente poças que efetivamente o afetaram. Entre elas, prevalece o término mais distante aplicável; uma poça nova longe, que nunca atingiu aquele inimigo, não prolonga seu veneno. Esse prolongamento residual existe apenas na evolução. Veneno de ataque básico planejado do Alquimista é fonte independente, com seus próprios níveis/pulsos, não se confunde com poça ou residual. Mistura de versões e coeficientes diferentes entre poças requer as bordas de implementação listadas abaixo.

### Prisão de Gelo

Normal conserva prisão de até 3s e quebra pelo próximo dano. Evoluída conserva 3s, mas cada golpe causa seu dano normalmente e desconta 1s do tempo restante; não adotar o rascunho antigo de metade da duração/imunidade a golpes. Ao terminar o ciclo, estilhaça uma vez com dano de 100% P em gelo.

Reaplicar em inimigo congelado é permitido: **estilhaçar a prisão anterior com seu dano uma vez → se sobreviver, iniciar prisão nova completa**. Não apenas renovar/somar tempo e não proibir reaplicação para impedir uma sinergia aprovada. É da categoria Poder: modificadores de categoria aumentam o dano de estilhaçamento, não duração/recarga. Vontade e bônus raciais seguem suas regras comuns.

### Corrente Elétrica

Um alvo selecionado e até três saltos seguintes, sem repetir alvo no mesmo lançamento. Redução de **50 pontos percentuais** por salto: 200→150→100→50 normal; 250→200→150→100 evoluída. Não reduzir à metade nem multiplicar toda a sequência por 1,5. Normal soma 500% P e evolução 700% P se houver quatro alvos válidos; cada alvo aplica sua resistência elétrica uma vez.

### Isca e Cura

Isca conserva alvo de local visível, sem limite de distância, movimento por clique direito, atração e ausência de dano/coleta. Duração de até 6s; dois impactos normal, quatro evoluída. Não inventar potência por Poder para duração ou impactos além da evolução.

Cura aplica 100% P imediatamente, respeitando o máximo e as regras do recurso/classe. Na evolução, acrescenta fator 1,5 na regeneração natural de Vida por 5s: taxa de 1%/s passa a 1,5%/s. Novo uso cura novamente e **renova os 5s**, sem empilhar esse bônus. Sua categoria é Utilidade; não aplicar bônus de categoria Poder/Acumulador à cura direta por classificá-la automaticamente como dano/cura.

Respeitar as origens: passiva do Vampiro só multiplica regeneração natural; não multiplica a cura imediata. Curandeiro mantém seu modificador próprio de cura de habilidades, sujeito à conciliação com a classe. Fantasma pode lançar Cura com animação/custo/recarga mas sem recuperar Vida/Energia; o bônus de regeneração de Vida não vira regeneração de Energia. Monge recupera primeiro o comprometido, conforme o plano central. Composição exata da regeneração racial com o bônus evoluído precisa da conciliação técnica abaixo.

## Recarga por Vontade — fórmula aprovada

`recarga após Vontade = base × 100 / (100 + max(0, Vontade efetiva − 10))`

Aplica às duas categorias. Base em Vontade 10; abaixo de 10 não há penalidade adicional de recarga, embora reserva/regeneração sejam menores. Ganhos continuam acima de 100, com retorno percentual decrescente. Não substituir por tabela antiga, redução linear ou teto novo não aprovado.

| Vontade | Redução aproximada | Base de 12s após Vontade |
| ---: | ---: | ---: |
| 10 | 0% | 12s |
| 20 | 9,09% | 10,91s |
| 40 | 23,08% | 9,23s |
| 60 | 33,33% | 8s |
| 100 | 47,37% | 6,32s |
| 200 | 65,52% | 4,14s |

Números da tabela são exemplos analíticos arredondados para consulta, não regra de arredondamento dos cálculos nem promessa de balanceamento em runs. Custos fixos dão restrição especialmente inicial; Energia fica abundante com Vontade e equipamentos, portanto recarga é o controle principal de frequência. Evolução não aumenta custos.

## Conciliação técnica antes de implementar — não reabre a tabela aprovada

O **design inicial das dez habilidades está fechado nesta rodada**. Implementação e equilíbrio em partidas reais não foram executados. Restam bordas/composição que devem ser explicitadas ao preparar a implementação, sem preencher silenciosamente lacunas:

1. **Acumulador e recarga mínima:** a Principal registra −20 pontos percentuais por repetição adicional de Utilidade; categoria Poder ganha +20% da potência original por repetição. Aplicar a lista aprovada desta frente, principalmente Cura em Utilidade e Prisão em Poder. Composição proposta na conversa: multiplicar recarga após Vontade pelo fator de Utilidade e depois pelo racial 0,90 do Esqueleto, com mínimo 0,5s. A fórmula de Vontade e tabela foram aprovadas; o piso de 0,5s e instante de fixar a recarga devem ser confirmados expressamente na especificação, pois o plano central ainda os marca como sugestão. Não transformar redução de 100% em chamadas ilimitadas no mesmo instante.
2. **Amostragem:** versão normal/evoluída fica definida ao lançar, como no plano central. Proposta anterior do assistente de guardar também Poder/recarga no lançamento, preservando os efeitos após trocar equipamento, deve ser alinhada com os multiplicadores dinâmicos (Fúria), classes e título. Não tratar recomendação não confirmada como nova regra aprovada.
3. **Gelo e eventos:** especificar o que conta como um golpe para retirar 1s: ataque com físico + componentes elementais não deve ser contado acidentalmente como vários por arquitetura interna. Definir interação com pulsos, dano zero, morte no estilhaçamento, expiração natural normal, ordem entre golpe/estilhaçamento e reaplicação no mesmo tick. Dano de estilhaçamento não pode recursivamente quebrar a própria prisão ou danificar outra vez um alvo morto.
4. **Gancho:** confirmar destino registrado no impacto versus herói móvel, duração proporcional em distância curta, bloqueio de ações durante arraste e stun quando obstáculo termina o puxão. A intenção de movimento visível e stun evoluído após puxar já está definida.
5. **Poças:** sem soma de dano e prazo por alvo estão aprovados. Definir qual potência prevalece se poças que realmente afetaram o mesmo alvo vierem de Poder/versão diferentes; preservar ausência de pulsos extras e não usar prazo global de todas as poças lançadas.
6. **Regeneração da Cura:** fechar composição exata com Vampiro e modificadores futuros, sem confundir +50% relativo com +50 pontos percentuais. Proposta da conversa foi multiplicar regeneração efetiva, mas a tabela final confirma somente o fator 1,5 por 5s; não multiplicar o efeito extra pelo bônus de cura imediata do Curandeiro sem regra própria.
7. **Orbes off:** ao implementar, preservar código/arte/fontes e compatibilidade com itens/slots, mas retirar da oferta/uso/catalogação ativa conforme fluxo aprovado; decidir tratamento de referências legadas sem rerrolar itens ou apagar dados por conveniência.
8. **Acesso inicial e verificação:** disponibilidade inicial de habilidade útil para build de Poder depende de raças/classes/loot e ainda é tema do conjunto. Simular após integração: início/meio/fim, Vontade alta, Acumulador, Gelo reaplicado, Pele permanente, Cura/Monge/Fantasma e 50 Poder via equipamento. Não afirmar equilíbrio validado até 50 só porque o planejamento foi aceito.

## Registro e entrega

Somente documentos desta worktree são alterados nesta tarefa. Principal e Frente 3 apenas consultadas. Fonte central não editada; nenhuma mensagem/despacho para outra conversa, subagente, navegador, alteração de gameplay, commit, integração ou push. A Principal deve consolidar esta entrega quando solicitada, preservando a distinção entre design fechado, bordas técnicas e código existente. Backup/evidências e próximo passo em STATUS_FRENTE.md e REVISAO_OPERACIONAL.md.
