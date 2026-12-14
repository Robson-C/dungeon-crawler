## Próximas otimizações — 07/12/2026

[Planejamento aceito](../planejamento/PROXIMOS_FLUXOS_20261207.md): herói prioritário antes de iniciar, fila automática lenta das demais combinações após30s, cache completo offline, minimapa/retrato armazenados e agrupamento de scripts. Ainda não implementados. A redução50%já existe localmente; armazenamento offline web e limitação de transferência exigem projeto técnico e medição próprios.

> **07/12/2026 — redução aplicada localmente:** [Relatório de personagens a 50%](resolucao-20261207/README.md), 157,41 MiB no pacote temporário, fontes preservadas e estáticos em alta. F8 preservado; sem benchmark nativo/rede/RAM. Sem publicação ou sincronização. Avisos anteriores de otimização não iniciada ficam históricos.

> **Planejamento de otimização — 07/12/2026:** [Sprites a 50% com estáticos em alta](../planejamento/RESOLUCAO_PERSONAGENS_20261207.md). Plano documentado, conversão geral não iniciada. O experimento local F7 adiciona variantes, não reduz o carregamento global. Medição final seguirá os critérios do plano; o monitor F8 e os recibos abaixo são preservados.

# Medidores de desempenho — 06/12/2026

## Ativo nesta Principal — integração06/12/2026

O monitor foi integrado e validado nesta Principal junto do Goblin, preservando Humano/Dragão e o balanceamento atual. [Recibo e testes locais](../integracoes/goblin-monitor-20261206/README.md). Documentação, métricas e limitações da entrega foram conferidas. Os JSON base-medidores/entrega/validacao nesta pasta são recibos originais da Frente2; a integração possui registros próprios e não os regrava. Sem benchmark real, otimização ou publicação.

## Estado e autorização da produção original

F2-MEDIDORES-DESEMPENHO-20261206, concluído na Frente 2. O usuário pediu medidores no navegador para coletar dados durante partidas e comparar depois das otimizações. Base efetiva P-SINCRONIZACAO-20261206 mais Goblin personalizado nesta cópia. Humano/Dragão concluídos na Principal continuam em outra cópia até integração explícita. Não houve otimização, alteração de regra, arte, recursos, relógio, perfil, app Electron, publicação ou edição da Principal.

Arquivos: `performance-monitor.js`, `performance-monitor.css`, dois imports no final do head de `index.html`, testes próprios e documentação. O código principal do jogo e os módulos de habilidades não foram editados; wrappers reversíveis são instalados somente enquanto a coleta está ligada. O painel é opcional, não aparece na abertura normal.

## Uso simples

1. Abra o [index.html desta Principal](../../index.html) no navegador interno para esta cópia. Recarregue se já estava aberto.
2. Desde 12/12/2026, abra o painel com `chaosPerformance.toggle()` no console de desenvolvimento. A primeira abertura inicia a coleta. Dê um nome, como `Antes — PC de casa — teste1`.
3. **Ocultar** esconde o painel, mantendo a coleta. Jogue normalmente.
4. Ao terminar, abra com `chaosPerformance.toggle()`, clique **Parar** e depois **ExportarJSON**. O navegador baixa um arquivo local. Envie esse arquivo neste chat para análise.
5. **Nova coleta** descarta os dados anteriores e inicia outra. Exporte antes. Recarregar/fechar a página também perde a coleta não exportada.

Para identificar uma situação, preencha **Trecho**, como `Combate com veneno`, e clique **Marcar trecho**. Isso acrescenta uma marca, sem mexer na partida. O relatório também separa automaticamente menu, criação, instruções, catálogo, partida, inventário, pausa de nível e fim.

Não há envio automático, servidor, armazenamento persistente ou alteração do perfil. A exportação só acontece no clique. O arquivo contém navegador, dimensões, raça/classe/nível/seed/andar e métricas; não contém cookies, credenciais ou uma gravação da tela. O monitor funciona sem rede e não carrega imagens para tentar estimar RAM.

## Primeiro roteiro de comparação

Faça coletas curtas de aproximadamente 3–5 minutos. Para a primeira linha de base:

- Inicie a coleta no menu, passe por criação e inicie uma partida.
- Explore, entre em combate e use habilidades; marque algo que pareça travar.
- Abra e use o inventário durante a partida.
- Desça alguns andares, se possível, e exporte também quando morrer.

Depois de otimizar, repetir com mesmo navegador, PC, tamanho de janela/zoom, cenário/build e monitor oculto/visível nas mesmas condições. O arquivo registra a seed, mas este instrumento **não força seed, inimigos ou habilidade**, nem adiciona um modo de jogo novo. Partidas diferentes não são um benchmark controlado; repetir várias amostras ajuda a distinguir variação do conteúdo de ganho real. Aplicações pesadas simultâneas e testes de sprites desta máquina também influenciam resultados. Não tratar uma coleta no host ocupado como limite definitivo do jogo.

## O que é medido

