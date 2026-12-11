# Humano / Guardião — prévias de traje

Proposta confirmada em 02/12/2026: comparar o Guardião real da seleção com três propostas paradas de traje usando o rosto aprovado do Humano Explorador. A: couro reforçado, malha e ombreiras. B: armadura pesada de aço. C: placas escuras com bronze discreto. Propostas sem elmo, escudo ou arma, com rosto visível. Nenhuma escolha ou implementação de animações foi antecipada.

`guardiao-atual.png` é a exportação direta da primeira célula 160×144 do atlas `assets/human-guardian-cartoon.webp` (800×720, 5×5), na posição CSS 0% 0%. A arma já está pintada no sprite antigo; foi preservada sem retocar para mostrar exatamente como aparece na seleção. Propostas mantêm as mãos vazias para avaliar o traje.

As três propostas foram geradas separadamente com `image_gen.imagegen` integrado, com alpha verdadeiro e referência do Explorador escolhido. Os prompts completos, referências e caminhos das fontes originais estão em `prompts.json`. Cópias dos PNGs preservadas neste diretório. Não houve CLI/API externa, instalação ou subagentes.

`comparacao-guardiao.png` mostra as quatro opções ampliadas à mesma altura e a 112 px. A fonte atual é de resolução menor, ampliada sem interpolação; propostas usam redução com interpolação. `montar-comparacao.cjs` só recorta/compoõe os arquivos existentes; não desenha nem modifica os personagens. `validacao.json` registra dimensões, alpha e limites de cada figura.

Validação: recorte atual comparado byte a byte com a primeira célula, transparência efetiva dos quatro PNGs, inspeção visual da prancha, hashes dos arquivos ativos preservados e `git diff --check`. Não há alteração de jogo, necessidade de navegador ou teste de combate nesta etapa de conceito estático.

Backup dos registros e hashes anteriores em `git rev-parse --git-path codex-backups/previa-guardiao-20261202`. Reversão: retirar seletivamente apenas este novo diretório e restaurar registros pertinentes depois de conferir trabalho posterior. Sem integração, commit ou push. Aguardando escolha do traje para propor/confirmar o sprite completo.
