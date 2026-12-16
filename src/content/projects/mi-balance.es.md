---
title: Mi Balance · App de finanzas personales
summary: App Android para registrar ingresos, gastos y transferencias entre cuentas, con reportes visuales. Funciona sin conexión y los datos nunca salen del teléfono.
lang: es
stack: [Flutter, Dart, Riverpod, SQLite (Drift), fl_chart]
cover: ./img/mi-balance/portada.png
repo: https://github.com/jlopez9707/mi_balance
order: 3
galleryLayout: phone
gallery:
  - src: ./img/mi-balance/inicio.png
    alt: Inicio con el saldo total, el resumen del mes y las cuentas.
  - src: ./img/mi-balance/movimientos.png
    alt: Historial de movimientos agrupado por día, con búsqueda y filtros.
  - src: ./img/mi-balance/reportes.png
    alt: Reporte de gastos del mes por categoría.
  - src: ./img/mi-balance/nuevo.png
    alt: Registro de un gasto con calculadora integrada.
  - src: ./img/mi-balance/inicio-oscuro.png
    alt: Tema oscuro.
---

## El reto

Las apps de finanzas suelen pedir cuenta, conexión y permisos de más, y son complicadas para quien solo quiere saber en qué se le va el dinero.

## La solución

Una app sencilla y rápida que funciona **100 % sin conexión**: los datos viven en el teléfono.

- **Cuentas** (efectivo, banco, billetera digital, tarjeta…) y **transferencias** entre ellas.
- Ingresos y gastos con **calculadora integrada** y posibilidad de **dividir un gasto en varias categorías**.
- **Resumen del mes** con ingresos, gastos y ganancia neta.
- **Historial** agrupado por día, con búsqueda y filtros.
- **Reportes** por categoría (anillo y barras), por mes o por año.
- **Varias monedas**, respaldo y restauración de datos, tema claro y oscuro y tamaño de letra ajustable.
- Bienvenida y **guía interactiva** para empezar sin manual. En español e inglés.

## Decisiones técnicas

- **Flutter** con **Riverpod** para el estado y **go_router** para la navegación.
- Base de datos local **SQLite con Drift**, con migraciones y consultas reactivas: la interfaz se actualiza sola al registrar un movimiento.
- Arquitectura por capas (datos, dominio, funcionalidades) preparada para añadir sincronización en la nube más adelante.
- **168 pruebas automáticas** de lógica de negocio, base de datos e interfaz.
