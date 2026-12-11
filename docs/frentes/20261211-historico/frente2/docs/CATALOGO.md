## Ícones sem legenda e contador centralizado — 04/12/2026

Frente2: card e nome dos slots ocultos; rótulo acessível/ficha mantidos. Contador de itens/habilidades em três células, números em pares simétricos e separador diagonalCSS centralizado independentemente da fonte. Texto de contagem/aria-label/setas/limites preservados. catalogo-menu passou11habilidades/75itens/24inimigos. Canvas inspecionado; CSS nativo pendente. Sem integração automática à Principal.

## Experimento sem placa — 04/12/2026

Frente2: card oculto porCSS(display:none) a pedido do usuário, texto mantém a mesma posição/fonte/tamanho. Camadas/asset da placa preservados para reversão; ainda não é fusão ou remoção definitiva de recurso. Conferida alteração isolada e composição local, sem nova bateria de gameplay nem navegador nativo. Não integrado automaticamente.

## Nome como quinta camada — 04/12/2026

Frente2: texto HTML editável em span.catalog-skill-label acima da placa independente. Fonte Lora herdada, peso600, tamanho configurável por --skill-label-size (padrão18 unidades do catálogo). Span e card compartilham limites e proporção; flex centraliza ambos eixos, padding lateral protege cantoneiras. Nome vem de skill.name e data-i18n registra skills.ID.name para futura tradução, sem sistema global de idiomas nesta etapa.

11legendas medidas sem exceder área segura, regressão catalogo-menu passou11habilidades/75itens/24inimigos. Canvas inspecionado; visual nativo pendente. Artes/folga/card preservados. Integração à Principal não realizada por esta frente.

## Folga e tom do card — 04/12/2026

Frente2: folga inferior do card com a abertura da cobertura duplicada (≈1,88→3,75px numa base239px); bottom9,7859%, centro/largura preservados. Novo derivado matched aproxima ouro do card ao ouro mais claro da cobertura. Card continua quarta camada sem texto, fonte anterior preservada. Validação local de sintaxe/geometria/arte/composição, sem navegador nativo nem nova bateria de gameplay. Não integrado automaticamente.

## Teste do card com cantoneiras — 04/12/2026

Na Frente2, usuário pediu experimentar card1 por achar card2 discreto. Quarta camada agora usa nameplate-stone-reinforced.png, mesma largura/posição CSS e altura proporcional, ainda sem texto. Card2 preservado como alternativa. Sintaxe/comparação/asset/composição local conferidos; sem nova bateria de gameplay nem navegador nativo. Sem integração automática.

## Card vazio — quarta camada, 04/12/2026

Frente2 aplicou card2/pedra em baixo-relevo como imagem independente acima da cobertura, sem texto e sem fusão dos assets. CSS: centro horizontal50%, largura84% da base, bottom9%, altura automática mantendo proporção. A margem acima da borda interna inferior fica em poucos pixels no slot atual. Centro opaco escuro e fundo externo transparente; retirada somente margem vazia na preparação do asset. Original aprovado preservado em previews/skill-nameplates-20261204/2.png. Cobertura PNG preservada porSHA256.

## Recorte do conjunto — 04/12/2026

Frente2: base/imagem/cobertura com mesmo recorte octogonal5,3% nos quatro cantos. Botão pai transparente recebe brilho por alpha dos filhos; evita quadrado preto revelado pela cobertura e brilho retangular. Arte aprovada preservada. catalogo-menu e quatro cantosalpha0 na composição aprovados; visual nativo do CSS/filtro pendente. Não integrado automaticamente à Principal.

## Cobertura escolhida aplicada — 04/12/2026

Na Frente2: cantoneiras reforçadas, cobertura em PNG com alpha sobre a imagem integral; mesmas dimensões da base, centro/quatro cantos externos transparentes. Sem nome/rodapé. Imagem z1, cobertura z2; ponteiro atravessa ambas para seleção. Fonte aprovada preservada em previews/skill-covers-a2-details-20261204/1.png, extração em assets/catalog/skills/reinforced-stone-frame.png. Teste catalogo-menu aprovado; Canvas inspecionado, visual nativo pendente. Extração retém raros resíduosalpha1/255, detalhados na revisão. Sem integração/publicação.

## Imagem sobre a base — 04/12/2026

Etapa atual solicitada pelo usuário na Frente2: uma imagem por slot ocupando100% da largura/altura da base, inset0. Sem nome, cobertura, margem ou moldura. Base/grade/navegação/ficha preservadas. Este registro supera a etapa anterior de base vazia abaixo.

## Base vazia dos slots — 04/12/2026

Direcionamento vigente do usuário: mostrar SOMENTE a camada de fundo na galeria. Botões sem imagem, cobertura ou nome; base lisa quadrada, sem chanfro. Navegação/seleção/ficha lateral mantidas. Substitui temporariamente a composição em camadas descrita no histórico abaixo.

## Correção vigente dos slots — 04/12/2026

Na Frente2, o usuário direcionou simplificação após rejeitar o rodapé anterior: base na proporção quadrada da imagem, imagem integral, borda vazada como imagem frontal. Sem nome/rodapé na grade por enquanto; ficha e nome acessível mantidos. Este registro substitui a solução anterior abaixo. catalogo-menu passou11habilidades/75itens/24inimigos; alpha do centro da borda conferido. Canvas inspecionado; navegador interno indisponível, visual nativo pendente. Sem integração/publicação.

## Slots de habilidades em camadas — 04/12/2026

