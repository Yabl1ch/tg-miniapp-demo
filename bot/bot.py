"""Telegram-бот для интерактивного Mini App студии Yabl1ch Studio."""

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
    User,
    WebAppInfo,
)
from dotenv import load_dotenv

DEFAULT_WEBAPP_URL = "https://yabl1ch.github.io/tg-miniapp-demo/"
KWORK_PROFILE_URL = "https://kwork.ru/user/yabl1ch"
CHANNEL_URL = "https://t.me/yabl1ch_works"
PORTFOLIO_URL = "https://yabl1ch.github.io/Yabl1ch/"
DIRECT_TELEGRAM_URL = "https://t.me/Yabl1ch"

KWORK_URL_BY_PROJECT_ID: dict[str, str] = {
    "tg-bot": "https://kwork.ru/script-programming/55769899/sdelayu-telegram-bota-pod-klyuch-dlya-zayavok-prodazh-i-zadach",
    "tg-miniapp": "https://kwork.ru/script-programming/55770275/sdelayu-telegram-mini-app-pod-klyuch-katalog-zapis-bot",
    "mini-app": "https://kwork.ru/script-programming/55770275/sdelayu-telegram-mini-app-pod-klyuch-katalog-zapis-bot",
    "discord-bot": "https://kwork.ru/script-programming/55769960/sdelayu-discord-bota-dlya-servera-moderatsiya-roli-tikety",
    "script": "https://kwork.ru/script-programming/55770038/napishu-skript-avtomatizatsii-dlya-rutinnykh-zadach-i-dannykh",
    "windows-app": "https://kwork.ru/software/55770426/sdelayu-programmu-ili-utilitu-dlya-windows-pod-vashi-zadachi",
    "windows": "https://kwork.ru/software/55770426/sdelayu-programmu-ili-utilitu-dlya-windows-pod-vashi-zadachi",
}

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    stream=sys.stdout,
)
logger = logging.getLogger("yabl1ch_demo_bot")

router = Router(name="main")


def load_config() -> tuple[str, str, int | None]:
    """Загружает BOT_TOKEN, WEBAPP_URL и ADMIN_CHAT_ID строго из .env и окружения."""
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
                "ADMIN_CHAT_ID='%s' не является целым числом, уведомления админу отключены: %s",
                raw_admin_id,
                exc,
            )
    else:
        logger.warning(
            "ADMIN_CHAT_ID не задан в .env — уведомления администратору отправляться не будут."
        )

    return bot_token, webapp_url, admin_chat_id


def resolve_kwork_url(payload: dict[str, Any]) -> str:
    """Подбирает точную ссылку на кворк Kwork по типу проекта из Mini App."""
    project_type_id = str(payload.get("project_type_id", "")).strip().lower()
    if project_type_id in KWORK_URL_BY_PROJECT_ID:
        return KWORK_URL_BY_PROJECT_ID[project_type_id]

    project_type_name = str(payload.get("project_type", "")).strip().lower()
    if "mini app" in project_type_name:
        return KWORK_URL_BY_PROJECT_ID["tg-miniapp"]
    if "telegram" in project_type_name:
        return KWORK_URL_BY_PROJECT_ID["tg-bot"]
    if "discord" in project_type_name:
        return KWORK_URL_BY_PROJECT_ID["discord-bot"]
    if "скрипт" in project_type_name:
        return KWORK_URL_BY_PROJECT_ID["script"]
    if "windows" in project_type_name or "программа" in project_type_name:
        return KWORK_URL_BY_PROJECT_ID["windows-app"]

    return KWORK_PROFILE_URL


def build_webapp_reply_keyboard(webapp_url: str) -> ReplyKeyboardMarkup:
    """Клавиатура с кнопкой WebApp (ReplyKeyboardButton поддерживает sendData)."""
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


def build_links_inline_keyboard(kwork_url: str = KWORK_PROFILE_URL) -> InlineKeyboardMarkup:
    """Инлайн-кнопки со ссылками на конкретный кворк Kwork, личку и канал работ."""
    return InlineKeyboardMarkup(
        inline_keyboard=[
            [
                InlineKeyboardButton(
                    text="Оформить на Kwork (безопасная сделка)",
                    url=kwork_url,
                )
            ],
            [
                InlineKeyboardButton(text="Написать Максиму", url=DIRECT_TELEGRAM_URL),
                InlineKeyboardButton(text="Канал с работами", url=CHANNEL_URL),
            ],
        ]
    )


def build_admin_inline_keyboard(user: User | None, kwork_url: str) -> InlineKeyboardMarkup:
    """Кнопки в уведомлении админу для быстрого перехода в чат с заказчиком."""
    rows: list[list[InlineKeyboardButton]] = []
    if user:
        if user.username:
            rows.append(
                [
                    InlineKeyboardButton(
                        text=f"Написать @{user.username}",
                        url=f"https://t.me/{user.username}",
                    )
                ]
            )
        else:
            rows.append(
                [
                    InlineKeyboardButton(
                        text="Открыть профиль заказчика",
                        url=f"tg://user?id={user.id}",
                    )
                ]
            )
    rows.append([InlineKeyboardButton(text="Кворк по этой услуге", url=kwork_url)])
    return InlineKeyboardMarkup(inline_keyboard=rows)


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


