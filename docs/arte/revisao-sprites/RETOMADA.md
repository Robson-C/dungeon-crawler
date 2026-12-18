# Retomada da revisão de sprites · 13/12/2026

> 15/12/2026 · Oito golpes básicos do Humano Aventureiro aprovados e [integrados na Principal](../../integracoes/cura-humano-20261215/README.md). Sem publicação. Os relatos anteriores da Frente 2 abaixo são históricos.

> Atualização15/12/2026: prévia superior aprovada e [aplicada na Frente2](ataque-diagonal-superior-01/README.md), somente4:5–8. Seis golpes anteriores preservados. Conferir aplicação armada no visor atual antes de outro refinamento; não retomar revisões antigas como tarefas novas.

> Atualização15/12/2026: prévia da nova orientação inferior aprovada e aplicada na Frente2 como [revisão02](ataque-diagonal-inferior-02/README.md). Quatro golpes retos preservados. Avaliar aplicação armada no visor desta cópia antes de iniciar superiores. Entradas antigas abaixo são históricas.

> Atualização15/12/2026: quatro golpes retos do Humano/Aventureiro aprovados pelo usuário. Diagonais inferiores01 aplicadas somente na Frente2 e aguardam avaliação em [comparar](ataque-diagonal-inferior-01/comparar.html). Superiores ainda reprovadas, fora da primeira etapa. O roteiro anterior abaixo permanece histórico; não retomar a lateral aprovada como tarefa pendente.

**Último aceite do jogador — Humano / Aventureiro, ataque de costas, versão 02.** O trabalho desta frente parou aqui. O próximo passo sugerido é inspecionar o ataque lateral nos dois sentidos e depois os dois pares de diagonais. Começar pelo diagnóstico no visor e apresentar as falhas por quadro. A escolha da próxima direção e qualquer edição nova dependem da confirmação do usuário.

## No PC do trabalho

1. Na raiz indicada por `git rev-parse --show-toplevel`, conferir branch, estado local e último recibo de publicação da Principal. A base da Frente 2 era `1439160` **mais alterações locais**. Esse hash sozinho não contém esta entrega. Usar a cópia integrada que a Principal publicar. Não recriar os caminhos de casa.
2. Ler [instruções do projeto](../../../AGENTS.md), [índice](../../../DOCUMENTACAO.md), [capítulo 13](../../referencia/13-arte-e-animacao.md) e status vigente. Usar as skills versionadas de [desenvolvimento](../../../.agents/skills/chaos-crawl-desenvolvimento/SKILL.md) e [revisão de sprites](../../../.agents/skills/chaos-crawl-revisao-sprites/SKILL.md), incluindo [critérios de movimento](../../../.agents/skills/chaos-crawl-revisao-sprites/references/movimento.md).
3. Abrir o [visor da cópia atual](../../../visor-sprites.html) em Humano / Aventureiro (`human-adventurer`). Comparar o norte com a [prancha aprovada, linha de baixo](ataque-norte-02/human-adventurer/comparacao.png). Se faltar o visor, a skill ou a revisão 02, conferir a versão integrada antes de começar a editar. Os comparativos arquivados mostram uma revisão congelada.

## Situação do personagem de referência

| Vista do jogador | Corrida | Ataque básico |
| --- | --- | --- |
| Direita e esquerda | [Lateral 04](lateral-04/human-adventurer/comparar.html) e sombra aprovadas. O ciclo usa 5:0–7. | 0:5–8, conferir original e espelho. |
| Baixo, de frente | [Sul 02](sul-02/human-adventurer/comparar.html) aplicado em 4 → 3 → 2 → 1 após ajuste da pegada. Sem aceite separado da inversão registrado. | [Sul 02](ataque-sul-02/human-adventurer/normal.webp) aprovado, 1:5–8. |
| Cima, de costas | [Norte 01](norte-01/human-adventurer/comparar.html) aprovado. | [Norte 02](ataque-norte-02/human-adventurer/normal.webp) aprovado, 2:5–8. |
| Diagonais inferiores | [Diagonal 03](diagonal-03/human-adventurer/comparar.html) aprovada. | 3:5–8, reavaliar os dois sentidos. |
| Diagonais superiores | [Diagonal superior 01](diagonal-superior-01/human-adventurer/comparar.html) aprovada. | 4:5–8, reavaliar os dois sentidos. |

