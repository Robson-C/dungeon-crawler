# Faixas de raça e classe em 12/12/2026

[Detalhe](seletores.png) · [Português](creation-pt-BR.jpg) · [Inglês](creation-en.jpg) · [Espanhol](creation-es.jpg) · [Francês](creation-fr.jpg) · [Alemão](creation-de.jpg) · [Russo](creation-ru.jpg) · [Chinês simplificado](creation-zh-CN.jpg)

## Escopo confirmado

Principal em 1439160 mais alterações locais. “pode” autorizou o acabamento das faixas, setas e dados. Continuam vigentes o [painel de descrições e os cinco nomes clicáveis](../tracos-seletores-20261212/README.md). Sem mudança de texto, posição das ações, sorteio, regras, demais telas ou Frente 2.

## Implementação

- A placa antiga usava preenchimento esticado em `style.css`. Seu arquivo continua preservado. As duas faixas em `index.html` usam agora peças decorativas fora da interação e da árvore de acessibilidade. Os botões mantêm IDs e nomes acessíveis.
- `creation.css` monta a borda e os chanfros com as placas sem texto `score.png`, `history.png` e `depth.png` de `assets/ranking/`. A referência é o basalto com bisel de bronze adotado em Organizar. A altura define a escala de cada peça, sem alongar os veios. A face de cada opção acompanha a largura do botão para manter as juntas fora do texto. A primeira composição com juntas fixas interferia nos nomes longos em francês e russo.
- O dado de três faces e a seta são vetores novos em `assets/creation-localized/selector-die.svg` e `selector-point.svg`. O desenho fica centralizado em uma caixa quadrada. A seta anterior espelha a próxima. O realce e a resposta ao clique preservam a posição dos controles.

## Evidências e limites

- `node validation/criacao-layout.cjs` passou em [3.444 verificações](layout.json) nas larguras 908, 925, 1160 e 1672, inclusive dimensões das placas e dos símbolos. Conferência das composições em sete idiomas, comparação com as faixas anteriores na escala de referência e reduzida.
- `node validation/criacao-idiomas.cjs` passou com [700 cliques simulados](functional.json) nas opções, mais os casos de setas e sorteio. `node validation/controles-icones.cjs` também passou. A simulação de DOM usa texto de reserva no cabeçalho pela ausência de FontFaceSet.
- As imagens foram compostas com Canvas usando os arquivos do projeto. O navegador interno já havia bloqueado o arquivo local nesta cópia. Conferência nativa de composição, hover, clique e aceite visual pendentes.

## Continuidade

Reserva encerrada na Principal. Sem integração, commit ou publicação. Reverter apenas a marcação das faixas, estilos, SVGs, testes e registros desta etapa. Os hashes prévios de index.html, style.css, creation.css e validation/criacao-layout.cjs estão em `.git/codex-evidence/criacao-faixas-dados-20261212/before.json`. Preservar o trabalho anterior e o histórico de amostras. Ao reverter, apontar novamente as saídas dos dois testes da criação para a pasta da etapa anterior.