def format_order_details(payload: dict[str, Any]) -> str:
    """Собирает чистый HTML-блок с деталями расчёта или заказа из корзины."""
    kind = str(payload.get("type", "calculator"))
    total_price = format_rubles(payload.get("total_price"))
    days_text = format_days(payload.get("days"))

    if kind == "order":
        raw_items = payload.get("items")
        lines = ["<b>Состав заказа из каталога:</b>"]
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
        f"<b>Тип проекта:</b> {project_type}",
        f"<b>Модули:</b> {modules_text}",
        f"<b>Темп работы:</b> {urgency}",
        f"<b>Ориентир по цене:</b> <code>{total_price}</code>",
        f"<b>Ориентир по сроку:</b> <code>{days_text}</code>",
    ]
    if note:
        lines.append(f"<b>Комментарий:</b> {html.escape(note)}")
    return "\n".join(lines)


def format_customer_reply(payload: dict[str, Any]) -> str:
    """Сообщение-подтверждение клиенту после отправки данных из Mini App."""
    kind = str(payload.get("type", "calculator"))
    heading = (
        "<b>Заказ из каталога принят</b>"
        if kind == "order"
        else "<b>Заявка с расчётом принята</b>"
    )
    details = format_order_details(payload)
    return (
        f"{heading}\n\n"
        f"{details}\n\n"
        "Заявка передана Максиму — отвечу в ближайшее время. "
        "Если удобнее оформить заказ сразу через безопасную сделку, нажмите кнопку Kwork ниже."
    )


def format_admin_notification(payload: dict[str, Any], user: User | None) -> str:
    """Уведомление Максиму (ADMIN_CHAT_ID) с контактами заказчика и полным составом заявки."""
    if user:
        full_name = html.escape(user.full_name or "Без имени")
        if user.username:
            contact_line = f"{full_name} (@{html.escape(user.username)})"
        else:
            contact_line = f'<a href="tg://user?id={user.id}">{full_name}</a> (без username)'
        user_id_line = f"<code>{user.id}</code>"
    else:
        contact_line = "Неизвестный пользователь"
        user_id_line = "<code>unknown</code>"

    kind = str(payload.get("type", "calculator"))
    heading = (
        "<b>Новая заявка из каталога Mini App</b>"
        if kind == "order"
        else "<b>Новый расчёт из конструктора Mini App</b>"
    )
    details = format_order_details(payload)
    return (
        f"{heading}\n\n"
        f"<b>Заказчик:</b> {contact_line}\n"
        f"<b>Telegram ID:</b> {user_id_line}\n\n"
        f"{details}"
    )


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
        "Это бот студии Максима (Yabl1ch). Внутри встроен интерактивный "
        "<b>Telegram Mini App</b> — там можно прикинуть стоимость бота или приложения, "
        "посмотреть каталог, примеры работ и сразу отправить заявку.\n\n"
        "Нажмите кнопку <b>«Открыть интерактивный Mini App»</b> внизу экрана."
    )

    await message.answer(
        text=greeting,
        reply_markup=build_webapp_reply_keyboard(webapp_url),
    )

    links_note = (
        f'Полезные ссылки: <a href="{PORTFOLIO_URL}">сайт-визитка с работами</a>, '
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
    """Принимает JSON из Telegram.WebApp.sendData(), отвечает заказчику и уведомляет админа."""
    if not message.web_app_data:
        return

    raw_data = message.web_app_data.data
    user = message.from_user
    logger.info(
        "Получены web_app_data от user_id=%s username=%s (%d байт)",
        user.id if user else "unknown",
        user.username if user else "unknown",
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

    kwork_url = resolve_kwork_url(payload)

    # 1. Ответ заказчику с прямой кнопкой на нужный кворк Kwork
    customer_text = format_customer_reply(payload)
    await message.answer(
        text=customer_text,
        reply_markup=build_links_inline_keyboard(kwork_url),
        disable_web_page_preview=True,
    )

    # 2. Реальное уведомление Максиму (ADMIN_CHAT_ID) с контактом заказчика и деталями
    if admin_chat_id:
        admin_text = format_admin_notification(payload, user)
        try:
            await bot.send_message(
                chat_id=admin_chat_id,
                text=admin_text,
                reply_markup=build_admin_inline_keyboard(user, kwork_url),
                disable_web_page_preview=True,
            )
            logger.info("Уведомление о заявке успешно отправлено админу chat_id=%s", admin_chat_id)
        except TelegramAPIError as exc:
            logger.error("Не удалось отправить заявку админу chat_id=%s: %s", admin_chat_id, exc)
    else:
        logger.warning("ADMIN_CHAT_ID не задан — заявка не переслана админу.")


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

    logger.info(
        "Запуск Yabl1ch Studio Bot (WEBAPP_URL=%s, ADMIN_CHAT_ID=%s)...",
        webapp_url,
        admin_chat_id if admin_chat_id is not None else "NOT_SET",
    )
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
