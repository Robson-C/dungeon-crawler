# Humano · guia de movimento 02

Abrir [o visor](comparar.html) localmente. Depende do [rig lateral aprovado](../humano-esqueleto-01/rig.js). [Prancha sem cores](quadros.png). A prévia nova aguarda avaliação. Nenhum sprite ativo usa este guia.

São 5 repousos, 24 poses de corrida e 20 de golpe. Oeste e diagonais à esquerda espelham o corpo inteiro. A lateral chama o desenho original. Nas demais corridas os índices de origem 1, 3, 5 e 7 marcam sola, impulso, sola oposta e impulso oposto. O ciclo dura 500 ms. Ataque ilustrativo de 535 ms, com quatro poses. Ao pausar e atacar, o visor mantém a preparação para inspeção. A reprodução volta à origem após o retorno. Para repetir o golpe, clicar em Atacar.

Em mestre.js e poses.json os eixos locais são avanço, lado armado e altura. A planta mostra a frente pela linha tracejada do ombro. A inclinação da lâmina e a abertura de algumas poses variam por vista para ler a silhueta. O contato aponta para a frente. O desenho de perfil preserva a projeção 01. Na vista de costas a mão pode ser ocultada pelo peito. Raio X revela a cadeia armada nessas poses. O guia não define o tratamento de camadas da pintura.

Reproduzir a partir desta pasta com Node e @napi-rs/canvas do ambiente local.

    node gerar.cjs
    node ../../../../.agents/skills/chaos-crawl-revisao-sprites/scripts/teste-mestre.cjs
    node ../../../../.agents/skills/chaos-crawl-revisao-sprites/scripts/teste-esqueleto.cjs

SHA256 poses.json e020387f550e2c85d568fb974aec47500cc88dda6169392ed9b15e90a6fb6768. Testes locais de comprimentos, apoios, arco, limites, equivalência lateral e controles em DOM simulado. Prancha inspecionada. Sem playtest nativo, sem validação de pintura ou colisão. Antes de pintar, revisar principalmente a perna em profundidade nas diagonais e a leitura da espada nas costas com e sem marcação.
