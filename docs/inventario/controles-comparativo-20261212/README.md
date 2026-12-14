# Controles e comparação por categoria — 12/12/2026

Principal local na base 1439160 com trabalho anterior preservado. Escopo confirmado por “pode”. Reserva P-CONTROLES-COMPARATIVO-20261212 encerrada. Sem integração, publicação ou alteração na Frente 2.

## Jogar e organizar

- Clique esquerdo em uma habilidade realiza a mesma ação do número. Ações imediatas são executadas e as demais abrem a mira. Clique esquerdo em espaço vazio abre a lista.
- Clique direito no espaço editável abre a seleção de habilidades dos equipamentos, inclusive quando já ocupado. Escolher troca apenas aquele espaço. Habilidades fixas de raça e classe permanecem bloqueadas para edição. A recarga permanece vinculada à habilidade.
- I alterna o inventário. Esc cancela ou volta conforme a tela. 1 a 5 ativam as habilidades, com 6 para Estudioso. Inclui teclado numérico. Tab e Shift + Tab deixam de percorrer todos os menus, a criação, os diálogos e a partida. As teclas de navegação e confirmação deixaram de acionar botões e trocar páginas. Atalhos próprios do navegador e do sistema ficam fora do controle do jogo.
- O monitor permanece disponível para desenvolvimento via `chaosPerformance.toggle()`. F8 não abre o painel.

## Inspecionar na mochila

O cartão do candidato aparece junto de todos os itens equipados visíveis da mesma categoria. Sem referência fica só o candidato. Com uma referência, as diferenças continuam junto aos atributos do candidato. Com várias, cada equipado mostra o resultado de substituí-lo, incluindo o efeito nas habilidades. O cartão da mochila permanece neutro nesse caso. A comparação considera o tipo real no espaço extra e dispensa Shift. Dois colares não entram na comparação de anéis.

A referência visual é o [cartão do comparativo anterior](../comparativo-20261212/README.md), com o mesmo tratamento para os cartões adicionais. A posição preserva o espaço apontado e pode aproveitar ambos os lados, compactar ou distribuir em linhas antes de reduzir a escala.

## Alcance e verificação

- Controles em game.js, abilities.js, style.css, catalog.js, instructions.js, ranking-view.js e performance-monitor.js. Instruções em instructions-content.js e instructions-locales.js. Inventário em index.html, inventory.js, inventory-comparison.js, inventory-desktop.css e inventory-locales.js. Sem mudanças em atributos, balanceamento, equipamentos permitidos ou dados salvos.
- Node com eventos simulados em validation/controles-icones.cjs e inventario-tab.cjs. Conferidos cliques, mira, cancelamento, slots fixos e vazios, Energia, recarga compartilhada, cinco ou seis espaços, menus e 70 eventos de teclado. Segundo plano passou em segundo-plano.cjs com relógio controlado. O teste usa o carregamento leve, conclui a pintura inicial do cabeçalho antes de contar quadros e aguarda o reinício assíncrono.
- inventario-comparativo.cjs passou em 30 posições e 75 cenários geométricos com dois, três e sete cartões. Seis armas são um caso simulado, sem classe nova. inventario-comparativo-visual.cjs mediu duas fichas em Canvas. inventario-idiomas.cjs, inventario-moldura.cjs e venda-itens.cjs passaram. Reforja passou com preparação leve em memória, 324 casos de regras e 558 sorteios.
- instrucoes-idiomas.cjs e ranking-rolagem.cjs passaram sem regravar artefatos anteriores. Verificados 119 casos de páginas nos sete idiomas e rolagem com 5.000 entradas. Testes legados que abriam o seletor por clique simples ou usavam setas foram ajustados. A suíte histórica completa não foi executada.
- `node validation/performance-monitor.cjs --functional` passou. A execução padrão mantém a conferência histórica de 06/12 e falha na assinatura de game.js. Sete arquivos protegidos já diferiam daquele recibo antes desta tarefa. Mantidos recibo e referências históricas.
- O navegador interno recusou a página local. Sem conferência visual nativa de foco, cliques, fontes ou cartões múltiplos. O ambiente simulado usa texto alternativo nos cabeçalhos sem FontFaceSet. Pendente conferir a aparência no jogo.

Para reverter, retirar somente as mudanças deste escopo nos controles, cartões, textos, testes e registros. Preservar a tradução e o comparativo anteriores. Os hashes de entrada em .git/codex-evidence/controles-comparativo-20261212/before.json identificam o estado local anterior e não constituem cópia dos arquivos.