Aplicado somente na Frente 2: grade4×2/oito por página, imagem com cover em abertura recortada, moldura PNG vazada no pseudo-elemento frontal e nome em span independente com chave data-i18n. Moldura/rodapé sem letras gerados por tools/prepare-catalog-skill-frame.cjs. Mantidas artes, nomes, ficha detalhada, abas e mecânicas. Layout anterior com contain/placa independente foi substituído apenas na galeria. Tradução global não implementada.

Teste catalogo-menu passou:11habilidades, filtros/páginas,75itens,24inimigos e consulta sem alterar a partida; largura dos onze nomes e corte de arte inferior a10% verificados. Duas páginas inspecionadas em composição Canvas. Não é captura do navegador: validação visual nativa pendente, navegador interno indisponível. Sem integração/publicação. Backup seletivo no Git privado codex-backups/slots-jogo-20261204.

# Catálogo do menu — 29/11/2026

## Correções vigentes de apresentação — Frente 2, 04/12/2026

Aplicado por confirmação do plano F2-CAT-LAYOUT-20261204, execução F2-CAT-LAYOUT-IMPL-20261204. Cartões e ficha usam as mesmas onze artes limpas de `assets/catalog/skills/{id}.webp`, derivadas dos originais que correspondem aos ícones do jogo. Isca agora mostra a ilusão espectral com capuz, como HUD/seletor/tooltip/inventário. WebPs pequenos do jogo não foram alterados. Os recortes antigos de composição com pedaços de moldura/legenda permanecem históricos e não são carregados pelo catálogo.

Imagens usam `contain`, preservando proporção e desenho inteiro; o espaço lateral conserva o fundo de pedra existente. Insets de 16 unidades e máscara de quatro cantos mantêm a imagem no interior da moldura. Placas/nomes aparecem uma vez, centralizados em linha única, com espaço das pontas; formatos/grade/abas/tamanho geral preservados. As fontes maiores evitam ampliar os ícones 128×128 no catálogo.

Descrição e evolução agora compartilham `catalog-skill-copy` em fluxo vertical normal, entre separador e limite interno inferior: top76%/altura14%, intervalo6unidades. Com evolução usam fonte18/linha1,15; sem evolução fonte24/linha1,25. Não há modo compacto por quantidade de caracteres, posições absolutas por parágrafo ou necessidade de alongar uma frase para escolher layout. Textos, requisito50Poder e regras anteriores preservados. A capacidade continua limitada pela moldura: novo texto exige conferir encaixe.

Fontes integrais/proveniência/SHA256 em `assets/catalog/skills/sources/` e `illustrations.json`; reprodução seletiva: `node tools/prepare-catalog-skill-illustrations.cjs` ou `--only=decoy,heal`. O preparador geral delega as ilustrações ao seletivo, evitando restaurar recortes de interface. Não executar o preparador geral para uma correção somente dessas imagens, pois ele também escreve outros assets.

Validação desta etapa: catálogo completo com onze fichas, nomes dentro das placas e textos acima da borda interna; comparação dos onze originais/HUD, saída lossless512×512 equivalente à redução integral e repetição byte a byte; sintaxe/preservação. Composições de Cura/Isca inspecionadas e onze fichas guardadas na evidência. Canvas/DOM simulado não é navegador nativo, que não estava disponível nas ferramentas desta conversa; validação interativa nativa permanece pendente. Apenas nesta frente; sem integração/publicação. Detalhes/testes/backup em STATUS_FRENTE e revisão. Seções abaixo registram etapas anteriores e seus estilos/fontes não prevalecem sobre esta correção.

> **Descrições aplicadas — Frente 2, 04/12/2026, F2-CAT-EVOL-20261204:** preenchidos os dez campos de evolução em catalogSkillEvolutions. Sopro/Gelo preservam a redação aprovada; Duplo, Gancho, Circular, Corrente e Frasco descrevem as evoluções documentadas na Principal. Pele de Ferro, Isca e Cura identificam explicitamente a evolução como “Planejada”, pois essa mecânica ainda está pendente na fonte consultada. Orbes continua sem evolução definida, com campo vazio/oculto. Reaproveitados renderização, bloco laranja e modo compacto existentes; nenhuma mecânica, valor-base ou layout alterado. O levantamento abaixo é histórico de consulta anterior à aplicação; suas referências a nove campos vazios não descrevem mais o catálogo desta frente. Gancho foi concluído/validado pela Principal antes desta retomada, sem importação de sua mecânica.

## Levantamento das evoluções — Frente 2, 04/12/2026

Tarefa documental `F2-DOC-20261204`. Fonte viva: [capítulo 05 da Principal](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/docs/referencia/05-habilidades.md), código `abilities.js` daquela cópia e seu status/conversa. A documentação completa substitui o plano antigo como referência do que já funciona; o [snapshot aprovado](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/docs/planejamento/HABILIDADES_FRENTE2_20261202.md) continua fonte da intenção ainda não implementada. Decisões posteriores prevalecem, inclusive **Cura = Potência**.

Os seis primeiros textos abaixo são as frases atuais do tooltip da Principal, conferidas no código. Não substituem os textos mais detalhados já aceitos para Sopro/Gelo neste catálogo. O Gancho pertence à tarefa em andamento da Principal; as três redações planejadas sintetizam efeitos aprovados, sem declarar efeito ativo. Requisito de evolução: 50 Poder efetivo. **Este levantamento não preenche `catalogSkillEvolutions`, não importa código e não altera balanceamento.**

