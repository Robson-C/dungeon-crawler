# Criação: remoção do ornamento e resolução do texto

P-CRIACAO-ORNAMENTO-RESOLUCAO-20261212. Usuário confirmou em 12/12/2026 o escopo de retirar o detalhe abaixo de Criar personagem e melhorar a resolução do texto. [Captura recebida](reference-reported.png) documenta a aplicação anterior e motivou nova revisão; não constitui aceite da nitidez. Aplicado/testado somente na Principal, sobre 1439160 e entregas locais anteriores. Sem integração, commit ou publicação.

## Alterações

O editor de imagens integrado removeu o losango e a linha decorativa inferior, reconstruindo pedra/borda simples e a caverna onde o losango se projetava. [Ferramenta de preparo](../../../tools/prepare-creation-header.cjs) aplica somente o retângulo x640/y64, 392×35, à imagem anterior e exporta `background-v2.webp` lossless. **1.559.012 pixels fora da região são idênticos**, inclusive atributos, altar, cenário e restante da placa. Fonte anterior preservada; mestra gerada e [proveniência/hashes](../../../assets/creation-localized/header-no-ornament.json) acompanham o derivado. `index.html` mudou apenas a referência do fundo.

Em [screen-headers.js](../../../screen-headers.js), somente `character-title` passa a renderizar pelo tamanho medido e por `devicePixelRatio`. O Canvas recebe dimensões físicas arredondadas correspondentes à área que efetivamente cabe no cabeçalho. Mantém a fonte, acabamento, posição, texto acessível/editável e amostragem normal. Recalcula ao abrir a tela, redimensionar ou mudar a densidade; tamanho físico inalterado reutiliza o Canvas. Se a tela estiver oculta/sem tamanho válido, mantém raster provisório e mede novamente ao aparecer. Observadores/listener são liberados no encerramento do componente.

Os demais cabeçalhos conservam seu comportamento e renderização anteriores. `creation.css` inteiro permaneceu intacto nesta tarefa: alinhamento dos atributos e borda dourada do Entrar preservados. Nenhuma regra, origem, título, habilidade ou arquivo da Frente 2 foi alterado/importado. A origem externa continua com suas entregas próprias de painel/habilidades/Andar.

## Evidências

| Verificação executada | Resultado |
| --- | --- |
| `node validation/criacao-resolucao.cjs` | 63 casos: sete idiomas × três larguras (925/1.160/1.672) × densidades 1/1,25/2. Canvas com dimensões físicas esperadas, texto íntegro, sem recorte; ocultar/reabrir, resize, mudança apenas de densidade, cache e encerramento dos observadores. Outros 21 cabeçalhos idênticos por hash. Pixels externos à edição exatos. [Resultado](resolution.json). |
| `node validation/criacao-layout.cjs` | 1.449 medidas aprovadas. Compositor usa o fundo ativo do HTML e a resolução atual; saídas novas nesta pasta. [Resultado](layout.json). |
| `criacao-idiomas.cjs`, saída redirecionada em memória | Sete idiomas, escolhas/perfil/atributos/partida preservados, títulos e seletores funcionando. [Resultado](functional.json). |
| Preservação/sintaxe | Oito arquivos protegidos por hash, incluindo CSS, lettering, regras e Entrar. HTML alterado somente na referência da imagem. Quatro scripts com sintaxe aprovada. [Resultado](preservation.json). |

Composições do cabeçalho: [PT](header-pt-BR.png), [EN](header-en.png), [ES](header-es.png), [RU](header-ru.png), [ZH](header-zh-CN.png), [DE](header-de.png), [FR](header-fr.png). PT/EN e a arte recomposta foram inspecionadas; demais idiomas renderizados/medidos. [Composição geral PT](creation-pt-BR.png). Evidências anteriores preservadas em suas pastas.

**Limitação:** tamanhos/densidades e eventos foram injetados nos testes, usando fontes e Canvas reais. Não são medições/capturas CSS de navegador. O navegador interno continua bloqueando a página local; não houve contorno. O harness funcional usa fallback pela ausência de FontFaceSet. Nitidez da aplicação, resize/DPR nativos e aceite visual permanecem pendentes. Referência de fonte mantida; esta tarefa não altera o padrão das outras telas nem declara conformidade visual global.

Reserva encerrada. Próximo: avaliar esta Principal na tela real. A base comum privada e a Frente 2 permanecem intactas. Para refazer a arte, conservar a cadeia `background.webp` → preparo localizado → `background-v2.webp`; não substituir mestras/recibos históricos silenciosamente. Reversão deve conciliar a referência do fundo e os trechos de resolução/observadores, preservando traduções, alinhamento e dourado anteriores. Publicação/sincronização exigem pedido próprio.
