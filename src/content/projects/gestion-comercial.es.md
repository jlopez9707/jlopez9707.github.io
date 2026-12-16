---
title: Panel de gestión comercial (SaaS)
summary: Plataforma administrativa para gestionar productos, categorías, pedidos y stock, con control de acceso por roles y en dos idiomas.
lang: es
stack: [Laravel 12, PHP, Filament 4, Tailwind CSS, Pest]
cover: ./img/gestion-comercial/portada.png
repo: https://github.com/jlopez9707/laravel-saas
order: 2
gallery:
  - src: ./img/gestion-comercial/nuevo-pedido.png
    alt: Creación de un pedido seleccionando productos de la tabla; el total se calcula automáticamente.
  - src: ./img/gestion-comercial/pedidos.png
    alt: Listado de pedidos con estado, fecha, total y cambio rápido de estado.
  - src: ./img/gestion-comercial/productos.png
    alt: Catálogo de productos con precio, stock y filtro por categoría.
---

## El reto

Muchos negocios pequeños llevan pedidos y stock en hojas de cálculo: se pierden ventas por falta de existencias, nadie sabe qué pedido está en qué estado y cualquiera puede modificarlo todo.

## La solución

Una base de aplicación SaaS con un panel administrativo moderno:

- **Pedidos** con selección interactiva de productos y cantidades, y **cálculo automático del total**.
- **Control de stock**: el pedido descuenta existencias y muestra lo disponible en el momento de vender.
- **Catálogo** de productos organizado por categorías, con filtros y búsqueda.
- Estados del pedido (creado, completado, cancelado) que se cambian con un clic desde el listado.
- **Roles y permisos** granulares: cada usuario ve y hace solo lo que le corresponde.
- Interfaz en **español e inglés** con selector de idioma.

## Decisiones técnicas

- **Laravel 12 + Filament 4** para construir un panel completo y seguro en poco tiempo, sin sacrificar personalización (componente propio para la tabla de productos del pedido).
- **Filament Shield** para la gestión de roles y permisos.
- Compatible con PostgreSQL, MySQL o SQLite.
- Pruebas automáticas con **Pest**.
