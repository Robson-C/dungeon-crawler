# Diagnóstico de combate até o andar 50

13/12/2026 · Principal local · P-DIAGNOSTICO-50-20261213 · base 1439160 com as edições locais presentes. Estudo autorizado após proposta de simular quatro distribuições de pontos. Não houve edição do jogo, alteração dos parâmetros de combate, integração da Frente 2 ou publicação.

## O que merece o primeiro teste

O maior desequilíbrio observado foi a combinação de Vida máxima, Armadura e regeneração quando os dois pontos de todo nível vão para Vigor. Com exploração completa, essa distribuição terminou as 56 séries de cinco adversários no andar 50 com, em média, 94,3% do recurso vital. A distribuição equilibrada venceu 42 dessas séries e reteve 52,0% nas vitórias. A especialização defensiva demorou quase o dobro para vencer.

Exemplo da semente 42, andar 50, Humano Aventureiro especializado em Vigor. O herói tinha 1.440 de Vida e recuperava 72 por segundo. O golem de magma comum infligia aproximadamente 69,77 a cada 1,2 segundo. Nesse intervalo a recuperação potencial média era 86,4. Os pulsos chegam a cada meio segundo e só repõem o que falta.

| Andar | Vigor com regeneração suficiente para compensar um inimigo comum | Vigor vivo aos 60 s sem revidar | Golpes básicos para matar com pontos equilibrados | Segundos para matar com pontos equilibrados e habilidades |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0% | 0% | 4,31 | 2,22 |
| 15 | 14,9% | 51,8% | 3,76 | 0,88 |
| 30 | 47,6% | 100% | 5,27 | 1,61 |
| 50 | 65,5% | 96,4% | 6,23 | 1,73 |

Nos quatro andares acima a distribuição equilibrada venceu todos os duelos individuais com inimigos comuns na rota completa. A composição das famílias muda por andar. As diferenças entre andares refletem tanto essa troca quanto o crescimento numérico.

## Andar 50 após exploração completa

| Pontos | Comum vencido só com básicos | Golpes nas vitórias | Comum vencido com habilidades | Chefe vencido com habilidades | Séries completas | Tempo de combate nas séries vencidas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Força | 162/168 | 3,65 | 166/168 | 42/56 | 25/56 | 8,03 s |
| Poder | 99/168 | 8,10 | 167/168 | 38/56 | 13/56 | 6,89 s |
| Vigor | 168/168 | 9,04 | 168/168 | 56/56 | 56/56 | 19,82 s |
| Equilibrado | 168/168 | 6,23 | 168/168 | 56/56 | 42/56 | 10,87 s |

Poder matou o primeiro inimigo antes da primeira resposta em 44,0% dos duelos comuns com habilidades. Seu desempenho caiu em séries. O teste favorece quem aceita trocas corpo a corpo e penaliza quem precisa manter distância ou esperar a recarga. O tempo entre as séries vencedoras tem viés de seleção, sobretudo para Poder, que só completou 13 séries. O estudo não isola o efeito de uma habilidade específica.

| Origem | Séries vencidas com Força | Poder | Vigor | Equilibrado |
| --- | ---: | ---: | ---: | ---: |
| Humano · Aventureiro | 5 | 2 | 8 | 5 |
| Dragão · Elementalista | 1 | 2 | 8 | 5 |
| Vampiro · Guardião | 4 | 2 | 8 | 7 |
| Robô · Berserker | 5 | 2 | 8 | 8 |
| Demônio · Alquimista | 4 | 2 | 8 | 5 |
| Goblin · Acumulador | 4 | 2 | 8 | 5 |
| Fantasma · Estudioso | 2 | 1 | 8 | 7 |

Cada célula reúne oito sementes. Os pares de raça e classe foram mantidos juntos. A amostra não permite determinar uma classificação independente das raças ou classes.

## Exploração e equipamentos

| Rota | Abates por andar | Itens oferecidos por andar | Nível médio ao entrar no 15 / 30 / 50 | Nível médio da arma no 50 |
| --- | ---: | ---: | --- | ---: |
| Completa | 12,47 | 9,04 | 15,75 / 30,88 / 51,00 | 48,88 |
| Rápida | 3,25 | 1,84 | 9,13 / 23,00 / 42,25 | 41,38 |

A rota rápida completou 7, 1, 55 e 15 séries de 56 no andar 50, respectivamente para Força, Poder, Vigor e equilíbrio. A diferença envolve tanto XP quanto oportunidades de equipamento. A rota completa ficou próxima de um nível por andar.

## Hipótese para testar depois

