> **P-BALANCEAMENTO-INIMIGOS-20261206 — aplicado e validado na Principal:** 24 perfis completos, cinco bases antigas preservadas e19 provisórios substituídos. Curva linear sobre a base12% Força/Poder,6% Vigor/Vontade,2% Armadura por andar adicional; recursos10×atributo e resistências próprias. Nove verificações,96trajetórias numéricas e integridade passaram; sem playtest nativo, integração/publicação. Pool1–50 e legado51+ preservados; continuidade/endgame pendentes. Regras/tabela/resultados: docs/inimigos/balanceamento-20261206/README.md. Notas anteriores sobre19perfis1 e Vigor nos pares são históricas.

# Pool funcional — andares 1 a 50

> **Principal — integração local de 03/12/2026:** esta entrega concluída da Frente 2 foi importada com confirmação dos conflitos, preservando Poder e as regras atuais de herói. A revisão e os testes da integração estão em REVISAO_OPERACIONAL.md; os registros abaixo preservam a origem e não comprovam publicação.

> **Consulta atualizada, 03/12/2026:** catálogo tem quatro Mortos-vivos e cinco Slimes (Límpido, Venenoso, Incandescente, Glacial, Relâmpago), além dos quatro representantes restantes. Novos retratos e nomes são de apresentação; as mesmas24espécies/IDs e tabela1–50 continuam em uso, sem rebalanceamento.

> **Recorte vigente do catálogo — 03/12/2026:** Mortos-vivos agora possui quatro páginas com artes próprias aprovadas; outras cinco famílias mantêm um representante. Isso altera somente a consulta do livro; pool,24tipos ativos e atributos das partidas permanecem intactos.

> **Catálogo simplificado posteriormente, 02/12/2026:** por pedido confirmado, o livro apresenta somente o primeiro membro de cada uma das seis famílias. Esse recorte é exclusivo da apresentação; os 24 tipos, a tabela por andar e os perfis desta entrega permanecem disponíveis nas partidas. A descrição anterior de navegação por todos os tipos do livro é histórica. Ver docs/CATALOGO.md para o recorte vigente.

Aplicação autorizada nesta Frente 2 em 02/12/2026. O usuário pediu implementar o plano e definiu que os atributos faltantes podem ficar em **1 provisoriamente**. O objetivo desta etapa é composição e funcionamento, não equilíbrio final. Implementação local; integração/publicação não decorrem desta entrega.

## Fonte e arquivos

A tabela de cinquenta linhas em `FAMILIAS_E_TIPOS.md`, consultada na Principal, foi transcrita em `enemy-pool.js`. `enemyPoolRows` é a lista de elegibilidade por andar; a ordem dos nomes não determina predominância. `enemyFirstFloor` deriva a primeira ocorrência de cada tipo. Todos os 24 aparecem até o andar 40; 41–50 recombinam conteúdo existente.

`enemyEncounter(seed, andar, quantidade)` cria a composição completa antes de atribuí-la às posições já geradas. `game.js` usa a sequência de tipos com a quantidade real (8–15). `enemyTypeAt` conserva um invólucro de consulta, com total padrão 15, mas a geração utiliza a composição do total real.

## Composição e estreias

- Dois ou três candidatos: todos estão presentes. Quatro candidatos: a seed escolhe três ou quatro, com chances iguais; o embaralhamento permite variar qual fica de fora.
- Cada selecionado recebe ao menos um comum. Fora do andar 1, um tipo estreante recebe **1–2 comuns**, escolhido pela seed; não entra nos sorteios adicionais desse andar. No andar 1, Rato e Slime azul compõem a população inteira.
- As vagas restantes usam pesos relativos dos tipos conhecidos, em ordem embaralhada: dois tipos 60/40; três 50/30/20; quatro 40/30/20/10. Com um conhecido restante, peso 100. A reserva de estreia substitui a reserva comum daquele tipo.
- Os pesos não garantem porcentagens finais: primeiro são feitas reservas; as vagas adicionais são sorteios. Com poucos inimigos, qualquer maioria/empate pode ocorrer. A predominância não depende do primeiro nome na tabela.
- Por fim, embaralhar os tipos nas posições existentes para não juntar automaticamente os estreantes. Preservadas distância mínima anterior entre inimigos e área inicial protegida; não há algoritmo espacial novo.
- RNG de encontro separado de geometria, baús, loot e XP: seed XOR andar × 0x85ebca6b XOR 0x504f4f4c, seguido por LCG32. Não depende de relógio, UI ou build. Mesma versão, seed, andar e quantidade reproduzem a composição.

## Chefes, geração e continuação

O chefe permanece **extra e opcional**, com Vida em dobro e tamanho ×1,5, inicialmente a 2–6 células da escada com rota de acesso. Copia o tipo mais numeroso dos comuns; desempate pela seed continua anterior. Não foi criada exclusão de estreante para chefe: reserva de 1–2 limita comuns, e empate pode eleger um estreante. Não exige matar nem limpar o andar para descer.