| Habilidade | Texto de evolução / síntese | Situação na Principal consultada |
| --- | --- | --- |
| Golpe Duplo | Um golpe adicional. | Implementada: terceiro corte. |
| Ataque Circular | Corte ampliado e mais poderoso. | Implementada: raio +50%, dano +20%. Escala pelo número de inimigos ainda planejada. |
| Sopro de Fogo | Chamas mais longas e poderosas. | Implementada: alcance +30%, dano +20%. |
| Corrente Elétrica | Descargas mais poderosas. | Implementada: 250/200/150/100% do Poder. |
| Frasco Venenoso | Poça duradoura e veneno persistente. | Implementada: 6 s; ao sair, metade do dano por até 2 s, limitada às poças evoluídas que realmente afetaram o alvo. |
| Prisão de Gelo | Gelo denso: golpes reduzem sua duração. | Implementada: cada impacto/pulso positivo reduz 1 s; o dano do golpe continua normal. |
| Gancho de Guerra | Atordoa por 1s após puxar. | Aplicado/documentado pela Principal durante a consulta; tarefa ainda em fechamento na última leitura, sem conclusão assumida por esta frente. |
| Pele de Ferro | Proteção física de 40% do Poder por 6 s. | Síntese do plano: normal 25%/4 s; subtração fixa após Armadura. Ainda não substitui o bônus de Armadura atual. |
| Isca Ilusória | Resiste a quatro golpes. | Síntese do plano: aumenta de dois para quatro impactos. Evolução ainda não implementada. |
| Cura | Regeneração natural de Vida +50% por 5 s após curar. | Síntese do plano: renova a duração, sem acumular; evolução ainda não implementada. Categoria vigente Potência. |
| Orbes Sentinelas | Sem evolução definida; em revisão. | Retirada apenas planejada; permanece ativa na Principal consultada. Não preencher evolução inventada. |

A Frente 2 mantém sua própria base anterior: somente Sopro/Gelo têm textos preenchidos, os outros nove campos estão vazios. Campo informativo não comprova efeito nesta cópia. Gancho não foi assumido por esta frente; aplicação de novas descrições exige sua própria atribuição/reserva, seguindo o [protocolo](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/docs/referencia/COORDENACAO_DE_TRABALHOS.md).

> **Campo comum de evolução — Frente 2, 04/12/2026:** os textos extras das11habilidades ficam em `catalogSkillEvolutions`, no início de catalog.js. Cada ID tem uma string de corpo; preencher mostra automaticamente o título fixo “Evolução — 50 Poder” e o bloco laranja. String vazia/só espaços oculta e limpa o bloco; não exibe placeholder. Sopro/Gelo mantêm exatamente seus textos; demais nove permanecem vazias. Densidade de texto escolhe o formato compacto existente, sem condição por habilidade; descrições principais/valores/combate não mudam. Para editar depois, alterar somente a string do ID; testar encaixe ao aumentar muito o texto, pois não há promessa de conteúdo ilimitado na moldura fixa. Nenhuma evolução mecânica ou regra de requisito foi implementada.

> **Prisão de Gelo — evolução informativa, Frente 2, 04/12/2026:** abaixo da descrição original, em laranja: “Evolução — 50 Poder” e “Os golpes causam dano normalmente e reduzem a prisão em 1 segundo, sem quebrá-la imediatamente.”. Aplicação textual confirmada; Gelo ainda não tem essa evolução mecânica nesta base ou na Principal consultada. Fonte/entrelinha compactas somente nessa ficha para caber no painel. Sopro conserva seu texto/layout, demais habilidades sem evolução continuam anteriores. Não altera combate, dano/custo/recarga/atributos ou importa Poder.

> **Evolução na ficha do Sopro — Frente 2, 03/12/2026:** abaixo de “Um cone de fogo atinge os inimigos à frente.”, em laranja: “Evolução — 50 Poder” e “Alcance 30% maior e dano 20% maior.”. Texto informativo sempre visível ao consultar o Sopro, independente do personagem; não calcula nem ativa evolução nesta base antiga. Regra documentada alinhada à Principal, sem importar habilidades/Poder ou alterar combate/valores da ficha. Demais habilidades conservam descrições/altura anteriores.

> **Naturais completos — Frente 2, 03/12/2026:** Cogumelo Errante (`mushroom`), Planta Devoradora (`carnivorous-plant`) e Druida (`ent`), por nomes definidos/confirmados pelo usuário. Retrato/fonte/ícone do Cogumelo preservados. Duas ilustrações detalhadas novas em assets/catalog/natural-illustrations-20261203 com prompts/fontes/procedência, cópias de produção em portrait-sources e parâmetros/hash no manifesto; preparo seletivo `--only=carnivorous-plant,ent`, sem ampliação. Três páginas na família, limites/índice/nível preservados. Catálogo agora completo para os 24 tipos registrados nas seis famílias (4 Mortos-vivos, 5 Slimes, 3 Monstros, 4 Fantasmas, 5 Constructos, 3 Naturais), com 20 fontes próprias registradas mais quatro retratos originais. Nomes/metadados/preparador/consulta atualizados; IDs/caminhos, sprites/atributos/pool e regras intactos. Nome Druida identifica a criatura de árvore existente, sem nova habilidade/forma. Avisos anteriores são históricos.

> **Constructos completos — Frente 2, 03/12/2026:** Golem de Argila (`golem-clay`), Colosso Rochoso (`golem-rock`), Colosso de Magma (`golem-magma`), Sentinela de Ferro (`golem-iron`), Gárgula Vigilante (`gargoyle`). Aplicação direta confirmada, retrato/ícone do Golem de Argila preservados. Quatro ilustrações nativas detalhadas em assets/catalog/construct-illustrations-20261203 com prompts/fontes/procedência; cópias de produção em portrait-sources e parâmetros/hash no manifesto. Preparo seletivo `--only=golem-rock,golem-magma,golem-iron,gargoyle`, sem ampliação. Cinco páginas na família, limites/índice/nível preservados. Catálogo: 22 páginas (4 Mortos-vivos, 5 Slimes, 3 Monstros, 4 Fantasmas, 5 Constructos e 1 Natural), 18 fontes próprias registradas. Nomes/metadados/preparadores/consulta atualizados; IDs/caminhos, sprites/atributos/pool e regras não mudaram. Avisos anteriores são históricos.

