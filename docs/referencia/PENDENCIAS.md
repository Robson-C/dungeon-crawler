# Pendências e diferenças entre código e plano

> **04/12/2026:** as cinco novas/evoluções, Orbes fora da oferta, aliados e modo de testes estão aplicados e validados localmente na Principal. Ícones provisórios e ausência de playtest/navegador nativo permanecem limites; Cura evoluída continua pendente.

**CONSOLIDADO — 03/12/2026.** Pendências de decisão, execução, validação e integração são distintas. P01 foi corrigido na etapa funcional anterior; esta consolidação não alterou o jogo. [Índice](../../DOCUMENTACAO.md) · [Matriz de estados](ESTADO_DOS_SISTEMAS.md) · [Parecer](REVISAO_FINAL.md).

| ID | Tipo / sistema | Observado | Intenção ou falta de confirmação | Próximo passo / responsabilidade |
| --- | --- | --- | --- | --- |
| P01 | RESOLVIDO / baús — 03/12/2026 | openChest e updateChests agora usam actorAlive(player) | Fantasma vivo abre baús pela Energia; demais regras preservadas | fantasma-baus: dez classes, tempo/liberação única/coleta e quatro bloqueios; baus e coleta-automatica também aprovados. Sem publicação |
| P02 | Implementação planejada / habilidades | quinze habilidades ativas; nove evoluções anteriores e cinco novas implementadas; Orbes retirada da oferta | Cura evoluída e demais revisões numéricas da tabela antiga continuam planejadas | capítulo05 e STATUS são as fontes vigentes; dados informativos da Frente2 não implementam mecânicas |
| P03 | Decisão / amostragem e efeitos | Cinco novas capturam Poder/potência/máximo vital ao lançar e consultam Fúria/defesa no impacto/pulso; Gelo/Frasco/Gancho anteriores têm contratos próprios | amostragem do novo lote resolvida em04/12; detalhes de Cura evoluída permanecem no plano futuro | não uniformizar retroativamente habilidades antigas sem escopo aprovado |
| P04 | INTEGRADO / inimigos; equilíbrio pendente | Principal agora ativa 24 tipos/pool 1–50, importados da Frente 2; cinco perfis preservados e 19 provisórios base 1 | números finais, elementos/habilidades e continuidade 51+ ainda pendentes | conferir testes da integração; balanceamento exige etapa própria |
| P05 | Apresentação / recarga | Tooltip usa Math.floor da recarga efetiva; contador sobre o botão usa Math.ceil do tempo restante e fica vazio ao terminar. Com 0,5 s, mostram 0 s e 1, respectivamente | usuário pediu inteiros para baixo; o contador atual é uma exceção a essa preferência. Limite real continua 0,5 s | exceção documentada; eventual alteração do contador exige escopo próprio. Nenhuma mudança funcional neste ajuste |
| P06 | Validação / interface e arte | preenchimento por leitura e revisão com diagnósticos locais dirigidos; navegador nativo não usado | responsividade, hover/gestos, anatomia e fluidez não comprovados | revisão visual própria quando navegador interno disponível, sem alternativa externa |
| P07 | INTEGRADO / arte; novas origens pendentes | Dez classes humanas e Goblin/Aventureiro da Frente3 ativos na Principal, mundo/seleção/inventário/HUD | corpos próprios de Robô/Anomalia/Boneco e animações de nove roupas Goblin ainda pendentes; roupas estáticas estão aprovadas na origem | não confundir módulo concluído/importado com conceitos sem animação; naturalidade nativa não validada |
| P08 | Balanceamento | números atuais verificáveis; sem simulação de runs nesta tarefa | curva herói→inimigos→itens e dificuldade além 50 ainda não equilibradas | planejar/testar por etapas após sistemas necessários |
| P09 | Planejamento / perfil | perfil só guarda títulos e campos reservados de raças/classes | desbloqueios de origens e recorde persistente não implementados no fluxo lido | definir necessidade antes de nova implementação |
| P10 | RESOLVIDO DOCUMENTALMENTE / avisos históricos | avisos de precedência e matriz atual separam regra ativa do histórico; Cura=Potência e origens implementadas na Principal | snapshots antigos preservados como histórico | não reabrir decisão nem tratá-los como versão do código; reconferir após novas implementações |
| P11 | RESOLVIDA / rotas de dano e Gelo | Desde04/12, básico multicomponente conta uma vez; cada corte/pulso positivo, incluindo passivo do Alquimista, quebra normal ou retira1s da prisão densa | Normal expira/reaplica com estilhaçamento100%P; sem recursão ou recompensa duplicada | Implementado na Principal após confirmação; testes específicos e Frasco atualizados, histórico anterior preservado |
| P12 | Publicação / hospedagem | GitHub master confirmado em 6ecff3d; Principal contém alterações locais não publicadas; não há alvo hospedado conferido | manter ativo local, integrado e publicado como eixos separados | publicação e integração exigem pedido próprio; não declarar produção pelo nome master |
| P13 | Títulos / alvo legado | cinco descrições falam família, mas modificador continua no tipo original, sem ampliar às variantes | comportamento documentado; decidir eventual mudança de regra/texto em escopo próprio | conferir ao integrar pool 24; não transformar integração de arte em ampliação silenciosa do bônus |
| P14 | Texto do catálogo / crescimento | Rodapé ainda diz +1 nos quatro atributos por nível, mas Vigor cresce por floor(nível/2) | A regra efetiva e os testes usam Vigor em níveis pares; descrição de crescimento deve ser revista em escopo próprio | Detectado na composição da integração; nenhuma fórmula alterada |

## Decisões já resolvidas que não devem ser reabertas por cópia antiga

Cura é Potência na Principal, incluindo Acumulador, por decisão posterior registrada no fim do planejamento central. Recarga tem piso operacional 0,5 s no código atual. Vida e sobrevida são distintas. Fantasma não recebe Vida por Cura; custo conserva 1 livre. Isso não decide automaticamente as evoluções futuras.

## Ordem sugerida após esta entrega

Revisão documental concluída em 03/12/2026; P01 corrigido após autorização posterior; P11 registrado. Pool, catálogo e seis artes humanas já foram integrados em 03/12. Próximas tarefas possíveis: fechar bordas da reescrita de habilidades, balancear os perfis inimigos provisórios sobre a base dos heróis, depois itens, e definir futuras aparências. É proposta de dependências, não início de tarefas ou distribuição automática.

## Limitações

As duas imprecisões documentais da revisão final foram corrigidas; P01 foi corrigido em etapa funcional posterior aprovada, com três suítes locais aprovadas. Houve revisão final de conteúdo e diagnósticos locais de lógica/DOM/Canvas, sem teste nativo. Status de outras frentes é leitura pontual: consultar novamente antes de depender deles. Resultado de equilíbrio continua aberto mesmo quando testes funcionais anteriores passaram.

## Lacunas documentais encerradas nesta consolidação

Criadas matriz funcional/arte e listas completas de 75 modelos/30 títulos/24 tipos. Regras/interações e casos de troca, morte, andar, acesso/recarga, perfil e origem foram explicitados nos capítulos. Anotações antigas de “sem implementação” passaram a estar enquadradas como histórico pelo aviso vigente. Isso resolve a navegação e a descrição, não as tarefas futuras listadas acima.
