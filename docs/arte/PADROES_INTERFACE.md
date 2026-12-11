# Registro vigente dos padrões de interface — Chaos Crawl

Atualizado em 11/12/2026, tarefa P-CATALOGO-IDIOMAS-20261211. Fonte para consultar referências e identificar divergências; não concede escopo para redesenhar outras telas. Material/forma/textos estão no [contrato de placas](PADRAO_BOTOES_20261210.md); este registro mantém referências, versões e situação de aplicação, sem copiar o contrato.

## Referências atuais

| ID/versão | Referência aprovada pelo usuário | Aplicação e evidência |
| --- | --- | --- |
| ACAO-PEDRA/v1 | Menu: Instruções, `assets/menu/help-blank.png`; família dos quatro botões do menu, preservando variações de rachaduras. Placa e texto separados. | Menu preservado. Voltar do ranking e instruções reutilizam literalmente help-blank, em outra escala. Compatibilidade de arte/proporção verificada por código; isso não é aprovação visual de cada destino. |
| PAGINACAO/v2 | Navegação do Catálogo: `assets/catalog/items/filter.png` nas setas, `badge.png` no contador; classes catalog-pagination/catalog-page-arrow/catalog-page-count em catalog.css. Setas e `1 / 2`, sem palavras visuais nem faixa retangular de fundo. Adoção confirmada pelo usuário em11/12. | Catálogo é a referência. Instruções recebe as mesmas classes/artes nesta tarefa. A navegação anterior das instruções (palavras em placas do menu/faixa escura) foi rejeitada e é histórica. |
| PLACA-TITULO/v1 (superada nestas telas) | Material de referência: pedra nítida do menu/Catálogo, textura integral sem área esfumaçada. Título traduzível emHTML e placa independente do cenário. | A candidata grande de Como jogar foi substituída pelo CABECALHO/v2 por decisão posterior do usuário. Fonte preservada, sem ativação nessas telas. Não promover automaticamente para outras superfícies. |
| CABECALHO/v5 | Como jogar mantém composição aceita. NoRanking, espaço externo deve ser distribuído entre topo, título/moldura e base do painel inteiro, sem diminuir os dados. | Painel e dados sobem juntos27/941 da altura; título sobe metade. Em1160px, cerca19/20/20px nas três folgas. Lista/ficha e fontes com dimensões idênticas à etapa anterior. Catálogo preserva descida8unidades; Como jogar intocado. [Contrato](../interface/ranking-redistribuicao-20261211/README.md). V4 ficou insuficiente na margem inferior externa. |
| TIPOGRAFIA-TITULO/v1 | Opção A da prévia, escolhida pelo usuário em11/12: letras claras entalhadas, serifas clássicas, bisel definido/profundidade curta/textura. | Aplicada nos títulos de Catálogo/Ranking/Como jogar,21textos/sete idiomas. TextoHTML acessível + canvas decorativo; EB Garamond800 e Noto Serif SC800 para chinês. Composições e testes locais passaram; aplicação nativa/aceite visual pendentes. Não estender a botões ou outros títulos sem escopo próprio. |
| MOLDURA-PAINEL/v1 | Contorno espesso de pedra com bisel dourado, Catálogo/Como jogar nas capturas enviadas pelo usuário. Confirmado para ranking em 11/12. | table-background-v4.webp reutiliza painel original emescala1, transladado para cima sem reduzir dados. A geometria externa é a doCABECALHO/v5. Aplicação local testada, avaliação visual pendente. Outras superfícies não foram revistas automaticamente. |
| QUADRO-EXTERNO/v1 | Menu como referência de largura e altura; expressão compartilhada documentada na [entrega de altura](../ranking/altura-skill-20261211/README.md). | Menu/ranking/instruções alinhados na altura declarada. Áreas internas e molduras pintadas têm recuos próprios; outras telas não foram auditadas nesta tarefa. |

## Tipografia dos títulos — referência aprovada e aplicação local

A opção A foi escolhida e autorizada nos três cabeçalhos. [Contrato vigente](../interface/tipografia-cabecalhos-a-20261211/README.md) registra fontes, materiais, escala, idiomas, fallback e evidências. A rejeição anterior da Lora com sombra simples é histórica nestes títulos e motivou TIPOGRAFIA-TITULO/v1; não é uma pendência de implementação atual. Referência aprovada não dispensa avaliar a aplicação na escala real: família/desenho, face, bisel, profundidade, textura e glifos. CSS nativo ainda pendente.

