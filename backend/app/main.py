"""FastAPI backend для сайта компании Test Doc.

Предоставляет данные об услугах и портфолио, обработку формы обратной
связи, поиск по сайту и карту сайта (sitemap.xml).
"""

import os
import uuid
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response

from .data import COMPANY, PORTFOLIO, SERVICES
from .models import ContactRequest, ContactResponse, SearchResult

app = FastAPI(
    title="Test Doc API",
    description="Backend информационного сайта софтверной компании Test Doc.",
    version="1.0.0",
)

# Разрешаем запросы с фронтенда (Next.js) в режиме разработки.
_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in _origins if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SITE_URL = os.getenv("SITE_URL", "http://localhost:3000")

# Хранилище сообщений формы обратной связи (в памяти, для демонстрации).
_messages: list[dict] = []


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok"}


@app.get("/api/company")
def get_company() -> dict:
    return COMPANY


@app.get("/api/services")
def get_services() -> dict:
    return {"items": SERVICES}


@app.get("/api/services/{service_id}")
def get_service(service_id: str) -> dict:
    for service in SERVICES:
        if service["id"] == service_id:
            return service
    raise HTTPException(status_code=404, detail="Услуга не найдена")


@app.get("/api/portfolio")
def get_portfolio(category: str | None = None) -> dict:
    items = PORTFOLIO
    if category:
        items = [p for p in PORTFOLIO if p["category"] == category]
    categories = sorted({p["category"] for p in PORTFOLIO})
    return {"items": items, "categories": categories}


@app.post("/api/contact", response_model=ContactResponse)
def submit_contact(payload: ContactRequest) -> ContactResponse:
    message_id = str(uuid.uuid4())
    received_at = datetime.now(timezone.utc)
    _messages.append(
        {
            "id": message_id,
            "name": payload.name,
            "email": payload.email,
            "message": payload.message,
            "received_at": received_at.isoformat(),
        }
    )
    return ContactResponse(ok=True, id=message_id, received_at=received_at)


@app.get("/api/search", response_model=dict)
def search(q: str = Query(..., min_length=1)) -> dict:
    term = q.strip().lower()
    results: list[SearchResult] = []

    def _match(*fields: str) -> bool:
        return any(term in (f or "").lower() for f in fields)

    for service in SERVICES:
        if _match(service["title"], service["short"], service["description"], *service["tags"]):
            results.append(
                SearchResult(
                    type="Услуга",
                    id=service["id"],
                    title=service["title"],
                    excerpt=service["short"],
                    url=f"/services#{service['id']}",
                )
            )

    for project in PORTFOLIO:
        if _match(project["title"], project["description"], project["category"], *project["tags"]):
            results.append(
                SearchResult(
                    type="Проект",
                    id=project["id"],
                    title=project["title"],
                    excerpt=project["description"],
                    url=f"/portfolio#{project['id']}",
                )
            )

    static_pages = [
        ("home", "Главная", COMPANY["tagline"], "/"),
        ("about", "О компании", COMPANY["description"], "/about"),
        ("contacts", "Контакты", "Свяжитесь с нами: " + COMPANY["email"], "/contacts"),
    ]
    for page_id, title, excerpt, url in static_pages:
        if _match(title, excerpt):
            results.append(
                SearchResult(type="Страница", id=page_id, title=title, excerpt=excerpt, url=url)
            )

    return {"query": q, "count": len(results), "results": [r.model_dump() for r in results]}


@app.get("/sitemap.xml")
def sitemap() -> Response:
    urls = ["/", "/about", "/services", "/portfolio", "/contacts"]
    lastmod = datetime.now(timezone.utc).date().isoformat()
    items = "".join(
        f"<url><loc>{SITE_URL}{path}</loc><lastmod>{lastmod}</lastmod></url>"
        for path in urls
    )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        f"{items}</urlset>"
    )
    return Response(content=xml, media_type="application/xml")
