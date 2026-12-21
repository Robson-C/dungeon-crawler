# Guardião humano · prévia lateral 04

Frente 2, ac0c8ea e produção local anterior. Robson autorizou a revisão e a prévia. A versão 03 foi reprovada. A 04 aguarda avaliação e fica fora do jogo.

[Abrir comparação](comparar.html) · [Figuras sem arma](anatomia.png) · [Quadros com espada](quadros.png) · [Normal](normal.webp) · [Lenta](lento.webp) · [Joelhos e botas](passada.webp) · [Piso e articulações](biomecanica.html)

O visor abre em 5:1 → 5:2 sem espada. As setas percorrem as oito poses. As marcas opcionais unem os centros observados dos joelhos e botas. A comparação com 03 lê duas folhas da pasta vizinha. O original é a captura anterior à 01.

## Revisão em ordem

1. Anatomia. A montagem 03 escondia o punho livre, orientava a joelheira junto da canela recolhida e confundia a bota com a outra canela. Agora são figuras inteiras. Conferi sem arma a cabeça sobre o pescoço, as duas mãos, dobra dos braços, continuidade da cintura, coxas, joelhos e pés. O ombro distante segue coberto pela capa. O antebraço e a luva reaparecem sobre o tecido em todas as poses. Os dois punhos se distinguem. As pistas de cada perna estão em observacoes.json. O teste de espaço entre a canela e a bota na passagem mediu 22 e 26 linhas equivalentes na redução, contra 4 e 4 na 03. É específico desta escala e não analisa por si a formação do corpo.
2. Movimento. Em 0 a perna clara alcança, em 1 recebe peso e a escura recolhe o calcanhar atrás. Em 2 a clara sustenta o corpo e a escura passa no ar com o joelho à frente. Em 3 a ponta clara impulsiona enquanto a escura avança. Em 4, 5, 6 e 7 se inverte qual perna faz cada ação. Em 7→0 a clara abre o joelho antes do próximo apoio. Quatro pares opostos alternam. O braço livre ficou visível e sua amplitude relativa foi de 31 px. A biomecânica não encontrou inversão nem saltos acima dos limiares. Deriva horizontal estimada de −0,22 e −0,04 unidades na sola plana, em 1→2 e 5→6. Em 3 e 7 há impulso na ponta, sem deriva mensurável da sola inteira. O parecer automático é inconclusivo nesses contatos. A primeira execução do novo teste do visor pressupunha ausência de carga nas pontas como na 03. A expectativa da 04 distingue o impulso observado e a sola plana ausente, mantendo as marcações e as provas históricas.
3. Identidade. Comparei perfil, sobrancelha, nariz, boca, queixo, orelha, cabelo curto, capa, peitoral, ombreiras, cotoveleira, luvas, quadril, malha e botas. A faixa de perfil mede 56–58 px na 04 contra 55–58 na referência, diferença de até 2 por pose. A borda das três placas na cintura é mais arredondada e a malha da coxa mais exposta. Há menos detalhe facial em redução.
4. Acabamento. A prata clara, o aço em sombra e a malha diferenciam as pernas. As amostras de cor 4 e 5 em medidas.json deram alerta na sombra da malha e na borda da placa. A coxa fica parcialmente coberta nesses desenhos. Mantive os alertas e a arte para avaliação. Conferi os espelhos nas pranchas, a empunhadura da espada curta e a escala reduzida. Conferir especialmente o braço em 5→6 e a passagem 1→2. As mãos e a espada desta prévia estão vinculadas só ao comparador.

## Fontes e reprodução

O gesto segue a prancha 06 da Principal salva em base/guia.png. A referência de aparência é assets/characters/human-guardian/identity.png. As gerações integradas, pedidos e hashes estão em fontes. A sequência de trabalho foi folha, passos, gesto, estudos de avanço e recuo, perfil, ritmo e guardiao. Os pedidos registram os caminhos da máquina de origem. As montagens de referência ficam em base. O preparo usa só as oito figuras completas de guardiao.png, com recorte e escala uniforme do corpo inteiro. Arquivos anteriores foram preservados. A leitura do desenho final é manual e sua assinatura está fixada em leitura.cjs. Ao alterar a arte fazer nova leitura visual e nova pasta.

Na raiz, com o Node do projeto, executar em sequência.

~~~powershell
$q='docs/arte/revisao-sprites/guardiao-lateral-04'
$sk='.agents/skills/chaos-crawl-revisao-sprites/scripts'
node "$q/preparar.cjs"
node "$q/leitura.cjs"
node "$q/marcar.cjs"
node "$q/render.cjs"
node "$q/conferir.cjs"
node "$sk/teste-biomecanica.cjs"
node "$sk/teste-identidade.cjs"
node "$sk/regressao.cjs"
~~~

Passaram os dez hashes de produção, 16 capturas históricas, os controles da 02 e 03, troca artificial de pernas nas oito poses, 1.600 comparações, 24 ciclos a 1×, ½× e ¼× e três animações em Canvas e DOM simulado. A política do navegador interno recusou abrir file://. Inspeção por pranchas, sem teste nativo da página ou da partida. Sem validação das outras armas e ações. A prévia pode ser descartada sem alteração no jogo. Manter os controles arquivados para reproduzir a regressão. Sem integração, commit ou envio.
