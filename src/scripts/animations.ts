/**
 * Animaciones del sitio con Motion (https://motion.dev), versión vanilla.
 *
 * Marcado que usa este archivo:
 *  - data-hero="badge|role|subtitle|actions" y [data-word]  → entrada de la portada
 *  - data-hero-glow                                         → resplandor que sigue al ratón
 *  - data-reveal                                            → aparece al entrar en pantalla
 *  - data-reveal-group > data-reveal-item                   → hijos en cascada
 *  - data-tilt                                              → inclinación 3D con el ratón
 *  - data-magnetic                                          → botón magnético
 *  - data-scroll-line="x|y" (+ data-scroll-target="#id")    → línea que se dibuja con el scroll
 *
 * Mejora progresiva: el <head> solo añade la clase .anim-ready (que oculta los elementos
 * a animar) si el usuario no pide reducir movimiento, y la retira si este script no carga.
 */
import { animate, inView, scroll, stagger } from 'motion';

declare global {
  interface Window {
    __animReady?: boolean;
  }
}

const root = document.documentElement;
const enabled = root.classList.contains('anim-ready');
window.__animReady = true;

const spring = { type: 'spring', visualDuration: 0.6, bounce: 0.25 } as const;
const softSpring = { type: 'spring', visualDuration: 0.4, bounce: 0.35 } as const;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = (sel: string, scope: ParentNode = document) => Array.from(scope.querySelectorAll<HTMLElement>(sel));

function heroIntro() {
  const words = $$('[data-word]');
  const part = (name: string) => document.querySelector<HTMLElement>(`[data-hero="${name}"]`);

  animate(part('badge')!, { opacity: [0, 1], y: [12, 0] }, { ...spring, delay: 0.05 });
  animate(part('role')!, { opacity: [0, 1], y: [12, 0] }, { ...spring, delay: 0.12 });
  animate(
    words,
    { opacity: [0, 1], y: [28, 0], filter: ['blur(8px)', 'blur(0px)'] },
    { ...spring, delay: stagger(0.06, { startDelay: 0.2 }) },
  );
  const after = 0.3 + words.length * 0.06;
  animate(part('subtitle')!, { opacity: [0, 1], y: [16, 0] }, { ...spring, delay: after });
  animate(
    $$('[data-hero="actions"] > *'),
    { opacity: [0, 1], y: [16, 0] },
    { ...spring, delay: stagger(0.08, { startDelay: after + 0.1 }) },
  );
}

function heroGlow() {
  const glow = document.querySelector<HTMLElement>('[data-hero-glow]');
  const hero = glow?.closest('section');
  if (!glow || !hero || !canHover) return;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.35;
    const y = (e.clientY - r.top - r.height / 2) * 0.25;
    animate(glow, { x, y }, { type: 'spring', stiffness: 60, damping: 20 });
  });
  hero.addEventListener('pointerleave', () => animate(glow, { x: 0, y: 0 }, spring));
}

function reveals() {
  inView(
    '[data-reveal]',
    (el) => {
      animate(el, { opacity: [0, 1], y: [24, 0] }, spring);
    },
    { amount: 0.3 },
  );

  inView(
    '[data-reveal-group]',
    (group) => {
      const items = $$('[data-reveal-item]', group);
      animate(
        items,
        { opacity: [0, 1], y: [24, 0], scale: [0.97, 1] },
        { ...spring, delay: stagger(Number((group as HTMLElement).dataset.stagger ?? 0.08)) },
      );
    },
    { amount: 0.2 },
  );
}

function scrollLines() {
  for (const line of $$('[data-scroll-line]')) {
    const axis = line.dataset.scrollLine === 'y' ? 'scaleY' : 'scaleX';
    const target = line.dataset.scrollTarget
      ? document.querySelector(line.dataset.scrollTarget) ?? line.parentElement!
      : line.parentElement!;
    scroll(animate(line, { [axis]: [0, 1] }, { ease: 'linear' }), {
      target,
      offset: ['start 85%', 'end 60%'],
    });
  }
}

function tilt() {
  if (!canHover) return;
  for (const card of $$('[data-tilt]')) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      animate(card, { rotateY: px * 8, rotateX: -py * 8, y: -4 }, { type: 'spring', stiffness: 250, damping: 20 });
    });
    card.addEventListener('pointerleave', () => animate(card, { rotateX: 0, rotateY: 0, y: 0 }, softSpring));
  }
}

function magnetic() {
  if (!canHover) return;
  for (const el of $$('[data-magnetic]')) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      animate(el, { x, y }, { type: 'spring', stiffness: 300, damping: 18 });
    });
    el.addEventListener('pointerleave', () => animate(el, { x: 0, y: 0 }, softSpring));
  }
}

if (enabled) {
  heroIntro();
  heroGlow();
  reveals();
  scrollLines();
  tilt();
  magnetic();
}
