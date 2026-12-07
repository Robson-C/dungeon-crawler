# Padrão visual dos itens — versão aprovada

> **Estado atual, 05/12/2026:** além das sete armas da revisão seletiva e das 19 fontes recuperadas, as [49 fontes restantes foram reconstruídas e aplicadas](../arte-itens/reconstrucao-49-20261205/README.md). Identidades, 75 sprites e 26 itens anteriores preservados. Os diagnósticos de fonte ausente abaixo são históricos; o protocolo atualizado está no final deste documento. Somente Frente 2, sem integração/publicação.

Data: 05/12/2026. Responsável: Frente 2 / Chaos Crawl 2.

**Estado: sete artes aprovadas e aplicadas localmente na Frente2.** Espada curta v2e seis identidades v3estão no catálogo e no jogo, com empunhaduras medidas e derivados da mestra. As outras18armas e os50equipamentos permanecem iguais. [Aplicação e validação](../arte-itens/aplicacao-20261205/README.md). Integração na Principal e publicação continuam separadas.

Esta versão substitui a direção v1: usar a primeira espada como referência e refazer todas as armas foi uma interpretação incorreta, rejeitada pelo usuário. As três gerações anteriores (espada/peixe/pá) são estudos rejeitados, não referências do padrão nem conteúdo pronto para integrar.

Base de trabalho: `76fee4473b5abc149f717949411ddacdc630b4d8`, mais entregas locais documentadas em STATUS_FRENTE.md e REVISAO_OPERACIONAL.md. A integração pela Principal e a publicação são etapas separadas.

## Diagnóstico da versão atual

- Existem 25 armas e 50 equipamentos, totalizando 75 modelos.
- Todas as armas de jogo já têm canvas de 256×160. Os outros equipamentos usam 128×128.
- Os cartões do catálogo têm 138×140, incluindo a moldura existente.
- Os detalhes das 15 primeiras armas têm até 256 pixels de largura. Os dez posteriores têm 600 pixels, mas `prepare-new-weapons.cjs` os amplia a partir do sprite pequeno. Isso muda a apresentação sem recuperar detalhes da fonte.
- As gerações posteriores também têm escalas, metal, madeira e desgaste mais realistas que as primeiras. Igualar o tamanho do arquivo não corrige essa diferença de desenho.

## Direção visual proposta

Referência: **a primeira página do catálogo, excluindo a primeira espada**. Pintura equilibrada entre cartunesco e real, mais próxima do cartunesco, com materiais convincentes e detalhes moderados. A primeira espada é cartunesca demais; os seis itens da segunda página depois da frigideira são realistas demais. O padrão ocupa o meio entre esses extremos.

Referências individuais usadas nesta amostra: sabre curvo, machado de ferro e machado dracônico existentes. Peixe, cenoura, pá e frigideira continuam aprovados como parte do conjunto preservado. A espada antiga é referência de identidade apenas (cores/tipo), nunca de estilo.

| Critério | Padrão |
| --- | --- |
| Formas | proporções convincentes com estilização moderada; silhueta reconhecível em tamanho pequeno, sem volumes inflados de brinquedo |
| Contorno | definição escura discreta e pintada, sem borda preta grossa de adesivo; sem serrilhado ou pixel art |
| Volume | luz/sombra pintadas, bevels claros e alguma variação de material, no nível de detalhe do sabre e dos machados de referência |
| Iluminação | luz principal no alto à esquerda, coerente em todo o conjunto |
| Materiais | aço cinza, couro e madeira quentes, dourado moderado; cores próprias de cada objeto preservadas |
| Textura | desgaste e detalhes pequenos pintados com moderação; sem excesso de grão fotográfico, ferrugem pontilhada ou microarranhões |
| Humor | manter peixe, cenoura e ferramentas reconhecíveis; a graça vem do objeto usado como arma |
| Enfeites | preservar o desenho do item; não acrescentar caveiras, joias, partículas ou efeitos que sugiram atributos fixos |
| Consistência | espada corrigida e seis armas da segunda página devem combinar com as referências preservadas; não adaptar as 18 já aprovadas ao estilo da espada original |

O peixe continua sendo um peixe inteiro, segurado pela cauda, sem cabo de espada. A pá continua tendo empunhadura em D, haste de madeira e lâmina de aço. Não transformar os itens engraçados em mascotes ou trocar suas identidades.

## Recorte exato da revisão

**Recorte seletivo aplicado (7 armas):**

