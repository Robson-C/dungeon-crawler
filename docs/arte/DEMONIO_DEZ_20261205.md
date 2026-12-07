# Demônio A Devastador — dez classes completas

Tarefa P-DEMONIO-DEZ-20261205. O usuário escolheu A — Devastador na prévia V2 e confirmou com “pode” a produção das dez classes completas. Trabalho concluído e ativo na Principal, sem publicação nem sincronização reversa.

## Resultado e arquivos

Aventureiro, Guardião, Elementalista, Alquimista, Berserker, Curandeiro, Ferreiro, Estudioso, Monge e Acumulador têm arte própria. Mantêm o rosto destrutivo, a pele vermelha, os olhos âmbar, os chifres angulares e o porte aprovado. Os detalhes de personalidade incluem faixa no chifre, runa, óculos, chifre lascado, broche, fuligem, monóculo, contas e argolas. São detalhes visuais; atributos, passivas e equipamentos não mudaram.

Cada diretório assets/characters/demon-CLASSE contém referência racial aprovada, mestra e identidade congelada, fontes, prompts, recibos, atlas, registro das mãos, renderer e README. O Aventureiro reutiliza exatamente a prévia aprovada; as outras nove mestras foram geradas. Animações: 70 folhas ativas e uma repetição de fonte rejeitada, com imagegen integrado. Fontes originais copiadas exatamente e conferidas por SHA256. Prompts reais e papéis das referências estão em master.json e prompts.json de cada classe. Sem CLI/API ou subagentes.

Por classe: atlas principal 2880 ×1440, 45 poses em cinco câmeras; atlas lateral 2560 ×288, oito fases; células 320 ×288, âncora160, apoio264 e escala21/236. As armas são as 25 atuais, desenhadas separadamente. Os20 atlas somam24.251.802 bytes(aproximadamente 23,1 MiB); fontes e mestras ficam offline. Os preparadores recortam, isolam, escalam uniformemente e registram figuras inteiras; não desenham anatomia nem articulam membros por código.

No código compartilhado, apenas dez entradas de additionalCharacterProfiles e dez factories demon em gameplay-art.js, mais vinte scripts demon em index.html. O fallback geral já respeitava perfis demon registrados. Seleção, mundo, inventário, HUD e Isca consomem os novos perfis. Sete arquivos protegidos por hash permaneceram iguais ao início: game.js, abilities.js, character-rules.js, items.js, inventory.js, catalog.js e catalog.css.

## Reprodução e correções

Usar tools/prepare-demon-classes.cjs com os modos prepare, check e integrate, seguidos pelos nomes das classes. prepare preserva registration.js existente. Conferir as mãos e as pranchas antes de integrar; check por alfa sozinho não comprova anatomia.

register-demon-hands.cjs --suggest CLASSE cria sugestões e pode substituir medidas: exige revisão. Vários candidatos iniciais caíram em punhos, cintos ou roupas e foram corrigidos manualmente. As medidas finais estão em registration.js, com relatório/hash em registration-review.json. --review CLASSE apenas gera hands-final.png usando o registro existente. Pranchas ampliadas, seis detalhes finais de mão e desenhos armados complementaram a medição dos 53 pontos por classe.

Acumulador/northeast veio com retângulos cinza no fundo. A fonte foi rejeitada e substituída por northeast-retry.png, escolhida em source-selection.json; o original permanece como proveniência accepted=false. Estudioso/southeast tinha uma divisória global que cortava a transição entre bota e crânio. source-grid.json fixa divisórias775/776 porcoluna; o empacotador próprio usa esses limites. Após o ajuste, o Estudioso foi reempacotado e o teste conjunto repetido.

Na produção, a primeira tentativa de integrar o Aventureiro foi bloqueada pela checagem das mãos. Um teste disparado depois usou o corpo antigo e falhou; não era uma versão aplicada. Após corrigir o registro, passou. Uma substituição textual de coordenada não encontrou a indentação e foi refeita por estrutura. Nenhum desses resultados foi contado como sucesso ou escondido por troca de fixture.

## Validação executada

node validation/demon-dez.cjs passou após a integração e novamente após a correção do Estudioso:26.240 desenhos,25 armas,oito direções,repouso/corrida/golpe/golpe em movimento,45 poses e8 laterais distintos,contato das mãos,alfa,transformações,seleção/inventário/HUD/renderer da Isca,IDs/atributos/slots originais. Cinco slots; seis no Estudioso.

A fixture demon-dez-preservacao.json foi capturada ANTES de integrar e preserva as outras90 origens/6.480 poses. A espada histórica é usada somente nessa comparação; os desenhos funcionais usam as armas atuais.

Passaram15 regressões atuais: origens-dez, hud-retrato-camadas(64 aparências), render-recuperacao, isca-controlavel, draconic-dez, skeleton-dez e nove testes Goblin. As fixtures antigas não foram reescritas. Esses testes excluem apenas demon, intencionalmente substituído e coberto pela nova fixture90. Dragão preserva70 origens; Esqueleto80; Goblins61–69. O teste novo preserva todos os Goblins, Dragões e Esqueletos atuais.

Integridade aprovada:70 fontes ativas exatas, dez identidades/mestras,20 atlas sem cortes nas células,450 recortes de origem sem corte vertical,27 scripts/109 referênciasHTML,sete regras protegidas e diff-check. Conferidos dez WebP animados de16 quadros. Inspecionadas as pranchas de fontes/mãos, visão conjunta das dez classes,80 fases laterais armadas, preparação/continuação/recuperação de golpes em três câmeras e dez retratos.

O runner digitou demon.cjs, inexistente, por engano. Em seguida foi executado o teste histórico demonio.cjs, que falha de imediato por exigir sete raças/sete classes; o próprio HEAD76fee44 játemdezraças. Não foi contado como aprovação nem tratado como regressão criada pelos sprites. As falhas visuais históricas Human/Adventurer e Ice100 não foram repetidas ou declaradas corrigidas.

Limites: testes em Canvas/DOM simulado; sem novo navegador/playtest nativo ou prova de naturalidade perfeita numa partida longa. A indisponibilidade anterior do navegador interno continua registrada, sem alternativa externa. Pranchas e prévias são composições do renderer, não screenshots nativos.

## Entrega e coordenação

Prévia conjunta: previews/races/demon-dez-20261205/index.html. Arte e prompts por classe: assets/characters/demon-CLASSE/prompts.json. PNG/WebP por classe: previews/races/demon-CLASSE. Evidências privadas em .git/codex-evidence/demon-dez-20261205, incluindo planos, resultados, hashes, pranchas e correções.

Reserva de produção encerrada; nenhuma próxima raça assumida. A Frente2 está com Snowman concluído localmente e Robô A em produção, conforme STATUS consultado; nada disso foi importado aqui. Integração futura deve combinar somente registros e scripts respectivos pela base efetiva sincronizada de05/12/2026, incluindo arquivos locais. A tarefa não avançou a base comum nem publicou. Sem edição da outra worktree, commit/push, stash, reset ou backup integral. Reversão seletiva após conferir dependências e preservar trabalho alheio.
