# Seletores ilustrados e cursor de luva

Etapa autorizada em 27/11/2026. O usuário pediu integrar as filas e as descrições à arte de Chaos Crawl, selecionar pelos nomes visíveis e usar um cursor de luva que agarra os itens. A correção do projeto/worktree foi recusada nesta etapa. Não alterar a estrutura Git para realizar esta entrega.

## Interface

creation-selector-plaque.png é um recorte do atlas inventory-carved-stone.png, em x 627, y 850, largura 627 e altura 176. O CSS usa a placa com nove regiões para preservar os cantos e a textura nas duas filas. O card reutiliza inventory-frame.png e a pedra escura do inventário. A imagem de criação e as dimensões externas da tela foram preservadas.

Os três nomes visíveis de cada fila são botões. Os nomes laterais selecionam a opção correspondente e a recolocam no centro. O nome central conserva a opção atual. A cada atualização, os botões recebem o índice da opção que exibem e o estado aria-pressed. Setas, dados independentes e sorteio ao entrar continuam operacionais. Os textos, atributos e a aparência mantêm o vínculo existente.

## Reorganização da criação — 29/11/2026

Atualização da criação em 29/11/2026: index.html usa chaos-crawl-creation-raised.png, gerado pelo imagegen integrado em duas edições do fundo original, com altar elevado e área central livre para os controles reais. O original chaos-crawl-creation.png foi preservado e agora também fornece diretamente o cabeçalho e a moldura dos títulos por janelas CSS. Cabeçalho: x505/y550, 972×56; laterais: x505 e x1451/y606, 26×170; rodapé: x505/y776, 972×24. Apenas as faixas laterais se estendem verticalmente, mantendo cabeçalho, letras e cantos em escala uniforme.

Na primeira reorganização, a grade tinha cinco colunas e oito linhas. creation-title-slot.png foi gerado pelo imagegen integrado a partir dos espaços escuros do painel antigo, sem nome ou cadeado, com transparência externa. A janela CSS usa x12/y194, 2149×334, no arquivo original 2172×724; o PNG não foi recortado nem regravado. Os nomes/cadeados/? são elementos reais por cima, não parte da pintura. O cursor da luva permanece também nos slots desabilitados. Os textos de título mostram apenas o atributo, como +1 Vigor e +1 Vontade; cálculos, seleção, bloqueios e perfil permanecem iguais.

O herói usa bottom:65%, acima dos 56,5% anteriores, e os seletores ficam em top:38,4%/44,7%. O painel de títulos ocupa top:50,9%, height:35,1%, terminando antes dos botões inferiores preservados. As três camadas de origem geradas nesta etapa foram exec-79c7ec55-eb68-4de3-9ab2-8809337506b8.png (primeira edição do cenário), exec-60999b94-bf89-41f3-bb6d-f09fc8def429.png (cenário final) e exec-cbf540ea-97a1-41d6-a411-b634507d2b4e.png (placa) na pasta generated_images da conversa. Os dois arquivos usados foram copiados para assets; não há dependência da pasta de geração. Nenhuma pose ou arte de personagem foi substituída.

As composições auxiliares de PC e os testes estão documentados em ../validation/README.md. A observação nativa continua pendente: a tentativa do navegador interno retornou Local browser access is unavailable for this chat.

## Refinamento do fundo e altura — 29/11/2026

Refinamento posterior em 29/11/2026: a pintura atual é chaos-crawl-creation-floor.png, uma edição do cenário elevado que retirou somente as placas inferiores antigas e recompôs o piso. Voltar e Entrar agora usam as placas da arte original como fundo dos próprios botões em top:91,2%/90,3%, respectivamente, com tamanhos anteriores preservados. As janelas no original 1659×948 são x280/y836/277×66 (Voltar) e x630/y826/650×84 (Entrar). Assim, o desenho e o clique descem juntos, sem manter controles pintados na posição antiga.

