# Dragão / Aventureiro — três prévias

P-DRAGAO-PREVIA3-20261205, Principal. Usuário aprovou com pode três propostas estáticas no estilo já aprovado, comparáveis em roupa/pose/escala, variando focinho/chifres/proporções. C — Robusto aprovada como base visual em05/12/2026 pela resposta c. PRÉVIA SOMENTE, não aplicada. Registro exato/hash em selection.json. Jogo atual, animações, atributos e bônus preservados.

- A Equilibrado: focinho médio, chifres médios curvos e corpo equilibrado. Fonte a-equilibrado.png.
- B Esguio: focinho alongado, chifres finos compridos e silhueta estreita. Fonte b-esguio.png.
- C Robusto: focinho curto/largo, chifres grossos e corpo mais largo. Fonte c-robusto.png.

Três chamadas imagegen integrado, fontes transparentes originais copiadas sem modificar os pixels. prompts.json registra pedidos completos, referências e originais. Paleta cobre/vermelho com chifres marfim, olhos âmbar e traje Aventureiro verde/marrom/capa ferrugem. Sem arma pintada, asas ou cauda extra. Originais preservados no diretório padrão da ferramenta; cópias e hashes conferidos.

Referências locais em references: humano extraído como célula inteira da primeira pose southeast atual de assets/characters/explorer/sources/southeast.png; Goblin/Aventureiro aprovado como acabamento; Draconic atual apenas para identidade/paleta. A antiga proposta humana citada no README do Explorador não existe neste checkout; não se recriou a arte ausente por código.

comparacao.png1536×1060 mostra as três figuras a670px de altura ocupada, alinhadas pelos pés, com derivados112/56px abaixo. Pequenas imagens simulam legibilidade, não são screenshots do jogo. O espaço livre é normalizado na composição; fonte B tem11px acima da silhueta opaca e não toca a borda. Nenhum desenho/regeneração extra foi necessário para o enquadramento. A primeira composição usou putImageData direto e substituiu o fundo pela transparência dos recortes; corrigida para camada intermediária e drawImage antes da entrega. Fontes intactas.

Reproduzir com node previews/races/dragon-20261205/make-preview.cjs. O script só mede alpha, recorta, escala uniformemente e dispõe imagens/textos. Não desenha anatomia nem apaga/repinta detalhes. validation.json contém resolução, limites ocupados, margens, alpha e hashes. As fontes são maiores que as saídas, sem ampliação. Inspeção visual realizada das três fontes e da prancha final; anatomia/preferência estética aguardam avaliação do usuário.

Sem teste de gameplay/navegador nesta prévia estática, sem mudança do jogo ativo, backup integral/stash, commit/push ou edição da Frente2. Evidências adicionais no Git privado codex-evidence/previa-dragao-20261205. Reversão seletiva deste diretório novo e dos registros documentais da tarefa após conferir dependências posteriores. Escolha visual concluída: C — Robusto. Adaptação de classes/produção de animações são etapas próprias, ainda não iniciadas.
