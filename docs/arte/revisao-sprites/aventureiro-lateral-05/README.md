# Humano Aventureiro · corrida lateral 05

**Prévia independente aguardando avaliação de Robson.** A corrida do jogo permanece na 04. A pasta inteira pode ser separada do jogo sem mudar seu funcionamento.

[Abrir lado a lado](comparar.html) · [Articulações e piso](biomecanica.html) · [Velocidade normal](previa.gif) · [Câmera lenta](lento.gif) · [Oito poses](quadros.png) · [Com espada](comparacao.png)

Na comparação, selecionar um número pausa na pose correspondente. As setas passam pelos quadros, inclusive a emenda 7→0. O piso avança de forma contínua para reproduzir o deslocamento da câmera. Seguir pernas mostra no amarelo o lado próximo e no azul o distante. Há opção de escala de jogo para uma área de 896 px de largura. O visor é autônomo. No GIF normal os atrasos alternam entre 60 e 70 ms pela granularidade do formato. O HTML usa 62,5 ms por pose a 1×.

## Como foi feita

A referência da arte é a fonte original do projeto em assets/characters/lateral-run-eight/sources/run-v2/matched-v3.png. A folha partes.png foi gerada para esta prévia com sete componentes próprios. O rosto, a gola, as mangas, a bolsa e as costuras têm pequenas diferenças de desenho em relação à versão atual. Preservei o perfil, o cabelo castanho, a capa ferrugem, o broche e o conjunto de couro. O mesmo tronco reaparece nas oito poses. A perna distante é sombreada. Cada perna tem sua própria cadeia quadril, joelho e tornozelo. O braço livre acompanha a perna próxima, com o cotovelo dobrado e o punho às vezes atrás do corpo e da capa. O punho armado fica na camada próxima durante o ciclo inteiro.

As poses 0 e 4 mostram voo. Em 1 e 5 o corpo desce para receber o peso. A mesma bota continua no chão em 2 e 6 enquanto o joelho oposto passa. Em 3 e 7 o pé de trás gira sobre a ponta e o outro joelho avança. Ao sair de 7 para 0, a perna próxima estende e a distante termina o impulso. O pé que avança muda de lado na segunda metade. A camada da perna e da mão armada permanece vinculada ao respectivo membro ao espelhar.

## Verificação e limites

Base ac0c8ea. A pasta base conserva os dois atlas anteriores. A geração só grava arquivos nesta pasta. Reproduzir na raiz, por ordem, com o Node do projeto.

```powershell
$pasta = 'docs/arte/revisao-sprites/aventureiro-lateral-05'
node "$pasta/montar.cjs"
node "$pasta/render.cjs"
node "$pasta/conferir.cjs"
```

O primeiro monta a folha 320 × 288 por célula e o derivado a 50%, além de gravar as articulações e a assinatura da prévia. O segundo chama a função de desenho do jogo com a nova folha e as posições da mão somente em memória e confere a espada inicial nos dois espelhos. A skill calcula os avisos das duas versões. O terceiro testa a reprodução e produz os GIFs. Os hashes dos dez arquivos originais do ensaio da Principal foram conferidos à parte e permanecem iguais.

- A lateral 04 reproduziu os quatro alertas em cada sentido. Na 05 as botas recuam cerca de 41 px no desenho ao pousar, com avanço de 50,57 px do herói por quadro. As marcas de bota da 04 eram estimativas visuais e as da 05 vêm das articulações. A melhor comparação é o apoio no piso.
- A sola em apoio plano recua 50,57 px na célula entre 1→2 e 5→6. Descontado o avanço do mapa, a deriva calculada é aproximadamente zero. O ponto inferior de contato medido no atlas integral recua de x=180–183 para x=129–132. Na redução a 50% o deslocamento medido é 25 px. A altura inferior é 247 em voo e 264 no chão no atlas integral, 123 e 131 no reduzido.
- A triagem mantém o resultado **inconclusivo** nas pontas de 3 e 7. Há contato visível com a linha do piso, mas a sola gira e o ponto do apoio plano não é comparável. Nenhum alerta novo nos dois sentidos. O punho e o cabo foram conferidos para a espada inicial.
- 128 pares e 48 ciclos no comparador via Canvas e DOM simulado. Regressão histórica de 16 capturas e teste de biomecânica passaram. Sem navegador nativo, partida, teste de todas as armas ou aceite visual do usuário. Os testes não alteram o registro de aprovação. Sem troca dos atlas ativos, importação, commit ou publicação.
