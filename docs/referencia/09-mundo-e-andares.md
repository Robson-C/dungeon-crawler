## Prioridade de conteúdo — 07/12/2026

Pool ativo:24tipos/andares1–50;51+usa cinco tipos legados. Repetição aceita temporariamente pelo usuário; continuidade/conteúdo novo depois de estabilizar o balanceamento, com sons antes de novos inimigos. [Decisão](../planejamento/PROXIMOS_FLUXOS_20261207.md#4-conteúdo-e-áudio--prioridade-revista). Não alterar pool ou curva por este registro.

# Mundo, geração e transição de andares

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Escala e representação

O mapa mede56×56unidades. Uma unidade corresponde a uma célula, ou16coordenadas internas; o mundo mantém896×896coordenadas internas. Textos de distância, raio e velocidade usam unidades do mapa; conversão=valorInterno/16, com vírgula decimal e frações preservadas. Exemplos:80→5unidades,120→7,5unidades e80/s→5unidades/s. Jogador: raio0,3125unidade (5internas), velocidade4,5unidades/s (72internas/s). Aproximação do ataque:1,125unidade (18internas), sem representar toda a varredura da espada. Câmera/zoom não mudam essa escala. A posição do ator representa apoio/pés; efeitos podem usar origem de corpo deslocada. A mudança de apresentação não altera coordenadas, colisões ou distâncias reais.

## Geração e seed

startRun obtém seed de 32 bits via crypto. generateFloor combina seed/andar e usa RNG congruente local; compõe layout, população, aparência, baús e chefe. Estilos halls/junction/open/organic combinam partição e máscaras de salas/passagens. Há implementação antiga comentada de carveLayout no mesmo arquivo: não documentá-la como ativa.

fillThinIslands trata regiões estreitas; spawn requer área válida. Escada procura pouso 5×5 com anel de piso e distância de caminho além da região inicial protegida. Comuns ficam afastados do spawn/escada e entre si. Baús/chefe validam espaço/rota e usam RNG próprio. Layouts incapazes de acomodar a população e o chefe são tentados novamente no mesmo fluxo.

Seed reproduz geometria/composição sob a mesma versão, não loot, dano ou partida inteira. Aparência também deriva seed/andar. Mudança de algoritmo muda resultado de seed conhecida.

## Navegação e descida

Clique vira ordem de mover/atacar/recolher/abrir, com precedência na [interface](11-interface-e-controles.md). findPlayerPath encontra rota; validação/encurtamento considera piso, baús e ocupação. Alvo movido/bloqueio pode recalcular com intervalo limitado; inalcançável cancela e avisa. Destino válido não permite atravessar obstáculo no trajeto.

O [pouso de itens](06-itens-e-equipamentos.md#drop-baús-e-coleta) mantém uma célula de margem em volta da área de descida. A preferência pelo lado do jogador vale no lançamento. O caminho do personagem continua livre para passar pela escada.

Entrar no retângulo da escada executa enterFloor(depth+1), sem exigir mortes/missão/confirmação. Substitui floor, reposiciona no spawn, limpa mira/efeitos locais/ordens/golpes/números. Conserva personagem, atributos, recursos, inventário, XP, dívidas/passivas e recargas conforme regras de habilidade. Não conserva o andar anterior como destino de retorno.

## Câmera e minimapa

updateCamera acompanha jogador; drawMinimap desenha a partir do piso e da aparência. Não gera outro mundo. O código percorre todo floor.tiles e marca escada/jogador sem consultar células visitadas: não há filtro de descoberta nesse desenho. A aparência nativa não foi conferida. Exemplo: descer de mochila cheia mantém a mochila, mas deixa os objetos do andar anterior inacessíveis. Não há andares anteriores mantidos no fluxo para voltar depois.

## Fronteiras entre andar e run

| Dado/efeito | Ao descer | Ao iniciar nova run |
| --- | --- | --- |
| Mapa, inimigos/baús e objetos no chão | Substituídos; não há retorno | Gerados pela nova seed |
| Herói, XP/nível/pontos, equipamentos e saldo | Preservados | Reiniciados; apenas título selecionado/perfil externo permanece |
| Vida/Energia e dívida do Monge | Preservadas, sem cura de descida | Recursos cheios, dívida vazia |
| Sobrevida/contador do Robô | Estado do ator permanece | Inicializados pelo startRun |
| Mira, ordem, golpe e números | Limpos | Limpos |
| Poças, projéteis, Orbes e Isca | Limpos por clearFloor | Limpos |
| Pele de Ferro e recargas | Preservadas com seus prazos em gameTime | Reiniciadas |

Descer pode evitar um inimigo, mas não elimina a dívida já comprometida no ator. A regeneração continua na próxima simulação, não existe cura gratuita ao pisar na escada. Pausa de nível mantém efeitos/cooldowns porque o relógio para, não por mudar de andar.

Colisão usa chão, baús e corpos conforme cada consulta. Caminho do herói, trajeto de projétil, visibilidade e pouso de item não são a mesma validação; não deduzir uma regra de alcance apenas do desenho. Seed do mapa e fluxos próprios de composição/XP/patrulha não substituem Math.random do loot/dano. Dois jogos com mesmo mapa não garantem os mesmos itens ou resultados.

O pool 1–50 foi integrado da Frente 2. A geometria/posições e contagens continuam pelo mesmo gerador; muda a composição dos encontros, separada da seed geométrica. Acima do 50, volta ao pool legado de cinco tipos; curva infinita equilibrada e recombinação futura continuam pendentes.

## Fontes e cobertura disponível

- [game.js](../../game.js): world, tileSize, carveLayout, partitionFloor, generateFloor, populateFloor, findPlayerPath, enterFloor e drawMinimap.
- [chests.js](../../chests.js): createFloorChests e chestBlocksPath.
- [floor-boss.js](../../floor-boss.js): createFloorBoss e stairsRemainAccessible.

Testes relacionados (execuções da integração atual discriminadas no parecer): [controles-mouse.cjs](../../validation/controles-mouse.cjs), [coleta-automatica.cjs](../../validation/coleta-automatica.cjs), [baus.cjs](../../validation/baus.cjs), [chefe-andar.cjs](../../validation/chefe-andar.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.