| Campo | Significado |
| --- | --- |
| FPS recentes | Cadência das chamadas de desenho do jogo nos últimos5s, em primeiro plano. Não confirma a apresentação física pela GPU. |
| Intervalos/P95/P99/máximo | Distribuição dos intervalos entre quadros. P99 destaca a região lenta; acima50ms conta como um intervalo longo. Não mede causa por si só. |
| JS do jogo | Tempo decorrido dentro da função de quadro. Inclui chamadas de desenho e dos medidores, mas não toda a rasterização/composição assíncrona. **Não é porcentagem de CPU.** |
| Fases | Tempos de simulação, terreno, minimapa, HUD, herói, inimigos, inventário e habilidades. São inclusivos e aninhados: **não somar** simulação+habilidades ou quadro+fases. A unidade de cada fase é chamada, não obrigatoriamente quadro; inimigos podem ter várias chamadas por quadro. |
| Eventos | Duração das chamadas instrumentadas de geração/andar/início/seleção/fim e marcas manuais. Listeners que guardaram uma função antes da instalação podem chamar a referência original; chamadas internas/quadros continuam cobertos. Ausência de evento não prova custo zero. |
| Tarefas longas | API opcional do navegador, tarefas de50ms ou mais no contexto. Não são atribuídas exclusivamente ao jogo. Indisponibilidade é explícita. |
| Entrada até próximo quadro | Tempo entre evento observado e término da próxima chamada do quadro. Proxy de resposta; não é input-to-photon nem tempo até o ataque acertar. |
| MemóriaJS | Amostra1Hz do heapJS legado/opcional `performance.memory`. Parcial/aproximada; **não é RAMtotal nem memória de imagens/VRAM**. Pico é apenas o maior valor amostrado. |
| Recursos/navegação | Resumo das entradas já disponíveis em Performance. Buffer pode estar incompleto; zeros podem ser cache, restrição ou file:. Bytes de resposta não são bytes de imagem decodificada. Tempos de navegação são da abertura inteira, não prova de que todas as artes estavam prontas. |

Trocar de aba, perder foco e a pausa de nível interrompem a série de intervalos, evitando contar esse tempo como travamento do jogo. As transições de andar em primeiro plano continuam observáveis. Quantis usam histogramas de0,5ms; acima1000ms o quantil pode ser `null` por overflow, mantendo máximo real. Eventos limitados aos últimos240, pontos de memória aos últimos120 e janela de FPS a360 intervalos; histogramas acumulam sem guardar cada quadro. Contadores de descartes constam no relatório.

O monitor também tem custo: comparar antes/depois com a mesma instrumentação. Ele atualiza o painel no máximo uma vez por segundo e não cria um segundo loop de animação. Desligado, restaura funções, desliga observer/timer e mantém apenas os atalhos/listeners inertes. **Parar** encerra a coleta; **Ocultar** apenas reduz interferência visual.

## RAM total, CPU% e GPU

Essas medidas **não são expostas de forma confiável ao JavaScript deste jogo Canvas2D**. O painel as declara indisponíveis em vez de usar estimativas como medições. Para complementar uma coleta, o jogador pode anotar a memória/CPU da aba no gerenciador de tarefas do navegador (Chrome/Edge: Shift+Esc) e conferir memóriaGPU/renderização nas ferramentas de desempenho. A memóriaJS do painel não serve para validar a previsão de economia nos atlas.

Fontes técnicas consultadas: [limites de performance.memory](https://developer.mozilla.org/en-US/docs/Web/API/Performance/memory), [tarefas longas](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceLongTaskTiming), [ferramentas de desempenho](https://developer.chrome.com/docs/devtools/performance/reference). GPU/VRAM podem ser compartilhadas entre abas/processos; não somar contadores diferentes como se fossem uma medida única.

## Validação desta entrega

- `node --check performance-monitor.js` — sintaxe.
- `node validation/performance-monitor.cjs` — relógio controlado: FPS, picos, fases, foco/aba/pausa, APIs ausentes, buffers, exportação, isolamento das teclas do painel, preservação de retorno/erro e restauração. Dez arquivos principais protegidos; HTML só recebe os dois imports.
- `node validation/performance-monitor-integracao.cjs` — scripts reais do jogo e DOM/Canvas simulados: mesma partida com medidores ligados/desligados em nove quadros, restauração e indisponibilidade explícita de RAM/GPU. O carregamento de imagens do harness é suprimido **em memória neste teste**, para não decodificar váriosGiB de artes; nenhum arquivo/fixture do harness foi modificado. Não valida arte nem ébenchmark.

Resultados reais em `validacao.json`. A tentativa de acesso ao navegador interno retornou `Local browser access is unavailable for this chat` em06/12/2026. Nenhum navegador externo ou controle do PC foi usado como alternativa. **Não houve playtest nativo nem benchmark real**; os primeiros números reais virão das coletas do jogador.

## Integração e reversão

Importar o módulo/CSS e acrescentar apenas os dois imports ao HTML da Principal, preservando os trechos de sprites das duas frentes. As regras em game.js/abilities.js e demais arquivos principais são intactas por hash (`base-medidores.json`). Não substituir o HTML inteiro. A validação de preservação compara a base desta entrega; após integração ela precisa de recibo da mesclagem, não de regravar expectativas para esconder alterações.

Reverter removendo os dois imports desativa completamente o monitor. Fontes/testes/documentos podem continuar como evidência. Esta entrega não integra automaticamente o Goblin nem traz as novas artes Humano/Dragão da Principal. Não houve commit/push/publicação ou alteração dos metadados da base de integração.
