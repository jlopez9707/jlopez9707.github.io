---
title: Mi Balance · Personal finance app
summary: An Android app to track income, expenses and transfers between accounts, with visual reports. Works offline and your data never leaves the phone.
lang: en
stack: [Flutter, Dart, Riverpod, SQLite (Drift), fl_chart]
cover: ./img/mi-balance/portada.png
repo: https://github.com/jlopez9707/mi_balance
order: 3
galleryLayout: phone
gallery:
  - src: ./img/mi-balance/inicio.png
    alt: Home with total balance, monthly summary and accounts.
  - src: ./img/mi-balance/movimientos.png
    alt: Transaction history grouped by day, with search and filters.
  - src: ./img/mi-balance/reportes.png
    alt: Monthly expense report by category.
  - src: ./img/mi-balance/nuevo.png
    alt: Adding an expense with the built-in calculator.
  - src: ./img/mi-balance/inicio-oscuro.png
    alt: Dark theme.
---

## The challenge

Finance apps often require an account, a connection and too many permissions, and they're complicated for people who just want to know where their money goes.

## The solution

A simple, fast app that works **100 % offline**: the data lives on the phone.

- **Accounts** (cash, bank, digital wallet, card…) and **transfers** between them.
- Income and expenses with a **built-in calculator** and the option to **split an expense across categories**.
- **Monthly summary** with income, expenses and net profit.
- **History** grouped by day, with search and filters.
- **Reports** by category (donut and bar charts), by month or year.
- **Multiple currencies**, data backup and restore, light and dark themes and adjustable text size.
- Welcome screens and an **interactive guide** to get started without a manual. In Spanish and English.

## Technical decisions

- **Flutter** with **Riverpod** for state and **go_router** for navigation.
- Local **SQLite database with Drift**, with migrations and reactive queries: the UI updates itself when a transaction is added.
- Layered architecture (data, domain, features) ready to add cloud sync later.
- **168 automated tests** covering business logic, database and UI.
