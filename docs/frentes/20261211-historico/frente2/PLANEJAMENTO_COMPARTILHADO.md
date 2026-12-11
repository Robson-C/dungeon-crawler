# Chaos Crawl — planejamento comum das três frentes

> **Estado local posterior — Frente 2, 02/12/2026:** pool funcional autorizada e aplicada nesta worktree; validação em fechamento. Ver [POOL_FUNCIONAL.md](docs/inimigos/POOL_FUNCIONAL.md) e STATUS_FRENTE.md. Este registro local não altera a fonte central nem declara integração/publicação. Os trechos de cinco tipos ativos abaixo conservam o snapshot anterior.

> Entrega posterior desta Frente 2, 02/12/2026: [PLANO_HABILIDADES.md](PLANO_HABILIDADES.md) contém o balanceamento inicial aprovado das habilidades e fórmula de recarga por Vontade. Este arquivo continua SNAPSHOT local; a fonte central na Principal foi apenas consultada e aguarda consolidação por ela. O novo documento desta frente prevalece sobre sugestões antigas de habilidade nesta cópia, sem atualizar automaticamente classes/raças ou código.

Revisão de 02/12/2026. Consolidado por pedido do usuário para que Principal, Frente 2 e Frente 3 consultem a mesma direção e acompanhem as implementações umas das outras. **Planejamento não é autorização para implementar.** Nenhuma tarefa nova foi atribuída por esta sincronização documental.

## Onde consultar a versão vigente

Fonte central nesta máquina: `C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/PLANEJAMENTO_COMPARTILHADO.md`.

As três worktrees recebem uma cópia nesta data. As cópias das Frentes 2/3 são snapshots: antes de trabalhar, ler a fonte central, seus documentos detalhados e os três arquivos de status abaixo. Não presumir que a cópia local ou a transcrição de outra conversa está atualizada. Mudança posterior na fonte central não copia automaticamente código ou documentos entre worktrees. Em outro host, localizar a Principal por `git worktree list` e conferir os caminhos; se a fonte estiver inacessível, declarar a limitação, não fingir sincronização.

| Frente | Branch | Pasta e status vivo |
| --- | --- | --- |
| Principal | `master` | `C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/STATUS_FRENTE.md` |
| Frente 2 | `codex/chaos-frente-2` | `C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/STATUS_FRENTE.md` |
| Frente 3 | `codex/chaos-frente-3` | `C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler/STATUS_FRENTE.md` |

Cada conversa escreve seu próprio status e revisão operacional; lê os demais sem editá-los. A Principal atualiza a referência central por pedido do usuário. Esta sincronização foi autorizada expressamente para escrever os documentos das três cópias; não é permissão geral para editar código de outra frente.

## Como distribuir e acompanhar trabalho

1. Ler o plano central, os três status e a revisão operacional local; conferir raiz, branch e estado Git. Consultar também os arquivos reais antes de afirmar que algo está aplicado.
2. O usuário escolhe a tarefa de cada conversa. Sem atribuição e aprovação do escopo, permanecer disponível; não criar subagentes, despachar tarefas ou iniciar implementação a partir do backlog.
3. Ao iniciar tarefa autorizada, atualizar o próprio `STATUS_FRENTE.md`: escopo, autorização, arquivos previstos, dependências e base. Se outra frente já trabalha na mesma área, esclarecer a divisão antes de editar.
4. Ao concluir ou interromper, registrar estado real, arquivos alterados, testes realmente executados, limitações, backup/reversão, próximo passo e se há código ainda sem commit. Atualizar também a própria revisão operacional.
5. Distinguir estados: **planejado**, **em andamento**, **implementado na origem**, **validado localmente**, **integrado na Principal** e **publicado**. Não afirmar integração/publicação só porque os documentos foram copiados.
6. Antes de depender de uma implementação de outra frente, conferir status, versão e arquivos. Se só existe na origem, solicitar integração/sincronização ao usuário; não copiar silenciosamente. Conflitos de integração continuam exigindo decisão humana.
7. As outras conversas descobrem avanços ao consultar os status. Não há watcher, notificação, mensagem automática, sincronização de código ou processo em segundo plano. Atualizações de status são parte da continuidade da tarefa autorizada, não novas implementações.

## Estado real na criação deste registro

