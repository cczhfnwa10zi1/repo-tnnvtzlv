# Test Doc — сайт софтверной компании

Информационный веб-сайт для компании, разрабатывающей программное обеспечение.
Демонстрирует услуги, портфолио и контактную информацию.

- **Frontend:** Next.js 14 (App Router, TypeScript)
- **Backend:** FastAPI (Python)

## Возможности

- Адаптивный минималистичный дизайн (палитра `#3498db`, `#2ecc71`, `#9b59b6`)
- Страницы: Главная, О компании, Услуги, Портфолио, Контакты
- Форма обратной связи (`POST /api/contact`)
- Поиск по сайту (`GET /api/search?q=...`, страница `/search`)
- Карта сайта (`GET /sitemap.xml`)
- Фильтр проектов портфолио по категориям

## Структура

```
backend/          FastAPI-приложение
  app/
    main.py       эндпоинты API и sitemap
    data.py       контент (компания, услуги, портфолио)
    models.py     Pydantic-модели
  requirements.txt
frontend/         Next.js-приложение
  app/            страницы (App Router)
  components/     Header, Footer, карточки
  lib/api.ts      клиент API
  next.config.js  проксирование /api и /sitemap.xml на backend
```

## Запуск локально

Требуется Node.js 20+ и Python 3.10+.

### 1. Backend (порт 8000)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API-документация: http://localhost:8000/docs

### 2. Frontend (порт 3000)

В отдельном терминале:

```bash
cd frontend
npm install
npm run dev
```

Сайт: http://localhost:3000

Frontend проксирует запросы `/api/*` и `/sitemap.xml` на backend
(`http://localhost:8000` по умолчанию). Чтобы указать другой адрес backend,
задайте переменную окружения `BACKEND_URL`.

## Продакшн-сборка

```bash
cd frontend
npm run build
npm run start
```

## Переменные окружения

| Переменная      | Где         | По умолчанию                                        | Описание                          |
| --------------- | ----------- | --------------------------------------------------- | --------------------------------- |
| `BACKEND_URL`   | frontend    | `http://localhost:8000`                             | адрес backend для проксирования   |
| `CORS_ORIGINS`  | backend     | `http://localhost:3000,http://127.0.0.1:3000`       | разрешённые источники (CORS)      |
| `SITE_URL`      | backend     | `http://localhost:3000`                             | базовый URL для ссылок в sitemap  |
