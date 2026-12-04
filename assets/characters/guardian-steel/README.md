# Humano / Guardião — B, Aço pesado

Atualização de 02/12/2026: a corrida lateral original herdou o defeito de alternância do Explorador e foi substituída em escopo próprio por oito quadros completos em `assets/characters/lateral-run-eight/guardian.webp`. Repouso/golpes e demais vistas continuam no atlas abaixo, preservado por hash. A referência de preservação do Explorador neste teste passa a cobrir as 64 poses fora da corrida lateral, pois esta também foi corrigida por autorização própria; as 128 poses protegidas dos dois personagens são conferidas pelo teste específico `corrida-lateral-oito.cjs`. Ver README do novo diretório. Os resultados anteriores não comprovavam qualidade anatômica da corrida.

Escopo aprovado em 02/12/2026: somente Humano/Guardião, traje B de aço pesado com rosto do Explorador, repouso/corrida/golpe em oito direções, seleção, inventário, retratos e 25 armas preservadas. Não inclui outras raças/classes, atributos ou mecânicas novas. A armadura não fornece atributos por aparência.

## Fontes e preparação

Cinco fontes transparentes foram criadas com a ferramenta integrada `image_gen.imagegen`, referenciando o traje aprovado `previews/classes/guardian-20261202/guardiao-proposta-b.png` e as poses do Explorador. Cada fonte 3×3 contém nove desenhos completos: repouso, quatro passos alternados, preparação/contato/finalização do golpe e recuperação. As vistas E/S/N/SE/NE completam oito direções por espelhamento. Cabeça descoberta, sem escudo, sem arma pintada e sem articulações recortadas.

`prompts.json` conserva os prompts completos, arquivos originais de geração e referências. Fontes e referências de pose foram copiadas para `sources/`; nenhum recurso consumido pelo jogo depende da pasta externa de geração. A ferramenta built-in foi usada; não houve CLI/API externa ou dependência nova.

`node tools/prepare-guardian-steel-atlas.cjs` prepara o atlas lossless 2880×1440, células 320×288, nove poses por vista. O algoritmo registra cabeça/base e mantém escala comum por vista, preservando a alternância dos pés; não anima articulações, não repinta o personagem e remove somente fragmentos desconectados. `placements.json` e `registration-*.png` conservam os recortes e a conferência offline de empunhaduras. O fator 21/236 no jogo mantém a altura anterior no mundo, com fonte de arte em dobro de resolução.

## Integração visual

`guardian()` em `gameplay-art.js` usa o atlas novo com pontos de mão próprios para as 45 poses. As 25 armas continuam separadas, com escala e metadados anteriores. O espelhamento mantém a ordem cronológica do golpe nos dois lados. As regras anteriores de deslocamento, ataque em movimento, dano, alcance, cadência, seleção de direção e equipamento não foram alteradas.

A seleção e o inventário usam a primeira célula por CSS; o retrato recebe recorte próprio e fonte intermediária em dobro de resolução, como no Explorador. Artes antigas do Guardião preservadas sem sobrescrita. Nenhuma cópia das outras worktrees foi editada e não houve integração ou publicação.

## Evidências e limites

`node validation/humano-guardiao-aco.cjs` confere 1.800 poses (25 armas × oito direções × nove estados), 600 golpes em movimento, 72 pontos de mão sobre região sólida, equipar/desequipar pelo arraste e retrato. Compara 3.384 poses das outras 47 aparências com o renderer do commit base `6ecff3d`, e 72 poses do Explorador com hashes coletados antes desta alteração (`explorer-preservation.json`), além do hash do seu atlas.

A prévia offline `previews/classes/guardian-steel/index.html` permite pausar e escolher entre 25 armas. O teste produz `animacoes.webp` (36 quadros, 100ms, repetição), `oito-direcoes.png`, `retrato.png` e `validation.json` nesse diretório. São desenhos do renderer real em Canvas, com DOM/eventos simulados nos testes; não são capturas nem validação interativa do navegador. A prancha e o retrato foram inspecionados visualmente.

O navegador interno retornou `Local browser access is unavailable for this chat`; conferência nativa pendente. Não houve navegador externo, controle do PC, agente de execução, contorno por servidor ou subagentes.

Backup seletivo: `git rev-parse --git-path codex-backups/humano-guardiao-aco-20261202`. Evidências: `git rev-parse --git-path codex-evidence/humano-guardiao-aco-20261202`. Reversão seletiva pelos arquivos anteriores e novos recursos somente após conferir trabalho posterior, preservando o Explorador aprovado. Não restaurar a base Git inteira sobre os trabalhos locais.
