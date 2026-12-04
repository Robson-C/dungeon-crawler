# Naturais — ilustrações do catálogo

Aplicação direta confirmada em 03/12/2026: Cogumelo Errante, Planta Devoradora e Druida. O usuário substituiu as sugestões Bocarra Silvestre/Tronco Ancestral pelos dois últimos nomes. O Cogumelo conserva o retrato e o ícone da família aprovados anteriormente; esta pasta guarda somente as duas novas fontes e sua procedência.

Ferramenta: `image_gen` integrada, skill imagegen. Duas chamadas, uma por figura, sem CLI/API externa ou pintura por código. Referência de acabamento: Cogumelo aprovado. Identidade: folhas de animação existentes de Planta carnívora e Ent; novos nomes não alteram suas formas ou habilidades. Druida continua criatura de árvore.

- `carnivorous-plant.png`: Planta Devoradora, cabeça dentada, folhas e pés de raízes.
- `ent.png`: Druida, tronco humanoide, mãos de galhos, barba de raízes e copa frondosa.
- `prompts.json`: prompts completos, referências, caminhos dos originais preservados e autorização direta.
- `images.json`: resoluções nativas, SHA256, transparência, limites e margens. Fontes integrais copiadas sem retoque, figuras/folhas/raízes inteiras e sem tocar borda. Verificações técnicas não comprovam qualidade artística ou anatomia; nenhuma aprovação visual separada foi alegada.

Produção: cópias integrais em `assets/catalog/portrait-sources`, crop/hash/parâmetros/referência no manifesto `portrait-illustrations.json`, procedência em `pool-enemies-sources.json`. Reproduzir somente estes retratos: `node tools/prepare-pool-catalog.cjs --only=carnivorous-plant,ent`. Sem ampliação; mesma caixa contain do restante do livro.

Nomes e três páginas dos Naturais aplicados; seis famílias/24 tipos ficam acessíveis no catálogo. IDs/caminhos técnicos, sprites, animações, atributos, combate e pool preservados. Conferência das composições em Canvas/DOM local, sem alegar captura ou teste nativo de navegador. Integração na Principal e publicação não fazem parte desta entrega.
