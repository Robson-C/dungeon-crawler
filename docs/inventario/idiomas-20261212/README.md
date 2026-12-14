# Inventário em sete idiomas e contorno no desktop

Principal local, 12/12/2026. Escopo autorizado com “pode” sobre 1439160 e alterações locais de criação do herói. A [captura do usuário](referencia.png) mostra o fundo sobrando no exterior da moldura. As imagens, os 30 espaços, o acessório do Goblin, os valores e as regras de combate, venda e reforja foram preservados. Comparação com o equipamento atual fica para outra etapa.

## Implementação

- `inventory-desktop.css` desenha a textura abaixo da moldura em uma camada sem eventos, com oito vértices. O recorte passa pelo interior da faixa de pedra. As dimensões do painel, a moldura original e os alvos do mouse permanecem iguais. As linhas de atributos e os ícones de feitiço foram ajustados para evitar sobreposição. A linha de nível e XP e a largura do cartão têm ajustes próprios em russo.
- `index.html` e `inventory-locales.js` ligam os textos ao idioma do menu. A apresentação consulta os dicionários de criação e ranking por identificador. O modelo continua com seus nomes de origem, inclusive para salvar o ranking. Os idiomas são português do Brasil, inglês, espanhol, russo, chinês simplificado, alemão e francês.
- `inventory.js` atualiza campos e descrições acessíveis, inclusive durante arrasto e reforja. Atualiza o texto do mesmo botão de dado e mantém a reserva até confirmar ou cancelar. `game.js` traduz a identificação do retrato, as habilidades da ficha e os avisos de coleta e mochila cheia.

## Evidências

[Comparação em Canvas](cantos.png) com a textura e a moldura reais, em recortes de um painel de 632 px. Linha superior antes, inferior depois. O quadriculado indica transparência. A imagem é uma composição técnica isolada.

| Verificação na Principal | Resultado |
| --- | --- |
| `node validation/inventario-idiomas.cjs` | Passaram 525 cartões, 105 nomes de feitiços, sete coletas e mudanças de idioma com sacrifício reservado ou venda em curso. Modelos e jogador preservados na inspeção. |
| `node validation/inventario-moldura.cjs --preview` | Passaram os limites de transparência e preenchimento em 632, 910 e 1298 px, 161 verificações de largura e cobertura de 352 caracteres Han. Sem a opção, não grava imagem. |
| `node validation/venda-itens.cjs` | Passaram 75 vendas de catálogo, 36 casos de raridade, oito de equipamentos e sete de cancelamento. O teste anterior falhou ao abrir antes da carga e ao buscar uma categoria inexistente. Agora aguarda a partida e equipa anel no espaço extra. |
| `ferreiro-reforja.cjs` | Passaram 324 casos de compatibilidade e 558 sorteios com preparação leve em memória, sem carregar os atlas. |
| `tooltip-apresentacao-compartilhada.cjs` | Passaram 30 cartões de habilidades e a descrição da espada. Gravação do relatório histórico desativada em memória. |
| `node --check` | Passaram inventory.js, inventory-locales.js e game.js. |

O ambiente de eventos simula o DOM, usa ranking em memória e dispensa a pré-carga dos atlas. O aviso de ausência de FontFaceSet vem desse ambiente. As medidas de texto usam Lora e subconjuntos Noto Serif SC como referência. O navegador interno bloqueou a abertura local neste PC. Continuam pendentes a inspeção nativa da tipografia, do encaixe e das áreas de arrasto e a revisão linguística por falantes dos idiomas.

## Continuidade

Hashes iniciais em `.git/codex-evidence/inventario-idiomas-20261212/before.json`. Entre os arquivos comparados, só mudaram index.html, inventory.js, inventory-desktop.css e game.js. Não houve cópia adicional do projeto. Para reverter, remover apenas os trechos desta etapa, o novo módulo e os testes correspondentes, preservando a seleção e demais alterações locais anteriores. Sem alteração na Frente 2, integração, commit ou publicação.
