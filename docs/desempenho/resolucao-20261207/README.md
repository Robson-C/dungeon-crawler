> **Publicado no GitHub em 07/12/2026:** código, sprites a 50%, ferramentas, testes e documentação no commit `e5382df1c27bd08d76e5c198ee1a7444358982ae` da `origin/master`, confirmado por consulta remota após push normal. Planos futuros continuam não implementados. Frentes 2/3 conferidas, sem nova entrega a importar e sem sincronização reversa. GitHub Pages e playtest nativo não verificados. Os registros anteriores de estado local descrevem etapas históricas.

# Personagens a 50% — aplicação de 07/12/2026

Responsável: Principal. Autorização: “aplique o planejamento”. Base: master 2fd9537 mais experimento/plano locais. Validação local concluída; publicado em e5382df. Frentes conferidas sem nova entrega, sem sincronização reversa.

## Organização

Os 200 atlas originais permanecem intactos. Derivados em `assets/characters/runtime-50/`: dois atlas por combinação, mais uma folha estática de dois quadros originais. `manifest.json` identifica fontes/hashes/dimensões/parâmetros/bytes. `character-resolution-data.js` fornece os mesmos dados sem fetch, compatível com abertura local.

`character-resolution.js` centraliza a escala dos retângulos de origem. Os 99 módulos e Humano/Aventureiro mantêm mãos, destinos e tempo originais. O redesenho da mão usa a mesma escala do corpo; armas ficam na resolução atual. Opacidade, espelhamento e efeitos são mantidos nos renderers.

Seleção e inventário estático usam a pose original lateral. HUD mantém a pose diagonal usada anteriormente; seu crop não vem do atlas reduzido. A folha estática compacta tem 640×288: quadro (0,0) e quadro original (1,3). A apresentação no inventário continua desenhando a arma equipada. Imagens estáticas indisponíveis não são marcadas como retrato pronto; a chamada seguinte tenta desenhar novamente. Imagens com erro têm duas retentativas limitadas; reload permite nova tentativa. Cache e erros não modificam a identidade de gameplay.

Rotas legadas de Humano reutilizam os derivados atuais quando instanciadas. Os perfis conservam caminhos lógicos das fontes para identificação, mas criação/CSS não baixam essas fontes. Importações do seletor F7 foram retiradas; seus arquivos/prévias continuam como evidência inativa. F8 permanece ativo opcionalmente.

## Ferramentas

- `node tools/build-character-resolution.cjs`: gera todos os derivados e estáticos, manifesto e dados JS. Somente após alteração aprovada das fontes; não edita originais. Estáticos copiam pixels RGBA sem composição intermediária.
- `node tools/build-character-resolution.cjs --verify`: verifica hashes das 200 fontes e dimensões dos derivados.
- `node tools/preview-character-resolution.cjs`: dez pranchas, uma por classe, com pares Original/50% das dez raças; visão conjunta em `previews/resolucao-50-20261207/overview.png`.
- `node tools/package-playable.cjs`: fecha referências literais/templates de HTML/JS/CSS e adiciona todos os personagens; produz `playable-manifest.json`. `--copy` monta cópia temporária sem fontes originais.
- `node validation/character-resolution-production.cjs`: recortes, geometria/armas, fontes e estáticos; compara com o renderer histórico 2fd9537.
- `node validation/character-resolution-package.cjs`: monta cópia temporária, carrega imagens reais somente dela e exercita HUD/inventário/seleção das 100 combinações em Canvas/DOM simulado. Não depende dos atlas originais estarem nesse pacote.

## Limites

Navegador interno tentou abrir o index e retornou `Local browser access is unavailable for this chat`. Sem navegador externo, controle do PC ou subagentes. Pranchas e Canvas não substituem playtest nativo; avaliação visual final do jogador pendente. Não há benchmark de rede/RAM/FPS, instalação Electron nem novo suporte offline web. Pacote local completo permite continuar sem rede; cache comum do GitHub Pages segue sem garantia offline.

A lista de dependências é conservadora e inclui conteúdo estático dos catálogos. Testes dos consumidores e fechamento de referências foram feitos; um percurso nativo completo e auditoria de rede em cache frio permanecem pendentes. Bytes do pacote não equivalem a download inicial nem memória decodificada.

## Reversão

Backup seletivo dos arquivos anteriores e hashes em `codex-backups/resolucao-producao-20261207` no Git privado da Principal. Reverter os imports/consumidores/adaptador desta tarefa conjuntamente; fontes permanecem disponíveis. Não usar reset/clean nem restaurar arquivos inteiros sobre mudanças posteriores. Derivados e evidências podem continuar inativos. O experimento F7 anterior está preservado no backup e nas prévias.

Resultados e fechamento serão registrados após a validação da versão final.


## Resultados locais da versão final

- 100 combinações e 200 atlas: originais 225.325.556 bytes (214,89 MiB); derivados 61.246.252 bytes (58,41 MiB), redução de 72,82%. Estáticos em alta: 7.706.748 bytes (7,35 MiB).
- Pacote temporário conservador: 899 arquivos, 165.058.000 bytes (157,41 MiB), sem atlas originais. `playable-manifest.json` registra cada caminho e tamanho. Esse total é a distribuição local montada, não medição do tráfego inicial nem instalador.
- Auditoria: 200 fontes originais preservadas por SHA-256, dimensões dos 200 derivados corretas; 200 quadros estáticos com alfa e canais visíveis idênticos aos originais. Na geração, composição intermediária foi substituída por cópia RGBA direta para evitar diferenças de arredondamento.
- Renderers: 257.400 casos de geometria para 99 módulos/oito direções/13estados/25armas; 418.671 chamadas de recortes conferidas. Humano/Aventureiro central exercitado separadamente em oito direções/corrida/fases de golpe e pose estática.
- Pacote isolado: scripts e imagens reais carregados da cópia temporária; seleção, inventário e HUD das 100 combinações aprovados. Nenhuma fonte original presente nessa cópia. Canvas/DOM simulados; não navegação nativa.
- Monitor: nove quadros com mesmo estado de jogo ligado/desligado; sintaxe dos 248 scripts únicos do entrypoint aprovada. `git diff --check` com cr-at-eol aprovado; arquivos antigos possuem mistura de fins de linha preservada nas linhas inalteradas.
- Dez pranchas/100combinações e visão conjunta geradas e visão conjunta inspecionada. Sem novo playtest nativo ou benchmark; avaliação visual do jogador ainda necessária.

Aplicado e validado localmente com esses limites. Sem commit/push ou edição/sincronização das Frentes2/3. O projeto de desenvolvimento conserva originais/fontes/prévias; seu tamanho não caiu para157MiB. O pacote jogável é o conjunto separado que efetivamente dispensa as fontes.
