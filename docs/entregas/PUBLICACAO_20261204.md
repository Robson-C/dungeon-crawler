# Entrega consolidada — 04/12/2026

## Estado

**PUBLICADO NO GITHUB em04/12/2026.** Commit de código, artes e documentação: [`b0c4e23`](https://github.com/Robson-C/dungeon-crawler/commit/b0c4e23ad73081872c4a1482beafbb5d8d5b970f). Push concluído e `git ls-remote origin refs/heads/master` confirmou o mesmo SHA da versão local validada. Este registro posterior altera apenas documentação; nenhuma implantação de site hospedado é parte desta entrega.

## Conteúdo

- Regras e interações da Principal: dez raças/dez classes, recursos/passivas/reforja, quinze habilidades e quatorze evoluções aos 50 Poder; Cura normal ativa e sua evolução ainda planejada.
- Cinco habilidades novas: Bola de Neve, Aura de Fogo, Veneno de Fraqueza, Raiva e Controle Mental; ícones provisórios e modo opcional de testes documentados.
- Pool de24tipos até o andar50;75modelos de itens/25armas; catálogo completo com ícones e paginação final F2-ICONES-PAGINACAO.
- Artes humanas completas integradas e Goblin/Aventureiro ativo em criação/mundo/inventário/HUD. Retrato alinhado ao fechamento da Frente3. Os outros nove trajes Goblin continuam referências estáticas aprovadas, incluídas para continuidade, sem ativação automática.
- Documentação dos14sistemas, planejamento, decisões, regras de edição, status, snapshots históricos das frentes e guia para outro computador.

## Verificação desta candidata

Doze suítes aprovadas: catálogo, Goblin, HUD, preservação visual/integração,100origens, criação, cinco habilidades, Controle Mental, combinações item/habilidade, pool50, retratos e integração funcional. Sintaxe de158scripts aprovada; diff-check, arquivos locais referenciados e links da documentação de retomada conferidos. [Resultados e hashes](VALIDACAO_20261204.json).

A bateria anterior de integração teve41suítes aprovadas; nesta publicação foram repetidos consumidores alterados e regressões de interação, não se declara repetição integral da bateria antiga. A primeira tentativa do teste do catálogo verificou largura de texto oculto para uma habilidade nova; corrigida a condição de visibilidade do próprio teste. Nenhum dano, custo, recarga ou passiva foi modificado nesta publicação.

Composição Canvas do catálogo inspecionada. Navegador nativo indisponível; Canvas/DOM simulado não prova layout nativo, fluidez artística ou equilíbrio de uma run. Backups/logs brutos permanecem no Git privado da máquina de origem; este relatório e fixtures acompanham o repositório.

## Retomada e reversão

Consultar [CONTINUAR_EM_OUTRO_PC.md](../../CONTINUAR_EM_OUTRO_PC.md) e [AGENTS.md](../../AGENTS.md). Frentes2/3 não receberam sincronização reversa e não são recriadas pelo pull; snapshots não são reservas vivas. A master integrada é a referência em casa.

Backup seletivo e manifesto anteriores em `.git/codex-backups/publicacao-completa-20261204`, evidências em `.git/codex-evidence/publicacao-completa-20261204`. Preservado todo trabalho anterior e as worktrees de origem. Eventual reversão posterior deve ser seletiva ou por novo commit, após conferir dependências; sem force-push, reset/clean ou substituição de trabalho novo por backups integrais.
