# Instruções — altura e botões, 11/12/2026

Aplicado/testado somente na Principal local, sem sync, commit ou publicação. Escopo aprovado: mesma altura externa do menu/ranking e botões da mesma família, preservando conteúdo e organização dos sete temas/17páginas.

## Alteração

Somente instructions.css foi alterado no runtime. A altura usa `calc((100cqw - 12px) * 4 / 7 + 12px)`, igual a menu/ranking:668px em1.160px de largura. Borda/largura comum preservadas; fundo existente acompanha a caixa e regiões percentuais ganham espaço vertical. Não há nova imagem nem recorte de conteúdo.

Voltar usa literalmente assets/menu/help-blank.png, proporção454:84, caixa310×57,3568unidades, fonte25/relevo discreto iguais ao ranking. Anterior/Próxima usam a mesma placa em230×42,5551unidades, preservando a proporção em vez de esticar a antiga creation-selector-plaque.png. Legendas continuamHTML. As setas são triângulosCSS, sem mudar os textos. Hover e foco clareiam apenas pseudo-elemento da arte, com o mesmo recorte do menu; foco sublinha o texto. Desabilitado tem opacidade reduzida, sem hover. Indicador Página X de Y é texto informativo sem placa. Temas/lista, títulos, descrições, tamanhos de fonte do conteúdo e navegação preservados.

## Evidências e limites

[validation.json](validation.json): sete temas/17páginas, limites de paginação, reabertura/reset, setas, foco, Escape/Voltar, menu→catálogo→criar→partida e bloqueio sobre partida ativa. Não modifica perfil, estado ou RNG ao consultar.56hashes preservam scripts/conteúdo/HTML/demaisCSS/artes. Medidas de375a1.160px: altura comum, proporção original e controles dentro da área inferior. Não é certificação de usabilidade móvel.

[validacao.json](validacao.json) e [layout.json](layout.json): teste histórico instrucoes-tela reaproveitado **em memória**, com altura/placas atuais, início assíncrono aguardado e somente três imagens decodificadas. Nenhuma expectativa/fixture histórica sobrescrita. ComposiçãoCanvas das17páginas; folga mínima calculada de45,14unidades. Conteúdo/funções e geometria interna de leitura preservados por comparação literal/hash. Os controles Canvas e [página inicial](composicoes/descent.png) foram inspecionados; são aproximações, não screenshots deCSS. Posição tipográfica do rodapé na composição histórica é aproximada.

O navegador interno tem bloqueio conhecido de acesso local; não houve contorno por navegador externo, servidor ou controle doPC. ConferênciaCSS nativa de fundo, recortes e foco continua pendente. Não foram executadas suítes de combate sem vínculo com a alteração.

## Reversão e continuidade

Backup seletivo de nove arquivos em codex-backups/instrucoes-padrao-20261211/base.json no Git privado. Reverter somente altura/regras dos três botões/indicador em instructions.css após conferir mudanças posteriores; atualizar teste e documentação junto. Fontes antigas preservadas, sem exclusão de arte. Skill de desenvolvimento consultada; nenhum subagente. [Fechamento técnico](final-checks.json). Reserva encerrada. Próximo: usuário avaliar esta cópia; tradução das instruções não fez parte desta tarefa e permanece fora desta entrega.
