# Respiro do Ranking e descida do Catálogo — 11/12/2026

P-RANKING-CATALOGO-RESPIRO-20261211. **Aplicado na Principal, testado localmente; não publicado. Conferência nativa/aceite desta aplicação pendentes.** Escopo confirmado: espaço acima e abaixo do título do Ranking, baixando o início da moldura e preservando a ficha inferior; Catálogo com cabeçalho levemente abaixo; Como jogar exatamente como está, após aceite do usuário na captura em português.

## Interface vigente

- Ranking: novo `assets/ranking/table-background-v3.webp` abre uma faixa de cabeçalho maior. Borda superior próxima de y194 na referência1672×941, em vez de105. Título central no meio dessa faixa, fonteA na escala integral, igual à de Como jogar; deixa de usar a redução95% da tentativa anterior. Em1160px de largura, o conjunto tem cerca29px acima e30px abaixo antes da moldura. Não basta ausência de sobreposição: a folga deve ser visualmente perceptível dos dois lados.
- Resumo em28% da altura, lista em33,3% com26,1% de altura; final da lista continua59,4%. A ficha inferior continua em63%/bottom5%, com mesmos estilos/ícones/atributos/organização e mesmos pixels do fundo. Reduziu a área visível de linhas, mantendo rolagem contínua, ordenação, seleção e todos os registros acessíveis.
- Mensagens de carregamento/gravação/erro saem do cabeçalho e ficam abaixo do resumo, em32,6%. Quando visíveis, a lista começa em38% e usa21,4% de altura; não sobrepõe o aviso. A área prevista comporta duas linhas; as21mensagens atuais medidas cabem emuma.
- Catálogo: somente `#game-catalog-title` recebe top8unidades, aproximadamente5,6px na largura1160. Melhora o alinhamento óptico com os ornamentos pintados; abas, retorno, fundo e conteúdo continuam no mesmo lugar. Texto editável e sete idiomas preservados. Nenhuma edição artística do Catálogo nesta tarefa.
- Como jogar: CSS efetivo, código e arte preservados. A diferença do cabeçalho compartilhado contém apenas seletores específicos de Ranking/Catálogo, comprovada contra o backup. Aceite da captura portuguesa do usuário não equivale a revisão nativa dos demais idiomas.

## Arte e preservação

Imagegen integrado, editando o fundo atual para baixar só a borda superior. Fonte em ranking-edit-source.png; [prompt/proveniência](PROMPT.md). A geração posicionou a borda perto194 em vez dos173 solicitados; o CSS foi ajustado à posição real. Primeiro recorte de260px mostrou uma emenda horizontal na pedra e foi descartado. O resultado final usa o painel superior completo da geração e encontra o original na divisória de bronze y579. `tools/prepare-ranking-header-space.cjs` apenas recorta/compõe/codifica WebP sem perdas; não pinta nem borra a textura por código.

`art.json` comprova zero pixels modificados de y579 para baixo. Fundo original e fonte gerada preservados. Material/estilo e geometria inferior permanecem os da referência; não há novo desenho do herói ou de equipamentos.

## Evidência efetivamente obtida

`preservation.json`:60fontes/fundos protegidos por hash; Como jogar preservado; CSS da tabela/ficha a partir de#ranking-table idêntico. Cinco larguras560/700/984/1160/1672 conferidas para margens do título, resumo e lista; não apenas overflow.

`heading-geometry.json`:14composições/sete idiomas com o mesmo renderizador/fontes da produção; sem interseção opaca entre letras e ornamento, folga até a borda. `catalog-measures.json`:21vistas/sete idiomas/três abas, texto abaixo sem alcançar as abas. `notice-measures.json`:21avisos medidos.

`ranking-idiomas.cjs` passou21vistas/sete idiomas. `ranking-rolagem.cjs` reaproveitado em memória com a altura atual251unidades e caso menor com avisos205, além das respectivas escalas836px;5.000registros, máximo24linhas montadas, início/meio/fim/teclado, seleção/ordem/idioma e snapshots preservados. `scroll-validation.json` e warning-case/scroll-validation.json, sem sobrescrever evidências históricas. Nenhum cálculo de combate foi alterado ou retestado sem vínculo.

Composições completas em ranking/, usando auxiliares existentes de ranking-amostra-visual com coordenadas novas e título real, em memória. São modelos Canvas, não screenshots CSS. PT/DE/ZH e cabeçalho do Catálogo inspecionados; o compositor legado ainda pode omitir glifos iniciais em alguns textos do corpo emDE. Isso limita a evidência do corpo, não constitui prova de erro no jogo nem de revisão visual nativa; os dados/estilos desse corpo não foram alterados. Não promover essas imagens a fixtures nativas aprovadas.

O navegador interno permanece indisponível nesta sequência de tarefas, conforme tentativa registrada na entrega tipográfica anterior. Nenhum navegador externo, controle do PC ou servidor alternativo foi usado. A avaliação nativa desta revisão continua pendente; a captura do usuário foi usada como prova da folga insuficiente da tentativa anterior.

## Continuidade e reversão

Backup12arquivos em codex-backups/ranking-catalogo-respiro-20261211 noGit privado. Restaurar seletivamente ranking.css/screen-header.css e referências correspondentes, após verificar alterações posteriores; não usar reset global. Ficheiros novos/fontes podem permanecer como evidência inativa. Manifesto final e hashes em final-checks.json. Somente Principal, sem subagentes, outras frentes, sincronização, commit ou push.

O padrão CABECALHO/v4 supera a aplicação apertada do Ranking/v3 e registra o aceite da composição do Como jogar. TIPOGRAFIA-TITULO/v1 continua sendo a opçãoA. Ajustes futuros não devem resolver falta de espaço comprimindo título/ornamentos contra topo e moldura.
