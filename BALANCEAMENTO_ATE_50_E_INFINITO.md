> **P-BALANCEAMENTO-INIMIGOS-20261206 — aplicado e validado na Principal:** 24 perfis completos, cinco bases antigas preservadas e19 provisórios substituídos. Curva linear sobre a base12% Força/Poder,6% Vigor/Vontade,2% Armadura por andar adicional; recursos10×atributo e resistências próprias. Nove verificações,96trajetórias numéricas e integridade passaram; sem playtest nativo, integração/publicação. Pool1–50 e legado51+ preservados; continuidade/endgame pendentes. Regras/tabela/resultados: docs/inimigos/balanceamento-20261206/README.md. Notas anteriores sobre19perfis1 e Vigor nos pares são históricas.

# Chaos Crawl — base até 50 e continuação sem fim

Registrado em 30/11/2026. Direção explícita do usuário: planejar o conteúdo/equilíbrio até o andar 50 e usar essa base para continuar sem limite de andares, sem precisar criar uma família de inimigo nova a cada faixa de atributos. Este documento distingue o ajuste aplicado da proposta futura, que ainda exige escopo e confirmação de suas regras.

## Histórico — ajuste de Vigor aplicado em 30/11, substituído pela curva de 06/12

Vigor do inimigo = Vigor base da família + floor(andar/2). Vida continua Vigor × 10. Bônus de variante entram depois, sem alterar a família. Força, Intelecto, Vontade e Armadura mantêm +1 por nível adicional. Resistências, cadências, XP, quantidade de inimigos e equipamentos não mudaram. A fórmula de regeneração também permanece; sua recuperação absoluta fica menor como consequência do Vigor/Vida menores. O catálogo consulta o mesmo cálculo dos inimigos gerados.

| Esqueleto | Andar 1 | Andar 5 | Andar 15 | Andar 30 | Andar 50 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Vida anterior | 40 | 80 | 180 | 330 | 530 |
| Vida aplicada | 40 | 60 | 110 | 190 | 290 |

Não se cortou a Vida base pela metade. No andar 2, ambas as curvas ainda têm o mesmo bônus +1; a diferença começa no 3, e o aumento ocorre nos pares seguintes. Não há reset ou parada de crescimento no 50. A continuação matemática da fórmula atual não é uma garantia de equilíbrio infinito.

## Referências consultadas

