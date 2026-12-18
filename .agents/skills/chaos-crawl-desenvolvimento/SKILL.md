---
name: chaos-crawl-desenvolvimento
description: Orientar alterações e revisões do jogo Chaos Crawl, selecionando documentação, interações e testes existentes conforme o sistema afetado. Usar para interface, regras, conteúdo, arte ou persistência desse projeto; não para outros jogos ou desenvolvimento genérico.
---

# Desenvolvimento do Chaos Crawl

Use esta skill como roteiro de consulta e validação proporcional. As regras do jogo pertencem à documentação e ao código da cópia em trabalho; não mantenha valores, fórmulas ou estados de publicação nesta skill.

## Localizar a fonte certa

Resolva os caminhos abaixo a partir da raiz real do repositório, identificada por `git rev-parse --show-toplevel`, não da pasta desta skill. Confira `DOCUMENTACAO.md` e a identidade Chaos Crawl antes de aplicar. Se não estiver no projeto, peça a localização; não escolha outra worktree por conveniência.

Siga as instruções aplicáveis e as leituras exigidas por `AGENTS.md`. Use `STATUS_FRENTE.md`, a entrada pertinente de `REVISAO_OPERACIONAL.md` e `PLANEJAMENTO_COMPARTILHADO.md` para recuperar escopo e situação. A skill não concede autorização adicional.

Em `DOCUMENTACAO.md`, encontre o capítulo dono e a atualização vigente. Consulte `docs/referencia/ESTADO_DOS_SISTEMAS.md` e `docs/referencia/PENDENCIAS.md` quando a situação funcional importar. Confirme no código carregado por `index.html`: uma descrição no catálogo ou um teste antigo não prova implementação ativa. Se plano e código divergirem, registre a diferença; só corrija dentro do escopo autorizado.

## Selecionar o caminho da tarefa

Leia apenas as referências relevantes, respeitando as consultas obrigatórias do projeto. Os números de capítulos abaixo são os do índice `DOCUMENTACAO.md`.

| Alteração | Consulta e verificação dirigida |
| --- | --- |
| Interface | Capítulo 11, contrato da tela e `DESIGN.md` somente no escopo que ele declara. Para botões, `docs/arte/PADRAO_BOTOES_20261210.md` e decisões posteriores da superfície. Compare com a referência aprovada na mesma escala: dimensões externas e área útil, proporção da arte, texto separado, alinhamento, estados e recortes. Exercite idiomas ativos, nomes longos, vazio/preenchido, foco e tooltips quando afetados. |
| Regras e balanceamento | Capítulos 02–05 e 12 conforme a regra. Rastreie entrada, modificadores, limites, consumo/recuperação e apresentação. Diferencie valor interno de valor exibido. Use `docs/referencia/MAPA_INTERACOES.md` para escolher combinações e casos de borda, sem testar tudo indiscriminadamente. |
| Balanceamento de inimigos | Consulte `docs/referencia/08-inimigos-e-chefes.md`. Identifique o que deve mudar na ficha base, na fórmula de crescimento ou na distribuição. Separe o andar usado no teste do alcance da alteração. Nos andares consecutivos a partir do testado, confira se os atributos do mesmo tipo seguem a ficha e a fórmula previstas. Confira arredondamentos e investigue quedas ou mudanças de resistência antes de aprovar. Verifique chefes e Catálogo quando afetados. |
| Conteúdo | Capítulo dono entre 04–09 e `docs/referencia/CATALOGOS_ATIVOS.md`. Siga o ID desde a definição até obtenção/seleção, efeito e consumidores visuais. Confira catálogo, tooltip, tradução, equipamento e histórico somente onde esse conteúdo participa. Não crie fluxos ausentes para completar uma lista. |
| Arte e carregamento | Capítulo 13 e contratos em `docs/arte/` ou `docs/desempenho/` indicados pelo índice. Verifique consumidores reais: estático versus animação, dimensões/alpha, escala, mãos/arma, direções e arquivos efetivamente carregados. Preserve fontes e fixtures históricas. Peso de arquivo não comprova tempo de carregamento. |
| Persistência | Capítulo 10 e contrato do recurso; ranking usa `docs/ranking/README.md`. Rastreie gravação, leitura, limites, falhas e compatibilidade exigida pelo pedido. Use dados descartáveis para testes, distinguindo snapshots salvos de informações recalculadas. |

