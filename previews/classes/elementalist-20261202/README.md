# Humano / Elementalista — três prévias de traje

Escopo confirmado em 02/12/2026: mostrar o atual real da seleção e três propostas paradas com rosto do Humano Explorador aprovado. A: túnica curta azul/manto/cobre discreto; B: casaco dividido/gola alta/faixas; C: vestes em camadas/ombreiras de tecido/prata. Mãos vazias, rosto visível, pernas livres. Sem animações, substituição de sprite no jogo ou alteração de atributos/mecânicas.

`elementalista-atual.png`: exportação direta da primeira célula 160×144 do atlas `assets/characters/human-elementalist.webp`, 1440×720, grade 9×5. É a célula exibida na seleção com posição 0% 0%.

Três propostas PNG geradas separadamente por `image_gen.imagegen` integrado. `prompts.json` contém os prompts completos, referências e caminhos originais de geração; cópias preservadas aqui. Sem CLI/API externa, instalação ou subagentes.

`comparacao-elementalista.png` compara as quatro opções à mesma altura ampliada e a112px; a menor resolução real da fonte atual é preservada, sem repintura. `montar-comparacao.cjs` somente recorta/compõe as imagens existentes. `validacao.json` conserva dimensões, limites e transparência. `verificacao.json` comprova recorte exato e hashes de oito arquivos ativos inalterados.

Conferência: inspeção visual da prancha, alpha efetivo, recorte exato em RGBA, fontes copiadas e sintaxe/composição/diff-check. Não é captura de navegador nem validação de animações. Não houve necessidade de navegador/teste de combate nesta etapa só de conceito parado.

Backup de registros/hashes: `git rev-parse --git-path codex-backups/previa-elementalista-20261202`. Reversão seletiva: retirar somente este diretório e restaurar registros pertinentes depois de conferir trabalho posterior. Aventureiro, Guardião e correção lateral anteriores permanecem preservados. Sem integração, commit ou push. Aguardando escolha antes de propor/confirmar o sprite completo.
