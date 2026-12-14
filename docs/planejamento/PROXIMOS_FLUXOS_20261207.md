## Atualização de 13/12/2026

[Entrega consolidada](../publicacoes/20261213/README.md) · [Próximo estudo de balanceamento](../planejamento/BALANCEAMENTO_20261213.md) · [Revisão de sprites](../arte/revisao-sprites/RETOMADA.md). O redutor de regeneração e o novo cálculo de Poder continuam em planejamento.

# Próximos sistemas e melhorias — decisões de 07/12/2026

**Estado:** planejamento aceito pelo usuário; atualização de10/12 registra tela/fila do herói implementadas na Principal local por autorização própria. Demais itens continuam planejados. Principal mantém esta fonte canônica. Distribuição de execução às frentes depende de atribuição explícita. [Estado real](../referencia/ESTADO_DOS_SISTEMAS.md) · [Pendências](../referencia/PENDENCIAS.md) · [Plano central](../../PLANEJAMENTO_COMPARTILHADO.md).

## 1. Ranking, recordes e fim de partida

**Ativo na Principal local em10/12/2026:** painel tabela ampliado, retratos rosto/busto,15amostras padrão misturadas aos reais,11stats e ficha completa; cinco linhas/página; cabeçalhos Pontos/Andar/Data alternam as duas direções. IndexedDB até5.000snapshots, protegendo campeões globais e por combinação e preenchendo vagas com recentes. Sete idiomas/textos separados da arte. [Regras canônicas](../ranking/README.md) · [Testes/evidências](../ranking/indexeddb-5000-20261210/README.md). Pontuação100/10×andar/1, sem punição por tempo; modo teste excluído; perfil de títulos preservado.

**Decisões posteriores substituem o protótipo:** sem migração de histórico experimental; novo banco em vez de localStorage; tabela única em vez de abas/listas50/50/30; botões Exportar/Importar removidos, APIs internas mantidas. Até5.000inclui campeões, sem duplicação. Não há download de imagens junto aos snapshots.

**Antes da versão definitiva:** desativar rankingDevelopmentSamples.enabled e executar limpeza seletiva do lote ranking-dev-20261210-v1 nos perfis existentes; API/marcador prontos, chamada automática ainda não ativada. [Contrato atual](../ranking/amostra-testes-20261210/README.md).

**Ainda futuro:** ranking público/servidor/antitrapaça, temporadas/separação por balanceamento, favoritos, repetir combinação/seed e retomada de personagem. Usuário citou consulta para repetir outro dia como motivação; atalho não foi implementado nesta etapa. Sem sync às frentes/publicação.

## 2. Carregamento automático e preparação offline

**Execução em 10/12/2026:** tela, prioridade por combinação e fila serial após 30s implementadas na Principal local. Cache gerenciado de sprites e arquivo local validados em testes isolados. [Regras, parâmetros e limites](../desempenho/carregamento-20261210/README.md). Offline integral do site (código/interface/fontes/cache completo) permanece futuro. Texto de “Atual” abaixo registra a fotografia de 07/12; o contrato originalmente proposto permanece referência do restante do plano.

### Fluxo aceito

1. Menu e criação usam suas imagens estáticas, sem antecipar todos os atlas animados.
2. Ao confirmar o herói, abrir tela de carregamento e priorizar os sprites da combinação escolhida e demais recursos necessários à partida. Só iniciar com esse conjunto pronto.
3. Após aproximadamente **30 segundos de partida**, iniciar automaticamente a transferência lenta das outras combinações. Não exigir botão/opção de baixar tudo.
4. Se morrer e confirmar outro herói, dar prioridade imediata à nova combinação: pausar a fila ou terminar a transferência atual quando estiver quase concluída e isso for mais rápido. A próxima partida não deve esperar a fila inteira.
5. Depois de iniciar essa partida, repetir a espera de 30 segundos e retomar o que falta. Continuar até completar o conjunto offline.
6. Reaproveitar arquivos concluídos e válidos entre partidas e sessões; uma combinação já pronta não deve exigir novo download.

**Atual em10/12:** `createGameplayArt()` instancia os renderers com imagens estáticas, sem baixar os200atlas antes da escolha. Tela, prioridade e fila30s/cache de sprites estão implementados localmente; offline integral do site continua pendente. O pacote local completo continua independente da rede.

### Contrato técnico proposto, ainda a implementar

