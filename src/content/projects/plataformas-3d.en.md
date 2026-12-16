---
title: 3D platformer in Godot · Proof of concept
summary: A fully playable 3D platformer level with tight character controls, enemies, obstacles, checkpoints and custom water and terrain shaders.
lang: en
stack: [Godot 4, GDScript, Shaders (GLSL), Level design]
cover: ./img/plataformas-3d/portada.jpg
order: 4
gallery:
  - src: ./img/plataformas-3d/salto.jpg
    alt: Gameplay with third-person camera and a HUD showing time, coins and falls.
  - src: ./img/plataformas-3d/obstaculos.jpg
    alt: Rotating bar to jump over before reaching the goal.
  - src: ./img/plataformas-3d/meta.jpg
    alt: Final platform with the goal flag.
  - src: ./img/plataformas-3d/vista-general.jpg
    alt: Overview of the whole level over the animated water.
---

## The goal

Quickly validate the foundation of a 3D platformer: movement and jumping that **feel good**, a level with good pacing, and everything ready to grow with more levels and characters.

## What's included

- **Character controls** with separate ground and air acceleration and braking, running, variable jump height, coyote time and jump buffering: the tricks that make a platformer respond the way players expect.
- **Third-person camera** that rotates with the mouse, follows the character smoothly and moves in automatically when a wall gets in the way.
- **Patrolling enemies**: land on them to squash them and bounce; touch them from the side and you lose.
- **Obstacles**: moving platforms that carry the player, spikes and a rotating bar.
- Animated **checkpoints**, collectible coins, a goal and a **HUD** with time, coins and falls.
- A character **animated** according to what it's doing (idle, walk, run, jump, fall…).

## Technical decisions

- **Custom shaders** for the water (animated waves, highlights and foam) and the terrain (checkered grass and wavy edges that adapt to any block size) instead of hand-painted textures.
- Gameplay values exposed in the Inspector (jump heights, speeds, timings) to tune the feel **without touching code**.
- Reusable scenes (enemy, platform, coin, checkpoint) to build new levels by dragging pieces in.
- 3D models from the free **KayKit** and **Kenney** packs; the programming, shaders and level design are my own.
