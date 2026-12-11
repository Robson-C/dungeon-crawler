> **Registro vigente de aplicações,11/12/2026:** consultar [PADROES_INTERFACE.md](PADROES_INTERFACE.md). A paginação das instruções passa a usar a referência do Catálogo, não as placas de ação. Placas de título grandes precisam de referência e aceite próprios; o cabeçalho antigo Como jogar foi rejeitado por blur. Os registros datados abaixo conservam suas versões históricas.

> **Refinamento de11/12/2026:** o Voltar do ranking passou a usar a própria placa sem texto de Instruções do menu, conservando454:84 e texto HTML separado. O antigo back.png continua como arte histórica; deixou de ser o fundo desse controle. [Contrato e validação](../ranking/voltar-20261211/README.md). A mudança foi apenas nesse botão, sem substituir automaticamente outras telas.

# Padrão aprovado de botões — pedra chanfrada

Definido pelo usuário em 10/12/2026, tomando como referência as abas Itens/Inimigos/Habilidades do Catálogo. **Situação das aplicações: ver registro vigente acima.** As outras telas devem seguir esta família em etapas futuras, após atribuição/aprovação; este registro não autoriza substituir suas artes automaticamente.

## Material e formato

Placa espessa de basalto escuro, textura mineral contínua e nítida em toda a face. Granulação e fissuras devem continuar até o centro, sem uma faixa borrada criada para apagar texto antigo. Rachaduras diferentes entre variantes, com a mesma família de acabamento. Desenhar a face nova por inteiro; não cobrir palavras antigas com um remendo esfumaçado.

Geometria retangular com cantos chanfrados e trechos verticais nas extremidades, mantendo a leitura equilibrada dos dois lados. Evitar terminações em ponta de seta ou fita. Bisel de bronze envelhecido/dourado discreto, espessura e luz legíveis no tamanho real do jogo. Preservar as extremidades ao adaptar largura, usando fatias laterais ou arte de proporção própria; não achatar todo o contorno.

Estado normal: pedra escura e contorno discreto. Selecionado: luz dourada/âmbar no contorno, mantendo a face escura e a textura central intacta. Hover/foco: clareamento apenas da imagem com alpha, nunca retângulo opaco sobre a arte; indicador de foco também pode usar sublinhado no texto.

## Texto e integração

Toda legenda em HTML, editável e traduzível; nenhuma letra nos PNGs. Lora e fallback local de chinês, relevo curto e discreto, nomes acessíveis acompanhando o idioma. Medir textos reais de pt-BR/en/es/ru/zh-CN/de/fr nas proporções finais. Gerar assets com transparência e resolução suficiente para não ampliar um botão pequeno para título.

No Ranking, as variantes são `assets/ranking/{score,depth,history,back}.png` e três estados `*-selected.png`. Normalização por três fatias horizontais preserva os chanfros; a seleção incorpora iluminação só no bisel, preservando pixels do miolo. Não presumir que as dimensões desses botões sirvam a todos os futuros destinos: revisar cada proporção/encaixe antes de aplicar.

[Fontes, prompts, preparação, aplicação e validação](ranking-placas-20261210/README.md). As antigas placas pontudas e as artes com letras do menu continuam preservadas como histórico; não são a referência desta família. O menu inicial não foi alterado por esta entrega.