O fundo e a moldura dos títulos agora são uma única peça, creation-title-panel.png (2135×737), baseada na moldura antiga e com interior escuro pintado de maneira contínua. Não são mais usadas as três faixas recortadas nem a textura do inventário dentro desse painel. Janela CSS x14/y19/2108×692; transparência externa preservada, sem regravar o PNG. O cabeçalho Títulos é texto real em Lora. A altura foi de 35,1% para 38,6%, mantendo top:50,9% e a grade cinco colunas/oito linhas; o painel termina em 89,5%, antes das ações. O cenário e o painel vieram do imagegen integrado, fontes exec-a1c0cfc3-5aa7-44b3-ab2c-a13451fe774b.png e exec-f0528491-99b0-4b8b-a542-6156c37c3910.png, copiados para assets. As artes e os estados anteriores foram preservados para reversão. Evidências atuais: codex-evidence/titulos-fundo-altura-20261129 no diretório Git da worktree.

## Grade anterior: 42 títulos e bônus centralizados — 29/11/2026

A composição aprovada usa seis colunas por sete linhas: trinta títulos de pontuação e doze reservas de missão, todas mostradas como ?. Foram acrescentados somente missao-11/missao-12; IDs existentes, efeitos, perfil e regras de sorteio permanecem iguais. O cabeçalho ocupa sua faixa de 56 unidades de layout e há mais 1,1cqw antes da primeira linha, evitando sobreposição. Os nomes usam clamp(8px,1.1cqw,13px), cabendo em uma linha nas larguras de PC verificadas.

O painel de bônus está em top:25,5% com translateY(-50%), centralizado em relação ao conjunto do herói e altar. A altura do painel muda conforme as descrições, mantendo seu centro; nomes e efeitos não exigem posição fixa pelo canto superior. Herói, altar, seletores e ações não precisaram mudar de altura nesta etapa. Não foram geradas ou editadas novas artes. A grade, o cenário e a moldura contínua anteriores foram preservados. Composições e medições atuais ficam em codex-evidence/titulos-42-centralizados-20261129 no diretório Git da worktree.

## Grade atual: 30 títulos, sem reservas de missão — 29/11/2026

Após aprovação do usuário, a grade passou para cinco colunas por seis linhas. As doze reservas de missão foram removidas do catálogo e não há mais espaços com ?. Permanecem os mesmos trinta títulos de pontuação, dez por faixa, sem alterar IDs, efeitos, chances ou perfil. Cadeados, nomes liberados, seleção, tooltips e luva mantêm o funcionamento anterior.

Mantidos fonte clamp(8px,1.1cqw,13px), faixa exclusiva do cabeçalho com intervalo de 1,1cqw, moldura e altura de 38,6% do painel. Os trinta slots ocupam essa mesma área e ganham largura/altura com a nova distribuição. Herói/altar, bônus centralizados, seletores e ações permanecem nas posições aprovadas. Nenhuma arte foi criada ou alterada. Evidências da grade atual: codex-evidence/titulos-30-sem-missoes-20261129 no diretório Git da worktree; imagens anteriores são históricas.

## Histórico dos cursores

O imagegen integrado produziu cursors/glove-source.png com as três poses transparentes em 2172 × 724. A referência de estilo foi chaos-crawl-menu.png. As imagens foram reduzidas preservando o alpha, a escala comum e a linha inferior do punho. O preparo é reproduzível no script local ../../preparar-interface-cursor.cjs e o registro de recortes está em cursors/registration.json. A fonte copiada pertence ao projeto e não depende da pasta de imagens geradas.

| Arquivo | Uso | Tamanho | Ponto ativo |
| --- | --- | --- | --- |
| cursors/glove-point.png | Cursor normal e controles | 48 × 48 | 8,7 na ponta do indicador |
| cursors/glove-open.png | Espaços ocupados do inventário | 48 × 48 | 23,23 na mão |
| cursors/glove-closed.png | Item pressionado ou arrastado | 48 × 48 | 23,23 na mão |