- As três branches estão em `6ecff3d5d2bd60a9339a3f1d2e1b5ac896ab253c`, mas **as cópias de trabalho não são iguais**.
- Base comum implementada: sete raças, sete classes, 49 combinações, 75 itens/25 armas, onze habilidades, trinta títulos, cinco tipos ativos de inimigos; há outras dezesseis artes/animações de inimigos em prévias.
- Somente na Principal, depois da última sincronização de código: reforja funcional do Ferreiro; simulação em segundo plano com pausa apenas na distribuição de atributos; três Naturais com arte/animações em prévia. São alterações locais ainda sem commit/push nesta conferência.
- Na Principal há arte/animações para 24 tipos; nas Frentes 2/3 permanecem 21 tipos com arte, até futura sincronização própria. Os 24 tipos já estão registrados nas três; somente cinco são ativos.
- As Frentes 2/3 não tinham código novo pendente na conferência de 02/12; suas diferenças eram registros de continuidade da sincronização anterior. Esta operação distribui planejamento, não transfere as implementações acima.
- Código ainda usa Intelecto, bônus antigos de origem, Energia com regeneração anterior e sete raças/classes. Tabelas futuras abaixo não descrevem a versão jogável atual.

## Direção e ordem de planejamento

Hack and slash de combate simples e padronizado, morte permanente, runs diferentes, partidas curtas ou busca de recorde de profundidade. Não acrescentar cadência racial, crítico ou alcance de arma para resolver identidade. Raças definem natureza/passivas; classes definem estilos, sem obrigar habilidade fixa para todas.

Ordem mais recente do usuário: **raças → classes → equilíbrio das habilidades e evoluções → atributos/efeitos/crescimento dos monstros → equipamentos**, revisitando dependências quando necessário. O pool já foi delineado. A ordem anterior de ajustar habilidades antes das origens foi superada: o usuário pediu primeiro fechar raças/classes. Planejar o conjunto antes de iniciar implementação, que exige escopo próprio aprovado.

## Quatro atributos — direção alinhada, sem implementação

| Atributo | Identidade |
| --- | --- |
| Força | Dano bruto dos básicos, matar rápido |
| Vigor | Vida, regeneração e contribuição para Armadura; tank pode vencer lentamente por desgaste |
| Vontade | Energia, regeneração e redução de recarga; sequências frequentes de habilidades |
| Poder | Substitui Intelecto; potência de habilidades físicas, mágicas e suporte; evolução com 50 |

Referência humana: 10 nos quatro atributos e 10 Armadura, soma 50, resistências zero. Vida = Vigor × 10 e Energia = Vontade × 10, salvo passivas raciais explícitas. Dois pontos por nível continuam referência. Não obrigar builds defensivas a matar tão rápido quanto ofensivas; arma e efeitos elementais ajudam no desgaste. Não deixar regeneração de monstros neutralizar todo o dano de uma build defensiva.

Preservar a curva de regeneração atual da Vida e usar a mesma na Energia, com Vontade em lugar de Vigor: `taxa/s = 0,05 × (min(100, max(0, atributo))/100)^0,2`. Recuperação usa máximo efetivo do recurso, tempo e bônus próprios; frações internas e pulsos de 0,5s preservados. Teto normal da taxa: 5%/s. Vampiro multiplica a recuperação de Vida depois desse teto, chegando a 7,5%/s. Não adotar a antiga sugestão de regeneração linear.

Teto planejado de redução: 75% para físico por Armadura e 75% por resistência elemental. Referência física `30/(30+Armadura)`, chegando ao teto em 90. Cada parcela usa somente sua defesa correspondente. Resistências negativas possíveis. Piso de dano e interações defensivas ainda precisam de fechamento.

**Coeficientes provisórios, não aprovados como números finais:** sugestão de Armadura extra `(Vigor−10)/5`, com piso zero; sugestão de redução de recarga por Vontade em 0/10/20/25/30% nos valores 10/20/40/60/100, aproximando-se de 40%. A fórmula e composição ainda serão definidas. Os valores raciais de Armadura abaixo são totais iniciais: não acrescentar de novo uma parcela de Vigor já incluída.

Detalhes e histórico em [ATRIBUTOS_E_TEMPO.md](ATRIBUTOS_E_TEMPO.md). Esta consolidação prevalece quando corrigir as propostas anteriores.

## Dez raças — balanceamento inicial aceito para planejamento

O usuário aceitou esta rodada como boa base inicial. Não houve simulação completa de equilíbrio. A soma não é equivalência exata de força: atributos têm peso médio, resistências médio-alto, habilidade inicial médio-baixo e passivas exclusivas alto. Custos devem ser explícitos; Humano é a referência sem concessões. Alienígena permanece apenas possibilidade, sem aprovação.

