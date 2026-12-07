> **Atualização de execução — 07/12/2026:** usuário aprovou “aplique o planejamento”. Etapas de geração/ligação/testes/pacote aplicadas na Principal local. [Relatório vigente](../desempenho/resolucao-20261207/README.md). Teste visual nativo e rede não realizados por indisponibilidade do navegador interno; avaliação do jogador pendente. Sem publicação/sincronização. O estado inicial de planejamento abaixo registra a autorização anterior.

# Resolução dos personagens — plano de conversão para 50%

**ID:** P-PLANO-RESOLUCAO-20261207. **Responsável pelo planejamento:** Principal. **Data:** 07/12/2026.

**Estado: planejamento documentado; implementação geral não iniciada nem autorizada por este documento.** O pedido atual autoriza organizar o plano. O único código aplicado é o experimento local anterior Humano/Guardião, com F7 e variantes 75%/50%. Publicação, sincronização e execução das etapas abaixo exigem autorização correspondente. Nenhuma tarefa foi enviada às outras frentes.

[Índice central](../../DOCUMENTACAO.md) · [Plano compartilhado](../../PLANEJAMENTO_COMPARTILHADO.md) · [Status da Principal](../../STATUS_FRENTE.md) · [Experimento e evidências](../../previews/humano-guardiao-resolucao-20261207/README.md) · [Medidores F8](../desempenho/README.md)

## 1. Objetivo e limites

Reduzir o peso das animações das 100 combinações raça/classe, conservando tamanho aparente, identidade, poses, velocidade, empunhadura, transparência e comportamento. Usar metade da largura e da altura dos atlas na partida. Preservar imagens estáticas em resolução original para criação, rosto do HUD e apresentação no inventário.

50% nas duas dimensões significa 25% dos pixels, não 50% dos bytes. O arquivo final depende da compressão e do conteúdo. A redução descarta informação visual: não chamar de transformação sem perdas. A proposta é aceitar suavização discreta no tamanho da partida e preservar detalhe onde a imagem é ampliada.

Fora do escopo: reduzir mapas, inimigos, armas, ícones ou efeitos; mudar regras, câmera, resolução do canvas, layout, quantidade de quadros ou tempo das animações; regenerar arte com IA; compactar/remover fontes do Git; implementar Electron, service worker, instalação offline, tela de carregamento ou nova política de carregamento por combinação. Esses trabalhos podem ser avaliados depois, separadamente.

O inventário estático em alta é a recomendação adicional desta análise. Preservar sua aparência atual, inclusive arma e efeitos que já forem exibidos; não retirar comportamento para facilitar a otimização. Se algum consumidor realmente animar o retrato, resolver esse caso antes de mudar sua apresentação.

## 2. Estado real e evidências disponíveis

Base conferida: Principal/master `2fd9537b7205015abacf3ef3f5671ef4d34bf413`, mais alterações locais do experimento. O usuário testou aproximadamente um minuto e não percebeu diferença no Humano/Guardião. Isso é aceitação dessa amostra, não validação das 100 combinações.

| Verificação anterior a este plano | Resultado e limite |
| --- | --- |
| Humano/Guardião, duas folhas | Original 2.262.394 bytes; 50% 607.434 bytes: redução de 73,15%. 75% foi apenas comparação. |
| Teste do renderer, reexecutado na análise final | 7.800 desenhos nas três resoluções, 25 armas, oito direções; 2.600 registros de empunhadura por resolução idênticos; 104 comparações de pixels do modo Original. Canvas e DOM simulados, não navegador nativo. |
| Estrutura das 100 combinações | 99 módulos ativos com 198 folhas, mais duas folhas do Humano/Aventureiro no renderer central. Todas compatíveis com quadros 320×288; não equivale a converter/testar todos os personagens. |
| Comparação adicional | Três poses de Guardião nas dez raças, redimensionadas em memória e vistas em prancha temporária. Identidade legível; ampliação de rosto mostra perda. Não cobre as outras nove roupas por raça nem movimento nativo. |
| Carregamento existente | `createGameplayArt()` ainda instancia as artes de todas as combinações. O F7 adiciona variantes; não produz economia global hoje. |

