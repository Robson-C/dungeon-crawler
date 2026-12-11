# Classe de veneno — direção sombria

Três prévias estáticas aprovadas em 02/12/2026, depois de o usuário rejeitar a leitura de laboratório/boticário das propostas anteriores. Somente traje do Humano aprovado: A Emboscador (couro escuro/verde apagado), B Encoberto (capuz/manto curto/faixas), C Venenista (casaco assimétrico preto/vinho). Nome ativo Alquimista preservado; Envenenador e Corruptor continuam sugestões, não decisões de renomeação.

`comparacao-veneno.png` apresenta o sprite real atual e as três propostas, a380px e112px de altura. `atual.png` conserva a primeira célula160×144 do atlas1440×720 original. As propostas têm mãos vazias, rosto visível e pernas livres. O capuz da B faz parte do traje da proposta, sem esconder o rosto humano.

Imagens geradas separadamente por `image_gen.imagegen` integrado. `prompts.json` contém os prompts integrais, referências de identidade/atual, fontes e estado de cada opção; `generated-results.json` conserva os caminhos originais. Cópias PNG preservadas byte a byte, sem CLI/API externa. `montar-comparacao.cjs` faz somente recorte/composição de imagens existentes, sem desenhar ou deformar anatomia. Executar `node previews/classes/poison-dark-20261202/montar-comparacao.cjs` na raiz para reproduzir a prancha.

Conferência: inspeção visual ampliada/a112px, alpha real, recorte atual exato em RGBA, cópias idênticas às gerações e hashes de21arquivos protegidos (ativos e prévias anteriores). `validacao.json` e `verificacao.json` registram as evidências. Não é captura de navegador nem teste de animação/combate; nenhuma implementação ativa alterada.

Backup dos registros/hashes no Git privado: `git rev-parse --git-path codex-backups/previa-veneno-sombrio-20261202`. Reversão seletiva somente do diretório novo e trechos pertinentes dos registros, conferindo trabalho posterior. Todas as propostas anteriores mantidas. Não integrado/publicado, sem commit/push ou subagentes. Aguardar escolha de traje e escopo próprio antes de animações, substituição ativa ou mudança de nome.
