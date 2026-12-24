# Humano/Aventureiro · corrida diagonal inferior 3:2

[Comparador](comparar.html) · [Com espada](com-espada.png) · [Sem espada](sem-espada.png) · [Espelho](espelho.png) · [Câmera lenta](lento.gif)

Prévia isolada da Principal sobre f5029eb com a lateral 09. Reprovada por Robson em 22/12/2026. Não aplicar. O parecer inicial abaixo deixou passar o volume sem leitura de joelho, a canela encoberta e o pé desproporcional. Os testes de integridade continuam válidos apenas para o isolamento da prévia. O comparador abre em 3:2. As linhas das pranchas mostram a versão ativa acima e a proposta abaixo. A animação normal mantém os quatro intervalos de 125 ms.

## Leitura visual

Na fonte atual, a coxa próxima desce quase na vertical e os dois joelhos se confundem na redução. O procedimento da skill para conferir a transferência de peso e o avanço do joelho em diagonal se aplica a esse caso. A triagem de apoios semelhantes por si só não identifica a posição da articulação.

- 3:1 mantém a extensão da perna distante. Em 3:2 a bota de apoio fica sob o corpo e a perna próxima dobra para a frente. A bota levantada aparece atrás, separada da canela de apoio. O novo joelho cruza a silhueta da coxa de apoio. Parte dessa coxa fica oculta.
- 3:3 conserva a extensão da perna próxima. Em 3:4 o outro joelho sobe e a bota de apoio troca de lado. A emenda para 3:1 e a semelhança entre as duas extensões permanecem como na versão ativa.
- Conferidas as pranchas sem arma e com espada. O rosto, a gola, o broche, a bolsa e o cinto mantêm a leitura do Aventureiro. A pose foi redesenhada inteira e há pequenas variações nas dobras e na luz, em especial na calça. A mão mantém o encaixe original em (153, 165) a −42°. A sola continua na mesma linha. O espelho usa a figura completa.

## Evidências e reprodução

Referências extraídas da folha diagonal-03 em [3:2](base-3-2.png) e [3:4](base-3-4.png). [Pintura inteira](fonte-3-2.png) do imagegen, original exec-c35edead-3425-4a1e-983a-83d514dd8dcd.png, [pedido](prompt.txt) e [célula](proposta-3-2.png). O gerador só recorta o entorno e posiciona a figura inteira. Não há peças articuladas.

Executar node gerar.cjs e node conferir.cjs nesta pasta com o runtime do projeto. O primeiro verifica [hashes](base.json), monta a folha hipotética em memória, empacota antes de reduzir como no jogo e usa o renderizador de jogo com a espada inicial. A redução direta dos dados brutos produziu divergência no controle e foi descartada. Com o fluxo de produção, 4.718 pixels visíveis diferiram somente em 3:2. Os outros três quadros são idênticos nos dois sentidos, com e sem arma. O segundo confere os controles do comparador em DOM simulado e Canvas, com quatro poses, duas direções, dois estados da espada e três velocidades. 36 ciclos conferidos. Sem partida manual ou ativação.
