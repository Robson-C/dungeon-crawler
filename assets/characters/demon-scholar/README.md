# Demônio / Estudioso — A Devastador

P-DEMONIO-DEZ-20261205. Identidade racial aprovada em approved-race.png,identidade desta classe congelada em identity.png/identity.json. Detalhe:One small bronze monocle with short chain over near amber eye,coarse slicked-back black hair,one subtle shaved temple stripe;intense ruthless studious expression.

Fontes inteiras/pré-requisitos/prompts/recibos/cópias exatas em sources,master.json e prompts.json. Atlas principal45poses/5câmeras:2880×1440; lateral8fases:2560×288;células320×288,âncora160,apoio264,escala21/236. Armas separadas,punhos medidos em registration.js,registro revisto em registration-review.json.

Reproduzir: node tools/prepare-demon-classes.cjs prepare scholar;check scholar;integrate scholar(modo após conferência). prepare preserva registration.js existente. Sugestões automáticas de mão em hand-suggestions.json não são fonte final; register-demon-hands --suggest substitui medidas e exige nova revisão; --review apenas produz hands-final.png sem alterar medidas. As sugestões iniciais acertaram punhos/roupas em vários quadros e foram corrigidas manualmente;alfa sozinho não é anatomia.

Teste: node validation/demon-dez.cjs scholar. Prévia:previews/races/demon-scholar/index.html. Limites/resultados finais em docs/arte/DEMONIO_DEZ_20261205.md; sem playtest nativo.
