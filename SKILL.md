---
name: portfolio-motion
description: >
  Complete motion system of the portfolio-abi website with 35 runnable
  samples and reusable CSS and JavaScript modules. Use when building,
  fixing, copying, or extending motion that should move like the portfolio:
  greeting preloader, column wipe, menu morph, hero blur stagger, hanging
  project cards, FLIP morphs, liquid glass, robot wave and tap-to-look,
  marquee, terminal, pixel wipe, and cursor reticle.
---

# Portfolio Motion

This package is the motion system of the portfolio-abi website. It is not a
note file. Every motion has a runnable sample under `examples/`, and the
shared implementation lives under `src/`.

## Start here

1. Open `index.html` to run all 35 samples.
2. Copy `src/motion.css` for tokens, keyframes, materials, and demo surfaces.
3. Load `src/motion.js` for preloader, wipes, menu morph, particles,
   reticle, and back-to-top helpers.
4. Load `src/hanging.js` for the rope layout, inertia, pendulum, and hover
   spring.
5. Load `src/flip.js` for shared-element clone flights.
6. Load `src/robot.js` for wave angles, tap-to-look timing, Three.js joint
   helpers, and the DOM robot demo driver.

## Motion rules

- One easing carries almost everything: `cubic-bezier(.22,1,.36,1)`.
- Animate `transform`, `opacity`, and `filter: blur()` first. The guestbook
  reveal is the one deliberate layout animation.
- Blur is the signature. Elements arrive blurred, shifted down 12 to 18 px,
  then sharpen.
- Stagger steps stay between 55 and 70 ms. Base delay stays between 180 and
  320 ms so the eye lands before movement starts.
- One animation source owns each element or joint. Two systems writing the
  same transform caused the robot finger and hanging badge desync bugs.
- Clone image and badge as one unit in FLIP flights. Use one timing and no
  stagger.
- Robot fingers stay open and move as one unit. The hand does one thing:
  wave. Do not re-add per-finger curl gestures.
- Liquid glass fill stays at or below .58 alpha. Opaque glass is rejected.
- Gradient fade under the robot stays at 13 percent height and follows the
  active theme. Never use a fixed black fog.
- Touch hover backgrounds must clear after tap.

## Reduced motion

Check `prefers-reduced-motion` before starting rAF, WAAPI, canvas, or clone
flights. In CSS, force the final state visible with opacity 1, transform
none, and filter none. Never leave content hidden behind an animation that
will not run.

Covered behavior includes instant route and theme swaps, skipped preloader,
disabled particles and loops, visible hero words, unshrunk menu page,
instant rope position, no FLIP flight, static robot frame, no reticle, and
instant back-to-top.

## Inventory

