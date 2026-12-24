# Correção da corrida lateral — Aventureiro e Guardião

## Humano/Aventureiro · 21/12/2026

A [09 aprovada](../../../docs/arte/revisao-sprites/aventureiro-lateral-09/README.md) é a lateral ativa nos dois sentidos. Os dois atlas vêm da prévia, com mãos e apoios em marcos.json. Na raiz, node tools/pack-explorer-lateral.cjs verifica sem gravar. O Guardião permanece intacto.

## Histórico do Aventureiro humano em 12/12/2026

O piloto lateral-04 da Frente 2 calibra as cores da lateral do Humano/Aventureiro. [Antes e depois](../../../docs/arte/revisao-sprites/lateral-04/human-adventurer/comparar.html). As referências de 02/12 abaixo permanecem históricas para o Aventureiro. O Guardião conserva o desenho anterior.

Sobre as poses de lateral-03, o empacotador usa a paleta material-key.png (cabelo, couro, manga, capa na ordem de leitura) e as amostras de materials-adventurer.json para ajustar os tons das figuras antes de exportar. Os pesos suaves levam em conta posição e cor nas duas escalas. Nenhuma leitura de pixels adicional na partida. A opção do módulo build({original:true}) reproduz a versão anterior para a validação. A sombra pertence ao desenho do chão em gameplay-art.js, fora do atlas.

O empacotador atual é `node tools/pack-explorer-lateral.cjs`. Por padrão verifica o estado e com `--apply` recompõe o atlas, redução, registros e metadados, exigindo a conservação dos encaixes e ângulos. Não usar o preparador histórico para reconstruir o piloto. Em sources/run-v2, as poses ativas vêm de return-v3 (7 e 0), land (1), passing-v3 (2 e 6), rise-v3 (3), matched-v3 (4) e reach (5). contact-v3 foi descartada por variação de luz. As figuras completas recebem apenas recorte e escala proporcional. O ângulo de cada punho está em graus.

Escopo confirmado em 02/12/2026: corrigir somente a corrida lateral do Humano/Aventureiro e do Humano/Guardião, com oito quadros e apoio alternado, preservando roupas/rostos aprovados, armas, repousos, golpes e demais direções. O usuário relatou perna arrastada; a inspeção confirmou que o ciclo anterior repetia praticamente a mesma perna levantada. Os testes anteriores de integração/empunhadura não comprovavam qualidade anatômica.

## Arte e ciclo

Foram gerados oito desenhos completos individuais para o Aventureiro e oito para o Guardião, pela ferramenta integrada `image_gen.imagegen`. Cada pose do Guardião recebeu como referência a pose correspondente do Aventureiro e o traje B aprovado. Sem articulações recortadas, animação por transformação de partes ou arma pintada no corpo. Prompts completos, referências e arquivos originais em `explorer-prompts.json` e `guardian-prompts.json`; fontes copiadas para `sources/`. Uma extração adicional pela mesma ferramenta removeu o halo do quadro 4 do Aventureiro; a fonte anterior permanece preservada.

Ordem: contato da perna próxima, descida, passagem da distante, subida; contato da distante, descida, passagem da próxima, subida. `near` identifica a perna direita próxima na vista direita; `far`, a esquerda distante. Cabeça/tronco/mão ficam estáveis. O espelhamento integral atende a lateral esquerda, junto com a arma.

`node tools/prepare-lateral-run-eight.cjs` empacota cada personagem em um atlas lossless 2560×288, oito células 320×288. Faz somente recorte, escala uniforme da figura inteira e registro horizontal/base; não transforma membros nem repinta a imagem. Alturas 236/232/234/238 repetidas por meia passada mantêm uma oscilação pequena e pés na base 264. `placements.json` conserva as medidas e `*-registration.png` as pranchas. Os atlas de repouso/golpe/outras vistas do Explorador/Guardião não foram modificados.

`gameplay-art.js` usa estes atlas somente quando a vista é lateral, há movimento e não há pose de ataque. São 4,5 unidades de deslocamento por quadro e 36 por ciclo, a mesma distância total anterior. Velocidade do jogador, alcance/cadência, dano e controles permanecem anteriores. Mão registrada por pose e arma desenhada separadamente, com os 25 modelos existentes. Se o atlas lateral ainda carrega, o desenho anterior continua como fallback.

## Conferência e prévia

`registration.json` guarda pontos sobre as mãos/botas conferidos nas pranchas anotadas `*-foot-review.png`. A primeira leitura aproximada da grade deixou nove pontos fora das botas; foram refinados em regiões sólidas próximas e aceitos depois de inspeção visual, sem editar a arte para passar o teste. Valores anteriores/revisados e distâncias estão preservados. Não confundir pontos anotados ou hashes distintos com prova automática de uma animação natural.

`node validation/corrida-lateral-oito.cjs` cobre as 16 poses laterais, ambos os lados e 25 armas (800 desenhos), 32 mãos, 32 pontos nas botas, inversão do pé que lidera e levantamento/retorno de ambas as pernas. Preserva por comparação pixel a pixel 128 poses de repouso/golpe/corridas não laterais dos dois personagens, registradas antes desta edição em `preservation.json`. Confere os hashes dos sete arquivos protegidos, incluindo os dois atlas anteriores, `game.js`, `style.css`, catálogo, inventário e habilidades.

Prévia focada: `previews/lateral-run-eight/index.html`, com pausa, quadro anterior/próximo, velocidade, 25 armas e marcas opcionais das pernas; ampliado e 112 px, nos dois lados. `corrida-lateral.webp` contém 16 quadros (dois ciclos) a 100ms em repetição; inspeção desacelerada, não medida de velocidade do jogo. O teste gera também imagem estática e `validation.json`. As prévias antigas usam passo de amostragem lateral de 4,5 para mostrar os oito quadros, preservando o ritmo de inspeção das outras vistas.

São evidências do renderer real Canvas com eventos/DOM simulados. O navegador interno foi declarado indisponível nesta conversa; conferência interativa nativa continua pendente. Não houve navegador externo, controle do PC, servidor alternativo, agente de execução ou subagentes. Avaliação visual final do usuário continua necessária.

Backup: `git rev-parse --git-path codex-backups/corrida-lateral-oito-20261202`. Evidências/logs: `git rev-parse --git-path codex-evidence/corrida-lateral-oito-20261202`. Reverter seletivamente as referências laterais e novos arquivos pelo backup, preservando os trabalhos anteriores e posteriores. Sem integração, commit ou push. Elementalista ainda não iniciado.
