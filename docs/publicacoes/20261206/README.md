# Publicação e sincronização — 06/12/2026

Tarefa P-PUBLICACAO-SYNC-20261206, solicitada pelo usuário: publicar o conjunto completo no GitHub e depois atualizar a Frente2. O usuário escolheu explicitamente o envio em lotes, mantendo no Git comum todas as fontes, prévias, testes, documentação e demais materiais necessários para continuar o trabalho no serviço. Revisão e quatro verificações finais aprovadas na Principal; transporte em andamento.

## Escopo confirmado — publicação em lotes

Autorização posterior: “suba em lotes então”, com preservação de toda a documentação e materiais de desenvolvimento. A exceção autoriza envios intermediários somente para transportar artes ainda inativas, antes do commit final do jogo consolidado. Lotes de no máximo1GiB de arquivos novos em assets/characters e previews; caminhos existentes e código do jogo ficam inalterados nesses commits. O último commit inclui todo o conteúdo preparado e ativa a versão validada. Sem LFS, redução de imagens, exclusão de fontes ou reescrita/forcepush. Confirmar cada avanço no remoto e só atualizar a Frente2 depois de confirmar a publicação completa. Registros antigos de decisão pendente abaixo são históricos.

## Impedimento de transporte e decisão anterior

O fluxo local de compactação ultrapassou3,25GiB (3.489.985.498bytes observados), acima do [limite oficial de2GiB por push](https://docs.github.com/en/get-started/using-git/troubleshooting-the-2-gb-push-limit). O teste foi local, sem enviar arquivos nem reter um pacote duplicado. O índice contém a versão preparada; o conteúdo e as branches permanecem nos commits anteriores.

Solicitada ao usuário a escolha entre GitLFS somente para arquivos de produção das artes, ou permitir envios intermediários de artes inativas antes do commit completo. Nenhuma opção foi aplicada automaticamente. A primeira configura atributos/LFS e requer baixar essas fontes em novos clones; a segunda conserva o Git comum e exige exceção expressa ao fluxo sem versões intermediárias. Sem reescrever histórico ou forçar push em ambos os casos.

Candidatos de produção, caso o usuário aprove LFS: fontesPNG em assets/characters/**/sources, revisões hands-*.png dos personagens e préviasPNG/WebP em previews. São aproximadamente2,3GB/2.740arquivos. As imagens referenciadas pelo runtime do jogo continuarão noGit comum. Atributos/filtros, documentação de clone e revalidação seriam implementados somente após a escolha. A sincronização de saída continua dependente de confirmar primeiro a publicação completa.

Remoto origin/master e ambas as branches locais partem de76fee44. A Frente2 foi comparada ao recibo da importação Goblin/monitor: 7542arquivos intactos, nenhuma entrega nova. Não há conflito de intenção para resolver.

Conjunto:100origens animadas,27classes Human/Goblin/Draconic com personalidade refeita (Aventureiros preservados), demais sprites completos, monitor opcionalF8 documentado,24perfis de inimigos com curva12%/6%/2% e sistemas/menus/catálogos previamente integrados. Planejamento e pendências permanecem versionados; nenhuma funcionalidade futura foi implementada nesta tarefa.

Validação anterior da versão integrada:11verificações Goblin/monitor e nove do balanceamento, com limites nos relatórios próprios. Nesta tarefa passaram origens-dez (100combinações), fim-partida-titulos, segundo-plano e progressao-inimigos; resultados reais em validacao-principal.json e logs-principal. A cópia daFrente2 só será validada após receber a publicação. Sem playtest nativo ou benchmark real de consumo; testesCanvas/DOM e pranchas não os substituem.

Publicação somente por avanço normal de master, sem force-push ou remoção de histórico. Sincronização de saída somente após confirmar o commit no remoto; preservar nomes das branches e o histórico próprio de STATUS/REVISAO da Frente2. A base privada será atualizada apenas após igualdade por hash e validação na origem de destino. Sem backup duplicado/stash, geração de imagens, otimização ou conteúdo novo.