> **Fantasmas completos — Frente 2, 03/12/2026:** Alma Penada (`ghost`), Espectro Duelista (`ghost-sword`), Armadura Assombrada (`armor`) e Cavaleiro Espectral (`ghost-knight`). Usuário dispensou prévia separada e autorizou aplicação direta. Duas ilustrações novas em alta definição para Duelista/Cavaleiro; Alma/Armadura mantêm as artes aprovadas anteriores. Fontes integrais, prompts e referências em assets/catalog/ghost-illustrations-20261203; produção em portrait-sources/manifestos. Preparo seletivo `--only=ghost-sword,ghost-knight`. Quatro páginas da família com limites, nível preservado e índice abrindo Alma Penada. Catálogo total: 18 páginas (4 Mortos-vivos, 5 Slimes, 3 Monstros, 4 Fantasmas, 2 representantes), 14 fontes próprias registradas. Nomes/preparadores/consulta atualizados; sprites, atributos, pool e IDs/caminhos preservados.

> **Monstros completos — Frente 2, 03/12/2026:** Rato Voraz (`rat`), Besouro Couraçado (`beetle`) e Escorpião Rubro (`scorpion`). Retratos do Rato/Besouro preservados; nova ilustração aprovada do Escorpião aplicada, fonte integral/hash/enquadramento no manifesto, reprodução seletiva `node tools/prepare-pool-catalog.cjs --only=scorpion`. Três páginas da família com limites, nível preservado e índice abrindo o Rato. Catálogo total: 15 páginas (4 Mortos-vivos, 5 Slimes, 3 Monstros e 3 representantes). Doze fontes de ilustração aprovadas. Sprites, atributos, pool e IDs/caminhos estáveis. Avisos abaixo de famílias com um representante registram etapas anteriores.

> **Slimes completos — Frente 2, 03/12/2026:** aplicadas quatro ilustrações aprovadas e os cinco nomes: Slime Límpido (`slime-blue`), Slime Venenoso (`slime`), Slime Incandescente (`slime-fire`), Slime Glacial (`slime-ice`) e Slime Relâmpago (`slime-lightning`). Família tem cinco páginas, setas de ida/volta com limites, nível preservado e índice abrindo o Límpido. Mortos-vivos conserva quatro páginas; demais famílias uma cada. Azul aprovado e ícone da família preservados. Fontes em portrait-sources/manifesto de ilustrações; preparador seletivo --only=slime,slime-fire,slime-ice,slime-lightning. A arte verde agora é exceção aprovada à preservação das cinco antigas; preparador geral não a sobrescreve com conceito anterior. Sprites/atributos/pool e IDs/caminhos intactos.

> **Nomes vigentes — 03/12/2026:** `skeleton` = Esqueleto Decapitado; `skeleton-skull` = Esqueleto Errante; `skeleton-worn-armor` = Esqueleto Saqueador; `skeleton-full-armor` = Esqueleto Legionário. Nomes de apresentação atualizados no jogo, metadados/preparadores e prévias. IDs e caminhos técnicos permanecem estáveis. Descrições de aparência e nomes em registros/prompts/imagens históricos conservam a procedência da arte; não são os nomes de apresentação vigentes.

> **Mortos-vivos completos no livro — Frente 2, 03/12/2026:** três artes aprovadas aplicadas (crânio, armadura desgastada e armadura conservada). Setas percorrem somente os quatro Mortos-vivos na ordem do registro, sem circular ou mudar de família nos extremos. Voltar ao índice de Mortos-vivos abre o Esqueleto sem cabeça; nível consultado permanece ao paginar/trocar família. As outras cinco famílias continuam com um representante, e os seis ícones do índice permanecem os mesmos. Fontes em assets/catalog/portrait-sources e manifesto/proveniência existentes, usando preparação seletiva --only=skeleton-skull,skeleton-worn-armor,skeleton-full-armor. Sem troca de sprites/pool ou atributos. O aviso anterior de um representante também em Mortos-vivos é histórico.

> **Artes aprovadas aplicadas — Frente 2, 03/12/2026:** os quatro retratos de Slime azul/Fantasma simples/Golem de barro/Cogumelo agora vêm das ilustrações próprias aprovadas, tanto no índice quanto na ficha. Fontes integrais em `assets/catalog/portrait-sources/`, SHA256/enquadramento/parâmetros em `assets/catalog/portrait-illustrations.json`; os WebPs ativos são produzidos sem ampliação, com limite1200×1280. O preparador prioriza essas fontes e verifica o hash, para não restaurar os quadros pequenos de animação. `--only=slime-blue,ghost,golem-clay,mushroom` reproduz somente os quatro. Esqueleto/Rato, CSS e sprites/pool preservados. As referências abaixo ao recorte de atlas e à prévia não aplicada são históricas.

