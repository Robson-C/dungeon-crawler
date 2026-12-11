# Placa e paginação das instruções — 11/12/2026

**Principal local. Aplicado e funcional testado; aceite visual da nova placa pendente. Sem sync, commit ou publicação.** Escopo confirmado: substituir cabeçalho borrado por placa independente e usar a navegação do Catálogo com setas e1/2, mantendo17páginas/sete idiomas. Acrescentado registro de padrões e instrução da skill para avisar lacunas/divergências.

## Cabeçalho

Placa de título separada em assets/instructions/title-basalt-v2.webp,2147×350com alpha real. Textura de basalto contínua/rachaduras e bisel estreito; gerada com imagegen integrado usando menu/Catálogo como referências, sem texto embutido. TextoHTML, fonte e sete traduções mantidos. CSS usa proporção real2147:350, largura50%, sem esticar para o formato antigo. Não há hover no título, pois ele é um cabeçalho e não uma ação.

A placa antiga fazia parte de assets/instructions/background.webp. Essa fonte não foi sobrescrita. Nova reconstrução em assets/instructions/background-v2.webp: somente a região510,0,910×180veio da imagem gerada; pixels externos são exatamente os do original após decodificação. Torchas, moldura, áreas de leitura e chão externos preservados. ArquivosWebPsemperdas, sem blur ou faixa usada para apagar letras. [Artes/hashes](assets.json), [fontes e prompts finais](PROMPTS.md), [prévia da placa](title-runtime-canvas.png).

## Paginação

O próprio componenteCSS do Catálogo: classes catalog-pagination, catalog-page-arrow, catalog-page-count e spans catalog-page-number/catalog-page-divider. Instruções define --cu a partir da sua escala e só posiciona o conjunto na área inferior da leitura. Células88/176/88, espaços22, altura56unidades. Setas usam literalmente assets/catalog/items/filter.png; contador usa badge.png, ambos intocados. Não há mais a faixa retangular nem botões com as palavras Anterior/Próxima visíveis.

Setas mantêm nome acessível traduzido emaria-label. Contador tem três partesHTML simétricas(1,/ ,2) e descrição completa localizada para leitor de tela. Setas mantêm bloqueio no início/fim e atalhos anteriores. Nenhum códigoCSS, script ou arte do Catálogo foi alterado para essa reutilização.

## Padrões e skill

Fonte vigente: [PADROES_INTERFACE.md](../../arte/PADROES_INTERFACE.md). Cada referência tem ID/versão e situação por superfície. PAGINACAO/v2 é a referência confirmada do Catálogo; sua aplicação nas instruções foi implementada/testada. A placa grande PLACA-TITULO/v1 continua candidata, aguardando aceite específico do usuário. Menu/ranking preservados; outras superfícies sem revisão geral ficam explicitamente não conferidas, não aprovadas por associação.

A skill agora consulta o registro, exige inspecionar a imagem realmente usada (inclusive placas embutidas no fundo), avisa ausência/conflito de padrão e separa referência aprovada, implementação e aceite visual. Ao atualizar um padrão, registrar aplicações conhecidas divergentes; numa revisão geral solicitada, alertar o usuário e não tratar decisões antigas como aprovação atual. Não redesenhar outras telas por iniciativa própria. Validador estrutural passou; isso não certifica qualidade estética.

## Testes e limites

[functional.json](functional.json):119visitas(17×7), mudança de idioma ao vivo sem perder página/foco, conteúdos e regras preservados, ausência deRNG/mutação; contador em três partes, nomes acessíveis das setas traduzidos e ligação às classes do Catálogo. [layout.json](layout.json):119composições medidas; área de leitura preservada e folga mínima10,49unidades herdada da versão anterior. [PT](composicoes/pt-BR-hud.webp) e [FR](composicoes/fr-hud.webp) inspecionados com título/paginação novos.22amostrasWebP representativas, fontes reais e desenhocomCanvas aproximado.

[final-checks.json](final-checks.json): preservação das fontes/conteúdo/traduções/menu/ranking/Catálogo e backups, assets/HTML/CSS/sintaxe e links. Cenário novo verificado com zero pixels diferentes fora da região autorizada. Pacote jogável928arquivos,171.266.077bytes(163,33MiB), aumento por duas imagens sem perdas; fontes mestras/geradas não são dependências do pacote. Sem nova dependência produtiva.

**Não é revisãoCSS nativa.** Continua o bloqueio conhecido de acesso local no navegador interno; não houve contorno. Inspeção de fonte/Canvas detectou textura nova e aplicação aproximada, mas não certifica estados/renderização do navegador real. Nova placa aguardando avaliação do usuário; revisão linguística anterior continua pendente. As capturas enviadas pelo usuário rejeitaram a versão anterior, não aprovaram este candidato.

## Continuidade e reversão

Backup seletivo de16arquivos e skill em codex-backups/instrucoes-placas-catalogo-20261211 no Git privado. Runtime alterado só em instructions.css/instructions.js/index.html; duas artes novas sem sobrescrever fontes, ferramenta de preparação e testes existentes adaptados. Reversão seletiva desses trechos/refs com documentação/testes correspondentes, após conferir dependências posteriores; não restaurar a worktree inteira. Registro de padrões permanece como decisão do usuário mesmo se um candidato visual for rejeitado. Reserva encerrada, sem editar outras frentes ou publicar. Próximo: avaliação visual desta cópia pelo usuário.
