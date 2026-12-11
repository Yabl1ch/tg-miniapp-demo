# Yabl1ch Studio — Telegram Mini App + aiogram 3 Bot Demo

Интерактивное демо-приложение **«Конструктор бота и Mini App»** внутри Telegram и готовый к запуску на VPS бот на Python (`aiogram 3`).

- **Live Mini App (GitHub Pages):** https://yabl1ch.github.io/tg-miniapp-demo/
- **Профиль Kwork:** https://kwork.ru/user/yabl1ch
- **Сайт-визитка:** https://yabl1ch.github.io/Yabl1ch/

## Структура проекта

- `webapp/` — Frontend Telegram Mini App (Vite, React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Lenis).
  - Вкладка **«Конструктор»** — выбор типа проекта, модулей и срочности с живым пересчётом цены и сроков.
  - Вкладка **«Демо-каталог»** — мини-витрина с фильтрами, корзиной и шторкой оформления заказа.
  - Вкладка **«Портфолио»** — примеры готовых проектов (`Glyph Master`, `Aura Studio`, `Yabl1chVoice`).
  - Поддержка `Telegram.WebApp` (`ready`, `expand`, `HapticFeedback`, `sendData`) и автономного превью в браузере.
- `bot/` — Telegram-бот на `aiogram 3`, который устанавливает `MenuButtonWebApp`, открывает Mini App через `ReplyKeyboardMarkup` и принимает JSON-заявки через `F.web_app_data`.

## Локальный запуск

### Frontend (`webapp/`)
```bash
cd webapp
npm install
npm run dev
```

### Telegram-бот (`bot/`)
```bash
cd bot
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Впишите BOT_TOKEN в .env
python bot.py
```