> **Correção dos retratos — Frente 2, 02/12/2026:** Slime azul, Fantasma simples, Golem de barro e Cogumelo foram reextraídos de suas células exatas. O preparador anterior encadeava extract/trim no atlas e deslocava o recorte, gerando margens e conteúdo vizinho. `tools/prepare-pool-catalog.cjs` agora materializa a célula em PNG antes de remover as margens. Execução seletiva desta entrega: `node tools/prepare-pool-catalog.cjs --only=slime-blue,ghost,golem-clay,mushroom`. Os quatro retratos são compartilhados pelo índice e pela ficha; CSS, Mortos-vivos, Monstros, demais imagens, atributos e pool preservados. Quinze outros retratos não foram regenerados nesta correção; sua futura preparação usa o caminho corrigido. Proveniência dos quatro identificada no manifesto. Validação independente em `validation/catalogo-retratos.cjs`, com recorte RGBA linha a linha e ocupação/centro no contain; não se limita a conferir se a imagem existe.

> **Recorte aprovado posterior — Frente 2, 02/12/2026:** o livro exibe inicialmente as seis famílias com um único representante: Esqueleto sem cabeça, Slime azul, Rato, Fantasma simples, Golem de barro e Cogumelo. O filtro fica somente em `catalog.js`; não altera `enemyTypesForFamily`, disponibilidade ou pool das partidas (24 tipos). As duas setas de tipos ficam desativadas, com dica específica de representante único. O seletor de nível e as demais abas continuam consultando as regras reais. Perfis faltantes permanecem com atributos base 1; Vida/Energia são derivadas, não valores falsos só para a ficha. Este aviso supera a navegação de 24 tipos descrita na entrega anterior; sem integração/publicação.

> **Atualização local da Frente 2, 02/12/2026:** as seis famílias e os 24 tipos agora estão disponíveis no livro. Navegação e seletor de nível usam os perfis existentes, com 19 novos perfis provisórios de atributo base 1. Novos retratos são derivados do repouso dos atlas existentes; cinco retratos anteriores preservados. O índice adapta a quantidade de linhas às seis famílias. Detalhes: [POOL_FUNCIONAL.md](inimigos/POOL_FUNCIONAL.md). O registro de cinco tipos disponíveis abaixo é histórico; implementação sem integração/publicação.

Atualização de 30/11/2026: a Principal reúne 75 itens, 11 habilidades e 49 combinações de personagem. O registro abaixo conserva o histórico da construção visual. Para a navegação de inimigos vigente, prevalece a separação entre família e tipo descrita em Organização e dados: quatro famílias disponíveis, com Rato/Besouro compartilhando as setas de Monstros; seis famílias e 24 tipos no planejamento completo. Os cinco tipos atuais permanecem ativos; as animações dos dezesseis novos tipos recebidas da Frente 3 estão nas prévias, sem habilitação no jogo ou neste catálogo. As antigas referências a cinco famílias com um membro cada representam a versão anterior.

Escopo escolhido e confirmado pelo usuário: reproduzir a amostra de **itens em grade**, a de **inimigos no livro** e a de **habilidades em galeria**. O botão Catálogo fica abaixo de Instruções no menu inicial. A página é de consulta: não concede itens, não sorteia atributos, não altera a partida e não cria requisitos de desbloqueio.

## Organização e dados

- `catalog.js`: navegação, abas acessíveis pelo teclado, filtros, paginação, seleção, retorno pelo botão ou Esc e consulta às regras existentes.
- `catalog.css`: composição nas coordenadas das três amostras de 1672 × 941; proporções para PC, sem rolagem. O catálogo usa mais largura disponível sem alterar o tamanho da partida ao voltar.
- `index.html`: botão e seção do catálogo; carrega o componente depois de `game.js`.
- `assets/catalog/`: fundos preparados, bordas, placas e ilustrações recortadas. Textos variáveis, valores, controles e seleção permanecem em HTML.
- `tools/prepare-catalog-art.cjs`: preparação offline e reproduzível das peças a partir das artes preservadas. Não é executado pelo jogo e não faz parte da bateria de testes.
- `docs/catalogo-amostras/`: três imagens aprovadas, mantidas como referência de composição.

Itens: os 75 modelos existentes, seis categorias, 18 por página, ícone e nome do modelo. A ficha indica valores de referência do nível 1, base obrigatória ou chance de base de acessório, grupos de extras possíveis e habilidade aleatória. Usa `itemCatalog`, `itemDropRulesByCategory`, `scaleWeaponDamage` e `copyItemStat`; não chama geradores de loot. Todos os cartões usam o ícone original de `item.icon` sobre a mesma moldura/fundo, preparados em `assets/catalog/items`. Armas recebem somente rotação e ajuste de encaixe da miniatura; suas ilustrações e sprites do jogo não são redesenhados. A imagem maior conserva a cópia recortada das margens transparentes da arte original do modelo.

Inimigos: seis famílias e 24 tipos registrados em enemy-definitions.js, dos quais cinco possuem arte e combate disponíveis. O índice mostra as quatro famílias com membros disponíveis: Mortos-vivos, Slimes, Monstros e Fantasmas. Rato e Besouro dividem Monstros e são consultados pelas setas inferiores do livro; as setas param nos limites da família. Famílias sem arte e tipos planejados ficam fora desta consulta. O título da página identifica o tipo, enquanto o índice identifica a família. O seletor de nível consulta enemyStatsAtLevel e não muda nenhum inimigo da partida. O catálogo completo planejado está em docs/inimigos/FAMILIAS_E_TIPOS.md.

Habilidades: dez entradas, seis por página, filtros Físicas/Elementais/Utilidade e ficha de custo, recarga, dano ou proteção, tipo de alvo e efeito. Usa `abilityCatalog` e o PC de `combatRules`. Os seis cartões presentes na amostra usam suas próprias ilustrações recortadas; os demais usam os ícones atuais. O texto completo da habilidade também está disponível no `title` da entrada e da descrição. Não altera ícones ou efeitos durante o combate.

