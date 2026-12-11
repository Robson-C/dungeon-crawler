> **Etapa encerrada:** usuário escolheu A e sua [aplicação nos três cabeçalhos](../tipografia-cabecalhos-a-20261211/README.md) está na Principal local. O conteúdo abaixo preserva a fotografia da prévia, não descreve o runtime atual.

# Prévia de tipografia entalhada — 11/12/2026

P-TIPOGRAFIA-PREVIA-20261211, Principal. **Prévia concluída, aguardando escolha; não aplicada ao jogo.** Autorização: comparar Catálogo, Ranking e Como jogar com a referência enviada, mantendo texto traduzível. PT/FR/DE permitem avaliar palavras mais longas. Modo: Experience, refinamento da identidade existente; somente títulos, sem modificar tipografia de leitura, botões ou telas.

Abrir [index.html](index.html) para selecionar idioma ou digitar outro título. PNGs em [português](previa-pt.png), [francês](previa-fr.png) e [alemão](previa-de.png) são exportações para análise, não assets para carregar no jogo.

## Candidatos

- **A · Pedra esculpida:** EB Garamond ExtraBold, serifas clássicas, corpo mais firme, bisel mais definido.
- **B · Pedra antiga:** IM Fell English, contornos naturalmente irregulares, leve espessamento e relevo mais gasto.

Ambos recebem iluminação superior esquerda, profundidade curta, granulação e pequenas fraturas recortadas pelos glifos. O acabamento é uma aproximação programática da referência, não reprodução exata da ilustração original. A comparação inicial com Alegreya 900 ficou arredondada demais e foi descartada como candidata; fontes/licença preservadas apenas como pesquisa.

## Texto e tradução

O mesmo `lettering.js` desenha qualquer string usando fontes locais. Não existem imagens fixas de cada palavra. O HTML usa a API FontFaceSet antes de renderizar, fornece nomes acessíveis aos canvas e permite trocar idioma/texto sem recarregar. Os PNGs foram gerados pelo mesmo código e fontes via Node Canvas. A adoção no jogo ainda exige escolher a variante, definir integração/acessibilidade/fallback/carregamento e conferir a escala real.

As três línguas demonstradas têm cobertura de glifos conferida. **Não declarar concluído o padrão nos sete idiomas:** chinês exige fonte compatível própria e a variante B também precisa de solução para cirílico. Não foram alteradas traduções ativas nem introduzida uma nova regra de idiomas.

## Evidências e limites

`medidas.json`: 18 desenhos, três idiomas/duas variantes, limites da área útil e teste de texto novo. `validacao.json`: troca de idioma/entrada livre no controlador HTML em DOM isolado, hashes do runtime e backup. `fontes.json`: origem, licenças, hashes/cobertura. Fontes públicas consultadas: [EB Garamond](https://github.com/google/fonts/tree/main/ofl/ebgaramond), [IM Fell English](https://github.com/google/fonts/tree/main/ofl/imfellenglish) e [Alegreya](https://github.com/google/fonts/tree/main/ofl/alegreya). OFL de cada família preservada em fonts; instâncias estáticas criadas com fontTools, sem instalação de fonte no sistema.

PNGs PT/FR/DE inspecionados; não são capturas do navegador. FontFaceSet, interação e rasterização nativos do HTML continuam sem conferência no navegador interno, devido ao bloqueio local já registrado. Nenhum navegador externo ou controle do PC utilizado. Nenhum efeito aceito só pela ausência de overflow; aparência ainda depende da escolha do usuário.

## Estado e reversão

Arquivos restritos a este diretório e registros documentais; todos os JS/CSS/HTML da raiz preservados por hash. `index.html` do jogo não referencia a prévia; não há nova carga de fontes na partida. Backup documental no Git privado, `codex-backups/tipografia-previa-20261211/base.json`. Reverter somente acréscimos desta tarefa após conferir alterações posteriores; nenhum reset global. Sem sync, commit, push ou alterações das outras frentes.

O cabeçalho ativo de Ranking/Como jogar continua com a tipografia anterior, **divergente da referência entalhada**. Composição e material das letras são avaliações diferentes: CABECALHO/v2 não comprova equivalência tipográfica.
