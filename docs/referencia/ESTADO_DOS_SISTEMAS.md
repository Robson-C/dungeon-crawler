# Estado dos sistemas e integrações

> **PUBLICADO NO GITHUB —04/12/2026:** versão integrada `b0c4e23` na master, com SHA remoto confirmado. [Recibo e limites](../../docs/entregas/PUBLICACAO_20261204.md). Avisos de publicação pendente abaixo descrevem etapas anteriores.

> **Entrega consolidada de 04/12/2026 — publicação autorizada:** a candidata da Principal reúne regras10×10,15habilidades,75itens/25armas,pool24tipos/1–50 e artes completas já integradas. Inclui o último corte concluído F2-ICONES-PAGINACAO (ícones sem nome/card e paginação centralizada) e Goblin/Aventureiro da Frente3 com retrato conciliado. [Retomada em outro PC](../../CONTINUAR_EM_OUTRO_PC.md), [snapshots das frentes](../../docs/frentes/README.md) e [status do envio](../../STATUS_FRENTE.md). Avisos anteriores de “não integrado/não publicado” são históricos; não descrevem novas pendências desta candidata. Evolução de Cura, arte final das cinco novas habilidades e animações dos demais trajes Goblin continuam planejadas.

> **04/12/2026 — P-INTEGRACAO-F23-20261204:** catálogo completo/camadas/cantos/textos da Frente2 e cinco aparências completas adicionais da Frente3 integrados localmente. Regras e15habilidades atuais preservadas; somente sobreposições técnicas foram conciliadas, conforme esclarecimento do usuário. Testes desta versão e limites no fechamento da revisão operacional; não publicado.