## Arte e ferramenta

Os fundos limpos foram preparados com a ferramenta integrada **image_gen** (skill imagegen), a partir das três imagens aprovadas. Os resultados selecionados foram convertidos em `assets/catalog/items-background.webp`, `enemies-background.webp` e `skills-background.webp`. Os arquivos PNG originais permanecem no diretório de imagens geradas do Codex. As peças derivadas são preparadas com Canvas/Sharp já disponíveis no host, sem novas dependências.

Diretrizes dos prompts de edição usados: manter exatamente a composição, proporções, molduras, cenário, iluminação, título e navegação de cada amostra; retirar apenas o conteúdo dinâmico para receber componentes HTML. Não redesenhar a interface, não acrescentar conteúdo ou sistemas, não criar retângulos pretos de cobertura; preencher as regiões limpas com a própria textura de pedra ou pergaminho. Saída opaca, em paisagem.

- **Itens:** limpar a faixa dos sete filtros em x130–990/y248–307, a grade em x130–990/y334–771 e o conteúdo da ficha em x1040–1538/y215–800. Conservar os três separadores ornamentais, molduras, cabeçalho, abas e botões Anterior/Próxima.
- **Livro:** limpar os cinco botões do índice em x140–380/y240–800; retirar título, subtítulo, esqueleto e sombra da página esquerda. Na direita, limpar seletor de nível, textos, números, ícones e frase inferior; conservar linhas de atributos, separadores, pergaminho, encadernação, cantos e setas de página.
- **Galeria:** limpar filtros em x210–1025/y160–216, seis cartões em x100–1116/y229–794 e conteúdo interno da ficha direita. Conservar sua moldura e separador inferior; manter setas e placa central de paginação, retirando somente o número.

Não usar as imagens de referência completas como substituto de uma página interativa. Os fundos consumidos pelo jogo são as versões limpas; as amostras completas ficam apenas na documentação.

### Correção da placa Catálogo — 29/11/2026

O preenchimento anterior da placa do menu foi rejeitado pelo usuário: o centro tinha uma textura de outro painel, esticada e com emenda visível. Foi substituído por uma ilustração completa de pedra, incluindo a inscrição Catálogo, preparada com a ferramenta integrada `image_gen`, usando o menu aprovado como referência. A peça tem bordas transparentes e textura contínua, sem aplicar uma faixa de preenchimento sobre a placa original.

Fonte preservada: `docs/catalogo-amostras/botao-catalogo-pedra.png`; prompt completo e parâmetros em `botao-catalogo-pedra.json` no mesmo diretório. A peça consumida pelo jogo continua em `assets/catalog/menu-plaque.png` (455 × 85). `node tools/prepare-catalog-art.cjs --menu-only` prepara exclusivamente esse botão e não altera as outras peças do catálogo. A preparação completa também usa esta fonte, para não restaurar o preenchimento antigo.

Em `catalog.css`, a inscrição visual é parte da arte; o texto HTML continua sendo o nome acessível do botão. A imagem preserva sua silhueta transparente sem o recorte poligonal anterior. Posição, dimensões e ação permanecem iguais. Foram conferidos sintaxe, transparência, dimensões e preservação dos estilos internos da página, do HTML, do JavaScript e das outras artes. `catalogo-menu.cjs` passou novamente. Composição local dos três botões em `.git/codex-evidence/botao-catalogo-pedra-20261129/botoes.png`, sem representar screenshot do navegador. Backup seletivo e manifesto em `.git/codex-backups/botao-catalogo-pedra-20261129`.

### Relevo, espaçamento e cursor — 29/11/2026

Após confirmação do novo escopo, os botões desativados do catálogo passaram a conservar `var(--cursor-point)`, incluindo paginação e a seta de nível mínimo do livro. A propriedade `disabled` e o comportamento dos cliques não mudaram. O botão Catálogo subiu de y635 para y625 na escala da arte 1659 × 948 (`top:65.92827%`), igualando os dois vãos de 27 pixels entre Jogar/Instruções/Catálogo. Isso substitui o registro anterior de posição preservada; largura e altura continuam iguais.

O relevo e o contraste da inscrição Instruções foram refinados com **image_gen integrado**, usando o menu e a placa Catálogo como referências. Fonte recortada em `docs/catalogo-amostras/instrucoes-relevo.png`; prompt completo em `instrucoes-relevo.json`. Somente sua silhueta original em x599/y514, 454 × 84, foi aplicada em `assets/chaos-crawl-menu.png`. Comparação de pixels confirmou zero mudanças fora dessa silhueta, incluindo o destaque dourado de Jogar e todo o cenário.

`node tools/prepare-catalog-art.cjs --menu-help-only` reaplica somente esse acabamento. Usa `docs/catalogo-amostras/menu-base-antes-relevo.png` como base imutável, para não acumular transparências ao executar novamente. A geração completa das peças também aplica o refinamento. Futuras edições do menu devem considerar essa base e a fonte de Instruções para não restaurar arte antiga.

Passaram novamente `catalogo-menu.cjs`, sintaxe dos scripts, cálculo dos dois espaçamentos, comparação dos arquivos protegidos, reprodução idêntica da preparação e `git diff --check`. A prévia em `.git/codex-evidence/menu-relevo-espacamento-cursor-20261129/botoes.png` é uma composição Canvas, não screenshot; a conferência nativa continua indisponível nesta conversa. Backup seletivo em `.git/codex-backups/menu-relevo-espacamento-cursor-20261129`. Sem mudança de conteúdo, combate, estado da partida ou outra worktree.

### Aba Itens: cartões e placas uniformes — 29/11/2026

