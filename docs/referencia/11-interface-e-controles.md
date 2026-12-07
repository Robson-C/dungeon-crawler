## Fluxos futuros — 07/12/2026

Ranking/fim de partida, tela de carregamento do herói com fila secundária automática e comparação/proteção/ordenação no inventário estão [planejados](../planejamento/PROXIMOS_FLUXOS_20261207.md), sem implementação. As interfaces atuais continuam as descritas no código; novo carregamento ocorre antes da run, sem introduzir pausa no combate.

> **P-INTEGRACAO-GOBLIN-MONITOR-20261206 — CONCLUÍDA LOCALMENTE:** Integrados e validados nesta Principal: nove classes Goblin não-Aventureiro e monitor opcional F8. Auditoria encontrou somente essas duas entregas; demais arquivos são documentação, ferramentas, testes e evidências correspondentes. Humano/Dragão, demais origens,25armas e balanceamento dos24inimigos preservados. Passaram 11 verificações:23.616desenhos com25armas,21.600poses de referência composta (91origens desta Principal+9da origem),63fontes/477células,1.406arquivos protegidos/326imports exatos/246scripts, monitor determinístico/on-off e seis regressões de HUD/inventário/Isca/Canvas/catálogo/curva. Canvas/DOM e pranchas; sem playtest nativo nem benchmark real. Origem intacta; integração unilateral, sem sincronização reversa, commit ou publicação. [Relatório](../integracoes/goblin-monitor-20261206/README.md).

> **P-SINCRONIZACAO-20261205 — CONCLUÍDA / DUAS CÓPIAS ALINHADAS:** entregas concluídas da Frente2 integradas e conjunto devolvido para Chaos Crawl2, preservando os sprites da Principal.31verificações atuais passaram na Principal e4foram executadas na Frente2; limites e evidências no relatório comum. Base Git76fee44mais estado local sincronizado de05/12/2026, apontado por .git/codex-integration-base.json. Ambas trabalharão em sprites com reserva de raça/classes e escopo confirmado; nenhuma nova raça/classe atribuída ainda. Registro vigente: docs/integracoes/sincronizacao-20261205/README.md. Sem commit/push.

# Interface, controles e apresentação dos valores

> **Frente 2 — F2-INSTRUCOES-TELA-20261205:** diálogo de ajuda substituído por Como jogar, tela própria no menu com sete temas/17 páginas, texto vivo, fluxos e cenário completo. Esc/Voltar devolvem foco ao botão; setas mudam páginas/temas. Leitura não sorteia nem altera run/perfil; bloqueada sobre partida/outras telas. Textos em instructions-content.js; navegação/entrada de regras em instructions.js; estilo isolado em instructions.css. [Arquivos, testes e limites](../instrucoes/README.md). Somente Frente 2, sem integração/publicação; Canvas/DOM simulado, sem playtest nativo.

> **Frente2 local —F2-CATALOGO-HOVER-ARTE-20261204:** substitui os preenchimentos recortados anteriores. Hover/foco clareiam textura/texto/moldura da própria imagem do fundo, reapresentada em ::before com alinhamento e escala iguais, via brightness1,18/1,4. Nenhuma placa clara ou sombra interna sobre a face. Arte/ações preservadas; setas do livro fora do seletor. CSS em catalog.css; navegação e composição de nove estados validadas, execução nativa no navegador pendente. Integração/publicação pendentes.


> **Frente2 local —F2-UNIDADE-PULSO-20261204:** unidade de dano periódico padronizada como pulso de0,5s. Frasco/Aura mostram Dano por pulso e o percentual separado, sem abreviação no valor. Descrições e tooltips do Frasco mostram8/12pulsos(4/6s)e equivalência de um pulso. Mecânicas/tempos preservados; documentação vigente atualizada e históricos mantidos. Integração/publicação pendentes.

> **Frente2 local —F2-CATALOGO-ALVOS-20261204:** Alvo agora usa Próprio/Ao redor/Direção/Inimigo/Local conforme tabela aprovada, incluindo Aura=Próprio. Metadados porID e rótulos separados em catalog.js, sem alterar modo de lançamento. Diagnóstico de tradução registrado em docs/CATALOGO.md: strings distribuídas/alguns textos pintados, ainda sem sistema de idiomas; migração ampla somente proposta, não executada. Entrega somente nesta Frente2, integração/publicação pendentes.

