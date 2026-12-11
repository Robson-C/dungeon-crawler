# Goblin Aventureiro — três propostas paradas

Etapa autorizada em 04/12/2026. Somente aparência racial com o mesmo traje Aventureiro aprovado: A Ágil, B Robusto, C Matreiro. Escolha pendente do usuário; nenhuma animação, outra classe ou aplicação ao jogo nesta etapa.

`comparacao-goblin.png` mostra as três figuras ampliadas e reduzidas a 112 px. Arquivos individuais: `goblin-a-agil.png`, `goblin-b-robusto.png`, `goblin-c-matreiro.png`. `goblin-atual.png` é o recorte exato da primeira célula do atlas atual; `traje-aventureiro-aprovado.png` é uma cópia da proposta humana Explorador aprovada, usada apenas como referência de traje/estilo. Não confundir referências com novas propostas.

Geradas pela ferramenta image_gen integrada, uma chamada por proposta, sem provedor alternativo. Prompts completos/referências/originais em `prompts.json`; recibos em `generated-a.json`, `generated-b.json`, `generated-c.json`. Originais preservados fora da worktree, cópias idênticas por SHA256 com transparência real.

`node previews/races/goblin-20261204/make-preview.cjs` recompõe a prancha e verifica fontes/cópias/alpha, produzindo `validacao.json`. Compositor só recorta, escala uniformemente e posiciona as figuras; não gera anatomia. Prancha e três originais conferidos visualmente; legibilidade e preferência estética aguardam avaliação do usuário. Não há teste de animação/gameplay/navegador nesta etapa estática.

Backup seletivo dos dois registros e manifesto anterior: `git rev-parse --git-path codex-backups/previa-goblin-20261204`. Verificação final em `verificacao.json`. Reversão seletiva do diretório novo e trechos próprios dos registros, após conferir dependências posteriores; preservar demais arquivos. Jogo ativo e outras worktrees intactos; sem integração, commit ou push.
