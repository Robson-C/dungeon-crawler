> **Estado vigente após alteração aprovada — 10/12/2026:** [novas placas e cabeçalho simplificado](../../arte/ranking-placas-20261210/README.md). Título Ranking dentro do painel esquerdo, sem placa grande superior; só Voltar abaixo, Exportar/Importar retirados da interface. APIs e registros do modelo preservados, avisos não indicam mais exportação. Esta entrega supera as descrições/composições anteriores desses controles; demais funcionalidades continuam como documentadas. Aplicado somente na Principal local, sem publicação/sync.

# Recuos do ranking e tamanho comum das telas — 10/12/2026

Estado: **aplicado e validado localmente na Principal**, sem commit/push/sync. Escopo confirmado: afastar conteúdo das molduras, aproximar valores dos rótulos, recolher abas e rolagem e padronizar largura/borda externa das telas de consulta pelo menu. Skill frontend-design usada para preservar a família visual existente. Apenas quatro CSS de runtime foram alterados; HTML, JavaScript, fontes, textos e artes permaneceram intactos.

## Comportamento vigente

- Lista/cabeçalho do ranking: esquerda8,5%, largura19,2%; o conteúdo tem respiro dentro da moldura. A seleção e as colunas/números da lista continuam funcionais.
- Abas: esquerda33,8%, largura57%, em vez de33%/60,3%. A última placa termina antes da borda direita, sem encostar no ornamento.
- Painel direito: esquerda33,8%, largura57%, altura51,5%; lista tem altura50,5%. Ambos deixam margem inferior antes da moldura.
- Atributos e resumo de pontuação: uma grade comum de rótulos/valores usa a largura necessária do texto e dos números, com intervalo1,25em e alinhamento consistente entre linhas. As linhas não empurram o número para a extremidade do painel; fica uma faixa livre à direita. Rótulos longos podem quebrar para preservar os valores.
- Rolagem: trilho transparente, thumb estreito dourado discreto e recuo dentro do painel. WebKit/Blink usa trilho de6px, cantos transparentes e botões ocultos; outros motores recebem scrollbar-width thin e cor compatível. Roda, teclado e arrasto continuam disponíveis. Não criar uma barra pintada falsa sobre a área interativa.

Catálogo e Instruções deixaram de sobrescrever main para1600px/96vw. Todas as telas usam a regra já existente: limite1160px, viewport e altura disponível, com os mesmos ajustes responsivos. Catálogo, Instruções e Ranking agora recebem a borda externa1px #75634a e a sombra existentes no menu/criação. A borda da partida e o menu não foram modificados. As artes de consulta mantêm1672:941 e menu/criação mantêm suas dimensões anteriores: largura/limite são comuns, não se promete altura idêntica entre artes de proporções diferentes nem se estica um cenário para forçar esse resultado.

A faixa externa de idiomas permanece abaixo da tela e não altera a largura ou borda do cenário. Idiomas, seleção/rolagem ao trocar idioma, ícones, dados de partidas e regras são os da entrega anterior.

## Arquivos e validação

`ranking.css` contém os recuos/abas/grade/scrollbar. `catalog.css` e `instructions.css` perderam somente o bloco de ampliação do main; estilos internos de ambas foram preservados. `style.css` recebeu somente a borda/sombra para as três telas. [Isolamento exato e hashes](protection.json):16 arquivos/artes protegidos, inclusive HTML, scripts e dicionários.

Validação executada:

- ranking-idiomas.cjs, idioma-externo-integracao.cjs e ranking-integracao.cjs passaram: sete idiomas/21 abas, troca ao vivo/contexto, run preservada, importação e100 combinações.
- Asserções DOM existentes de instrucoes-tela.cjs executadas em memória com entrada assíncrona e sem decode de artes:7 temas/17 páginas, teclado/foco, abrir/voltar do catálogo, criação/run e perfil preservados. Sem regravar composições históricas nem alegar a bateria visual completa do catálogo.
- [Métricas atuais](layout-metrics.json):294 medições dos controles com fontes locais nos sete idiomas/seis larguras; resumo compacto medido também com números de nove dígitos. As coordenadas de referência deixam recuo esquerdo de cerca24 unidades e abas/painel direito terminando em1518 das1672 unidades da arte. Referências de molduras são aproximações para cálculo, não caixas computadas por navegador.
- Cinco viewports comparados com a regra comum:1920×960→1160px;1280×720→997,5px;1024×768→962,56px;390×844→366,6px;320×540→313,6px. Não são screenshots nem uma avaliação de legibilidade em200px.
- diff-check e manifesto jogável conferidos:918arquivos/167.365.514bytes (+1.074bytes). Não repetido o teste completo de cópia do pacote.

Navegador interno novamente retornou `Local browser access is unavailable for this chat`. Nenhum navegador externo, subagente ou controle do PC foi usado. CSS/scrollbar/foco nativos ainda precisam de conferência pelo usuário; os testes DOM não mostram o desenho real do thumb nem comprovam o desaparecimento visual das setas em cada motor. As composições das etapas anteriores são históricas e não foram reapresentadas como screenshots desta correção.

## Continuidade e reversão

Backup seletivo `codex-backups/ranking-margens-telas-20261210` no Git privado, base b91ced1 mais estado local preservado. Restaurar apenas os quatro CSS desta etapa após conferir alterações posteriores, sem reset de HEAD, sem retirar recursos anteriores e sem apagar dados de perfil/ranking/idioma. Documentação atualizada e reserva encerrada; Frentes2/3 consultadas por leitura, sem edição/sync/mensagens. Sem publicação. Próximo seguro: usuário avaliar o ranking e abrir menu/criação/instruções/catálogo na mesma janela para comparar borda/largura.
