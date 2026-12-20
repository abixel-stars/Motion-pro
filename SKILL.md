---
name: motion-pro
description: >
  General-purpose web motion system with 16 runnable
  samples and reusable CSS and JavaScript modules. Use when building,
  fixing, copying, or extending polished web motion:
  greeting preloader, column wipe, menu morph, hero blur stagger, hanging
  cards, FLIP morphs, liquid glass,
  marquee, terminal, and cursor reticle.
---

# Motion Pro

This package is a general-purpose web motion system. It is not a
note file. Every motion has a runnable sample under `examples/`, and the
shared implementation lives under `src/`.

## Start here

1. Open https://abixel-stars.github.io/Motion-pro/ or `index.html` to run all 16 samples.
2. Copy `src/motion.css` for tokens, keyframes, materials, and demo surfaces.
3. Load `src/motion.js` for preloader, column wipe, menu morph, particles,
   and reticle helpers.
4. Load `src/hanging.js` for the rope layout, inertia, pendulum, and hover
   spring.
5. Load `src/flip.js` for shared-element clone flights.

## Motion rules

- One easing carries almost everything: `cubic-bezier(.22,1,.36,1)`.
- Animate `transform`, `opacity`, and `filter: blur()` first. The form
  reveal is the one deliberate layout animation.
- Blur is the signature. Elements arrive blurred, shifted down 12 to 18 px,
  then sharpen.
- Stagger steps stay between 55 and 70 ms. Base delay stays between 180 and
  320 ms so the eye lands before movement starts.
- One animation source owns each element or joint. Two systems writing the
  same transform caused the hanging badge desync bug.
- Clone image and badge as one unit in FLIP flights. Use one timing and no
  stagger.
- Liquid glass fill stays at or below .58 alpha. Opaque glass is rejected.
- Touch hover backgrounds must clear after tap.

## Reduced motion

Check `prefers-reduced-motion` before starting rAF, WAAPI, canvas, or clone
flights. In CSS, force the final state visible with opacity 1, transform
none, and filter none. Never leave content hidden behind an animation that
will not run.

Covered behavior includes instant route and theme swaps, skipped preloader,
disabled particles and loops, visible hero words, unshrunk menu page,
instant rope position, no FLIP flight, and no reticle.

## Inventory

| # | Motion | Group | Sample |
|---|---|---|---|
| 01 | Greeting Preloader | Entrances | [Demo](examples/01-greeting-preloader/index.html) |
| 02 | Hero Word Blur Stagger | Entrances | [Demo](examples/02-hero-word-blur-stagger/index.html) |
| 03 | Column Wipe | Transitions | [Demo](examples/03-column-wipe/index.html) |
| 04 | Menu Morph | Transitions | [Demo](examples/04-menu-morph/index.html) |
| 05 | Liquid Glass | Materials | [Demo](examples/05-liquid-glass/index.html) |
| 06 | Pixel Particles Drift | Ambient | [Demo](examples/06-pixel-particles/index.html) |
| 07 | Hero Glitch | Ambient | [Demo](examples/07-hero-glitch/index.html) |
| 08 | Marquee Dual Row | Ambient | [Demo](examples/08-marquee/index.html) |
| 09 | Hanging Cards | Hanging cards | [Demo](examples/09-hanging-cards/index.html) |
| 10 | FLIP Morph | Transitions | [Demo](examples/10-flip-morph/index.html) |
| 11 | Card and Button Hovers | Micro-interactions | [Demo](examples/11-card-button-hovers/index.html) |
| 12 | View Toggle Slide | Micro-interactions | [Demo](examples/12-view-toggle/index.html) |
| 13 | Form Reveal | Micro-interactions | [Demo](examples/13-form-reveal/index.html) |
| 14 | Dialog Rise | Transitions | [Demo](examples/14-dialog-rise/index.html) |
| 15 | Terminal Open and Blink | Micro-interactions | [Demo](examples/15-terminal-blink/index.html) |
| 16 | Cursor Reticle Lag | Micro-interactions | [Demo](examples/16-cursor-reticle/index.html) |

## Source modules

- `src/motion.css`: tokens, keyframes, materials, surfaces, reduced motion.
- `src/motion.js`: preloader, stagger, wipe, menu morph, particles, reticle.
- `src/hanging.js`: rope geometry, inertia, wrap, pendulum, hover spring.
- `src/flip.js`: clone flights, the FLIP fallback for View Transitions.

Load only the modules a sample needs. Every sample is visually distinct
and carries specification chips for trigger, timing, and key values.

## Deduplication

Similar motions were merged and only the best sample of each kind is kept:
one entrance stagger, one wipe, one FLIP morph, one hanging-cards system,
one ambient strip loop. Do not re-add per-surface variants of the same motion;
change target, stagger step, or timing on the kept sample instead.

## Exact values to preserve

- Preloader: Halo 900 ms, 18 greetings every 120 ms, finish 300 ms after
  returning to Halo, safety cap 5200 ms.
- Column wipe: 5 columns, .42 s per phase, 42 ms stagger, swap at 600 ms.
  460 ms, clear at 1350 ms.
- Menu morph: 580 ms open, 520 ms close, page scale .92 with blur 3 px.
- Hanging cards: perspective 1000 px, depth step 210 px, peg at 8 percent,
  pendulum spring k 29.8 and c 2.0, hover spring k 28 and c 5.3.
- FLIP: 560 ms shared-element flight, safety cleanup at
  duration plus delay plus 150 ms.

## Verification

Run each sample on a phone-sized viewport and a desktop viewport. Check tap
targets, hover sticking, drag versus scroll, and back hanging cards.
A server probe alone is not proof.

## Modern web APIs

Samples prefer native platform APIs, checked against Modern Web Guidance:
cross-document and same-document View Transitions with a FLIP fallback,
scroll-driven animations for progress, native dialog with
light dismiss plus starting-style entry and exit, color-scheme with
light-dark tokens, container queries, and reduced-motion gates on every
non-essential motion.