O usuário confirmou corrigir somente Itens, usando a primeira imagem como referência para o padrão de slots. Durante a execução, esclareceu que os ícones devem ser os mesmos do jogo, para preservar a identidade com equipamentos e animações. As variações de armas que haviam sido geradas foram retiradas da implementação e seus arquivos descartados. Nenhuma arma ou habilidade nova foi incluída. A orientação de conservar ícones originais prevalece sobre a reprodução das ilustrações diferentes dos recortes da amostra.

`tools/prepare-catalog-items.cjs` prepara os 65 cartões no mesmo tamanho e com o mesmo fundo escuro/moldura. Não existe mais um tratamento CSS diferente para os primeiros 18. Os desenhos vêm exclusivamente dos arquivos originais de `item.icon`; todas as armas usam o mesmo procedimento de rotação e encaixe da miniatura. Detalhes ampliados mantêm os mesmos arquivos derivados dos ícones originais anteriores. A origem e o SHA256 de cada ícone ficam em `assets/catalog/items/sources.json`. O preparador geral também chama esta etapa; pode-se executar somente `node tools/prepare-catalog-items.cjs` para atualizar a aba.

A ferramenta integrada **image_gen** foi usada somente nas artes finais de interface: slot vazio e kit de placas completas, com fontes/prompt em `docs/catalogo-amostras/itens-v2`. Os recortes das placas mantêm as pontas e bordas completas com `fit:"fill"`; o encaixe anterior recortava extremidades ou esticava uma faixa central de outro painel. Em Itens, filtros, categoria e títulos de seção usam peças próprias, sem `border-image` ou preenchimento emprestado. Esses seletores não alteram as placas das outras abas. Ajustados respiro das descrições, mínimo de fonte dos nomes longos, imagem de cartão em bloco e contorno do sombreado de paginação.

`catalogo-menu.cjs` passou a conferir a origem uniforme dos cartões e a compor todas as quatro páginas gerais e seis filtros. A conferência de espaço dos textos percorreu os 65 itens e registrou 2.256 medidas. As dez composições e `text-layout.json` ficam em `.git/codex-evidence/catalogo-itens-unificado-20261129`; `paginas-revisadas.png` reúne a revisão visual. São composições Canvas e eventos DOM simulados, não screenshots nem uma validação do CSS no navegador. A indisponibilidade do navegador interno continua registrada.

Comparações SHA256 preservaram as 105 artes anteriores do catálogo, o menu, HTML e código do jogo. O trecho de habilidades/inimigos de `catalog.js`, a seção correspondente do CSS e os estilos compartilhados anteriores ao bloco de Itens ficaram idênticos. Todos os detalhes ampliados novos são cópias idênticas dos anteriores. A preparação das peças é idempotente. Backup da etapa em `.git/codex-backups/catalogo-itens-unificado-20261129`. Sem push, commit, integração ou alterações em outra worktree.

### Aba Inimigos: livro, famílias e cabeçalho — 29/11/2026

Escopo confirmado com aplique: corrigir Inimigos e padronizar cabeçalho com Itens. O usuário autorizou adiar o cabeçalho de Habilidades se fosse preciso reorganizar essa aba. Essa exceção foi usada: Habilidades ocupa outra altura, próxima de seus filtros, e permaneceu integralmente como estava para revisão posterior.

O livro novo usa `assets/catalog/enemies/background.png`. O pergaminho da tabela e do nome do inimigo fica livre das linhas fixas que atravessavam os textos; os sublinhados são `border-bottom` do título e das linhas HTML, acompanhando o conteúdo. Ajustados fonte, altura da linha e espaço inferior para que a linha permaneça abaixo dos caracteres, inclusive a cedilha em Carapaça. As placas inteiras do índice e de nível ficam em `family.png`/`level.png` no mesmo diretório. Não usam faixas de textura de outro painel nem recorte das pontas pelo encaixe de imagem.

Título, decoração e Voltar ao menu usam a mesma referência e geometria de Itens. Os controles das abas também mantêm essa geometria, com Inimigos selecionado. A arte foi preparada com **image_gen integrado**, sem gerar criaturas: livro limpo e estado de navegação. Fontes/prompts em `docs/catalogo-amostras/inimigos-v2`. O preparador `tools/prepare-catalog-enemies.cjs` aplica o cabeçalho com transições nas margens vazias, preservando a continuidade do cenário e do livro; também é chamado pelo preparador geral. As cinco ilustrações existentes não foram modificadas.

As setas inferiores têm `disabled`, `aria-disabled` e indicação visual discreta. Não possuem ligação com a mudança de família. O índice lateral continua escolhendo as cinco famílias; o seletor de nível continua funcionando. A futura introdução de membros exigirá conectar a paginação aos dados da família selecionada, sem voltar ao ciclo entre famílias.

`catalogo-menu.cjs` confere ambas as setas bloqueadas individualmente para cada família, valores em diferentes níveis e manutenção da seleção após tentativa de clicar nas setas. Compõe as cinco famílias e o nível 100; confere 72 relações entre a posição inferior dos caracteres e o sublinhado. As imagens/logs ficam em `.git/codex-evidence/catalogo-inimigos-revisao-20261129`. Continuam sendo composições Canvas/eventos simulados; o navegador interno permanece indisponível para conferência CSS nativa.

Backup de oito arquivos e 240 artes em `.git/codex-backups/catalogo-inimigos-revisao-20261129`. A revisão mantém Itens, Habilidades, ícones, ilustrações dos monstros, regras e código de combate. Sem integração, alteração de outra worktree, commit ou publicação.