- Separar recursos críticos, estáticos da criação e fila secundária; catálogo também precisa ser considerado se puder abrir antes da conclusão. A cena atual tem prioridade sobre downloads futuros.
- Limitar concorrência e ritmo da fila; selecionar limites por medição. Não prometer teto exato de banda usando apenas atraso entre arquivos. Valor de KB/s, número de requisições simultâneas e limiar de “quase concluído” ficam pendentes para projeto técnico/teste.
- Troca de herói cancela/promove tarefas por identificador, deduplica requisições e impede que resposta antiga inicie a partida errada. Downloads parciais não contam como concluídos; se o transporte não permitir retomada parcial, registrar o custo de reinício.
- Download em segundo plano não deve obrigar decodificar/manter em RAM todos os atlas. Separar armazenamento dos bytes de imagens prontas para desenhar.
- Para offline web real, armazenar a lista completa de recursos jogáveis: código, fontes, mapas, inimigos, itens, habilidades e interface, além dos heróis. O armazenamento persistente/cache gerenciado precisa ser projetado; cache HTTP comum sozinho não garante a disponibilidade futura.
- Versionar manifesto/cache, validar completude e evitar misturar script de uma versão com atlas de outra. Atualizar sem apagar o último conjunto íntegro antes do novo ficar pronto. Retentar falhas com limites e permitir tentar novamente; falta de espaço não deve apagar perfil nem bloquear uma partida cujos recursos já existem.
- Indicar offline completo somente após verificar o conjunto. Se perder conexão antes disso, permitir o conteúdo disponível e informar recurso faltante para outra combinação, sem prometer que algo não baixado existe. Comportamento de atualização, quota e limpeza de cache será decidido na implementação.
- A fila não muda a regra do jogo em segundo plano: simulação continua, somente a distribuição de atributos pausa a run viva. A tela de carregamento ocorre antes da nova run; pausar transferência não é pausar combate. Definir relógio da espera (real ou de simulação) na etapa técnica, mantendo o gatilho de30s após cada início.
- Preservar abertura por `file://` do pacote completo. Recursos específicos da hospedagem não podem tornar obrigatório um servidor para o pacote local.

**Validação prevista:** cache vazio/quente, morte antes/depois de30s, troca rápida e mesma combinação, queda/retorno de rede, indisponibilidade de espaço, arquivo corrompido, atualização de versão, fila completa, reinício offline e ausência de downloads/decodificação indiscriminados. Medir impacto em carregamento e quadros; sem mudança de dano/tempo de jogo.

## 3. Inventário: comparação, proteção e organização

Planejados e aceitos:

- Comparar item com o equipado, incluindo atributos, efeitos e habilidade concedida. Não resumir qualidade a “nível maior”; preservar o valor das sinergias.
- Marcar item protegido contra **venda e sacrifício na reforja**. A proteção pertence à instância e acompanha movimentação/troca. Reforja deve conferir a proteção no consumo, além da apresentação. Desmarcar explicitamente para consumir.
- Sinalizar habilidade nova ou repetida, sem alterar o funcionamento de repetições/Acumulador.
- Um único botão **Organizar** alterna os modos nesta sequência: **categoria → nível → ordem alfabética → categoria**. Primeiro clique ordena por categoria. Aplicar na mochila em fila contínua de slots: categorias consecutivas, sem cabeçalhos, separadores ou espaços reservados entre grupos. Não mover equipamentos vestidos.

Decisão de 12/12. O botão dividido preserva o modo durante a partida. Geral percorre os três critérios. Categoria, Nível e Nome permitem inversão, começando sempre pela direção padrão, com nível do menor para o maior. Empates estáveis e vazios no fim. Durante arrasto ou reforja a ação fica bloqueada.

Comparação precisa tratar o slot extra do Goblin (anel/colar) e dois destinos possíveis: não comparar silenciosamente com o slot errado. Definir escolha de referência sem presumir equipar/vender. Ordenar/proteger/comparar não pausa combate nem muda stats, XP, loot ou habilidade por si só.

**Atualização da Principal em 12/12/2026.** [Comparativo e identificação de habilidades](../inventario/comparativo-20261212/README.md) implementados localmente. [Comparação simultânea por categoria](../inventario/controles-comparativo-20261212/README.md) aplicada, incluindo o espaço extra do Goblin. [Proteção por cópia](../inventario/protecao-20261212/README.md) aplicada na Principal. [Organização por modo](../inventario/organizacao-20261212/README.md) aplicada na Principal.

