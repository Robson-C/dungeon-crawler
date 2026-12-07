# Anomalia C Núcleo caótico — dez classes

## P-ANOMALIA-DEZ-20261205 — concluída localmente em 05/12/2026

O usuário confirmou três prévias e o fluxo completo das dez classes após escolha explícita, sem novo gate por lote. Escolheu C: “c, é oq melhor descreve, caotico”. Fonte exata/hash/autorização em previews/races/anomaly-20261205/selection.json. Dez classes ativas na Principal, sem commit, push, integração, sincronização ou edição da Frente2.

Base efetiva: sincronização local de05/12mais Demônio/Vampiro da Principal. HEAD76fee4473b5abc149f717949411ddacdc630b4d8 sozinho não representa o estado de trabalho. A Frente2 permanece com Fantasma B em produção, Robô/Snowman concluídos na origem, conforme STATUS consultado. Nenhuma dessas entregas foi importada aqui.

## Identidade e classes

Matéria elemental violeta/índigo densa e sólida, correntes internas azuis e acobreadas, olhos e pequeno núcleo branco-dourados, rosto firme e cristas de matéria sobrepostas. A raça não usa pele ou cabelo humano; brilho contido no corpo, roupas opacas e mãos aptas a segurar armas separadas.

| Classe | Personalidade visual |
| --- | --- |
| Aventureiro | Três mechas/cristas coerentes da opção C original |
| Guardião | Crista mais compacta, testa firme e braçadeira na têmpora |
| Elementalista | Crista mais alta/fina e pequeno cristal na testa |
| Alquimista | Crista assimétrica e óculos com lentes diferentes |
| Berserker | Crista maior e irregular, expressão tensa e correntes acobreadas fortes |
| Curandeiro | Cristas baixas em nó na nuca e broche |
| Ferreiro | Crista curta, óculos elevados, fuligem e braçadeira |
| Estudioso | Crista lisa terminando em curva, monóculo e corrente |
| Monge | Laterais lisas, crista estreita presa por cordão e contas |
| Acumulador | Crista com curvas desiguais, moeda e pequeno aro |

As roupas são os dez trajes aprovados, incluindo braços elementais no Berserker. Mestras e identidades foram congeladas antes das animações, com SHA256/recibos em master.json e identity.json por classe.

## Arquivos e integração futura

assets/characters/anomaly-CLASSE contém fontes, mestra/identidade, atlas, registro de mãos, renderer, prompts e provas. Preparadores próprios tools/prepare-anomaly-classes.cjs, prepare-anomaly-atlas.cjs, prepare-anomaly-lateral.cjs, anomaly-grid.cjs e register-anomaly-hands.cjs. Teste validation/anomaly-dez.cjs e fixture anterior à mudança com90origens externas. Prévia conjunta previews/races/anomaly-dez-20261205/index.html; dez-classes.png, caminhada-lateral.png e golpes-revisao.png mostram o render real.

Compartilhados modificados somente nos trechos da raça: dez perfis/factories anomaly em gameplay-art.js, vinte imports registration/renderer em index.html e condição anomalyReady em characterAppearance(). Essa condição resolve a raça real quando o perfil e sua factory estão disponíveis; conserva o fallback humano quando o módulo ainda não existe. Não remove os fallbacks de Robô/Snowman desta cópia. Na futura integração, conciliar anomalyReady com os ready/fallbacks desses módulos na origem e conservar os trechos ghost. HUD77 é a contagem desta cópia, não a contagem futura depois de importar outras raças.

Cada classe: atlas principal2880×1440,45poses/cinco câmeras; lateral2560×288/oito fases, oito direções com espelhamento compartilhado. Células320×288,âncora160,apoio264,escala21/236. Vinte atlas ativos. Armas são as mesmas25 do jogo e permanecem separadas. Seleção/mundo/inventário/HUD/Isca usam os perfis novos; regras raciais/classes, atributos, habilidades, itens e catálogo não foram modificados.

## Produção e correções