Comparar a versão atual com regeneração de Vida do herói temporariamente reduzida a 60% da taxa habitual após receber dano. Preservar recuperação fora de combate, Energia, inimigos e bônus relativo do Vampiro. Definir duração e condição para dano contínuo antes de qualquer implementação.

Conta de sensibilidade sobre os mesmos golpes do andar 50 com Vigor e exploração completa. Multiplicando apenas a taxa de Vida por 0,60, mantendo a Energia do Fantasma, a fração em que a recuperação média cobre o golpe passaria de 65,5% para 11,3%. Entre os heróis que usam Vida, de 74,3% para 11,1%. Vampiro Guardião passaria de 100% a 20,8%. Fantasma Estudioso permanece em 12,5%. Este cálculo compara taxas em exposição constante. A sobrevivência com uma penalidade temporária ainda precisa ser simulada.

## Protocolo reproduzível

1. Executar na raiz `node validation/diagnostico-50.cjs`, depois `node validation/diagnostico-50.cjs --series` e por último `node validation/diagnostico-50.cjs --report`. O ensaio usa o carregamento leve de `validation/catalogo-idiomas.cjs` com DOM simulado e perfil descartável. A falta de FontFaceSet no ambiente não afeta os cálculos. Dados brutos ficam na área privada do Git em `codex-evidence/P-DIAGNOSTICO-50-20261213`. [Dados agregados](dados.json) incluem os onze andares de medição e o detalhe de cada origem no 50. O modo `--smoke` reproduziu todas as 2.464 linhas da primeira semente após incluir o ensaio de séries.
2. Oito sementes, 400 mapas distintos por par semente/andar, quatro distribuições, sete origens e duas rotas, totalizando 448 progressões condicionais. A rota completa considera todos os abates, chefe e baús. A rápida projeta um quarto dos comuns arredondado para cima, cada baú com 25% de chance e nenhum chefe. O código real gera perfis, XP por diferença de nível, equipamentos e habilidades. O ensaio usa fluxos aleatórios próprios reproduzíveis e os mesmos sorteios entre distribuições. O XP e os itens de um andar entram na fotografia do seguinte. As mortes dos ensaios independentes não interrompem a projeção. Não há estimativa da chance de chegar ao andar 50.
3. Sem títulos ou reforja. Os pontos puros vão todos para o mesmo atributo. Equilíbrio alterna Força, Vigor, Poder e Vontade. Equipamento escolhido por uma pontuação única descrita em `score` no ensaio. Inclui valor fixo de cinco para uma das oito habilidades ofensivas usadas. A política pode deixar passar uma combinação melhor e não otimiza cada especialização. Mantém o acessório adicional do Goblin.
4. Nos andares 1, 5, 10, 15, 20, 25, 30, 35, 40, 45 e 50, três comuns sorteados e o chefe de cada mapa. São 19.712 cenários, cada um com básico, básico com habilidades e resistência sem revidar. Foram amostrados 18 tipos de inimigo. Os casos compartilham mapas, portanto não são observações independentes. Os chefes são isolados na entrada do andar para comparar origens.
5. Alvo parado e alcançável, sem esquiva, aliados, grupos, obstáculos, cura ativa, buffs ou controle voluntário de distância. Passos de 50 ms, primeiro básico após 150 ms, intervalo de 700 ms, primeira resposta aos 400 ms e demais a cada 1,2 s. Ataques e defesas usam os cálculos do jogo. A mira é ideal e a agenda de acertos é simulada. Os lançamentos usam as funções reais e a ordem Sopro, Corrente, Circular, Duplo, Prisão, Bola de Neve, Frasco e Aura se disponíveis, com 250 ms entre tentativas bem-sucedidas. Um lançamento pode atrasar o básico. O modelo simplifica a resposta inimiga após congelamento. Todos os duelos começam com recursos e recargas disponíveis. Limite de 30 s por alvo, com 84 expirações no básico e 24 com habilidades, registradas como não vitórias. O teste defensivo mede até 60 s. O indicador de cobertura compara a regeneração por 1,2 s ao dano de uma resposta.
6. Nos andares 1, 15, 30 e 50, mais 1.792 séries de cinco comuns com um segundo de intervalo entre adversários. Conservam recursos e recargas. Descartam poças e projéteis da sala anterior. Sem XP, equipamento ou cura extra entre os cinco. Tempo de combate exclui os quatro intervalos. Para Fantasma, recurso vital significa Energia. O resultado descreve esse protocolo numérico e não substitui uma partida manual.

Para desfazer o estudo, retirar apenas o ensaio, o diretório deste relatório e as respectivas entradas de documentação. Nenhum arquivo carregado pelo jogo foi alterado.