Medições e estimativas de tamanho usam bases diferentes e não devem ser somadas sem inventário:

- Estimativa discutida do pacote jogável original: **330–360 MiB**. Estimativa com animações em 50% e estáticos em alta: **150–180 MiB**. Ainda não há pacote final medido; menos de 200 MiB é expectativa, não critério garantido.
- Investigação inicial de `createGameplayArt()`: aproximadamente 243,4 MiB em imagens únicas solicitadas, dos quais 226,6 MiB de personagens. Não representa todos os recursos possíveis da partida.
- Reduzir dimensões pela metade reduz em 75% a área decodificada desses atlas. Isso não comprova redução de 75% da RAM total, VRAM ou tempo de carregamento.
- O projeto de desenvolvimento inclui fontes, prévias e histórico; não confundir seus aproximadamente 4 GB de arquivos com a distribuição jogável.
- A amostra F8 enviada pelo usuário, `chaos-crawl-desempenho-2026-12-07T16-24-57-312Z.json`, tem buffer de recursos limitado a 250 entradas. Seus cerca de 10 MB registrados não são o download total. O arquivo está em Downloads no PC de origem; não pressupor disponibilidade em outro PC.

## 3. Solução proposta e contrato dos assets

### Animação da partida

Manter os originais como fontes de desenvolvimento. Gerar derivados com caminhos novos e explícitos, sem sobrescrever fontes e sem depender dos arquivos temporários do F7. Converter mecanicamente com filtro de redução registrado e WebP lossless após o redimensionamento. Não adicionar compressão com perda de cor nesta etapa.

| Material | Original | Derivado da partida |
| --- | --- | --- |
| Quadro lógico | 320×288 | 160×144 pixels de origem |
| Atlas principal, 9×5 quadros | 2880×1440 | 1440×720 |
| Corrida lateral, oito quadros | 2560×288 | 1280×144 |

Conservar as coordenadas lógicas originais das mãos, pivôs, chão e destino. Multiplicar **somente os retângulos de origem** por 0,5, inclusive o recorte que redesenha a mão sobre a arma. Preservar arma na resolução atual, espelhamento, ordem frente/costas, flashes, opacidade do Fantasma e Isca. Não arredondar âncoras fracionárias por conveniência.

Preferir um pequeno contrato de dados/resolução compartilhado, compatível com os módulos existentes. Evitar reestruturar os 100 renderers sem necessidade; o Humano/Aventureiro, desenhado pelo caminho central, precisa de adaptação explícita. Cortes de quadro e margens transparentes devem ser conferidos; se a redução da folha inteira misturar quadros nas bordas, gerar por quadro e remontar com a mesma grade, sem mudar poses.

### Estáticos em alta resolução

Extrair somente os quadros efetivamente usados por cada consumidor, na resolução original. Não reutilizar um atlas completo de vários megabytes para obter um único rosto. Um quadro por combinação só basta se todos os consumidores usarem a mesma pose; o HUD atual desenha uma pose diagonal fixa, que pode diferir da seleção e do inventário.

| Consumidor | Destino proposto | Preservação exigida |
| --- | --- | --- |
| Mundo e Isca | Atlas a 50% | Mesmas direções, poses, arma, tamanho, ritmo e efeitos |
| Seleção de personagem | Imagem estática original adequada à pose atual | Cenário, escala, raça, traje e transparência atuais |
| Rosto do HUD | Recorte/quadro estático original correspondente ao crop atual | Sem ampliar o rosto a partir do atlas reduzido; invalidar cache corretamente |
| Personagem no inventário | Quadro estático original adequado ao desenho atual | Composição com arma e efeitos existentes, se presentes; sem reduzir ícones |
| Prévia de desenvolvimento | Fontes originais, fora do carregamento normal | Comparação e manutenção possíveis sem alterar a distribuição |

