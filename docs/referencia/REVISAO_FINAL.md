# Revisão final da referência interna

> **Integração04/12 —P-INTEGRACAO-F23-20261204:** entregas concluídas da Frente2 (catálogo24tipos, camadas/cantos/plaquinha para avaliação) e Frente3 (cinco aparências completas adicionais) ativas na Principal local.41suítes distintas aprovadas,61sintaxes,80aparências/5.760poses preservadas. As repetições e correções de expectativas antigas/apresentação estão discriminadas no [fechamento operacional](../../REVISAO_OPERACIONAL.md#p-integracao-f23-20261204--conclusão). Sem navegador nativo, commit, push ou sincronização reversa.

> **Adendo de04/12/2026:** cinco novas habilidades/evoluções, equipes e modo de testes implementados e validados na Principal local em41/41suítes sobre hashes fixos; Orbes fora da oferta. Fechamento `P-SKILLS5-IMPL-20261204` na [revisão operacional](../../REVISAO_OPERACIONAL.md#p-skills5-impl-20261204--conclusão), regras no [capítulo05](05-habilidades.md#cinco-novas-habilidades--implementação-local-04122026). Este adendo não transforma os testes históricos abaixo em nova execução. Ícones provisórios, sem navegador nativo/playtest/publicação.

## Gancho de Guerra — fechamento de 04/12/2026

Escopo confirmado concluído: dano físico de100%P no primeiro alvo tocado pelo projétil, arraste visível proporcional de até1s até perto da posição do herói no impacto, com varredura de colisões; alvo não anda/ataca durante o controle. Com50Poder efetivo ao lançar, atordoa1s depois de terminar o puxão, inclusive por obstáculo. Destino não segue movimento posterior do herói. Nome/ícone/custo15/recarga5s/alcance100/dano/desenho do projétil e elos preservados; recarga6s futura não migrada. Tooltip acrescenta “Atordoa por 1s após puxar.” em laranja.

Vinte e três suítes passaram: gancho-guerra-evolucao, prisao-gelo-evolucao, frasco-venenoso-evolucao, corrente-eletrica-evolucao, sopro-fogo-evolucao, circular-evolucao, golpe-duplo-evolucao, tooltip-habilidades, habilidades, regras-combate, berserker-passiva, recarga-habilidades, cancelamento-mira, habilidades-equipamentos, controles-mouse, pausa-nivel, segundo-plano, origens-dez, catalogo-menu, titulos-integracao, alerta-patrulha, integracao-frentes e reacao-jogador. Execução serial com180s por comando; quatro verificações iniciais separadas em smoke-tests.json. Teste específico passou seis fronteiras, oito direções, colisões/baús/corpos/herói/chefe, alvo inicial, ancoragem, dano/stun/recast/morte/Gelo, IA/pausa/foco/inventário, modificadores/Utilidade, recursos/equipamento/tooltip/limpeza. Falha inicial isolada era preparação do teste após simular blur sem restaurar foco; corrigida no teste, sem mudar regra de foco do jogo para passar.

Cinco fases reais do voo/corrente idênticas aos hashes anteriores públicos em validation/fixtures/gancho-normal-flight.json. Prancha Canvas de quatro momentos do arraste inspecionada. Sem navegador/playback nativo ou geração de arte; texto usa linha laranja existente, validado por DOM/código. Não executada bateria completa de65suítes ou equilíbrio de runs. Produção restrita a abilities.js e uma guarda em updateEnemy de game.js. Catálogo, sprites/HTML/CSS preservados; testes anteriores passam a usar Pele como exemplo ainda sem evolução, sem remover as demais verificações.

Saída incidental habilidades.png restaurada de backup conferido após guardar a nova saída nas evidências. Backup/manifesto em codex-backups/gancho-guerra-evolucao-20261204; resultados/logs/diffs/prancha/verificação final no diretório irmão codex-evidence/gancho-guerra-evolucao-20261204, no Git privado. Durante a etapa a Frente2 acrescentou protocolo de coordenação, link no índice e aviso no guia, preservados e discriminados como trabalho externo; não são autoria/integração desta tarefa. Históricos abaixo preservados. Sete evoluções ativas na Principal local; demais revisões continuam planejadas. Sem commit/push, integração, escrita nas origens ou subagentes.

## Prisão de Gelo — fechamento de 04/12/2026

Escopo confirmado aplicado: normal congela até3s e quebra no primeiro impacto positivo; com50Poder efetivo torna-se densa, cada impacto/pulso positivo causa dano normal e retira1s do prazo. Básico multicomponente conta uma vez; cortes e pulsos são eventos separados. Inclui veneno passivo do Alquimista por aprovação expressa: P11 resolvida. Terminar naturalmente/quebrar/reaplicar estilhaça100%P em gelo uma vez; reaplicar prende novamente só sobrevivente. Mantidos nome/ícone/alcance100/custo20/recarga base7s/cristais. Tooltip laranja “Gelo denso: golpes reduzem sua duração.”. Recarga8s futura não migrada.

Vinte e duas suítes passaram sem falha: prisao-gelo-evolucao, frasco-venenoso-evolucao, corrente-eletrica-evolucao, sopro-fogo-evolucao, circular-evolucao, golpe-duplo-evolucao, tooltip-habilidades, habilidades, regras-combate, berserker-passiva, recarga-habilidades, cancelamento-mira, habilidades-equipamentos, controles-mouse, pausa-nivel, segundo-plano, origens-dez, catalogo-menu, titulos-integracao, alerta-patrulha, integracao-frentes e reacao-jogador. Cinco verificações iniciais também aprovadas, separadas em smoke-tests.json. Cada comando limitado a180s, execução serial. Não executada bateria completa de64suítes nem equilíbrio de runs.

Teste novo cobre seis fronteiras, redução por tempo/impactos, cinco componentes básicos uma vez, cortes separados, Frasco cheio/residual e passivo Alquimista, zero dano sem impacto, término/reaplicação, mortes por estilhaçamento via básico/habilidade/passivo sem números vazios ou duplicação de recompensa, versão/Poder×potência guardados e modificadores atuais, resistências, Fantasma/Monge, equipamento/mira/tooltip, pausa entre expirações e limpeza. Seis fases normais de cristais idênticas aos hashes capturados antes da edição, fixture pública validation/fixtures/gelo-normal-render.json. Prancha normal/densa após um impacto inspecionada. Pequena alteração textual usa a mesma linha laranja; DOM/Canvas/code review, sem navegador/playback nativo ou nova arte.

Produção restrita a abilities.js e integração de impactos em game.js. Catálogo de definições/arte/CSS/HTML preservados. Dois testes anteriores tiveram apenas expectativas autorizadas de expiração natural e interação do veneno atualizadas. validation/output/habilidades.png restaurada do backup conferido após guardar a saída nova nas evidências. Backup seletivo+manifesto em codex-backups/prisao-gelo-evolucao-20261204; resultados/logs/diffs/prancha/verificação final no diretório irmão codex-evidence/prisao-gelo-evolucao-20261204 do Git privado. Seis evoluções ativas na Principal; demais revisões planejadas. Sem commit/push, integração ou edição das Frentes2/3. Históricos abaixo preservados.

## Frasco Venenoso — fechamento de 04/12/2026

Escopo confirmado aplicado na Principal: normal de 8 PC (4 s) e versão aos 50 Poder efetivo de 12 PC (6 s), ambas com 30% do Poder por pulso de 0,5 s. Evoluída deixa residual de 15% do Poder por até 2 s ao sair, limitado ao término das poças evoluídas que realmente expuseram aquele inimigo. Poças sobrepostas, mesmo defasadas, não somam nem aceleram dano. Dentro de área válida prevalece cheio; fora, apenas residual vigente. O veneno básico de três níveis do Alquimista segue independente. Duração/versão definidas ao lançar; Poder/modificadores dinâmicos a cada pulso, conforme aprovação. Mantidos nome/ícone/custo22/recarga6s/raio28/voo350ms e desenho das poças. Custo25/recarga12s da tabela futura não migrados.

Dezoito suítes aprovadas: frasco-venenoso-evolucao, corrente-eletrica-evolucao, sopro-fogo-evolucao, circular-evolucao, golpe-duplo-evolucao, tooltip-habilidades, habilidades, regras-combate, berserker-passiva, recarga-habilidades, cancelamento-mira, habilidades-equipamentos, controles-mouse, pausa-nivel, segundo-plano, origens-dez, catalogo-menu e titulos-integracao. Quatro verificações iniciais também passaram; estão separadas em smoke-tests.json. Teste específico final repetido e aprovado após acrescentar passos16/50/125/1000ms, rota Gelo e pausa evoluída. Nenhum código de produção mudou depois da bateria. Não executada a bateria completa de63suítes nem teste de equilíbrio de runs.

O novo teste cobre seis fronteiras, cadência/sobreposição/entrada/saída/reentrada, mistura normal/evoluída, prazo individual sem extensão por poça distante, modificadores/resistência/Armadura ignorada, Alquimista/Gelo/pausa/morte, recursos/equipamento/mira/tooltip e limpeza. Seis amostras Canvas normais idênticas às capturadas antes da mudança, em validation/fixtures/frasco-normal-render.json. Comparação da poça normal encerrada e evoluída ainda ativa inspecionada. Sem navegador/playback nativo ou nova arte. O texto do tooltip reaproveita a linha laranja existente com “Poça duradoura e veneno persistente.” e atualiza duração/pulsos pelo Poder atual.

Somente abilities.js mudou em produção, além do teste/fixture novos e documentos próprios. Catálogo de definições e assets anteriores preservados. Saída incidental validation/output/habilidades.png restaurada do backup conferido, nova saída arquivada. Backup seletivo+manifesto em codex-backups/frasco-venenoso-evolucao-20261203; evidências/testes/diffs/pranchas/verificação final no diretório irmão codex-evidence/frasco-venenoso-evolucao-20261203, no Git privado. Históricos das etapas anteriores preservados abaixo. Sem commit/push, integração ou edição nas Frentes2/3; Principal local tem cinco evoluções ativas e demais revisões planejadas.

## Corrente Elétrica — evolução local de 03/12/2026

Aplicado o escopo confirmado: normal de 200/150/100/50% do Poder na ordem dos acertos, substituindo os 120% iguais anteriores; com 50 Poder efetivo, 250/200/150/100%. Preservados nome, ícone, animação de 400 ms, custo 20 Energia, recarga base 5 s, alcance inicial 110 e saltos até 50. Primeiro alvo clicado, próximos vivos mais próximos elegíveis, quatro únicos no máximo. Tooltip mostra os quatro danos inteiros por salto, com frase laranja “Descargas mais poderosas.” na evolução; bloco exclusivo da Corrente põe rótulo acima dos valores e permite quebra para números longos. A tabela futura de custo 25/recarga 8 s não foi migrada.

Dezesseis suítes passaram sem falha: corrente-eletrica-evolucao, sopro-fogo-evolucao, circular-evolucao, golpe-duplo-evolucao, tooltip-habilidades, habilidades, regras-combate, berserker-passiva, recarga-habilidades, cancelamento-mira, habilidades-equipamentos, controles-mouse, pausa-nivel, segundo-plano, catalogo-menu e titulos-integracao. Teste novo cobre seis fronteiras de Poder, alvos/empates/limites/paredes/mortes/ausência de repetição, mitigação elétrica por alvo, modificadores, Fantasma/Monge, recursos, equipamento/mira/tooltip e limpeza. Cinco fases do renderer são idênticas às amostras capturadas antes da mudança em validation/fixtures/corrente-normal-render.json. Específico repetido e aprovado após tornar a legenda da prancha diagnóstica legível na fonte Canvas disponível; sem mudança em produção após a bateria.

Prancha de descargas normal/evoluída inspecionada, sem geração ou alteração de arte. A pequena mudança do bloco de valores foi conferida em código/CSS/DOM local, com quebra de linha exclusiva por data-ability=chain; não houve navegador/playback nativo. Sintaxes e git diff --check aprovados. Não executada a bateria completa de 62 suítes nem equilíbrio de runs. Backup/manifesto em codex-backups/corrente-eletrica-evolucao-20261203 e evidências em codex-evidence/corrente-eletrica-evolucao-20261203 do Git privado. Apenas abilities.js e abilities.css mudaram em produção; expectativas antigas da Corrente atualizadas para os números autorizados e verificadores das outras evoluções agora usam Gancho como exemplo sem evolução. Sem commit/push, integração ou edição das Frentes 2/3.

## Sopro de Fogo — evolução local de 03/12/2026

Escopo confirmado aplicado: com 50 Poder efetivo, alcance65→84,5 (+30%) e dano150→180% do Poder de fogo (+20%), mesma abertura60graus. Mira acompanha Poder até a confirmação, e a animação guarda o alcance do lançamento por350ms. Tooltip laranja “Chamas mais longas e poderosas.”. Nome/ícone/descrição principal/custo18/recarga base4s preservados; recarga6s e demais revisões futuras não foram migradas. Somente abilities.js mudou entre arquivos de produção; nenhuma arte ou fonte externa integrada.

Treze suítes aprovadas: sopro-fogo-evolucao, circular-evolucao, golpe-duplo-evolucao, tooltip-habilidades, habilidades, regras-combate, berserker-passiva, recarga-habilidades, cancelamento-mira, habilidades-equipamentos, controles-mouse, pausa-nivel e segundo-plano. Cada comando com limite180s, sem falha. Específico cobre seis fronteiras, oito direções, raio corporal/cone/parede, Armadura ignorada e resistências/fraquezas, Fúria/título/Acumulador, Fantasma/Monge, Energia revalidada, recarga compartilhada, equipamento/mira/tooltip/efeito fixo e limpeza. Mira e cinco fases normais preservadas pixel a pixel contra hashes capturados antes da alteração em validation/fixtures/sopro-normal-render.json. Regressões das evoluções anteriores usam Corrente como exemplo ainda sem evolução, mantendo as demais asserções.

Prancha Canvas normal/evoluído inspecionada, sem navegador ou playback nativo; não houve teste de equilíbrio de runs nem bateria completa de61suítes. Sintaxes e git diff --check aprovados. Saída incidental habilidades.png restaurada do backup conferido; nova imagem arquivada nas evidências. Código/testes/documentação conferidos com manifestos e backup seletivo em codex-backups/sopro-fogo-evolucao-20261203, evidências em codex-evidence/sopro-fogo-evolucao-20261203 do Git privado. Duplo/Circular/Sopro são as três evoluções ativas na Principal local. Registros abaixo são históricos; sem commit/push ou sincronização das frentes.

## Ataque Circular — evolução local de 03/12/2026

Implementado apenas o bloco confirmado: com 50 Poder efetivo, raio 45 (+50%) e dano físico de 180% do Poder (+20% sobre os 150% normais). Abaixo de 50 mantém raio 30/dano 150%. Nome, ícone, descrição principal, custo 18, recarga base 4 s e duração visual de 350 ms foram preservados. Tooltip reaproveita a linha laranja com “Corte ampliado e mais poderoso.” e mostra o dano evoluído. A multiplicação por quantidade de inimigos continua planejada.

Treze suítes pertinentes aprovadas nesta etapa: circular-evolucao, golpe-duplo-evolucao, tooltip-habilidades, habilidades, regras-combate, berserker-passiva, recarga-habilidades, cancelamento-mira, origens-dez, habilidades-equipamentos, controles-mouse, pausa-nivel e segundo-plano. O teste novo confere seis fronteiras de Poder, raio/corpo exatos, paredes, mortos, mesmo dano por alvo independentemente de quantidade, modificadores, uma cobrança por recarga, Fantasma/Monge, equipamento/tooltip e efeito visual fixado ao lançar. Cinco desenhos normais preservados pixel a pixel contra amostras prévias públicas em validation/fixtures/circular-normal-render.json. Não executada a bateria completa de 60 suítes disponíveis.

Inspecionada a comparação Canvas do rastro normal/evoluído; somente o rastro/recorte aumenta, sem ampliar corpo ou arma nem refazer sprites. Sem navegador/playback nativo ou teste de equilíbrio de runs. A inclusão do texto é pequena e usa o mesmo HTML/CSS laranja já existente, validado por fonte e DOM/eventos locais. Registros históricos abaixo são de etapas anteriores; o estado atual está no capítulo05/matriz. Evidências e testes em codex-evidence/circular-evolucao-20261203; backup/manifesto em codex-backups/circular-evolucao-20261203, no Git privado. Sem commit/push ou integração de outras frentes.


## Golpe Duplo — evolução local de 03/12/2026

Implementado somente o terceiro corte do Golpe Duplo com 50 Poder efetivo, incluindo equipamento. Preservados nome, ícone, custo 12, recarga base 3 s, alcance e dano atual por impacto. Quantidade fixada ao lançar; atributos/modificadores de dano continuam dinâmicos. A sequência de três golpes reutiliza as poses, dura 705 ms (+50% sobre 470 ms) e preserva movimento e bloqueio de cliques ofensivos extras. Tooltip acrescenta “Um golpe adicional.” em laranja abaixo da descrição; indicação de dano passa a ×3. Abaixo de 50 e nas demais habilidades a linha fica oculta.

Regressão específica cobre fronteiras 49/49,999/50/50,001, equipamento antes/durante lançamento, custo/recarga únicos, movimento, cliques repetidos, Fúria/título/Armadura, Acumulador/Goblin, Fantasma/Monge, tooltip e troca de andar/morte. Bateria pertinente e resultados estão em codex-evidence/golpe-duplo-evolucao-20261203/tests.json; são execuções desta etapa, não a bateria completa de 59 suítes. A prancha Canvas dos três golpes foi inspecionada; não houve navegador/playback nativo. Documentação separa esta evolução ativa das demais e da tabela numérica ainda planejada. Detalhes de backup/integridade/fechamento na revisão operacional.


## Parecer vigente após integração — 03/12/2026

**Integração local concluída e validada: 58 suítes distintas aprovadas.** Importadas as entregas concluídas da Frente 2 (24 tipos/pool 1–50, 11 ilustrações novas, 13 páginas/navegação e nomes de Mortos-vivos/Slimes) e Frente 3 (seis humanos: Aventureiro, Guardião, Elementalista, Alquimista, Berserker e Curandeiro Hierofante). Os quatro conflitos foram combinados após confirmação explícita do usuário. Mantidos Poder, 100 combinações/passivas, reforja, relógio contínuo, recursos/sobrevida e baús do Fantasma. Humano/Ferreiro C estava em produção na origem e não integra este corte.

O lote dos Slimes concluiu durante a validação e entrou como entrega adicional concluída do mesmo pedido. Foram repetidos somente os cinco testes afetados na versão final: catalogo-retratos, catalogo-menu, familias-tipos, pool-50 e slime-animacoes. A migração do campo provisório Intelecto para Poder não altera números dos perfis. Os 19 perfis novos base 1 continuam provisórios; acima de 50 preserva o fallback legado de cinco tipos. O plano novo das habilidades/evoluções não foi implementado.

### Validação executada na Principal

58 suítes distintas: bateria atual de 33 mais 25 verificações de pool, chefes/perfis, famílias/arte, mapas/colisão/patrulha, títulos e seis humanos/corrida lateral. Resultados completos em codex-evidence/integracao-frentes-20261203/test-summary.json, com 69tentativas e logs preservados; últimas execuções de todas aprovadas. Pool: 80.000 composições/1.000 mapas/250 comparações geométricas/24 combates e 1.152 desenhos. Seis humanos: poses/empunhaduras/25armas, snapshots de aparência, retratos e arraste. Origens atuais: 100 combinações/4.000 poses e fluxos raciais/classes. Testes de integração/recursos/reforja/relógio/habilidades/drop/baús aprovados.

As seis falhas anteriores eram de combinação/fixtures de testes: documento do pool vindo do snapshot antigo da Frente3; chave histórica Intelecto; atributos/cadência do duelo controlado; regeneração de Energia e foco da versão anterior; resistência de 100 tratada sem o teto 75; hashes de código da origem anteriores à migração. Foram ajustadas referências/fixtures, sem modificar o jogo para satisfazer testes. Históricos/fontes de preservação continuam intactos. Testes de arte verificam assets e pixels da origem; integridade dos arquivos funcionais da Principal é conferida separadamente.

Compilados 188 scripts. Ordem de 21 scripts do HTML confere com o harness. Conferidas 273 entradas de assets importados byte a byte com snapshots. Dos 579 assets anteriores, somente o retrato verde antigo do catálogo foi substituído pela nova ilustração aprovada e está em backup; atlas de combate anteriores preservados. character-rules/abilities/inventory/items/chests/titles e CSS desktop da Principal conservaram seus hashes. Diff de escopo mostra somente ligação da pool, arte/crops e catálogo nos arquivos de produção combinados.

Conferência visual local: pranchas dos 24 inimigos, oito direções do Curandeiro e ficha do Slime Relâmpago inspecionadas no Canvas real. Não houve navegador nativo, captura/playback nativos, geração de arte nova ou teste de equilíbrio de runs. P14 registra texto antigo do rodapé de crescimento do catálogo; regra atual está descrita e testada, sem correção fora do escopo.

### Situação documental e entrega

Matriz, catálogos, capítulos afetados, pendências e referências de coordenação atualizados. Fontes/planos/revisões históricos preservados com aviso de precedência; cópias de origem permanecem isoladas. Os resultados abaixo são de etapas anteriores. Backup/snapshots em codex-backups/integracao-frentes-20261203 e evidências no diretório irmão codex-evidence/integracao-frentes-20261203, no Git privado. Sem commit/push, sincronização reversa, subagentes, mensagens de trabalho ou edição das origens. Publicação e qualquer nova integração exigem pedido próprio.

## Histórico dos pareceres documentais anteriores

## Parecer vigente da consolidação — 03/12/2026

**Consolidação documental concluída com verificações de integridade aprovadas e limitações explícitas.** A referência agora separa localização/ativação, conclusão/validação, integração e publicação em [ESTADO_DOS_SISTEMAS.md](ESTADO_DOS_SISTEMAS.md). Os 14 capítulos descrevem as regras da Principal local; [CATALOGOS_ATIVOS.md](CATALOGOS_ATIVOS.md) lista os 75 modelos de itens, 30 títulos e 24 tipos registrados. Modelo não equivale a instância de loot sorteada nem a inimigo disponível.

Escopo autorizado: documentação própria, regras/interações e estados de Principal/Frentes 2/3/planejamento. Sem alteração de código, arte, testes ou dependências; sem integração, publicação, mensagens, subagentes ou navegador. Plano central e coordenação receberam avisos vigentes, mantendo os registros anteriores e o snapshot de habilidades intactos.

### Conferência de regras e interações

Rastreados responsáveis e consumidores de atributos/recursos, combate/passivas, habilidades, item/loot/inventário/reforja, IA/chefes/baús, mundo/escadas, XP/perfil, interface/relógio e arte. Complementados limites e casos de troca, acesso, recarga, morte e descida. Não se declara teste exaustivo de todas as builds ou equilíbrio geral.

A nova auditoria executou dois diagnósticos adicionais no harness em memória, **sem escrever arquivos do jogo**: Pele de Ferro conservou Armadura 16,5, bônus 5,5 e o mesmo prazo de cooldown após enterFloor; Quebra-ossos elevou dano 10→13 contra skeleton, mantendo 10 contra skeleton-skull da mesma família undead. Confirmam comportamentos antes pouco explícitos, não introduzem novas regras. A contagem isolada de definições confirmou Principal 24 registrados/5 ativos e Frente 2 com 24 disponíveis/50 linhas; amostra de encounter(seed 42) nos andares 1 e 50 conferiu a ligação da tabela em progresso, sem substituir a validação final da frente.

Exceção Gelo/veneno e cancelamento de ordens já tinham diagnósticos na revisão anterior; baús/Fantasma já receberam correção e três suítes aprovadas na etapa funcional separada. A consolidação cita esses resultados como históricos, sem alegar repetição da bateria completa. Catálogos/tabelas foram extraídos das definições atuais sem gerar loot; a verificação documental reconcilia IDs, nomes e valores com as fontes.

### Conferência de localização e publicação

Remoto master verificado por git ls-remote em 6ecff3d; código desse objeto comparado à Principal. A base publicada tem 7×7, enquanto as novas regras 10×10 e outras alterações são locais. Não há alvo de hospedagem/produção identificado. Principal e frentes no mesmo HEAD não são sincronizadas por isso: as alterações locais das três cópias são diferentes.

Frente 2: código de pool 24 tipos/1–50, ligação de arte/catálogo e perfis novos provisórios presentes; a tarefa continua em andamento, sem integração. Frente 3: cinco novos humanos e corrida lateral dos dois primeiros concluídos e validados na origem; Curandeiro somente prévias estáticas para escolha. A fonte avançou durante a documentação; fotografia final é a última leitura, mantendo a fotografia inicial nas evidências. Nada foi importado nesta tarefa.

### Cobertura documental e limites

| Área | Resultado da consolidação |
| --- | --- |
| 01 — fluxo | Fronteiras menu/criação/run/morte/perfil explícitas |
| 02 — recursos | Composição, troca de capacidade, Fantasma, dívida e sobrevida com consumidores |
| 03 — combate | Um alvo por básico, amostragem/ordem de aplicação, efeitos e recompensa |
| 04 — origens/títulos | Passivas com entradas/interações e alvos legados dos títulos |
| 05 — habilidades | Fontes/slots/cooldown, transições/amostragem, atual versus nova tabela |
| 06 — itens | Modelo/instância, tabelas, estado do objeto e efeitos equipados |
| 07 — inventário/reforja | Transações, notificação/recomposição, reserva/cancelamento e restrições |
| 08 — inimigos | Pool atual versus origem, IA/alerta/efeitos, chefe e limitações dos provisórios |
| 09 — mundo | Dados conservados/descartados e distinção de seed/colisões |
| 10 — progressão | XP/pausa, pontuação, títulos e fronteira exata de persistência |
| 11 — interface | Ordens/foco/reação e categorias distintas de catálogo/Acumulador |
| 12 — tempo | Visibilidade, entrada, pausa e recuperação de atraso com limites |
| 13 — arte | Cinco entregas humanas, prévia Curandeiro, fallback e contratos de integração |
| 14 — arquitetura | Donos do estado, contratos de manutenção e eixos de versão/publicação |

Matriz, mapa, glossário e pendências foram consolidados. São registros de uma fotografia datada, não watcher nem sincronização automática. Ao mudar implementação, atualizar a linha e os consumidores afetados; antes de integrar, reler origem/status. P01 está resolvido; P02/P03/P11 e demais decisões/validações não foram “resolvidas” apenas por escrever sua descrição. P12 registra publicação/produção e P13 explicita o legado de títulos.

Backup: codex-backups/consolidacao-documentacao-20261203 no Git privado da Principal. Evidências e bases/hashes: codex-evidence/consolidacao-documentacao-20261203. A verificação final dessa pasta comprova escopo documental, navegação e catálogos. Sem validação nativa/visual, produção hospedada ou simulação de equilíbrio nova.

## Precisão de apresentação e espaçamento — 03/12/2026

Após nova conferência e aprovação do usuário, corrigida a generalização de arredondamento: atributos/recursos e tooltip usam Math.floor; o contador de recarga no botão usa Math.ceil do tempo restante e desaparece ao terminar. P05 passa a registrar explicitamente essa exceção atual à preferência do usuário, sem alterar o comportamento do jogo. Revisados os espaçamentos de palavras, números e unidades na referência; valores, fórmulas, destinos de links e estados de implementação preservados. A validação desta etapa é documental, não uma nova bateria de gameplay.

## Histórico da revisão final anterior

As seções a seguir registram as conferências e a correção anteriores à consolidação. Suas contagens/limites são daquela etapa, não a quantidade atual de documentos/links.


[Índice geral](../../DOCUMENTACAO.md)

**CONCLUÍDA — 03/12/2026. Referência aceita com limitações de validação e pendências funcionais registradas.** Revisada é a descrição do código atual, não uma declaração de que o jogo esteja sem defeitos ou equilibrado.

## Identificação e autorização

- Revisor: Codex, nesta conversa Principal. Preenchimento anterior: Codex gpt-6.1-sol, 02/12/2026.
- Worktree: `C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler`; branch `master`; HEAD `6ecff3d5d2bd60a9339a3f1d2e1b5ac896ab253c`, com alterações locais.
- Escopo: revisar as 14 páginas e complementos; depois, por aprovação explícita, ajustar os trechos encontrados, índice e continuidade e verificar baús/Fantasma. Não corrigir regras do jogo, integrar frentes ou publicar.
- Base: manifesto de 867 arquivos em `codex-backups/referencia-preenchimento-20261202/manifest-before.json`, no Git privado. A comparação confirmou que código, assets e testes não mudaram desde o preenchimento; diferenças eram apenas referência e registros próprios.
- Backup anterior aos ajustes desta revisão: `codex-backups/referencia-revisao-final-20261203/before`; manifesto integral no diretório pai. Evidências: `codex-evidence/referencia-revisao-final-20261203`, no mesmo Git privado.

## Método e cobertura

Leitura dos sistemas e consumidores: composição e recomposição de atributos, recursos e dívida; ataque básico e rotas de habilidades; passivas das origens; loot, reforja, baús e chefes; geração/transição; XP, perfil e títulos; relógio, controles, carregamento e ligação de arte. Conferidos índice, glossário, mapa, referências e distinção entre código e planos.

As interações do mapa foram rastreadas por leitura. Somente os cenários abaixo receberam nova execução. Não foram simuladas todas as 100 combinações com todos os itens/habilidades nem uma run longa. Testes históricos permanecem históricos.

## Correções documentais aplicadas

1. Combate/habilidades: substituída a afirmação genérica de que todo próximo dano quebra Gelo. Básico e danos via `hurt` chamam `breakIce`; o veneno passivo do Alquimista não chama e mantém a prisão. A poça do Frasco usa `hurt`. Exceção registrada como P11 para futura decisão, sem alterar a mecânica.
2. Habilidades/interface/mapa: lançamento bem-sucedido chama `api.stop`, cancelando ordem de movimento/ataque e golpe básico/pendente. Abrir mira ou falhar na tentativa não é o mesmo evento.
3. Índice, estados das páginas e pendências atualizados. Arte conserva separação entre origem e integração; a consulta atual da Frente 3 também encontrou prévias de Berserker aguardando escolha.

## Diagnósticos executados

### Baús com Fantasma — diagnóstico anterior à correção

Usado `validation/harness.cjs` com scripts reais da Principal e DOM/Canvas local. Cenário controlado: chão acessível, sem inimigos, baú a distância conhecida; entrada por clique e 140 passos de 50 ms. Desenhos dispensados para concentrar o ensaio na lógica. Seleção real de raça/classe antes de iniciar cada caso; Vida do Fantasma permaneceu zero e Energia positiva.

- Dez classes com Fantasma: todas receberam ordem de abrir e chegaram ao alcance vivas; nenhuma abriu o baú.
- Em cada combinação, baú preparado como já aberto há 240 ms também não liberou itens. Essa preparação é uma fixture para testar a segunda barreira, não afirma que o Fantasma abriu naturalmente.
- Humano/Aventureiro: abriu por clique e liberou exatamente dois itens, inclusive começando com Energia zero.
- Humano morto e partida encerrada: não abriram nem liberaram itens no cenário.

Causa confirmada em `chests.js`: tanto `openChest` quanto `updateChests` rejeitam `player.health <= 0`. A definição de vivo para Fantasma está em `character-rules.js: actorAlive`, baseada em Energia. **Este diagnóstico reproduziu o defeito anterior; a correção posterior está registrada ao final deste parecer.** Resultados: `ghost-chests.json`.

### Gelo e cancelamento de ordens

No harness com o código atual, um pulso do veneno passivo baixou Vida de 100 para 99 mantendo a prisão. Chamar a rota de quebra no controle removeu a prisão e baixou para 89. Lançar Pele de Ferro por fonte equipada cancelou a ordem de movimento, o golpe em andamento e o golpe pendente, e ativou o efeito. O ponto comum `cast → api.stop` foi rastreado para as demais habilidades por leitura, sem alegar execução individual de todas.

Resultados: `interactions.json`. A primeira tentativa do diagnóstico usou incorretamente o retorno de `assign` como booleano; essa função retorna `undefined`. Corrigida apenas a asserção do ensaio para conferir o slot atribuído; repetição aprovada, sem mudar o jogo. Os dois testes isolados da revisão anterior também confirmaram Gelo/veneno e rejeição de abertura do Fantasma; o harness desta etapa amplia essa evidência.

## Resultado por página

| Página | Resultado documental | Evidência e limite principal |
| --- | --- | --- |
| 01 — Visão/fluxo | Aceita | Sistemas atuais separados de planos e outras frentes. |
| 02 — Atributos/recursos | Aceita | Composição, regeneração, dívida e custos rastreados; sem prova de equilíbrio. |
| 03 — Combate | Aceita após ajuste | Exceção Gelo/veneno descrita e reproduzida; P11 aberto. |
| 04 — Origens/títulos | Aceita | Tabelas atuais, passivas e fallback conferidos; sem ensaio exaustivo de builds. |
| 05 — Habilidades | Aceita após ajustes | Quebra de Gelo e cancelamento de ordens precisados; evoluções seguem planejadas. |
| 06 — Itens/loot | Aceita | Geração e fluxos rastreados; P01 confirmado na revisão e corrigido na etapa posterior abaixo. |
| 07 — Inventário/reforja | Aceita | Restrições/transação conferidas por leitura; eventos nativos não ensaiados. |
| 08 — Inimigos/chefes | Aceita | Cinco ativos na Principal, pool futuro separado; status de origem é consulta pontual. |
| 09 — Mundo | Aceita | Seed, navegação e transição rastreados; sem varredura nova de todas as seeds. |
| 10 — Progressão/perfil | Aceita | XP, pontuação, faixas e persistência rastreados; sem backend/recorde inventado. |
| 11 — Interface | Aceita após ajuste | Cancelamento por lançamento explicitado; visual/acessibilidade continuam não validados. |
| 12 — Tempo/estados | Aceita | Ordem e relógio conferidos por leitura; suspensão real do navegador não testada. |
| 13 — Arte | Aceita | Contratos/fallback e estados de origem conferidos; sem inspeção visual nova. |
| 14 — Arquitetura | Aceita | Ordem de scripts, donos do estado e limites da bateria histórica conferidos. |

Mapa, glossário e pendências aceitos com os mesmos limites. Fórmulas têm páginas responsáveis; exemplos Dragão/Guardião, regeneração e pontuação foram conferidos. P01–P11 não equivalem a onze bugs: incluem decisões, dependências e limitações distintas.

## Limites e próximo passo

Não executada a bateria completa de 32 suítes nesta revisão; não houve navegador, render de prévias, instalação, teste de equilíbrio, integração, commit ou push. Diagnósticos locais não comprovam eventos/layout em navegador nativo. As Frentes 2/3 foram apenas consultadas: pool em desenvolvimento; novas artes ainda na origem.

A proposta de corrigir as duas guardas dos baús foi posteriormente autorizada e concluída; ver atualização abaixo. A revisão documental original permanece identificada separadamente dos testes da correção.

Para reverter somente esta entrega documental, comparar os arquivos com `before` e desfazer exclusivamente os trechos desta revisão, preservando trabalhos posteriores. Consultar [pendências](PENDENCIAS.md) e os registros operacionais antes da próxima implementação.

## Atualização funcional posterior — P01 resolvido, 03/12/2026

Após autorização explícita do usuário, apenas as duas guardas em chests.js passaram a usar actorAlive(player). Acrescentado validation/fantasma-baus.cjs: primeiro falhou no cenário Fantasma/Aventureiro sem a correção; depois passou com as dez classes abrindo por clique, liberando dois objetos distintos somente após o prazo, sem duplicar e coletando os dois após pouso. Humano com Energia zero segue abrindo; quatro casos morto/encerrado bloqueiam abertura e liberação.

Executadas e aprovadas: fantasma-baus (10 combinações, 4 bloqueios), baus (60 mapas, 45 baús) e coleta-automatica (8 casos de fronteira e demais cenários). São testes locais DOM/Canvas com scripts reais, sem conferência nativa. A suíte baus também gerou sua prévia local habitual; não houve inspeção visual nova nem mudança de arte. Não executada a bateria completa, agora com 33 entradas após adicionar a regressão.

P01 resolvido na Principal, sem integração ou publicação. P11 continua sem alteração funcional. Backup e evidências desta correção: codex-backups/fantasma-baus-20261203 e codex-evidence/fantasma-baus-20261203 no Git privado. Reversão seletiva das duas guardas/teste e textos correspondentes, preservando trabalho preexistente.
