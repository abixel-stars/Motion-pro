# Motion Pro

A general-purpose web motion system, packaged as 16
runnable samples plus reusable CSS and JavaScript modules.

Live demo: https://abixel-stars.github.io/Motion-pro/

Open `index.html` in a browser to run every sample. No build step and no
dependency are required.

## What is inside

- `examples/` contains one runnable demo per motion.
- `src/motion.css` contains design tokens, keyframes, liquid glass, hanging
  card surfaces and reduced-motion rules.
- `src/motion.js` contains the preloader, column wipe, menu morph, particles,
  and cursor reticle helpers.
- `src/hanging.js` contains the 3D rope layout, inertia, wrap loop,
  pendulum, idle sway hooks, and hover spring.
- `src/flip.js` contains shared-element clone flights for grid and detail
  morphs.
- `SKILL.md` is the agent entry point with rules, exact values, and the full
  inventory.

## Quick start

```html
<link rel="stylesheet" href="src/motion.css">
<script src="src/motion.js"></script>
<script src="src/flip.js"></script>
<script src="src/hanging.js"></script>
```

Use only the modules a page needs. The samples show the smallest working
markup for each motion.

## Motion index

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

## Deduplication

Similar motions were audited and merged. One entrance stagger covers nav,
page, bio, grid, and card entrances. One column wipe covers route and theme
transitions. One FLIP morph covers grid and detail flights. Hanging cards are
one complete sample instead of four partial ones. Trivial loops and utilities
(spin badge, scroll hint, guide lines, back-to-top) were removed.

## Source modules

- `src/motion.css`: design tokens, keyframes, liquid glass, hanging-card
  surfaces, dialog entry, scroll progress, and reduced-motion rules.
- `src/motion.js`: greeting preloader, word stagger, column wipe, menu
  morph, pixel particles, and cursor reticle helpers.
- `src/hanging.js`: hanging-card physics only, rope geometry, inertia,
  wrap loop, pendulum, and hover spring.
- `src/flip.js`: shared-element clone flights used as the FLIP fallback
  when View Transitions are unavailable.

Each sample is visually distinct, carries its own specification chips
(trigger, timing, key value), and runs standalone from its folder.

## Principles

1. One spring easing carries entrances, morphs, and hovers.
2. Blur, rise, and sharpen is the entrance signature.
3. One animation source owns each element or joint.
4. Shared-element flights move image and badge as one clone unit.
5. Liquid glass stays translucent.
6. Reduced motion always lands on a visible final state.

## Accessibility

Every sample respects `prefers-reduced-motion`. Interactive menu
samples keep keyboard paths. Touch hover states are neutralized so a tap
does not leave a stuck background behind.

## License

MIT. See `LICENSE`.

## Modern web APIs

Samples prefer native platform APIs, checked against Modern Web Guidance:
cross-document and same-document View Transitions with a FLIP fallback,
scroll-driven animations for progress, native dialog with
light dismiss plus starting-style entry and exit, color-scheme with
light-dark tokens, container queries, and reduced-motion gates on every
non-essential motion.