Criar manifesto reproduzível com ID raça/classe, fonte, hash da fonte, ferramenta/versão/parâmetros, fator, dimensões, grade, caminhos dos derivados/estáticos e bytes. Resolver poses e crops explicitamente; não depender de substituir strings de caminho em tempo de execução. Preferir scripts estáticos/JS compatíveis com `file://`, sem introduzir fetch de JSON obrigatório que quebre o uso local.

### Carregamento e distribuição

Atualizar referências em HTML, CSS, perfis, factories, HUD e inventário para os derivados/estáticos. Conferir também preload, rotas legadas e fallback: manter um original no disco é correto, baixá-lo inadvertidamente na abertura anula parte da economia.

Não mudar nesta etapa a política de ter todas as combinações disponíveis após carregar o conjunto. Não adicionar dependência de rede no meio da partida. Falha de asset não deve acionar silenciosamente download de atlas original; manter tratamento de erro/retry compatível e impedir quadro vazio ou crop incorreto. Fallback técnico, se necessário, deve ser explícito e medido.

Preparar lista de arquivos jogáveis e dependências transitivas, sem excluir materiais do repositório. Uma distribuição local mínima pode ser copiada a partir dessa lista e testada sem fontes/atlas originais presentes. O repositório e eventualmente a hospedagem ainda podem armazenar os originais: o requisito de economia é não requisitá-los no jogo normal e não incluí-los no pacote jogável mínimo.

Offline: um pacote local completo deve continuar permitindo todas as combinações sem rede. GitHub Pages com cache comum não garante iniciar outra combinação offline. Este plano não cria essa garantia web; PWA/cache persistente/instalador são projetos posteriores. Não apresentar menor tamanho como implementação de suporte offline novo.

## 4. Etapas e entregas

Todas as etapas funcionais abaixo estão **PLANEJADAS**, sem implementação geral iniciada. Se o usuário aprovar o conjunto, executar em sequência com continuidade local; etapas intermediárias não são autorização para publicar versões parciais.

| Etapa | Trabalho | Entrega e condição de avanço |
| --- | --- | --- |
| 1 — Inventário e referência | Reconferir base e reservas; mapear 100 combinações/200 atlas, CSS, poses de retratos, referências legadas e arquivos jogáveis; registrar hashes do estado aprovado | Manifesto inicial, bytes reais da base e matriz de consumidores; nenhuma combinação omitida |
| 2 — Geração reproduzível | Gerar 200 derivados de 50% e os estáticos originais necessários, sem alterar as fontes | Relatório por combinação; grade, transparência, margens, fontes intactas e geração repetível |
| 3 — Ligação completa | Adaptar 99 módulos e caminho Humano/Aventureiro; ligar estáticos ao HUD/seleção/inventário; retirar referências de runtime aos atlas originais | Todas as 100 combinações funcionais; arma/âncoras/efeitos preservados; sem download original disfarçado |
| 4 — Testes e revisão visual | Exercitar matriz de animações/armas e consumidores; corrigir recortes e diferenças indevidas; comparar no tamanho real e ampliado | Relatórios de regressão e pranchas identificadas; limitações de navegador e aceite visual explícitos |
| 5 — Peso e distribuição | Medir manifesto completo, construir cópia jogável mínima de validação, testar dependências/offline local; comparar coletas antes/depois | Total real por categoria, nenhum original necessário, redução medida; separar bytes/RAM/tempo e cache frio/quente |
| 6 — Fechamento local | Desativar imports do F7 experimental, preservar evidências; atualizar documentação; revisar versão exata e próximo passo | Versão completa local pronta para pedido próprio de publicação; sem afirmar que já está no GitHub |

O F7 existente permanece enquanto útil à comparação. A versão final não deve carregar original/75%/50% simultaneamente. Seus materiais de avaliação podem permanecer em previews/validation sem imports na página normal. F8 permanece disponível.

## 5. Arquivos e responsabilidades previstos