## Escolher evidência útil

Consulte `validation/README.md` e o capítulo 14 para localizar testes atuais. Leia os pré-requisitos e efeitos do script antes de executá-lo: alguns geram evidências, dependem de backups privados ou representam versões anteriores. Não instale dependências nem sobrescreva fixtures históricas só para fazê-lo passar.

Escolha primeiro um teste do comportamento alterado e regressões dos consumidores diretamente afetados. Acrescente teste apenas se houver lacuna relevante. Não rode toda a suíte para uma legenda, nem regrave expectativas para encobrir regressão.

Para layout, diferencie inspeção do código, medidas/Canvas e renderização real. Compare o resultado renderizado à referência; proporção matemática correta não certifica textura, relevo ou encaixe visual. Use apenas o navegador permitido pelas instruções. Se indisponível ou bloqueado, registre a conferência visual pendente sem contornar a restrição nem declarar equivalência visual.

Confira a área útil real: a borda pintada de uma moldura não é espaço de texto. Verifique recuos dos dois lados, folga inferior, textos auxiliares, agrupamento de controles e hierarquia do indicador de estado. Não aceite ausência de overflow como prova de legibilidade ou bom espaçamento. Examine o conjunto, incluindo texto sobre cenário e estados desabilitados, na escala em que será usado.

Para padrões visuais, consulte `docs/arte/PADROES_INTERFACE.md`: ele registra a referência aprovada, versão e situação de cada aplicação. Inspecione a imagem realmente usada, inclusive placas incorporadas ao cenário; compartilhar fonte, cor ou proporção não comprova a mesma textura, nitidez ou acabamento. Não substitua a referência por uma aproximação sem informar. Se faltar padrão ou houver conflito entre referências, declare a lacuna e proponha uma referência antes de chamar o componente de padronizado.

Quando o usuário mudar um padrão, atualize o registro e aponte aplicações conhecidas que ficaram divergentes ou não conferidas. Corrija apenas as autorizadas. Em uma revisão geral solicitada, compare as superfícies com as versões atuais e entregue as divergências, em vez de presumir que aprovações antigas ainda valem. Diferencie aprovação da referência, implementação do componente e aceite visual da aplicação. Na entrega visual, identifique a referência usada e informe divergências conhecidas ou ausência de padrão; não esconda essas situações sob um resultado genérico de testes aprovados.

Em telas com idioma selecionável, confira o idioma efetivamente exibido em título, navegação, corpo e mensagens; seleção no menu não comprova tradução da tela. Exercite páginas mais densas e traduções longas. Capturas fornecidas pelo usuário são evidência da renderização mostrada e podem revelar falhas que simulações não cobrem. Separe o resultado funcional do parecer visual; uma parte pendente não deve ser resumida como tela aprovada.

Para números, verifique a fórmula e casos representativos no código/teste; isso não exige navegador por si só. Para balanceamento, simulação confirma a curva calculada, não diversão ou dificuldade de uma partida real.

## Fechar a alteração

Revise o diff contra o escopo, considerando mudanças locais preexistentes. Atualize as fontes donas conforme `docs/referencia/GUIA_PREENCHIMENTO.md` e `docs/referencia/COORDENACAO_DE_TRABALHOS.md`, sem repetir o contrato em vários documentos.

Entregue o que mudou, evidência efetivamente obtida e limitações. Mantenha separados aplicado, validado, integrado e publicado. Melhore este roteiro somente a partir de falhas recorrentes ou ganho observado; não acrescente uma regra universal para cada caso isolado.
