# Criação do herói em 12/12/2026

A Principal aplicou localmente o escopo confirmado com “pode” sobre 1439160 e as mudanças já presentes. [Português](creation-pt-BR.jpg) mostra as duas habilidades fixas e um título. [Espanhol](creation-es.jpg) mostra a distribuição sem título. Outras composições em [inglês](creation-en.jpg), [alemão](creation-de.jpg), [francês](creation-fr.jpg), [russo](creation-ru.jpg) e [chinês simplificado](creation-zh-CN.jpg). O perfil de teste tem os 30 títulos liberados.

## Arquivos e referências

- `index.html`, `creation.css` e os trechos de seleção de personagem em `game.js`. Cinco opções por faixa, com seleção dourada central, dois vizinhos de cada lado e navegação circular. Em russo, a linha de classe reserva mais espaço aos nomes vizinhos. As primeiras medidas com Guardião e Monge no centro mostraram que Aventureiro e Acumulador precisavam de mais espaço juntos.
- O painel direito reutiliza a pedra e o bronze do painel de atributos e o divisor do catálogo. Os textos continuam vindo de `creationText`. O título ocupa o meio quando selecionado. Os ícones de Dragão, Boneco de Neve, Curandeiro e Alquimista seguem `fixedAbility`. O ajuste tenta primeiro o cabeçalho separado, depois na mesma linha e por último uma fonte menor. Recalcula após redimensionamento e carregamento das fontes.
- Preservados os dez integrantes de cada lista, sorteio, setas, regras, grade de títulos, perfil, traduções e sprites. Sem alteração da Frente 2 ou da pontuação final.

## Verificação na Principal

- `node validation/criacao-idiomas.cjs` passou. [Registro funcional](functional.json) com 700 cliques simulados nas cinco posições dos dois seletores, dez seleções iniciais e sete idiomas. Também conferiu setas, dado, ícones, título ausente/presente, ordem de ajuste com medidas simuladas e preservação da partida.
- `node validation/criacao-layout.cjs` passou em 3.388 verificações de medidas, com larguras de 908, 925, 1160 e 1672 px. [Relatório](layout.json) inclui os máximos de altura dos três blocos na configuração mais compacta. A revisão das composições cobriu os sete idiomas.
- `node validation/controles-icones.cjs` e `node --check game.js` passaram. No ambiente simulado, o aviso de FontFaceSet indica o uso do texto de reserva no cabeçalho. A composição separada registra as fontes do projeto no Canvas.
- O navegador interno bloqueou a abertura do arquivo local. A conferência de CSS e interação no navegador continua pendente. As imagens são composições auxiliares em Canvas. Em conferência nativa, observar em especial a classe em russo, a mudança de idioma com a tela aberta e as combinações longas com título.

## Continuidade

Reserva encerrada na Principal, sem sincronização, commit ou publicação. Para reverter, retirar apenas os novos vizinhos, blocos de descrição, estilos e lógica desta entrega, junto dos respectivos testes e registros. Os hashes anteriores de index.html, game.js, creation.css e validation/criacao-layout.cjs ficam em `.git/codex-evidence/criacao-tracos-seletores-20261212/before.json`. São identificadores de conferência. Os arquivos continham trabalho local anterior e não devem ser restaurados integralmente a partir de HEAD.
