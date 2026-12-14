# Comparativo de equipamentos

Principal local, 12/12/2026. Base 1439160 com criação e inventário em sete idiomas já modificados nesta cópia. Escopo confirmado por “pode” e retomado a pedido do usuário. A referência visual é o cartão de item existente, com as mesmas imagens, moldura, tipografia, ícones e cores de raridade. [Amostra em Canvas](amostra.png).

## Comportamento

- Ao passar o mouse ou focar um item na mochila, o cartão Equipado acompanha o da Mochila se houver equipamento de referência. Os cartões ficam juntos quando há espaço e podem ocupar lados opostos do slot. Equipamento vestido e destino vazio mostram um cartão só.
- No Goblin, anel e colar começam no espaço convencional. O cabeçalho identifica o destino e mostra a alternativa. Cada toque de Shift troca a referência, inclusive para o espaço extra vazio ou com acessório de outro tipo. A próxima inspeção começa no destino normal. Nada é movido.
- O cálculo usa os valores escritos nos dois itens. Soma bônus repetidos e mostra a diferença total na última ocorrência, mantendo as linhas individuais da reforja. Ganhos verdes, perdas vermelhas, valores iguais sem marcador. Atributos que desaparecem na troca ficam no final da lista. Dano físico e cada elemento têm diferenças independentes. Se os extremos variam de forma diferente, a ordem é mínimo / máximo. Não se projeta o dano contra um alvo nem se aplicam passivas ou bônus derivados do herói.
- O estado da habilidade considera o destino escolhido e todas as demais peças que permaneceriam equipadas. Uma cópia em outra peça torna a habilidade repetida. Trocar a única fonte por outra da mesma habilidade a mantém. A antiga se perde apenas se a última fonte sair. O Acumulador mantém as regras atuais.
- O cartão de referência é só para leitura. A comparação sai ao arrastar, abrir a reforja, fechar ou perder foco. A troca de idioma preserva a referência durante a mesma inspeção.

## Implementação e verificação

`inventory-comparison.js` reúne leitura das linhas de item, diferenças, cartão equipado e posicionamento. `inventory.js` controla o ciclo de inspeção, tecla e isolamento da reforja. `index.html`, `inventory-desktop.css` e `inventory-locales.js` fornecem elementos, estilos e textos. O ranking continua com instâncias próprias. Entre os arquivos comparados com os hashes de entrada, só mudaram esses quatro arquivos já existentes. Nenhuma alteração em combate, balanceamento, arte, pontuação ou persistência.

| Execução local | Evidência |
| --- | --- |
| `node validation/inventario-comparativo.cjs` | Passaram 30 posições com medidas simuladas, sete idiomas, extremos de dano com sinais opostos, elementos, repetições, atributo perdido, troca, destino vazio, Goblin, Acumulador, perda de foco e reforja. |
| `node validation/inventario-comparativo-visual.cjs --preview` | Cartões em Canvas com dados de teste, rótulos e ícones reais. Maior largura estimada de nível e raridade nos sete idiomas de 213 px para 230 úteis. Sem a opção, não grava imagem. |
| `node validation/inventario-idiomas.cjs` | 525 cartões, 105 nomes de feitiços, sete coletas, 30 espaços e trocas de idioma durante venda e reforja. |
| `node validation/inventario-moldura.cjs` | Três tamanhos, 161 medidas e 357 caracteres Han cobertos. |
| `node validation/venda-itens.cjs` | 75 vendas de catálogo, 36 por raridade, oito equipados e sete cancelamentos. |
| Regressões em memória | Ferreiro com preparo leve sem atlas, 324 combinações e 558 sorteios. Apresentação compartilhada com 30 cartões e inspeção da espada, escrita do relatório histórico desativada. |

Passaram as verificações de sintaxe dos três scripts de execução modificados ou novos. Os testes de eventos usam DOM simulado, sem FontFaceSet. O navegador interno bloqueou a abertura da página local neste PC. O encaixe real em tela, as transições do mouse até os dados de reforja e a rasterização nativa de nomes longos aguardam validação no jogo. A amostra é uma composição isolada.

## Continuidade

Reserva fechada. Sem integração, edição da Frente 2, commit ou publicação. Organização e proteção seguem planejadas. Hashes em `.git/codex-evidence/inventario-comparativo-20261212/before.json`. Reversão pontual dos trechos de comparação, com restauração da leitura de linhas e posição anteriores em inventory.js antes de retirar o novo módulo. Preservar o inventário traduzido e as mudanças da seleção já presentes na base de trabalho.