| ID | Nome | Motivo |
| --- | --- | --- |
| short-sword | Espada curta | cartunesca demais em relação à primeira página |
| ancora-partida | Âncora partida | realista demais em relação à primeira página |
| espada-montante | Espada montante | realista demais em relação à primeira página |
| machado-de-batalha | Machado de batalha | realista demais em relação à primeira página |
| martelo-de-guerra | Martelo de guerra | realista demais em relação à primeira página |
| alabarda | Alabarda | realista demais em relação à primeira página |
| florete | Florete | realista demais em relação à primeira página |

**Preservar desenhos (18 armas):** curved-sabre, crystal-sword, spear, adaga-de-osso, machado-de-ferro, machado-draconico, maca-de-bronze, martelo-de-pedra, espada-serrilhada, lamina-de-obsidiana, foice-curta, tridente-de-cobre, lanca-de-osso, cutelo-do-alquimista, peixe-parrudo, cenoura-gigante, pa-de-coveiro e frigideira-de-ferro.

Amostra v2: short-sword, machado-de-batalha e florete. Seu estilo foi aprovado pelo usuário. A revisão de identidade v3 abaixo cobre as seis armas da segunda página; aprovação de estilo não equivale à aprovação automática de cada nova identidade.

### Atualização de identidade — conceitos v3

O usuário considerou o estilo v2 correto, mas as armas da segunda página ainda simples em relação à variedade de fantasia da primeira. Aprovou uma prancha das seis propostas, com **um elemento marcante por arma**, preservando estrutura e leitura.

| ID existente | Identidade proposta | Limite de fantasia |
| --- | --- | --- |
| florete | lâmina fina de cristal azul-claro e guarda metálica discreta | cristal facetado contínuo; sem espada de energia, aura ou grandes cristais na guarda |
| machado-de-batalha | aço escuro com gumes em brasa | calor só nos bevels e pequenas fissuras junto às bordas; resto em metal, cabo normal; sem cobrir tudo de magma |
| ancora-partida | ferro antigo e pequenas incrustações minerais verde-mar | manter ponta quebrada e estrutura de âncora; poucos minerais, sem elementos aquáticos flutuantes |
| espada-montante | aço escuro e faixa estreita de runas douradas gravadas | poucas marcas pequenas; dourado de incrustação, sem laser ou energia cobrindo a lâmina |
| martelo-de-guerra | cabeça de pedra escura, reforço de metal e veios de ametista | pedra sólida; poucos veios, sem grandes cristais salientes ou fragmentos flutuantes |
| alabarda | osso polido reforçado por aço | manter lâmina/ponta/gancho e haste reconhecíveis; sem caveiras ou excesso de espinhos |

Esses nomes descritivos são legendas de conceito, não alterações nos nomes/IDs ativos. Cor de cristal, gume incandescente, runa ou veio mineral **não concede dano elemental, resistência ou habilidade fixa**. A geração de atributos continua independente da aparência. Qualquer mudança de regra exigiria pedido próprio.

Fontes e prévia ficam em `docs/arte-itens/conceitos-v3/`. A espada curta v2 não será redesenhada novamente nesta etapa; as 18 artes preservadas, incluindo a frigideira, não entram nas seis gerações. A aplicação das sete artes foi confirmada e executada nesta Frente2; as pranchas abaixo preservam o estudo aprovado. [Prancha das seis propostas](../arte-itens/conceitos-v3/prancha.png), [detalhes](../arte-itens/conceitos-v3/detalhes.png) e [fontes/prompts/validação](../arte-itens/conceitos-v3/README.md).

Resolução das 18 preservadas: conferir fontes disponíveis e compará-las à apresentação de peixe/cenoura, sem redesenhar nem aplicar ampliação artificial como substituto de detalhe. Nesta etapa a auditoria é documental; não se reexportam arquivos ativos. Uma eventual falta de fonte deve ser registrada e tratada em escopo próprio, sem expandir silenciosamente o redesenho seletivo.

## Fontes e versões derivadas

| Entrega | Resolução | Regras |
| --- | --- | --- |
| Fonte de geração | original em resolução nativa | PNG com alpha verdadeiro; preservar integralmente, sem sobrescrever |
| Mestra de arma | 1024×640 | PNG transparente, eixo horizontal, empunhadura à esquerda e ponta/cabeça à direita |
| Mestra dos demais equipamentos | 1024×1024 | PNG transparente; regra para produções futuras, sem redesenho dos 50 atuais |
| Arma no jogo | 256×160 | derivada da mestra; registrar ponto de empunhadura e conferir composição na mão |
| Outro equipamento no jogo | 128×128 | derivado da mestra, conservando o formato usado pelo inventário |
| Detalhe do catálogo | até600×420 | preparar diretamente da mestra, depois recortar o alpha com margem curta de4px para a ficha; preservar proporção, nunca ampliar o sprite de jogo |
| Cartão do catálogo | 138×140 | conservar a moldura atual e encaixar o objeto em até 110×112, sem distorção |