O CSS aplica cursores nativos com fallback para pointer, grab e grabbing. Não existe uma imagem HTML seguindo o mouse. O estado holding-item entra imediatamente no pointerdown aceito de um item e prevalece sobre os cursores dos controles enquanto ele é segurado. clearDrag o remove antes de liberar a captura do ponteiro. Pointerup, pointercancel, lostpointercapture, perda de foco da janela, fechamento do inventário, limpeza e reinício encerram esse estado. O limiar de cinco pixels para iniciar o deslocamento e as restrições de categoria permanecem como antes. A transição é uma troca de pose, sem atrasar o clique ou o arraste.

## Prompt final

Modo usado foi o imagegen integrado, com transparent_background true e chaos-crawl-menu.png como referência de estilo. Não houve uso de API/CLI, chave ou serviço externo de geração.

```text
Use case: stylized-concept. Asset type: three-state mouse cursor sprite atlas for Chaos Crawl, an illustrated dark fantasy browser dungeon game. The attached menu is STYLE REFERENCE ONLY for painterly materials, worn bronze, dark leather, warm torch highlights and readable illustrated outlines. Generate ONLY three matching isolated medieval right-hand gloves in a single horizontal row, on a genuinely transparent RGBA background, no scene, no panels, no text. Desired canvas 1536 x 512, each hand centered in its own equal square cell, generous transparent separation. Each glove is the SAME practical adventurer's glove, warm ochre brown leather with a simple worn bronze knuckle plate and wrist cuff, clear dark outer contour and subtle ivory edge highlights. Readable at 48 x 48 pixels: strong silhouette, restrained texture, avoid tiny ornamental details. All three hands face diagonally toward the upper left with wrist entering from lower right, viewed from the back of the hand. LEFT cell: index finger pointing to upper-left at 10 o'clock, other three fingers curled, classic clicking hand cursor silhouette, no extra digits. MIDDLE cell: open relaxed hand ready to grasp, four distinct fingers slightly spread toward the upper left and thumb left, same cuff and back of glove. RIGHT cell: same glove closing into a clear compact grasping fist as if gripping a small invisible object, fingers curled naturally, thumb crossing the curled fingers. Similar overall scale, same light, same orientation. No weapon, object, floating particles or cast shadow on a surface. Do not copy the reference menu into the image. The three hands are the complete final deliverable.
```

## Validação e reversão

../../validacao-seletores-cursor.cjs passou por 24 cliques em nomes nas duas filas, incluindo os nomes centrais, as duas bordas, clique de ponteiro e ativação equivalente ao teclado. Conferiu seleção, card, aparência e conservação da outra fila. Conferiu a captura e liberação, pointerup sem deslocamento, categoria inválida, troca válida, sete formas de encerrar a captura, inventário fechado e ponteiros não aceitos. Verificou dimensões, alpha e pontos ativos das três imagens. Mediu textos com a fonte Georgia local em larguras de 700, 900 e 1160 para o nome mais longo e as 16 descrições combinadas. As funções de atributos, início da partida e combate foram comparadas ao backup e preservadas.

Também passaram ../../validacao-criacao-atributos.cjs e ../../validacao-popup-dano.cjs. A validação é local com DOM simulado e Canvas. Não comprova o resultado visual, a exibição nativa dos cursores ou a precisão dos cliques no navegador. O navegador interno está indisponível nesta conversa e nenhum navegador externo ou controle do PC foi utilizado.

O backup ../../backup-antes-seletores-cursor guarda os quatro arquivos de execução imediatamente anteriores e os scripts de teste alterados. Para reverter esta etapa, restaurar index.html, style.css, game.js e inventory.js no projeto. Depois os novos arquivos desta etapa podem ser retirados. As 16 aparências, 65 itens e atributos da etapa anterior estão preservados nas cópias. Alteração exclusivamente local, sem commit ou publicação.
