# Botões secundários do menu — 10/12/2026

Estado: aplicados na Principal local, sem commit/push/sincronização. Escopo aprovado pelo usuário: apenas Catálogo e Ranking no padrão de Instruções, com rachaduras diferentes; Jogar e Instruções intactos. Skills utilizadas: frontend-design e imagegen.

## Padrão e execução

Referência visual: botão Instruções dentro de assets/chaos-crawl-menu.png, região599/514/454/84. Material: pedra escura mate, face espessa e borda cinza/bege discreta iluminada acima; texto creme em serifas com relevo/sombra. Paleta de referência: carvão#302d28, borda#b4ad96, letras#e9d4a6, sombra#100e0b, cenário#112c30. Sem moldura de metal ou brilho laranja dos controles primários. Jogar conserva sozinho seu destaque original.

Duas artes próprias foram geradas com built-in image_gen usando o menu original como referência: texto exato Catálogo e Ranking, mesmos materiais/proporções, letras centralizadas e rachaduras/lascados distintos nos extremos. Arquivos gerados originais preservados em sources/catalog.png e sources/ranking.png. Normalização por Sharp limitada a retirar margem transparente e redimensionar para454×84, sem pintar/alterar fundo ou texto. Script reproduzível: tools/prepare-menu-buttons.cjs; crop registrado em normalization.json.

Runtime: [Catálogo](../../../assets/menu/catalog.png) e [Ranking](../../../assets/menu/ranking.png). catalog.css troca só a imagem do menu; ranking.css troca somente o bloco do botão do menu para arte com texto incorporado. Texto acessível original permanece no HTML. Dimensões iguais às de Instruções:27,36588%de largura,8,86076%de altura; alinhamento esquerdo36,10609%. Catálogo em65,92827%de altura e Ranking em77,63713%, mantendo111px entre inícios dos botões na arte1659×948. Mesmo brilho moderado emhover/foco de Catálogo/Ranking; transparência fora da pedra, sem fundo retangular adicional. Nenhuma outra tela modificada.

## Conferência e evidências

[Comparação dos botões](buttons-comparison.png) e [composição completa](menu-comparison.png) aplicam as artes finais nas coordenadas do fundo original. São composição de fontes, não captura de navegador. A comparação foi inspecionada visualmente antes da ligação final. Palavras corretas, placas na mesma altura, formatos e materiais próximos da referência; rachaduras próprias. A geração pode conservar diferenças sutis de serifas/relevo: não é reprodução pixel a pixel de Instruções.

Os7arquivos protegidos foram conferidos por SHA: style.css, assets/chaos-crawl-menu.png, game.js, ranking.js, ranking-view.js, index.html e instructions.css. Assim, Jogar/Instruções, navegação, persistência e demais telas não foram editados nesta etapa. Assets454×84com alfa, cantos transparentes e hashes distintos conferidos. ranking-integracao.cjs passou menu/build/importação/exportação/100combinações; diff-check passou. [Recibo](validation.json). Manifesto de distribuição regenerado904arquivos/165.177.428bytes; originais gerados e prévias documentais não entram no pacote mínimo.

O navegador interno tentou abrir index e retornou Local browser access is unavailable for this chat. Sem navegador externo, controle do PC ou subagentes. Conferência de CSS ao vivo/hover nativo permanece pendente; não se declara aprovação visual do usuário nem publicação.

## Prompts e fontes

Prompts integrais do built-in image_gen: [Catálogo](menuCatalogPrompt.json) e [Ranking](menuRankingPrompt.json). Referência exclusiva: assets/chaos-crawl-menu.png, botão Instruções. Fontes brutas preservadas nesta pasta; originais da geração também conservados no diretório generated_images. Nenhuma geração viaAPI/CLI ou nova dependência instalada.

## Reversão e continuidade

Backup seletivo do estado local anterior em codex-backups/menu-instrucoes-padrao-20261210 no Git privado, base.json com hashes. O Catálogo antigo assets/catalog/menu-plaque.png continua preservado; runtime mudou para o asset novo. Para reverter, restaurar só os blocosCSS e documentação desta tarefa após conferir alterações posteriores; não substituir style.css/fundo original nem reverter ranking/carregamento. Reserva encerrada. Próximo: avaliação do usuário no menu local. Sem commit, push, sync ou alterações de outras frentes.

## Retoque posterior de Jogar — 10/12/2026

Após aprovar os botões secundários, o usuário autorizou relevo3D apenas nas letras de Jogar. [Entrega atual e preservação por pixels](../jogar-texto-3d-20261210/README.md). Catálogo/Ranking continuam intactos. A comparação histórica desta pasta mostra o Jogar anterior; a nova composição encontra-se na entrega de relevo. A promessa de Jogar intacto nesta tarefa anterior permanece comprovada para aquela etapa; a edição posterior tem autorização própria.

## Estado posterior — rótulos HTML, 10/12/2026

Por aprovação própria, os quatro rótulos do menu foram separados da arte. Esta pasta conserva a etapa histórica de letras incorporadas; não descreve o consumo atual. [Fonte vigente, chaves de tradução e provas](../menu-texto-html-20261210/README.md). Artes anteriores preservadas, sem mudar as outras telas.
