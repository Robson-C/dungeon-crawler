"use strict";

// Main menu only. Stable keys also translate accessible names and settings.
const menuLocales = {
  "pt-BR": {
    "menu.play": "Jogar",
    "menu.help": "Instruções",
    "menu.catalog": "Catálogo",
    "menu.ranking": "Ranking",
    "settings.title": "Configurações",
    "settings.language": "Idioma",
    "settings.close": "Fechar configurações",
    "menu.navigation": "Menu principal",
    "settings.saveError": "Não foi possível salvar o idioma neste navegador."
  },
  "en": {
    "menu.play": "Play",
    "menu.help": "How to play",
    "menu.catalog": "Catalog",
    "menu.ranking": "Rankings",
    "settings.title": "Settings",
    "settings.language": "Language",
    "settings.close": "Close settings",
    "menu.navigation": "Main menu",
    "settings.saveError": "The language could not be saved in this browser."
  },
  "es": {
    "menu.play": "Jugar",
    "menu.help": "Cómo jugar",
    "menu.catalog": "Catálogo",
    "menu.ranking": "Clasificación",
    "settings.title": "Configuración",
    "settings.language": "Idioma",
    "settings.close": "Cerrar configuración",
    "menu.navigation": "Menú principal",
    "settings.saveError": "No se pudo guardar el idioma en este navegador."
  },
  "ru": {
    "menu.play": "Играть",
    "menu.help": "Как играть",
    "menu.catalog": "Каталог",
    "menu.ranking": "Рейтинг",
    "settings.title": "Настройки",
    "settings.language": "Язык",
    "settings.close": "Закрыть настройки",
    "menu.navigation": "Главное меню",
    "settings.saveError": "Не удалось сохранить язык в этом браузере."
  },
  "zh-CN": {
    "menu.play": "开始游戏",
    "menu.help": "游戏说明",
    "menu.catalog": "图鉴",
    "menu.ranking": "排行榜",
    "settings.title": "设置",
    "settings.language": "语言",
    "settings.close": "关闭设置",
    "menu.navigation": "主菜单",
    "settings.saveError": "无法在此浏览器中保存语言选择。"
  },
  "de": {
    "menu.play": "Spielen",
    "menu.help": "Anleitung",
    "menu.catalog": "Katalog",
    "menu.ranking": "Rangliste",
    "settings.title": "Einstellungen",
    "settings.language": "Sprache",
    "settings.close": "Einstellungen schließen",
    "menu.navigation": "Hauptmenü",
    "settings.saveError": "Die Sprache konnte in diesem Browser nicht gespeichert werden."
  },
  "fr": {
    "menu.play": "Jouer",
    "menu.help": "Instructions",
    "menu.catalog": "Catalogue",
    "menu.ranking": "Classement",
    "settings.title": "Paramètres",
    "settings.language": "Langue",
    "settings.close": "Fermer les paramètres",
    "menu.navigation": "Menu principal",
    "settings.saveError": "Impossible d’enregistrer la langue dans ce navigateur."
  }
};
for (const text of Object.values(menuLocales)) Object.freeze(text);
Object.freeze(menuLocales);
