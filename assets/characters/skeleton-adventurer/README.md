# Esqueleto / Aventureiro — B Esguio

P-ESQUELETO-DEZ-20261205. Usuário escolheu B Esguio e autorizou as dez classes completas diretamente, sem aprovações intermediárias de prévia. Personalidade desta classe: crânio esguio curioso, fissura discreta e postura de explorador. São detalhes visuais, sem novos itens ou efeitos. Anatomia só de ossos animados pela vontade, sem carne ou músculos; roupa sobre esqueleto fino.

## Fontes e preparação

approved-race.png preserva exatamente previews/races/skeleton-20261205/b-esguio.png. identity.png/identity.json fixam a referência de classe inspecionada; mestras originais e eventuais repetições conservadas como proveniência. As respostas originais atrasadas não substituem a identidade selecionada. Arte produzida com imagegen integrado, sem CLI/API. prompts.json registra prompts completos, papéis das referências, fontes originais, cópias e SHA256; arquivos sources/*-plan.json guardam a especificação anterior ao pedido.

Sete fontes ativas: cinco vistas (Leste/Sul/Norte/Sudeste/Nordeste) com nove corpos inteiros cada e dois meios laterais com quatro corpos cada. Eventual source-selection.json escolhe explicitamente as repetições usadas; accepted=false identifica fontes não usadas. Não confundir repetição preservada com backup integral de código.

- node tools/prepare-skeleton-classes.cjs prepare adventurer
- node tools/prepare-skeleton-classes.cjs check adventurer
- node tools/prepare-skeleton-classes.cjs integrate adventurer
- node validation/skeleton-dez.cjs adventurer

Preparadores próprios conservam ossos/acessórios desconectados significativos e localizam os espaços entre linhas para evitar corte de crânios. Somente recorte, limpeza de ilhas mínimas de alpha, escala uniforme e registro de desenhos completos; não articulam/desenham membros. Atlas skeleton-adventurer.webp 2880 × 1440, lateral adventurer.webp 2560 × 288, célula 320 × 288, apoio 264, âncora 160, escala 21/236. registration.js contém 45 punhos e oito laterais medidos. Em mão traseira oculta, estimar continuidade anatômica do braço e desenhar arma atrás do corpo.

## Integração e evidências

Perfil skeleton-adventurer e dois scripts no HTML ligam seleção, mundo, inventário, HUD e Isca. Armas separadas pelo characterView/equippedWeapon compartilhado, espelhamento único e mesmas 25 armas do jogo. Não alterar regras, bônus ou habilidades; Estudioso mantém seis slots.

Teste conjunto das dez aprovado: 26.240 desenhos, 90 origens externas/6.480 poses preservadas. Por classe, 2.624 desenhos com oito direções/repouso/corrida/golpe/golpe em movimento/sem arma, punhos e restauração do Canvas, recursos/IDs/slots e consumidores. Prévia offline com seletor e pausa, oito-direcoes.png, animacoes.webp de 16 quadros e validation.json em previews/races/skeleton-adventurer. Visão conjunta em previews/races/skeleton-dez-20261205.

Pranchas/ciclos/retratos conferidos em Canvas/DOM; navegador interno retornou Local browser access is unavailable for this chat. Sem playtest nativo ou comprovação de naturalidade perfeita em partida longa. Detalhes, tentativas, regressões realmente executadas e limitações em docs/arte/ESQUELETO_DEZ_20261205.md e REVISAO_OPERACIONAL.md. Trabalho somente na Principal, sem importar/editar Frente2 ou commit/push. Reversão seletiva dos novos módulos/registros após conferir dependências posteriores, preservando outras mudanças.
