# Curandeiro — segunda rodada

Direção confirmada em03/12/2026 após rejeição da primeira rodada: A Hierofante (vinho/estola branco-osso/gola estruturada), B Xamã das cinzas (verde-petróleo/penas curtas assimétricas/amuletos madeira), C Asceta (açafrão/marfim/faixas nos braços). Rosto Humano aprovado, mãos vazias/pernas livres, comparação com atual ampliada e112px. Apenas conceitos estáticos, preservando jogo e rodada anterior.

`atual.png` conserva o recorte160×144 da primeira célula do atlas1440×720 `assets/characters/human-healer.webp`. Três propostas geradas separadamente por image_gen integrado; prompts completos/referências/fontes/estados em prompts.json e generated-results.json. PNGs copiados byte a byte, sem CLI/API externa ou subagentes.

`comparacao-curandeiro.png`:1600×830, quatro figuras a380px e112px. `montar-comparacao.cjs` apenas recorta/compõe arte existente, não desenha/deforma anatomia. Executar `node previews/classes/healer-striking-20261203/montar-comparacao.cjs` na raiz para reproduzir. validacao.json registra alpha/limites; verificacao.json registra recorte/cópias e hashes de25arquivos protegidos (14ativos e11da rodada anterior).

Prancha inspecionada: estola larga e gola de A, penas/amuletos de B e tecidos diagonais de C formam silhuetas distintas, com rosto descoberto/mãos vazias/botas visíveis. Não é screenshot nem validação de animação. Sem navegador/teste de gameplay por ser conceito parado. Nenhum asset ativo alterado; aguardar escolha antes de sprite completo.

Backup seletivo em `git rev-parse --git-path codex-backups/previa-curandeiro-rodada2-20261203`. Reversão apenas do diretório novo e trechos correspondentes dos registros após conferir trabalho posterior. Propostas anteriores mantidas, sem integração/commit/push.
