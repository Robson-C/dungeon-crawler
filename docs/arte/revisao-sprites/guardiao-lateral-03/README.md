# Humano / Guardião · lateral 03

**Prévia isolada para Robson.** [Comparar 5:1 → 5:2](comparar.html) · [Passada lenta com as duas pernas em destaque](passada.webp) · [Biomecânica](biomecanica.html) · [Quadros](quadros.png) · [Velocidade normal](normal.webp)

A visualização abre pausada. Use Destacar pernas para seguir a próxima em verde e a distante em laranja. Alterne entre Quadro anterior, Meio ciclo, Original e Prévia 02. Os destaques se aplicam só à 03. O original é anterior à 01. Os dois PNG da comparação com a 02 são lidos da pasta ao lado.

## O erro anterior

Na 02 o registro chamou a perna apoiada de próxima já em 5:1, embora a placa lateral cobrisse a coxa recolhida. Em 5:2 a perna identificada visualmente como próxima já sustentava o peso. A análise de trajetória feita sobre aquele registro não detectou isso. O teste de identidade mantém uma segunda leitura manual e parcial da 02 e reproduz a divergência. Nenhum marco antigo foi alterado.

## Construção e revisão

A 03 usa a técnica por peças do estudo do Aventureiro da Principal. As duas folhas de pintura do Guardião estão em fontes, com pedidos e recibos. Cada peça tem dimensão fixa. O programa prepara oito figuras inteiras para um atlas de prévia. A mesma perna cumpre uma volta, e a outra está quatro fases adiante. As peças e os esqueletos são usados apenas na preparação local. A espada continua separada. A inclinação da capa varia, as dobras internas são fixas.

O arquivo marcos.json identifica a imagem de metade da resolução pelo SHA256. Em separado, ler-pernas.cjs mede a interseção da coxa com a caneleira, o centro da bota e o contato na base dos seis PNG de peças renderizadas. Não consulta a trajetória das juntas. Os dados em observacoes.json são comparados com a trajetória usada pelo visor. As duas leituras compartilham a montagem. Ainda é necessária inspeção visual de qual camada cobre a outra.

| Etapa | Perna próxima | Perna distante |
| --- | --- | --- |
| 0 | Alcança à frente pelo ar | Deixa o chão atrás |
| 1 | Recebe peso à frente | Dobra atrás e recupera |
| 2 | Continua no chão e passa sob o quadril | Joelho avança, bota cruza por trás |
| 3 | Impulsiona pela ponta | Avança suspensa, joelho à frente |
| 4 | Deixa o chão atrás | Alcança à frente pelo ar |
| 5 | Dobra atrás e recupera | Recebe peso à frente |
| 6 | Cruza à frente da caneleira distante | Continua no chão sob o quadril |
| 7 | Avança suspensa, preparando 0 | Impulsiona pela ponta |

A sola plantada acompanha 4,5 unidades de avanço no jogo a cada 62,5 ms. O deslizamento estimado nos pares 1→2 e 5→6 arredonda para zero. Em 3 e 7 o contato gira para a ponta e a deriva permanece inconclusiva. Os quatro pares opostos alternam. Os dois espelhos foram renderizados com e sem a espada curta. A mudança do alcance do braço livre foi revista após um primeiro ensaio com saltos.

O rosto, o cabelo, a sobrancelha, o olho, o nariz, a boca, o queixo e a orelha são uma pintura única no perfil. O contorno mede 54–57 px na primeira montagem e 55–57 px na versão entregue, com diferença de até 2 px do original. A ombreira articulada cobre o encaixe do braço e a manopla segura a espada. O punho livre fica parcialmente oculto pelo peito e pela capa. Placas da cintura acompanham a coxa, com tecido azul exposto. A luz do tecido em seis amostras ficou mais baixa que o ponto iluminado de referência. A malha é um pouco mais escura, sem troca por metal. Os reflexos giram com a peça. O sombreado da perna distante ajuda a mostrar a profundidade. O rosto e o traje foram redesenhados e admitem pequenas diferenças em relação ao original.

## Reproduzir na Frente 2

Da raiz. Os dois primeiros comandos escrevem apenas derivados da 03. O visor usa o código de desenho do jogo em memória.

```powershell
$t = 'docs/arte/revisao-sprites/guardiao-lateral-03'
$s = '.agents/skills/chaos-crawl-revisao-sprites/scripts'
node "$t/preparar.cjs"
node "$t/render.cjs"
node "$t/conferir.cjs"
node "$s/regressao.cjs"
node "$s/teste-biomecanica.cjs"
```

Verificação em Canvas e DOM simulado. Sem teste nativo de partida, outras armas, classes, ataques ou direções. A 01 reprovada continua na produção local anterior a esta tarefa. Para descartar a proposta basta conservar a 03 como documentação. Não integrar nem ativar a prévia sem aprovação.