A resolução nativa gerada pode variar. Se houver pixels suficientes, normalizar proporcionalmente para a mestra; se a fonte for pequena, registrar a limitação e gerar novamente. Aumentar o número de pixels por interpolação não substitui uma fonte de qualidade.

O canvas da mestra não define a escala física no mundo. Não aumentar o tamanho da arma na mão, alcance, hitbox ou categoria porque uma ilustração ficou maior ou mais comprida.

## Enquadramento e transparência

- Objeto inteiro, sem cortar ponta, cabo, cauda ou folhas; manter folga transparente.
- Alpha verdadeiro. Não aceitar fundo branco/preto, quadriculado pintado, sombra projetada no chão ou borda colorida ao redor da transparência.
- Preservar proporções em todas as versões. Redimensionamento da pintura usa filtro suave de boa qualidade, sem tratamento de pixel art.
- Na mestra e no sprite de arma, a pose é horizontal. No cartão, usar a rotação de −45° já existente, deixando o item na diagonal de baixo à esquerda para cima à direita.
- Centralizar a área visível do desenho, não o canvas vazio. Usar o mesmo limite de encaixe para todas as armas na comparação.
- Registrar o ponto real onde a mão segura o objeto. Peixe usa a cauda; espada e pá usam o cabo.

## Vínculo entre jogo e catálogo

Uma mestra aprovada origina todas as versões do mesmo item. A arte detalhada não pode mostrar um desenho diferente do ícone do inventário ou do objeto na mão.

Em cada aplicação, atualizar juntos sprite, detalhe, cartão e manifesto da arma alterada. Medir `weaponGrip` novamente se a pintura mudar o ponto de empunhadura. Os nomes/IDs, instâncias e regras de drops permanecem os mesmos.

As fontes/mestras aprovadas estão em docs/arte-itens/padrao-v2 (espada curta) e docs/arte-itens/conceitos-v3 (seis identidades). Agora são referências de produção do manifesto ativo item-art-standard.json. Os preparadores geram os arquivos de jogo/catálogo a partir delas; os painéis de comparação continuam estudos estáticos. A aprovação destas sete não autoriza substituição em massa de outros desenhos.

## Histórico da amostra v2

[Comparação visual](../arte-itens/padrao-v2/comparacao.png), [detalhes](../arte-itens/padrao-v2/detalhes.png) e [fontes/prompts/manifesto](../arte-itens/padrao-v2/README.md).

As três fontes nativas têm1586×992; as mestras foram normalizadas para1024×640sem ampliação, com alpha verdadeiro e folga nas bordas. Foram gerados somente estudos derivados em256×160, detalhes600×420, cartões138×140e leituras90×91na pasta isolada. Na entrega inicial da prévia, a validação técnica passou e os308arquivos ativos auditados mantiveram os hashes. A aprovação e aplicação posteriores das sete estão registradas no relatório de aplicação, sem reescrever esse resultado histórico.

## Registro obrigatório de produção

Para cada arte: ID do item; estado de aprovação; ferramenta usada; prompt completo; referências com sua função (estilo ou identidade); arquivo original e SHA256; dimensões nativas; canvas mestre; recorte/escala/deslocamento de normalização; saídas derivadas e hashes; ponto de empunhadura quando integrado; verificações e limitações.

Ferramenta desta amostra: `image_gen` integrado, conforme a skill local `C:/Users/Robson/.codex/skills/.system/imagegen/SKILL.md`. Não usar serviço/CLI alternativo ou chave de API por iniciativa própria. Uma chamada por item permite avaliar e corrigir cada desenho isoladamente.

## Conferência antes de aprovar uma arte

