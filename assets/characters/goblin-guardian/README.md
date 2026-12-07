# Goblin / Guardião — Aço pesado

Etapa P-GOBLIN-GUARDIAO-20261204, Principal de casa, base76fee44. Autorizada pelo usuário após atribuir os sprites à Principal e escolher Guardião como próxima classe. Traje aprovado em approved.png, copiado de previews/races/goblin-classes-20261204/goblin-guardian.png. Mantém a identidade Esguio/Ostentador, armadura pesada prateada, capa vermelha e adornos aprovados.

## Produção e arquivos

Ferramenta imagegen integrada. prompts.json contém os sete pedidos completos, referências locais, caminhos originais e destinos. sources guarda cinco fontes3×3 para Leste/Sul/Norte/Sudeste/Nordeste, fonte lateral4×2 e correção2×2 da metade oposta do ciclo. As oito células laterais são recortes dessas fontes. Todas as poses são desenhos de corpo inteiro. O preparador só isola componentes, recorta, escala uniformemente e registra; nenhuma animação por articulação de pedaços foi criada.

Atlas principal goblin-guardian.webp,2880×1440,9colunas×5vistas, células320×288. Colunas de repouso, quatro passos, preparação/impacto/continuação e recuperação. guardian.webp contém oito quadros laterais,2560×288. Altura de referência236, apoio264, âncora160, escala21/236. Espelhamento conjunto de corpo/arma completa oito direções. registration.js contém centros medidos dos punhos direitos, ângulos e mãos laterais. renderer.js usa a API compartilhada de arma/vista.

Reproduzir o empacotamento a partir das fontes locais.

- node tools/prepare-goblin-explorer-atlas.cjs goblin-guardian goblin-guardian
- node tools/prepare-goblin-explorer-lateral.cjs goblin-guardian guardian

Os parâmetros opcionais reaproveitam os preparadores existentes; sem parâmetros eles continuam destinados ao Aventureiro. A composição de diagnóstico usa RGBA/ImageData para evitar a falha local de decodificação PNG do Canvas. Não altera desenho, física ou regras.

## Ligação e revisão

Módulo registrado em index.html e additionalCharacterProfiles/additionalArt de gameplay-art.js somente para goblin-guardian. Seleção e inventário usam o atlas; mundo e Isca usam o renderer comum; HUD usa fonte320×288 e crop fixo51,10,67 nas coordenadas lógicas160×144. Armas permanecem separadas, com os25itens existentes, e hitboxes/cadência/atributos permanecem nas regras atuais.

Prévia offline em previews/races/goblin-guardian/index.html, com seletor das25armas e pausa. validation/goblin-guardiao.cjs gera oito-direcoes.png, animacoes.webp e validation.json nesse diretório, verifica mãos/espelhamento/consumidores e compara99origens/7.128poses com fixture capturada antes da mudança. A fixture não deve ser regravada para ocultar regressões; futura troca deliberada de outra arte deve ser registrada como tal.

Resultados realmente executados e limitações ficam no fechamento da revisão operacional. Composições Canvas/DOM simulado não comprovam reprodução nativa ou naturalidade perfeita. A avaliação estética da animação continua com o usuário. Esta entrega se limita ao Guardião; outras oito classes Goblin mantêm suas referências aprovadas e implementação anterior. Reversão seletiva pelos registros Git/base e trechos do módulo, preservando trabalho posterior. Sem publicação nesta etapa.
