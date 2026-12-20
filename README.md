# Portfolio Motion

The complete motion system of the portfolio-abi website, packaged as 35
runnable samples plus reusable CSS and JavaScript modules.

Open `index.html` in a browser to run every sample. No build step and no
dependency are required.

## What is inside

- `examples/` contains one runnable demo per motion.
- `src/motion.css` contains design tokens, keyframes, liquid glass, hanging
  card surfaces, robot demo surfaces, and reduced-motion rules.
- `src/motion.js` contains the preloader, column wipe, theme pixel wipe,
  menu morph, particles, cursor reticle, and back-to-top helpers.
- `src/hanging.js` contains the 3D rope layout, inertia, wrap loop,
  pendulum, idle sway hooks, and hover spring.
- `src/flip.js` contains shared-element clone flights for grid and detail
  morphs.
- `src/robot.js` contains wave timing, tap-to-look timing, Three.js joint
  helpers, and a DOM robot driver for the samples.
- `SKILL.md` is the agent entry point with rules, exact values, and the full
  inventory.

## Quick start

```html
<link rel="stylesheet" href="src/motion.css">
<script src="src/motion.js"></script>
<script src="src/flip.js"></script>
<script src="src/hanging.js"></script>
<script src="src/robot.js"></script>
```

Use only the modules a page needs. The samples show the smallest working
markup for each motion.

## Motion index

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

## Principles

1. One spring easing carries entrances, morphs, and hovers.
2. Blur, rise, and sharpen is the entrance signature.
3. One animation source owns each element or joint.
4. Shared-element flights move image and badge as one clone unit.
5. Robot fingers stay open and move as one unit during the wave.
6. Liquid glass stays translucent.
7. Reduced motion always lands on a visible final state.

## Accessibility

Every sample respects `prefers-reduced-motion`. Interactive robot and menu
samples keep keyboard paths. Touch hover states are neutralized so a tap
does not leave a stuck background behind.

## License

MIT. See `LICENSE`.