| Raça | Força | Poder | Vigor | Vontade | Armadura | Soma | Vida inicial | Energia inicial |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Humano | 10 | 10 | 10 | 10 | 10 | 50 | 100 | 100 |
| Dragão | 11 | 14 | 8 | 8 | 7 | 48 | 80 | 80 |
| Esqueleto | 10 | 9 | 8 | 14 | 6 | 47 | 80 | 140 |
| Vampiro | 10 | 10 | 10 | 9 | 5 | 44 | 100 | 90 |
| Goblin | 10 | 9 | 9 | 10 | 7 | 45 | 90 | 100 |
| Fantasma | 9 | 9 | 10 | 10 | 6 | 44 | — | 200 |
| Demônio | 10 | 10 | 9 | 9 | 7 | 45 | 90 | 90 |
| Robô | 11 | 8 | 10 | 8 | 11 | 48 | 100 | 80 |
| Anomalia | 10 | 10 | 10 | 10 | 8 | 48 | 100 | 100 |
| Boneco de Neve | 8 | 10 | 11 | 9 | 8 | 46 | 110 | 90 |

| Raça | Fogo | Gelo | Veneno | Elétrica |
| --- | ---: | ---: | ---: | ---: |
| Humano | 0 | 0 | 0 | 0 |
| Dragão | 0 | 0 | 0 | 0 |
| Esqueleto | −15 | 0 | 20 | 0 |
| Vampiro | 0 | 0 | 0 | 0 |
| Goblin | 0 | 0 | 0 | 0 |
| Fantasma | 0 | 0 | 0 | 0 |
| Demônio | 30 | −25 | 0 | 0 |
| Robô | −20 | 0 | 0 | 25 |
| Anomalia | 0 | 0 | 0 | 0 |
| Boneco de Neve | −30 | 30 | 0 | 0 |

Resistências são pontos percentuais, mostrados sem símbolo de porcentagem no painel. Habilidade inicial: Sopro de Fogo para Dragão, Prisão de Gelo existente para Boneco de Neve; nenhuma para as outras oito nesta proposta. Demônio perde Pele de Ferro racial, Fantasma perde Isca como definição obrigatória. Nome futuro Dragão corresponde ao Dracônico atual, não é uma décima primeira raça.

### Regras raciais e custos

- **Humano:** neutro; sem bônus, penalidade ou passiva especial.
- **Dragão:** +1 Força e +4 Poder; paga −2 Vigor, −2 Vontade e −3 Armadura; Sopro inicial. Não somar outro multiplicador racial de potência sem nova decisão.
- **Esqueleto:** +4 Vontade, resistência a veneno 20 e recargas raciais 10% menores; paga −1 Poder, −2 Vigor, −4 Armadura e fogo −15. Proposta de composição: multiplicar por 0,90 a recarga restante depois de Vontade, sem subtrair dez pontos percentuais. Conferir com fórmula final.
- **Vampiro:** +50% regeneração natural de Vida, podendo ultrapassar o teto normal; paga −1 Vontade e −5 Armadura. Não multiplica Cura nem Energia.
- **Goblin:** sétimo slot aceitando um anel ou colar adicional; concede atributos e disponibiliza a habilidade do item, sem criar slot de habilidade. Paga −1 Poder, −1 Vigor e −3 Armadura. Sugestões anteriores de velocidade de ataque/aprender habilidades por sacrifício foram superadas.
- **Fantasma:** converte toda a Vida máxima que teria em Energia. Reserva = máximo de Vida derivado de Vigor e bônus + máximo normal de Energia. Exemplo 10 Vigor/10 Vontade = 200 Energia; não é bônus fixo de 100 nem Vontade × 20. Vigor continua valendo para reserva e Armadura, mas não há regeneração de Vida. Só regenera Energia pela Vontade, sobre a reserva unificada; dano pós-defesa e custos de habilidades consomem a mesma reserva, zero causa morte. Paga −1 Força, −1 Poder e −4 Armadura. Barra de Vida cinza/inativa e Energia dourada. Conversão de Cura, custos que esgotam a reserva e outras interações precisam de decisão antes de implementar; não improvisar um exploit de recarregar a própria habilidade.
- **Demônio:** cada básico conectado acrescenta fogo bruto `(Força + Poder) × 0,20 × aleatório entre 0,70 e 1,30`, usando atributos efetivos. Com 10/10, média 4 e intervalo 2,8–5,2; frações internas preservadas e números visíveis para baixo. Independe do dano da arma; soma ao fogo dos itens antes da resistência, sem recursão. Paga −1 Vigor, −1 Vontade e −3 Armadura; fogo 30 e gelo −25, elétrica zero. Não penalizar Força/Poder para financiar essa passiva. A fórmula antiga de porcentagem do dano físico foi substituída.
- **Robô:** a cada três ataques básicos acertados, o terceiro acrescenta raio de 45% da parcela física bruta daquele ataque. Conta ataques, não componentes elementais; habilidades e descarga não carregam contador. +1 Força/+1 Armadura; paga −2 Poder/−2 Vontade; elétrica 25 e fogo −20. Reset, troca de alvo e outras bordas do contador ainda serão especificados.
- **Anomalia:** soma componentes brutos imediatos do básico, converte para um entre físico/fogo/gelo/veneno/elétrico com chances iguais e só então aplica a defesa correspondente. Não adiciona dano por converter. Paga −2 Armadura e imprevisibilidade de enfrentar a resistência errada. Dano periódico independente, como o futuro veneno do Alquimista, não é convertido automaticamente.
- **Boneco de Neve:** capa separada de 10% da Vida máxima (11 iniciais), cinza; não somar ao máximo de Vida vermelho. Absorve o dano já calculado antes de atingir Vida, sem aplicar defesas novamente. Recompõe integralmente após três segundos consecutivos com Vida cheia, sem acumular camadas, guardar tempo antecipado ou renovar instantaneamente por já estar cheio. Recuperação da contagem ao perder/recuperar Vida segue esse requisito; conferir consumo parcial da capa na especificação. +1 Vigor; paga −2 Força, −1 Vontade e −2 Armadura; gelo 30/fogo −30; começa com Prisão de Gelo atual. Não criar habilidade nova. Futuro dano real pode ignorar Armadura mas ainda atingir a capa: apenas intenção, não implementar dano real nesta etapa.

