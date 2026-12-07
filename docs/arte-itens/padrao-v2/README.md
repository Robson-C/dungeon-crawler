# Amostra v2 — padrão equilibrado de armas

> **Atualização de aplicação,05/12/2026:** artes aprovadas e selecionadas por item-art-standard.json já estão ativas na Frente2. [Aplicação e validação](../aplicacao-20261205/README.md). Fontes/mestras desta pasta são dependências de produção; comparações e validacao.jsonabaixo registram a etapa de prévia, anterior à aplicação.


05/12/2026 · Frente 2 · **estilo aprovado; identidades da segunda página em revisão v3**.

O usuário aprovou o estilo desta amostra e autorizou [seis conceitos de identidade](../conceitos-v3/README.md). Os arquivos desta v2 foram preservados. A aprovação de estilo não significa aplicação no jogo nem aprovação automática das novas identidades. Os campos de aprovação nos registros originais descrevem o momento de produção.

[Comparação com os itens atuais e referências preservadas](comparacao.png) · [Detalhes](detalhes.png) · [Padrão documentado](../../arte/PADRAO_ITENS.md).

Esta pasta foi entregue inicialmente como prévia isolada. Após aprovação, a espada curta passou à produção; os estudos de machado/florete v2conservaram o estilo de referência, com identidades posteriores emv3.

## O que avaliar

A primeira linha da comparação contém referências **preservadas**, não redesenhos: sabre, espada de cristal, machado de ferro, machado dracônico, peixe e cenoura. Embaixo, cada coluna compara a arma atual com sua nova amostra. A última linha mostra os cartões a90pixels de largura, próximos da apresentação vista pelo jogador.

A espada curta deve perder o excesso cartunesco original. Machado de batalha e florete devem ganhar a linguagem pintada equilibrada da primeira página, mantendo materiais convincentes e identidade. A semelhança entre as três amostras e o conjunto preservado depende da avaliação do usuário; passar nas verificações técnicas não aprova a direção artística.

O recorte confirmado prevê sete redesenhos seletivos e18artes preservadas. Somente três desenhos foram produzidos nesta etapa. Os outros quatro não foram gerados, e nenhuma empunhadura ou regra foi alterada.

## Arquivos e reprodução

- `producao.json`: prompts completos usados no image_gen integrado, papéis/caminhos das referências, origem da geração, hashes, recortes e saídas. Estado de aprovação individual continua pendente.
- `fontes/`: cópias integrais das três gerações em1586×992, com alpha. Os originais no CODEX_HOME foram preservados.
- `mestras/`: PNG1024×640, normalização proporcional sem ampliação da fonte e sem repintar o desenho.
- `amostras-256/`: estudos256×160 para conferir o formato de arma; não registrados no jogo e sem ponto de empunhadura final.
- `detalhes/`:600×420, diretamente da mestra.
- `cartoes/`:138×140, moldura atual e encaixe110×112 após rotação−45°.
- `tamanho-90/`: cartões90×91 para conferir legibilidade.
- `preparar-amostra.cjs`: preparação determinística e composição das pranchas; escreve somente nesta pasta.
- `validacao.json`: resultados técnicos efetivamente executados.
- `historico-direcao-rejeitada.json`: prompts/origens dos estudos antigos de espada/peixe/pá, rejeitados por seguirem a espada cartunesca. Não usar como referência ou importar.

Reproduzir a preparação com `node docs/arte-itens/padrao-v2/preparar-amostra.cjs` na raiz desta worktree. O script usa fontes locais quando já copiadas, módulos Sharp/Canvas do runtime Node disponível e a fonte Lora do projeto. Não gera novas imagens nem chama APIs.

## Validação desta entrega

Verificados: três fontes/mestras e respectivos hashes, alpha verdadeiro, folga em todas as bordas, ausência de ampliação da mestra, tamanhos das quatro versões derivadas, partição25=7+18eIDs corretos das três amostras. Os308arquivos ativos registrados antes da preparação mantiveram seus hashes, incluindo os75ícones, detalhes/cartões, definições de itens, código e preparadores ativos.

Comparação e detalhes foram inspecionados em imagem local. Isto é uma composição de arte, não screenshot de aplicação no jogo. Nenhuma validação de empunhadura/poses/combate é declarada concluída: ela pertence à etapa de integração das sete armas, se aprovada. Nenhum teste de gameplay foi necessário nesta etapa isolada.
