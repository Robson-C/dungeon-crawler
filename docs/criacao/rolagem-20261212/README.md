# Rolagem de raça e classe em 12/12/2026

[Prévia animada](sorteio.gif) · [Teste de idiomas](functional.json) · [Arte-base das faixas](../faixa-continua-20261212/README.md)

A Principal aplicou o escopo confirmado por “pode” sobre 1439160 e as alterações locais anteriores. A arte, os idiomas, os atributos e as regras das origens permanecem iguais.

## Comportamento

- Em `game.js`, clicar no dado sorteia a opção em intervalos iguais. Outro valor aleatório define a duração entre 0,8 e 1,4 segundo. Cada linha tem um único movimento ativo. O índice visível segue a ordem da seta direita, com desaceleração. Um resultado repetido percorre a lista inteira.
- O giro e os saltos do dado seguem o mesmo relógio dos nomes. `creation.css` aplica o movimento ao ícone, preservando o alvo de clique. O efeito de pressionar continua nas setas. Com redução de movimento do sistema, o resultado é imediato.
- A escolha confirmada, o retrato e os atributos só mudam ao concluir o sorteio. Um novo clique no dado substitui a rolagem da própria linha a partir do nome visível. Um clique em nome ou seta assume a escolha manual naquela linha. A troca de idioma preserva a rolagem.
- Entrar na masmorra conclui os resultados pendentes antes de carregar a aparência. Voltar ao menu ou usar Esc cancela os movimentos. A entrada pelo botão Jogar mantém o sorteio inicial imediato.

## Testes e limites

- `node validation/criacao-rolagem.cjs` passou. Conferiu 40 limites de sorteio, avanço circular, duração, desaceleração, repetição, cliques rápidos, troca de idioma, escolha manual, Esc, redução de movimento e entrada antecipada com os dois dados ativos.
- `node validation/criacao-idiomas.cjs` passou nos sete idiomas, com 700 cliques nas opções e sorteios nas duas linhas. `node validation/controles-icones.cjs` e `node --check game.js` passaram. De `validation/criacao-atributos.cjs` foi executado apenas o bloco de seletores e entrada pelo menu, isolado em memória com a preparação leve de `catalogo-idiomas.cjs`.
- Os testes usaram DOM e relógio simulados, sem carregar os atlas de combate. O aviso de FontFaceSet refere-se ao texto reserva do cabeçalho. A prévia em Canvas usa a arte do projeto e os nomes e transformações lidos da execução com sorteios controlados. Foram conferidos quadros de início, giro e chegada. O navegador interno já havia bloqueado o arquivo local. O ritmo e o clique em navegador real permanecem sem avaliação nativa.

## Continuidade

Reserva encerrada. Sem integração, alteração da Frente 2, commit ou publicação. Para reverter, restringir a mudança aos seletores de criação, animação do dado, ajustes de testes e registros desta etapa. Os hashes de partida dos quatro arquivos existentes ficam em `.git/codex-evidence/criacao-rolagem-20261212/before.json`. Preservar o trabalho anterior.
