# Dicas dos dados e setas da criação

Em 12/12/2026, a Principal aplicou a alteração local P-CRIACAO-DICAS-20261212 sobre 1439160 e as edições anteriores. O usuário incluiu as quatro setas de seleção na autorização dos três dados.

## Comportamento

Os sete controles usam a mesma caixa de ajuda dos títulos, com a moldura do inventário e o fundo de pedra. O dado geral diz **Sorteia Tudo** em português. Cada controle usa seu nome acessível traduzido como texto da dica. Nenhum recebe o atributo HTML `title` na abertura ou nas trocas de idioma.

A dica aparece ao passar o ponteiro e fecha ao sair, clicar, cancelar o ponteiro, perder foco ou sair da tela. Toque e foco isolado não abrem a dica dos controles. Tab e Shift+Tab continuam bloqueados pelo jogo. Os sete botões saem da navegação sequencial e o realce de foco foi separado do realce do mouse. Os nomes selecionáveis e os títulos mantêm suas regras próprias.

## Verificação

- `node validation/criacao-dicas.cjs` passou nas 49 combinações de controle e idioma. Incluiu foco após clique, Tab com e sem Shift, troca de idioma, toque, saída, cancelamento, perda e recuperação do foco, Esc, posicionamento junto às bordas e conferência das regras de estilo. O maior texto com margens e moldura mediu 184 px para um máximo de 290 px.
- `criacao-sorteio-geral.cjs`, `criacao-rolagem.cjs`, `controles-icones.cjs`, `titulos.cjs` e `criacao-idiomas.cjs` passaram. O último executou 700 cliques com a saída redirecionada em memória para o diretório privado de evidências, preservando o relatório anterior.
- DOM simulado com aviso de FontFaceSet indisponível no cabeçalho. A [amostra em Canvas](amostra.png) usa os arquivos da interface para conferir recuos e texto. O navegador interno estava indisponível nesta conversa. Foco, posição e aparência reais ainda precisam de conferência nativa.

## Manutenção

`index.html` declara os botões. `creation-i18n.js` vincula os eventos uma vez e atualiza os rótulos de `creation-locales.js`. `title-view.js` compartilha o tooltip e conserva a privacidade dos títulos bloqueados. `creation.css` e `style.css` separam o realce dos ícones. A regressão de sorteio geral agora confere o rótulo acessível.

Para reverter, retirar somente os trechos dessa entrega e o teste novo. Os hashes iniciais ficam em `.git/codex-evidence/P-CRIACAO-DICAS-20261212/before.json`. Sem cópia integral, alteração da Frente 2, sincronização, commit ou publicação.
