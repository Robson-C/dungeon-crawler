> **Cabeçalho vigente, 11/12/2026:** [Tipografia A aplicada](../interface/tipografia-cabecalhos-a-20261211/README.md), textoHTML/canvas decorativo emsete idiomas. Composição: [cabeçalho comum do Catálogo](../interface/cabecalhos-ranking-20261211/README.md): Voltar à esquerda e título central com ornamentos, sem placa grande. Corpo, paginação, sete temas/17 páginas e sete idiomas preservados. Testado localmente; aceite visual/CSS nativo pendentes. Placa grande da etapa anterior é histórica e não está ativa. Sem sync/commit/push.

> **Vigente,11/12/2026:** [placa e navegação do Catálogo](placas-catalogo-20261211/README.md). Nova placa grande separada, textura sem blur e contador com setas/1/2 usando artes originais do Catálogo. Conteúdo/sete idiomas/layout interno preservados. Referência do pager confirmada; nova aplicação de título aguarda aceite visual. Resultados antigos são históricos nas partes substituídas. Sem sync/commit/push.

> **Vigente,11/12/2026 — Principal local:** [layout e sete idiomas](idiomas-layout-20261211/README.md).17páginas respondem ao idioma selecionado; margens/nota/rodapé revistos. Funcionamento testado; revisãoCSS nativa/linguística pendente. A captura do usuário rejeitou a composição anterior; os resultados antigos abaixo não certificam esta revisão. Sem sync/commit/push.

> **Vigente — Principal local,11/12/2026:** [altura e controles atuais](padrao-20261211/README.md). Mesma altura do menu/ranking; Voltar/Anterior/Próxima usam placa original do menu, sem deformação; contador sem placa. Sete temas/17páginas e textos preservados. Testes locais passaram, visualCSS nativo pendente. Os registros de origem/integração/proporção abaixo são históricos, não descrevem a cópia atual. Sem sync/commit/push.

> **Tamanho vigente — Principal local, 10/12/2026:** Instruções usa o limite de largura do menu (1160 px, limitado pelo viewport/altura) e borda externa de 1 px; removida a ampliação exclusiva de main para 1600 px. [Contrato e validação](../ranking/margens-telas-20261210/README.md). Arte/proporção/textos/páginas preservados. Visual nativo pendente, sem publicação/sync.

# Como jogar — tela própria, 05/12/2026

**Concluída e ativa somente na Frente 2.** Escopo confirmado pelo usuário: substituir o diálogo de instruções com scroll por uma tela própria, no mesmo universo visual do menu/catálogo, explicando os fluxos da partida em linguagem simples. Base `76fee4473b5abc149f717949411ddacdc630b4d8` mais entregas locais. Sem integração, commit ou publicação.

## Organização

O botão Instruções do menu abre Como jogar. Sete temas à esquerda e páginas curtas à direita. Não há rolagem interna longa; Anterior/Próxima e as setas esquerda/direita mudam a página do tema. Trocar de tema volta à primeira página dele. Voltar ao menu e Esc retornam ao menu e devolvem foco a Instruções. As setas cima/baixo também navegam entre os botões de tema quando têm foco.

| Tema | Páginas | Conteúdo |
| --- | ---: | --- |
| A partida | 2 | Explorar, descer sem limpar, inimigos finitos, baús/chefe opcionais, sem retorno e sem cura de descida |
| Comandos | 2 | Cliques para mover/atacar/recolher/abrir, cancelamento, Isca e leitura do HUD |
| XP e atributos | 2 | XP conforme diferença de nível, 1.000 XP, dois pontos livres, pausa da distribuição e função dos atributos |
| Habilidades e mira | 3 | Equipar, slots/atalhos, Energia/recarga, Próprio/Ao redor/Direção/Inimigo/Local, evolução, pulso e unidade |
| Saque e sorteios | 4 | Drop → categoria → nível → raridade → atributos → aparência; habilidade independente, raridades/extras repetidos e base dos acessórios |
| Inventário e venda | 2 | Equipar, mochila cheia, vender por 1/2/3 Pérolas, inventário ativo e reforja do Ferreiro |
| Pontuação e perfil | 2 | Três parcelas da pontuação, exemplo, morte, sorteio de título faltante e perfil local sem salvar a partida |

Total: **17 páginas**. As descrições específicas de raças/classes/títulos continuam na criação; itens, inimigos e habilidades continuam no Catálogo. O guia explica como os sistemas se conectam sem duplicar todas as fichas ou apresentar detalhes de implementação ao jogador.

[Visão das 17 páginas](paginas.png) · [Página inicial em composição](composicoes/descent.png) · [Fluxo de saque](composicoes/rolls.png). São composições de verificação, não screenshots nativos.

## Arquivos e separação

