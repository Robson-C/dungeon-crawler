# Seis conceitos de armas — fantasia moderada

> **Atualização de aplicação,05/12/2026:** artes aprovadas e selecionadas por item-art-standard.json já estão ativas na Frente2. [Aplicação e validação](../aplicacao-20261205/README.md). Fontes/mestras desta pasta são dependências de produção; comparações e validacao.jsonabaixo registram a etapa de prévia, anterior à aplicação.


05/12/2026 · Frente 2 · **estilo aprovado; identidades aguardando avaliação visual**.

[Prancha e referências preservadas](prancha.png) · [Detalhes](detalhes.png) · [Simulação da segunda página](pagina-2.png) · [Padrão dos itens](../../arte/PADRAO_ITENS.md).

O usuário aprovou o estilo v2 e pediu mais personalidade às armas simples da segunda página. A proposta de um elemento marcante por arma foi autorizada para estudo. As18artes preservadas, incluindo a frigideira, continuam iguais; a espada curta v2 não foi gerada novamente.

| ID existente | Conceito | Destaque |
| --- | --- | --- |
| florete | Florete de cristal | lâmina fina facetada azul-claro, guarda metálica sóbria |
| machado-de-batalha | Machado em brasa | aço escuro, calor nos dois gumes e pequenas fissuras próximas |
| ancora-partida | Âncora mineral | ferro antigo, ponta quebrada e poucos minerais verde-mar |
| espada-montante | Montante de runas | aço escuro e pequena faixa de gravações douradas |
| martelo-de-guerra | Martelo de ametista | pedra escura com reforço de metal e veios minerais violetas |
| alabarda | Alabarda de osso | osso polido, aço e estrutura de alabarda reconhecível |

As legendas são nomes dos estudos, não alterações dos nomes ativos. Cores e materiais não concedem dano elemental, bônus, resistência ou habilidade fixa. O sorteio de atributos continua independente da aparência. Na entrega original desta prévia, nenhum arquivo ativo havia sido alterado; a aplicação posterior é registrada no aviso acima.

## Arquivos

- `producao.json`: prompts completos por asset, referências com função declarada, caminhos/origens e hashes. Geração por `image_gen` integrado, sem CLI/API alternativa.
- `fontes/`: cópias integrais dos seis PNGs gerados em1586×992, preservando os originais do CODEX_HOME.
- `mestras/`: PNGs1024×640, proporcionais, transparentes e sem ampliação da fonte.
- `detalhes/`:600×420diretamente das mestras.
- `cartoes/`:138×140com a moldura existente, rotação−45°e área de encaixe110×112.
- `tamanho-90/`:90×91para avaliar leitura pequena.
- `prancha.png`: seis estudos com referências preservadas e versão90pxao lado.
- `pagina-2.png`: simulação estática na ordem atual da segunda página, frigideira preservada; não é screenshot do jogo modificado.
- `detalhes.png`: visão horizontal maior, sem distorção das proporções.
- `preparar-conceitos.cjs`: reprodução determinística da normalização e das pranchas, escrevendo somente nesta pasta.
- `validacao.json`: verificações realmente executadas e limitações.

Reproduzir com `node docs/arte-itens/conceitos-v3/preparar-conceitos.cjs` na raiz desta worktree. Fontes já copiadas permitem reprodução sem depender do caminho original do gerador. O script não gera imagens por API nem registra itens no jogo.

## Conferência desta entrega

Verificados seis IDs, hashes de fontes/mestras/derivados, alpha verdadeiro, cantos finais transparentes, folga nas bordas, dimensões e ausência de ampliação das mestras. As fontes de florete/alabarda têm ruído de quantizaçãoalpha1em alguns cantos; o recorte usa o limiar visível8já usado na preparação dos itens. Não se repinta a fonte: ela é preservada, e as mestras normalizadas têm cantosalpha0.

Os308arquivos ativos auditados e18arquivos de arte da amostrav2mantiveram os hashes. Prancha, detalhes e simulação da página foram inspecionados localmente, incluindo leitura90px. Nenhuma aplicação no jogo ou validação de empunhadura/poses é declarada concluída. As identidades foram aprovadas e aplicadas posteriormente na Frente2; integração na Principal e publicação continuam pendentes.