### Habilidades: cabeçalho comum, encaixes e paginação — 29/11/2026

Escopo confirmado com pode: padronizar o cabeçalho de Habilidades com Itens/Inimigos, preservar as ilustrações e os dados, corrigir imagens que escapavam pelos cantos das molduras e placas com aspecto de recorte, centralizar e estilizar o contador e compartilhar a mesma paginação com Itens. Esta etapa conclui o cabeçalho de Habilidades adiado na revisão anterior.

As três abas agora usam as mesmas coordenadas para Catálogo, Voltar ao menu e as três categorias. Título e retorno usam os mesmos pixels da arte aprovada. A grade de habilidades mantém três colunas por duas linhas, deslocada 20 pixels para baixo, com aproximadamente 10 pixels a menos na altura de cada cartão na escala 1672 × 941. A imagem de cada cartão tem encaixe nos cantos internos e o cartão contém seus filhos. A ficha à direita usa uma moldura inteira e uma imagem interna com cantos próprios; não usa mais `border-image`. Filtros, rótulos dos cartões e tipo da habilidade usam placas completas já aprovadas em `assets/catalog/items`, preservando bordas e pontas. A descrição lateral ganhou margem e ajuste pequeno de fonte para permanecer dentro da ficha.

Itens e Habilidades usam o componente HTML `.catalog-pagination`: seta anterior, placa central com contador e seta seguinte. O contador é centralizado nos dois eixos, com números de largura uniforme. As setas desativadas conservam o cursor do jogo e os limites de página. As três famílias de controles do livro não foram alteradas. A lógica de seleção, filtros, páginas e valores continua a mesma; em `catalog.js` mudaram somente as fontes dos fundos e o tamanho de apresentação da descrição.

Novos fundos consumidos: `assets/catalog/skills/background.png` e `items-background.png`. Em Itens, somente a área dos antigos botões impressos abaixo da moldura foi substituída por piso limpo; todo o restante da imagem preserva os pixels da versão anterior. As 243 artes anteriores do catálogo e 19 arquivos protegidos do jogo/ícones permaneceram iguais por SHA256. Nenhuma habilidade, arma ou criatura foi redesenhada. A arte nova é exclusivamente de interface, preparada com **image_gen integrado**; fontes e prompts completos ficam em `docs/catalogo-amostras/habilidades-v2`. `node tools/prepare-catalog-skills.cjs` prepara somente os dois fundos e é chamado pelo preparador geral. Sua saída é idempotente.

Passaram `catalogo-menu.cjs`, `integracao-ui-sistemas.cjs`, sintaxe dos scripts envolvidos e `git diff --check`. A suíte cobre todas as dez habilidades nas duas páginas, quatro filtros, as 65 entradas de Itens, limites da paginação, seleção, valores, teclado/foco, retorno e ausência de mutação. As dez fichas e os quatro filtros foram compostos para revisão e os textos medidos dentro dos encaixes. Evidências em `.git/codex-evidence/catalogo-habilidades-paginacao-20261129`, incluindo `paginas-revisadas.png`, `text-layout.json` e `verification.json`. São composições Canvas, sem execução do layout CSS nativo; o navegador interno continua indisponível.

Backup seletivo em `.git/codex-backups/catalogo-habilidades-paginacao-20261129`. Somente a Principal foi editada. Sem integração, sincronização, commit ou publicação. Preservar esta paginação, as referências dos fundos e o encaixe das imagens na próxima integração explícita; não restaurar o cabeçalho antigo de Habilidades nem os botões impressos de Itens.

## Validação e limites

`node validation/catalogo-menu.cjs` percorre todos os modelos e habilidades, confere filtros/páginas, os cinco perfis em diferentes níveis, valores de habilidades, navegação por teclado e foco, Esc/retorno, ausência de RNG/mutação e criação de nova partida após consultar o catálogo. Produz composições de revisão em `.git/codex-evidence/catalogo-menu-20261129`. Essas imagens combinam as artes e os valores reais do DOM simulado em Canvas: não são capturas do navegador nem comprovam o layout CSS nativo.

O navegador interno foi tentado nesta conversa e respondeu `Local browser access is unavailable for this chat`; a abertura pelo painel do Codex retornou `queued`. Não foi utilizado navegador externo nem controle de aplicativos. A conferência nativa de layout e interação continua pendente.

## Continuidade

Pérolas são pontuação e a venda já concede pontos, conforme esclarecimento do usuário. Pontuação e títulos estão na outra conversa. Todo conteúdo atual começa liberado; novos conteúdos e desbloqueios ficam para depois. Este catálogo não implementa economia, progresso permanente, novas habilidades ou novos inimigos.

Somente a worktree da Principal recebeu esta etapa. Preservar o componente e seus assets na próxima integração explícita, conciliando apenas os pontos de entrada do menu com o trabalho da outra conversa. Não houve sincronização automática, commit ou push.

Reversão: backup seletivo em `.git/codex-backups/catalogo-menu-20261129/before`, com manifesto SHA256. Repor somente os trechos desta etapa e retirar somente seus arquivos novos, preservando alterações posteriores e o trabalho já existente.


## Cura — 30/11/2026

A consulta agora inclui onze habilidades. Cura fica no filtro de suporte, com arte própria, nome Cura, linha Cura em vez de Dano, alvo Próprio, custo de 20 Energia e recarga de 6s. A potência base é 100% do Intelecto; a descrição informa o dobro recebido pelo Curandeiro. A consulta permanece somente leitura e não executa a habilidade, cura personagens ou sorteia itens. Arte integral em assets/catalog/skill-heal.png e ícone do HUD em assets/abilities/heal.webp.
