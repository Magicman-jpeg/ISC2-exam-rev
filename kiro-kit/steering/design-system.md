# Design system

## Ownership

- **bryl-minimal owns the visual layer.** Monochrome ramp. Geist, Geist Mono, Geist Pixel and Source Serif 4, self-hosted. Hairline borders. Radii 16/12/8/6. Soft negative-spread shadows. Light, dark and system token swap. Fade-up stagger. One halftone accent.
- **Duolingo owns interaction and motivation.** Path home, bite-sized lessons, bottom feedback sheet, pressed-lip buttons, streak, XP and hearts, celebration.

## Conflict rule

Invert instead of using colour. A chunky Duolingo button becomes an ink button with a pressed lip.

Sole colour exception: answer feedback in restrained green and red, always paired with an icon and a text label, with AA contrast.

## Restraint caps (anti AI-slop)

- Number only meaningful things.
- Mono uppercase only for metadata.
- Pills only when they mean something.
- Halftone at most once per page, never on study surfaces.
- No gradient backgrounds.
- No periods in titles.

## Implementation

- Prefer native `<dialog>`, `<details>` and popover over custom JavaScript.
- No new libraries. CSS and the Web Animations API only.
- Lazy-load assets and defer scripts.
- Honour `prefers-reduced-motion`, `prefers-reduced-transparency` and `prefers-color-scheme`, plus an in-site Effects-off toggle.
- WCAG AA, enforced by an automated contrast check.
- Privacy note only. No cookie, terms or refund boilerplate for a free site that stores no user data on a server.

## Out of scope

three.js, WebGL, shaders, liquid glass, Vite, downloaded audio.
