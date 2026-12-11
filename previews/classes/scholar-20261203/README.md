# Humano — Estudioso: três prévias estáticas

Rodada aprovada e entregue em 03/12/2026. Apenas propostas visuais, sem aplicação ao jogo.

- **A — Erudito:** azul-escuro, estola marfim e livro preso ao cinto.
- **B — Escriba:** casaco verde, mangas claras, pergaminhos e estojo de penas.
- **C — Bibliotecário:** túnica ameixa, colete bege e bolsa com livros.

A coluna inicial é uma **referência provisória**, recorte exato de Humano/Aventureiro da Principal. `characterAppearance` usa esse traje para Estudioso; não existe sprite próprio anterior de Estudioso nesta frente. Caminho, hash e significado em baseline.json.

Prancha: [comparacao-estudioso.png](comparacao-estudioso.png), com figuras normalizadas a 380 px e 112 px de altura. PNGs individuais proposta-a/b/c.png preservam a saída original e o alpha. Gerados pelo image_gen integrado, não CLI/API externa; prompts completos, referências e caminhos originais em [prompts.json](prompts.json) e [generated-results.json](generated-results.json). Compositor apenas recorta e monta imagens, sem sintetizar ou deformar anatomia.

Validação: transparência real/figuras sólidas, três cópias byte a byte, recorte de referência RGBA exato, fonte da Principal inalterada, 20 arquivos ativos protegidos por SHA256, prancha 1600×830, sintaxe e git diff --check aprovados. Evidências em validacao.json e verificacao.json. Inspeção visual da prancha realizada; nenhuma animação, teste de combate ou navegador nesta etapa estática.

Backup anterior dos registros/hashes no Git privado em codex-backups/previa-estudioso-20261203. Reversão seletiva deste diretório novo e apenas dos trechos próprios dos registros, após conferir dependências posteriores. Nenhum código ativo, classe funcional, atributo ou asset do jogo modificado. Sem integração, commit ou push. Próximo passo: escolha do usuário; animação e aplicação dependem de escopo próprio confirmado.

