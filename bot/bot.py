"""Telegram-бот для интерактивного демо Mini App студии Yabl1ch Studio."""

from __future__ import annotations

import asyncio
import html
import json
import logging
import os
import sys
from typing import Any

from aiogram import Bot, Dispatcher, F, Router
from aiogram.client.default import DefaultBotProperties
from aiogram.enums import ParseMode
from aiogram.exceptions import TelegramAPIError
from aiogram.filters import CommandStart
from aiogram.types import (
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    KeyboardButton,
    MenuButtonWebApp,
    Message,
    ReplyKeyboardMarkup,
    WebAppInfo,
)
from dotenv import load_dotenv

DEFAULT_WEBAPP_URL = "https://yabl1ch.github.io/tg-miniapp-demo/"
KWORK_URL = "https://kwork.ru/user/yabl1ch"
CHANNEL_URL = "https://t.me/yabl1ch_works"
PORTFOLIO_URL = "https://yabl1ch.github.io/Yabl1ch/"

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    stream=sys.stdout,
)
logger = logging.getLogger("yabl1ch_demo_bot")

router = Router(name="main")


def load_config() -> tuple[str, str, int | None]:
    """Загружает конфигурацию из .env и переменных окружения."""
    load_dotenv()

    bot_token = os.getenv("BOT_TOKEN", "").strip()
    if not bot_token:
        raise RuntimeError(
            "Не задан BOT_TOKEN. Скопируйте .env.example в .env и укажите токен бота."
        )

    webapp_url = os.getenv("WEBAPP_URL", DEFAULT_WEBAPP_URL).strip() or DEFAULT_WEBAPP_URL

    admin_chat_id: int | None = None
    raw_admin_id = os.getenv("ADMIN_CHAT_ID", "").strip()
    if raw_admin_id:
        try:
            admin_chat_id = int(raw_admin_id)
        except ValueError as exc:
            logger.warning(
                "ADMIN_CHAT_ID='%s' не является целым числом, пересылка отключена: %s",
                raw_admin_id,
                exc,
            )

    return bot_token, webapp_url, admin_chat_id


def build_webapp_reply_keyboard(webapp_url: str) -> ReplyKeyboardMarkup:
    """Клавиатура с кнопкой WebApp (именно ReplyKeyboard позволяет вызывать sendData)."""
    return ReplyKeyboardMarkup(
        keyboard=[
            [
                KeyboardButton(
                    text="Открыть интерактивный Mini App",
                    web_app=WebAppInfo(url=webapp_url),
                )
            ]
        ],
        resize_keyboard=True,
        input_field_placeholder="Нажмите кнопку ниже, чтобы открыть Mini App",
    )


def build_links_inline_keyboard() -> InlineKeyboardMarkup:
    """Инлайн-кнопки со ссылками на канал работ и профиль Kwork."""
    return InlineKeyboardMarkup(
        inline_keyboard=[
            [
                InlineKeyboardButton(text="Канал с работами", url=CHANNEL_URL),
                InlineKeyboardButton(text="Заказать на Kwork", url=KWORK_URL),
            ]
        ]
    )


def format_rubles(value: Any) -> str:
    """Форматирует сумму в рублях с пробелами между разрядами."""
    try:
        numeric = int(round(float(value)))
        return f"{numeric:,}".replace(",", " ") + " ₽"
    except (TypeError, ValueError):
        return "по согласованию"


def format_days(value: Any) -> str:
    """Форматирует срок в днях с правильным склонением."""
    try:
        days = max(1, int(round(float(value))))
    except (TypeError, ValueError):
        return "уточним в чате"

    mod10 = days % 10
    mod100 = days % 100
    if mod10 == 1 and mod100 != 11:
        return f"{days} день"
    if 2 <= mod10 <= 4 and not (12 <= mod100 <= 14):
        return f"{days} дня"
    return f"{days} дней"


def format_webapp_payload(payload: dict[str, Any]) -> str:
    """Собирает аккуратную HTML-карточку расчёта или демо-заказа из Mini App."""
    kind = str(payload.get("type", "calculator"))
    total_price = format_rubles(payload.get("total_price"))
    days_text = format_days(payload.get("days"))

    if kind == "order":
        raw_items = payload.get("items")
        lines = ["<b>Получен демо-заказ из каталога</b>\n"]
        if isinstance(raw_items, list) and raw_items:
            for item in raw_items:
                if not isinstance(item, dict):
                    continue
                title = html.escape(str(item.get("title", "Позиция")))
                qty = int(item.get("qty", 1) or 1)
                price = format_rubles(int(item.get("price", 0) or 0) * qty)
                lines.append(f"• {title} × {qty} — <code>{price}</code>")
        else:
            lines.append("• Позиции не указаны")

        lines.append(f"\n<b>Итоговая оценка:</b> <code>{total_price}</code>")
        lines.append(f"<b>Ориентировочный срок:</b> <code>{days_text}</code>")
        lines.append(
            "\nТак же работает приём заказов в реальном Telegram Mini App: "
            "клиент собирает корзину и сразу отправляет готовый состав в бот. "
            "Если нужен такой инструмент под ваш проект, напишите на Kwork — обсудим детали."
        )
        return "\n".join(lines)

    project_type = html.escape(str(payload.get("project_type", "Не указан")))
    urgency = html.escape(str(payload.get("urgency", "Стандарт")))
    raw_modules = payload.get("modules")
    if isinstance(raw_modules, list) and raw_modules:
        modules_text = ", ".join(html.escape(str(m)) for m in raw_modules)
    else:
        modules_text = "Базовая комплектация"

    note = str(payload.get("note", "")).strip()

    lines = [
        "<b>Получен расчёт из конструктора Mini App</b>\n",
        f"<b>Тип проекта:</b> {project_type}",
        f"<b>Модули:</b> {modules_text}",
        f"<b>Темп работы:</b> {urgency}",
        f"<b>Ориентир по цене:</b> <code>{total_price}</code>",
        f"<b>Ориентир по сроку:</b> <code>{days_text}</code>",
    ]
    if note:
        lines.append(f"<b>Комментарий:</b> {html.escape(note)}")

    lines.append(
        "\nЕсли хотите собрать такой бот, Mini App или скрипт под свои задачи, "
        "можно сразу написать мне на Kwork — зафиксируем детали и сроки перед стартом."
    )
    return "\n".join(lines)


