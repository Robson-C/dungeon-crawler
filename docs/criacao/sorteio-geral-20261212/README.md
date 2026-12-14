# Sorteio inicial e dado geral em 12/12/2026

[Animação das duas entradas](sorteio-geral.gif) · [Português](creation-pt-BR.jpg) · [Inglês](creation-en.jpg) · [Espanhol](creation-es.jpg) · [Francês](creation-fr.jpg) · [Russo](creation-ru.jpg) · [Alemão](creation-de.jpg) · [Chinês simplificado](creation-zh-CN.jpg)

## Contrato da criação

A Principal aplicou o “PODE” sobre 1439160 e o trabalho local anterior. Esta versão substitui a abertura imediata da [rolagem individual](../rolagem-20261212/README.md).

- Jogar sorteia uma raça e uma classe, preservando o título escolhido. Cada linha tem seu próprio tempo. O pedestal, os valores e as descrições ficam vazios até a conclusão conjunta. A prévia só recebe a aparência final.
- O dado maior, à direita do herói, sorteia também um título. O destaque percorre apenas os desbloqueados. Com um único título, ele permanece destacado. Sem títulos liberados, só raça e classe são sorteadas. O destaque transitório não aplica bônus nem grava o perfil.
- Um novo clique no dado geral substitui o grupo pendente. Os dados individuais, as setas, os nomes e a escolha manual de título continuam disponíveis. A escolha manual substitui o resultado correspondente. Entrar resolve os resultados pendentes antes de preparar o personagem. Esc e Voltar descartam os movimentos. A opção de redução de movimento mantém o resultado imediato.

## Implementação

`game.js` controla os sorteios, interrupções e a entrega conjunta. `index.html` e `creation.css` reutilizam o dado de bronze de 42 unidades no controle geral e mantêm os individuais com 35. `title-view.js` e `titles.css` distinguem o realce temporário da seleção confirmada. `creation-locales.js` e `creation-i18n.js` fornecem rótulo e dica em sete idiomas. A regra de progressão e o catálogo de títulos permanecem intactos.

## Evidências na Principal

- `node validation/criacao-sorteio-geral.cjs` passou com 0, 1, 5 e 30 desbloqueios, entrada antecipada pelos dois caminhos, múltiplos cliques, seleção manual, troca de idioma, cancelamento, movimento reduzido, perfil preservado e contagem de atribuições da imagem à prévia.
- `node validation/criacao-rolagem.cjs`, `node validation/titulos.cjs` e `node validation/controles-icones.cjs` passaram. [Idioma e seleção](functional.json) e [3.472 verificações de encaixe](layout.json) passaram em `criacao-idiomas.cjs` e `criacao-layout.cjs`. O teste `titulos-visuais.cjs` passou em 100 prévias e 9.000 verificações de espaço com pré-carga reduzida em memória. Em `criacao-atributos.cjs`, foi executado o bloco de seletores e entrada com preparação leve, aguardando a abertura animada.
- Testes que configuram um herói fixo agora concluem o sorteio de entrada antes de impor o cenário. Além dos testes acima, esse ajuste alcança `harness.cjs`, `fim-partida-titulos.cjs`, `inicio-sem-leitura-pixels.cjs` e `previa-criacao.cjs`. Esses três últimos roteiros não foram executados integralmente.
- DOM e relógio simulados, com aviso de FontFaceSet para o cabeçalho. A prévia em Canvas usa as artes e fontes locais, um perfil descartável com todos os títulos e resultados controlados. Foram conferidos quadros durante a abertura, a revelação e o sorteio geral. A abertura local no navegador interno havia sido bloqueada. Permanecem pendentes o aceite em navegador e a medição nativa de desempenho.

## Continuidade

Reserva encerrada na Principal. Sem alteração da Frente 2, sincronização, commit ou publicação. Para reverter, limitar a mudança aos controles da criação, destaque dos títulos, rótulos, testes e registros da etapa. Os hashes iniciais dos arquivos existentes ficam em `.git/codex-evidence/criacao-sorteio-geral-20261212/before.json`. Preservar as alterações locais anteriores.
