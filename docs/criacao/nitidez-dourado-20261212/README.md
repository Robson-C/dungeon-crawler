> **Atualização posterior:** [ornamento/resolução](../ornamento-resolucao-20261212/README.md) remove o detalhe inferior e adapta o raster ao tamanho/DPR. Fonte/acabamento/dourado desta etapa mantidos. Evidências abaixo são anteriores; composições atuais ficam na pasta nova.

# Criação: cabeçalho mais limpo e Entrar dourado

P-CRIACAO-NITIDEZ-DOURADO-20261212. Escopo confirmado pelo usuário em 12/12/2026: melhorar a nitidez do cabeçalho e dar somente uma borda dourada permanente ao Entrar, como o Jogar do menu. Aplicado/testado na Principal, sobre 1439160 e as entregas locais de idiomas/alinhamento. Sem integração, sincronização, commit ou publicação.

## Implementação

Em [creation.css](../../../creation.css), o Canvas do cabeçalho deixa de herdar `image-rendering:pixelated`: usa amostragem normal ao ser reduzido. O texto de fallback recebe sombra curta. A fonte, o texto traduzível, a placa e suas dimensões continuam os mesmos.

O acabamento da criação em [screen-headers.js](../../../screen-headers.js) usa bisel 1,25, profundidade 1,5, textura 0,25 e sombra 2, para não sobrecarregar letras pequenas. [carved-lettering.js](../../../carved-lettering.js) aceita esses parâmetros mantendo os valores antigos como padrão. A variação é aplicada **somente a `character-title`**. Os outros 21 cabeçalhos (três telas × sete idiomas) permaneceram idênticos por hash de renderização, comparados a uma referência capturada antes desta mudança.

O Entrar mantém a face escura de `help-blank.png` e recebe uma camada somente de bordas de `assets/menu/play-blank.png`, sem preencher o centro. Fatias laterais preservam as extremidades; o recorte acompanha a placa. O dourado aparece no estado normal e clareia com hover/foco; não interfere no clique. Voltar continua discreto. Nenhuma imagem foi gerada, redesenhada ou alterada nesta tarefa. A intenção confirmada é que Jogar → Entrar sejam as duas ações douradas do início.

Todos os textos continuam editáveis; não há imagem fixa por palavra ou idioma. Regras, IDs, escolhas, carregamento, atributos e alinhamento anterior preservados. Frente 2 permanece em sua tarefa de habilidades/Andar; nenhuma cópia externa foi editada/importada.

## Referências e comparação

Capturas recebidas: [cabeçalho EN](reference-header-en.png), [cabeçalho PT](reference-header-pt.png), [Entrar dourado desejado](reference-enter-gold.png), [Entrar anterior](reference-enter-current.png). A referência de fonte continua TIPOGRAFIA-TITULO/v1, com acabamento mais leve somente nesta aplicação; não redefine o padrão das outras telas.

Composições suplementares antes/depois: [PT](header-before-after-pt-BR.png) e [EN](header-before-after-en.png), antes acima/depois abaixo. Simulam a amostragem anterior e atual, não são capturas de navegador. Componentes atuais: [cabeçalho PT](header-pt-BR.png), [Entrar PT](enter-pt-BR.png), [cabeçalho EN](header-en.png), [Entrar EN](enter-en.png), [composição geral PT](creation-pt-BR.png). PT/EN e o conjunto PT foram inspecionados durante o trabalho; demais idiomas foram renderizados/medidos.

## Validação realizada nesta cópia

| Verificação | Evidência |
| --- | --- |
| `node validation/criacao-nitidez-dourado.cjs` | Sete idiomas × três larguras (925/1.160/1.672), sem recorte de letras nem legenda fora do botão; cache, tratamento compacto, centro da pedra preservado e borda alterada. Comparação por hash preservou os outros 21 cabeçalhos. [Resultado](presentation.json), [referência anterior](unaffected-headers-before.json). |
| `node validation/criacao-layout.cjs` | 1.449 medidas aprovadas; compositor acompanha os parâmetros de produção e as bordas novas. Saídas atuais nesta pasta, preservando relatórios anteriores. [Resultado](layout.json). |
| `criacao-assets.cjs`, saída redirecionada em memória | Glifos nos sete idiomas, 28 cabeçalhos, cache/fallback e 1.315.574 pixels protegidos do cenário aprovados. [Resultado atual](assets.json). |
| `criacao-idiomas.cjs`, saída redirecionada em memória | Seleção, perfil, atributos e partida preservados em sete trocas de idioma. Títulos editáveis/privacidade e seletores mantidos. [Resultado atual](functional.json). |
| Preservação/sintaxe | Dez arquivos de comportamento/arte/menu/traduções intactos por hash; os 33 centros dos atributos nas três larguras permanecem iguais à referência. Sintaxe dos três scripts modificados/novos aprovada; compositor também executado. [Resultado](preservation.json). |

Durante a inspeção, foi corrigida também a ordem de medição da linha de base **no compositor de teste**: a composição geral passa a medir a fonte com baseline alfabética antes de posicionar os atributos. Isso corrige a evidência Canvas; não altera o CSS nem o alinhamento do jogo.

**Limitação:** métricas e composições Canvas não certificam nitidez/amostragem CSS nativa. O navegador interno já recusou a página local nesta sessão; não houve contorno por servidor ou navegador externo. O harness usa fallback por ausência de FontFaceSet, enquanto o teste de apresentação usa fontes reais. Aceite visual na aplicação permanece pendente; nenhum playtest/benchmark foi declarado.

Reserva encerrada. Próximo passo: usuário conferir esta Principal. Fontes/artes antigas e evidências anteriores preservadas; hashes de início no Git privado. Uma reversão deve retirar apenas o acabamento da criação, o override de amostragem e a camada dourada, sem desfazer tradução/alinhamento ou trabalho anterior. Publicação e sincronização exigem pedido próprio.
