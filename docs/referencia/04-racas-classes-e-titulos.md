# Raças, classes e títulos

Estado documental: **CONSOLIDADA — 03/12/2026**. Regras descritas abaixo: código ativo na **Principal local**, master/HEAD `6ecff3d` mais alterações sem commit, não a versão publicada no GitHub. [Estado por cópia e entregas](ESTADO_DOS_SISTEMAS.md) identifica Frentes 2/3, integrações e planos.

Fontes e símbolos desta página foram lidos; a execução de testes é discriminada em [evidências e limites](REVISAO_FINAL.md). O preenchimento de 02/12 e a revisão/correção de baús de 03/12 são etapas anteriores; não tratar seus resultados como nova bateria executada nesta consolidação. A consolidação anterior está identificada em `codex-evidence/consolidacao-documentacao-20261203`; a integração atual das Frentes 2 e 3 e seus testes ficam em `codex-evidence/integracao-frentes-20261203`, no Git privado. O parecer separa as execuções de cada etapa.

[Índice](../../DOCUMENTACAO.md) · [Mapa de interações](MAPA_INTERACOES.md) · [Pendências](PENDENCIAS.md)

## Seleção e composição

Dez raças e dez classes estão selecionáveis na Principal. IDs visuais e mecânicos são separados; `draconic` continua o ID de Dragão. Todas as opções atuais estão acessíveis: os campos de desbloqueio de raça/classe no perfil estão reservados, sem progressão ativa de acesso.

As tabelas seguintes são os valores de definição do código: raça isolada e classe sobre Humano. Para combinar, soma-se `raça + classe − 10` por coluna. Recursos e Armadura derivada seguem a [base comum](02-atributos-e-recursos.md).

## Raças — valores e descrição exibida

| ID / nome | Força | Poder | Vigor | Vontade | Armadura | Descrição |
| --- | --- | --- | --- | --- | --- | --- |
| human / Humano | 10 | 10 | 10 | 10 | 10 | Sem bônus ou penalidades raciais. |
| draconic / Dragão | 11 | 14 | 8 | 8 | 7 | Destrutivo, porém um pouco frágil. Começa com Sopro de Fogo. |
| skeleton / Esqueleto | 10 | 9 | 8 | 14 | 6 | Sustentado pela Vontade, possui Energia abundante e recargas 10% menores. |
| vampire / Vampiro | 10 | 10 | 10 | 9 | 5 | Regenera Vida 50% mais rápido, podendo ultrapassar o limite de regeneração. |
| goblin / Goblin | 10 | 9 | 9 | 10 | 7 | Ganancioso e frágil. Pode equipar um anel ou colar adicional. |
| ghost / Fantasma | 9 | 9 | 10 | 10 | 6 | Sua Vida é convertida em Energia, usada para sobreviver e lançar habilidades. Morre ao zerá-la. |
| demon / Demônio | 10 | 10 | 9 | 9 | 7 | Seus ataques básicos causam dano de fogo adicional baseado na soma de Força e Poder. |
| robot / Robô | 11 | 8 | 10 | 8 | 11 | Acumula sobrecarga ao atacar. A cada terceiro acerto básico, descarrega essa energia no inimigo como dano elétrico adicional. |
| anomaly / Anomalia | 10 | 10 | 10 | 10 | 8 | Um ser caótico cujos ataques básicos convertem todo o dano em físico ou qualquer elemento, aleatoriamente. |
| snowman / Boneco de Neve | 8 | 10 | 11 | 9 | 8 | Possui uma camada de gelo igual a 10% da Vida máxima, recomposta após 3 s com Vida cheia. Começa com Prisão de Gelo. |

Resistências raciais na ordem fogo/gelo/veneno/raio: Esqueleto −15/0/20/0; Demônio 30/−25/0/0; Robô −20/0/0/25; Boneco de Neve −30/30/0/0; demais zero. Dragão começa com Sopro; Boneco de Neve com Prisão de Gelo. Não confundir essas vantagens iniciais com acesso exclusivo à habilidade.

Demônio: fogo extra `(Força+Poder)×0,2`, sorteado em 70–130%. Robô: terceiro acerto básico acrescenta 45% do físico cru como raio, zera carga, não depende de alvo; cada segundo sem acerto perde uma carga. Fantasma unifica recursos; Vampiro ultrapassa o teto comum de regen de Vida. Goblin recebe equipamento adicional de anel/colar. Ver combate/recursos para ordem e limites.

## Classes — valores e descrição exibida

| ID / nome | Força | Poder | Vigor | Vontade | Armadura | Descrição |
| --- | --- | --- | --- | --- | --- | --- |
| adventurer / Aventureiro | 11 | 11 | 11 | 11 | 11 | Versátil, começa preparado para qualquer estilo de combate. |
| guardian / Guardião | 9 | 9 | 13 | 7 | 16 | Uma muralha preparada para suportar combates prolongados. |
| berserker / Berserker | 12 | 12 | 8 | 8 | 7 | Quanto mais perto da morte, mais dano causa, até 50% adicional. |
| healer / Curandeiro | 9 | 11 | 10 | 11 | 6 | Recebe o dobro da cura de habilidades. Começa com Cura. |
| blacksmith / Ferreiro | 10 | 10 | 9 | 10 | 8 | Sacrifica equipamentos para ressortear um atributo extra de outro item. |
| scholar / Estudioso | 9 | 10 | 9 | 12 | 7 | Pode equipar uma sexta habilidade. |
| monk / Monge | 9 | 9 | 12 | 8 | 6 | Adia dano por até 4 s. Recuperação elimina primeiro o dano pendente. |
| accumulator / Acumulador | 8 | 11 | 9 | 10 | 7 | Cada repetição nos equipamentos concede +20% de potência ou −20% de recarga à habilidade, conforme a categoria. |
| elementalist / Elementalista | 9 | 11 | 10 | 10 | 5 | Dobra as resistências elementais dos equipamentos. Suas resistências elementais nunca ficam negativas. |
| alchemist / Alquimista | 6 | 12 | 10 | 10 | 8 | Ataques básicos aplicam veneno acumulável em até 3 níveis. Começa com Frasco Venenoso. |

