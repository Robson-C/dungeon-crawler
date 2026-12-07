# Dez novas armas — catálogo com 75 itens

> **Revisão ativa na Frente2,05/12/2026:** seis armas deste lote e a espada inicial foram substituídas por artes aprovadas, registradas em item-art-standard.json. [Aplicação e testes](../arte-itens/aplicacao-20261205/README.md). Os dez modelos/origens/fontes anteriores continuam documentados abaixo como histórico; o preparador legado delega as seis revisadas ao padrão e seus detalhes saem da mestra1024×640, não do sprite256. Peixe/cenoura/pá/frigideira permanecem iguais. Sem integração/publicação nesta etapa.


Prévia aprovada pelo usuário e escopo de aplicação confirmado em 30/11/2026. A entrega acrescenta dez armas às quinze existentes: **25 armas e 50 equipamentos**, total de **75 itens**. Os outros 25 itens até a meta de 100 e o conjunto de mergulhador ficam fora desta etapa.

| ID | Nome |
| --- | --- |
| peixe-parrudo | Peixe parrudo |
| cenoura-gigante | Cenoura gigante |
| pa-de-coveiro | Pá de coveiro |
| frigideira-de-ferro | Frigideira de ferro |
| ancora-partida | Âncora partida |
| espada-montante | Espada montante |
| machado-de-batalha | Machado de batalha |
| martelo-de-guerra | Martelo de guerra |
| alabarda | Alabarda |
| florete | Florete |

As aparências não impõem habilidades, elementos ou bônus fixos. Todas seguem as mesmas regras de nível, dano, raridade, extras e chance de habilidade de qualquer outra arma. A categoria arma continua com 1/6 de chance no sorteio de categoria; dentro dela, cada aparência tem 1/25. As outras cinco categorias continuam com dez modelos cada. O item inicial não muda.

## Arte e registro na mão

Cada arma foi gerada individualmente pelo **image_gen integrado**, com alpha transparente, usando a prancha aprovada e o machado existente como referências. Os originais estão em `originais/<id>.png`. `weapon-art-production.json`, na raiz, guarda o prompt completo por arma, referências de origem, SHA256 e medidas de preparação. Não foi usado Fal, CLI/API alternativa ou chave de API.

`tools/prepare-new-weapons.cjs` prepara o alpha/recorte, redimensiona proporcionalmente para caber em 248×144 e centraliza no canvas transparente 256×160. Não redesenha as ilustrações. Gera `assets/items/<id>.png` e o detalhe do catálogo em `assets/catalog/detail-<id>.webp`. O mesmo arquivo de arma serve para inventário, chão e personagem. `tools/prepare-catalog-items.cjs` prepara os cartões e copia os detalhes para `assets/catalog/items/`.

Os novos desenhos usam `weaponGrip: [x,y]` em `items.js`: o ponto medido da cauda, haste ou cabo vai para a mão do personagem em `gameplayArt.equippedWeapon`. O renderer conserva o registro padrão (40,80) das quinze armas anteriores. Todos usam a escala anterior 9,8/256 e o mesmo conjunto de animações, incluindo Ataque Circular; alcance e cálculo de acerto permanecem anteriores. Não há aumento de alcance para montante ou alabarda.

## Validação e apresentação

Executar `node validation/novas-armas.cjs`, além das regressões documentadas em `validation/README.md`. O teste usa o renderer real e eventos do inventário no DOM simulado. As pranchas `armas-no-jogo.png` e `golpes-oito-direcoes.png` ficam em `git rev-parse --git-path codex-evidence/dez-armas-20261130`. Elas não substituem uma execução nativa do navegador. O navegador interno retornou **Local browser access is unavailable for this chat** nesta etapa; não foi usada alternativa externa nem controle do PC.
