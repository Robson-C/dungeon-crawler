# Humano · Aventureiro · corrida lateral 08

[Comparador animado](comparar.html) · [GIF com espada](previa.gif) · [Sem espada a ¼×](lento.gif) · [Oito poses sem guias](quadros.png) · [Biomecânica](biomecanica.html)

Prévia isolada em 21/12/2026 sobre f5029eb. A corrida 04 continua ativa. O comparador inicia com o esqueleto aprovado à esquerda e a pintura à direita. É possível sobrepor o guia à pintura, comparar com a 04, espelhar, retirar a espada, reduzir a escala e avançar quadro a quadro. O desenho da espada no guia é esquemático. O lado pintado usa a espada inicial do jogo.

## Construção

A geometria vem do [guia lateral 01](../humano-esqueleto-01/rig.js). As peças pintadas do [Aventureiro](../aventureiro-lateral-05/partes.png) foram articuladas sobre as duas cadeias das pernas e dos braços. A capa ondula com atraso em relação à gola e a sola flexiona no impulso. As oito poses de 5:0 a 5:7 duram 62,5 ms cada. O HTML mantém o tempo exato e o GIF distribui o arredondamento entre 60 e 70 ms para fechar 500 ms. A versão lenta usa 250 ms por pose.

## Conferência

- [Comparação com a 04](comparacao.png) e [espelho](esquerda.png) com a espada curta. A chamada de desenho do jogo foi executada em memória com a folha reduzida e as posições da mão do guia. Conferidas origem e rotação da arma, recorte das oito células e volta de 7 para 0 nos dois sentidos.
- [Camadas](observacoes.json), [identidade das pernas](identidade.json) e [silhuetas](silhueta.json). O apoio alternou sem troca de identidade. A interseção de coxa e perna ficou a até 5,1 px do joelho do guia na célula de 320 × 288. As duas passagens preservaram leitura separada das pernas nas duas escalas.
- Nas poses 0 e 4 a figura fica no ar. Nos seis apoios o último pixel da bota ficou em y=263 na folha integral e 131 na reduzida, inclusive nos impulsos. A ponta não equivale à sola plana para medir deslizamento. A mão distante ficou parcialmente oculta em 0, 1 e 7.
- [Medições](medidas.json) sinalizam recuperação rápida de 1 para 2 e de 5 para 6. O centro da bota avança 90,35 px em distância total, acima do aviso de 88,5 px. No próprio guia o ponto médio entre calcanhar e ponta percorre 99,39 px. São referências diferentes no pé. Preservados o tornozelo, a rotação e o tempo do guia. Conferir a sensação de velocidade a 1× e a ¼×.
- Comparação de proporção e luz com a 04 registrou diferenças de posição de joelho, luz e materiais. A pose e a pintura mudaram. Conferência visual por pranchas com e sem arma, sobreposição e escala reduzida. Não há aceite da pintura ou da fluidez ainda.
- O teste do comparador exercitou 512 pares e 192 ciclos em Canvas com DOM simulado. Sem navegador nativo ou partida manual. Esta prévia não valida outras armas, ataques, direções ou classes.

## Reprodução local

Na pasta desta prévia, com Node, sharp e @napi-rs/canvas disponíveis no runtime do projeto, executar em ordem:

    node pintar.cjs
    node marcar.cjs
    node render.cjs
    node conferir.cjs

Os arquivos gerados ficam nesta pasta. Os marcos visuais em marcar.cjs precisam de nova leitura se a pintura mudar. A reversão da prévia se limita a retirar esta pasta e seus registros. Nenhuma alteração de atlas ativo, manifesto ou código de jogo.
