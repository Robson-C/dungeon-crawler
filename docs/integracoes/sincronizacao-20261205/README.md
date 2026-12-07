# Integração e sincronização das duas frentes — 05/12/2026

Estado: concluída: integração, validação e sincronização reversa realizadas nas duas cópias. Pedido explícito do usuário nesta conversa, sem publicação.

## Comparação e conciliação

Base Git 76fee4473b5abc149f717949411ddacdc630b4d8 mais hashes individuais de alinhamento de04/12/2026. Foram comparados arquivos rastreados e novos, incluindo alterações locais. Auditoria inicial:1469iguais,1425exclusivos da Principal,523exclusivos da Frente2 e8sobreposições. Metadados privados em .git/codex-evidence/sincronizacao-20261205; sem stash, reset, backup integral ou mudança de branch.

Importadas todas as entregas concluídas da Frente2: ajustes visuais do catálogo, fichas de habilidades, distância em unidades do mapa, pulso0,5s nas descrições, sete artes de armas com empunhaduras,75fontes/detalhes/cartões e tela Como jogar com7temas/17páginas. Artes rejeitadas e recibos anteriores permanecem documentos de produção, sem entrar como escolha ativa.

Preservados os29novos perfis da Principal (nove Goblins,dez Dragões e dez Esqueletos), seus atlas/fontes/prévias/testes e recuperação do Canvas após restauração. game.js combina ligação das instruções com limpeza/invalidação do Canvas; index.html combina módulos das raças, instruções e novo cabeçalho das habilidades. Documentação e README de testes conciliados conservando os dois históricos. Nenhuma divergência de intenção/funcionamento encontrada; quebrasCRLF/LF normalizadas durante a mesclagem. STATUS e revisão de cada frente preservam papel/histórico próprios.

## Verificação

Os100corpos foram registrados antes da integração, sem armas, em7200poses; fixture imutável em validation/fixtures/sincronizacao-20261205-corpos.json. O teste novo compara esses corpos e exercita25armas ×100origens ×8direções ×3estados (60000desenhos), além dos consumidores mundo/HUD/inventário.

As fixtures históricas de sprites continuam intactas. Sua espada de referência vem do commit76fee44 em memória por historicalShortSword no harness, sem guardar uma cópia antiga no disco. Somente a comparação histórica usa essa referência. Desenhos funcionais, contato das mãos e testes das armas continuam usando as25artes atuais, inclusive as sete importadas. Isso impede confundir uma troca intencional da espada com alteração indevida do personagem.

Passaram31verificações atuais na Principal:28da bateria (catalogo-49-integridade com recibo explícito de integração), Como jogar, catálogo completo e100origens/60000desenhos. Novas-armas passou70400poses/88registros de empunhadura/99sorteios/11transferências; Skeleton e Dragão26240desenhos cada; nove Goblins; origens/HUD61/recuperação/Isca/inventário contínuo/foco/bônus/pausa/recarga/fim da partida/combate. Sintaxe360scripts,89referências de scripts e103recursos HTML;2403arquivos de assets preservados segundo a origem responsável. Pranchas de armas e instruções inspecionadas.

A verificação histórica catalogo-49-integridade sem recibo falha corretamente contra arquivos anteriores à integração. Acrescentado modo --integration com hashes anteriores e posteriores de game.js/gameplay-art.js/index.html:158arquivos continuam estritamente iguais e3têm mudanças autorizadas e testes funcionais. As fixtures originais não foram substituídas. Primeira execução do teste novo usou contexto sem registro de chamadas; corrigido. Outra tentativa foi encerrada para retirar conversões desnecessárias de pixels em arrays por desenho, conservando todos os60000desenhos/asserts e leitura de pixels por origem. O harness deixa de decodificar796fontes/mestras/provas offline em memória, mantendo todos os atlas ativos; verificações de fontes continuam por arquivo. Instruções e catálogo repetidos após esse ajuste passaram. Duas falhas visuais históricas já documentadas (Human/Adventurer e Ice100) não são declaradas corrigidas nesta tarefa. [Resultados](validacao-principal.json). Canvas/DOM e composições não substituem navegador/playtest nativo; navegador interno estava indisponível nas duas frentes. Sem navegador externo, controle do PC, subagentes ou geração de novas artes nesta integração.

## Trabalho seguinte

Por pedido do usuário, Principal e Chaos Crawl2 poderão produzir sprites. Antes de cada nova produção, registrar raça/classes/arquivos reservados no próprio STATUS, consultar a outra frente e obter o escopo confirmado exigido pelo AGENTS. Esta integração não atribui uma nova raça/classe a nenhuma frente. Nenhuma sincronização automática durante a produção; pedidos explícitos de junte/importar fazem a próxima conciliação pela base sincronizada efetiva. Não sobrescrever produção em andamento da outra cópia.

## Fechamento da sincronização

1445arquivos foram copiados para a Frente2,1986já estavam iguais,2históricos próprios preservados. As fontes da Frente2 foram novamente conferidas antes da cópia: nenhuma edição concorrente perdida. Na Frente2 passaram efetivamente instruções, catálogo completo,100origens/60000desenhos e integridade dos49itens com recibo (quatro verificações). [Resultado local](validacao-frente2.json). A bateria31da Principal não é atribuída à Frente2. Sintaxe e diff-check com CRLF reconhecido passaram; tentativa de diff-check com autocrlf desativado produziu falsos avisos de CR, corrigida sem mudar arquivos de produção.

Código/artes/testes/documentação compartilhada iguais por SHA256; somente STATUS_FRENTE.md e REVISAO_OPERACIONAL.md conservam identidades/históricos próprios, com o mesmo fechamento atual. Base efetiva para próximas integrações no manifesto privado synchronized-working-tree-hashes.json desta tarefa, apontado pelo codex-integration-base.json de cada worktree. O commit base continua76fee44; alterações não foram commitadas/publicadas. Não foram criadas cópias antigas de checkout, backup integral ou stash. Mesclagens temporárias removidas após conferir; metadados guardam hashes e evidências. Chat Chaos Crawl2 será informado do fechamento e da reserva obrigatória antes de produção de novas raças/classes.