### Textos curtos acordados para a criação

Não repetir os modificadores de atributos/resistências, pois já aparecem no painel grande.

| Raça | Descrição |
| --- | --- |
| Humano | Sem bônus ou penalidades raciais. |
| Dragão | Destrutivo, porém um pouco frágil. Começa com Sopro de Fogo. |
| Esqueleto | Sustentado pela Vontade, possui Energia abundante e recargas 10% menores. |
| Vampiro | Regenera Vida 50% mais rápido, podendo ultrapassar o limite de regeneração. |
| Goblin | Ganancioso e frágil. Pode equipar um anel ou colar adicional. |
| Fantasma | Sua Vida é convertida em Energia, usada para sobreviver e lançar habilidades. Morre ao zerá-la. |
| Demônio | Seus ataques básicos causam dano de fogo adicional baseado na soma de Força e Poder. |
| Robô | Acumula sobrecarga ao atacar. A cada terceiro acerto básico, descarrega essa energia no inimigo como dano elétrico adicional. |
| Anomalia | Um ser caótico cujos ataques básicos convertem todo o dano em físico ou qualquer elemento, aleatoriamente. |
| Boneco de Neve | Possui uma camada de gelo igual a 10% da Vida máxima, recomposta após 3s com Vida cheia. Começa com Prisão de Gelo. |

## Dez classes — direção proposta, números ainda não fechados

Sete classes existem no jogo; Estudioso, Monge e Acumulador são novas propostas. Os três nomes e funções foram trazidos pelo usuário para avaliação; não tratar análise do assistente como aprovação de implementação. Nenhum novo equilíbrio numérico das classes foi concluído.

| Classe | Identidade proposta | Regra/cuidado a fechar |
| --- | --- | --- |
| Aventureiro | Equilíbrio, bônus generalizados | Quais atributos/resistências e orçamento de vantagens/custos |
| Guardião | Proteção, Armadura adicional e Vontade reduzida | Manter relevância depois do teto; eventual Vida extra foi sugestão, não decisão |
| Berserker | Fúria: +1% dano por 1% Vida perdida, limitado a +50% | Novo teto ainda não aplicado; código atual chega perto de +100%. Definir recurso usado pelo Fantasma |
| Curandeiro | Sustentação: maior efetividade das curas | Hoje Cura fixa e dobro da cura de habilidades; proposta preserva identidade, números e interação com Fantasma a revisar |
| Ferreiro | Aperfeiçoamento por ressorteio de extras com sacrifício | Implementado aceita mesma categoria e raridade igual ou superior; texto novo trouxe mesma raridade. Essa divergência exige decisão, não restringir silenciosamente |
| Estudioso | Conhecimento: sexto slot de habilidade | Sem recarga independente para cópias da mesma habilidade; disponibilidade inicial e penalidades a planejar |
| Monge | Autocontrole: dano recebido gradualmente, com pendência visível na barra | Quanto/duração a definir; defesas calculadas uma vez; não apagar dívida em andar/menu nem reaplicar mitigação nos pulsos. Interações com morte, cura, capa e Fantasma pendentes |
| Acumulador | Concentração: equipamentos com habilidade repetida aumentam a potência dela | Bônus/número de cópias a definir. Sugestão: só equipados, a partir da segunda cópia, sem recargas novas ou Poder real para liberar evolução |
| Elementalista | Harmonia: dobra resistência dos equipamentos, impede resistência final negativa, Armadura reduzida | Composição exata e números a fechar; pode compensar fraqueza racial, como gelo do Demônio. Não confundir com proposta anterior de bônus ofensivo elemental |
| Alquimista | Toxicidade: básicos aplicam veneno, resistência natural e Frasco inicial; dano básico reduzido | Veneno 2s, pulsa a cada 0,5s; renova duração sem acumular ou reiniciar próximo pulso, independente da poça. Potência, atualização e redução do básico pendentes. Bônus antigo de +50% duração de poções não foi confirmado junto deste novo pacote |

