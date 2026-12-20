# Motion Pro

A general-purpose web motion system, packaged as 16
runnable self-contained motion folders.

Live demo: https://abixel-stars.github.io/Motion-pro/

Open `index.html` in a browser to run every sample. No build step and no
dependency are required.

## Motion only

Samples use plain shapes, text, and elements only. No product UI scenes.
Interface design belongs in a separate UI skill.

## What is inside

- `examples/` contains one runnable demo per motion.
- Every motion folder is self-contained: `index.html`, `style.css`, and
  `animation.js` with only that motion code. There is no shared `src/`.

- `SKILL.md` is the agent entry point with rules, exact values, and the full
  inventory.

## Quick start

```html
<link rel="stylesheet" href="style.css">
<script src="animation.js"></script>
```

Copy one motion folder into a project and it runs as-is.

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
| 09 | Hanging Shapes | Hanging shapes | [Demo](examples/09-hanging-shapes/index.html) |
| 10 | FLIP Morph | Transitions | [Demo](examples/10-flip-morph/index.html) |
| 11 | Element Hovers | Micro-interactions | [Demo](examples/11-element-hovers/index.html) |
| 12 | View Toggle Slide | Micro-interactions | [Demo](examples/12-view-toggle/index.html) |
| 13 | Form Reveal | Micro-interactions | [Demo](examples/13-form-reveal/index.html) |
| 14 | Dialog Rise | Transitions | [Demo](examples/14-dialog-rise/index.html) |
| 15 | Terminal Open and Blink | Micro-interactions | [Demo](examples/15-terminal-blink/index.html) |
| 16 | Cursor Reticle Lag | Micro-interactions | [Demo](examples/16-cursor-reticle/index.html) |

## Deduplication

Similar motions were audited and merged. One entrance stagger covers nav,
page, bio, grid, and element entrances. One column wipe covers route and theme
transitions. One FLIP morph covers grid and detail flights. Hanging shapes are
one complete sample instead of four partial ones. Trivial loops and utilities
(spin badge, scroll hint, guide lines, back-to-top) were removed.

## Folder structure

No shared `src/` folder. Each motion owns its folder:

```
examples/09-hanging-shapes/
  index.html      demo markup
  style.css       only this motion styles plus base tokens
  animation.js    only this motion code
```

Copy one folder and it runs standalone. The root `index.html`, `style.css`,
and `animation.js` are only the demo host.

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