- `assets/characters/`: fontes preservadas, novos derivados/estáticos e manifesto; `registration.js` conserva geometria lógica, salvo erro comprovado fora deste escopo que deve ser comunicado.
- `assets/characters/*/renderer.js`: seleção da imagem e coordenadas de origem. Atenção aos módulos personalizados do Goblin e aos efeitos de transparência.
- `gameplay-art.js`: perfis, criação das imagens, Humano/Aventureiro, renderizadores compartilhados e consumidores de retrato.
- `game.js`: `renderHudPortrait`/fluxo equivalente, cache e consumo dos estáticos; sem alterar simulação ou regras.
- `inventory.js` e CSS de inventário/criação, quando forem consumidores das imagens; mapear funções reais na etapa 1 antes de editar.
- `index.html`, `style.css` e demais estilos que referenciem atlas: remover carregamentos antigos/preloads e conectar estáticos; layout preservado.
- `guardian-resolution-test.js`, `.css` e imports: retirar do fluxo normal no fechamento, sem apagar evidências.
- `tools/` e `validation/`: conversor reproduzível, auditoria de assets/referências, testes de render/consumidores e pacote mínimo.
- Documentação: este plano, estado dos sistemas, referência de arte/arquitetura, desempenho, STATUS e revisão operacional.

Principal responde pelo plano. Nenhuma execução foi atribuída automaticamente à Frente 2 ou 3. Antes de iniciar, consultar as cópias reais e identificar se houve novas artes; não converter um snapshot antigo sobre trabalho novo. O manifesto deve detectar fontes alteradas por hash e exigir regeneração do derivado correspondente. A consulta de 07/12 encontrou os registros locais das frentes datados de 04/12; isso não informa mudanças em outros computadores/chats.

## 6. Validação obrigatória da implementação futura

### Integridade e comportamento

- Conferir 100 IDs únicos e todos os 200 atlas ativos, dimensões e número de quadros; assegurar que estéticos não alterem os IDs de gameplay.
- Comparar hashes das fontes e dos arquivos de regras antes/depois. Preservar fixtures históricas; registrar novas referências com procedência.
- Exercitar oito direções, repouso, todas as fases de corrida e golpe, transições andar/parar/atacar, espelhamento e flashes para as 100 combinações. Incluir 25 armas, sobreposição da mão e arma atrás do corpo. Comparar chamadas/âncoras/destinos, não exigir igualdade de pixels entre original e reduzido.
- Testar Isca, Fantasma, efeitos de habilidade existentes, morte/reinício, mudança de andar, troca de arma, inventário e retrato HUD. Verificar opacidade sem dupla aplicação.
- Testar seleção rápida de raça/classe, imagens ainda carregando, falha/retry, caches e retorno de uma combinação a outra. Não deixar uma resposta tardia mostrar a raça anterior.
- Rodar regressões proporcionais de HUD/inventário/origens/arte e regras que toquem os consumidores alterados. Processar imagens por lotes, sem decodificar todas as fontes simultaneamente por conveniência.

### Visual

- Pranchas identificadas das 100 combinações: original/50% no tamanho de jogo, poses e direções relevantes; ampliações separadas para diagnosticar halos e mãos.
- Revisar todas as identidades, incluindo ossos/chifres, transparência, capas, roupas detalhadas e partículas incorporadas ao sprite.
- Seleção, inventário e rosto devem manter detalhe original; comparar pose, crop, escala e arma com a versão anterior.
- Navegador interno quando disponível e teste do jogador: janela comum e máxima, tela com densidade diferente quando houver acesso. Sem navegador externo ou controle do PC. Se faltar validação nativa, registrar a limitação e obter avaliação do jogador; não chamar Canvas de playtest nativo.
- Se uma combinação apresentar perda relevante, interromper sua promoção e avaliar filtro, recorte ou exceção de resolução. Não ativar exceção maior silenciosamente: registrar efeito no tamanho final e solicitar decisão se mudar a proposta.