[Índice](../../DOCUMENTACAO.md) · [Regras e interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

**Base da integração local de03/12/2026, atualizada em04/12/2026 para as evoluções e cinco habilidades novas.** Capítulos01–14 descrevem a Principal local. Ativo, concluído na origem, integrado, validado e publicado são estados separados. Evidências da implementação local em `P-SKILLS5-IMPL-20261204`, na revisão operacional; não são testes das cópias das outras frentes.

## Cópias e significado dos estados

| Local | Versão e alcance |
| --- | --- |
| GitHub | Versão integrada publicada em04/12/2026: `b0c4e23`, SHA remoto confirmado. Recibo posterior somente documental. Código publicado no repositório não comprova hospedagem. |
| Principal | master consolidada e publicada: regras10×10/Poder/passivas/reforja/relógio,15habilidades e entregas concluídas das Frentes2/3. |
| Frente 2 | codex/chaos-frente-2, dc50/dungeon-crawler: base 7×7 mais pool/retratos/catálogo. Sua revisão operacional contém fechamentos posteriores ao status antigo de início. Não recebeu as regras da Principal nesta operação. |
| Frente 3 | codex/chaos-frente-3/329d: sete humanos ativos e quatro módulos visuais completos entregues. Principal já ligou esses módulos sem copiar regras antigas; F3-APLICAR-GOBLIN-20261204 concluído na origem; a integração equivalente já está ativa na Principal, com retrato alinhado ao fechamento da origem. Nove outras roupas Goblin são estáticas, aprovadas e não animadas. |
| Produção hospedada | NÃO CONFERIDA; nenhum alvo identificado nesta referência. |

ATIVO significa carregado/usado na cópia indicada; não comprova equilíbrio ou ausência de bugs. CONCLUÍDO NA ORIGEM exige fechamento/evidência local; INTEGRADO significa que entrou na Principal por pedido explícito. PRÉVIA não habilita conteúdo; PLANEJADO não é implementação; RESERVADO é estrutura sem fluxo ativo. Mesmo HEAD não significa mesmo código, pois há alterações locais.

## Matriz funcional

| Sistema ou entrega | Histórico GitHub em 6ecff3d | Versão consolidada atual | Origem / pendência |
| --- | --- | --- | --- |
| Menu/criação/controles por mouse | Base ativa | ATIVO | Arte humana integrada da Frente 3; regras atuais próprias |
| Origens e atributos | 7×7, Intelecto e bônus anteriores | ATIVO: 10×10, Poder e 100 combinações | Frentes mantêm regras antigas; não sincronizadas de volta |
| Vigor/Armadura, regen e Vontade | Fórmulas anteriores | ATIVO: Vigor/5, curva comum, recarga com piso 0,5 s | [02](02-atributos-e-recursos.md), [05](05-habilidades.md) |
| Passivas raciais/classes, Fantasma/Monge/sobrevida | Forma anterior | ATIVAS conforme [04](04-racas-classes-e-titulos.md) | Artes próprias de três raças/três classes ainda ausentes |
| Básico/elementos/resistências | Base ativa | ATIVO com passivas/tetos atuais | Inimigos continuam com ataques físicos, independentemente da arte |
| Habilidades | 11, incluindo Orbes |15ATIVAS; cinco novas/evoluções e regras no [capítulo05](05-habilidades.md) | Catálogo/camadas da Frente2 agora integrados; mecânicas atuais preservadas |
| Evoluções das dez habilidades do plano | Ausentes nesse commit | PARCIAL: nove ativas; Cura evoluída pendente. Separadamente, as cinco novas já têm evolução | Responsável/avanço no [STATUS](../../STATUS_FRENTE.md#responsabilidade--evoluções-das-habilidades); sem publicação |
| Textos de evolução do catálogo | Ausentes nesse commit | INTEGRADOS: bloco comum, quinze entradas alinhadas ao código; Cura evoluída é a única marcada planejada | Frente2 fornece apresentação/textos; Principal preserva os dados atuais e as cinco novas. Texto não ativa mecânica |
| Retirada de Orbes da oferta | Não aplicada | APLICADA na Principal: sem seleção, catálogo ou pool de habilidades de itens | Fontes e imagens legadas preservadas; não há migração de save de run |
| Equipes/Controle Mental e acesso de testes | Ausentes | ATIVOS na Principal: aliado sem fogo amigo, IA entre criaturas e checkbox opcional na criação | Custos/recargas/slots fixos preservados; ícones novos provisórios, interface nativa não validada |
| Itens/raridades/níveis/extras | 75 modelos, 25 armas | ATIVO, com Poder | Nenhum lote novo de itens nesta integração |
| Inventário/venda/tooltip | Base ativa | ATIVO com acessório do Goblin | [07](07-inventario-e-reforja.md) |
| Reforja do Ferreiro | Ausente | ATIVA | Não sincronizada nas frentes |
| Drop/pouso/coleta/baús | Base ativa | ATIVO; Fantasma usa actorAlive | Correção local preservada; loot mantém suas regras |
| Pool/inimigos | Cinco tipos ativos, faixa repetida em 9+ | INTEGRADO E ATIVO: 24 tipos, tabela 1–50 | Frente 2; 19 perfis base 1 provisórios, cinco antigos preservados; 51+ usa pool legado |
| Chefe por andar | ATIVO | ATIVO: tipo dominante, Vida×2/tamanho×1,5, drop 1–3 | Pool integrado alimenta a mesma regra opcional |
| IA/patrulha/reação/regen inimiga | Base ativa | ATIVA para os 24 tipos | Elementos/novas habilidades e equilíbrio ainda futuros |
| Mundo/seed/navegação/escadas | ATIVO | ATIVO; geometria preservada | Pool altera composição, não mapa/contagem/retorno |
| XP/nível/pontuação/títulos/perfil | Base ativa | ATIVO com Poder e regras atuais | Desbloqueios de origens e recorde persistente ainda reservados/planejados |
| Segundo plano/inventário contínuo | Regra anterior | ATIVO: somente distribuição de nível pausa run viva | Relógio atual preservado; frentes não sincronizadas |
| Catálogo de inimigos | Cinco tipos em quatro famílias | INTEGRADO: seis famílias/24tipos consultáveis |4Mortos-vivos,5Slimes,3Monstros,4Fantasmas,5Constructos,3Naturais;20retratos dedicados e4anteriores, nomes/metadados alinhados |
| Nomes dos Mortos-vivos | Nomes antigos | INTEGRADO: Decapitado/Errante/Saqueador/Legionário | IDs/caminhos técnicos preservados |
| Equilíbrio/continuidade acima de 50 | Não comprovado | PENDENTE | Pool funcional não equivale à curva final; [direção](../../BALANCEAMENTO_ATE_50_E_INFINITO.md) |

## Matriz de arte

| Entrega | Estado na Principal | Origem / limite |
| --- | --- | --- |
| Humano/Aventureiro — Explorador | INTEGRADO, ativo | Frente 3; corpo/seleção/inventário/retrato/25 armas |
| Humano/Guardião — Aço pesado | INTEGRADO, ativo | Frente 3; oito fases laterais corrigidas junto do Aventureiro |
| Humano/Elementalista — B Casaco dividido | INTEGRADO, ativo | Frente 3 |
| Humano/Alquimista — C preto/vinho | INTEGRADO, ativo | Frente 3 |
| Humano/Berserker — A Selvagem | INTEGRADO, ativo | Frente 3 |
| Humano/Curandeiro — Hierofante | INTEGRADO, ativo | Frente 3; A da segunda rodada, concluído após a primeira fotografia |
| Humano/Ferreiro — Mestre ferreiro C | INTEGRADO, ativo04/12 | Frente3;25armas, oito direções e oito fases laterais; regras da reforja preservadas |
| Humano/Estudioso, Monge e Acumulador | INTEGRADOS, ativos04/12 | Módulos completos da Frente3, ligados a mundo/seleção/inventário/HUD; demais raças preservam roupa substituta |
| Goblin/Aventureiro — B Esguio/Ostentador | INTEGRADO, ativo04/12 | Frente3; demais nove roupas Goblin somente estáticas na origem, sem ativação artificial |
| Robô/Anomalia/Boneco de Neve | Aparência humana substituta | Usa a roupa humana concluída da classe; isso não cria identidade visual própria dessas raças |
| Inimigos dos seis grupos, inclusive Naturais | 24 atlas/metadados ativos | Frente 2 ligou artes antes restritas às prévias; nenhuma geração nova nesta integração |
| Vinte ilustrações dedicadas do catálogo | INTEGRADAS, catálogo24tipos | Fontes/proveniência da Frente2 e quatro artes anteriores preservadas; nenhum equilíbrio numérico novo |

Novos sprites humanos também atendem os fallbacks resolvidos para esses humanos; isso não cria aparência própria das novas raças. Retratos são independentes da arte em combate. Curandeiro já não está aguardando escolha: o fechamento do Hierofante supera a fotografia anterior.

## Integração, fontes e limites

Quatro conflitos combinados por confirmação explícita do usuário: documentos do pool, carregamento do harness, seleção da aparência e regressão do retrato. Preservados characterAppearance e regras dez por dez, reforja, relógio, recursos e baús. Campo provisório Intelecto migrou para Poder. Testes de origem foram conciliados com as regras atuais, mantendo suas evidências históricas. Nenhum plano novo de habilidade foi executado.

Fontes: [coordenação](../../COORDENACAO.md), [status Principal](../../STATUS_FRENTE.md), [status Frente 2](C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/STATUS_FRENTE.md), [revisão Frente 2](C:/Users/robson.colaco/.codex/worktrees/dc50/dungeon-crawler/REVISAO_OPERACIONAL.md), [status Frente 3](C:/Users/robson.colaco/.codex/worktrees/329d/dungeon-crawler/STATUS_FRENTE.md). Snapshots e hashes em codex-backups/integracao-frentes-20261203; candidatas, decisões e testes em codex-evidence/integracao-frentes-20261203 no Git privado da Principal.

Este documento é uma fotografia datada. Não sincroniza frentes nem comprova publicação. Antes de depender de nova entrega, conferir código/status/revisão da origem. Evidências nativas/visuais e de equilíbrio têm seus limites próprios no [parecer](REVISAO_FINAL.md).
