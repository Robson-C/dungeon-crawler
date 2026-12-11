# Humano/Berserker — propostas paradas

Escopo aprovado em02/12/2026: sprite atual real da seleção + A Selvagem (couro gasto/peles curtas/faixas), B Gladiador (um ombro protegido/couro/tecido vermelho escuro), C Saqueador (colete reforçado/antebraços protegidos/tecido rasgado). Rosto do Humano Explorador aprovado, mãos vazias, pernas livres. Somente conceitos estáticos, sem substituição ativa ou animações.

`atual.png` é a primeira célula160×144 do atlas `assets/characters/human-berserker.webp`,1440×720 (grade9×5). Recorte comparado em RGBA com a fonte para preservar a aparência exata da seleção.

Três PNGs gerados por chamadas separadas de `image_gen.imagegen` integrado. `prompts.json` preserva prompts completos/referências/fontes/estados; `generated-results.json` conserva os caminhos originais. Cópias locais idênticas aos arquivos gerados, sem CLI/API externa ou subagentes.

`comparacao-berserker.png` mostra quatro amostras a380px e112px de altura. `montar-comparacao.cjs` apenas recorta/compõe imagens existentes; não desenha nem deforma anatomia. Executar `node previews/classes/berserker-20261202/montar-comparacao.cjs` na raiz. `validacao.json` registra alpha/limites; `verificacao.json` registra recorte, cópias e preservação dos12arquivos ativos anteriores.

Prancha inspecionada: três silhuetas de traje, rosto descoberto, mãos sem armas, joelhos/botas visíveis. Não é screenshot nem teste de animação/combate. Nenhum navegador necessário para conceito estático. Não integrado na Principal, sem commit/push. Aguardar escolha e escopo próprio antes de implementar sprite completo.

Backup de registros/hashes em `git rev-parse --git-path codex-backups/previa-berserker-20261202`. Reversão seletiva do diretório novo e trechos pertinentes dos registros depois de conferir trabalho posterior; manter personagens e propostas anteriores.
