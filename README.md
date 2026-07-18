# WS Test — корпоративный сайт-визитка

Современный минималистичный корпоративный сайт компании **WS Test** с формой
обратной связи, уведомлениями в Telegram, базовым SEO и подключением аналитики.

Проект состоит из двух частей:

- **`frontend/`** — Next.js 14 (App Router, TypeScript). Адаптивный сайт со
  страницами: Главная, О компании, Услуги, Портфолио / Кейсы, Контакты.
- **`backend/`** — FastAPI. Принимает заявки с формы обратной связи и отправляет
  уведомления в Telegram.

## Возможности

- Адаптивная вёрстка (мобильные и десктоп).
- Форма обратной связи с отправкой заявок на бэкенд.
- Уведомления о новых заявках в Telegram-бот.
- Базовое SEO: мета-теги, OpenGraph, `sitemap.xml`, `robots.txt`.
- Подключение Яндекс Метрики и Google Analytics через переменные окружения.

## Технологии

| Слой      | Технологии                              |
| --------- | --------------------------------------- |
| Frontend  | Next.js 14, React 18, TypeScript, CSS   |
| Backend   | FastAPI, Uvicorn, Pydantic, httpx       |

## Требования

- Node.js 20+
- Python 3.10+

## Запуск бэкенда (FastAPI)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# настроить Telegram (необязательно для локального запуска)
cp .env.example .env
# заполните TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID

uvicorn app.main:app --reload --port 8000
```

Проверка: `http://localhost:8000/api/health` → `{"status":"ok", ...}`.
Документация API (Swagger): `http://localhost:8000/docs`.

Если Telegram не настроен, заявки всё равно принимаются (записываются в лог
сервера), поэтому фронтенд работает без дополнительной настройки.

## Запуск фронтенда (Next.js)

```bash
cd frontend
npm install

cp .env.example .env.local
# при необходимости измените NEXT_PUBLIC_API_BASE_URL / аналитику

npm run dev
```

Сайт: `http://localhost:3000`.

## Переменные окружения

### backend/.env

| Переменная            | Описание                                   |
| --------------------- | ------------------------------------------ |
| `TELEGRAM_BOT_TOKEN`  | Токен бота от @BotFather                   |
| `TELEGRAM_CHAT_ID`    | ID чата/пользователя для уведомлений       |
| `CORS_ORIGINS`        | Разрешённые origin фронтенда (через запятую)|

### frontend/.env.local

| Переменная                        | Описание                            |
| --------------------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL`        | URL бэкенда (по умолчанию :8000)    |
| `NEXT_PUBLIC_SITE_URL`            | Публичный URL сайта (для SEO)       |
| `NEXT_PUBLIC_YANDEX_METRIKA_ID`   | ID счётчика Яндекс Метрики          |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`   | ID Google Analytics (G-XXXX)        |

## Сборка фронтенда

```bash
cd frontend
npm run build
npm start
```

## Настройка Telegram-уведомлений

1. Создайте бота через [@BotFather](https://t.me/BotFather) и получите токен.
2. Узнайте свой `chat_id` (например, через [@userinfobot](https://t.me/userinfobot)).
3. Впишите значения в `backend/.env`.
4. Перезапустите бэкенд — заявки с формы будут приходить в Telegram.