O [registro](REGISTRO.md) contém o histórico e as medições. A tabela das 100 combinações é uma triagem anterior. O aceite de uma corrida não aprova o ataque da mesma direção. Após concluir o Aventureiro com o usuário, usá-lo como referência visual para as outras nove classes humanas. Avançar de raça após avaliação. Conferir anatomia e ordem de cada combinação individualmente.

## Como avaliar a próxima direção

- **O herói ataca sempre para a frente dele.** Cima, baixo e diagonais são vistas do jogador. Observar a pose sem espada. O golpe passa à frente do peito. O ombro do braço armado acompanha o tronco e conduz o arco. A referência não é o centro do quadro, a cintura ou os pés.
- Identificar a mão armada depois do espelhamento. A abertura começa do lado dessa mão, atravessa a direção do herói e sai pelo outro lado. Conferir ombro, cotovelo, punho e ponta. No norte aprovado, o tronco encobre parcialmente a mão em 2:6 e 2:7. Os marcadores são estimados. Não elevar o braço para mostrar a espada inteira.
- No visor, comparar repouso e cada fase de corrida com **Atacar** mantendo a direção. Conferir preparo, contato, saída e retorno (colunas 5 a 8), depois a retomada da passada. Alternar espada e marcador de mão, verificar os dois sentidos a 1×, a ¼× e quadro a quadro. Observar a escala do jogo. Registrar se há pose repetida, salto, inversão de mão ou troca de camada. No norte 02 o retorno de 7 para 8 é rápido e já foi aceito.
- Antes de uma correção autorizada, identificar por que a skill deixou passar o defeito e melhorar a verificação primeiro. Preservar o exemplo antigo e um caso correto. Registrar o que só a inspeção visual consegue verificar. Manter as comparações existentes. Não ajustar colisão, área de acerto, dano ou tempos para resolver um problema visual.

## Arquivos e conferência da entrega

Para a Principal, levar também os arquivos novos fora do índice Git. Conferir a pasta completa da skill com scripts e referências, este diretório com as evidências e bases anteriores, [visor](../../../visor-sprites.html) e [controlador](../../../tools/visor-sprites.js), fontes, arte, preparadores e testes. Conciliar os trechos de [gameplay-art.js](../../../gameplay-art.js) (`characterView`, `explorerFrames`, `adventurer`, desenho da arma e sombra) com o trabalho da Principal. Conferir o [Explorador](../../../assets/characters/explorer/README.md), a lateral em `assets/characters/lateral-run-eight/`, derivados em `assets/characters/runtime-50/`, manifestos e [dados de resolução](../../../character-resolution-data.js) em conjunto. Preservar as demais entregas da frente e os históricos próprios.

Conferência sem regravar evidências, na raiz com o Node do projeto e os módulos `@napi-rs/canvas` e `sharp` disponíveis. Rodar em sequência.

```powershell
node .agents/skills/chaos-crawl-revisao-sprites/scripts/regressao.cjs
node validation/ataque-sul.cjs
node validation/ataque-norte.cjs
```

Esses comandos conferem casos históricos e os dois ataques contra as bases das respectivas revisões. Uma alteração posterior do atlas pode exigir separar a verificação histórica da nova revisão. Investigar diferenças antes de alterar expectativas. Para gerar evidências novas quando autorizado, seguir a skill e escolher um nome de revisão inédito.

A validação anterior do norte 02 incluiu duas resoluções, 2.000 desenhos com 25 armas e dez retomadas no visor simulado. Há cinco alertas anteriores de apoio da corrida. Os ensaios em Canvas com DOM simulado não substituem teste nativo. A aprovação visual pelo usuário vale para o que ele viu. Integração e publicação ficam com a Principal.