@router.message(CommandStart())
async def handle_start(message: Message, webapp_url: str) -> None:
    """Приветствует пользователя и показывает кнопку запуска Mini App."""
    first_name = html.escape(message.from_user.first_name) if message.from_user else "гость"
    logger.info(
        "Команда /start от пользователя id=%s username=%s",
        message.from_user.id if message.from_user else "unknown",
        message.from_user.username if message.from_user else "unknown",
    )

    greeting = (
        f"<b>Привет, {first_name}!</b>\n\n"
        "Это живой демо-бот от Максима (Yabl1ch). Внутри встроен интерактивный "
        "<b>Telegram Mini App</b> — в нём можно собрать расчёт бота или приложения, "
        "покликать демо-каталог с корзиной и посмотреть примеры готовых работ.\n\n"
        "Нажмите кнопку <b>«Открыть интерактивный Mini App»</b> внизу экрана. "
        "Когда отправите расчёт или тестовый заказ, бот сразу пришлёт аккуратную сводку сюда в чат."
    )

    await message.answer(
        text=greeting,
        reply_markup=build_webapp_reply_keyboard(webapp_url),
    )

    links_note = (
        f"Полезные ссылки: <a href=\"{PORTFOLIO_URL}\">сайт-визитка с работами</a>, "
        "канал с примерами и профиль на Kwork."
    )
    await message.answer(
        text=links_note,
        reply_markup=build_links_inline_keyboard(),
        disable_web_page_preview=True,
    )


@router.message(F.web_app_data)
async def handle_webapp_data(
    message: Message,
    bot: Bot,
    admin_chat_id: int | None,
) -> None:
    """Принимает JSON из Telegram.WebApp.sendData() и отвечает сводкой."""
    if not message.web_app_data:
        return

    raw_data = message.web_app_data.data
    user = message.from_user
    logger.info(
        "Получены web_app_data от user_id=%s (%d байт)",
        user.id if user else "unknown",
        len(raw_data.encode("utf-8")),
    )

    try:
        payload = json.loads(raw_data)
        if not isinstance(payload, dict):
            raise ValueError("Ожидался JSON-объект в web_app_data")
    except (json.JSONDecodeError, ValueError) as exc:
        logger.error("Ошибка разбора JSON из web_app_data: %s | raw=%r", exc, raw_data[:300])
        await message.answer(
            "Не удалось прочитать данные из Mini App. Попробуйте открыть приложение и отправить расчёт ещё раз."
        )
        return

    response_text = format_webapp_payload(payload)
    await message.answer(
        text=response_text,
        reply_markup=build_links_inline_keyboard(),
        disable_web_page_preview=True,
    )

    if admin_chat_id and (not user or user.id != admin_chat_id):
        username_part = f"@{user.username}" if user and user.username else "без username"
        user_id_part = str(user.id) if user else "unknown"
        admin_header = (
            f"<b>Новая тестовая заявка из демо-бота</b>\n"
            f"От: <code>{user_id_part}</code> ({html.escape(username_part)})\n\n"
        )
        try:
            await bot.send_message(
                chat_id=admin_chat_id,
                text=admin_header + response_text,
                disable_web_page_preview=True,
            )
        except TelegramAPIError as exc:
            logger.error("Не удалось переслать заявку админу %s: %s", admin_chat_id, exc)


async def on_startup(bot: Bot, webapp_url: str) -> None:
    """Устанавливает кнопку меню WebApp при запуске бота."""
    try:
        await bot.set_chat_menu_button(
            menu_button=MenuButtonWebApp(
                text="Открыть Mini App",
                web_app=WebAppInfo(url=webapp_url),
            )
        )
        logger.info("MenuButtonWebApp успешно установлен на URL: %s", webapp_url)
    except TelegramAPIError as exc:
        logger.error("Не удалось установить MenuButtonWebApp: %s", exc)


async def main() -> None:
    """Точка входа: инициализирует Bot, Dispatcher и запускает polling."""
    bot_token, webapp_url, admin_chat_id = load_config()

    bot = Bot(
        token=bot_token,
        default=DefaultBotProperties(parse_mode=ParseMode.HTML),
    )
    dp = Dispatcher()
    dp.include_router(router)
    dp["webapp_url"] = webapp_url
    dp["admin_chat_id"] = admin_chat_id
    dp.startup.register(on_startup)

    logger.info("Запуск Yabl1ch Studio Demo Bot (WEBAPP_URL=%s)...", webapp_url)
    try:
        await dp.start_polling(bot, allowed_updates=dp.resolve_used_update_types())
    finally:
        await bot.session.close()
        logger.info("Сессия бота корректно закрыта.")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        logger.info("Бот остановлен вручную (KeyboardInterrupt).")
    except Exception:
        logger.exception("Критическая ошибка при работе бота.")
        sys.exit(1)