## Situação conhecida das aplicações

| Superfície | Situação atual / atenção |
| --- | --- |
| Menu inicial | Referência dos botões de ação. Sem alterações nesta tarefa. |
| Ranking | CABECALHO/v5 e MOLDURA-PAINEL/v1 aplicados; tabela/ficha/idiomas preservados. TIPOGRAFIA-TITULO/v1 aplicada/testada localmente; CSS nativo e aceite da aplicação/moldura pendentes. |
| Instruções: corpo/lista | Layout/sete idiomas implementados. Usuário relatou melhora da organização; isso não aprova automaticamente cabeçalho e paginação. Preservados nesta tarefa. |
| Instruções: título | Composição aceita pelo usuário na capturaPT e preservada nesta tarefa; background-v2.webp. Placa grande candidata anterior removida do runtime, fonte preservada; TIPOGRAFIA-TITULO/v1 aplicada; outros idiomas ainda sem revisão nativa. |
| Instruções: navegação | Aplicado PAGINACAO/v2 nesta Principal. Referência aprovada; aplicação será testada e ficará disponível à avaliação do usuário. |
| Catálogo: título | Título8unidades abaixo, TIPOGRAFIA-TITULO/v1 aplicada nas três abas; palavra pintada removida somente na região documentada. Cabeçalho preservado; corpo/abas/retorno agora traduzidos nos sete idiomas. Faces das placas sem letras, rótulos HTML, mesmas bordas/estados/posições. [Aplicação e limites](../catalogo/idiomas-20261211/README.md). |
| Catálogo: filtros | Nomes completos emuma linha nos seteidiomas; fonte se ajusta ao espaço interno, sem abreviar/cortar ou aumentar placas. [Correção vigente](../catalogo/filtros-linha-20261211/README.md). CapturasPT/EN/RU rejeitaram o encaixe anterior; composição/medidas novas aprovadas localmente, CSSnativo/aceitependentes. |
| Catálogo: paginação | Referência de PAGINACAO/v2. Preservada nesta tarefa tipográfica. |
| Catálogo: retorno/abas | Mesmas placas do Catálogo, sem letras pintadas; Lora e relevo discreto em HTML. Composições/sete idiomas testados, CSS nativo/aceite desta aplicação pendentes. Não muda a referência das outras superfícies. |
| Criação; jogo; inventário; diálogos | Não conferidos contra todas as referências atuais nesta tarefa. Não afirmar conformidade nem atribuir defeitos sem inspeção. Em revisão geral solicitada, listar o que diverge e o que continua não conferido. |

## Folga útil exigida

Um cabeçalho sem interseção ainda pode estar errado: a versãoV3 doRanking tinha quase nenhuma margem e foi rejeitada pelo usuário. Conferir espaço visível acima das letras e entre ornamento inferior e moldura no conjunto renderizado. Como jogar é referência aceita emPT. Se a faixa for insuficiente, abrir espaço no painel autorizado; não reduzir a letra para encostá-la nas duas bordas.

Conferir também a margem da moldura inteira até a borda inferior do jogo. Um título bem espaçado não aprova o painel encostado na base. Quando autorizado apenas redistribuir espaços, manter dimensões e transladar o conjunto; não reduzir novamente lista, ficha ou fontes.

## Manutenção

Aprovação da referência não é aceite de todas as suas aplicações. Manter estados distintos: referência aprovada, candidato, aplicado/testado, divergente/rejeitado e não conferido. Anotar decisões posteriores com data e link da entrega; preservar histórico sem apresentá-lo como regra vigente.

Se um novo padrão substituir outro, identificar aplicações conhecidas afetadas e registrar pendências; não corrigi-las sem escopo. Se não existir referência suficiente para uma solicitação, informar a lacuna. Conferir textura/granulação/rachaduras/bisel no arquivo real e no destino: comparar apenasCSS ou geometria não detecta superfície borrada. Revisões gerais dependem de pedido próprio e devem alertar explicitamente as divergências com o padrão atualizado.