- `index.html`: CSS/scripts novos e substituição apenas do antigo diálogo por uma section oculta. Textos, fluxos, seleção e botões são elementos reais, não pintados numa imagem.
- `game.js`: removida a referência ao diálogo e trocada a chamada de abertura para `instructionsView.open()`. Nenhuma outra lógica de jogo foi modificada nesta tarefa.
- `instructions-content.js`: rótulos e textos centralizados, IDs estáveis de tema/página; revisão de texto ou tradução não precisa alterar a lógica da tela.
- `instructions.js`: renderização, paginação, foco e teclado; recebe somente dados de leitura das regras atuais. Não usa sorteio, não grava perfil, não modifica atributos nem inicia partida.
- `instructions.css`: estilo restrito à tela, dimensionado pelo cenário 1672×941; o cenário mantém sua proporção, mas main agora segue o mesmo limite do menu. As demais telas/CSS não mudaram.
- `assets/instructions/background.webp`: cenário completo novo, aproximadamente 197 KiB. Fontes/recibo de arte em [arte.json](arte.json) e `background-source.png`; nenhuma faixa de fundo recortada foi colada atrás dos textos.

XP por nível, faixa de XP, chance de drop/habilidade, raridades/quantidades de extras, exemplos de nível dos itens, venda, pontos e faixas de título leem os mesmos dados do jogo. A cópia narrativa e os exemplos restantes continuam centralizados para manutenção; isto não implementa um seletor de idioma global.

## Conferência e validação

Os textos foram confrontados com `game.js`, `items.js`, `titles.js`, `abilities.js`, regras de personagem/baú/chefe e capítulos 02/03/06/07/09/10/11. Não usar os pedidos históricos de 100 XP, atributos antigos, títulos de missão ou regra anterior de regeneração como regra atual. O guia não apresenta a tecla de recuperação de Energia para teste como controle normal da partida.

```powershell
node validation/instrucoes-tela.cjs
node validation/catalogo-menu.cjs
```

Passaram:

- Navegação por sete temas/17 páginas, limites da paginação, troca/reabertura, Esc/Voltar, foco e setas.
- Leitura sem consumir RNG e sem alterar personagem, andar, inventário, regras ou perfil; recusa abrir sobre uma partida em andamento/outra tela.
- Fluxo instruções → menu → catálogo → menu → criar → iniciar partida.
- Consulta dos números básicos a partir das regras ativas, referências locais e IDs HTML únicos.
- Composição das 17 páginas com a arte real, fontes Lora e dimensões do CSS, sem ultrapassar o espaço de leitura. Menor folga vertical medida: cerca de 33 unidades na composição 1672×941. Uma página de bases dos itens foi inicialmente curta em espaço; frases foram simplificadas mantendo fonte/layout comuns, e a conferência passou.
- Catálogo completo: 75 itens, 15 habilidades, 24 tipos/perfis de inimigos, filtros/paginação, teclado/retorno e menu→partida.
- Sintaxe dos módulos e `git diff --check`.

Evidências: [validação](validacao.json), [espaço por página](layout.json), [integridade](integridade.json), [catálogo](catalogo-validacao.json). As imagens em `composicoes/` foram geradas em Canvas com conteúdo e arte ativos e inspecionadas; **não são screenshots nativos**. O navegador interno permanece indisponível nesta sessão; não houve navegador externo, automação de desktop ou alegação de playtest nativo. Telas pequenas não foram o foco desta entrega para PC.

Integridade: 11 arquivos de CSS/regras/catálogo foram preservados por SHA256 contra a base da tarefa. Reverter virtualmente apenas a ligação de Instruções reproduz os hashes de `game.js` e `index.html` anteriores, permitindo normalização de quebra de linha. As outras diferenças locais nesses arquivos pertencem às entregas anteriores e foram preservadas. A evidência completa de base fica no Git privado `codex-evidence/instrucoes-tela-20261205`; não se criou backup integral/stash.

## Integração e continuidade

Principal consultada somente por leitura: produção das classes Esqueleto em andamento, com trechos de scripts próprios em index.html e sem reserva conflitante nas instruções. A integração deve combinar essas inclusões de scripts com os dois novos módulos, mantendo ambas as entregas. Nunca substituir o HTML inteiro por outra versão sem comparar com a base comum.

Reserva encerrada, pronta para importar explicitamente pela Principal. Reversão seletiva: tela/links/scripts novos, ligação do botão e registros desta tarefa; manter catálogo, artes e regras anteriores. O teste histórico `catalogo-49-integridade.cjs` contém hashes de arquivos inteiros capturados antes desta tarefa: seu recibo anterior é histórico, e a mudança autorizada de HTML/game deve ser comparada com a nova base de instruções, sem tratar a evolução do projeto como corrupção dos sprites.
