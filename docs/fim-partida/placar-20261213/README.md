# Fim da partida · 13/12/2026

Na Principal, o usuário escolheu a proposta A e autorizou a implementação com “pode”. Base 1439160 com edições locais preservadas. A referência visual aprovada é a tela com portal, pedestal à esquerda, placar e recompensa à direita. O aceite da implementação no navegador continua pendente.

## Tela e interação

- O painel ocupa a área do jogo. O cabeçalho externo deixa de repetir o andar enquanto o placar está aberto. As duas regiões de ação seguem as placas da arte. Menu principal sai da partida e Jogar novamente mantém a escolha do herói e inicia outra partida.
- O cenário foi limpo a partir da imagem fornecida usando ImageGen. A versão WebP em `assets/end/hall.webp` tem 1672 × 941 px e 317.398 bytes. Não contém palavras, números nem herói. A taça fica em `assets/end/cup.svg`. O texto do título em uso fica na placa de pedra de Instruções. O personagem usa o segundo quadro da folha estática ativa, com a pose do jogo. A ilustração do esboço tinha uma passada diferente.
- `index.html` carrega `end-locales.js`, `end-screen.js` e `end-screen.css`. Foram removidas as regras do cartão antigo em `style.css`, `ranking.css` e `titles.css`. A interface segue a largura do quadro. A altura da área do jogo difere ligeiramente da proporção da arte original.
- `game.js` conserva o cálculo e os recibos de fim de partida. `ranking-view.js` encaminha também o retorno assíncrono da gravação. Um recorde pessoal absorve o recorde da mesma métrica por combinação. Sem recorde, o total ocupa o espaço livre. As sessões de teste e os avisos de gravação têm textos próprios.
- `title-view.js` encaminha o recibo de título e atualiza a grade existente. O título equipado vem do herói da partida. O título recebido e seu efeito vêm do catálogo. Se já estiverem todos liberados naquela faixa, a área dourada informa que a coleção da faixa está completa. A troca de idioma reapresenta os dados e não concede outra recompensa.

## Evidências

Composições auxiliares em Canvas, 908 × 522, usando arquivos locais e textos da interface em DOM simulado. [Português](canvas-pt-BR.jpg) · [Inglês](canvas-en.jpg) · [Espanhol](canvas-es.jpg) · [Russo com avisos](canvas-ru.jpg) · [Chinês](canvas-zh-CN.jpg) · [Alemão sem recorde e com faixa completa](canvas-de.jpg) · [Francês](canvas-fr.jpg).

- `node validation/fim-tela.cjs` passou com 100 quadros de heróis, 30 títulos em sete idiomas, troca de idioma com o resultado aberto, recordes globais e por combinação, perfil, faixa completa, avisos, teste, reinício e menu. A verificação de quadros mede a área opaca vertical. A verificação de traduções compara os textos com o catálogo. Também foi conferida a cobertura dos 70 caracteres distintos dos novos rótulos chineses nas fontes locais.
- `ranking-integracao.cjs`, `titulos.cjs` e `criacao-sorteio-geral.cjs` passaram. O ranking passou pelas 100 combinações. O perfil e o ranking são descartáveis nos testes.
- `fim-partida-titulos.cjs` e `telas-progresso.cjs` passaram com pré-carga leve em memória nos processos de teste, sem varrer todas as artes, preparar a cena ou desenhar a sala. Os testes aguardam o carregamento assíncrono e conferem a nova apresentação. Foram exercitados 0, 500, 501, 1.000, 1.001, 3.000, 3.001 e 282 pontos, uma única gravação e sorteio por conclusão, recarga do perfil, vendas, combate e recomeço.
- O navegador interno ficou indisponível. O DOM simulado registrou o aviso de FontFaceSet indisponível do cabeçalho. As composições não executam o layout do navegador ou a medição de texto por CSS. A interação nativa, o armazenamento real e o encaixe em diferentes janelas continuam sem confirmação.

## Continuidade

Reserva encerrada na Principal. Sem sincronização, commit ou publicação. A Frente 2 mantém a produção própria de sprites. Para reverter, retirar somente os arquivos novos e os trechos do placar, testes e registros desta etapa. As impressões digitais iniciais ficam em `.git/codex-evidence/P-FIM-PARTIDA-20261213/before.json`. Preservar o trabalho da criação, do inventário e os demais ajustes anteriores.
