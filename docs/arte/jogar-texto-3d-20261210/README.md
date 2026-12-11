# Texto Jogar com relevo — 10/12/2026

Estado: aplicado na Principal local, sem publicação/sync. Autorização explícita para ajustar somente o texto Jogar ao relevo3D dos outros botões, conservando placa dourada/brilho/dimensões/posição. Aplicadas skills frontend-design e imagegen. A antiga proteção integral de assets/chaos-crawl-menu.png na tarefa de Catálogo/Ranking foi superada exclusivamente para a região textual aprovada nesta etapa.

## Arte e invariantes

Referência de relevo: assets/menu/catalog.png, letras de pedra creme, face clara, extrusão curta e sombra abaixo/direita. O botão Jogar original foi recortado para referência de edição (598/392/456/96), sem modificar o menu nessa preparação. Built-in image_gen editou as letras usando o botão original e Catálogo como referência; [prompt integral](prompt.json) e [fonte gerada](sources/generated.png) preservados. A imagem gerada inteira NÃO substituiu a placa aprovada.

`tools/apply-jogar-text-relief.cjs` prepara menu-after.png: normaliza a saída gerada ao tamanho do botão, identifica a união das letras creme antigas/novas e inclui uma margem suave para relevo/sombra. Apenas essa máscara textual é inserida no menu original. Usa Sharp para preparação/composição da saída do image_gen, sem redesenhar a placa. O candidato conferido foi então copiado para assets/chaos-crawl-menu.png.

Comparação RGBA integral entre menu original e candidato: dimensões1659×948 preservadas; exatamente8.409pixels alterados, todos entrex737..922/y407..476, dentro do interior do botão. Todos os outros pixels permanecem idênticos. Isso inclui bordas, brilho dourado, rachaduras externas, fundo e botão Instruções. Dez arquivos protegidos foram conferidos por hash: artes Catálogo/Ranking, style.css, catalog.css, ranking.css, index.html, game.js, ranking.js, instructions.css e tools/prepare-menu-buttons.cjs. Nenhuma posição, área clicável, efeito hover ou regra alterada. O arquivo PNG completo tem nova codificação/hash, mas o conteúdo dos pixels fora da máscara é igual.

## Conferência

[Botão depois](jogar-after.png) e [comparação dos quatro botões](buttons-comparison.png) inspecionados nos tamanhos finais. Há volume visível nas letras e sombra curta; a placa original preserva seu brilho. Essas imagens são composições de assets, não captura de navegador. A primeira montagem da prévia nesta etapa teve extração antes da composição; a prévia final foi corrigida sem mudar a imagem do jogo.

[Validação](validation.json): comparação integral RGBA, dez hashes protegidos, sintaxe do script e git diff-check aprovados. Nenhum teste de combate novo foi necessário/executado porque só uma região da imagem mudou. Manifesto de distribuição atualizado904arquivos/165.177.864bytes. Fontes/prévias documentais não entram no pacote mínimo. Conferência CSS/playtest nativos não realizados nesta etapa; navegador interno já havia respondido indisponível, sem usar alternativa externa ou controle do PC. Aceite visual do usuário ainda pendente.

## Arquivos e recuperação

Runtime: [assets/chaos-crawl-menu.png](../../../assets/chaos-crawl-menu.png). Fontes: sources/jogar-before.png e sources/generated.png; patch.json registra crop/máscara/limites. menu-after.png é o candidato aplicado e pode ser comparado ao runtime. Prompt integral em prompt.json; tool usado built-in image_gen, semAPI/CLI ou instalação de dependências.

Backup seletivo anterior à edição em codex-backups/jogar-texto-3d-20261210 no Git privado, com original completo e base.json. Para reverter, conferir alterações posteriores e restaurar somente o texto/região ou a imagem original se nenhum outro retoque tiver ocorrido; preservar Catálogo/Ranking e demais tarefas. Não resetar o projeto nem apagar dados pessoais. Reserva encerrada; próximo: usuário avaliar o menu local. Sem commit/push/sync ou outras frentes editadas.

## Estado posterior — rótulos HTML, 10/12/2026

Por aprovação própria, os quatro rótulos do menu foram separados da arte. Esta pasta conserva a etapa histórica de letras incorporadas; não descreve o consumo atual. [Fonte vigente, chaves de tradução e provas](../menu-texto-html-20261210/README.md). Artes anteriores preservadas, sem mudar as outras telas.