> **Frente2 local —F2-CATALOGO-RODAPE-20261204:** evolução inteira em laranja/negrito. Informações um pouco maiores (rótulos18/valores20), com margem antes do divisor e colunas1,1:1para valores longos. Dois parágrafos seguem em25unidades iguais; entrelinha1,15para manter separação dos blocos. Cabeçalho/textos/valores/regras preservados. Só nesta Frente2; resultados e situação de integração na revisão/status próprios.

> **Frente2 local —F2-CATALOGO-AJUSTES-20261204:** dois parágrafos de descrição padronizados em25unidades, mesma cor/entrelinha. Informações com rótulos dourados e linha superior discreta. Cabeçalho baixado para25,7%, tipo alinhado ao início do título com regra explícita sobre a plaquinha genérica; início do corpo ajustado para42,6%, conservando a posição das métricas e da evolução. Sem mudança de texto, arte ou regras. Só nesta Frente2; integrações/publicação pendentes. Testes atuais no fechamento da revisão.

> **Frente2 local —F2-CATALOGO-CABECALHO-20261204:** cabeçalho da ficha agrupado em header, com ícone112/coluna de texto e nome/tipo alinhados em fluxo. Separador dourado transparente abaixo, preparado do ornamento já existente; fundo original não mudou. Corpo/rodapé mantidos nesta etapa. Teste dirigido cobre15nomes em3larguras e margem antes do corpo, preservando as três camadas. Aplicado somente na Frente2, sem integração/publicação.

> **Frente2 local —F2-CATALOGO-RETRATO-20261204:** retrato da habilidade passou a reutilizar as mesmas classes/cobertura/contorno da galeria, com base z0, imagem z1 e cobertura z2, todas inset0. Eliminados o inset7e a moldura alternativa do retrato. Sem mudança de posição/tamanho/texto; somente nesta Frente2, ainda não integrado/publicado. A validação dirigida confere seleção nas15habilidades, cantos transparentes e pixels opacos da cobertura acima do ícone.

