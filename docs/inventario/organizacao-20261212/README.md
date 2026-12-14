# Organização da mochila — 12/12/2026

P-INVENTARIO-ORGANIZAR-20261212. Aplicada na Principal em 1439160 com alterações locais anteriores preservadas. O usuário confirmou o botão dividido com “pode”. Sem integração ou publicação.

## Como usar

As duas setas à esquerda abrem ou fecham a lista. Um losango dourado identifica o modo. Clicar fora fecha a lista. O botão à direita começa com “Organizar” e passa a mostrar o critério aplicado e a direção.

| Modo | Aplicação |
|---|---|
| Geral | O botão à direita alterna Categoria → Nível → Nome, sempre na direção padrão. A partida começa nesse modo. Voltar a Geral prepara o próximo clique para Categoria e mantém a mochila como está até lá. |
| Categoria | Armas, elmos, armaduras, botas, colares e anéis. Inverter coloca os anéis primeiro e as armas por último. |
| Nível | Do menor para o maior. Equipamento inicial sem nível explícito conta como nível 1. |
| Nome | Ordem alfabética do nome exibido no idioma ativo, usando as regras de ordenação desse idioma. |

Selecionar um critério específico já ordena pela direção padrão. Cada clique seguinte à direita inverte a direção. Empates preservam a ordem relativa. O estado pertence à partida e permanece ao fechar a mochila ou descer de andar. Mudar o idioma, recolher ou mover itens não reorganiza a mochila automaticamente.

## Implementação e conferência

- index.html, inventory-desktop.css e inventory-locales.js compõem o controle com a placa do ranking, setas vetoriais e texto traduzido. A [amostra em Canvas](amostra.png) representa o modo inicial e a lista aberta em Nível decrescente. Reutiliza a arte do jogo. O arquivo local teve acesso bloqueado no navegador interno na revisão anterior. Conferência visual e interação nativas pendentes.
- inventory.js move as entradas completas, mantendo cadeados, propriedades e duplicatas. Só reorganiza os 30 espaços da mochila. Vazios ficam no fim. Arrasto e reforja impedem a organização. Equipamentos vestidos, combate, venda e regras de atributos permanecem inalterados.
- Passaram em Node os testes inventario-organizar, inventario-protecao, inventario-comparativo, inventario-comparativo-visual, inventario-idiomas, inventario-tab, venda-itens, controles-icones e inventario-moldura de validation/. Testados ciclo, três inversões, empates, 30 cópias com uma protegida, inventário vazio, reinício, idiomas, arrasto e reserva. Medidas em Canvas cobriram 224 verificações e a cobertura de 369 caracteres chineses. ferreiro-reforja passou com preparação reduzida em memória, 324 casos de regras e 558 sorteios.
- Para reverter, retirar apenas o controle, a ordenação e os testes e textos correspondentes. Manter proteção e comparativo anteriores. Assinaturas de entrada em .git/codex-evidence/inventario-organizar-20261212/before.json.
