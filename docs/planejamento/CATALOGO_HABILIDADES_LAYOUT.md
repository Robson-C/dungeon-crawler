# Catálogo de habilidades — diagnóstico e plano de correções

> **Implementação autorizada e aplicada em 04/12/2026 — F2-CAT-LAYOUT-IMPL-20261204.** Correções nos originais/derivados de consulta, encaixe integral, nomes e bloco descritivo comum; ver estado/testes/limites em STATUS_FRENTE.md e docs/CATALOGO.md. Fontes/HUD comparados, catálogo local aprovado, composições inspecionadas; sem conferência de navegador nativo ou integração na Principal. O restante deste documento conserva o diagnóstico e a proposta anteriores, sem representar pendência de autorização desta mesma execução.

**Frente 2 — F2-CAT-LAYOUT-20261204 — 04/12/2026.** Levantamento pedido pelo usuário a partir das duas imagens fornecidas. Planejamento concluído; implementação **não iniciada, aguarda aprovação**. Preservar estilo, arte das molduras, formatos, abas, filtros, seis cartões por página e tamanho geral. A proposta corrige identificação, enquadramento e distribuição do conteúdo.

## Base consultada e divisão do trabalho

Worktree dc50/dungeon-crawler, branch codex/chaos-frente-2, HEAD 6ecff3d mais alterações locais. Consultados documentação central, capítulo 11, matriz dos sistemas, protocolo e os três status. Principal mantém responsabilidade pelas mecânicas/evoluções; lote sete de dez concluído, nenhuma em implementação na leitura atual. Frente 3 concluiu módulo isolado do Acumulador. Nenhuma implementação dessas frentes será assumida nesta correção de apresentação.

Esta frente tem dez textos de evolução no catálogo; Principal ainda não recebeu essa entrega. CSS comum da galeria é igual nas duas cópias; as quatro regras de evolução só existem nesta frente. Não copiar arquivos inteiros entre origens. Fonte central: [DOCUMENTACAO.md](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/DOCUMENTACAO.md); [protocolo](C:/Users/robson.colaco/.codex/worktrees/chaos-principal/dungeon-crawler/docs/referencia/COORDENACAO_DE_TRABALHOS.md).

## Problemas e causas verificadas

| Achado | Evidência e causa | Correção proposta |
| --- | --- | --- |
| Sobras de moldura e legenda dentro da própria imagem | Os seis PNGs de Sopro/Gelo/Corrente/Frasco/Duplo/Isca são recortes 290×200 de docs/catalogo-amostras/habilidades.png, feitos por tools/prepare-catalog-art.cjs. Inspeção de Frasco/Isca mostra placa antiga na borda inferior; Isca inclui início de letras. Essa imagem recebe outra placa/nome no DOM. | Parar de usar recortes da composição de interface como ilustração. Usar a arte limpa correspondente ao ícone real; legenda/moldura devem existir só uma vez. Corrigir a preparação para não reintroduzir os recortes. |
| Ícone corta partes do desenho | Tanto cartão quanto retrato usam object-fit:cover em proporções diferentes. Na referência 1672×941, caixa da imagem do cartão é ~301×195; para arte quadrada, cover elimina cerca de 35% da área total. Cura é quadrada 1254×1254, mas a ficha usa caixa ~214×170; também recorta, em menor proporção. A ficha apenas parece mais completa. | Ajustar a arte inteira à área disponível, escala uniforme e enquadramento central consistente; manter fundo existente nos espaços restantes. Não esticar nem cortar o assunto para preencher o retângulo. |
| Arte invade a moldura chanfrada | Imagem é desenhada sobre o fundo do cartão/slot. A máscara da galeria só corta os dois cantos superiores, e o inset fixo não acompanha necessariamente o contorno interno da moldura. O próprio PNG recortado também contém decoração. | Separar área interna da imagem e contorno visível, com recorte dos quatro cantos necessário e moldura acima da ilustração. Medir pelo interior da arte existente; preservar sua silhueta. |
| Nomes parecem fora da placa | Há decoração/texto embutidos nos recortes e uma segunda legenda aplicada por cima/abaixo. A legenda viva tem fonte fixa, padding e nenhum ajuste pela área interna real da placa. Medição com Lora 28: nomes atuais até 239 px numa caixa nominal ~277 px; não confirma que todos os nomes vivos excedam a largura. | Remover a duplicação antes de reduzir fonte. Centralizar nome vivo na área útil da placa, respeitando pontas e bordas; limitar largura e altura pela placa, sem cortar texto. Verificar os onze nomes, especialmente Gancho/Corrente/Orbes. |
| Isca do catálogo é diferente do jogo | Catálogo aponta a assets/catalog/skill-decoy.png (personagem ruivo + cópia); HUD, seletor, tooltip e inventário apontam a assets/abilities/decoy.webp (ilusão espectral com capuz). | Catálogo deve mostrar a mesma identidade visual usada no jogo, reaproveitando seu original limpo em alta resolução. Não substituir o ícone ativo por outro conceito como efeito colateral. |
| Fontes de imagem divergentes em sete habilidades | skillArt seleciona PNGs exclusivos para fire/ice/chain/poison/double/decoy/heal e WebPs do jogo para as outras quatro. Diferença de arquivo não comprova arte errada em todos: Cura é comprovadamente o mesmo original, pois redução 128×128 coincide pixel a pixel com seu WebP. | Inventário único por ID indicando original e derivado. Usar a mesma ilustração limpa para cartão e ficha, correspondente ao HUD. Preservar 128×128 do HUD e usar originais maiores no catálogo, evitando ampliar seus WebPs pequenos. |
| Evoluções longas encostam na borda e dependem de ajuste indireto | Descrição e evolução são parágrafos absolutos independentes. A soma de caracteres decide entre dois layouts; isso não mede linhas/altura reais. A evolução normal pode chegar a 93,7% da altura da página, abaixo do limite interno de 90,5% que o teste impõe somente ao modo compacto. A etapa anterior precisou alongar a frase da Isca para selecionar o modo compacto. | Um bloco descritivo comum, com descrição seguida de requisito/evolução no fluxo normal. Reservar área entre o separador atual e a borda interna; margem e intervalo constantes. Ajustar espaço/fontes de forma moderada e medida, sem eliminar regras do texto, sobrepor, esconder ou usar reticências. |
| A validação anterior não cobre fielmente a apresentação real | catalogo-menu.cjs compõe imagens em Canvas e simula DOM; ele próprio declara não ser motor CSS. Verifica caixas retangulares, mas não sobras de UI dentro das fontes, identidade entre catálogo/HUD ou limites internos de toda moldura. | Manter cobertura útil e acrescentar verificações dirigidas de fontes, máscaras, limite da legenda/bloco e retorno entre fichas. Conferir apresentação real via navegador interno quando disponível; não declarar Canvas como captura nativa. |

