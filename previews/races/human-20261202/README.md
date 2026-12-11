# Humano — três propostas paradas, 02/12/2026

Escopo pedido pelo usuário: somente Humano, uma raça por vez. Comparar uma amostra atual com três propostas; produzir o sprite completo somente após a escolha visual. Nenhuma aparência foi aplicada ao jogo.

- `humano-atual.png`: primeira célula 160×144 do atlas real `assets/human-adventurer-cartoon.webp`, usada pela seleção Humano/Aventureiro com posição CSS 0% 0% e grade 9×5. Exportação direta, sem repintura.
- `humano-proposta-a.png`: Explorador, próximo da identidade atual.
- `humano-proposta-b.png`: Veterano, rosto robusto e barba.
- `humano-proposta-c.png`: Errante, traços alongados e cabelo preso.
- `comparacao-humano.png`: prancha com as quatro opções ampliadas à mesma altura e uma segunda linha de 112 px. O atual foi ampliado sem interpolação; propostas reduzidas com interpolação. Diferença de resolução das fontes é real.
- `prompts.json`: prompts completos, ferramenta integrada `image_gen.imagegen`, referências e caminhos originais. Fontes geradas preservadas; cópias neste diretório.
- `montar-comparacao.cjs`: composição de apresentação com os arquivos existentes; não sintetiza arte nem altera anatomia.
- `validacao.json`: dimensões, transparência efetiva e recortes das quatro amostras.

Validação executada: extração atual idêntica aos pixels da primeira célula do atlas, arquivos PNG com alpha real, inspeção visual da prancha, geração da composição e `git diff --check`. Não é captura do navegador nem teste de animações. Sem mudanças em seleção, atributos, demais raças ou assets ativos; sem commit/push/integração. Próximo passo: usuário escolher uma opção antes de definir o sprite completo. Reversão: retirar somente este novo diretório, se desejado, preservando trabalho posterior. Backup dos registros em `git rev-parse --git-path codex-backups/previa-humano-20261202`.
