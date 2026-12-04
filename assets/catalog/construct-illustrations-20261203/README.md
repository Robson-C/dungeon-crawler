# Constructos — ilustrações do catálogo

Em 03/12/2026 o usuário confirmou os cinco nomes e aplicação direta: Golem de Argila, Colosso Rochoso, Colosso de Magma, Sentinela de Ferro e Gárgula Vigilante. O Golem de Argila mantém sua arte e o ícone da família aprovados anteriormente. Esta pasta guarda quatro fontes integrais novas e sua procedência; não são prévias aguardando aplicação.

Ferramenta: `image_gen` integrada, skill imagegen. Quatro chamadas, uma por figura. Referência de acabamento: Golem de Argila aprovado. Referências de identidade: respectivas folhas de animação existentes, usadas para reconstruir figuras nativas detalhadas, sem ampliar sprites. Sem CLI/API externo ou pintura por código; originais gerados preservados, fontes copiadas sem retoque.

| Fonte | Nome | Identidade |
| --- | --- | --- |
| golem-rock.png | Colosso Rochoso | Pedras facetadas, punhos pesados e olhos turquesa |
| golem-magma.png | Colosso de Magma | Crosta escura e magma nas fissuras |
| golem-iron.png | Sentinela de Ferro | Placas rebitadas e núcleo turquesa |
| gargoyle.png | Gárgula Vigilante | Pedra esculpida, duas asas, cauda e pose terrestre |

`prompts.json` registra prompts completos, referências, caminhos originais e autorização. `images.json` registra resolução, hash, transparência, margens e limites visíveis. Figuras inteiras e sem tocar bordas; asas/cauda/punhos/pés conferidos nas fontes e composições. Métricas não comprovam anatomia ou qualidade artística; não houve aprovação visual separada das imagens novas.

Produção: cópias integrais em `assets/catalog/portrait-sources`; SHA256/crop/parâmetros/referência no manifesto `portrait-illustrations.json` e procedência em `pool-enemies-sources.json`. Reprodução seletiva: `node tools/prepare-pool-catalog.cjs --only=golem-rock,golem-magma,golem-iron,gargoyle`. Preparação reduz sem ampliar e usa a mesma caixa contain do catálogo.

Incluídos nomes e cinco páginas dos Constructos. IDs/caminhos técnicos, sprites, animações, atributos, combate e pool preservados. Composições inspecionadas em Canvas/DOM local, sem alegar captura ou teste de navegador nativo. Integração na Principal e publicação não fazem parte desta entrega.
