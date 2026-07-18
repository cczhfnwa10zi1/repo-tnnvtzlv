import logging

import httpx

from .config import get_settings
from .models import ContactRequest

logger = logging.getLogger(__name__)

TELEGRAM_API = "https://api.telegram.org"


def _format_message(payload: ContactRequest) -> str:
    return (
        "\U0001F4E9 <b>Новая заявка с сайта WS Test</b>\n\n"
        f"<b>Имя:</b> {payload.name}\n"
        f"<b>Email:</b> {payload.email}\n"
        f"<b>Телефон:</b> {payload.phone or '—'}\n"
        f"<b>Сообщение:</b>\n{payload.message}"
    )


async def send_contact_notification(payload: ContactRequest) -> bool:
    """Send a Telegram notification about a new contact request.

    Returns True if the message was delivered. When Telegram credentials are
    not configured the request is logged and the function returns False, so the
    contact endpoint keeps working in local/demo environments.
    """
    settings = get_settings()
    if not settings.telegram_enabled:
        logger.warning(
            "Telegram is not configured; logging contact request from %s", payload.email
        )
        return False

    url = f"{TELEGRAM_API}/bot{settings.telegram_bot_token}/sendMessage"
    body = {
        "chat_id": settings.telegram_chat_id,
        "text": _format_message(payload),
        "parse_mode": "HTML",
    }
    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.post(url, json=body)
            resp.raise_for_status()
        return True
    except httpx.HTTPError as exc:
        logger.error("Failed to deliver Telegram notification: %s", exc)
        return False
