# Humano/Ferreiro — propostas reconhecíveis do ofício

Direção revisada confirmada em03/12/2026: A Tradicional (avental marrom,camisa clara,mangas dobradas,luvas grossas), B Da fornalha (avental chamuscado,camisa vermelho-óxido,proteção couro antebraços), C Mestre ferreiro (avental reforçado/rebites,camisa cinza,ferramentas presas ao cinto). Artífice rúnico rejeitado pelo usuário; objetivo é reconhecer o Ferreiro de imediato. Humano aprovado, mãos vazias/pernas livres. Somente prévias, sem sprite ativo/animações/regras novas.

`atual.png`: primeira célula160×144 do atlas1440×720 `assets/characters/human-blacksmith.webp`, grade9×5. Três propostas geradas separadamente por image_gen integrado, PNGs copiados byte a byte, prompts/referências/fontes/estados em prompts.json/generated-results.json. Sem CLI/API externa ou subagentes.

`comparacao-ferreiro.png`:1600×830, atual e propostas a380px e112px. `montar-comparacao.cjs` apenas recorta/compõe imagens existentes, sem desenhar/deformar anatomia. Executar `node previews/classes/blacksmith-20261203/montar-comparacao.cjs` na raiz. validacao.json registra alpha/limites e verificacao.json comprova recorte/cópias/preservação dos19arquivos ativos.

Inspeção visual: aventais,fuligem,mangas dobradas e botas identificam trabalho na forja. A tem luvas e camisa clara; B camisa óxido e couro chamuscado; C ferramentas presas ao cinto. B também recebeu duas ferramentas discretas no cinto; mãos seguem vazias. Não é screenshot/teste de animação,sem navegador ou gameplay por conceito parado. Aguardar escolha antes de sprite completo.

Backup de registros/hashes no Git privado em `git rev-parse --git-path codex-backups/previa-ferreiro-20261203`. Reverter somente diretório novo/trechos dos registros após conferir mudanças posteriores. Demais artes preservadas,sem integração/commit/push.
