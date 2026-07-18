import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .models import ContactRequest, ContactResponse
from .telegram import send_contact_notification

logging.basicConfig(level=logging.INFO)

app = FastAPI(
    title="WS Test API",
    description="Backend for the WS Test corporate website: contact form intake "
    "and Telegram notifications.",
    version="1.0.0",
)

settings = get_settings()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health() -> dict[str, object]:
    return {"status": "ok", "telegram_configured": settings.telegram_enabled}


@app.post("/api/contact", response_model=ContactResponse)
async def contact(payload: ContactRequest) -> ContactResponse:
    delivered = await send_contact_notification(payload)
    detail = (
        "Заявка отправлена, мы свяжемся с вами в ближайшее время."
        if delivered
        else "Заявка принята. Уведомления в Telegram отключены на сервере."
    )
    return ContactResponse(ok=True, detail=detail)
