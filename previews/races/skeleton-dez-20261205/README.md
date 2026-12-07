# Esqueleto B Esguio — dez classes completas

Produção integral com imagegen integrado a partir da base B escolhida pelo usuário. Corpos de ossos animados pela vontade, com personalidade própria por classe. Ativas localmente na Principal; sem publicação ou importação da Frente2.

[Prévia conjunta](index.html) · [Visão geral](dez-classes.png) · [Caminhada](caminhada-lateral.png) · [Golpes](golpes-revisao.png). O HTML permite escolher as mesmas 25 armas do jogo e pausar.

| Classe | Detalhe | Prévia | Fontes e prompts |
| --- | --- | --- | --- |
| Aventureiro | crânio esguio curioso, fissura discreta e postura de explorador | [abrir](../skeleton-adventurer/index.html) | [prompts](../../../assets/characters/skeleton-adventurer/prompts.json) |
| Guardião | proteção metálica parcial no crânio e expressão firme | [abrir](../skeleton-guardian/index.html) | [prompts](../../../assets/characters/skeleton-guardian/prompts.json) |
| Elementalista | runa turquesa na testa e expressão concentrada | [abrir](../skeleton-elementalist/index.html) | [prompts](../../../assets/characters/skeleton-elementalist/prompts.json) |
| Alquimista | óculos de lentes âmbar/verde | [abrir](../skeleton-alchemist/index.html) | [prompts](../../../assets/characters/skeleton-alchemist/prompts.json) |
| Berserker | dois grampos na mandíbula e dente lascado | [abrir](../skeleton-berserker/index.html) | [prompts](../../../assets/characters/skeleton-berserker/prompts.json) |
| Curandeiro | broche de mãos entrelaçadas no colarinho | [abrir](../skeleton-healer/index.html) | [prompts](../../../assets/characters/skeleton-healer/prompts.json) |
| Ferreiro | óculos de proteção levantados e marcas de fuligem | [abrir](../skeleton-blacksmith/index.html) | [prompts](../../../assets/characters/skeleton-blacksmith/prompts.json) |
| Estudioso | monóculo preso por corrente | [abrir](../skeleton-scholar/index.html) | [prompts](../../../assets/characters/skeleton-scholar/prompts.json) |
| Monge | contas de madeira no antebraço esquerdo | [abrir](../skeleton-monk/index.html) | [prompts](../../../assets/characters/skeleton-monk/prompts.json) |
| Acumulador | colar curto de três amuletos diferentes | [abrir](../skeleton-accumulator/index.html) | [prompts](../../../assets/characters/skeleton-accumulator/prompts.json) |

node validation/skeleton-dez.cjs passou com 26.240 desenhos/25 armas e 90 origens externas preservadas. Passaram também 14 suítes de regressão e a integridade de fontes/atlas/scripts. Testes e detalhes por classe nos respectivos validation.json/README. Renderizar novamente as pranchas com node previews/races/skeleton-dez-20261205/make-overview.cjs.

Conferência por Canvas/DOM e pranchas; navegador interno indisponível, sem playtest nativo. Registros completos e regressões em docs/arte/ESQUELETO_DEZ_20261205.md e revisão operacional.
