# Stationery Store (`stationery-store`)

## Описание проекта
Серверная часть и база данных для проекта **«Интернет-магазин канцелярии»**.
Проект разворачивается в контейнерах Docker с использованием **Node.js (Express + Sequelize)** и **PostgreSQL**.

Основные сущности базы данных:
- `categories` — категории канцелярских товаров (ручки, тетради, бумага, офисные принадлежности и др.)
- `products` — каталог товаров (артикул, название, бренд, описание, цена, остаток на складе, доступность)
- `customers` — покупатели (ФИО, email, телефон, адрес доставки)
- `orders` — заказы (статус, итоговая сумма, дата заказа)
- `order_items` — позиции заказов (товар, количество, цена за единицу)

## Структура проекта
```text
.
├── stationery-app/
│   ├── app/
│   │   ├── config/
│   │   │   └── db.config.js
│   │   └── models/
│   │       ├── index.js
│   │       ├── category.model.js
│   │       ├── product.model.js
│   │       ├── customer.model.js
│   │       ├── order.model.js
│   │       └── orderItem.model.js
│   ├── .env.sample
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

## Запуск проекта в Docker
1. Скопируйте `.env.example` в `.env` (при необходимости измените значения):
   ```bash
   cp .env.example .env
   ```
2. Запустите контейнеры PostgreSQL и Node.js:
   ```bash
   docker compose up -d
   ```
3. Проверьте работу сервера в браузере или через `curl`:
   - `http://localhost:6868/` — ответ `{"message":"Welcome to stationery-app application."}`
   - `http://localhost:6868/health` — проверка подключения к PostgreSQL

## Автор проекта
Сидамет
