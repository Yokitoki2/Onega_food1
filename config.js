/* =====================================================================
   НАСТРОЙКИ САЙТОВ — РЕДАКТИРУЙТЕ ТОЛЬКО ЭТОТ ФАЙЛ
   ---------------------------------------------------------------------
   Ключ — домен сайта (без www и без https://), маленькими буквами.
   Значение — массив из 3 ссылок строго по порядку:
       [0] Телеграм бот   [1] Меню   [2] Помощь

   Чтобы добавить новый город: скопируйте строку, поменяйте домен
   и ссылки, сохраните (commit) — сайт обновится сам через 1–2 минуты.
   ===================================================================== */

const LINKS = {
    "kaifaclub.online":  ["https://t.me/kaif_food_bot", "https://t.me/kaif_food_menu", "https://t.me/kaif_food_help"],
    "city2-food.ru":  ["https://t.me/city2_bot",      "https://t.me/city2_menu",      "https://t.me/city2_help"],
    "city3-food.ru":  ["https://t.me/city3_bot",      "https://t.me/city3_menu",      "https://t.me/city3_help"],

    // Ссылки по умолчанию: для тестового адреса *.pages.dev и неизвестных доменов
    "default":        ["https://t.me/kaif_food_bot", "https://t.me/kaif_food_menu", "https://t.me/kaif_food_help"]
};

/* Название, которое показывается на сайте для каждого домена
   (если домена нет в списке — берётся "default"). */
const NAMES = {
    "kaifaclub.online": "Kaif Food",
    "city2-food.ru": "Город-2 Фуд",
    "city3-food.ru": "Город-3 Фуд",

    "default":       "Kaif Food"
};
