# Integração Goblin e monitor — 06/12/2026

Tarefa `P-INTEGRACAO-GOBLIN-MONITOR-20261206`, solicitada pelo usuário. Código importado e validado na Principal. A Frente 2 permanece intacta. Sem sincronização reversa, commit ou publicação.

## Entregas e comparação

Comparação com a base efetiva `P-SINCRONIZACAO-20261206`, incluindo os arquivos locais de ambas as cópias, além do HEAD `76fee44`. O levantamento encontrou 423 arquivos alterados exclusivamente na origem, oito divergentes nas duas cópias, 987 alterações exclusivas da Principal e nenhuma exclusão da origem. A documentação de status/revisão tem identidade própria por chat.

As entregas concluídas na origem eram apenas:

- Nove classes Goblin com personalidade: Guardião, Elementalista, Alquimista, Berserker, Curandeiro, Ferreiro, Estudioso, Monge e Acumulador. Aventureiro exato. Incluem fontes, atlas, registros, pranchas, ferramentas e testes.
- Monitor opcional de desempenho/recursos e sua documentação, testes e recibos. Nenhuma otimização acompanha esta entrega.

Os demais arquivos encontrados são documentação de coordenação/arquitetura e evidências desses dois pacotes. Não havia outra funcionalidade concluída escondida na comparação. A mudança concorrente no teste de retratos tinha a mesma intenção nas duas cópias: conferir o caminho registrado da arte, preservando o fallback legado.

## Mesclagem e preservação

Importados 423 arquivos por comparação prévia de SHA256. Em `gameplay-art.js`, substituídos somente nove perfis e nove factories Goblin. Em `index.html`, substituídos os 18 imports dessas classes e acrescentados somente os dois imports do monitor. Desfazer exatamente esses trechos reproduziu os bytes anteriores da Principal antes da gravação. Humano/Dragão, demais raças, 25 armas, regras e o balanceamento atual dos 24 inimigos foram preservados. A nota da curva no catálogo continua em 12%/6%/2% sobre a base.

Antes da troca, foram capturadas separadamente 91 origens da Principal e as nove Goblin da origem, nas versões sem arma, arma atual e arma histórica: 21.600 poses. A nova [fixture composta](../../../validation/fixtures/integracao-goblin-monitor-20261206.json) identifica de qual cópia veio cada referência. Nenhuma fixture histórica foi regravada para aceitar as mudanças de Humano/Dragão ou dos inimigos.

O [recibo](receipt.json) protege 1.406 arquivos da Principal, incluindo todos os assets existentes de Humano/Dragão, regras e hashes exatos do resultado seletivo. Registra também os hashes das 423 entregas da origem. Os testes de preservação foram conciliados com esse recibo/fixture; os recibos históricos da Frente 2 continuam intactos. Os testes de desenho e de funcionamento do monitor foram mantidos.

## Monitor documentado

O [manual de uso e limites](../../desempenho/README.md) foi importado e conferido. **F8** abre e inicia a coleta; F8/Ocultar mantém a coleta escondida; **Parar** encerra os medidores; **ExportarJSON** baixa manualmente os dados. Desligado por padrão, sem rede ou gravação automática. Nova coleta ou recarga perde dados não exportados.

Mede cadência dos quadros, intervalos/percentis, tempos inclusivos das funções, pausas e transições, proxy de entrada até próximo quadro e APIs opcionais de tarefas longas/heap JavaScript. Memória JS é parcial. RAM total, CPU%, GPU e VRAM não são apresentados como medições disponíveis. Não há benchmark real, ganho de desempenho comprovado ou otimização nesta integração.

## Validação e limites

Passaram 11 verificações nesta Principal, discriminadas em [validacao.json](validacao.json) e seus logs: Goblin completo/25armas/100origens, integridade seletiva,63fontes/477células, monitor determinístico e integração on/off,100retratos, inventário contínuo, Isca controlável, recuperação Canvas, catálogo e curva dos inimigos. Inspecionadas localmente as nove identidades e a prancha armada do Guardião. Origem inteira conferida intacta, 6144assets existentes e 32fixtures históricas preservados. Canvas/DOM simulados, pranchas e verificações por hash não substituem uma partida nativa nem uma medição real de desempenho. As evidências originais em `previews/races/goblin-personalidade-20261206` e `docs/desempenho/validacao.json` identificam execuções da Frente 2, não execuções automáticas nesta Principal.

O audit privado e as capturas prévias ficam em `.git/codex-evidence/integracao-goblin-monitor-20261206`. A base comum sincronizada não é avançada por esta importação unilateral. O recibo de entrada privado foi atualizado ao concluir; a outra cópia continua sem as alterações mais recentes da Principal até pedido de sincronização.
