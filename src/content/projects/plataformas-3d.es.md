---
title: Plataformas 3D en Godot · Prueba de concepto
summary: Un nivel de plataformas 3D jugable de principio a fin, con control de personaje ajustado, enemigos, obstáculos, puntos de control y shaders propios de agua y terreno.
lang: es
stack: [Godot 4, GDScript, Shaders (GLSL), Diseño de niveles]
cover: ./img/plataformas-3d/portada.jpg
order: 4
gallery:
  - src: ./img/plataformas-3d/salto.jpg
    alt: Partida en curso con cámara en tercera persona y HUD de tiempo, monedas y caídas.
  - src: ./img/plataformas-3d/obstaculos.jpg
    alt: Barra giratoria que hay que saltar antes de llegar a la meta.
  - src: ./img/plataformas-3d/meta.jpg
    alt: Plataforma final con la bandera de meta.
  - src: ./img/plataformas-3d/vista-general.jpg
    alt: Vista general del nivel completo sobre el agua animada.
---

## El objetivo

Validar en poco tiempo la base de un juego de plataformas 3D: que moverse y saltar **se sienta bien**, que el nivel tenga ritmo y que todo esté preparado para crecer con más niveles y personajes.

## Qué incluye

- **Control del personaje** con aceleración y frenado distintos en suelo y aire, carrera, salto de altura variable, *coyote time* y búfer de salto: los trucos que hacen que un plataformas responda como el jugador espera.
- **Cámara en tercera persona** que gira con el ratón, sigue al personaje con suavizado y se acerca sola si una pared se interpone.
- **Enemigos** que patrullan: si caes encima los aplastas y rebotas; si los tocas de lado, pierdes.
- **Obstáculos**: plataformas móviles que arrastran al jugador, pinchos y una barra giratoria.
- **Puntos de control** con animación, monedas coleccionables, meta y **HUD** con tiempo, monedas y caídas.
- Personaje **animado** según lo que hace (quieto, caminar, correr, saltar, caer…).

## Decisiones técnicas

- **Shaders propios** para el agua (olas, brillo y espuma animados) y para el terreno (césped en damero y bordes ondulados que se adaptan a cualquier tamaño de bloque), en lugar de texturas pintadas a mano.
- Valores de juego expuestos en el Inspector (alturas de salto, velocidades, tiempos) para ajustar la sensación **sin tocar código**.
- Escenas reutilizables (enemigo, plataforma, moneda, punto de control) para montar niveles nuevos arrastrando piezas.
- Modelos 3D de los paquetes gratuitos **KayKit** y **Kenney**; la programación, los shaders y el diseño del nivel son propios.
