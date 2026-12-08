# Stationery Store (`stationery-store`)

## Описание проекта
Серверная часть и база данных для проекта **«Интернет-магазин канцелярии»**.
Проект разворачивается в контейнерах Docker с использованием **Node.js (Express + Sequelize)** и **PostgreSQL**.

Основные сущности базы данных:
- `categories` — иерархический справочник категорий канцелярских товаров (с самоссылкой `parent_category_id`: например, *Письменные принадлежности → Гелевые и шариковые ручки*)
- `suppliers` — поставщики и производители канцелярских товаров
- `products` — каталог товаров (артикул `sku`, название, бренд, единица измерения, описание, цена, остаток на складе, доступность, связи с категорией и поставщиком)
- `customers` — покупатели (ФИО, email, телефон, адрес доставки)
- `orders` — заказы (статус, итоговая сумма, способ оплаты, адрес доставки, дата заказа)
- `order_items` — позиции заказов (товар, количество, цена за единицу, уникальный индекс на пару `order_id` + `product_id`)
- `reviews` — отзывы покупателей о товарах (оценка от 1 до 5, комментарий)

## Структура проекта
```text
.
├── stationery-app/
│   ├── app/
│   │   ├── config/
│   │   │   └── db.config.js
│   │   └── models/
│   │       ├── index.js
│   │       ├── references.model.js
│   │       ├── seed.js
│   │       ├── category.model.js
│   │       ├── supplier.model.js
│   │       ├── product.model.js
│   │       ├── customer.model.js
│   │       ├── order.model.js
│   │       ├── orderItem.model.js
│   │       └── review.model.js
│   ├── .dockerignore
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
   docker compose up -d --build
   ```
3. Проверьте работу сервера в браузере или через `curl`:
   - `http://localhost:6868/` — ответ `{"message":"Welcome to stationery-app application."}`
   - `http://localhost:6868/health` — проверка подключения к PostgreSQL

## Автор проекта
Сидамет
