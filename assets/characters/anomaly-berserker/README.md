# Anomalia / Berserker — C Núcleo caótico

P-ANOMALIA-DEZ-20261205. Identidade racial aprovada em approved-race.png,identidade desta classe congelada em identity.png/identity.json. Detalhe:Wilder larger swept-back jagged crown with long solid ridges,one split notch through near ridge,fiery copper currents stronger at near cheek;wide tense brow and clenchedmouth,fully VIOLET elemental arms,never flesh/red demon muscle.

Fontes inteiras/pré-requisitos/prompts/recibos/cópias exatas em sources,master.json e prompts.json. Atlas principal45poses/5câmeras:2880×1440; lateral8fases:2560×288;células320×288,âncora160,apoio264,escala21/236. Armas separadas,punhos medidos em registration.js,registro revisto em registration-review.json.

Reproduzir: node tools/prepare-anomaly-classes.cjs prepare berserker;check berserker;integrate berserker(modo após conferência). prepare preserva registration.js existente. Sugestões automáticas de mão em hand-suggestions.json não são fonte final; register-anomaly-hands --suggest substitui medidas e exige nova revisão; --review apenas produz hands-final.png sem alterar medidas. As sugestões iniciais acertaram punhos/roupas em vários quadros e foram corrigidas manualmente;alfa sozinho não é anatomia.

Teste: node validation/anomaly-dez.cjs berserker. Prévia:previews/races/anomaly-berserker/index.html. Limites/resultados finais em docs/arte/ANOMALIA_DEZ_20261205.md; sem playtest nativo.