- [Anthony Giovannetti / Mega Crit, GDC 2019 — Metrics Driven Design and Balance](https://www.gdcvault.com/play/1025731): combina uso de métricas com feedback para manter dificuldade e sensação do jogo ao longo dos ajustes. A referência sustenta medir a experiência e comparar escolhas, não uma fórmula universal de Vida.
- [Grinding Gear Games — notas 3.19.0c e planejamento de 21–22/08/2022](https://store.steampowered.com/news/posts/?appids=238960&enddate=1661402363&feed=steam_community_announcements): a equipe tratou crescimento abrupto da dificuldade e sobreposição de bônus de Vida com redução do incremento e transições mais suaves. É um exemplo de ARPG em que o empilhamento de resistência precisava de controle; seus percentuais não foram copiados para Chaos Crawl.
- [Joris Dormans, criador de Unexplored — Designing Dexterity-based Melee Combat for an Action-RPG, 05/07/2016](https://www.gamedeveloper.com/design/designing-dexterity-based-melee-combat-for-an-action-rpg): descreve progressão simples combinada com inimigos e armas que têm forças, fraquezas e ritmos próprios. A referência favorece diferenciar encontros por função/comportamento e combinações, sem exigir modelos novos só para trocar os números.

A recomendação abaixo é uma inferência para este projeto, baseada nessas referências e em seu código; não é uma regra publicada pelos jogos citados.

## O que foi medido

validation/crescimento-vida.cjs verifica 2.505 perfis (cinco famílias, níveis 1–501), pares/ímpares, bases preservadas, atributos não alterados, Energia, resistências e bônus de variantes. Compara a curva antiga e a aplicada em 150 duelos ofensivos isolados: três seeds, dois estilos, cinco andares e cinco famílias. Também executa dez duelos com clique e habilidades reais no loop do jogo, nos andares 1/5/15/30/50.

Para gerar os cenários comparativos, as duas curvas recebem exatamente o mesmo herói/equipamento. Os heróis acumulam XP relativo ao limpar os andares anteriores. Equipamentos vêm de inimigos com chance normal de drop e dos baús da seed, mantendo nível/raridade/extras do jogo. Um seletor simples retém itens com maior utilidade ofensiva, sem garantir uma build ideal. Por nível, distribui um ponto no atributo ofensivo e um em Vigor. O perfil físico usa ataque básico; o mágico é Dracônico/Alquimista, com ataque básico, Sopro e Frasco e consumo/recarga de Energia. Os pulsos de Vida/Energia usam o pulso real de 500ms e os danos de arma usam sua média. Alvos ficam parados, sempre ao alcance e dentro das áreas; o herói é invulnerável. Não há títulos, decisões de esquiva, ataque dos inimigos, navegação, custo de explorar ou teste de sobreviver à partida.

| Andar | Média anterior por alvo | Média com Vigor nos pares |
| --- | ---: | ---: |
| 1 | 2,27s | 2,27s |
| 5 | 3,18s | 2,34s |
| 15 | 4,59s | 2,56s |
| 30 | 5,39s | 2,77s |
| 50 | 9,42s | 3,51s |

São médias da mesma amostra física/mágica, não metas universais ou comprovação de partidas equilibradas. Não houve timeout de 120s nos 150 cenários antigos ou novos; todos os resultados novos foram iguais ou mais rápidos. O andar 1 permaneceu idêntico. O teste real adicional, sem extras ofensivos e usando arma do nível do andar, matou o esqueleto no andar 50 em 9,3s só com básicos ou 4,05s combinando Sopro. Isso mostra por que é necessário separar equipamento, uso de habilidade e estilo antes de concluir que um valor serve para todos.

Dados completos, equipamentos consultados, hipóteses e resultados por família ficam em codex-evidence/vigor-pares-20261130/comparacao.json, no diretório Git desta worktree. O resumo não substitui esses detalhes ou a avaliação de partidas do usuário.

## Por que apenas somar atributos para sempre não resolve

No combate físico atual, o dano após Armadura é dano bruto × 30/(30 + Armadura), com mínimo 1. Sem regeneração e sem alcançar o mínimo, a Vida efetiva contra dano físico é Vida × (1 + Armadura/30). Se Vida e Armadura crescerem linearmente, esse produto cresce aproximadamente de forma quadrática. A regeneração percentual aplicada sobre Vida crescente aumenta mais a exigência de dano por segundo. Não basta acompanhar somente os números de Vida.

Um diagnóstico deliberadamente simples mantém um herói que ganha uma Força por andar, com arma de nível igual ao andar, rolagem média, sem extras/habilidades. Já com a redução aplicada:

| Andar / esqueleto | Vida | Armadura | Regeneração por segundo | DPS básico do herói de referência |
| --- | ---: | ---: | ---: | ---: |
| 50 | 290 | 54 | 11,32 | 41,84 |
| 100 | 540 | 104 | 23,87 | 48,61 |
| 200 | 1.040 | 204 | 52,00 | 53,48 |
| 500 | 2.540 | 504 | 127,00 | 57,14 |

Esse diagnóstico não prevê que todo personagem travará no mesmo andar: extras, dano elemental, habilidades, distribuição de pontos e sorte alteram o resultado. Ele demonstra que a combinação atual pode criar uma barreira para certas builds mesmo se herói e inimigo continuarem recebendo atributos. Não há prova de equilíbrio além do 50 nesta etapa.

## Proposta futura: separar conteúdo e orçamento de combate

1. **Biblioteca de encontros até 50.** Organizar as famílias e futuras variantes por função e por faixas de dez andares: frágeis, resistentes, perigosos de perto, à distância, controle de área. Os modelos visuais não precisam acompanhar cada aumento de atributo. Variantes com o mesmo corpo podem reaproveitar animações e usar comportamento/efeitos para se diferenciar, quando essa expansão for aprovada.
2. **Poder de referência por profundidade.** Definir quanto dano e sobrevivência um personagem com progressão plausível possui nos marcos 1/10/20/30/40/50, usando XP, disponibilidade real de itens e custos de Energia. Medir ao menos físico, mágico e defesa, explorador e quem desce rápido, com equipamentos medianos e bons. A referência é do andar, não uma leitura da build real para aumentar inimigos sempre que o jogador encontra um item forte. Boa combinação deve continuar sendo vantagem.
3. **Orçamentos distintos para resistir e ameaçar.** Ajustar Vida pela quantidade/tempo de golpes pretendidos contra a referência, considerando mitigação e regeneração. Ajustar dano pela quantidade de acertos que o herói de referência pode suportar. Não aplicar o mesmo crescimento a Vida, Armadura, cura e dano por conveniência. A dificuldade deve deixar escolhas e reação, sem confundir combate demorado com combate perigoso.
4. **Controlar mitigação e recuperação antes do infinito.** Estudar uma faixa de mitigação por família ou crescimento com aproximação a um limite, para Armadura não virar um segundo multiplicador infinito de Vida. Estudar quanto do DPS de referência a regeneração pode neutralizar; o teto atual em percentual de Vida não garante isso sozinho. Esses estudos podem exigir separar progresso de Vida e efeito da cura do Vigor. Nenhuma dessas mudanças foi aplicada; fórmulas/limites precisam ser aprovados.
5. **Reutilizar depois do 50 sem reiniciar a dificuldade.** Cada novo bloco de cinquenta andares pode recombinar a biblioteca existente, com curva contínua ancorada no marco 50 e calculada junto da progressão de equipamentos/atributos do herói. O andar 51 não volta aos números do 1 nem recebe um salto arbitrário sobre o 50. Um número de ciclo serve para escolher combinações e aplicar o orçamento global, não para exigir cinquenta inimigos novos a cada ciclo.
6. **Validar os marcos futuros.** Antes de aplicar uma fórmula infinita, testar 50/51/60/100/200/500 e transições de ciclos com várias builds. Confirmar que dano líquido permanece suficiente, que cada família mantém seu papel e que as recompensas/XP acompanham o desafio. Depois, confrontar com partidas completas e ajustar. Uma curva não garante equilíbrio para toda combinação possível ou profundidade ilimitada sem essa manutenção.

## Próxima decisão

A redução inicial aprovada está aplicada e testada. A direção de conteúdo até 50/continuação foi registrada; este documento não autoriza implementar automaticamente uma curva adicional, alterar a Armadura, separar regeneração ou criar variantes. A próxima proposta deve especificar metas de duração/risco, marcos de progressão de itens e a interação Vida × Armadura × cura. Só então fechar números para além do 50, com aprovação do usuário. Sem envio automático de telemetria, serviço externo ou publicação por este plano.
