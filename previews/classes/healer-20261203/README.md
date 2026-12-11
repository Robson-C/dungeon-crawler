# Humano/Curandeiro — propostas paradas

Escopo aprovado em03/12/2026: atual real da seleção + A Peregrino (marfim/manto verde acinzentado/faixas), B Devoto (creme/faixa azul/bronze), C Socorrista de batalha (casaco bege/couro leve/bolsa de curativos). Humano Explorador aprovado, mãos vazias, pernas livres, ampliado e112px. Somente conceitos estáticos, sem sprite ativo, animações, mecânicas ou atributos novos.

`atual.png`: primeira célula160×144 do atlas `assets/characters/human-healer.webp`,1440×720, grade9×5. Recorte verificado em RGBA contra fonte. Três propostas geradas separadamente por image_gen integrado, copiadas idênticas às fontes; prompts integrais, referências e caminhos originais em prompts.json/generated-results.json. Sem CLI/API externa ou subagentes.

`comparacao-curandeiro.png`: prancha1600×830, quatro figuras a380px e112px. `montar-comparacao.cjs` apenas recorta/compõe imagens existentes, sem desenhar/deformar anatomia. Executar `node previews/classes/healer-20261203/montar-comparacao.cjs` na raiz. validacao.json registra transparência/limites e verificacao.json registra recorte, fontes e hashes de14arquivos ativos preservados.

Prancha inspecionada: rosto descoberto, mãos vazias, joelhos/botas visíveis, três trajes distintos. Na B, o detalhe bronze frontal parece cruzado, mas corresponde ao fecho horizontal/vertical da veste; prompt não pediu emblema religioso. Sem navegador ou teste de combate/animação por ser conceito parado. Não é screenshot. Aguarda escolha e escopo próprio antes de sprite completo.

Backup de registros/hashes em `git rev-parse --git-path codex-backups/previa-curandeiro-20261203`. Reversão seletiva do diretório novo e trechos dos registros, conferindo alterações posteriores. Entregas anteriores preservadas, sem integração, commit ou push.
