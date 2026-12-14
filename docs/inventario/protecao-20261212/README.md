# Proteção de equipamentos — 12/12/2026

P-INVENTARIO-PROTECAO-20261212. Escopo autorizado por “pode”, aplicado na Principal local sobre 1439160 com alterações anteriores preservadas. Sem sincronização, commit ou publicação.

## Comportamento

Clique direito no espaço ocupado da mochila ou do equipamento alterna o cadeado. O marcador acompanha a cópia durante trocas e mudanças de andar. Permite equipar, desequipar e melhorar o item na reforja. Uma nova partida começa sem proteções. Cliques durante o arrasto não alteram o cadeado.

A venda rejeita a peça protegida sem crédito e mostra a proteção no lugar do preço durante o arrasto. A reforja verifica a proteção ao reservar e ao confirmar. Proteger o sacrifício reservado ou tentar substituí-lo por um protegido cancela a reserva, mantém o painel aberto e exige outra escolha. Desproteger uma peça não confirma seu consumo.

## Implementação e revisão

- Em inventory.js cada entrada conserva o item original e o sinal de proteção. Duas entradas podem até apontar para o mesmo modelo. O estado não entra no catálogo, no cálculo dos atributos ou no histórico. Uma organização futura deve mover entradas completas.
- inventory-locales.js contém os avisos nos sete idiomas. inventory-desktop.css usa a silhueta de cadeado da grade de títulos com corpo dourado cheio e contorno escuro. [Amostra técnica em Canvas](cadeados.png) em três larguras de painel, 632, 910 e 1298 px. Reduzido após conferir a sobreposição da primeira versão sobre as armas. O navegador interno bloqueou o arquivo local na revisão anterior. A aparência e os gestos nativos continuam sem validação em navegador.
- Passaram em Node os testes inventario-protecao, venda-itens, inventario-comparativo, inventario-comparativo-visual, inventario-idiomas, inventario-tab, controles-icones e inventario-moldura em validation/. Cobertura dirigida de cópias idênticas, espaço extra do Goblin, arrasto, venda, cancelamento de reserva, reforja do próprio item protegido, troca de idioma, mudança de andar e reinício. Medidos 168 textos e cobertura de 358 caracteres chineses. ferreiro-reforja passou com preparação leve em memória, sem carregar todos os atlas, com 324 casos de regras e 558 sorteios.
- Para reverter, remover apenas a proteção e os respectivos testes, textos, indicadores e registros. Preservar as alterações anteriores de inventário, controles e comparação. As assinaturas em .git/codex-evidence/inventario-protecao-20261212/before.json identificam a base local de entrada. Organização automática continua pendente.
