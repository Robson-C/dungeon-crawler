# Vampiro B Predador — dez classes

## Concluído localmente em 05/12/2026

P-VAMPIRO-DEZ-20261205. O usuário escolheu **B Predador** e já havia confirmado o fluxo completo: três prévias, escolha explícita e dez classes completas, sem nova aprovação por lote. Todas as dez classes estão ativas na Principal. Não houve commit, push, importação, sincronização ou edição da Frente2 nesta tarefa.

Base efetiva: sincronização local de 05/12/2026 mais as entregas posteriores de sprites da Principal; HEAD 76fee4473b5abc149f717949411ddacdc630b4d8 sozinho não representa essa base. Trabalho alheio preservado. A Frente2 tem Robô e Boneco de Neve concluídos na origem e Fantasma em prévias, conforme seu STATUS consultado; nada disso foi importado aqui.

## Identidade e personalidade

Mantidos pele pálida, olhos vermelhos estreitos, presas, orelhas pontudas, cabelo preto e expressão predatória da opção B, com a roupa aprovada de cada classe.

| Classe | Detalhe de identidade |
| --- | --- |
| Aventureiro | Cabelo desalinhado da referência B e expressão hostil |
| Guardião | Laterais do cabelo curtas, cicatriz na sobrancelha e brinco |
| Elementalista | Mechas em crista e pequeno cristal vermelho na testa |
| Alquimista | Óculos com lentes diferentes e cabelo curto irregular |
| Berserker | Juba maior, cicatriz e pequeno entalhe na orelha |
| Curandeiro | Cabelo preso na nuca e broche escuro |
| Ferreiro | Óculos elevados, cabelo curto e fuligem |
| Estudioso | Monóculo, corrente e fita vermelha na nuca |
| Monge | Têmporas raspadas, pequena crista presa e contas |
| Acumulador | Argolas em uma orelha, moeda e cabelo para o lado oposto |

Mestras e identidades congeladas em master.png/master.json e identity.png/identity.json de cada pasta. A aprovação racial está em previews/races/vampire-20261205/selection.json. Arte produzida pela ferramenta integrada imagegen; prompts, referências, recibos e SHA256 estão em assets/characters/vampire-CLASSE/prompts.json e sources/*.json. Sem geração alternativa por CLI/API ou alteração de conta/permissões pelo agente.

## Arquivos e funcionamento

Dez diretórios assets/characters/vampire-CLASSE contêm 70 fontes de animação, dez mestras, atlas, registros, módulos, provas e documentação. Cada classe usa 45 poses em cinco câmeras no atlas principal 2880×1440, mais oito fases laterais em 2560×288. Células 320×288, âncora horizontal 160, apoio 264, escala de jogo 21/236. Câmeras espelhadas compõem oito direções. Armas continuam separadas e usam as 25 artes atuais do jogo.

Foram inseridos somente os dez perfis/factories vampire em gameplay-art.js e vinte imports de registro/módulo em index.html. Seleção, mundo, inventário, HUD e Isca usam esses perfis. Nenhuma regra de atributo, habilidade, inventário, combate, item ou catálogo foi alterada.

Os preparadores tools/prepare-vampire-classes.cjs, prepare-vampire-atlas.cjs, prepare-vampire-lateral.cjs e vampire-grid.cjs apenas recortam, registram, redimensionam uniformemente e empacotam figuras inteiras. A detecção de divisórias transparentes por linha e coluna evita incluir capas de quadros vizinhos. Não são montagens de membros articulados por código.

As 530 posições de mão foram revistas nas pranchas e corrigidas em registration.js. Sugestões automáticas inicialmente marcaram também manga, cintura, mão oposta ou bota; não são a fonte final. Algumas mãos traseiras estão parcialmente ocultas por roupa: o registro acompanha o braço anatômico, sem trocar pela mão oposta ou pé. Alfa em contato, sozinho, não demonstra anatomia. tools/register-vampire-hands.cjs --review produz a prancha vigente sem mudar registros; --suggest substitui medidas e exige nova revisão. O preparador preserva registration.js existente.

## Validação executada na Principal

- node validation/vampire-dez.cjs: dez classes, 26.240 desenhos, 25 armas, oito direções, repouso/corrida/golpe/recuperação e oito fases laterais. Seleção, mundo, inventário, HUD, Isca e atributos reais passaram.
- Fixture anterior à substituição: 90 origens externas e 6.480 poses preservadas. As fixtures históricas não foram regravadas; testes antigos excluem somente raças substituídas posteriormente e cobertas pelas suas próprias fixtures atuais.
- Dezesseis suítes atuais passaram: origens-dez, hud-retrato-camadas (67 retratos únicos), render-recuperacao, isca-controlavel, demon-dez, draconic-dez, skeleton-dez e as nove classes Goblin produzidas nesta máquina.
- Integridade aprovada: 70 fontes copiadas exatamente, dez identidades por hash, vinte atlas com alfa/dimensões/células sem corte de borda, 450 recortes de fonte sem alerta de borda horizontal, 27 scripts com sintaxe válida, 129 imports HTML existentes, sete arquivos de regras/itens/catálogo preservados por SHA256 e git diff --check. As duas guardas de argumento dos preparadores também passaram node --check após o ajuste final.
- Dez WebP de prévia com dezesseis quadros cada, 160 quadros decodificados. Pranchas das dez classes, todas as folhas com mãos, caminhada e golpes foram inspecionadas. Prévia conjunta: previews/races/vampire-dez-20261205/index.html; imagens dez-classes.png, caminhada-lateral.png e golpes-revisao.png.

Limite: testes de DOM/Canvas e inspeção de pranchas, sem playtest ou avaliação temporal em navegador nativo. O navegador interno permanecia indisponível nesta conversa; não foi usado navegador externo nem controle do PC. Fixtures legadas incompatíveis já registradas de Humano/Aventureiro e Gelo100 não foram declaradas corrigidas. O teste antigo demonio.cjs de sete raças/classes não representa a versão vigente e não foi contado.

Evidências privadas em .git/codex-evidence/vampire-dez-20261205: validação completa, regressions.json, integrity.json, medições/correções, planos e tentativas. Evidências portáveis por classe: prompts.json, registration-review.json e previews/races/vampire-CLASSE/validation.json. Não há fontes nem chamadas de geração pendentes.

## Continuidade das interrupções

A primeira etapa completou Aventureiro, Guardião e Elementalista (21/70 fontes), interrompendo com HTTP429 usage_limit_reached. Após o reset informado para 19:53:41 de Brasília, a geração voltou a funcionar. No final do lote ocorreu HTTP401 token_revoked; depois do pedido do usuário para continuar, as três fontes faltantes do Acumulador foram geradas normalmente. As 70 fontes foram preservadas, sem refazer as já salvas. Esses episódios estão resolvidos e não significam pendência atual.

A tarefa fica encerrada localmente. Integração com a Frente2 e publicação dependem dos pedidos próprios já definidos no protocolo. Sem backup integral, stash, troca de branch ou apagamento de histórico; eventual reversão é seletiva dos arquivos desta entrega, preservando os demais trabalhos locais.