| # | Motion | Group | Sample |
|---|---|---|---|
| 01 | Guide Lines Draw | Entrances | [Demo](examples/01-guide-lines/index.html) |
| 02 | Pixel Particles Drift | Ambient | [Demo](examples/02-pixel-particles/index.html) |
| 03 | Greeting Preloader | Entrances | [Demo](examples/03-greeting-preloader/index.html) |
| 04 | Nav Drop-In | Entrances | [Demo](examples/04-nav-drop-in/index.html) |
| 05 | Hero Word Blur Stagger | Entrances | [Demo](examples/05-hero-word-blur/index.html) |
| 06 | Hero Glitch | Ambient | [Demo](examples/06-hero-glitch/index.html) |
| 07 | Spin Badge | Ambient | [Demo](examples/07-spin-badge/index.html) |
| 08 | Scroll Hint Bob | Ambient | [Demo](examples/08-scroll-hint/index.html) |
| 09 | Page Stagger | Entrances | [Demo](examples/09-page-stagger/index.html) |
| 10 | Bio Blur Clear | Entrances | [Demo](examples/10-bio-blur-clear/index.html) |
| 11 | Column Wipe | Transitions | [Demo](examples/11-column-wipe/index.html) |
| 12 | Theme Pixel Wipe | Transitions | [Demo](examples/12-theme-pixel-wipe/index.html) |
| 13 | Liquid Glass | Materials | [Demo](examples/13-liquid-glass/index.html) |
| 14 | Menu Morph | Transitions | [Demo](examples/14-menu-morph/index.html) |
| 15 | Marquee Dual Row | Ambient | [Demo](examples/15-marquee/index.html) |
| 16 | Card and Button Hovers | Micro-interactions | [Demo](examples/16-card-button-hovers/index.html) |
| 17 | Hanging Rope 3D Layout | Hanging cards | [Demo](examples/17-hanging-rope-layout/index.html) |
| 18 | Rope Inertia and Wrap Loop | Hanging cards | [Demo](examples/18-rope-inertia-wrap/index.html) |
| 19 | Pendulum and Idle Sway | Hanging cards | [Demo](examples/19-pendulum-sway/index.html) |
| 20 | Card Hover Spring and Info Swap | Hanging cards | [Demo](examples/20-card-hover-info-swap/index.html) |
| 21 | View Toggle Slide | Micro-interactions | [Demo](examples/21-view-toggle/index.html) |
| 22 | FLIP Morph Hang to Grid | Hanging cards | [Demo](examples/22-flip-hang-grid/index.html) |
| 23 | Grid Flip-In Stagger | Entrances | [Demo](examples/23-grid-flip-in/index.html) |
| 24 | Project Detail Morph | Transitions | [Demo](examples/24-project-detail-morph/index.html) |
| 25 | Modal Rise | Transitions | [Demo](examples/25-modal-rise/index.html) |
| 26 | Guestbook Form Reveal | Micro-interactions | [Demo](examples/26-guestbook-reveal/index.html) |
| 27 | Skill Card Stagger | Entrances | [Demo](examples/27-skill-card-stagger/index.html) |
| 28 | Terminal Open and Blink | Micro-interactions | [Demo](examples/28-terminal-blink/index.html) |
| 29 | Cursor Reticle Lag | Micro-interactions | [Demo](examples/29-cursor-reticle/index.html) |
| 30 | Robot Wave, Halo Only | Robot | [Demo](examples/30-robot-wave/index.html) |
| 31 | Robot Head Follow and Tap Look | Robot | [Demo](examples/31-robot-head-tap-look/index.html) |
| 32 | Robot Drag Turn and Idle Bob | Robot | [Demo](examples/32-robot-drag-bob/index.html) |
| 33 | Robot Eye Blink | Robot | [Demo](examples/33-robot-eye-blink/index.html) |
| 34 | Robot Fade-In and Gradient Fade | Robot | [Demo](examples/34-robot-fade-gradient/index.html) |
| 35 | Back to Top | Micro-interactions | [Demo](examples/35-back-to-top/index.html) |

## Exact values to preserve

- Preloader: Halo 900 ms, 18 greetings every 120 ms, finish 300 ms after
  returning to Halo, safety cap 5200 ms.
- Column wipe: 5 columns, .42 s per phase, 42 ms stagger, swap at 600 ms.
- Theme pixel wipe: 14 by 9 grid, diagonal delay up to 380 ms, flip at
  460 ms, clear at 1350 ms.
- Menu morph: 580 ms open, 520 ms close, page scale .92 with blur 3 px.
- Hanging cards: perspective 1000 px, depth step 210 px, peg at 8 percent,
  pendulum spring k 29.8 and c 2.0, hover spring k 28 and c 5.3.
- FLIP: 560 ms hang to grid, 520 ms detail morph, safety cleanup at
  duration plus delay plus 150 ms.
- Robot wave: shared phase `sin(t * 5.4)`, shoulder .035, elbow .11,
  wrist .17, fingers and thumb .035.
- Robot tap look: yaw .82 rad, segments at .45, .95, 1.55, 2.05, and
  2.55 seconds, starting side alternates.

## Verification

Run each sample on a phone-sized viewport and a desktop viewport. Check tap
targets, hover sticking, drag versus scroll, back hanging cards, cropped
hands, and non-uniform robot scaling. A server probe alone is not proof.