### Peso, carregamento e execução offline local

- Relatório por categoria: animações, estáticos, armas/itens, inimigos, cenários/interface, código/fontes e total único; usar MiB explicitamente (1.048.576 bytes).
- Registrar bytes originais e novos da mesma lista de recursos; separar pacote completo de arquivos requisitados na abertura/partida. Não contar atlas originais e novos como economia final.
- Auditar referências estáticas e requisições observadas durante menu, seleção, partida, inventário e troca de combinação. Provar ausência de atlas originais no caminho normal, inclusive inicialização legada.
- Testar pacote mínimo sem pasta de fontes e sem atlas originais, a partir de cópia temporária não destrutiva. Verificar todos os caminhos do manifesto e navegação real; nunca apagar os originais para fazer esse teste.
- Comparar frio/quente e amostras F8 em condições equivalentes; garantir completude dos registros de recurso antes de inferir total. Se a instrumentação precisar de alteração material, registrar escopo adicional.
- Não prometer FPS maior: o alvo é peso/decodificação. Não inferir RAM total a partir do heap JS nem somar métricas inclusivas.

## 7. Critérios para considerar concluído

1. Todas as 100 combinações usam animação reduzida, com estáticos em alta onde definido; nenhuma regressão conhecida de recorte, arma, identidade ou fluxo.
2. Fontes originais preservadas e conversão reproduzível por hash/parâmetros.
3. Página normal não carrega os atlas originais nem variantes de teste; conjunto completo não depende deles.
4. Pacote jogável medido, dependências fechadas e estimativas substituídas por números reais. Se exceder 200 MiB, informar composição e motivo antes de sugerir cortes adicionais.
5. Testes executados na versão exata registrados, aceitação visual e limites claramente discriminados.
6. Documentação distingue ativo local, frentes, publicado e planejado. Nenhum commit/push ou sincronização presumido.

## 8. Riscos e reversão

Principais riscos: recorte de mão ainda em escala antiga; rosto usando fonte reduzida; atlas original carregado por referência esquecida; diferenças de transparência/Fantasma; Humano/Aventureiro não coberto pelo adaptador; estéticos de pose errada; fontes alteradas por outra frente; referências a `file://` quebradas por novo carregador.

Antes da implementação, guardar hashes/base e backup seletivo dos arquivos realmente tocados, incluindo as alterações locais já aprovadas. Manter originais e evidências. Reversão: restaurar apenas referências/adaptação de resolução desta tarefa, sem reset/clean e sem restaurar arquivos compartilhados inteiros sobre trabalho posterior. Novos derivados podem permanecer inativos. Testar a volta ao renderer anterior e registrar quais dependências precisam ser revertidas juntas.

Atualização com cache: usar caminhos distintos para derivados e conferir que HTML/JS/imagens publicados pertencem à mesma versão. Não sobrescrever uma imagem com dimensões incompatíveis mantendo a URL esperada pelo renderer anterior. Publicação futura segue fluxo próprio de integração/revisão/testes e não inclui versões preparatórias.

## 9. Continuidade e manutenção

No início de cada etapa aprovada, reservar arquivos/trechos no STATUS da frente responsável; registrar base, autorização, etapas feitas e próximo passo. Ao interromper, manter reserva e evidências, sem declarar otimização concluída. Ao concluir o conjunto, resumir o status vivo e manter os detalhes neste plano/relatório, sem multiplicar fórmulas divergentes.

Para novos personagens ou alterações de arte: gerar derivado e estáticos da fonte atualizada, validar hash/manifesto e repetir os testes afetados; não editar o derivado à mão. Mudanças de enquadramento ou grade exigem revisar âncoras/crops, não apenas redimensionar novamente.

**Próximo passo seguro:** apresentar o conjunto para aprovação de implementação. Este planejamento está acessível na fonte central da Principal; outras worktrees não foram editadas/sincronizadas e podem conservar snapshots antigos. GitHub continua sem este plano até publicação solicitada.