Alquimista acrescenta 30 de resistência a veneno; demais classes não dão resistência numérica direta. Curandeiro começa com Cura, Alquimista com Frasco. Berserker usa a proporção perdida do recurso vital, até +50% de dano, sem multiplicar cura. Elementalista elimina negativos de origem antes dos equipamentos, dobra as resistências elementais dos equipamentos, e limita efetivas a 0–75 mesmo após debuff. Não dobra Armadura.

Acumulador conta repetições adicionais da mesma habilidade nos itens equipados, inclusive sétimo slot do Goblin. Origem racial/classe e itens na mochila não contam. Monge e Fantasma têm regras especiais nas páginas de recursos/combate. Estudioso usa seis slots/tecla 6.

## Títulos e aparências

Trinta títulos são definidos em `titleCatalog`; efeitos podem alterar atributos, recursos ou dano por família/tipo. O título selecionado é copiado para a partida e não troca no meio dela. Bônus de dano são posteriores à defesa. Lista completa consultável no código e na tela de títulos; faixas e persistência estão na página de progressão.

`characterAppearance` substitui apenas o visual: Robô/Anomalia/Boneco usam Humano; Estudioso/Monge/Acumulador usam roupa própria no visual Humano e Aventureiro nas demais raças. Não troca passiva/tabela mecânica. Dez classes humanas e Goblin/Aventureiro da Frente3 estão integrados; corpos próprios das três raças novas e animações de nove roupas Goblin seguem pendentes. Ver [arte](13-arte-e-animacao.md).

## Exemplo

Dragão/Guardião: 10 Força, 13 Poder, 11 Vigor, 5 Vontade e 13 Armadura antes de título/equipamentos. Tem Sopro racial, sem uma habilidade obrigatória de Guardião. Valores iniciais não constituem prova de equilíbrio de runs.

## Dependências e combinações relevantes

Raça e classe são fixadas na criação da run. Equipamento, pontos e título inicial alteram valores, mas não trocam a raça/classe no meio do jogo. Estar selecionável não depende de campos reservados de desbloqueio do perfil.

| Passiva/origem | Lê | Interage com |
| --- | --- | --- |
| Fantasma | Vida teórica + Energia, recurso vital racial | Custos, dano, regen de Energia, Monge, Fúria, baús/coleta e barra cinza |
| Monge | Total, livre, parcelas com prazo | Toda recuperação do recurso correto, custo do Fantasma, dano excedente e camada de neve separada |
| Robô | Acertos básicos e tempo sem acertar | Contador único entre alvos; falhar ou lançar habilidade não adiciona carga |
| Anomalia | Soma crua sorteada de físico/elementos do básico | Sorteio de um tipo final → uma defesa → título compatível com esse tipo |
| Goblin | Raça e item do acessório extra | Aceita anel/colar; atributos, venda, reforja e habilidade iguais aos demais slots |
| Acumulador | Repetições equipadas do mesmo ID | Categoria atual de habilidade; não conta origem fixa ou mochila como repetição |
| Elementalista | Resistência inicial e contribuição equipada | Zera negativo de origem antes de itens; dobra elementos equipados; piso final 0/teto 75. Não dobra resistências concedidas por título nem Armadura |
| Curandeiro / Vampiro | Cura de habilidade / regen de Vida, respectivamente | Modificadores diferentes; não multiplicam a reserva de Energia do Fantasma |

Fúria usa o **total atual** do recurso vital na proporção perdida. A aparência dos três novos tipos de raça e das três novas classes é provisória, mas suas mecânicas estão ativas. Uma nova roupa da Frente 3 para Humano/Guardião não refaz Guardião de todas as raças.

Os 30 títulos, seus efeitos e os alvos efetivos estão em [catálogos ativos](CATALOGOS_ATIVOS.md). Nos cinco bônus antigos, “família” no texto aponta para o tipo específico original: Quebra-ossos melhora skeleton, não skeleton-skull nem todos undead. Não ampliar silenciosamente o bônus ao integrar variantes.

## Fontes e cobertura disponível

- [character-rules.js](../../character-rules.js): raceDefinitions, classDefinitions e passivas.
- [game.js](../../game.js): initialCharacterStats, initialFixedAbilities e updateCharacter.
- [gameplay-art.js](../../gameplay-art.js): characterAppearance.
- [titles.js](../../titles.js): titleCatalog, statsWithTitle e titleDamage.

Testes relacionados (execuções da integração atual discriminadas no parecer): [origens-dez.cjs](../../validation/origens-dez.cjs), [criacao-atributos.cjs](../../validation/criacao-atributos.cjs), [titulos-integracao.cjs](../../validation/titulos-integracao.cjs). Consultar a [bateria vigente](../../validation/README.md) e seus limites; resultados de etapas anteriores não equivalem a novas execuções.