Mapas, contagem e posições comuns, escada, baús, geração de itens, XP e atributos dos cinco originais foram preservados. A geometria continua com sua própria sequência. A escolha do tipo não muda o número/posição de inimigos; o boss usa os mesmos critérios físicos anteriores.

**Acima do andar 50:** conforme o escopo apresentado, conservar a pool anterior (`legacyEnemyPoolByDepth`) e seu sorteio de cinco tipos. Isso é preservação técnica provisória, não implementação do plano de equilíbrio infinito, repetição definitiva do 50 ou encerramento do jogo. Uma transição mais elaborada exige o planejamento/aprovação correspondente.

## Histórico: perfis provisórios de 02/12, substituídos na Principal em 06/12

Os cinco perfis anteriores (`skeleton`, `slime`, `rat`, `beetle`, `armor`) não mudam. Para os outros 19, os nove atributos base ausentes são **1**: Força, Vigor, Vontade, Intelecto, Armadura e as quatro resistências elementais. Resistências não significam dano elemental. A lista `provisionalEnemyTypes` identifica explicitamente esses perfis, preenchidos em `enemyBaseAttributes` antes de calcular projeções.

Máximos e crescimento permanecem compartilhados: Vida = Vigor ×10, Energia = Vontade ×10; Vigor base + floor(andar/2); demais atributos de crescimento base + andar−1; resistências não crescem. Assim, um novo tipo tem 10 Vida/10 Energia no nível 1, e não máximos avulsos de 1. O chefe dobra somente Vida. Nenhuma identidade forte/fraca ou curva própria foi inventada para os perfis novos; dificuldade é deliberadamente provisória.

Todos usam os fluxos atuais de IA, movimento, colisão, ataque físico, dano, morte, XP e drop. Não foram implementados veneno de slime/escorpião, fogo de magma, voo, ataques à distância ou outras habilidades por aparência. Gárgula continua terrestre, fantasma inimigo respeita terreno. O sistema de habilidades do herói permanece anterior; o plano novo das dez habilidades não foi implementado por esta tarefa.

## Arte e catálogo

`active-enemy-art.js` une metadados dos cinco originais e dos atlas já preparados de Mortos-vivos, Slimes, Escorpião, Fantasmas, Constructos e Naturais. Todos são carregados por `index.html` e pelo harness antes de `gameplay-art.js`.

Naturais foram importados seletivamente da Principal com SHA256, sem editar a origem: três atlas/fontes, metadados, preparadores/prévia, teste específico e documentos de procedência. O manifesto `natural-import.json` nas evidências identifica os 18 arquivos. Nenhuma arte foi regenerada ou substituída nesta tarefa.

As animações usam o renderer existente: repouso, movimento, preparação/contato/recuperação, oito direções e empunhaduras já incorporadas nos atlas. O brilho do Golem de magma, as chamas do Cavaleiro e as pulsações dos Slimes de fogo/raio reproduzem os tratamentos das prévias; são somente visuais.

Catálogo mostra seis famílias e permite navegar pelos 24 tipos e seus atributos do nível consultado. O número de linhas do painel de famílias acompanha a quantidade disponível. Os cinco retratos anteriores são preservados; os 19 novos vêm do quadro de repouso do próprio atlas, preparados por `tools/prepare-pool-catalog.cjs`. Fontes em `assets/catalog/pool-enemies-sources.json`.

## Validação e limites

`validation/pool-50.cjs` compara cada linha com a tabela documental, percorre 80.000 composições (200 seeds ×50 andares ×8 quantidades), confere estreias, tipos presentes/ausentes, variação de predominância e repetição da seed. Verifica 1.000 mapas reais, 24 possíveis chefes, rota com boss vivo, 250 comparações de geometria/baús contra o gerador anterior, 1.152 composições do renderer e 24 combates reais por clique, dano recebido, morte, XP/drop e proteção contra duplicação. Também confere perfis provisórios, originais preservados e sorteio legado acima de 50.

As composições são Canvas local com DOM/eventos simulados; não comprovam reprodução nativa ou balanceamento em partidas. Tentativa do navegador interno foi recusada para o protocolo `file://`; não houve contorno, servidor alternativo, navegador externo ou controle do PC. Conferência nativa permanece pendente.

Backup, resultados efetivamente executados, eventuais correções/repetições e próximos passos ficam em `STATUS_FRENTE.md`, `REVISAO_OPERACIONAL.md` e `codex-evidence/pool-50-20261202` no Git privado desta worktree. Não inferir teste aprovado apenas por existir uma descrição de teste neste documento.

### Fechamento da validação local, 02/12/2026

As 24 suítes pertinentes passaram; sintaxe de 154 scripts e preservação dos 573 assets anteriores conferidas. Detalhamento e falhas/repetições preservados na revisão e no diretório de evidências. Fixture do gerador anterior incluso em `validation/fixtures/pool-base-6ecff3d.json` para repetir as comparações sem backup privado. A prévia do Cavaleiro usa o renderer compartilhado, evitando sobrepor duas vezes as chamas. Conferência interativa nativa e balanceamento permanecem pendentes; integração/publicação não realizadas.
