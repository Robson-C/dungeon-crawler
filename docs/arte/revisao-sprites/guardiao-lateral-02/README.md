# Humano / Guardião · corrida lateral 02

**Prévia da Frente 2 para Robson. Aguardando escolha.** A arte ativa desta cópia ainda é a lateral 01 reprovada. A coluna Original usa a arte anterior à 01 guardada em [base original](../guardiao-lateral-01/base/). Apenas a lateral. Nenhuma promoção, integração, mudança de ataque ou publicação.

[Abrir o comparador](comparar.html) · [Articulações e piso](biomecanica.html) · [Oito poses](quadros.png) · [Normal](normal.webp) · [Lenta](lento.webp)

Usar Original para conferir identidade. Alternar com Anterior e Meio ciclo para estudar apoio. A tecla de espaço controla a reprodução quando o foco está fora dos controles. As setas percorrem a sequência. No painel de biomecânica, ativar o piso fixo para descontar o avanço. O comparador precisa dos quatro PNG que terminam em -com e -sem.

## Identidade e equipamento

Comparei as duas folhas originais, o repouso e a direção vizinha, a folha reprovada e a candidata. Em cada pose conferi perfil, penteado, sobrancelha, olho visível, nariz, boca fechada, orelha e barba curta. O lado oculto do rosto não é avaliável. Mantidos o peitoral, as faixas da ombreira, a gola, a fivela, os antebraços e as manoplas. A mão próxima fica dobrada à frente e segura a espada. A outra aparece abaixo da capa, com parte do braço encoberta. As placas da cintura se inclinam com a coxa. O tecido azul quadriculado permanece visível até a joelheira. Caneleira e bota continuam de metal claro.

Largura do contorno do perfil em pixels na faixa descrita em [continuidade](../../../../.agents/skills/chaos-crawl-revisao-sprites/references/continuidade.md). A largura inclui cabelo e nariz. Pequenos traços de pele, cabelo, rebites e dobras variam no redesenho.

| Folha | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Original | 58 | 57 | 55 | 56 | 58 | 56 | 55 | 57 |
| 01 reprovada | 59 | 58 | 59 | 61 | 59 | 58 | 59 | 60 |
| 02 prévia | 59 | 57 | 56 | 57 | 58 | 58 | 55 | 58 |

## Leitura dos quadros

| Pose | Ação e detalhe conferido |
| --- | --- |
| 5:0 | A perna próxima alcança à frente. Calcanhar e ponta da bota traseira junto ao piso. A sombra do tecido sob a saia também existe no original. |
| 5:1 | Apoio próximo. Joelho dobra, bota distante recolhe. Fivela continua abaixo da mão. |
| 5:2 | A perna próxima recebe o peso sob o corpo. Joelho distante avança e parte da bota fica atrás da canela próxima. Perfil com um pixel a mais. |
| 5:3 | Impulso pela ponta da bota próxima. A outra perna se abre. Punho armado um pouco mais junto ao cinto. |
| 5:4 | Alcance da perna distante. Braço livre no maior recuo. A capa sobe sobre o braço. Rever especialmente 3→4→5 em câmera lenta. |
| 5:5 | Apoio distante. A perna próxima dobra, com a ponta da bota baixa. O braço livre retorna. Perfil dois pixels mais largo. |
| 5:6 | A perna próxima cruza à frente. Placas da cintura acompanham a coxa levantada. A borda da joelheira de trás é visível e a posição do centro é estimada. |
| 5:7 | Impulso distante. Bota próxima erguida, sola à vista. Os pés voltam a abrir para 0 sem mudança de mão. |

A diferença inicial de luz em 0 foi de −28,9 entre a sombra sob a saia e um ponto iluminado do original. O alerta permanece registrado. Nos quatro pares de pontos equivalentes a variação ficou entre −1,4 e +1,5. Comparei também tons do cabelo, pele, capa e brilho das botas visualmente. Há pequenas diferenças de reflexo e de desenho nas passagens.

## Movimento e evidências

- [Marcos da candidata](marcos.json) vinculados a previa-50.webp por SHA256. O registro da 01 fica fora da medição. [Resultados](medidas.json) incluem os dois sentidos, pontos do cabo lidos pelo renderizador, escala e alertas. O caminho de runtime neste JSON é a chave virtual da imagem injetada em memória.
- As oito poses seguem 0–7 e fecham em 0, 62,5 ms por pose. Os quatro pares alternam conforme as marcações. Em ordem inversa a skill sinaliza inversão. O avanço é de 4,5 unidades internas por quadro. Deriva estimada da sola em 1→2 de −0,48 e em 5→6 de −0,04, ante +2,01 e +1,83 da 01. Referência em [biomecânica 01](../biomecanica-01/README.md).
- Sem alerta temporal nos trechos medidos. O diagnóstico continua inconclusivo no contato de 0 e 4 e na deriva em 3 e 7, quando o pé gira na ponta. O braço livre percorre 24 px em relação ao quadril e tem maior variação entre 3 e 4. A espada curta permanece na manopla, com 84,4% a 85,1% da máscara visível. Sem validação de todas as armas, ataques ou partida nesta prévia.
- Os recortes são de figuras inteiras, dimensionadas proporcionalmente. [Recortes e mãos](recortes.json). Foram usadas primeira (0, 1 e 3), perfil (2 e 6), braco (4 e 7) e apoio-final (5). A primeira célula de perfil contém um artefato no topo e foi excluída. As demais tentativas em fontes são históricas. A segunda folha inicial trocava o braço. Cada PNG tem seu JSON de pedido, referências e hashes.
- Testes executados na Frente 2 com Node, Canvas e DOM simulado. Conferidos os dez hashes de produção, controles de inversão, 640 combinações de visor e doze ciclos, 16 capturas históricas e teste de biomecânica. Sem sessão nativa. A leitura de poses e o julgamento do usuário continuam necessários.

## Reprodução local

Da raiz, manter as evidências arquivadas. Os dois primeiros programas reconstroem apenas os derivados desta pasta de prévia.

```powershell
$v = 'docs/arte/revisao-sprites/guardiao-lateral-02'
$s = '.agents/skills/chaos-crawl-revisao-sprites/scripts'
node "$v/preparar.cjs"
node "$v/render.cjs"
node "$v/conferir.cjs"
node "$s/regressao.cjs"
node "$s/teste-biomecanica.cjs"
```

A regressão de continuidade usa base/guardian.webp e previa.webp desta pasta. Preservar as duas como evidências, inclusive se outra versão for escolhida. Para descartar a proposta basta mantê-la inativa. Não restaurar ou promover arquivos de jogo sem decisão do usuário.