## 4. Conteúdo e áudio — prioridade revista

**Balanceamento primeiro.** A repetição após50 é conhecida e foi deliberadamente aceita por ora. Não criar novos inimigos nem priorizar expansão do pool como correção urgente antes de estabilizar atributos/curva e encontrar um padrão de conteúdo.

Depois do balanceamento, trabalhar **sons antes de novos inimigos**: ataque/impacto, morte, coleta, habilidades e evolução, com volumes/variações discretos. Não existe sistema de áudio nos módulos principais consultados. Escolha de assets, volumes e controles será tarefa própria.

Depois, acrescentar inimigos/itens/classes/raças sobre o padrão consolidado. Continuar o pool após50 nessa fase. Hoje1–50usa24tipos;51+retoma cinco tipos legados por `enemyPoolFor`/`enemyTypeAt`. A anotação registra funcionamento e prioridade, não bug novo nem alteração aprovada do pool.

## 5. Otimizações aceitas para planejar

- Guardar a camada estática do minimapa por andar e atualizar marcadores dinâmicos separadamente. Hoje `drawMinimap` refaz geometria/textura em cada atualização. Invalidar cache ao mudar andar, seed, tamanho/contexto e qualquer elemento realmente dinâmico.
- Guardar a figura do inventário e redesenhar quando arma/aparência/recursos visuais/contexto mudarem, sem deixar retrato vazio se o asset terminar de carregar depois. Hoje `drawRoom` chama `drawInventoryFigure` enquanto aberto.
- Avaliar agrupamento dos scripts na distribuição, preservando fontes modulares e ordem/dependências, abertura local e depuração. Hoje o entrypoint possui248scripts únicos. Não afirmar ganho de FPS ou tamanho sem comparar a mesma versão.

São otimizações futuras, não entregues pela redução de sprites. Comparar coletas do monitor antes e depois; uma medição truncada de recursos não mede o download completo. Lista/pacote de157,41MiB é medição de arquivos, não tráfego inicial nem RAM total.

## 6. Cura evoluída — plano confirmado, execução pendente

O usuário lembrou corretamente o plano de **+50% à regeneração natural de Vida por5s**, além da cura imediata, com requisito de **50Poder**. Um novo uso renova os5s sem acumular bônus. Fonte histórica: [plano de habilidades da Frente2](HABILIDADES_FRENTE2_20261202.md), seção Isca e Cura. A antiga categoria Utilidade nesse snapshot foi superada: **Cura é Potência**.

**Código atual da Principal:** `abilities.js`, ramo `skill.healing`, chama `receiveAbilityHealing` e cria apenas efeito visual de600ms. Não instala buff/timer de regeneração. `catalog.js/catalogSkillEvolutions.heal` descreve explicitamente “Planejada”. A evolução não está ativa, embora já tenha definição.

Aplicar em etapa própria. Não confundir +50% à taxa com curar50%daVidaMáxima. Preservar Fantasma (sem recuperação de Vida/Energia por Cura), Curandeiro (cura direta dobrada), Vampiro (modificador racial natural), Monge (recuperação primeiro sobre pendência) e sobrevida da neve (não recebe cura). Antes de implementar, fechar ordem com teto e multiplicador racial, dependência de Poder após lançamento, acesso à evolução com Vida cheia e término/reset do buff; não declarar essas bordas resolvidas pelo texto curto. Cura direta, categoria e custo/recarga atuais não são alterados por este registro.

## 7. Ordem, localização e manutenção

O usuário aceitou estes serviços para o planejamento, sem atribuir sequência estrita entre ranking, carregamento, inventário e otimizações. Podem ser propostos separadamente; execução depende de escopo aprovado. Ordem explicitamente definida: balanceamento → sons → conteúdo novo. Cura permanece pendência funcional com evolução definida.

Atualizar o capítulo dono, a matriz e pendências junto de cada entrega. Marcar implementado apenas após conferir o código consumidor; texto de catálogo não comprova efeito. Distinguir Principal local, publicação, frentes e plano. Arquivar estados substituídos como históricos, conservando decisões/recibos úteis, sem deixá-los competir com tabelas atuais.

Consulta deste host: Principal/master2fd9537 com otimização50%local não publicada; Frentes2/3 locais em6ecff3d e registros04/12, sem sincronização desta tarefa. Não deduzir o estado de outros PCs por esses snapshots. Nada foi enviado às frentes ou GitHub nesta atualização documental.
