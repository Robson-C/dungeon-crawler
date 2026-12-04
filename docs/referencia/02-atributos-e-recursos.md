# Atributos, recursos e recuperação

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Funcionamento

Força alimenta o ataque básico; Poder alimenta habilidades; Vigor aumenta Vida e regeneração de Vida; Vontade aumenta Energia, regeneração de Energia e frequência das habilidades. Armadura e quatro resistências reduzem dano. Os valores de atributos e recursos são exibidos como inteiros arredondados para baixo; cálculos internos mantêm frações.

## Composição e máximos

`initialCharacterStats`: valores da raça + diferença da classe em relação a 10 + título. A Armadura tabelada já inclui a parcela inicial de Vigor: o código separa a parcela direta e recompõe Vigor/5, evitando somar duas vezes. Pontos e equipamentos acrescentam 0,2 de Armadura por Vigor.

Máximo de Vida = 10 × Vigor; máximo de Energia = 10 × Vontade, acrescidos dos bônus diretos de capacidade. Fantasma converte a Vida teórica em Energia e mantém Vida atual/máxima em zero. Equipar mais capacidade não preenche o recurso; remover limita o atual ao novo máximo. Subir Vigor/Vontade pela escolha de nível acrescenta também 10 ao recurso atual correspondente.

## Regeneração — regra responsável nesta página

Para recurso de máximo M e atributo A (Vigor para Vida, Vontade para Energia):

`recuperação por segundo = M × 0,05 × (min(100,max(0,A))/100)^0,2`.

Aplicação em pulsos de 500 ms, com acumulação fracionária. Em A=10, cerca de 3,1548% do máximo/s; em A=100, 5%/s. Acima de 100 cresce a capacidade, mas não a taxa percentual. Vampiro multiplica apenas a recuperação de Vida por 1,5 depois desse limite. Inimigos vivos também regeneram. Cura de habilidade segue outra regra.

## Total, livre, comprometido e sobrevida

No Monge, o total atual inclui a parte verde comprometida. Livre = total − dívida. Recuperação primeiro cancela dívida, depois restaura recurso faltante. Com 200 totais/200 comprometidos, recuperar 100 deixa 100 livres/100 comprometidos, ainda 200 totais.

A sobrevida do Boneco de Neve é separada: 10% da Vida máxima, preenchida após 3 segundos com Vida cheia, sem dívida nem dano recebido. Começa vazia. Cura não a preenche; dano é absorvido por ela antes de atingir o recurso vital. Sua faixa é cinza na altura integral da barra.

## Custos e bordas

`canSpendEnergy` exige custo disponível em Energia livre; Fantasma deve conservar pelo menos 1. Fantasma/Monge compromete o custo para decair em quatro segundos. Outros gastam de imediato. Fantasma não recebe recuperação de Vida nem conversão da Cura em Energia. Mortos não regeneram. Recarga e defesa têm suas fórmulas nas páginas de habilidades e combate.

## Interações e ordem da recomposição

| Origem da mudança | Efeito nos atributos/recursos | Limite ou interação |
| --- | --- | --- |
| Raça + classe + título | Forma atributos iniciais e máximos; recursos começam cheios | Título entra uma vez; não reaplicar ao trocar equipamento |
| Equipar/remover | Remove contribuição anterior, soma a nova, recalcula capacidade e limita atuais | Aumentar capacidade por item não cura. Frações de Armadura e recursos são preservadas |
| Vigor em nível | +10 Vida máxima/atual e +0,2 Armadura | No Fantasma, +10 Energia máxima/atual por conversão |
| Vontade em nível | +10 Energia máxima/atual; modifica regen e recargas futuras | Uma recarga já iniciada não é reescrita pela troca de atributos |
| Cura/regen no Monge | Cancela dívida mais antiga e só depois aumenta total atual | Não precisa esperar perder a parte verde; Vida não quita dívida de Energia do Fantasma |
| Dano | Mitigação → sobrevida → recurso vital/dívida | Ataque à capa reinicia o prazo de 3 s mesmo sem retirar Vida |

Fantasma equipado com bônus direto de Vida máxima ou Vigor transfere essa capacidade para Energia; remover o item também remove a capacidade convertida, limitando o atual e a dívida quando necessário. Armadura proveniente de Vigor continua funcionando; apenas regen de Vida não o recupera. Humano pode gastar Energia até zero; a reserva mínima de 1 é específica do Fantasma. Falta de Energia não mata as demais raças.

Capa do Boneco inicia vazia; completa 10% do máximo após 3 s de Vida totalmente livre e sem golpe. Dano em capa parcial reinicia o prazo para recompor a capa inteira. Dívida do Monge impede a condição de Vida cheia. Cura não restaura sobrevida; o teto muda com Vida máxima.

O teto de regen é taxa percentual, não um teto de pontos recuperados. Vigor/Vontade acima 100 ainda podem aumentar capacidade, e a recuperação absoluta cresce com ela. Vontade continua reduzindo recarga acima 100. Armadura pode continuar numericamente acima 90, mas não amplia redução física. Estes números estão ativos somente na revisão local da Principal; o [capítulo05](05-habilidades.md) e o [status vivo](../../STATUS_FRENTE.md) discriminam as evoluções ativas e a Cura ainda pendente. Raiva concede Força temporária e autoveneno fracionário, com máximo vital capturado; seu custo pode matar mesmo o Fantasma.

## Fontes e cobertura disponível

- [game.js](../../game.js): resourceMaximums, initialCharacterStats, refreshEquipmentBonuses, chooseLevelUpAttribute, healthRegenerationPerSecond e regenerateResources.
- [character-rules.js](../../character-rules.js): freeResource, recoverResource, canSpendEnergy, spendEnergy, clampCharacterResources e tickCharacterPassives.

Testes relacionados (execuções da integração atual discriminadas no parecer): [origens-dez.cjs](../../validation/origens-dez.cjs), [regeneracao.cjs](../../validation/regeneracao.cjs), [bonus-equipamentos.cjs](../../validation/bonus-equipamentos.cjs), [niveis.cjs](../../validation/niveis.cjs). Consultar a [bateria vigente](../../validation/README.md) e seus limites; resultados de etapas anteriores não equivalem a novas execuções.
