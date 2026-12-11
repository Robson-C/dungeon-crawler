> **Atualização de11/12/2026:** este relatório registra a versão anterior nos trechos de paginação, ficha completa e scroll interno do loadout. A [entrega vigente](../rolagem-20261211/README.md) remove esses fluxos, mantém tooltips imediatos no resumo e fixa as duas fileiras. Resultados antigos permanecem históricos; não certificam a nova rolagem.

# Tooltips do jogo no ranking — 11/12/2026

**Estado:** aplicado e validado localmente na Principal/master. Não sincronizado às Frentes 2/3 nem publicado. A conferência nativa desta entrega ficou bloqueada: o navegador interno recusou o protocolo `file:`. Não foi usado outro navegador, controle do PC ou servidor como contorno.

Autorização: “confirmo, pode aplicar os tooltips do jogo no ranking, abrindo imediatamente ao passar o mouse nos equipamentos e habilidades”. Escopo limitado à apresentação do ranking e reutilização da apresentação já existente; sem alteração de combate, persistência, pontuação, amostras ou artes.

## Comportamento ativo

- Passar o mouse ou focar um equipamento/habilidade abre imediatamente o cartão; não há temporizador de abertura nem atributo `title` nativo nesses ícones.
- Equipamento mostra a arte atual, nome, nível, cor da raridade e **linhas de status salvas**; a habilidade concedida aparece com ícone e nome. Os símbolos metálicos dos atributos são os mesmos do inventário. Dados desconhecidos antigos continuam texto, sem inferir ou gerar atributos.
- Habilidade mostra o mesmo material, estrutura, ícone, tipo, descrição, Energia, recarga, potência e evolução em laranja do jogo. Poder a partir de 50 usa a evolução vigente. Cura considera Curandeiro/Fantasma; Acumulador considera as concessões repetidas nos equipamentos registrados.
- O resumo inferior e as linhas da ficha completa possuem a inspeção por mouse/foco. Clicar continua abrindo a ficha completa; slots vazios não inventam tooltips.
- Sair do ícone, perder foco, pressionar Escape, clicar, rolar ou perder o foco da janela fecha o cartão. Trocar registro, ordem, página ou idioma e abrir/fechar ficha/ranking também o fecha. Redimensionamento reposiciona o cartão dentro da janela.
- Os cartões são elementos fixos fora do painel recortado do ranking. Usam `role="tooltip"` e `aria-describedby`, sem botões de reforja ou manipulação dos itens históricos.
- Português, inglês, espanhol, russo, chinês simplificado, alemão e francês. Textos continuam separados das imagens; as traduções não regravam snapshots. A fonte chinesa adicional é local e incorporada ao CSS, sem baixar fontes durante o jogo. Revisão editorial por falantes nativos permanece futura.

## Dados históricos: alcance exato

O item é exibido com seus valores registrados, sem consultar os atributos atuais do catálogo para recriá-lo. A arte/nome localizado são resolvidos pelos IDs/nomes conhecidos, conservando fallback textual para conteúdo antigo.

O snapshot grava atributos finais inteiros, itens e IDs de habilidades; **não grava a Vida/Energia corrente, efeitos em andamento ou o resultado numérico de cada habilidade**. O tooltip calcula valores informativos com os atributos finais salvos e as regras atuais do jogo. Não recalcula a build nem muda seus registros. Não aplica um bônus situacional de Vida perdida do Berserker inventado, fraqueza temporária desconhecida ou estado de outra partida aberta. Não é uma reprodução exata de um dano antigo após futuras mudanças de balanceamento. A nota de dano base do jogo continua visível.

## Implementação e manutenção

| Fonte | Responsabilidade |
| --- | --- |
| `abilities.js` / `describeAbilityTooltip` | Modelo comum puro, usado pelo tooltip ao vivo e pelo histórico; parâmetros explícitos de ator/equipamentos/tempo/atalho. Fórmulas e handlers de combate preservados. |
| `inventory.js` / `inventoryStatIcon` | Símbolos metálicos compartilhados; somente a apresentação foi extraída do fechamento da view. Arrastar, venda e reforja preservados. |
| `abilities.css` / `style.css` | Seletores adicionais reutilizam exatamente as declarações existentes dos cartões ao vivo. |
| `ranking-tooltips.js` | Duas instâncias somente leitura, montagem do conteúdo histórico, hover/foco, fechamento e posição. |
| `ranking-tooltip-locales.js` | 67 modelos textuais em seis traduções; português vem do modelo comum. Números capturados do modelo, sem matemática de combate na tradução. |
| `ranking-view.js` / `ranking-translation.js` | Liga ícones/linhas e ciclo de vida; resolve rótulos/atributos/habilidades salvos. |
| `ranking.css` / `index.html` | Tipografia dos sete idiomas, posição acima dos painéis e entrada dos novos scripts/CSS. |

Ao alterar descrições do jogo, atualizar os modelos de tradução e executar o teste de cobertura. Não duplicar fórmulas no ranking nem reconstruir equipamento sorteado a partir do catálogo. Ao adicionar texto chinês, conferir a cobertura das fontes locais.

## Evidências executadas

- [Teste do ranking](validation.json): 84 aberturas imediatas nos sete idiomas, ficha completa, dados imutáveis, posição/bordas/redimensionamento e fechamento. Cobertura de textos base/evoluídos nas 15 habilidades, Cura/Curandeiro/Fantasma e repetição do Acumulador.
- [Entrada real do jogo](live-tooltip.json): 30 cartões das 15 habilidades antes/depois da evolução; resultados conhecidos preservados, inspeção sem mutação, fechamento na morte e ícones/hover do inventário.
- [Equivalência com a versão anterior](model-equivalence.json): 3.000 casos (100 origens × 15 habilidades × 2 níveis de Poder), comparados ao bloco exato anterior guardado no backup. Este é um ensaio isolado, não um playtest.
- [Preservação](preservation.json): handlers de combate e de inventário/reforja/arrastar idênticos; 33 declarações CSS dos cartões ao vivo preservadas.
- [Fontes e medidas](font-layout.json): 343 caracteres cobertos, 210 composições estimadas; fonte chinesa adicional de 74.668 bytes, embutida identicamente no CSS. [Procedência/licença](font-source.json).
- [Prévia Canvas](cards-canvas.png): fontes, ícones e materiais locais, inspecionada como aproximação. **Não é captura do navegador nem prova de CSS/hover nativos.**
- Regressões do ranking/modelo de 5.000 registros, 100 combinações na entrada, 21 vistas traduzidas, idioma externo, menu, carregamento e amostras na entrada real passaram. Resultados/comandos em `test-runs.json`; verificações finais em `final-checks.json`.

## Backup e retomada

Backup seletivo no Git privado desta worktree: `codex-backups/ranking-tooltips-20261211/base.json`. Preserva o estado anterior, inclusive o ranking e demais entregas locais ainda não publicadas. Reversão deve retirar somente os trechos desta tarefa e seus novos arquivos sem sobrescrever trabalho posterior; nunca restaurar toda a worktree ou o jogo a uma base antiga.

Reserva encerrada após testes. Próximo passo: recarregar a cópia local e conferir visualmente os cartões nos ícones do ranking. Publicação e sincronização dependem de pedido próprio.
