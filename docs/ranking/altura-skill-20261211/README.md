# Altura do ranking e consulta à skill — 11/12/2026

Aplicado somente na Principal local, sem sincronização ou publicação. Escopo confirmado: igualar altura externa do ranking ao menu e registrar consulta obrigatória proporcional à skill no AGENTS.md.

## Layout vigente

ranking.css usa a mesma expressão de altura de #menu em style.css: `calc((100cqw - 12px) * 4 / 7 + 12px)`. Ambos ocupam a largura de main, com borda de1px e box-sizing:border-box. Em1.160px, os dois têm668px de altura; antes, o ranking tinha652,85px. Substituída somente a proporção preferencial do ranking por essa altura explícita. Nenhum estilo do menu alterado.

O fundo existente acompanha a caixa por background-size100%100%, sem corte ou nova imagem. A adaptação vertical é de aproximadamente2,32% nessa largura. Regiões percentuais ganham altura; ícones, texto e Voltar continuam escalados pela largura, mantendo suas proporções. Fileiras fixas passam a ter mais folga, sem deslocar os nomes por conteúdo. A moldura interna pintada do ranking conserva seus próprios recuos; igualdade externa não significa que toda a área útil seja igual à do menu.

Voltar preserva exatamente a placa sem letras de Instruções, proporção454:84, textoHTML/sete idiomas, hover/foco recortados e ação de retorno. Nenhuma regra de combate, dado salvo, arte, tradução ou outra tela foi alterada.

## Consulta obrigatória proporcional

A regra está em AGENTS.md, seção Consulta obrigatória à skill do projeto. Usar chaos-crawl-desenvolvimento para preparar/revisar entregas, selecionando efeitos diretos e indiretos com vínculo real. Exemplo aprovado: Cura/regen requer considerar Vampiro e Fantasma quando afetados; comportamentos padrão equivalentes podem usar um representante quando necessário. Não exige auditoria geral nem repetir todas as combinações. Skill continua em sua fonte única local, sem copiar seu conteúdo para o projeto.

## Validação e limites

- ranking-voltar:42medidas/sete idiomas, retorno e dados preservados; alturas iguais em560/700/984/1160px e prova de que só a altura mudou além do ajuste anterior do botão. [Resultado](validation.json).
- ranking-rolagem:5.000registros, janela de24linhas, seleção/teclado/idioma; geometria atualizada para a nova altura e descontando bordas. [Resultado](scroll-validation.json).
- ranking-idiomas:21vistas/sete idiomas, ordenação e snapshots preservados.
- ranking-tooltips:84aberturas, fechamento/posição/sete idiomas e registros imutáveis.

Resultados locais por Node/DOM/fontes e cálculo geométrico. A prévia button-states-canvas.png comprova somente composição aproximada do botão; não é screenshot do ranking redimensionado. O bloqueio conhecido do acesso local no navegador interno permanece: conferência visual CSS nativa do fundo/moldura e dos estados continua pendente, sem contorno por navegador externo ou controle doPC. Não foram executadas suítes de combate sem vínculo com a mudança.

Backup seletivo: codex-backups/ranking-altura-skill-20261211/base.json no Git privado. Reversão: repor somente a declaração de aspecto anterior em ranking.css e retirar a seção nova de AGENTS após conferir dependências posteriores; testes/documentação devem acompanhar. Preservar outras mudanças locais. Evidências finais de hashes e backup em final-checks.json. Reserva encerrada.