## Recursos existentes: não é necessário gerar artes

Os dez originais de ability-icons-production.json estão presentes e medem 1254×1254. Cura tem original limpo em assets/catalog/skill-heal.png, também 1254×1254. Acesso aos arquivos foi conferido; nenhuma fonte foi copiada ou reprocessada nesta etapa.

Proposta: preparar derivados próprios do catálogo a partir desses originais e guardar fontes/proveniência reproduzíveis dentro do projeto, sem alterar o desenho. A Isca usará a ilusão espectral que o jogo já mostra. As outras identidades devem ser conferidas antes da substituição. Uma redução Sharp simples não reproduziu byte/pixel exatamente os dez WebPs anteriores; por isso os arquivos atuais do HUD devem ser preservados, sem regenerá-los incidentalmente. A diferença técnica de codificação/preparo não é prova de conceito visual diferente.

## Ordem de implementação proposta

1. **Fontes e identidade:** verificar as onze artes, substituir apenas referências de catálogo e derivados contaminados/cortados; cartão/ficha usam a mesma fonte limpa. Preparador seletivo, sem reconstruir menu, itens, inimigos ou HUD.
2. **Cartões e retrato:** corrigir área interna, quatro cantos, ordem das camadas e encaixe sem corte. Corrigir nomes/placas depois de remover a decoração duplicada. Sem mudar grade, formatos ou desenhar novas molduras.
3. **Descrição/evolução:** reaproveitar os elementos existentes em um bloco de fluxo comum. Eliminar dependência do limite arbitrário de caracteres; conferir área útil e legibilidade com textos reais de todas as fichas. Se necessário, pequenos ajustes somente no espaço descritivo inferior.
4. **Validação focada e documentação:** seleção/paginação/filtros/ausência de evolução nas Orbes; fontes e limites; comparação das onze fichas. Registrar o que foi validado por código/Canvas e o que dependeu de navegador. Não executar baterias de combate para uma correção visual isolada.

## Arquivos previstos e limites

Prováveis: catalog.js, catalog.css, eventual agrupamento de descrição em index.html, preparador seletivo/fontes/manifesto dos derivados do catálogo, validation/catalogo-menu.cjs e documentação própria. Atualizar tools/prepare-catalog-art.cjs apenas no trecho de habilidades para não restaurar recortes defeituosos; evitar sua execução completa, que escreve outros assets.

Fora do escopo: novas imagens/estilo/formatos, novas habilidades, balanceamento, animações, status/valores, atualização automática das outras worktrees, integração, commit/push. Em particular, preservar abilities.js, game.js, inventory.js, assets/abilities e a regra das evoluções da Principal.

Riscos: perder nitidez ao ampliar ícones 128, trocar conceito aprovado silenciosamente, recolocar bordas/textos pelo preparador antigo, deixar nomes longos fora da área útil ou reduzir a fonte excessivamente. Mitigação: fontes 1254 existentes, identidade do HUD preservada, preparo seletivo e conferência de todas as fichas. Backup seletivo e reversão dos próprios trechos/derivados, após dependências; nunca restaurar arquivos inteiros sobre trabalho concorrente.

## Critérios para considerar corrigido

- Cada habilidade tem a mesma identidade de arte no jogo, no cartão e na ficha; diferença de resolução é permitida.
- Nenhuma imagem contém placa/nome antigos nem cobre os contornos; assunto inteiro visível, com escala uniforme.
- Onze nomes centralizados dentro da placa, com espaço das pontas e sem corte/duplicação.
- Descrição e evolução completas dentro da área interna, em sequência e sem sobreposição; mesmos textos/regras aprovados.
- Conferir duas páginas, quatro filtros e alternância entre textos longos, curtos e Orbes sem evolução; limpar corretamente o bloco ao trocar.
- Avaliar tamanhos de janela usuais (1920×1080 e 1366×768) e uma janela menor compatível com o jogo, sem mudar seu tamanho padrão. Disponibilidade do navegador interno deve ser confirmada na implementação; nenhuma ferramenta de navegador estava exposta nesta etapa. Isso não impede o levantamento estático, mas não permite alegar conferência nativa.

## Validação deste levantamento

Somente leitura de código/arte e cálculos em memória, sem executar preparadores, navegador ou suítes que gravam imagens. Inspecionados fontes de Isca/Cura/Frasco e artes de moldura/placa; medidas nominais com a fonte existente; originais conferidos. Código/arte preservados por hashes na evidência privada. Planejamento não demonstra correção aplicada.
