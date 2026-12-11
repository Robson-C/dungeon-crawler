# Humano / Alquimista — três prévias de traje

Escopo aprovado em 02/12/2026: atual real da seleção e três propostas estáticas, com rosto do Humano Explorador aprovado. A Boticário: avental de couro, mangas dobradas e frascos; B Destilador: casaco verde curto, luvas e bolsas; C Pesquisador: sobretudo bege dividido, vinho e óculos na testa. Mãos vazias, rosto visível e pernas livres. Sem substituir sprites ativos, animar, alterar mecânicas ou atributos.

`alquimista-atual.png` é a primeira célula 160×144 do atlas `assets/characters/human-alchemist.webp`, 1440×720 (9×5), usada na seleção. Conferida igualdade exata em RGBA com o recorte da fonte.

As três propostas foram geradas por chamadas separadas de `image_gen.imagegen` integrado, com transparência real. `prompts.json` registra os prompts completos, referências de identidade/atual e caminhos originais; `generated-results.json` registra os resultados. PNGs copiados byte a byte para este diretório, preservando os originais. Sem CLI/API externa ou subagentes.

`comparacao-alquimista.png` apresenta as quatro amostras na mesma altura ampliada (380px) e a112px. `montar-comparacao.cjs` apenas recorta/compõe imagens existentes, sem desenhar ou deformar anatomia. Executar `node previews/classes/alchemist-20261202/montar-comparacao.cjs` a partir da raiz para reproduzir. `validacao.json` registra transparência/limites e `verificacao.json` registra recorte, hashes e preservação de dez arquivos ativos.

Prancha inspecionada: identidade humana e três trajes distintos, mãos vazias, botas livres e detalhes legíveis. Conceito parado, sem navegador nem teste de animação/combate nesta etapa. Trabalho local da Frente3, não integrado na Principal, sem commit ou push. Aguardar escolha antes de propor/confirmar sprite completo.

Backup dos registros e hashes anteriores em `git rev-parse --git-path codex-backups/previa-alquimista-20261202`. Reversão seletiva: retirar apenas este diretório novo e restaurar os trechos pertinentes dos registros depois de conferir alterações posteriores. Preservar os personagens já concluídos.