Com dez raças e dez classes, alvo futuro de 100 combinações e 3.000 com trinta títulos. Não afirmar que já existem no jogo. Raças/classes neutras não precisam de habilidade fixa; acesso cedo a ferramenta útil para Poder continua pendência.

## Pool e ritmo dos inimigos

Plano detalhado dos cinquenta andares em [docs/inimigos/FAMILIAS_E_TIPOS.md](docs/inimigos/FAMILIAS_E_TIPOS.md). Fonte mais atual é o arquivo na Principal; cópias foram distribuídas hoje. São seis famílias/24 tipos; todos apresentados até o 40 e recombinados em 41–50. Linhas elegíveis de dois a quatro tipos, referência atual 8–15 comuns e um chefe opcional; nenhuma mudança de spawn aplicada.

Reservas de estreia de um ou dois exemplares, pesos 60/40, 50/30/20 ou 40/30/20/10 e alternância de predominância por seed são hipóteses documentadas. Pesos finais, proteção da estreia contra chefe e distribuição espacial aguardam atributos/comportamentos. Não há chefe obrigatório, história ou requisito de limpar o andar para descer.

Direção de ritmo: inimigo simples tardio por volta de 5–8 básicos para uma build adequada; resistente 9–12 como hipótese a testar. Habilidades/sinergias podem acelerar; tank pode demorar. Crescimento também pelo perigo e combinação dos encontros. Não usar somente HP ou regeneração para criar dificuldade. A arte elemental não implica efeitos já implementados.

## Habilidades, itens e demais pendências

- Poder 50: evolução automática fixa por habilidade, valor total com itens, sem gastar pontos/ramificações nesta versão simples. Próximos usos retornam ao normal se cair abaixo; efeito já lançado mantém versão da ativação. Potência segue crescendo além de 50. Onze ideias de evolução em ATRIBUTOS_E_TEMPO.md são rascunhos; detalhes foram adiados até o equilíbrio após raças/classes.
- Planejar custo, cadência, potência por Poder e acesso inicial antes de implementar. Não fazer migração cega de Intelecto ou transformar todo bônus de potência em atributo Poder real.
- Incendiar e Corrosão são ideias anteriores: Corrosão foi descrita como −50% regeneração e −10% Força. Duração, custo, acúmulo e implementação não fechados.
- Monstros: definir perfis/elementos/habilidades, curva de dano/defesa/regen e diferenças dentro do pool após bases do herói. Modelo compartilhado de atributos não exige que todas as criaturas tenham a mesma resistência relativa.
- Equipamentos: revisar por último crescimento, raridade, extras, oferta de habilidades e loot contra progressão de explorador e jogador que desce cedo. Não corrigir uma curva impossível de monstros só inflando itens.
- Além do 50: reutilizar biblioteca sem reset de dificuldade; não há fórmula de equilíbrio infinito aprovada. Aplicativo é possibilidade posterior, sem plataforma escolhida.

## Estados e limitações

Aceito como planejamento: direção dos atributos, marco 50 Poder, teto 75%, última rodada numérica racial e descrições revisadas. Proposto a calibrar: coeficientes dos atributos, classes, detalhes de evoluções, pesos do pool, curvas de monstros/itens e interações especiais listadas acima. Implementado é o que consta nos status/revisões e nos arquivos, não esta tabela futura.

Código e arte não foram sincronizados nesta operação documental. Sem commit/push, tarefa delegada, subagente, controle do PC ou mensagens automáticas. Antes de distribuir implementação, conferir dependências e solicitar escopo próprio, preservando as regras de aprovação e integração do projeto.
