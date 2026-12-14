## Apresentação da venda — 12/12/2026

[Placas e área de venda](../inventario/placas-venda-20261212/README.md). A área de venda do PC ganha fundo rebaixado e bolsa decorativa. O preço usa o mesmo evento de arrasto e as regras de proteção permanecem.

## Organização da mochila — 12/12/2026

As setas abrem a escolha do modo. Geral alterna categoria, nível e nome. Cada modo específico ordena ao ser escolhido e permite inverter a ordem. A configuração dura a partida. Arrasto e reforja bloqueiam o controle. [Comportamento e testes](../inventario/organizacao-20261212/README.md).

## Proteção individual — 12/12/2026

Botão direito alterna a proteção de uma cópia na mochila ou equipada. Bloqueia venda e sacrifício, inclusive de peça já reservada. Permite reforjar o item protegido. [Regras e testes](../inventario/protecao-20261212/README.md).

## Dicas dos espaços — 12/12/2026

Espaços da mochila e de equipamento mantêm aria-label e dispensam title em todos os idiomas. Os itens ocupados conservam os cartões de inspeção e comparação. [Teclado](11-interface-e-controles.md).

## Comparativo de equipamentos — 12/12/2026

Inspecionar a mochila compara os atributos diretos dos itens e indica habilidades novas, repetidas, mantidas ou perdidas. Todas as peças equipadas da categoria aparecem juntas, inclusive o acessório extra do Goblin quando corresponde. Cada troca recebe sua própria comparação. [Regras, arquivos e verificações](../inventario/controles-comparativo-20261212/README.md). Substitui o estado planejado de comparação e sinalização de habilidades indicado nas entradas anteriores.

## Inventário em sete idiomas — 12/12/2026

O idioma escolhido no menu atualiza a ficha, os espaços, as descrições dos itens, os avisos de coleta, a venda e a reforja. A apresentação consulta os identificadores sem modificar os itens ou os dados salvos. Mudar de idioma mantém arrasto, seleção e reserva do sacrifício. [Implementação e limites](../inventario/idiomas-20261212/README.md).

## Melhorias de inventário — atualização de 12/12/2026

Ativos: arrasto, restrição/troca de slots, tooltip, venda e reforja. Também ativos em 12/12, comparação com equipado, proteção contra venda e sacrifício e indicação de habilidade nova ou repetida. Organizar preserva itens protegidos e usa uma fila contínua.

# Inventário, venda e reforja

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Posições e troca

Trinta posições na mochila; seis equipamentos (elmo/armadura/botas/arma/colar/anel). Goblin habilita sétimo para anel OU colar. Vazio mostra ambos os ícones, ocupado somente item. Mochila não concede atributos/habilidades.

Arraste com pointer events e esquerdo; deslocar 5 px cria imagem arrastada. Troca devolve o substituído ao espaço exato de origem. Equipar exige compatibilidade nas duas direções. Desequipar para mochila exige espaço vazio: não troca diretamente por item já na mochila. Entre posições da mochila pode trocar. Destino inválido mantém objetos.

reset repõe apenas initialItem: espada inicial, demais vazios. addItem usa primeira vaga ou retorna false. Fechar/perder foco limpa arraste/tooltip sem pausar mundo. Inventário captura novos comandos, mas ordem de combate/deslocamento anterior continua.

## Venda

Arraste ao campo remove e credita Pérolas: Normal 1/Raro 2/Épico 3; sem raridade conta Normal. Exige aberto, partida ativa, foco e sem escolha de nível. Remove antes do crédito para evitar duplicação; se onSell recusar, restaura item. Recompõe bônus/habilidades. Saldo entra na pontuação, não persiste como equipamento.

## Reforja do Ferreiro

Cada extra elegível recebe dado no tooltip. Clique abre painel; arrastar doador da mochila apenas reserva, sem consumir. Soltar arraste não fecha pelo clique sintetizado. Clique externo cancela e libera reserva; enquanto aberto, movimentos ficam restritos ao campo de doador.

