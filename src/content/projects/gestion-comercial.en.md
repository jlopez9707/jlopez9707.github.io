---
title: Sales management panel (SaaS)
summary: An admin platform to manage products, categories, orders and stock, with role-based access control, in two languages.
lang: en
stack: [Laravel 12, PHP, Filament 4, Tailwind CSS, Pest]
cover: ./img/gestion-comercial/portada.png
repo: https://github.com/jlopez9707/laravel-saas
order: 2
gallery:
  - src: ./img/gestion-comercial/nuevo-pedido.png
    alt: Creating an order by picking products from the table; the total is calculated automatically.
  - src: ./img/gestion-comercial/pedidos.png
    alt: Order list with status, date, total and quick status change.
  - src: ./img/gestion-comercial/productos.png
    alt: Product catalog with price, stock and category filter.
---

## The challenge

Many small businesses track orders and stock in spreadsheets: sales are lost to stock-outs, nobody knows which order is in which state, and anyone can change anything.

## The solution

A SaaS application base with a modern admin panel:

- **Orders** with interactive product and quantity selection and an **automatically calculated total**.
- **Stock control**: orders deduct inventory and show what's available at the time of sale.
- Product **catalog** organized by categories, with filters and search.
- Order statuses (created, completed, canceled) changed in one click from the list.
- Granular **roles and permissions**: each user only sees and does what they're allowed to.
- **Spanish and English** interface with a language switcher.

## Technical decisions

- **Laravel 12 + Filament 4** to build a complete, secure panel quickly without giving up customization (a custom component for the order's product table).
- **Filament Shield** for roles and permissions.
- Works with PostgreSQL, MySQL or SQLite.
- Automated tests with **Pest**.