1. Comparar as três amostras lado a lado: estilo, luz, materiais, proporções e nível de detalhe devem parecer parte do mesmo conjunto.
2. Conferir a leitura no cartão original de 138×140 e no tamanho aproximado de 90 pixels visto pelo jogador. Uma mestra bonita que perde a identidade no slot precisa ser corrigida.
3. Conferir detalhe a partir da mestra, alpha e ausência de franjas, cortes, quadriculado ou distorção.
4. O estilo v2 está aprovado. Avaliar as seis identidades v3 com o usuário antes de aplicar os sete redesenhos seletivos; preservar os outros 18 desenhos.
5. Na etapa de aplicação, conferir as sete alteradas em catálogo, inventário, chão e mão do herói, em oito direções, e a preservação das outras 18. Executar as validações existentes de catálogo, armas/empunhaduras e composição das origens.

## Fora desta etapa

Alterações de arte além das sete aprovadas; redesenho das 18 armas preservadas ou dos 50 equipamentos; mudanças de atributos/raridade/drop; layout/molduras; rotação do mundo; alcance/colisão; sprites de raças/classes da Principal; integração, commit ou publicação.

## Preparadores ativos e revisão do restante

prepare-standard-weapons.cjs aplica as sete fontes aprovadas e atualiza somente seus cartões. prepare-catalog-items.cjs aceita --only=... e usa as mestras registradas. O preparador legado delega as seis revisadas, preservando as fontes antigas. Identidades/nomes/estatísticas continuam separados da arte.

[Auditoria dos demais ícones](AUDITORIA_ICONES_CATALOGO_20261205.md): prioridade de cinco habilidades com arte provisória; fontes/detalhes antigos dos demais itens ainda precisam levantamento e eventual reexportação autorizada. Nenhum desses desenhos foi alterado por esta auditoria.

## Recuperação de fontes e detalhes leves — atualização de 05/12/2026

[Resolução e versões leves — aplicação de 05/12/2026](../arte-itens/resolucao-20261205/README.md). Mantidos os75sprites de jogo, as sete artes revisadas e todos os desenhos aprovados. Recuperados detalhes/cartões de4armas a partir dos originais individuais e15equipamentos do atlas pintado do projeto. Agora26itens têm fonte melhor registrada (7anteriores+19recuperados);49ainda não têm fonte maior localizada (14armas/35equipamentos). Não declarar todos emmesmaqualidade nem ampliar artificialmente os pequenos.

Novo catalog-item-sources.json registra os75. As mestras individuais1024×640e os15recortes nativos emcanvas320×320ficam offline, sem carga nova na partida. O padrão permite fontes legadas menores com status explícito: não aumentar um recorte para1024apenas para cumprir dimensão. Detalhes limitados a600×420, WebP/alpha, margem curta, escala≤1; cartões138×140. Os sprites e empunhaduras atuais não mudam.

## Protocolo vigente após as 49 reconstruções — 05/12/2026

A produção maior foi autorizada separadamente para esses 49 itens, sem mudar sua identidade ou os 26 anteriores. Não se deve restaurar o sprite pequeno como fonte do detalhe nem confundir reconstrução com recuperação pixel a pixel. Registro: `faithful-reconstructed-master` em catalog-item-sources.json, com original gerado no projeto, prompt, referência antiga e hash, normalização, inspeção e origem anterior preservada.

Para conteúdo futuro: usar a linguagem da primeira página aprovada, moderadamente pintada e mais próxima do cartunesco, com proporções convincentes, materiais e fantasia controlados, luz superior esquerda e contorno discreto. Produzir fonte original grande e transparente; mestra 1024×640 para arma horizontal/cabo à esquerda, 1024×1024 para equipamento. Reservar margem alpha, recortar e reduzir proporcionalmente, sem inventar detalhe por ampliação. Registrar qualquer fonte legada menor como tal; os 15 recortes anteriores do atlas não foram repintados nesta tarefa.

O detalhe WebP deve vir diretamente da mestra verificada, no máximo 600×420, qualidade 92, margem alpha curta; cartão 138×140 com a mesma moldura. Fonte e mestra ficam offline. Para um item novo, gerar também sprite leve nas dimensões de jogo e medir empunhadura quando aplicável, validando antes de integrar. Nesta correção dos 49, os sprites já existentes foram deliberadamente preservados, por escopo aprovado; não atualizar a arte na mão/inventário/chão automaticamente.

Inspecionar lado a lado forma, proporção, paleta, construção, detalhes identificadores, transparência, leitura no cartão e nitidez na ficha. Corrigir desvios de identidade antes de aplicar, como a fivela adicional rejeitada no colete carmesim. Rodar resolução, integridade e catálogo após exportação completa. O manifesto central e os preparadores preservam a separação fonte de produção / derivado de catálogo / sprite de jogo. Testes Canvas/DOM não equivalem a screenshot ou playtest nativo.