> **Frente2 local —F2-CATALOGO-LAYOUT-20261204:** painel de habilidade refeito conforme prévia aprovada. Cenário/moldura/divisor intactos; ícone quadrado com moldura transparente, nome ao lado, explicação normal em primeiro plano, quatro métricas discretas em duas colunas e evolução menor no rodapé. A descrição não encolhe quando há evolução. Regras e demais abas/grade/paginação preservadas. Esta alteração está somente na Frente2, ainda não integrada nem publicada; detalhes em [Catálogo](../CATALOGO.md#painel-de-habilidades--frente2-04122026) e sua revisão operacional.

> **Último acabamento importado —F2-CARD-CANTONEIRAS-20261204:** plaquinha vazia de pedra/cantoneiras como camada independente acima da cobertura, z3/largura84%/centro50%/bottom9%/altura proporcional. Está aplicada localmente para avaliação, como na origem; nenhum nome novo foi desenhado nela. A versão discreta anterior permanece no pacote para retorno.

> **Catálogo integrado em04/12:** grade4×2/oito habilidades por página; quinze ativas ocupam duas páginas gerais. Imagem/base/cobertura compartilham contorno octogonal5,3%; pai transparente deixa brilho acompanhar o alpha. Nome acessível preservado; legenda visual dos slots foi adiada na Frente2. Descrição e evolução são blocos comuns; apenas Cura evoluída é identificada como planejada. Os24tipos inimigos estão consultáveis.

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Telas e consulta

Menu, instruções, criação, partida e resumo final estão no HTML. Catálogo consulta itens, inimigos ativos e habilidades, sem conceder item ou iniciar run. Títulos na criação usam grade. Raça/classe: setas, nomes selecionáveis e dados; Jogar sorteia ambas antes de abrir criação. Painel inicial mostra só máximos de Vida/Energia, sem atual/máximo.

## Precedência das entradas

Esquerdo no mapa: mira ativa confirma; senão inimigo → drop → baú → movimento. Alvo ordena aproximar/atacar. Golpe Duplo impede novos cliques ofensivos durante os dois ou três cortes da sequência, mas admite movimento. Mousemove atualiza ponto de mira. Lançar com sucesso uma habilidade cancela a ordem atual de movimento/ataque e os golpes básico e pendente; apenas abrir a mira não executa esse cancelamento.

Teclas 1–5 (Digit/Numpad), 6 para Estudioso; I alterna inventário. Tecla repetida não reativa. Clique no slot editável escolhe habilidade; teclas lançam. Esc cancela mira/escolha primeiro, depois inventário, senão ordem/golpe. Direito move Isca se ativa e sem mira/escolha; nos outros casos cancela mira/ordem/golpe.

Sem foco, inventário aberto, morte ou nível, handlers bloqueiam novos comandos conforme estado. Isso não significa pausar o mundo. WSAD/Espaço não são o fluxo atual de movimento/ataque desses handlers.

## Seleção, contexto e cursor

contextmenu/selectstart/dragstart suprimidos globalmente; Ctrl/Cmd+A prevenido. Direito continua comando do jogo, sem menu nativo. Arraste de itens usa pointer events próprios; classes CSS alternam mão apontando/aberta/fechada. Perda de foco limpa arraste/tooltip.

## HUD e números

Vida vermelha e Energia dourada sem números desenhados. Compromisso do Monge verde; Vida do Fantasma cinza; sobrevida do Boneco cinza com altura integral e largura proporcional. Retrato usa aparência resolvida. XP proporcional, descrições ARIA de recursos preservadas.

Atributos, recursos, dano e recarga do tooltip usam Math.floor, mantendo frações nos cálculos internos. A exceção atual é o contador sobre o botão da habilidade: usa Math.ceil(tempoRestanteMs/1000), arredondando para cima enquanto há recarga; ao terminar, o texto desaparece. Assim, uma recarga efetiva de 0,5 s consta como 0 s no tooltip, mas o botão mostra 1 quando faltam 0,5 s. Nenhum dos textos altera o prazo real. Essa diferença frente à preferência de arredondar para baixo está registrada em P05; não foi alterada no jogo. ARIA usa valores/descrições, mas acessibilidade completa não foi testada.

O tooltip do Golpe Duplo acrescenta a frase laranja “Um golpe adicional.” abaixo da descrição principal somente com 50 ou mais de Poder efetivo. Nome e ícone permanecem iguais; o dano indicado passa de ×2 para ×3. Esse texto acompanha o estado atual do herói, enquanto a quantidade de cortes de um lançamento em andamento permanece a escolhida ao lançar.

O Ataque Circular usa a mesma linha laranja do tooltip: “Corte ampliado e mais poderoso.” com 50 Poder efetivo. O valor de dano acompanha 180% do Poder, antes dos modificadores/defesa; abaixo do requisito usa 150% e oculta a linha. Trocar para Duplo, Sopro, Corrente, Frasco, Gelo ou Gancho mantém a frase própria de cada um; outras habilidades não mostram evolução ainda.

O Sopro de Fogo mostra “Chamas mais longas e poderosas.” em laranja com 50 Poder efetivo e passa a indicar 180% do Poder. A mira aumenta 30% de alcance (65→84,5), mantendo abertura de 60 graus; consulta Poder atual até a confirmação. O efeito lançado guarda o alcance escolhido por 350 ms. Nome/ícone/custo18/recarga4s permanecem. Abaixo do requisito usa 150%, alcance65 e oculta a linha.

## Layout e fontes

style.css concentra menu/criação/HUD e regras de container; inventory-desktop.css complementa inventário; abilities/catalog/titles têm CSS próprio. Criação usa --creation-font; outras regiões podem usar Barlow/Cinzel/herança, sujeitas à cascata posterior. Ícones duplos do Goblin estão no bloco final do CSS.

Responsividade, legibilidade, hover e precisão dos eventos nativos não foram testados. Navegador interno indisponível foi registrado antes; nenhum navegador externo/headless/desktop usado nesta etapa.

## Modo de testes de habilidades — 04/12/2026

Marcar **Testar todas as habilidades** na criação libera as15no seletor dos slots editáveis da próxima partida. Padrão desmarcado ao usar Jogar; energia/recarga, fixas e cinco/seis slots continuam. Não concede equipamentos, estatísticas ou repetições do Acumulador. Ao clicar no aliado de Controle Mental, a ordem comum é terreno; habilidades de alvo não o selecionam e áreas/projéteis ignoram-no. Regras no [capítulo05](05-habilidades.md).

## Catálogo de consulta e categorias diferentes

O catálogo abre pelo menu e não entrega item/habilidade à run. Itens: seis filtros e18modelos/página; ficha consulta nível1/grupos possíveis de extras, sem gerador de loot. Inimigos: seis famílias/24tipos consultáveis, com setas por família e nível de consulta enemyStatsAtLevel. São4Mortos-vivos,5Slimes,3Monstros,4Fantasmas,5Constructos,3Naturais; extremos não circulam e navegar não altera o pool. Vinte retratos dedicados têm fontes/hashes em assets/catalog/portrait-illustrations.json; quatro artes anteriores foram preservadas.

Habilidades: oito por página e filtros Físicas/Elementais/Utilidade. O filtro visual usa skill.element/physical e não é a categoria Potência/Utilidade do Acumulador: Cura/Raiva podem aparecer como Utilidade de consulta e continuar Potência mecânica. Quinze fichas ocupam duas páginas gerais; Orbes fora da oferta. Ficha é referência base, sem simular modificadores da build. Descrição/evolução no bloco comum; Cura evoluída é identificada como planejada.

## Ordens, foco e feedback

Inventário aberto bloqueia novos comandos no mapa, mas a ordem anterior continua. Clique externo pode fechá-lo e consumir o clique que caiu no canvas, evitando iniciar uma ordem involuntária junto de fechar. Seleção de habilidade e mira também capturam entrada sem paralisar perigos. Mudar de aba bloqueia novas entradas por foco; a simulação continua e retoma atraso conforme o relógio.

Há reação automática a golpe inimigo: se o herói está vivo, parado e sem ordem, reactToEnemyHit cria uma ordem de atacar o agressor. Não substitui uma ordem já existente nem interrompe movimento; é comportamento da simulação, podendo ocorrer com inventário aberto ou sem foco. Não depende de clicar novamente para reagir.

Números de Vida/Energia no painel de criação são máximos iniciais; em HUD as barras são visuais. Número de dano positivo menor que 1 pode não aparecer, embora a fração interna tenha efeito. Recarga exibida 0 não significa recarga nula. Cor verde indica dívida; cinza pode significar Vida bloqueada do Fantasma ou sobrevida, conforme a barra. Cursor/tooltip não implementam pausa ou mudança de atributos por si só.

## Fontes e cobertura disponível

- [game.js](../../game.js): handlers canvas/keydown, updateCharacter, showHealth e showExperience.
- [inventory.js](../../inventory.js): beginDrag, showTooltip e clearDrag.
- [index.html](../../index.html): telas, dialogs e ARIA.
- [style.css](../../style.css): cursores, HUD e containers.
- [catalog.js](../../catalog.js): createGameCatalog.

Testes relacionados (execuções da integração atual discriminadas no parecer): [controles-mouse.cjs](../../validation/controles-mouse.cjs), [tooltip-habilidades.cjs](../../validation/tooltip-habilidades.cjs), [catalogo-menu.cjs](../../validation/catalogo-menu.cjs), [hud-retrato-camadas.cjs](../../validation/hud-retrato-camadas.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.


## Tooltip da Corrente Elétrica — 03/12/2026

Mantém descrição principal, nome e ícone. Mostra os quatro danos em ordem sob “Dano por salto”, cada valor arredondado para baixo. Com 50 Poder efetivo, acrescenta “Descargas mais poderosas.” em laranja. O bloco de dano usa rótulo acima dos valores, permitindo quebra de linha em números longos somente para essa habilidade, por data-ability=chain no tooltip. Custos20/recarga5s permanecem; troca de Poder/equipamento atualiza valores e elegibilidade. As outras habilidades conservam o layout anterior.


## Tooltip do Frasco Venenoso — 03/12/2026

Com 50 Poder efetivo, descrição/detalhe passam de 8 pulsos (4 s) para 12 pulsos (6 s), e a linha laranja mostra “Poça duradoura e veneno persistente.”. O número principal continua o dano cheio por pulso, inteiro para baixo; residual causa metade desse dano bruto e aplica a resistência por sua própria fórmula. Trocar equipamento atualiza o tooltip, mas não a versão de um frasco já lançado. Preservados ícone/nome/custo22/recarga6s e layout das outras habilidades.


## Tooltip da Prisão de Gelo — 04/12/2026

Com50Poder efetivo mostra “Gelo denso: golpes reduzem sua duração.” em laranja e descrição sem prometer quebra no próximo golpe; abaixo, oculta a linha e usa descrição normal. Nota explica término/reaplicação. Dano do estilhaçamento continua inteiro para baixo, custo20/recarga7s/nome/ícone preservados. Equipamento atualiza tooltip e próxima prisão, sem mudar a já lançada. O básico só reserva uma linha adicional de dano quando há estilhaçamento real; mesma separação para pulso do Alquimista.


## Tooltip e corrente do Gancho — 04/12/2026

Com 50 Poder efetivo, a linha laranja mostra “Atordoa por 1s após puxar.”. Nome/ícone/dano/custo15/recarga5s e desenho do projétil/mira continuam iguais. A corrente permanece presa ao alvo no arraste visível e desaparece ao terminar ou ao morrer; o stun mantém o inimigo sem ações. Equipamento atualiza o tooltip e a próxima versão, sem mudar a já lançada. A corrente visual acompanha o corpo atual do herói; a posição de destino do arraste continua a registrada no impacto.