Doador diferente do alvo, mesma categoria e raridade igual ou superior; nível do doador não determina resultado. Confirmar revalida alvo, extra original, doador, estado e classe; sorteia pela tabela/posição do extra no nível do alvo. Consome um material e troca só o extra escolhido. Pode repetir/piorar; base, outros extras, dano da arma e habilidade são preservados.

RNG apenas na confirmação. Erro/valor inválido não consome; falha de onChange restaura extras e doador. Não escolhe manualmente atributo.

## Exemplos e bordas

Colar raro alvo aceita colar épico, não anel raro, embora ambos caibam no acessório do Goblin. Equipado pode ser alvo; doador vem da mochila. Morte/fechamento invalida interação. Reforja não muda nível: item perfeito pode continuar defasado em andares profundos. Eventos nativos e hover não foram testados aqui.

## Estado da interface e consistência do objeto

Mochila/equipamento/venda estão ativos; o slot extra e a reforja atuais são mudanças locais da Principal, ainda não publicadas nem sincronizadas nas duas frentes. Mesmo com tooltip/painel de reforja aberto, o mundo continua simulando. Apenas o nível pausa a run: um inimigo pode matar o herói durante o arraste ou reserva.

Arraste válido conserva a referência/instância e seus valores. Uma troca equipada precisa aceitar o item substituído também no slot de origem; o extra do Goblin aceita colar/anel, mas isso não transforma anel em colar para reforja. Ao desequipar para mochila ocupada, a troca direta não é permitida. Movimento inválido não consome item.

| Ação | Notificação | Dependências afetadas |
| --- | --- | --- |
| Equipar, remover, trocar ou vender equipado | onChange → refreshEquipmentBonuses e syncEquipment | Atributos, recurso máximo/atual limitado, acesso às habilidades, repetições e HUD |
| Mover só na mochila | Redesenho das posições | Não aplica atributos nem muda a potência/recarga de habilidades |
| Reservar sacrifício | Marca doador na mochila e estado do painel | Não rola atributo e não consome antes de confirmar |
| Confirmar reforja | Revalida e troca um extra; onChange | Recompõe se necessário; não rola habilidade, raridade, nível ou modelo |
| Cancelar/fechar/perder foco | Limpa estado transitório de interface | Não pausa perigos nem devolve ação de combate cancelada anteriormente |

A reforja só aparece ao Ferreiro e só para extra elegível pelas tabelas. Alvo pode estar equipado ou na mochila; doador deve vir da mochila. Mesmo nível não é exigido. Raridade igual ou superior e categoria igual são exigidas; o índice do extra define a distribuição de acessórios. Resultado pode repetir exatamente o anterior, e não há escolha entre resultados.

Clique fora do painel cancela; o clique sintetizado ao terminar um arraste é tratado para não cancelar a reserva recém-feita. Morte/estado inválido bloqueia confirmação; rollback de falha restaura material/extra, não representa uma tentativa gratuita escolhida pelo usuário. A definição do próximo atributo é feita somente na confirmação válida.

## Fontes e cobertura disponível

- [inventory.js](../../inventory.js): canMove, moveItem, beginDrag, reserveDonor, confirmForge, sellItem e reset.
- [items.js](../../items.js): canReforgeExtra, canSacrificeForReforge e rollReforgedExtra.
- [game.js](../../game.js): canSellInventoryItem, itemSaleValues e inventoryView.

Testes relacionados (execuções da integração atual discriminadas no parecer): [ferreiro-reforja.cjs](../../validation/ferreiro-reforja.cjs), [inventario-acoes-continuas.cjs](../../validation/inventario-acoes-continuas.cjs), [origens-dez.cjs](../../validation/origens-dez.cjs). Ver [bateria vigente](../../validation/README.md). Leitura estática não comprova layout, fluidez ou equilíbrio.
