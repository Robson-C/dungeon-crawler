"use strict";
// Same language order as creationLanguages. Hero and title names use the shared catalogs.
const endLabels = {
  title: ["Fim da partida", "Game over", "Fin de la partida", "Конец игры", "游戏结束", "Spielende", "Fin de partie"],
  total: ["Pontuação total", "Total score", "Puntuación total", "Всего очков", "最终得分", "Gesamtpunkte", "Score total"],
  depth: ["Andar alcançado", "Floor reached", "Piso alcanzado", "Достигнутый этаж", "到达层数", "Erreichte Ebene", "Étage atteint"],
  defeated: ["Inimigos derrotados", "Enemies defeated", "Enemigos derrotados", "Врагов побеждено", "击败敌人", "Besiegte Gegner", "Ennemis vaincus"],
  floor: ["Andares", "Floors", "Pisos", "Этажи", "楼层", "Ebenen", "Étages"],
  enemy: ["Inimigos", "Enemies", "Enemigos", "Враги", "敌人", "Gegner", "Ennemis"],
  sale: ["Vendas", "Sales", "Ventas", "Продажи", "出售", "Verkäufe", "Ventes"],
  unlock: ["Título desbloqueado", "Title unlocked", "Título desbloqueado", "Новое звание", "已解锁称号", "Titel freigeschaltet", "Titre débloqué"],
  complete: ["Faixa de títulos completa", "Title tier complete", "Rango de títulos completo", "Все звания категории", "本档已完成", "Titelstufe vollständig", "Palier de titres terminé"],
  exhausted: ["Todos os títulos desta faixa já foram liberados.", "You’ve unlocked every title in this tier.", "Ya tienes todos los títulos de este rango.", "Все звания этой категории уже открыты.", "已获得该档位的所有称号。", "Alle Titel dieser Stufe sind freigeschaltet.", "Tous les titres de ce palier sont débloqués."],
  unsaved: ["Não foi possível salvar o perfil. Títulos só nesta sessão.", "Profile not saved. Titles available this session only.", "No se guardó el perfil. Títulos solo en esta sesión.", "Профиль не сохранён. Звания доступны только в этом сеансе.", "档案保存失败，称号仅在本次会话中有效。", "Profil nicht gespeichert. Titel nur in dieser Sitzung verfügbar.", "Profil non enregistré. Titres limités à cette session."],
  personal: ["Novo recorde pessoal!", "New personal best!", "¡Nuevo récord personal!", "Новый личный рекорд!", "刷新个人纪录", "Neuer persönlicher Rekord!", "Nouveau record personnel !"],
  combination: ["Novo recorde da combinação!", "New best for this combination!", "¡Nuevo récord de la combinación!", "Рекорд сочетания!", "刷新组合纪录", "Neuer Kombinationsrekord!", "Record de la combinaison !"],
  bestDepth: ["Novo recorde de andar!", "New deepest floor!", "¡Nuevo récord de piso!", "Рекорд глубины!", "刷新层数纪录", "Neuer Ebenenrekord!", "Record de profondeur !"],
  bestComboDepth: ["Novo recorde de andar da combinação!", "Deepest floor for this combination!", "¡Récord de piso de esta combinación!", "Рекорд глубины сочетания!", "刷新组合层数纪录", "Ebenenrekord dieser Kombination!", "Record de profondeur de la combinaison !"],
  both: ["Novo recorde pessoal em pontos e andar!", "Personal best for score and depth!", "¡Récord personal de puntos y piso!", "Личный рекорд очков и глубины!", "刷新个人分数和层数纪录", "Punkte- und Ebenenrekord!", "Record personnel de score et de profondeur !"],
  comboBoth: ["Novo recorde da combinação em pontos e andar!", "Best score and depth for this combination!", "¡Récord de puntos y piso de esta combinación!", "Рекорд очков и глубины сочетания!", "刷新组合分数和层数纪录", "Kombinationsrekord für Punkte und Ebene!", "Record de score et de profondeur de la combinaison !"],
  test: ["Partida de teste fora do ranking.", "Test run excluded from ranking.", "Prueba fuera de la clasificación.", "Тестовая игра вне рейтинга.", "测试对局不计入排名。", "Testspiel ohne Ranglisteneintrag.", "Partie de test hors classement."],
  session: ["Ranking salvo só nesta sessão.", "Ranking saved for this session only.", "Clasificación solo en esta sesión.", "Рейтинг сохранён только на время сеанса.", "排名仅在本次会话中有效。", "Rangliste nur für diese Sitzung gespeichert.", "Classement limité à cette session."],
  menu: ["Menu principal", "Main menu", "Menú principal", "Главное меню", "主菜单", "Hauptmenü", "Menu principal"],
  retry: ["Jogar novamente", "Play again", "Volver a jugar", "Играть снова", "再玩一次", "Erneut spielen", "Rejouer"]
};