Geração integrada imagegen: nove mestras novas mais Aventureiro C exato,72folhas de animação recebidas e70aceitas. Prompts completos, referências e caminhos originais/hashes em prompts.json/sources/*.json por classe; source-selection.json aponta as duas fontes southeast-retry.png escolhidas. Não houve erro de chamada, limite, fallback CLI/API ou alteração de conta/permissões pelo agente.

As fontes iniciais southeast de Alquimista/Ferreiro tinham botas e cristas muito próximas entre linhas: cortes retos incluíam fragmentos vizinhos. Foram rejeitadas e refeitas somente essas duas folhas com divisórias transparentes mais largas; originais e recibos preservados como tentativas, não ativos. As18poses refeitas foram revistas e suas mãos medidas novamente. As outras68fontes não foram regeneradas.

Os preparadores apenas recortam, registram e empacotam poses inteiras com escala uniforme, sem desenhar nem articular membros. As530mãos foram inspecionadas nas folhas marcadas e corrigidas quando necessário. A sugestão automática também encontrou manga/cintura/armadura/mão oposta; não é registro final. Dezenove recortes ampliados e as duas linhas refeitas documentam ajustes. Punhos traseiros parcialmente ocultos são projetados no braço anatômico correto; alfa sozinho não prova anatomia. Registro definitivo em registration.js, hash/revisão em registration-review.json. --review gera prancha sem alterar medidas; --suggest substitui medidas e exige nova revisão. prepare preserva registration.js.

## Validação executada na Principal

- node validation/anomaly-dez.cjs:26.240desenhos/dez classes/25armas/oito direções, repouso/corrida/golpe/recuperação, oito fases laterais e consumidores reais. Atributos/slots preservados.90origens externas e6.480poses preservadas pela fixture capturada antes do runtime.
- Dezessete regressões atuais aprovadas: origens-dez, hud-retrato-camadas (77retratos únicos), render-recuperacao, isca-controlavel, vampire-dez, demon-dez, draconic-dez, skeleton-dez e nove classes Goblin. Fixtures históricas não foram regravadas; testes antigos excluem somente raças substituídas posteriormente, cobertas pelas respectivas fixtures atuais.
- Integridade:70fontes aceitas/cópias originais e dez identidades exatas porhash;20atlas com alfa/dimensões/células sem corte;450recortes de fonte sem alertas de divisória;27scripts com sintaxe válida;149importsHTML existentes;sete arquivos de regras/itens/catálogo preservados porSHA256;git diff --check aprovado. Uma linha vazia excedente na documentação foi corrigida antes do resultado final de integridade.
- Dez WebP com16quadros cada,160quadros decodificados. Inspeção das dez mestras/folhas de mãos/prancha conjunta e ciclos armados de caminhada/golpes. Não há imagem nem chamada de geração pendente.

O lote paralelo teve render-recuperacao e isca-controlavel encerrados com saída1/logs vazios, sem assertiva disponível. A execução paralela foi suspensa somente nos processos desta tarefa; ambas passaram na repetição isolada, sem alteração do código do jogo. Tentativa original preservada em regressions-parallel-attempt.json/logs; demais testes pendentes concluídos sequencialmente. Possível concorrência de recursos, sem diagnóstico conclusivo da causa; não atribuir esses encerramentos a uma falha específica de gameplay. Nenhum processo da Frente2 foi interrompido.

Limites: DOM/Canvas e inspeção de pranchas; sem playtest ou avaliação temporal em navegador nativo. O navegador interno estava indisponível nesta conversa; não houve uso de navegador externo/controle do PC/subagentes. Falhas históricas de fixtures antigas de Humano/Aventureiro/Gelo100 não foram declaradas corrigidas nem testes obsoletos de sete raças contados como aprovados.

Evidências privadas: .git/codex-evidence/anomaly-dez-20261205 (validação completa, regressions.json, integrity.json, medições, planos e tentativas). Evidências portáveis: prompts.json/registration-review.json por classe e previews/races/anomaly-CLASSE/validation.json. Futuro teste pode receber IDs de classes para checagem parcial. Sem backup integral/stash/troca de branch/apagamento de histórico. Eventual reversão é seletiva desta entrega, preservando trabalho alheio. Reserva de produção encerrada; integração/publicação exigem seus pedidos próprios.
